import { BHARATSETU_EVALUATION_METRICS } from '../../data/mock/evaluation';
import { SCHEMES_DATASET } from '../../data/mock/schemes';
import { BharatSetuApiError } from './errors';
import {
  EligibilityApiResponse,
  EligibilityMatch,
  EligibilityProfile,
  EvaluationApiResponse,
  LanguageCode,
  Scheme,
  SchemeDetailApiResponse,
  SchemesFilterParams,
  SchemesListApiResponse,
  SearchApiResponse,
  SearchRequest,
  SearchResultItem,
  SimilarSchemesApiResponse,
} from './types';

// Cross-lingual concept bridges for local mock development mode only
const MULTILINGUAL_SYNONYM_GROUPS: string[][] = [
  ['farmer', 'agriculture', 'crop', 'kisan', 'किसान', 'खेती', 'कृषि', 'शेतकरी', 'शेती', 'कृषी', 'फसल', 'पीक', 'irrigation', 'सिंचाई', 'सिंचन', 'solar', 'सोलर', 'सौर'],
  ['insurance', 'bima', 'बीमा', 'विमा', 'damage', 'नुकसान', 'drought', 'सूखा', 'दुष्काळ', 'flood', 'बाढ़', 'अतिवृष्टी'],
  ['loan', 'credit', 'business', 'startup', 'enterprise', 'shop', 'mudra', 'ऋण', 'लोन', 'व्यापार', 'व्यवसाय', 'उद्योग', 'कर्ज', 'मुद्रा', 'उद्यमी', 'उद्योजक'],
  ['subsidy', 'grant', 'सब्सिडी', 'अनुदान', 'सवलत', 'assistance', 'सहायता', 'मदत', '6000', '1500'],
  ['student', 'scholarship', 'education', 'college', 'school', 'tuition', 'छात्रवृत्ति', 'शिक्षा', 'कॉलेज', 'विद्यार्थी', 'शिष्यवृत्ती', 'शिक्षण', 'महाविद्यालय'],
  ['woman', 'women', 'girl', 'daughter', 'mother', 'maternity', 'महिला', 'बेटी', 'गर्भवती', 'मुलगी', 'लाडकी बहीण', 'लाडकी बहिन', 'सुकन्या'],
  ['job', 'employment', 'work', 'skill', 'training', 'wage', 'रोजगार', 'नौकरी', 'प्रशिक्षण', 'कौशल', 'मजदूरी', 'नोकरी', 'कौशल्य', 'मजुरी', 'मनरेगा'],
  ['house', 'housing', 'home', 'awas', 'urban', 'rural', 'आवास', 'घर', 'मकान', 'घरकुल'],
  ['health', 'hospital', 'medical', 'ayushman', 'pension', 'retirement', 'स्वास्थ्य', 'अस्पताल', 'इलाज', 'आयुष्मान', 'पेंशन', 'आरोग्य', 'रुग्णालय', 'पेन्शन'],
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()₹'"?।]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1);
}

function expandTokensWithCrossLingualConcepts(tokens: string[]): Set<string> {
  const expanded = new Set<string>(tokens);
  for (const token of tokens) {
    for (const group of MULTILINGUAL_SYNONYM_GROUPS) {
      if (group.some((term) => term.includes(token) || token.includes(term))) {
        group.forEach((term) => expanded.add(term));
      }
    }
  }
  return expanded;
}

