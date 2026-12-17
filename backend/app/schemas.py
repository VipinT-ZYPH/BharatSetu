from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


LanguageCode = Literal[
    "en",
    "hi",
    "mr",
    "bn",
    "ta",
    "te",
    "kn",
    "gu",
    "ml",
    "or",
    "sa",
]
SUPPORTED_LANGUAGES: tuple[tuple[LanguageCode, str, str], ...] = (
    ("en", "English", "English"),
    ("hi", "Hindi", "हिन्दी"),
    ("mr", "Marathi", "मराठी"),
    ("bn", "Bengali", "বাংলা"),
    ("ta", "Tamil", "தமிழ்"),
    ("te", "Telugu", "తెలుగు"),
    ("kn", "Kannada", "ಕನ್ನಡ"),
    ("gu", "Gujarati", "ગુજરાતી"),
    ("ml", "Malayalam", "മലയാളം"),
    ("or", "Odia", "ଓଡ଼ିଆ"),
    ("sa", "Sanskrit", "संस्कृतम्"),
)
SchemeCategory = Literal[
    "Agriculture",
    "Education",
    "Healthcare",
    "Women and Child Welfare",
    "Business and Entrepreneurship",
    "Employment",
    "Housing",
    "Social Welfare",
]


def to_camel(value: str) -> str:
    first, *rest = value.split("_")
    return first + "".join(part.capitalize() for part in rest)


class ApiModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )


class LocalizedSchemeText(ApiModel):
    title: str | None = None
    short_description: str | None = None
    benefit_headline: str | None = None
    full_description: str | None = None
    eligibility_criteria: list[str] | None = None
    benefits: list[str] | None = None
    required_documents: list[str] | None = None
    application_procedure: list[str] | None = None
    keywords: list[str] = Field(default_factory=list)
    verification_status: Literal["verified", "unverified", "missing"] = "unverified"
    source_url: str | None = None
    last_verified_date: date | None = None


class EligibilityRules(ApiModel):
    min_age: int | None = None
    max_age: int | None = None
    max_annual_income_inr: int | None = None
    occupations: list[str] | None = None
    genders: list[str] | None = None
    residence: list[str] | None = None
    social_categories: list[str] | None = None
    requires_landholding: bool | None = None
    requires_business_intent: bool | None = None
    requires_student_status: bool | None = None


class SchemeResponse(ApiModel):
    id: str
    slug: str
    title: str
    department: str
    ministry: str
    category: SchemeCategory
    applicable_state: str
    government_level: Literal["Central", "State", "Centrally Sponsored"]
    benefit_type: Literal[
        "Direct Cash Transfer",
        "Subsidy & Credit",
        "Insurance & Health",
        "Scholarship & Grant",
        "Housing & Infrastructure",
        "Skill & Employment",
        "Financial Inclusion",
        "Agricultural Services",
    ]
    benefit_headline: str
    short_description: str
    full_description: str
    eligibility_criteria: list[str]
    benefits: list[str]
    required_documents: list[str]
    application_procedure: list[str]
    official_url: str
    last_verified_date: date
    featured: bool = False
    translations: dict[LanguageCode, LocalizedSchemeText]
    eligibility_rules: EligibilityRules


class SearchRequest(ApiModel):
    query: str = Field(max_length=2000)
    language: LanguageCode
    state: str = "All India"
    category: SchemeCategory | Literal["All"] = "All"
    government_level: Literal["All", "Central", "Centrally Sponsored", "State"] = "All"
    sort_by: Literal["relevance", "verified", "alphabetical"] = "relevance"
    page: int = Field(default=1, ge=1)
    page_size: int = Field(default=6, ge=1, le=50)


class SearchResultItem(ApiModel):
    scheme: SchemeResponse
    relevance_score: float
    matched_language: LanguageCode
    retrieval_model: str


class SearchResponse(ApiModel):
    query: str
    language: LanguageCode
    total_results: int
    page: int
    page_size: int
    total_pages: int
    has_next_page: bool
    has_prev_page: bool
    latency_ms: float
    model_name: str
    source: Literal["fastapi"] = "fastapi"
    results: list[SearchResultItem]


class SchemesListResponse(ApiModel):
    total: int
    page: int
    page_size: int
    total_pages: int
    source: Literal["fastapi"] = "fastapi"
    schemes: list[SchemeResponse]


class SchemeDetailResponse(ApiModel):
    scheme: SchemeResponse
    source: Literal["fastapi"] = "fastapi"


class SimilarSchemeItem(ApiModel):
    scheme: SchemeResponse
    similarity_score: float


class SimilarSchemesResponse(ApiModel):
    scheme_id: str
    model_name: str
    source: Literal["fastapi"] = "fastapi"
    similar_schemes: list[SimilarSchemeItem]


class EligibilityProfile(ApiModel):
    age: int = Field(ge=0, le=110)
    state: str = Field(min_length=1, max_length=120)
    gender: Literal["Female", "Male", "Other"]
    occupation: Literal[
        "Farmer",
        "Student",
        "Salaried",
        "Self-Employed / Entrepreneur",
        "Unemployed / Job Seeker",
        "Daily Wage / Informal Worker",
        "Homemaker",
        "Senior Citizen",
    ]
    annual_income_inr: int = Field(ge=0)
    residence: Literal["Rural", "Urban"]
    social_category: Literal["General", "OBC", "SC", "ST", "EWS"]
    owns_agricultural_land: bool
    needs_business_loan: bool
    needs_housing_support: bool


class EligibilityMatch(ApiModel):
    scheme: SchemeResponse
    match_score: int = Field(ge=0, le=100)
    matched_criteria: list[str]
    advisory_notes: list[str]


class EligibilityResponse(ApiModel):
    total_matches: int
    source: Literal["fastapi"] = "fastapi"
    matches: list[EligibilityMatch]


class CrossLingualPairMetric(ApiModel):
    query_language: str
    query_code: LanguageCode
    document_language: str
    document_code: LanguageCode
    recall_at5: float
    mrr_at10: float
    avg_cosine_similarity: float
    sample_count: int


class CategoryEvaluationMetric(ApiModel):
    category: SchemeCategory
    indexed_schemes: int
    recall_at5: float
    avg_latency_ms: float


class LatencyStage(ApiModel):
    stage: str
    duration_ms: float


class LanguageCoverage(ApiModel):
    code: LanguageCode
    label: str
    native_label: str
    indexed_docs: int
    embedded_docs: int
    schemes_with_content: int
    complete_schemes: int
    verified_schemes: int


class EvaluationResponse(ApiModel):
    model_name: str
    embedding_dimensions: int
    index_engine: str
    total_indexed_schemes: int
    total_multilingual_documents: int
    total_embedded_documents: int
    supported_languages: list["LanguageCoverage"]
    recall_at1: float
    recall_at5: float
    recall_at10: float
    mrr_at10: float
    ndcg_at5: float
    avg_retrieval_latency_ms: float
    p95_retrieval_latency_ms: float
    cross_lingual_accuracy_avg: float
    last_evaluated_date: str
    source: Literal["fastapi"] = "fastapi"
    cross_lingual_matrix: list[CrossLingualPairMetric]
    category_metrics: list[CategoryEvaluationMetric]
    latency_breakdown: list[LatencyStage]
