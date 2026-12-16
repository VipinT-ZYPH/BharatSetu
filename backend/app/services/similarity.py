from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import MultilingualDocument, Scheme
from app.schemas import (
    SchemeResponse,
    SimilarSchemeItem,
    SimilarSchemesResponse,
)


def _metadata_score(target: Scheme, candidate: Scheme) -> float:
    score = 0.0
    if candidate.category == target.category:
        score += 0.55
    if candidate.benefit_type == target.benefit_type:
        score += 0.25
    if candidate.government_level == target.government_level:
        score += 0.10
    if candidate.applicable_state == target.applicable_state:
        score += 0.10
    target_terms = {
        term.casefold()
        for term in target.translations.get("en", {}).get("keywords", [])
    }
    candidate_terms = {
        term.casefold()
        for term in candidate.translations.get("en", {}).get("keywords", [])
    }
    if target_terms:
        score += 0.2 * len(target_terms & candidate_terms) / len(target_terms)
    return round(min(1.0, score), 4)


async def find_similar_schemes(
    session: AsyncSession, target: Scheme, limit: int
) -> SimilarSchemesResponse:
    target_document = await session.scalar(
        select(MultilingualDocument)
        .where(
            MultilingualDocument.scheme_id == target.id,
            MultilingualDocument.language == "en",
            MultilingualDocument.embedding.is_not(None),
        )
        .limit(1)
    )

    if target_document is not None and target_document.embedding is not None:
        distance = MultilingualDocument.embedding.cosine_distance(
            target_document.embedding
        )
        rows = (
            await session.execute(
                select(MultilingualDocument, Scheme)
                .add_columns(distance.label("distance"))
                .join(Scheme, Scheme.id == MultilingualDocument.scheme_id)
                .where(
                    Scheme.id != target.id,
                    MultilingualDocument.language == target_document.language,
                    MultilingualDocument.embedding.is_not(None),
                )
                .order_by(distance)
            )
        ).all()
        ranked: list[SimilarSchemeItem] = []
        seen: set[str] = set()
        for document, candidate, row_distance in rows:
            if candidate.id in seen:
                continue
            seen.add(candidate.id)
            similarity = max(0.0, min(1.0, 1 - float(row_distance)))
            ranked.append(
                SimilarSchemeItem(
                    scheme=SchemeResponse.model_validate(candidate),
                    similarity_score=similarity,
                )
            )
            if len(ranked) == limit:
                break
        return SimilarSchemesResponse(
            scheme_id=target.id,
            model_name="BharatGen Param 2 Embedding",
            similar_schemes=ranked,
        )

    candidates = (
        await session.scalars(select(Scheme).where(Scheme.id != target.id))
    ).all()
    ranked = [
        SimilarSchemeItem(
            scheme=SchemeResponse.model_validate(candidate),
            similarity_score=_metadata_score(target, candidate),
        )
        for candidate in candidates
    ]
    ranked.sort(key=lambda item: item.similarity_score, reverse=True)
    return SimilarSchemesResponse(
        scheme_id=target.id,
        model_name="Deterministic metadata similarity",
        similar_schemes=ranked[:limit],
    )
