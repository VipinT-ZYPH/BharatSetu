export const SUPPORTED_LANGUAGE_CODES = [
  'en',
  'hi',
  'mr',
  'bn',
  'ta',
  'te',
  'kn',
  'gu',
  'ml',
  'or',
  'sa',
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGE_CODES)[number];

export function isLanguageCode(value: unknown): value is LanguageCode {
  return (
    typeof value === 'string' &&
    SUPPORTED_LANGUAGE_CODES.some((language) => language === value)
  );
}

export type SchemeCategory =
  | 'Agriculture'
  | 'Education'
  | 'Healthcare'
  | 'Women and Child Welfare'
  | 'Business and Entrepreneurship'
  | 'Employment'
  | 'Housing'
  | 'Social Welfare';

export const SCHEME_CATEGORIES: SchemeCategory[] = [
  'Agriculture',
  'Education',
  'Healthcare',
  'Women and Child Welfare',
  'Business and Entrepreneurship',
  'Employment',
  'Housing',
  'Social Welfare',
];

export const INDIAN_STATES: string[] = [
  'All India',
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export interface LocalizedSchemeText {
  title?: string | null;
  shortDescription?: string | null;
  benefitHeadline?: string | null;
  fullDescription?: string | null;
  eligibilityCriteria?: string[] | null;
  benefits?: string[] | null;
  requiredDocuments?: string[] | null;
  applicationProcedure?: string[] | null;
  keywords?: string[];
  verificationStatus?: 'verified' | 'unverified' | 'missing';
  sourceUrl?: string | null;
  lastVerifiedDate?: string | null;
}

export interface SchemeEligibilityRules {
  minAge?: number;
  maxAge?: number;
  maxAnnualIncomeInr?: number;
  occupations?: string[];
  genders?: ('All' | 'Female' | 'Male' | 'Other')[];
  residence?: ('All' | 'Rural' | 'Urban')[];
  socialCategories?: ('All' | 'General' | 'OBC' | 'SC' | 'ST' | 'EWS')[];
  requiresLandholding?: boolean;
  requiresBusinessIntent?: boolean;
  requiresStudentStatus?: boolean;
}

export interface Scheme {
  id: string;
  slug: string;
  title: string;
  department: string;
  ministry: string;
  category: SchemeCategory;
  applicableState: string;
  governmentLevel: 'Central' | 'State' | 'Centrally Sponsored';
  benefitType:
    | 'Direct Cash Transfer'
    | 'Subsidy & Credit'
    | 'Insurance & Health'
    | 'Scholarship & Grant'
    | 'Housing & Infrastructure'
    | 'Skill & Employment'
    | 'Financial Inclusion'
    | 'Agricultural Services';
  benefitHeadline: string;
  shortDescription: string;
  fullDescription: string;
  eligibilityCriteria: string[];
  benefits: string[];
  requiredDocuments: string[];
  applicationProcedure: string[];
  officialUrl: string;
  lastVerifiedDate: string;
  featured?: boolean;
  translations: Partial<Record<LanguageCode, LocalizedSchemeText>>;
  eligibilityRules: SchemeEligibilityRules;
}

export interface SearchRequest {
  query: string;
  language: LanguageCode;
  state?: string;
  category?: SchemeCategory | 'All';
  governmentLevel?: 'All' | 'Central' | 'Centrally Sponsored' | 'State';
  sortBy?: 'relevance' | 'verified' | 'alphabetical';
  page?: number;
  pageSize?: number;
}

export interface SearchResultItem {
  scheme: Scheme;
  relevanceScore: number; // Cosine similarity score from BharatGen Param 2 Embedding
  matchedLanguage: LanguageCode;
  retrievalModel: string;
}

// POST /api/search response
export interface SearchApiResponse {
  query: string;
  language: LanguageCode;
  totalResults: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  latencyMs: number;
  modelName: string;
  source: 'fastapi' | 'mock';
  results: SearchResultItem[];
}

export interface SchemesFilterParams {
  category?: SchemeCategory | 'All';
  state?: string;
  language?: LanguageCode;
  featuredOnly?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}

// GET /api/schemes response
export interface SchemesListApiResponse {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  source: 'fastapi' | 'mock';
  schemes: Scheme[];
}

// GET /api/schemes/{id} response
export interface SchemeDetailApiResponse {
  scheme: Scheme;
  source: 'fastapi' | 'mock';
}

// GET /api/schemes/{id}/similar response
export interface SimilarSchemeItem {
  scheme: Scheme;
  similarityScore: number;
}

export interface SimilarSchemesApiResponse {
  schemeId: string;
  modelName: string;
  source: 'fastapi' | 'mock';
  similarSchemes: SimilarSchemeItem[];
}

export interface EligibilityProfile {
  age: number;
  state: string;
  gender: 'Female' | 'Male' | 'Other';
  occupation:
    | 'Farmer'
    | 'Student'
    | 'Salaried'
    | 'Self-Employed / Entrepreneur'
    | 'Unemployed / Job Seeker'
    | 'Daily Wage / Informal Worker'
    | 'Homemaker'
    | 'Senior Citizen';
  annualIncomeInr: number;
  residence: 'Rural' | 'Urban';
  socialCategory: 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';
  ownsAgriculturalLand: boolean;
  needsBusinessLoan: boolean;
  needsHousingSupport: boolean;
}

export interface EligibilityMatch {
  scheme: Scheme;
  matchScore: number; // 0 to 100
  matchedCriteria: string[];
  advisoryNotes: string[];
}

// POST /api/eligibility/check response
export interface EligibilityApiResponse {
  totalMatches: number;
  source: 'fastapi' | 'mock';
  matches: EligibilityMatch[];
}

export interface CrossLingualPairMetric {
  queryLanguage: string;
  queryCode: LanguageCode;
  documentLanguage: string;
  documentCode: LanguageCode;
  recallAt5: number;
  mrrAt10: number;
  avgCosineSimilarity: number;
  sampleCount: number;
}

export interface CategoryEvaluationMetric {
  category: SchemeCategory;
  indexedSchemes: number;
  recallAt5: number;
  avgLatencyMs: number;
}

// GET /api/evaluation response
export interface EvaluationApiResponse {
  modelName: string;
  embeddingDimensions: number;
  indexEngine: string;
  totalIndexedSchemes: number;
  totalMultilingualDocuments: number;
  totalEmbeddedDocuments: number;
  supportedLanguages: {
    code: LanguageCode;
    label: string;
    nativeLabel: string;
    indexedDocs: number;
    embeddedDocs: number;
    schemesWithContent: number;
    completeSchemes: number;
    verifiedSchemes: number;
  }[];
  recallAt1: number;
  recallAt5: number;
  recallAt10: number;
  mrrAt10: number;
  ndcgAt5: number;
  avgRetrievalLatencyMs: number;
  p95RetrievalLatencyMs: number;
  crossLingualAccuracyAvg: number;
  lastEvaluatedDate: string;
  source: 'fastapi' | 'mock';
  crossLingualMatrix: CrossLingualPairMetric[];
  categoryMetrics: CategoryEvaluationMetric[];
  latencyBreakdown: {
    stage: string;
    durationMs: number;
  }[];
}

export interface ApiErrorPayload {
  message: string;
  code: string;
  status: number;
  endpoint?: string;
}