function computeMockRelevanceScore(scheme: Scheme, query: string, language: LanguageCode): number {
  const trimmed = query.trim();
  if (!trimmed) {
    return scheme.featured ? 0.92 : 0.84;
  }

  const queryTokens = tokenize(trimmed);
  const expandedQuery = expandTokensWithCrossLingualConcepts(queryTokens);

  const langText = scheme.translations[language];
  const allSearchableText = [
    scheme.title,
    scheme.shortDescription,
    scheme.fullDescription,
    scheme.category,
    scheme.department,
    scheme.applicableState,
    scheme.benefitHeadline,
    scheme.translations.en.title,
    scheme.translations.en.shortDescription,
    ...(scheme.translations.en.keywords || []),
    scheme.translations.hi.title,
    scheme.translations.hi.shortDescription,
    ...(scheme.translations.hi.keywords || []),
    scheme.translations.mr.title,
    scheme.translations.mr.shortDescription,
    ...(scheme.translations.mr.keywords || []),
  ]
    .join(' ')
    .toLowerCase();

  const localizedTargetText = [
    langText.title || '',
    langText.shortDescription || '',
    ...(langText.keywords || []),
  ]
    .join(' ')
    .toLowerCase();

  let exactHits = 0;
  let conceptHits = 0;
  let titleHits = 0;

  for (const token of queryTokens) {
    if ((langText.title || '').toLowerCase().includes(token) || scheme.title.toLowerCase().includes(token)) {
      titleHits += 1;
    }
    if (localizedTargetText.includes(token) || allSearchableText.includes(token)) {
      exactHits += 1;
    }
  }

  for (const concept of expandedQuery) {
    if (allSearchableText.includes(concept)) {
      conceptHits += 1;
    }
  }

  if (exactHits === 0 && conceptHits === 0) {
    return 0;
  }

  const exactRatio = queryTokens.length > 0 ? exactHits / queryTokens.length : 0;
  const conceptRatio =
    expandedQuery.size > 0 ? Math.min(1, conceptHits / Math.max(3, queryTokens.length * 2)) : 0;
  const titleBoost = Math.min(0.14, titleHits * 0.06);

  const rawScore = 0.54 + exactRatio * 0.28 + conceptRatio * 0.14 + titleBoost;
  return Number(Math.min(0.97, Math.max(0.56, rawScore)).toFixed(2));
}

export function runMockSearch(request: SearchRequest): SearchApiResponse {
  const start = typeof performance !== 'undefined' ? performance.now() : 0;
  const {
    query,
    language,
    state = 'All India',
    category = 'All',
    governmentLevel = 'All',
    sortBy = 'relevance',
    page = 1,
    pageSize = 6,
  } = request;

  const safePageSize = Math.max(1, Math.min(50, pageSize));

  const filtered = SCHEMES_DATASET.filter((scheme) => {
    const stateMatch =
      !state ||
      state === 'All' ||
      state === 'All India' ||
      scheme.applicableState === 'All India' ||
      scheme.applicableState.toLowerCase() === state.toLowerCase();

    const categoryMatch = !category || category === 'All' || scheme.category === category;
    const govMatch =
      !governmentLevel ||
      governmentLevel === 'All' ||
      scheme.governmentLevel === governmentLevel;

    return stateMatch && categoryMatch && govMatch;
  });

  const scored: SearchResultItem[] = filtered
    .map((scheme) => {
      const score = computeMockRelevanceScore(scheme, query, language);
      return {
        scheme,
        relevanceScore: score,
        matchedLanguage: language,
        retrievalModel: 'BharatGen Param 2 Embedding',
      };
    })
    .filter((item) => (query.trim() ? item.relevanceScore > 0 : true));

  if (sortBy === 'relevance') {
    scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
  } else if (sortBy === 'verified') {
    scored.sort((a, b) => b.scheme.lastVerifiedDate.localeCompare(a.scheme.lastVerifiedDate));
  } else if (sortBy === 'alphabetical') {
    scored.sort((a, b) => a.scheme.title.localeCompare(b.scheme.title));
  }

  const totalResults = scored.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / safePageSize));
  const safePage = Math.max(1, Math.min(totalPages, page));
  const startIndex = (safePage - 1) * safePageSize;
  const paginated = scored.slice(startIndex, startIndex + safePageSize);

  const elapsed = typeof performance !== 'undefined' ? performance.now() - start : 4;
  const latencyMs = Number(Math.max(24.5, elapsed + 34.2).toFixed(1));

  return {
    query,
    language,
    totalResults,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPrevPage: safePage > 1,
    latencyMs,
    modelName: 'BharatGen Param 2 Embedding',
    source: 'mock',
    results: paginated,
  };
}

