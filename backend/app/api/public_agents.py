import base64
import binascii
from io import BytesIO
import logging
import re
from uuid import UUID, uuid4

from fastapi import APIRouter, Depends, HTTPException, Response
from PIL import Image, ImageOps
from pydantic import BaseModel, Field, StrictBool, ValidationError, field_validator

from app.api.auth import RegistrationRequest, get_supabase_service_client
from app.api.workspace import MAX_PROFILE_PHOTO_BYTES, valid_profile_photo
from app.core.security import require_roles

router = APIRouter(tags=["Public agent verification"])
logger = logging.getLogger(__name__)


class PublicPhoto(BaseModel):
    mime_type: str
    base64: str


class PublicAgent(BaseModel):
    display_name: str = Field(min_length=1, max_length=100)
    active: StrictBool
    photo: PublicPhoto | None


class AgentCreation(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    display_name: str = Field(min_length=1, max_length=100)
    email: str = Field(min_length=5, max_length=254)
    password: str = Field(min_length=8, max_length=128)

    @field_validator("full_name", "display_name", mode="before")
    @classmethod
    def normalize_names(cls, value):
        return RegistrationRequest.normalize_names(value)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        return RegistrationRequest.normalize_email(value)


@router.post("/admin/agents", status_code=201)
def create_agent(payload: AgentCreation, current_user: dict = Depends(require_roles("admin"))):
    try:
        client = get_supabase_service_client()
    except HTTPException as error:
        raise HTTPException(503, "Agent registration is not configured.") from error

    user_id = None
    try:
        # The auth.users INSERT trigger creates the initial profile synchronously.
        # Create it as a photographer first so the trusted app_metadata flag can
        # be set before the profile is promoted to the protected agent role.
        result = client.auth.admin.create_user({
            "email": payload.email,
            "password": payload.password,
            "email_confirm": True,
            "user_metadata": {
                "account_type": "photographer",
                "full_name": payload.full_name,
                "display_name": payload.display_name,
                "referral_code": None,
                "agent_code": None,
                "referred_by": None,
                "referred_by_agent": None,
            },
        })
        if not result.user:
            raise ValueError("No account returned")
        user_id = str(UUID(str(result.user.id)))

        agent_code = None
        for _ in range(5):
            token = uuid4().hex.upper()
            candidate = f"A-{token[:3]}-{token[3:8]}"
            existing_result = (
                client.table("profiles")
                .select("id")
                .eq("agent_code", candidate)
                .limit(1)
                .execute()
            )
            existing_rows = existing_result.data or []
            if not existing_rows:
                agent_code = candidate
                break
        if not agent_code:
            raise RuntimeError("Could not allocate a unique agent code")

        # app_metadata is server-controlled. Set the marker before changing
        # profiles.role, because the database trigger checks auth.users metadata.
        client.auth.admin.update_user_by_id(user_id, {
            "app_metadata": {
                "visora_admin_agent": True,
                "visora_created_by": str(current_user["id"]),
            },
            "user_metadata": {
                "account_type": "agent",
                "full_name": payload.full_name,
                "display_name": payload.display_name,
                "referral_code": None,
                "agent_code": agent_code,
                "referred_by": None,
                "referred_by_agent": None,
            },
        })

        promoted = (
            client.table("profiles")
            .update({
                "role": "agent",
                "referral_code": None,
                "agent_code": agent_code,
            })
            .eq("id", user_id)
            .select("role,agent_code")
            .execute()
            .data
        )
        promoted_profile = promoted[0] if isinstance(promoted, list) and promoted else promoted
        if not isinstance(promoted_profile, dict) or promoted_profile.get("role") != "agent" or promoted_profile.get("agent_code") != agent_code:
            raise ValueError("Agent profile promotion was not confirmed")

        profile_rows = (
            client.table("profiles")
            .select("role,agent_code")
            .eq("id", user_id)
            .limit(1)
            .execute()
            .data
        )
        profile = profile_rows[0] if isinstance(profile_rows, list) and profile_rows else profile_rows
        if not isinstance(profile, dict) or profile.get("role") != "agent" or profile.get("agent_code") != agent_code:
            raise ValueError("Agent profile verification failed")
    except Exception as error:
        logger.exception("Admin agent creation failed; user_id=%s", user_id or "not-created")
        raise HTTPException(
            502,
            "Agent creation could not be confirmed. Check the accounts list before retrying.",
        ) from error

    return {"id": user_id, "agent_code": profile["agent_code"]}

@router.get("/public/agents/{agent_code}")
def verify_agent(agent_code: str, response: Response):
    response.headers["Cache-Control"] = "no-store"
    no_cache = {"Cache-Control": "no-store"}
    code = agent_code.strip().upper()
    if not re.fullmatch(r"A-[A-Z0-9]{3}-[A-Z0-9]{5}", code):
        raise HTTPException(422, "Enter a valid agent code, for example A-ABC-12345.", headers=no_cache)
    try:
        result = get_supabase_service_client().rpc("lookup_public_agent", {"p_code": code}).execute().data
    except HTTPException as error:
        raise HTTPException(error.status_code, "Agent verification is not configured.", headers=no_cache) from error
    except Exception as error:
        logger.error("Agent verification failed: %s", type(error).__name__)
        raise HTTPException(502, "Agent verification is temporarily unavailable.", headers=no_cache) from error
    if result is None:
        raise HTTPException(404, "No agent was found for this code.", headers=no_cache)
    try:
        agent = PublicAgent.model_validate(result)
        if agent.photo:
            image = base64.b64decode("".join(agent.photo.base64.split()), validate=True)
            if len(image) > MAX_PROFILE_PHOTO_BYTES or not valid_profile_photo(image, agent.photo.mime_type):
                raise ValueError("Invalid photo")
            with Image.open(BytesIO(image)) as source:
                portrait = ImageOps.exif_transpose(source)
                portrait.thumbnail((512, 512))
                portrait = portrait.convert("RGBA")
                portrait.info.clear()
                output = BytesIO()
                portrait.save(output, format="PNG")
            agent.photo.mime_type = "image/png"
            agent.photo.base64 = base64.b64encode(output.getvalue()).decode("ascii")
    except (ValidationError, ValueError, binascii.Error, OSError, Image.DecompressionBombError) as error:
        logger.error("Agent verification returned invalid data: %s", type(error).__name__)
        raise HTTPException(502, "Agent verification is temporarily unavailable.", headers=no_cache) from error
    return agent


@router.get("/public/photographers")
def list_public_photographers(response: Response):
    response.headers["Cache-Control"] = "public, max-age=300"
    try:
        result = get_supabase_service_client().rpc("list_public_photographers", {}).execute().data
    except HTTPException as error:
        raise HTTPException(error.status_code, "The photographer list is not configured.") from error
    except Exception as error:
        logger.error("Photographer list failed: %s", type(error).__name__)
        raise HTTPException(502, "The photographer list is temporarily unavailable.") from error
    if not isinstance(result, list):
        raise HTTPException(502, "The photographer list is temporarily unavailable.")
    photographers = []
    for item in result[:200]:
        if not isinstance(item, dict) or not isinstance(item.get("display_name"), str) or not item["display_name"].strip():
            continue
        key = item.get("key")
        has_photo = item.get("has_photo") is True and isinstance(key, str) and re.fullmatch(r"[0-9a-f]{32}", key)
        photographers.append({
            "display_name": item["display_name"].strip(),
            "photo": f"/public/photographers/{key}/photo" if has_photo else None,
        })
    return {"photographers": photographers}


@router.get("/public/photographers/{key}/photo")
def public_photographer_photo(key: str):
    if not re.fullmatch(r"[0-9a-f]{32}", key):
        raise HTTPException(404, "Photo not found.")
    try:
        result = get_supabase_service_client().rpc("get_public_photographer_photo", {"p_key": key}).execute().data
    except HTTPException as error:
        raise HTTPException(error.status_code, "Photos are not configured.") from error
    except Exception as error:
        logger.error("Photographer photo failed: %s", type(error).__name__)
        raise HTTPException(502, "The photo is temporarily unavailable.") from error
    if result is None:
        raise HTTPException(404, "Photo not found.")
    try:
        photo = PublicPhoto.model_validate(result)
        image = base64.b64decode("".join(photo.base64.split()), validate=True)
        if len(image) > MAX_PROFILE_PHOTO_BYTES or not valid_profile_photo(image, photo.mime_type):
            raise ValueError("Invalid photo")
        with Image.open(BytesIO(image)) as source:
            portrait = ImageOps.exif_transpose(source)
            portrait.thumbnail((400, 400))
            portrait = portrait.convert("RGB")
            output = BytesIO()
            portrait.save(output, format="JPEG", quality=85)
    except (ValidationError, ValueError, binascii.Error, OSError, Image.DecompressionBombError) as error:
        logger.error("Photographer photo was invalid: %s", type(error).__name__)
        raise HTTPException(502, "The photo is temporarily unavailable.") from error
    return Response(output.getvalue(), media_type="image/jpeg", headers={
        "Cache-Control": "public, max-age=300", "X-Content-Type-Options": "nosniff"})
