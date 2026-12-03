from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_locale_maps_cdn_country_header_to_language():
    response = client.get("/public/locale", headers={"CF-IPCountry": "de"})

    assert response.status_code == 200
    assert response.json() == {"country": "DE", "language": "de"}


def test_locale_defaults_to_english_for_unmapped_country():
    response = client.get("/public/locale", headers={"X-Vercel-IP-Country": "BR"})

    assert response.json() == {"country": "BR", "language": "en"}


def test_locale_without_country_header_has_no_language():
    response = client.get("/public/locale", headers={"CF-IPCountry": "XX"})

    assert response.json() == {"country": None, "language": None}


def test_partnership_wallet_requires_admin_and_valid_trc20():
    client = TestClient(app)
    assert client.put("/admin/settings/partnership-wallet", json={"wallet": "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"}).status_code in {401, 403}
    from app.api.admin import PartnershipWalletUpdate
    assert PartnershipWalletUpdate(wallet="").wallet == ""
    assert PartnershipWalletUpdate(wallet=" TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t ").wallet == "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"
    try:
        PartnershipWalletUpdate(wallet="not-a-wallet")
    except ValueError:
        return
    raise AssertionError("invalid wallet accepted")


def test_partnership_payment_is_not_public():
    client = TestClient(app)
    assert client.get("/public-settings/partnership-wallet").status_code == 404
    assert client.get("/photographer/partnership-payment").status_code in {401, 403}
