from math import ceil
from time import perf_counter

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import MultilingualDocument, Scheme
from app.schemas import SearchRequest, SearchResponse, SearchResultItem
from app.services.embedding_provider import (
    EmbeddingIndexUnavailable,
    EmbeddingProviderInvalidResponse,
    embedding_provider,
)
from app.services.scheme_serialization import scheme_response_for_language


async def search_schemes(session: AsyncSession, request: SearchRequest) -> SearchResponse:
    started = perf_counter()
    vector = await embedding_provider.embed(request.query, request.language)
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
    if not dimensions:
        raise EmbeddingIndexUnavailable(
            "No Param 2 embeddings are indexed. Run "
            "`python -m app.index_embeddings` before searching."
        )
    if len(dimensions) != 1:
        raise EmbeddingIndexUnavailable(
            "Indexed Param 2 embeddings have inconsistent dimensions. "
            "Run `python -m app.index_embeddings --reindex`."
        )
    if len(vector) != next(iter(dimensions)):
        raise EmbeddingProviderInvalidResponse(
            "The Param 2 query embedding dimension does not match the indexed documents."
        )

    statement = (
        select(MultilingualDocument, Scheme)
        .join(Scheme, Scheme.id == MultilingualDocument.scheme_id)
        .where(MultilingualDocument.embedding.is_not(None))
    )
    if request.state not in ("", "All", "All India"):
        statement = statement.where(
            (Scheme.applicable_state == "All India")
            | (Scheme.applicable_state.ilike(request.state))
        )
    if request.category != "All":
        statement = statement.where(Scheme.category == request.category)
    if request.government_level != "All":
        statement = statement.where(Scheme.government_level == request.government_level)

    distance = MultilingualDocument.embedding.cosine_distance(vector)
    rows = (
        await session.execute(
            statement.add_columns(distance.label("distance")).order_by(distance)
        )
    ).all()
    best_by_scheme: dict[str, tuple[Scheme, float, str]] = {}
    for document, scheme, row_distance in rows:
        score = float(1 - row_distance)
        current = best_by_scheme.get(scheme.id)
        if current is None or score > current[1] or (
            score == current[1]
            and document.language == request.language
            and current[2] != request.language
        ):
            best_by_scheme[scheme.id] = (
                scheme,
                score,
                document.language,
            )

    ranked = sorted(
        best_by_scheme.values(),
        key=lambda item: (
            item[1],
            item[2] == request.language,
            item[0].last_verified_date,
        ),
        reverse=True,
    )
    if request.sort_by == "verified":
        ranked.sort(
            key=lambda item: (item[0].last_verified_date, item[1]),
            reverse=True,
        )
    elif request.sort_by == "alphabetical":
        ranked.sort(
            key=lambda item: (
                (
                    (item[0].translations or {})
                    .get(request.language, {})
                    .get("title")
                    or item[0].title
                ).casefold()
            )
        )

    total = len(ranked)
    total_pages = max(1, ceil(total / request.page_size))
    page = min(request.page, total_pages)
    start = (page - 1) * request.page_size
    results = [
        SearchResultItem(
            scheme=scheme_response_for_language(scheme, request.language),
            relevance_score=max(0.0, min(1.0, score)),
            matched_language=matched_language,
            retrieval_model="BharatGen Param 2 Embedding",
        )
        for scheme, score, matched_language in ranked[start : start + request.page_size]
    ]
    elapsed_ms = (perf_counter() - started) * 1000
    return SearchResponse(
        query=request.query,
        language=request.language,
        total_results=total,
        page=page,
        page_size=request.page_size,
        total_pages=total_pages,
        has_next_page=page < total_pages,
        has_prev_page=page > 1,
        latency_ms=round(elapsed_ms, 1),
        model_name="BharatGen Param 2 Embedding",
        results=results,
    )
