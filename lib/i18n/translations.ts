import { LanguageCode } from '../api/types';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  uiTranslationAvailable: boolean;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', uiTranslationAvailable: true },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', uiTranslationAvailable: true },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', uiTranslationAvailable: true },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', uiTranslationAvailable: false },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', uiTranslationAvailable: false },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', uiTranslationAvailable: false },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', uiTranslationAvailable: false },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', uiTranslationAvailable: false },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', uiTranslationAvailable: false },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', uiTranslationAvailable: false },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', uiTranslationAvailable: false },
];

export interface LocalizedUiCopy {
  heroHeadline: string;
  heroSubheading: string;
  searchPlaceholder: string;
  searchButton: string;
  queryLanguageLabel: string;
  stateLabel: string;
  categoryLabel: string;
  allCategoriesLabel: string;
  allSectorsLabel: string;
  sampleQueriesLabel: string;
  sampleQueries: { label: string; query: string; category?: string }[];
}

export const UI_COPY_BY_LANGUAGE: Partial<Record<LanguageCode, LocalizedUiCopy>> = {
  en: {
    heroHeadline: 'Government Benefits. One Search. Every Language.',
    heroSubheading:
      'Describe your needs in any of 11 supported languages to discover relevant central and state welfare schemes.',
    searchPlaceholder:
      'Describe your situation (e.g., "small farmer needing crop insurance or ₹6,000 yearly support")',
    searchButton: 'Search Schemes',
    queryLanguageLabel: 'Query Language',
    stateLabel: 'State / UT',
    categoryLabel: 'Category',
    allCategoriesLabel: 'All Categories',
    allSectorsLabel: 'All Sectors',
    sampleQueriesLabel: 'Try a sample query:',
    sampleQueries: [
      {
        label: 'Crop insurance & income support for small farmers',
        query: 'small farmer needing crop insurance and annual financial assistance',
      },
      {
        label: 'Collateral-free loan for starting a small business',
        query: 'collateral free loan for micro enterprise and small business startup',
      },
      {
        label: 'Scholarship for college students from low-income families',
        query: 'post matric scholarship for college student from low income family',
      },
    ],
  },
  hi: {
    heroHeadline: 'सरकारी योजनाएं। एक खोज। हर भाषा।',
    heroSubheading:
      'अपनी आवश्यकता को सरल हिन्दी, मराठी या अंग्रेज़ी में लिखें और केंद्र व राज्य सरकार की उपयुक्त कल्याणकारी योजनाएं खोजें।',
    searchPlaceholder:
      'अपनी आवश्यकता लिखें (जैसे: "छोटे किसान के लिए फसल बीमा और सालाना आर्थिक सहायता")',
    searchButton: 'योजनाएं खोजें',
    queryLanguageLabel: 'खोज की भाषा',
    stateLabel: 'राज्य / केंद्रशासित प्रदेश',
    categoryLabel: 'श्रेणी',
    allCategoriesLabel: 'सभी श्रेणियां',
    allSectorsLabel: 'सभी क्षेत्र',
    sampleQueriesLabel: 'उदाहरण खोजें:',
    sampleQueries: [
      {
        label: 'छोटे किसानों के लिए फसल बीमा और ₹6,000 सहायता',
        query: 'छोटे किसान के लिए फसल बीमा और सालाना आर्थिक सहायता योजना',
      },
      {
        label: 'नया व्यवसाय शुरू करने के लिए बिना गारंटी लोन',
        query: 'छोटा व्यवसाय शुरू करने के लिए बिना गारंटी ऋण और सब्सिडी',
      },
      {
        label: 'महिलाओं और बेटियों की शिक्षा के लिए बचत योजना',
        query: 'बेटी की पढ़ाई और शादी के लिए सरकारी बचत और महिला सहायता योजना',
      },
    ],
  },
  mr: {
    heroHeadline: 'शासकीय योजना. एक शोध. प्रत्येक भाषा.',
    heroSubheading:
      'तुमची गरज सोप्या मराठी, हिन्दी किंवा इंग्रजी भाषेत लिहा आणि केंद्र व राज्य शासनाच्या योग्य कल्याणकारी योजना शोधा.',
    searchPlaceholder:
      'तुमची गरज लिहा (उदा. "लहान शेतकऱ्यासाठी पीक विमा किंवा वार्षिक आर्थिक मदत")',
    searchButton: 'योजना शोधा',
    queryLanguageLabel: 'शोधाची भाषा',
    stateLabel: 'राज्य / केंद्रशासित प्रदेश',
    categoryLabel: 'श्रेणी',
    allCategoriesLabel: 'सर्व श्रेणी',
    allSectorsLabel: 'सर्व क्षेत्रे',
    sampleQueriesLabel: 'उदाहरण शोध:',
    sampleQueries: [
      {
        label: 'शेतकऱ्यांसाठी पीक विमा आणि आर्थिक मदत',
        query: 'लहान शेतकऱ्यांसाठी पीक विमा आणि वार्षिक आर्थिक मदत योजना',
      },
      {
        label: 'महिलांसाठी दरमहा आर्थिक सहाय्य योजना',
        query: 'महाराष्ट्रातील महिलांसाठी मासिक आर्थिक सहाय्य आणि स्वावलंबन योजना',
      },
      {
        label: 'स्वतःचा उद्योग सुरू करण्यासाठी कर्ज आणि अनुदान',
        query: 'लहान व्यवसाय सुरू करण्यासाठी विनातारण कर्ज आणि सरकारी अनुदान',
      },
    ],
  },
};

export function getUiCopy(language: LanguageCode): LocalizedUiCopy {
  return UI_COPY_BY_LANGUAGE[language] ?? UI_COPY_BY_LANGUAGE.en!;
}

export function isUiTranslationAvailable(language: LanguageCode): boolean {
  return SUPPORTED_LANGUAGES.find((option) => option.code === language)
    ?.uiTranslationAvailable ?? false;
}
