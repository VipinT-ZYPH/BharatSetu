from app.schemas import EligibilityProfile, SchemeResponse
from app.services.eligibility import evaluate_eligibility


def make_scheme(**overrides: object) -> SchemeResponse:
    values: dict[str, object] = {
        "id": "test-scheme",
        "slug": "test-scheme",
        "title": "Test Scheme",
        "department": "Test Department",
        "ministry": "Test Ministry",
        "category": "Agriculture",
        "applicableState": "All India",
        "governmentLevel": "Central",
        "benefitType": "Direct Cash Transfer",
        "benefitHeadline": "Test benefit",
        "shortDescription": "Test description",
        "fullDescription": "Test details",
        "eligibilityCriteria": [],
        "benefits": [],
        "requiredDocuments": [],
        "applicationProcedure": [],
        "officialUrl": "https://example.test",
        "lastVerifiedDate": "2026-01-01",
        "translations": {
            "en": {"title": "Test Scheme", "shortDescription": "Test", "keywords": []},
            "hi": {"title": "परीक्षण", "shortDescription": "परीक्षण", "keywords": []},
            "mr": {"title": "चाचणी", "shortDescription": "चाचणी", "keywords": []},
        },
        "eligibilityRules": {"minAge": 18, "maxAnnualIncomeInr": 250000},
    }
    values.update(overrides)
    return SchemeResponse.model_validate(values)


def make_profile(**overrides: object) -> EligibilityProfile:
    values: dict[str, object] = {
        "age": 30,
        "state": "Maharashtra",
        "gender": "Female",
        "occupation": "Farmer",
        "annualIncomeInr": 200000,
        "residence": "Rural",
        "socialCategory": "OBC",
        "ownsAgriculturalLand": True,
        "needsBusinessLoan": False,
        "needsHousingSupport": False,
    }
    values.update(overrides)
    return EligibilityProfile.model_validate(values)


def test_eligibility_returns_match_with_frontend_field_shape() -> None:
    result = evaluate_eligibility([make_scheme()], make_profile())

    assert result.total_matches == 1
    assert result.matches[0].match_score == 80
    assert "Applicable across All India" in result.matches[0].matched_criteria


def test_eligibility_excludes_profile_over_income_limit() -> None:
    result = evaluate_eligibility(
        [make_scheme()], make_profile(annualIncomeInr=250001)
    )

    assert result.total_matches == 0
    assert result.matches == []


def test_state_specific_scheme_excludes_non_residents() -> None:
    scheme = make_scheme(applicableState="Maharashtra")

    result = evaluate_eligibility([scheme], make_profile(state="Gujarat"))

    assert result.total_matches == 0
