import json
from datetime import date
from pathlib import Path
from types import SimpleNamespace

from app.services.scheme_serialization import scheme_response_for_language


DATA_PATH = Path(__file__).resolve().parents[1] / "data" / "schemes.json"


def _scheme(translations: dict[str, object] | None = None) -> SimpleNamespace:
    record = json.loads(DATA_PATH.read_text(encoding="utf-8"))[0]
    return SimpleNamespace(
        id=record["id"],
        slug=record["slug"],
        title=record["title"],
        department=record["department"],
        ministry=record["ministry"],
        category=record["category"],
        applicable_state=record["applicableState"],
        government_level=record["governmentLevel"],
        benefit_type=record["benefitType"],
        benefit_headline=record["benefitHeadline"],
        short_description=record["shortDescription"],
        full_description=record["fullDescription"],
        eligibility_criteria=record["eligibilityCriteria"],
        benefits=record["benefits"],
        required_documents=record["requiredDocuments"],
        application_procedure=record["applicationProcedure"],
        official_url=record["officialUrl"],
        last_verified_date=date.fromisoformat(record["lastVerifiedDate"]),
        featured=record.get("featured", False),
        translations=translations or record["translations"],
        eligibility_rules=record["eligibilityRules"],
    )


def test_language_serialization_uses_available_translation_and_flags_it() -> None:
    scheme = _scheme()

    translated = scheme_response_for_language(scheme, "hi")

    assert translated.title == scheme.translations["hi"]["title"]
    assert translated.short_description == scheme.translations["hi"]["shortDescription"]
    assert translated.full_description == scheme.full_description
    assert translated.translations["hi"].verification_status == "unverified"
    assert translated.translations["en"].verification_status == "verified"


def test_missing_translation_is_flagged_and_english_content_is_preserved() -> None:
    scheme = _scheme({"en": _scheme().translations["en"]})

    localized = scheme_response_for_language(scheme, "mr")

    assert localized.translations["mr"].verification_status == "missing"
    assert localized.title == scheme.title
    assert localized.benefits == scheme.benefits
