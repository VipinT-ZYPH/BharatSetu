import json
from pathlib import Path

import pytest

from app.schemas import SchemeResponse
from app.seed import (
    _document_content,
    _translations_with_provenance,
    _validate_records,
)


DATA_PATH = Path(__file__).resolve().parents[1] / "data" / "schemes.json"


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


def test_seed_marks_unverified_translations_and_keeps_source_provenance() -> None:
    translations = _translations_with_provenance(_record())

    assert translations["en"]["verificationStatus"] == "verified"
    assert translations["en"]["sourceUrl"].startswith("https://")
    assert translations["hi"]["verificationStatus"] == "unverified"
    assert translations["hi"]["sourceUrl"] is None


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
