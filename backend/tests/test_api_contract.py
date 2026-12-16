from app.main import app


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
