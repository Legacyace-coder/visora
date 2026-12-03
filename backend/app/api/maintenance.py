import hmac
import logging

from fastapi import APIRouter, Header, HTTPException

from app.api import auth
from app.api.photographer import BUCKET
from app.core.config import settings

router = APIRouter(tags=["Maintenance"])
logger = logging.getLogger(__name__)
BATCH_SIZE = 100
MAX_BATCHES = 10


@router.get("/internal/cleanup-orphaned-uploads", include_in_schema=False)
def cleanup_orphaned_uploads(authorization: str | None = Header(default=None)):
    """Called daily by Vercel Cron, which sends `Authorization: Bearer $CRON_SECRET`."""
    if not settings.cron_secret:
        raise HTTPException(503, "Cleanup is not configured.")
    if not authorization or not hmac.compare_digest(authorization, f"Bearer {settings.cron_secret}"):
        raise HTTPException(401, "Unauthorized.")
    client = auth.get_supabase_service_client()
    removed = 0
    try:
        for _ in range(MAX_BATCHES):
            paths = client.rpc("list_orphaned_originals", {"p_limit": BATCH_SIZE}).execute().data or []
            if not paths:
                break
            client.storage.from_(BUCKET).remove(paths)
            removed += len(paths)
    except Exception:
        logger.exception("Orphaned upload cleanup failed after removing %s files", removed)
        raise HTTPException(502, "Cleanup could not be completed.")
    return {"removed": removed}
