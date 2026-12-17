import asyncio
import json
from datetime import date
from pathlib import Path
from typing import Any

from sqlalchemy import select

from app.database import Base, SessionFactory, engine
from app.models import MultilingualDocument, Scheme
from app.schemas import SUPPORTED_LANGUAGES, SchemeResponse

DATA_PATH = Path(__file__).resolve().parents[1] / "data" / "schemes.json"
LANGUAGES = tuple(code for code, _, _ in SUPPORTED_LANGUAGES)


def _document_content(scheme: dict[str, Any], language: str) -> str:
    localized = scheme.get("translations", {}).get(language)
    if not localized:
        return ""

    fields = [
        localized.get("title"),
        localized.get("shortDescription"),
        localized.get("benefitHeadline"),
        localized.get("fullDescription"),
        *(localized.get("eligibilityCriteria") or []),
        *(localized.get("benefits") or []),
        *(localized.get("requiredDocuments") or []),
        *(localized.get("applicationProcedure") or []),
        *(localized.get("keywords") or []),
    ]
    if language == "en":
        fields.extend(
            [
                scheme.get("benefitHeadline"),
                scheme.get("fullDescription"),
                *(scheme.get("eligibilityCriteria") or []),
                *(scheme.get("benefits") or []),
                *(scheme.get("requiredDocuments") or []),
                *(scheme.get("applicationProcedure") or []),
            ]
        )
    return "\n".join(
        value.strip()
        for value in fields
        if isinstance(value, str) and value.strip()
    )


def _translations_with_provenance(scheme: dict[str, Any]) -> dict[str, Any]:
    result: dict[str, Any] = {}
    for language in LANGUAGES:
        localized = scheme.get("translations", {}).get(language)
        if not localized:
            result[language] = {"verificationStatus": "missing"}
            continue
        source_url = localized.get(
            "sourceUrl", scheme["officialUrl"] if language == "en" else None
        )
        verified_date = localized.get(
            "lastVerifiedDate",
            scheme["lastVerifiedDate"] if language == "en" else None,
        )
        status = localized.get(
            "verificationStatus",
            "verified" if language == "en" else "unverified",
        )
        if status == "verified" and (not source_url or not verified_date):
            status = "unverified"
        result[language] = {
            **localized,
            "verificationStatus": status,
            "sourceUrl": source_url,
            "lastVerifiedDate": verified_date,
        }
    return result


def _validate_records(data: Any) -> list[dict[str, Any]]:
    if not isinstance(data, list):
        raise ValueError("Scheme data must be a JSON array.")

    ids: set[str] = set()
    slugs: set[str] = set()
    for item in data:
        if not isinstance(item, dict):
            raise ValueError("Every scheme record must be a JSON object.")
        scheme_id = item.get("id")
        slug = item.get("slug")
        if not isinstance(scheme_id, str) or not scheme_id.strip():
            raise ValueError("Every scheme record must have a non-empty id.")
        if not isinstance(slug, str) or not slug.strip():
            raise ValueError(f"Scheme {scheme_id} must have a non-empty slug.")
        if scheme_id in ids:
            raise ValueError(f"Duplicate scheme id in seed data: {scheme_id}.")
        if slug in slugs:
            raise ValueError(f"Duplicate scheme slug in seed data: {slug}.")
        if not str(item.get("officialUrl", "")).startswith("https://"):
            raise ValueError(f"Scheme {scheme_id} must have an HTTPS official URL.")
        date.fromisoformat(item["lastVerifiedDate"])
        try:
            SchemeResponse.model_validate(item)
        except ValueError as error:
            raise ValueError(
                f"Scheme {scheme_id} does not match the API schema: {error}"
            ) from error
        ids.add(scheme_id)
        slugs.add(slug)
    return data


async def seed() -> int:
    data = _validate_records(json.loads(DATA_PATH.read_text(encoding="utf-8")))
    async with engine.begin() as connection:
        await connection.exec_driver_sql("CREATE EXTENSION IF NOT EXISTS vector")
        await connection.run_sync(Base.metadata.create_all)

    async with SessionFactory() as session:
        for item in data:
            scheme = await session.get(Scheme, item["id"])
            values = {
                "id": item["id"],
                "slug": item["slug"],
                "title": item["title"],
                "department": item["department"],
                "ministry": item["ministry"],
                "category": item["category"],
                "applicable_state": item["applicableState"],
                "government_level": item["governmentLevel"],
                "benefit_type": item["benefitType"],
                "benefit_headline": item["benefitHeadline"],
                "short_description": item["shortDescription"],
                "full_description": item["fullDescription"],
                "eligibility_criteria": item["eligibilityCriteria"],
                "benefits": item["benefits"],
                "required_documents": item["requiredDocuments"],
                "application_procedure": item["applicationProcedure"],
                "official_url": item["officialUrl"],
                "last_verified_date": date.fromisoformat(item["lastVerifiedDate"]),
                "featured": item.get("featured", False),
                "translations": _translations_with_provenance(item),
                "eligibility_rules": item["eligibilityRules"],
            }
            if scheme is None:
                existing_id = await session.scalar(
                    select(Scheme.id).where(Scheme.slug == item["slug"])
                )
                if existing_id is not None:
                    raise ValueError(
                        f"Scheme slug {item['slug']} is already assigned to "
                        f"{existing_id}, not {item['id']}."
                    )
                scheme = Scheme(**values)
                session.add(scheme)
            else:
                for key, value in values.items():
                    setattr(scheme, key, value)

            for language in LANGUAGES:
                document = await session.scalar(
                    select(MultilingualDocument).where(
                        MultilingualDocument.scheme_id == item["id"],
                        MultilingualDocument.language == language,
                    )
                )
                content = _document_content(item, language)
                if not content:
                    continue
                if document is None:
                    session.add(
                        MultilingualDocument(
                            scheme_id=item["id"],
                            language=language,
                            content=content,
                        )
                    )
                else:
                    if document.content != content:
                        document.content = content
                        document.embedding = None
        await session.commit()
    await engine.dispose()
    return len(data)


if __name__ == "__main__":
    print(f"Seeded {asyncio.run(seed())} schemes.")
