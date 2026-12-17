import { LanguageCode, Scheme, SchemeCategory } from '@/lib/api/types';

type LocalizedLabels = Record<LanguageCode, string>;

const CATEGORY_LABELS: Record<SchemeCategory, LocalizedLabels> = {
  Agriculture: { en: 'Agriculture', hi: 'कृषि', mr: 'कृषी' },
  Education: { en: 'Education', hi: 'शिक्षा', mr: 'शिक्षण' },
  Healthcare: { en: 'Healthcare', hi: 'स्वास्थ्य सेवा', mr: 'आरोग्य सेवा' },
  'Women and Child Welfare': {
    en: 'Women and Child Welfare',
    hi: 'महिला एवं बाल कल्याण',
    mr: 'महिला व बाल कल्याण',
  },
  'Business and Entrepreneurship': {
    en: 'Business and Entrepreneurship',
    hi: 'व्यवसाय और उद्यमिता',
    mr: 'व्यवसाय आणि उद्योजकता',
  },
  Employment: { en: 'Employment', hi: 'रोजगार', mr: 'रोजगार' },
  Housing: { en: 'Housing', hi: 'आवास', mr: 'गृहनिर्माण' },
  'Social Welfare': {
    en: 'Social Welfare',
    hi: 'सामाजिक कल्याण',
    mr: 'सामाजिक कल्याण',
  },
};

