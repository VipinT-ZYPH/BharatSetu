import asyncio
import json
from datetime import date
from pathlib import Path
from typing import Any

from sqlalchemy import select

from app.database import Base, SessionFactory, engine
from app.models import MultilingualDocument, Scheme

DATA_PATH = Path(__file__).resolve().parents[1] / "data" / "schemes.json"
LANGUAGES = ("en", "hi", "mr")


def _document_content(scheme: dict[str, Any], language: str) -> str:
    localized = scheme["translations"][language]
    return "\n".join(
        [localized["title"], localized["shortDescription"], *localized["keywords"]]
    )


async def seed() -> int:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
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
                "translations": item["translations"],
                "eligibility_rules": item["eligibilityRules"],
            }
            if scheme is None:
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
                if document is None:
                    session.add(
                        MultilingualDocument(
                            scheme_id=item["id"],
                            language=language,
                            content=content,
                        )
                    )
                else:
                    document.content = content
        await session.commit()
    await engine.dispose()
    return len(data)


if __name__ == "__main__":
    print(f"Seeded {asyncio.run(seed())} schemes.")