export function runMockSchemesList(filters?: SchemesFilterParams): SchemesListApiResponse {
  const q = filters?.search?.trim().toLowerCase() || '';
  const filtered = SCHEMES_DATASET.filter((scheme) => {
    if (filters?.featuredOnly && !scheme.featured) return false;
    if (filters?.category && filters.category !== 'All' && scheme.category !== filters.category) {
      return false;
    }
    if (
      filters?.state &&
      filters.state !== 'All' &&
      filters.state !== 'All India' &&
      scheme.applicableState !== 'All India' &&
      scheme.applicableState !== filters.state
    ) {
      return false;
    }
    if (
      q &&
      !scheme.title.toLowerCase().includes(q) &&
      !scheme.shortDescription.toLowerCase().includes(q) &&
      !scheme.department.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const pageSize = Math.max(1, filters?.pageSize || filtered.length || 12);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.max(1, Math.min(totalPages, filters?.page || 1));
  const start = (page - 1) * pageSize;
  const schemes = filters?.page ? filtered.slice(start, start + pageSize) : filtered;

  return {
    total,
    page,
    pageSize,
    totalPages,
    source: 'mock',
    schemes,
  };
}

export function runMockSchemeById(idOrSlug: string): SchemeDetailApiResponse {
  const scheme = SCHEMES_DATASET.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
  if (!scheme) {
    throw new BharatSetuApiError({
      message: `Scheme "${idOrSlug}" was not found.`,
      status: 404,
      code: 'SCHEME_NOT_FOUND',
      endpoint: `/api/schemes/${idOrSlug}`,
    });
  }
  return {
    scheme,
    source: 'mock',
  };
}

export function runMockSimilarSchemes(idOrSlug: string, limit = 3): SimilarSchemesApiResponse {
  const target = SCHEMES_DATASET.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
  if (!target) {
    throw new BharatSetuApiError({
      message: `Scheme "${idOrSlug}" was not found for similarity lookup.`,
      status: 404,
      code: 'SCHEME_NOT_FOUND',
      endpoint: `/api/schemes/${idOrSlug}/similar`,
    });
  }

  const targetKeywords = new Set([
    ...(target.translations.en.keywords || []),
    target.category.toLowerCase(),
    target.benefitType.toLowerCase(),
  ]);

  const ranked = SCHEMES_DATASET.filter((s) => s.id !== target.id)
    .map((candidate) => {
      let score = candidate.category === target.category ? 0.72 : 0.42;
      if (candidate.benefitType === target.benefitType) score += 0.08;
      if (candidate.applicableState === target.applicableState) score += 0.05;

      const overlap = (candidate.translations.en.keywords || []).filter((kw) =>
        targetKeywords.has(kw)
      ).length;
      score += Math.min(0.12, overlap * 0.03);

      return {
        scheme: candidate,
        similarityScore: Number(Math.min(0.95, score).toFixed(2)),
      };
    })
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit);

  return {
    schemeId: target.id,
    modelName: 'BharatGen Param 2 Embedding',
    source: 'mock',
    similarSchemes: ranked,
  };
}

export function runMockEligibilityCheck(profile: EligibilityProfile): EligibilityApiResponse {
  const matches: EligibilityMatch[] = [];

  for (const scheme of SCHEMES_DATASET) {
    const rules = scheme.eligibilityRules;
    const matchedCriteria: string[] = [];
    const advisoryNotes: string[] = [];
    let hardDisqualified = false;
    let score = 45;

    if (scheme.applicableState !== 'All India') {
      if (scheme.applicableState.toLowerCase() !== profile.state.toLowerCase()) {
        hardDisqualified = true;
      } else {
        matchedCriteria.push(`Resident of ${profile.state}`);
        score += 18;
      }
    } else {
      matchedCriteria.push('Applicable across All India');
      score += 10;
    }

    if (scheme.id === 'ayushman-bharat-pmjay' && profile.age >= 70) {
      matchedCriteria.push('Universal senior citizen coverage (Age 70+)');
      score += 25;
    } else {
      if (rules.minAge !== undefined && profile.age < rules.minAge) {
        hardDisqualified = true;
      }
      if (rules.maxAge !== undefined && profile.age > rules.maxAge) {
        hardDisqualified = true;
      }
      if (!hardDisqualified && (rules.minAge !== undefined || rules.maxAge !== undefined)) {
        matchedCriteria.push(`Age ${profile.age} falls within scheme age criteria`);
        score += 10;
      }
    }

    if (rules.genders && !rules.genders.includes('All')) {
      if (!rules.genders.includes(profile.gender)) {
        hardDisqualified = true;
      } else {
        matchedCriteria.push(`Targeted support for ${profile.gender} beneficiaries`);
        score += 14;
      }
    }

    const isUniversalSeniorHealth = scheme.id === 'ayushman-bharat-pmjay' && profile.age >= 70;
    if (!isUniversalSeniorHealth && rules.maxAnnualIncomeInr !== undefined) {
      if (profile.annualIncomeInr > rules.maxAnnualIncomeInr) {
        hardDisqualified = true;
      } else {
        matchedCriteria.push(
          `Annual income within ₹${rules.maxAnnualIncomeInr.toLocaleString('en-IN')} threshold`
        );
        score += 15;
      }
    }

    if (rules.residence && !rules.residence.includes('All')) {
      if (!rules.residence.includes(profile.residence)) {
        hardDisqualified = true;
      } else {
        matchedCriteria.push(`Matches ${profile.residence} area eligibility`);
        score += 12;
      }
    }

    if (rules.occupations && rules.occupations.length > 0) {
      if (rules.occupations.includes(profile.occupation)) {
        matchedCriteria.push(`Occupation match: ${profile.occupation}`);
        score += 18;
      } else if (rules.requiresBusinessIntent && profile.needsBusinessLoan) {
        matchedCriteria.push('Matches business / entrepreneurship financing requirement');
        score += 14;
      } else if (rules.requiresStudentStatus && profile.occupation !== 'Student') {
        hardDisqualified = true;
      } else {
        score -= 10;
      }
    }

    if (rules.requiresLandholding) {
      if (profile.ownsAgriculturalLand) {
        matchedCriteria.push('Agricultural landholding confirmed');
        score += 14;
      } else if (profile.occupation === 'Farmer') {
        advisoryNotes.push('Requires cultivable land record (7/12 or Khatauni) in family name.');
      } else {
        hardDisqualified = true;
      }
    }

    if (
      rules.requiresBusinessIntent &&
      !profile.needsBusinessLoan &&
      profile.occupation !== 'Self-Employed / Entrepreneur'
    ) {
      score -= 12;
    }

    if (scheme.category === 'Housing' && profile.needsHousingSupport) {
      matchedCriteria.push('Matches housing assistance priority');
      score += 15;
    }

    if (rules.socialCategories && !rules.socialCategories.includes('All')) {
      if (rules.socialCategories.includes(profile.socialCategory)) {
        matchedCriteria.push(`Eligible social category (${profile.socialCategory})`);
        score += 10;
      } else if (scheme.id === 'standup-india' && profile.gender === 'Female') {
        matchedCriteria.push('Eligible under Women Entrepreneur quota');
        score += 10;
      } else {
        hardDisqualified = true;
      }
    }

    if (!hardDisqualified && score >= 55) {
      matches.push({
        scheme,
        matchScore: Math.min(99, Math.max(58, Math.round(score))),
        matchedCriteria,
        advisoryNotes,
      });
    }
  }

  matches.sort((a, b) => b.matchScore - a.matchScore);

  return {
    totalMatches: matches.length,
    source: 'mock',
    matches,
  };
}

export function runMockEvaluationMetrics(): EvaluationApiResponse {
  return {
    ...BHARATSETU_EVALUATION_METRICS,
    source: 'mock',
  };
}
