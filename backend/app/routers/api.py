from math import ceil

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_session
from app.models import MultilingualDocument, Scheme
from app.schemas import (
    CategoryEvaluationMetric,
    CrossLingualPairMetric,
    EligibilityProfile,
    EligibilityResponse,
    EvaluationResponse,
    LanguageCode,
    SchemeCategory,
    SchemeDetailResponse,
    SchemeResponse,
    SchemesListResponse,
    SearchRequest,
    SearchResponse,
    SimilarSchemesResponse,
)
from app.services.eligibility import evaluate_eligibility
from app.services.search import search_schemes
from app.services.similarity import find_similar_schemes

router = APIRouter(prefix="/api")
SUPPORTED_LANGUAGES: tuple[tuple[LanguageCode, str, str], ...] = (
    ("en", "English", "English"),
    ("hi", "Hindi", "हिन्दी"),
    ("mr", "Marathi", "मराठी"),
)
SCHEME_CATEGORIES: tuple[SchemeCategory, ...] = (
    "Agriculture",
    "Education",
    "Women and Child Welfare",
    "Business and Entrepreneurship",
    "Employment",
    "Housing",
    "Social Welfare",
)


@router.post("/search", response_model=SearchResponse)
async def search(
    request: SearchRequest,
    session: AsyncSession = Depends(get_session),
) -> SearchResponse:
    return await search_schemes(session, request)


@router.get("/schemes", response_model=SchemesListResponse)
async def list_schemes(
    category: SchemeCategory | None = None,
    state: str | None = None,
    featured: bool = False,
    search: str | None = Query(default=None, max_length=200),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=100, alias="page_size", ge=1, le=500),
    session: AsyncSession = Depends(get_session),
) -> SchemesListResponse:
    statement = select(Scheme)
    count_statement = select(func.count()).select_from(Scheme)
    filters = []
    if category is not None:
        filters.append(Scheme.category == category)
    if state and state not in ("All", "All India"):
        filters.append(
            or_(
                Scheme.applicable_state == "All India",
                Scheme.applicable_state.ilike(state),
            )
        )
    if featured:
        filters.append(Scheme.featured.is_(True))
    if search and search.strip():
        term = f"%{search.strip()}%"
        filters.append(
            or_(
                Scheme.title.ilike(term),
                Scheme.short_description.ilike(term),
                Scheme.department.ilike(term),
            )
        )
    if filters:
        statement = statement.where(*filters)
        count_statement = count_statement.where(*filters)

    total = int(await session.scalar(count_statement) or 0)
    total_pages = max(1, ceil(total / page_size))
    page = min(page, total_pages)
    schemes = (
        await session.scalars(
            statement.order_by(Scheme.title).offset((page - 1) * page_size).limit(page_size)
        )
    ).all()
    return SchemesListResponse(
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
        schemes=[SchemeResponse.model_validate(scheme) for scheme in schemes],
    )


async def _get_scheme(session: AsyncSession, identifier: str) -> Scheme:
    scheme = await session.scalar(
        select(Scheme).where(
            or_(Scheme.id == identifier, Scheme.slug == identifier)
        )
    )
    if scheme is None:
        raise HTTPException(status_code=404, detail=f'Scheme "{identifier}" was not found.')
    return scheme


@router.get("/schemes/{scheme_id}", response_model=SchemeDetailResponse)
async def get_scheme(
    scheme_id: str, session: AsyncSession = Depends(get_session)
) -> SchemeDetailResponse:
    scheme = await _get_scheme(session, scheme_id)
    return SchemeDetailResponse(scheme=SchemeResponse.model_validate(scheme))


@router.get(
    "/schemes/{scheme_id}/similar", response_model=SimilarSchemesResponse
)
async def get_similar_schemes(
    scheme_id: str,
    limit: int = Query(default=3, ge=1, le=20),
    session: AsyncSession = Depends(get_session),
) -> SimilarSchemesResponse:
    scheme = await _get_scheme(session, scheme_id)
    return await find_similar_schemes(session, scheme, limit)


@router.post("/eligibility/check", response_model=EligibilityResponse)
async def check_eligibility(
    profile: EligibilityProfile,
    session: AsyncSession = Depends(get_session),
) -> EligibilityResponse:
    schemes = (await session.scalars(select(Scheme))).all()
    return evaluate_eligibility(
        [SchemeResponse.model_validate(scheme) for scheme in schemes], profile
    )


@router.get("/evaluation", response_model=EvaluationResponse)
async def get_evaluation(
    session: AsyncSession = Depends(get_session),
) -> EvaluationResponse:
    total_schemes = int(await session.scalar(select(func.count()).select_from(Scheme)) or 0)
    total_documents = int(
        await session.scalar(select(func.count()).select_from(MultilingualDocument)) or 0
    )
    embedding_dimensions = int(
        await session.scalar(
            select(func.max(func.vector_dims(MultilingualDocument.embedding)))
        )
        or 0
    )
    document_counts = dict(
        (
            await session.execute(
                select(MultilingualDocument.language, func.count())
                .group_by(MultilingualDocument.language)
            )
        ).all()
    )
    category_counts = dict(
        (
            await session.execute(
                select(Scheme.category, func.count()).group_by(Scheme.category)
            )
        ).all()
    )

    supported_languages = [
        {
            "code": code,
            "label": label,
            "nativeLabel": native_label,
            "indexedDocs": int(document_counts.get(code, 0)),
        }
        for code, label, native_label in SUPPORTED_LANGUAGES
    ]
    cross_lingual_matrix = [
        CrossLingualPairMetric(
            query_language=query_label,
            query_code=query_code,
            document_language=document_label,
            document_code=document_code,
            recall_at5=0,
            mrr_at10=0,
            avg_cosine_similarity=0,
            sample_count=0,
        )
        for query_code, query_label, _ in SUPPORTED_LANGUAGES
        for document_code, document_label, _ in SUPPORTED_LANGUAGES
    ]
    category_metrics = [
        CategoryEvaluationMetric(
            category=category,
            indexed_schemes=int(category_counts.get(category, 0)),
            recall_at5=0,
            avg_latency_ms=0,
        )
        for category in SCHEME_CATEGORIES
    ]
    return EvaluationResponse(
        model_name="BharatGen Param 2 Embedding (not configured)",
        embedding_dimensions=embedding_dimensions,
        index_engine="pgvector",
        total_indexed_schemes=total_schemes,
        total_multilingual_documents=total_documents,
        supported_languages=supported_languages,
        recall_at1=0,
        recall_at5=0,
        recall_at10=0,
        mrr_at10=0,
        ndcg_at5=0,
        avg_retrieval_latency_ms=0,
        p95_retrieval_latency_ms=0,
        cross_lingual_accuracy_avg=0,
        last_evaluated_date="",
        cross_lingual_matrix=cross_lingual_matrix,
        category_metrics=category_metrics,
        latency_breakdown=[],
    )
