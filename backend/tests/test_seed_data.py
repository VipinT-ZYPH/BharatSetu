import json
from pathlib import Path

import pytest
from pydantic import TypeAdapter

from app.schemas import SUPPORTED_LANGUAGES, SchemeResponse
from app.seed import (
    _document_content,
    _translations_with_provenance,
    _validate_records,
)


DATA_PATH = Path(__file__).resolve().parents[1] / "data" / "schemes.json"
SCHEMA_PATH = DATA_PATH.with_name("schema.json")


def _record() -> dict[str, object]:
    return json.loads(DATA_PATH.read_text(encoding="utf-8"))[0]


def test_seed_content_uses_full_english_fields_without_adding_english_to_hindi() -> None:
    record = _record()

    english = _document_content(record, "en")
    hindi = _document_content(record, "hi")

    assert record["fullDescription"] in english
    assert record["applicationProcedure"][0] in english
    assert record["translations"]["hi"]["shortDescription"] in hindi
    assert record["fullDescription"] not in hindi


def test_seed_marks_translations_unverified_and_keeps_source_provenance() -> None:
    translations = _translations_with_provenance(_record())

    assert translations["en"]["verificationStatus"] == "verified"
    assert translations["en"]["sourceUrl"].startswith("https://")
    assert translations["hi"]["verificationStatus"] == "unverified"
    assert translations["hi"]["sourceUrl"] is None
    for language in ("bn", "ta", "te", "kn", "gu", "ml", "or", "sa"):
        assert translations[language]["verificationStatus"] == "unverified"
        assert translations[language]["sourceUrl"] is None
        assert _document_content(_record(), language)


def test_new_language_translations_cover_every_scheme_field() -> None:
    records = _validate_records(
        json.loads(DATA_PATH.read_text(encoding="utf-8"))
    )
    scalar_fields = (
        "title",
        "shortDescription",
        "benefitHeadline",
        "fullDescription",
    )
    list_fields = (
        "eligibilityCriteria",
        "benefits",
        "requiredDocuments",
        "applicationProcedure",
        "keywords",
    )

    for record in records:
        for language in ("bn", "ta", "te", "kn", "gu", "ml", "or", "sa"):
            translation = record["translations"][language]
            assert translation["verificationStatus"] == "unverified"
            for field in scalar_fields:
                assert translation[field].strip()
            for field in list_fields:
                assert translation[field]
                source = (
                    record["translations"]["en"]["keywords"]
                    if field == "keywords"
                    else record[field]
                )
                assert len(translation[field]) == len(source)


def test_seed_rejects_duplicate_scheme_ids() -> None:
    record = _record()

    with pytest.raises(ValueError, match="Duplicate scheme id"):
        _validate_records([record, record])


def test_all_seed_records_match_the_public_scheme_contract() -> None:
    records = _validate_records(
        json.loads(DATA_PATH.read_text(encoding="utf-8"))
    )

    assert records
    for record in records:
        SchemeResponse.model_validate(record)


def test_checked_in_json_schema_matches_the_api_model_and_all_languages() -> None:
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    expected = TypeAdapter(list[SchemeResponse]).json_schema(by_alias=True)
    expected["$schema"] = "https://json-schema.org/draft/2020-12/schema"
    expected["title"] = "BharatSetu scheme dataset"

    assert schema == expected
    translations = schema["$defs"]["SchemeResponse"]["properties"]["translations"]
    assert translations["propertyNames"]["enum"] == [
        code for code, _, _ in SUPPORTED_LANGUAGES
    ]