const STATE_LABELS: Record<string, LocalizedLabels> = {
  'All India': { en: 'All India', hi: 'अखिल भारत', mr: 'संपूर्ण भारत' },
  'Andhra Pradesh': { en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश', mr: 'आंध्र प्रदेश' },
  Assam: { en: 'Assam', hi: 'असम', mr: 'आसाम' },
  Bihar: { en: 'Bihar', hi: 'बिहार', mr: 'बिहार' },
  Chhattisgarh: { en: 'Chhattisgarh', hi: 'छत्तीसगढ़', mr: 'छत्तीसगड' },
  Delhi: { en: 'Delhi', hi: 'दिल्ली', mr: 'दिल्ली' },
  Gujarat: { en: 'Gujarat', hi: 'गुजरात', mr: 'गुजरात' },
  Haryana: { en: 'Haryana', hi: 'हरियाणा', mr: 'हरियाणा' },
  'Himachal Pradesh': {
    en: 'Himachal Pradesh',
    hi: 'हिमाचल प्रदेश',
    mr: 'हिमाचल प्रदेश',
  },
  Jharkhand: { en: 'Jharkhand', hi: 'झारखंड', mr: 'झारखंड' },
  Karnataka: { en: 'Karnataka', hi: 'कर्नाटक', mr: 'कर्नाटक' },
  Kerala: { en: 'Kerala', hi: 'केरल', mr: 'केरळ' },
  'Madhya Pradesh': { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश', mr: 'मध्य प्रदेश' },
  Maharashtra: { en: 'Maharashtra', hi: 'महाराष्ट्र', mr: 'महाराष्ट्र' },
  Odisha: { en: 'Odisha', hi: 'ओडिशा', mr: 'ओडिशा' },
  Punjab: { en: 'Punjab', hi: 'पंजाब', mr: 'पंजाब' },
  Rajasthan: { en: 'Rajasthan', hi: 'राजस्थान', mr: 'राजस्थान' },
  'Tamil Nadu': { en: 'Tamil Nadu', hi: 'तमिलनाडु', mr: 'तमिळनाडू' },
  Telangana: { en: 'Telangana', hi: 'तेलंगाना', mr: 'तेलंगणा' },
  'Uttar Pradesh': { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश', mr: 'उत्तर प्रदेश' },
  Uttarakhand: { en: 'Uttarakhand', hi: 'उत्तराखंड', mr: 'उत्तराखंड' },
  'West Bengal': { en: 'West Bengal', hi: 'पश्चिम बंगाल', mr: 'पश्चिम बंगाल' },
};

const GOVERNMENT_LEVEL_LABELS: Record<Scheme['governmentLevel'], LocalizedLabels> = {
  Central: { en: 'Central', hi: 'केंद्र सरकार', mr: 'केंद्र शासन' },
  'Centrally Sponsored': {
    en: 'Centrally Sponsored',
    hi: 'केंद्र प्रायोजित',
    mr: 'केंद्र पुरस्कृत',
  },
  State: { en: 'State', hi: 'राज्य सरकार', mr: 'राज्य शासन' },
};

const BENEFIT_TYPE_LABELS: Record<Scheme['benefitType'], LocalizedLabels> = {
  'Direct Cash Transfer': {
    en: 'Direct Cash Transfer',
    hi: 'प्रत्यक्ष नकद अंतरण',
    mr: 'थेट रोख हस्तांतरण',
  },
  'Subsidy & Credit': {
    en: 'Subsidy & Credit',
    hi: 'सब्सिडी और ऋण',
    mr: 'अनुदान व कर्ज',
  },
  'Insurance & Health': {
    en: 'Insurance & Health',
    hi: 'बीमा और स्वास्थ्य',
    mr: 'विमा व आरोग्य',
  },
  'Scholarship & Grant': {
    en: 'Scholarship & Grant',
    hi: 'छात्रवृत्ति और अनुदान',
    mr: 'शिष्यवृत्ती व अनुदान',
  },
  'Housing & Infrastructure': {
    en: 'Housing & Infrastructure',
    hi: 'आवास और अवसंरचना',
    mr: 'गृहनिर्माण व पायाभूत सुविधा',
  },
  'Skill & Employment': {
    en: 'Skill & Employment',
    hi: 'कौशल और रोजगार',
    mr: 'कौशल्य व रोजगार',
  },
  'Financial Inclusion': {
    en: 'Financial Inclusion',
    hi: 'वित्तीय समावेशन',
    mr: 'आर्थिक समावेशन',
  },
  'Agricultural Services': {
    en: 'Agricultural Services',
    hi: 'कृषि सेवाएं',
    mr: 'कृषी सेवा',
  },
};

const ORGANIZATION_LABELS: Record<string, LocalizedLabels> = {
  'All India Council for Technical Education': {
    en: 'All India Council for Technical Education',
    hi: 'अखिल भारतीय तकनीकी शिक्षा परिषद',
    mr: 'अखिल भारतीय तंत्रशिक्षण परिषद',
  },
  'Department of Agriculture & Farmers Welfare': {
    en: 'Department of Agriculture & Farmers Welfare',
    hi: 'कृषि एवं किसान कल्याण विभाग',
    mr: 'कृषी व शेतकरी कल्याण विभाग',
  },
  'Department of Agriculture and Farmers Welfare': {
    en: 'Department of Agriculture and Farmers Welfare',
    hi: 'कृषि एवं किसान कल्याण विभाग',
    mr: 'कृषी व शेतकरी कल्याण विभाग',
  },
  'Department of Economic Affairs': {
    en: 'Department of Economic Affairs',
    hi: 'आर्थिक कार्य विभाग',
    mr: 'आर्थिक व्यवहार विभाग',
  },
  'Department of Financial Services': {
    en: 'Department of Financial Services',
    hi: 'वित्तीय सेवा विभाग',
    mr: 'वित्तीय सेवा विभाग',
  },
  'Department of Fisheries': {
    en: 'Department of Fisheries',
    hi: 'मत्स्य विभाग',
    mr: 'मत्स्यव्यवसाय विभाग',
  },
  'Department of Higher Education': {
    en: 'Department of Higher Education',
    hi: 'उच्च शिक्षा विभाग',
    mr: 'उच्च शिक्षण विभाग',
  },
  'Department of Rural Development': {
    en: 'Department of Rural Development',
    hi: 'ग्रामीण विकास विभाग',
    mr: 'ग्रामविकास विभाग',
  },
  'Department of School Education and Literacy': {
    en: 'Department of School Education and Literacy',
    hi: 'स्कूली शिक्षा एवं साक्षरता विभाग',
    mr: 'शालेय शिक्षण व साक्षरता विभाग',
  },
  'Department of Social Justice & Empowerment': {
    en: 'Department of Social Justice & Empowerment',
    hi: 'सामाजिक न्याय और अधिकारिता विभाग',
    mr: 'सामाजिक न्याय व सक्षमीकरण विभाग',
  },
  'Khadi and Village Industries Commission (KVIC)': {
    en: 'Khadi and Village Industries Commission (KVIC)',
    hi: 'खादी और ग्रामोद्योग आयोग (केवीआईसी)',
    mr: 'खादी व ग्रामोद्योग आयोग (केव्हीआयसी)',
  },
  'Ministry of Housing and Urban Affairs': {
    en: 'Ministry of Housing and Urban Affairs',
    hi: 'आवासन और शहरी कार्य मंत्रालय',
    mr: 'गृहनिर्माण आणि शहरी कार्य मंत्रालय',
  },
  'Ministry of Micro, Small and Medium Enterprises': {
    en: 'Ministry of Micro, Small and Medium Enterprises',
    hi: 'सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय',
    mr: 'सूक्ष्म, लघु व मध्यम उद्योग मंत्रालय',
  },
  'Ministry of New and Renewable Energy': {
    en: 'Ministry of New and Renewable Energy',
    hi: 'नवीन और नवीकरणीय ऊर्जा मंत्रालय',
    mr: 'नवीन व नवीकरणीय ऊर्जा मंत्रालय',
  },
  'Ministry of Petroleum and Natural Gas': {
    en: 'Ministry of Petroleum and Natural Gas',
    hi: 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
    mr: 'पेट्रोलियम आणि नैसर्गिक वायू मंत्रालय',
  },
  'Ministry of Skill Development and Entrepreneurship': {
    en: 'Ministry of Skill Development and Entrepreneurship',
    hi: 'कौशल विकास और उद्यमिता मंत्रालय',
    mr: 'कौशल्य विकास आणि उद्योजकता मंत्रालय',
  },
  'Ministry of Women and Child Development': {
    en: 'Ministry of Women and Child Development',
    hi: 'महिला और बाल विकास मंत्रालय',
    mr: 'महिला आणि बाल विकास मंत्रालय',
  },
  'National Health Authority (NHA)': {
    en: 'National Health Authority (NHA)',
    hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (एनएचए)',
    mr: 'राष्ट्रीय आरोग्य प्राधिकरण (एनएचए)',
  },
  'Pension Fund Regulatory and Development Authority (PFRDA)': {
    en: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    hi: 'पेंशन निधि विनियामक और विकास प्राधिकरण (पीएफआरडीए)',
    mr: 'निवृत्तिवेतन निधी नियामक आणि विकास प्राधिकरण (पीएफआरडीए)',
  },
  'Women and Child Development Department': {
    en: 'Women and Child Development Department',
    hi: 'महिला और बाल विकास विभाग',
    mr: 'महिला आणि बाल विकास विभाग',
  },
  'Government of Maharashtra': {
    en: 'Government of Maharashtra',
    hi: 'महाराष्ट्र सरकार',
    mr: 'महाराष्ट्र शासन',
  },
  'Ministry of Agriculture & Farmers Welfare': {
    en: 'Ministry of Agriculture & Farmers Welfare',
    hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    mr: 'कृषी व शेतकरी कल्याण मंत्रालय',
  },
  'Ministry of Agriculture and Farmers Welfare': {
    en: 'Ministry of Agriculture and Farmers Welfare',
    hi: 'कृषि एवं किसान कल्याण मंत्रालय',
    mr: 'कृषी व शेतकरी कल्याण मंत्रालय',
  },
  'Ministry of Education': {
    en: 'Ministry of Education',
    hi: 'शिक्षा मंत्रालय',
    mr: 'शिक्षण मंत्रालय',
  },
  'Ministry of Finance': {
    en: 'Ministry of Finance',
    hi: 'वित्त मंत्रालय',
    mr: 'वित्त मंत्रालय',
  },
  'Ministry of Fisheries, Animal Husbandry and Dairying': {
    en: 'Ministry of Fisheries, Animal Husbandry and Dairying',
    hi: 'मत्स्यपालन, पशुपालन और डेयरी मंत्रालय',
    mr: 'मत्स्यव्यवसाय, पशुसंवर्धन आणि दुग्धव्यवसाय मंत्रालय',
  },
  'Ministry of Health & Family Welfare': {
    en: 'Ministry of Health & Family Welfare',
    hi: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
    mr: 'आरोग्य व कुटुंब कल्याण मंत्रालय',
  },
  'Ministry of Rural Development': {
    en: 'Ministry of Rural Development',
    hi: 'ग्रामीण विकास मंत्रालय',
    mr: 'ग्रामविकास मंत्रालय',
  },
  'Ministry of Social Justice & Empowerment': {
    en: 'Ministry of Social Justice & Empowerment',
    hi: 'सामाजिक न्याय और अधिकारिता मंत्रालय',
    mr: 'सामाजिक न्याय व सक्षमीकरण मंत्रालय',
  },
};

export interface SchemeUiCopy {
  all: string;
  allCategories: string;
  categoryLabel: string;
  governmentLevel: string;
  unavailable: string;
  contentUnavailable: string;
  translationNotice: string;
  relevance: string;
  match: string;
  portal: string;
  viewDetails: string;
  officialWebsiteLabel: string;
  backToSearch: string;
  schemeOverview: string;
  benefitsProvided: string;
  eligibilityCriteria: string;
  requiredDocuments: string;
  applicationProcedure: string;
  officialPortalVerification: string;
  implementingDepartment: string;
  applicableJurisdiction: string;
  benefitClassification: string;
  lastVerifiedDate: string;
  visitOfficialWebsite: string;
  checkEligibility: string;
  similarSchemes: string;
  similarRanking: string;
  previewLanguage: string;
}

export const SCHEME_UI_COPY: Record<LanguageCode, SchemeUiCopy> = {
  en: {
    all: 'All',
    allCategories: 'All Categories',
    categoryLabel: 'Sector Category',
    governmentLevel: 'Government Level',
    unavailable: 'Translation unavailable',
    contentUnavailable: 'This information is not available in the selected language.',
    translationNotice:
      'Translation not verified. Untranslated details are not shown.',
    relevance: 'Relevance',
    match: 'Match',
    portal: 'Portal',
    viewDetails: 'View Details',
    officialWebsiteLabel: 'Official website for {scheme}',
    backToSearch: 'Back to Scheme Search',
    schemeOverview: 'Scheme Overview',
    benefitsProvided: 'Benefits Provided',
    eligibilityCriteria: 'Eligibility Criteria',
    requiredDocuments: 'Required Documents',
    applicationProcedure: 'Application Procedure',
    officialPortalVerification: 'Official Portal & Verification',
    implementingDepartment: 'Implementing Department',
    applicableJurisdiction: 'Applicable Jurisdiction',
    benefitClassification: 'Benefit Classification',
    lastVerifiedDate: 'Last Verified Date',
    visitOfficialWebsite: 'Visit Official Government Website',
    checkEligibility: 'Check Your Eligibility Profile',
    similarSchemes: 'Similar Government Schemes',
    similarRanking: 'Ranked with BharatGen Param 2 embeddings and pgvector cosine similarity.',
    previewLanguage: 'Preview summary language',
  },
  hi: {
    all: 'सभी',
    allCategories: 'सभी श्रेणियां',
    categoryLabel: 'श्रेणी',
    governmentLevel: 'सरकारी स्तर',
    unavailable: 'इस भाषा में अनुवाद उपलब्ध नहीं है',
    contentUnavailable: 'इस जानकारी का अनुवाद इस भाषा में उपलब्ध नहीं है।',
    translationNotice:
      'अनुवाद की पुष्टि नहीं हुई है। जिन विवरणों का अनुवाद उपलब्ध नहीं है, वे यहाँ नहीं दिखाए जाएँगे।',
    relevance: 'प्रासंगिकता',
    match: 'मेल',
    portal: 'पोर्टल',
    viewDetails: 'विवरण देखें',
    officialWebsiteLabel: '{scheme} की आधिकारिक वेबसाइट',
    backToSearch: 'योजना खोज पर वापस जाएं',
    schemeOverview: 'योजना का परिचय',
    benefitsProvided: 'योजना के लाभ',
    eligibilityCriteria: 'पात्रता मानदंड',
    requiredDocuments: 'आवश्यक दस्तावेज़',
    applicationProcedure: 'आवेदन प्रक्रिया',
    officialPortalVerification: 'आधिकारिक पोर्टल और सत्यापन',
    implementingDepartment: 'कार्यान्वयन विभाग',
    applicableJurisdiction: 'लागू क्षेत्र',
    benefitClassification: 'लाभ का वर्गीकरण',
    lastVerifiedDate: 'अंतिम सत्यापन तिथि',
    visitOfficialWebsite: 'आधिकारिक सरकारी वेबसाइट पर जाएं',
    checkEligibility: 'अपनी पात्रता जांचें',
    similarSchemes: 'इसी तरह की सरकारी योजनाएं',
    similarRanking: 'भारतजेन Param 2 एम्बेडिंग और pgvector कोसाइन समानता के आधार पर क्रमित।',
    previewLanguage: 'सारांश की भाषा चुनें',
  },
  mr: {
    all: 'सर्व',
    allCategories: 'सर्व श्रेणी',
    categoryLabel: 'श्रेणी',
    governmentLevel: 'शासन स्तर',
    unavailable: 'या भाषेत भाषांतर उपलब्ध नाही',
    contentUnavailable: 'या माहितीचे या भाषेत भाषांतर उपलब्ध नाही.',
    translationNotice:
      'भाषांतराची पडताळणी झालेली नाही. ज्या तपशीलांचे भाषांतर उपलब्ध नाही, ते येथे दाखवले जाणार नाहीत.',
    relevance: 'संबंधितता',
    match: 'जुळणी',
    portal: 'पोर्टल',
    viewDetails: 'तपशील पहा',
    officialWebsiteLabel: '{scheme} यांची अधिकृत वेबसाइट',
    backToSearch: 'योजना शोधाकडे परत जा',
    schemeOverview: 'योजनेचा आढावा',
    benefitsProvided: 'योजनेचे लाभ',
    eligibilityCriteria: 'पात्रता निकष',
    requiredDocuments: 'आवश्यक कागदपत्रे',
    applicationProcedure: 'अर्ज प्रक्रिया',
    officialPortalVerification: 'अधिकृत पोर्टल आणि पडताळणी',
    implementingDepartment: 'अंमलबजावणी विभाग',
    applicableJurisdiction: 'लागू क्षेत्र',
    benefitClassification: 'लाभाचे वर्गीकरण',
    lastVerifiedDate: 'शेवटची पडताळणी तारीख',
    visitOfficialWebsite: 'अधिकृत शासकीय वेबसाइटला भेट द्या',
    checkEligibility: 'तुमची पात्रता तपासा',
    similarSchemes: 'समान शासकीय योजना',
    similarRanking: 'भारतजेन Param 2 एम्बेडिंग आणि pgvector कोसाइन समानतेनुसार क्रमवारी.',
    previewLanguage: 'आढाव्याची भाषा निवडा',
  },
};

export function localizeCategory(
  value: SchemeCategory,
  language: LanguageCode
): string {
  return CATEGORY_LABELS[value][language];
}

export function localizeState(value: string, language: LanguageCode): string {
  return (
    STATE_LABELS[value]?.[language] ??
    (language === 'en' ? value : SCHEME_UI_COPY[language].unavailable)
  );
}

export function localizeGovernmentLevel(
  value: Scheme['governmentLevel'],
  language: LanguageCode
): string {
  return GOVERNMENT_LEVEL_LABELS[value][language];
}

export function localizeBenefitType(
  value: Scheme['benefitType'],
  language: LanguageCode
): string {
  return BENEFIT_TYPE_LABELS[value][language];
}

export function localizeOrganization(
  value: string,
  language: LanguageCode
): string {
  return (
    ORGANIZATION_LABELS[value]?.[language] ??
    (language === 'en' ? value : SCHEME_UI_COPY[language].unavailable)
  );
}
