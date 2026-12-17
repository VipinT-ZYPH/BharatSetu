from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import MultilingualDocument, Scheme
from app.schemas import LanguageCode, SimilarSchemeItem, SimilarSchemesResponse
from app.services.embedding_provider import EmbeddingIndexUnavailable
from app.services.scheme_serialization import scheme_response_for_language


async def find_similar_schemes(
    session: AsyncSession,
    target: Scheme,
    limit: int,
    language: LanguageCode = "en",
) -> SimilarSchemesResponse:
    target_document = await session.scalar(
        select(MultilingualDocument)
        .where(
            MultilingualDocument.scheme_id == target.id,
            MultilingualDocument.embedding.is_not(None),
        )
        .order_by(MultilingualDocument.language != "en")
        .limit(1)
    )

    if target_document is None or target_document.embedding is None:
        raise EmbeddingIndexUnavailable(
            "This scheme has no Param 2 embedding. Run "
            "`python -m app.index_embeddings` before requesting similar schemes."
        )

    dimensions = {
        int(dimension)
        for dimension in (
            await session.scalars(
                select(func.distinct(func.vector_dims(MultilingualDocument.embedding)))
                .where(MultilingualDocument.embedding.is_not(None))
            )
        ).all()
        if dimension is not None
    }
    if dimensions != {len(target_document.embedding)}:
        raise EmbeddingIndexUnavailable(
            "Indexed Param 2 embeddings have inconsistent dimensions. "
            "Run `python -m app.index_embeddings --reindex`."
        )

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
                MultilingualDocument.embedding.is_not(None),
            )
            .order_by(distance)
        )
    ).all()
    ranked: list[SimilarSchemeItem] = []
    seen: set[str] = set()
    for _, candidate, row_distance in rows:
        if candidate.id in seen:
            continue
        seen.add(candidate.id)
        similarity = max(0.0, min(1.0, 1 - float(row_distance)))
        ranked.append(
            SimilarSchemeItem(
                scheme=scheme_response_for_language(candidate, language),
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
