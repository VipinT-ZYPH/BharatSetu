from app.main import app
from app.schemas import SUPPORTED_LANGUAGES, SearchRequest


def test_required_routes_are_registered_without_public_scheme_writes() -> None:
    paths = app.openapi()["paths"]

    assert {
        "/api/search",
        "/api/schemes",
        "/api/schemes/{scheme_id}",
        "/api/schemes/{scheme_id}/similar",
        "/api/eligibility/check",
        "/api/evaluation",
    }.issubset(paths)
    assert set(paths["/api/schemes"]) == {"get"}
    assert set(paths["/api/schemes/{scheme_id}"]) == {"get"}


def test_frontend_request_fields_use_camel_case() -> None:
    schemas = app.openapi()["components"]["schemas"]

    assert "governmentLevel" in schemas["SearchRequest"]["properties"]
    assert "pageSize" in schemas["SearchRequest"]["properties"]
    assert "annualIncomeInr" in schemas["EligibilityProfile"]["properties"]
    assert "needsHousingSupport" in schemas["EligibilityProfile"]["properties"]


def test_search_contract_accepts_every_supported_language() -> None:
    language_codes = {code for code, _, _ in SUPPORTED_LANGUAGES}
    language_schema = app.openapi()["components"]["schemas"]["SearchRequest"][
        "properties"
    ]["language"]

    assert set(language_schema["enum"]) == language_codes
    for language in language_codes:
        assert SearchRequest(query="original query", language=language).language == language
