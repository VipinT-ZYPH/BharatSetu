import { Scheme } from '../../lib/api/types';

export const SCHEMES_DATASET: Scheme[] = [
  {
    id: 'pm-kisan',
    slug: 'pm-kisan-samman-nidhi',
    title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    department: 'Department of Agriculture & Farmers Welfare',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Agriculture',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Direct Cash Transfer',
    benefitHeadline: '₹6,000 per year in three equal installments',
    shortDescription:
      'Direct income support of ₹6,000 annually transferred to bank accounts of eligible landholding farmer families to cover agricultural input expenses.',
    fullDescription:
      'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector Scheme providing assured supplemental income to all landholding farmer families across India. Under the scheme, ₹6,000 per year is disbursed in three equal four-monthly installments of ₹2,000 directly into Aadhaar-seeded bank accounts through Direct Benefit Transfer (DBT).',
    eligibilityCriteria: [
      'All landholding farmer families having cultivable landholding in their names as per land records.',
      'Applicant must be an Indian citizen aged 18 years or above.',
      'Institutional landholders, current or former constitutional post holders, and income-tax payers are excluded.',
      'Aadhaar must be linked with the beneficiary bank account and e-KYC completed.',
    ],
    benefits: [
      '₹6,000 annual financial assistance delivered directly via DBT.',
      'Three periodic installments of ₹2,000 every four months.',
      'No intermediary fees; full transparency through PM-KISAN beneficiary status portal.',
    ],
    requiredDocuments: [
      'Aadhaar Card (mandatory for e-KYC)',
      'Landholding ownership papers / 7/12 extract or Khatauni',
      'Aadhaar-linked Savings Bank Account passbook',
      'Active mobile number for OTP verification',
    ],
    applicationProcedure: [
      'Visit the official PM-KISAN portal (pmkisan.gov.in) or nearest Common Service Centre (CSC).',
      'Select "New Farmer Registration" and enter your Aadhaar number and state.',
      'Fill in landholding details, bank account IFSC, and upload supporting land records.',
      'Complete Aadhaar e-KYC online or via biometric authentication at a CSC.',
      'Track verification status from the District Nodal Officer on the portal.',
    ],
    officialUrl: 'https://pmkisan.gov.in/',
    lastVerifiedDate: '2026-11-18',
    featured: true,
    translations: {
      en: {
        title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
        shortDescription:
          'Direct income support of ₹6,000 annually to landholding farmer families for agricultural needs.',
        keywords: ['farmer', 'agriculture', 'kisan', 'income support', '6000', 'cash transfer', 'landholding', 'cultivation', 'seeds'],
      },
      hi: {
        title: 'प्रधानमंत्री किसान सम्मान निधि (पीएम-किसान)',
        shortDescription:
          'खेती की जरूरतों के लिए भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की सीधी आय सहायता।',
        keywords: ['किसान', 'खेती', 'कृषि', '6000', 'आर्थिक सहायता', 'निधि', 'जमीन', 'छोटे किसान', 'खाद बीज'],
      },
      mr: {
        title: 'प्रधानमंत्री किसान सन्मान निधी (पीएम-किसान)',
        shortDescription:
          'शेतकरी कुटुंबांना शेतीच्या खर्चासाठी दरवर्षी ₹6,000 ची थेट आर्थिक मदत.',
        keywords: ['शेतकरी', 'शेती', 'कृषी', 'पीएम किसान', 'आर्थिक मदत', '6000', 'जमीन', 'लहान शेतकरी', 'सातबारा'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer'],
      genders: ['All'],
      residence: ['All'],
      requiresLandholding: true,
    },
  },
  {
    id: 'pmfby',
    slug: 'pradhan-mantri-fasal-bima-yojana',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    department: 'Department of Agriculture & Farmers Welfare',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Agriculture',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Insurance & Health',
    benefitHeadline: 'Comprehensive crop loss insurance at 1.5%–2% farmer premium',
    shortDescription:
      'Affordable crop insurance covering yield losses from non-preventable natural calamities, pests, and post-harvest damage across Kharif and Rabi seasons.',
    fullDescription:
      'Pradhan Mantri Fasal Bima Yojana (PMFBY) protects farmers against financial distress arising from crop failure due to drought, flood, hailstorm, cyclone, unseasonal rain, or pest attacks. Farmers pay a capped nominal premium of 2% for Kharif crops, 1.5% for Rabi crops, and 5% for commercial/horticultural crops, with the remaining actuarial premium subsidized by Central and State Governments.',
    eligibilityCriteria: [
      'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
      'Farmers must have insurable interest in the insured crop.',
      'Available to both loanee (KCC) and non-loanee farmers on a voluntary basis.',
    ],
    benefits: [
      'Maximum farmer premium capped at 2% (Kharif), 1.5% (Rabi), and 5% (Horticulture).',
      'Coverage from pre-sowing prevented sowing risk to 14-day post-harvest losses.',
      'Satellite and remote-sensing enabled rapid claim assessment and DBT payout.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'Land Record (RoR / 7/12) or valid Tenant / Sharecropper agreement',
      'Bank Account Passbook with IFSC',
      'Sowing Declaration Certificate from Patwari / Gram Panchayat',
    ],
    applicationProcedure: [
      'Register on the National Crop Insurance Portal (pmfby.gov.in) or visit your bank / CSC.',
      'Select the agricultural season (Kharif or Rabi) and notified crop in your district.',
      'Submit land parcel details and pay the subsidized farmer share of the premium before the cut-off date.',
      'Download the insurance policy receipt and report any localized crop damage within 72 hours.',
    ],
    officialUrl: 'https://pmfby.gov.in/',
    lastVerifiedDate: '2026-11-22',
    featured: true,
    translations: {
      en: {
        title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
        shortDescription:
          'Subsidized crop insurance protecting farmers against natural disasters, drought, flood, and yield loss.',
        keywords: ['crop insurance', 'fasal bima', 'farmer', 'drought', 'flood', 'hailstorm', 'agriculture', 'kharif', 'rabi'],
      },
      hi: {
        title: 'प्रधानमंत्री फसल बीमा योजना (पीएमएफबीवाई)',
        shortDescription:
          'सूखा, बाढ़, ओलावृष्टि और प्राकृतिक आपदाओं से फसल नुकसान पर किसानों को सस्ता फसल बीमा संरक्षण।',
        keywords: ['फसल बीमा', 'किसान', 'नुकसान', 'बाढ़', 'सूखा', 'कृषि बीमा', 'खरीफ', 'रबी'],
      },
      mr: {
        title: 'प्रधानमंत्री पीक विमा योजना (पीएमएफबीवाय)',
        shortDescription:
          'अतिवृष्टी, दुष्काळ, गारपीट आणि नैसर्गिक आपत्तींमुळे होणाऱ्या पीक नुकसानीपासून शेतकऱ्यांना विमा संरक्षण.',
        keywords: ['पीक विमा', 'शेतकरी', 'नुकसान भरपाई', 'दुष्काळ', 'अतिवृष्टी', 'कृषी', 'खरीप', 'रब्बी'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer'],
      genders: ['All'],
      residence: ['All'],
    },
  },
  {
    id: 'pm-kusum',
    slug: 'pm-kusum-solar-pump-yojana',
    title: 'PM-KUSUM Solar Agriculture Pump Scheme',
    department: 'Ministry of New and Renewable Energy',
    ministry: 'Ministry of New and Renewable Energy',
    category: 'Agriculture',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Subsidy & Credit',
    benefitHeadline: 'Up to 60% subsidy on standalone solar irrigation pumps',
    shortDescription:
      'Financial assistance for farmers to install standalone off-grid solar water pumps or solarize existing grid-connected agricultural pumps.',
    fullDescription:
      'Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM) eliminates farmers’ dependence on diesel and unreliable daytime grid electricity by subsidizing standalone solar pumps up to 7.5 HP and supporting decentralized grid-connected solar power plants on barren agricultural land.',
    eligibilityCriteria: [
      'Individual farmers, Water User Associations, or Farmer Producer Organizations (FPOs).',
      'Priority given to small and marginal farmers and regions with dark-zone groundwater conservation needs.',
      'Valid agricultural landholding and irrigation requirement.',
    ],
    benefits: [
      '30% Central subsidy + 30% State subsidy (60% total subsidy; up to 80% in North-East/hill states).',
      'Bank loan facility for up to 30% of the benchmark system cost.',
      'Option to sell surplus solar electricity back to the local DISCOM for extra income.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'Agricultural Land Records (Khasra/Khatauni or 7/12)',
      'Bank Account Details',
      'Passport-sized photograph & mobile number',
    ],
    applicationProcedure: [
      'Apply through your respective State Nodal Agency (e.g., MSEDCL/MEDA in Maharashtra or UP NEDA) portal.',
      'Choose pump capacity (2 HP to 7.5 HP) and submit land and irrigation source details.',
      'Upon selection, deposit the 10%–40% beneficiary contribution after subsidy.',
      'Empaneled vendor installs and commissions the solar pump with 5-year maintenance warranty.',
    ],
    officialUrl: 'https://pmkusum.mnre.gov.in/',
    lastVerifiedDate: '2026-10-30',
    translations: {
      en: {
        title: 'PM-KUSUM Solar Agriculture Pump Scheme',
        shortDescription:
          'Up to 60% government subsidy for farmers to install solar water pumps for irrigation.',
        keywords: ['solar pump', 'irrigation', 'electricity', 'farmer', 'kusum', 'subsidy', 'diesel'],
      },
      hi: {
        title: 'पीएम-कुसुम सोलर पंप योजना',
        shortDescription:
          'सिंचाई के लिए सौर ऊर्जा पंप लगाने पर किसानों को 60% तक सरकारी सब्सिडी।',
        keywords: ['सोलर पंप', 'सिंचाई', 'बिजली', 'किसान', 'सब्सिडी', 'कुसुम'],
      },
      mr: {
        title: 'पीएम-कुसुम सौर कृषी पंप योजना',
        shortDescription:
          'शेतीच्या सिंचनासाठी सौर पंप बसवण्यासाठी शेतकऱ्यांना ६०% पर्यंत शासकीय अनुदान.',
        keywords: ['सौर पंप', 'सोलर पंप', 'सिंचन', 'शेतकरी', 'अनुदान', 'वीज'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      occupations: ['Farmer'],
      requiresLandholding: true,
    },
  },
  {
    id: 'nsp-post-matric',
    slug: 'national-post-matric-scholarship',
    title: 'National Post-Matric Scholarship Scheme',
    department: 'Department of Social Justice & Empowerment',
    ministry: 'Ministry of Social Justice & Empowerment',
    category: 'Education',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Scholarship & Grant',
    benefitHeadline: '100% tuition fee reimbursement plus annual maintenance allowance',
    shortDescription:
      'Financial aid for students from SC, ST, OBC, and EWS backgrounds pursuing Class 11, diploma, undergraduate, or postgraduate studies.',
    fullDescription:
      'The National Post-Matric Scholarship Scheme enables meritorious students from economically disadvantaged and marginalized families to pursue higher education without financial barriers. It covers compulsory non-refundable institutional fees alongside a monthly academic maintenance allowance transferred directly to the student’s bank account.',
    eligibilityCriteria: [
      'Indian national studying in Class 11, 12, ITI, Diploma, Degree, or Postgraduate courses at recognized institutions.',
      'Annual family income should not exceed ₹2,50,000 (₹2.5 lakh) for SC/ST/OBC categories as per scheme norms.',
      'Minimum 75% attendance requirement during the academic term.',
    ],
    benefits: [
      'Full reimbursement of compulsory tuition, examination, and library fees.',
      'Academic maintenance allowance ranging from ₹2,300 to ₹13,500 per annum depending on course group and hosteller status.',
      'Direct Aadhaar-based transfer eliminating delays in fee settlement.',
    ],
    requiredDocuments: [
      'Aadhaar Card and Student Bank Account Passbook',
      'Annual Family Income Certificate issued by Tehsildar/Competent Authority',
      'Caste / Community Certificate (if applicable)',
      'Previous academic year mark sheet and Bonafide Student Certificate',
    ],
    applicationProcedure: [
      'Complete One-Time Registration (OTR) on the National Scholarship Portal (scholarships.gov.in).',
      'Select the relevant Post-Matric Scholarship scheme matching your category and state.',
      'Upload scanned income, caste, and fee receipt documents and submit for Institute verification.',
      'Track Institute, District, and State Nodal approvals on the NSP dashboard.',
    ],
    officialUrl: 'https://scholarships.gov.in/',
    lastVerifiedDate: '2026-11-25',
    featured: true,
    translations: {
      en: {
        title: 'National Post-Matric Scholarship Scheme',
        shortDescription:
          'Tuition fee waiver and academic allowance for college and senior secondary students from low-income families.',
        keywords: ['scholarship', 'student', 'college', 'education', 'tuition', 'fee', 'low income', 'post matric'],
      },
      hi: {
        title: 'राष्ट्रीय पोस्ट-मैट्रिक छात्रवृत्ति योजना',
        shortDescription:
          'कम आय वाले परिवारों के कॉलेज और उच्चतर माध्यमिक छात्रों के लिए ट्यूशन फीस और वार्षिक छात्रवृत्ति सहायता।',
        keywords: ['छात्रवृत्ति', 'शिक्षा', 'कॉलेज', 'विद्यार्थी', 'फीस माफी', 'पढ़ाई', 'कम आय'],
      },
      mr: {
        title: 'राष्ट्रीय मॅट्रिकोत्तर शिष्यवृत्ती योजना',
        shortDescription:
          'कमी उत्पन्न असलेल्या कुटुंबातील महाविद्यालयीन विद्यार्थ्यांसाठी शिक्षण शुल्क प्रतिपूर्ती आणि निर्वाह भत्ता.',
        keywords: ['शिष्यवृत्ती', 'शिक्षण', 'विद्यार्थी', 'महाविद्यालय', 'फी माफी', 'कॉलेज'],
      },
    },
    eligibilityRules: {
      minAge: 15,
      maxAge: 32,
      maxAnnualIncomeInr: 250000,
      occupations: ['Student'],
      socialCategories: ['SC', 'ST', 'OBC', 'EWS'],
      requiresStudentStatus: true,
    },
  },
  {
    id: 'pm-yasasvi',
    slug: 'pm-yasasvi-higher-education-scholarship',
    title: 'PM-YASASVI Central Sector Scholarship Scheme',
    department: 'Department of Social Justice & Empowerment',
    ministry: 'Ministry of Social Justice & Empowerment',
    category: 'Education',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Scholarship & Grant',
    benefitHeadline: 'Up to ₹1,25,000 per year for Class 9–12 and Top Class Colleges',
    shortDescription:
      'Merit-cum-means financial support for OBC, EBC, and DNT students studying in recognized top schools and higher education institutions.',
    fullDescription:
      'PM Young Achievers Scholarship Award Scheme for Vibrant India (PM-YASASVI) consolidates scholarship and hostel support for OBC, Economically Backward Class (EBC), and De-notified Tribe (DNT) students, helping talented youth study in premier residential schools and top-ranked colleges.',
    eligibilityCriteria: [
      'Belonging to OBC, EBC, or DNT category.',
      'Annual parental income from all sources must not exceed ₹2,50,000.',
      'Enrolled in Class 9, Class 11, or Top Class notified institutions.',
    ],
    benefits: [
      'Up to ₹75,000 per annum for Class 9 & 10 students.',
      'Up to ₹1,25,000 per annum for Class 11 & 12 and notified premier college students.',
      'Covers school/college tuition fees, hostel charges, and books.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'OBC / EBC / DNT Certificate',
      'Family Income Certificate',
      'School/College Admission Proof & Previous Marksheet',
    ],
    applicationProcedure: [
      'Register on scholarships.gov.in or the NTA YASASVI portal when applications open.',
      'Verify academic records and income certificate through your school or college nodal officer.',
      'Receive direct scholarship disbursement into your Aadhaar-seeded student bank account.',
    ],
    officialUrl: 'https://yet.nta.ac.in/',
    lastVerifiedDate: '2026-10-15',
    translations: {
      en: {
        title: 'PM-YASASVI Central Sector Scholarship Scheme',
        shortDescription:
          'Merit scholarship up to ₹1.25 lakh annually for OBC and EBC students in top schools and colleges.',
        keywords: ['yasasvi', 'scholarship', 'obc', 'student', 'school', 'college', 'education'],
      },
      hi: {
        title: 'पीएम-यशस्वी छात्रवृत्ति योजना',
        shortDescription:
          'ओबीसी और आर्थिक रूप से पिछड़े वर्ग के छात्रों के लिए ₹1.25 लाख तक की वार्षिक छात्रवृत्ति।',
        keywords: ['यशस्वी', 'छात्रवृत्ति', 'ओबीसी', 'शिक्षा', 'स्कूल', 'कॉलेज'],
      },
      mr: {
        title: 'पीएम-यशस्वी शिष्यवृत्ती योजना',
        shortDescription:
          'इतर मागासवर्गीय आणि आर्थिकदृष्ट्या दुर्बल विद्यार्थ्यांसाठी दरवर्षी ₹1.25 लाखांपर्यंत शिष्यवृत्ती.',
        keywords: ['यशस्वी', 'शिष्यवृत्ती', 'ओबीसी', 'शिक्षण', 'शाळा', 'महाविद्यालय'],
      },
    },
    eligibilityRules: {
      minAge: 13,
      maxAge: 28,
      maxAnnualIncomeInr: 250000,
      occupations: ['Student'],
      socialCategories: ['OBC', 'EWS'],
      requiresStudentStatus: true,
    },
  },
  {
    id: 'sukanya-samriddhi',
    slug: 'sukanya-samriddhi-yojana',
    title: 'Sukanya Samriddhi Yojana (SSY)',
    department: 'Department of Economic Affairs',
    ministry: 'Ministry of Finance',
    category: 'Women and Child Welfare',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Direct Cash Transfer',
    benefitHeadline: '8.2% tax-free interest savings account for girl child future',
    shortDescription:
      'Government-backed long-term savings scheme for girl children under 10 years, offering high tax-free returns for higher education and marriage.',
    fullDescription:
      'Launched under the Beti Bachao Beti Padhao campaign, Sukanya Samriddhi Yojana encourages parents to build a dedicated education and future security corpus for their girl child. Contributions enjoy Section 80C tax exemption, and both interest earned and maturity proceeds are 100% tax-free.',
    eligibilityCriteria: [
      'Account can be opened by parents or legal guardians of a girl child below 10 years of age.',
      'Maximum of two accounts per family (exception allowed for twin/triplet girl births).',
      'Minimum annual deposit is ₹250; maximum is ₹1,50,000 per financial year.',
    ],
    benefits: [
      'Guaranteed government-backed interest rate (8.2% p.a., compounded annually).',
      'Triple-exempt (EEE) tax status under Income Tax Act.',
      '50% withdrawal allowed once the girl attains age 18 for higher education expenses.',
    ],
    requiredDocuments: [
      'Girl Child Birth Certificate',
      'Parent/Guardian Aadhaar Card and PAN Card',
      'Address Proof and Passport-size photographs',
    ],
    applicationProcedure: [
      'Visit any India Post Office or authorized public/private sector bank branch.',
      'Complete Form-1 (SSY Account Opening Form) and attach the birth certificate and guardian KYC.',
      'Make an initial deposit starting from ₹250 via cash, cheque, or online transfer.',
      'Manage deposits online via India Post Payments Bank or net banking.',
    ],
    officialUrl: 'https://www.nsiindia.gov.in/',
    lastVerifiedDate: '2026-11-12',
    featured: true,
    translations: {
      en: {
        title: 'Sukanya Samriddhi Yojana (SSY)',
        shortDescription:
          'High-interest tax-free government savings scheme for girl child education and future security.',
        keywords: ['girl child', 'daughter', 'women', 'savings', 'education', 'sukanya', 'beti'],
      },
      hi: {
        title: 'सुकन्या समृद्धि योजना (एसएसवाई)',
        shortDescription:
          'बेटी की उच्च शिक्षा और भविष्य की सुरक्षा के लिए उच्च ब्याज दर वाली कर-मुक्त सरकारी बचत योजना।',
        keywords: ['बेटी', 'सुकन्या', 'बचत', 'बालिका', 'महिला', 'शिक्षा', 'ब्याज'],
      },
      mr: {
        title: 'सुकन्या समृद्धी योजना (एसएसवाय)',
        shortDescription:
          'मुलीच्या उच्च शिक्षणासाठी आणि सुरक्षित भविष्यासाठी करमुक्त आणि उच्च व्याजदर असलेली शासकीय बचत योजना.',
        keywords: ['मुलगी', 'सुकन्या', 'बचत', 'महिला', 'शिक्षण', 'कन्या'],
      },
    },
    eligibilityRules: {
      genders: ['Female'],
      maxAge: 10,
    },
  },
  {
    id: 'ladki-bahin-maharashtra',
    slug: 'mukhyamantri-majhi-ladki-bahin-yojana',
    title: 'Mukhyamantri Majhi Ladki Bahin Yojana',
    department: 'Women and Child Development Department',
    ministry: 'Government of Maharashtra',
    category: 'Women and Child Welfare',
    applicableState: 'Maharashtra',
    governmentLevel: 'State',
    benefitType: 'Direct Cash Transfer',
    benefitHeadline: '₹1,500 monthly direct financial assistance for women',
    shortDescription:
      'State welfare scheme providing ₹1,500 per month directly to eligible women aged 21–65 in Maharashtra for financial independence and nutrition.',
    fullDescription:
      'Mukhyamantri Majhi Ladki Bahin Yojana supports economic empowerment, health, and nutrition of women in Maharashtra. Eligible married, widowed, divorced, abandoned, or destitute women—and one unmarried woman per household—receive ₹1,500 monthly via Aadhaar-linked DBT.',
    eligibilityCriteria: [
      'Applicant must be a permanent resident woman of Maharashtra.',
      'Age between 21 and 65 years.',
      'Combined annual family income must not exceed ₹2,50,000.',
      'Family must not own a four-wheeler (excluding tractors) or have an income-tax paying member.',
    ],
    benefits: [
      '₹1,500 per month (₹18,000 per year) credited directly to the woman’s Aadhaar-linked bank account.',
      'Supports household nutrition, healthcare, and personal financial autonomy.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'Maharashtra Domicile Certificate (or 15-year-old Ration Card / Voter ID / Birth Certificate)',
      'Income Certificate (or Yellow / Orange Ration Card)',
      'Aadhaar-seeded Bank Passbook & Self-Declaration (Hamipatra)',
    ],
    applicationProcedure: [
      'Apply online via the Nari Shakti Doot app / official Maharashtra Ladki Bahin portal, or visit an Anganwadi Sevika / Setu Suvidha Kendra.',
      'Upload KYC, domicile proof, income proof, and bank passbook.',
      'Complete Aadhaar e-KYC and wait for Tehsil/Municipal Committee verification.',
    ],
    officialUrl: 'https://ladakibahin.maharashtra.gov.in/',
    lastVerifiedDate: '2026-11-28',
    featured: true,
    translations: {
      en: {
        title: 'Mukhyamantri Majhi Ladki Bahin Yojana',
        shortDescription:
          'Monthly ₹1,500 financial assistance for women aged 21–65 in Maharashtra from low-income households.',
        keywords: ['maharashtra', 'women', 'ladki bahin', 'monthly assistance', '1500', 'financial support'],
      },
      hi: {
        title: 'मुख्यमंत्री माझी लाडकी बहिन योजना',
        shortDescription:
          'महाराष्ट्र की 21 से 65 वर्ष आयु की पात्र महिलाओं को हर महीने ₹1,500 की सीधी आर्थिक सहायता।',
        keywords: ['महाराष्ट्र', 'महिला', 'लाडकी बहिन', '1500', 'मासिक सहायता'],
      },
      mr: {
        title: 'मुख्यमंत्री माझी लाडकी बहीण योजना',
        shortDescription:
          'महाराष्ट्रातील २१ ते ६५ वयोगटातील पात्र महिलांना आर्थिक स्वावलंबनासाठी दरमहा ₹१,५०० थेट मदत.',
        keywords: ['महाराष्ट्र', 'महिला', 'लाडकी बहीण', '1500', 'आर्थिक मदत', 'दरमहा'],
      },
    },
    eligibilityRules: {
      minAge: 21,
      maxAge: 65,
      maxAnnualIncomeInr: 250000,
      genders: ['Female'],
    },
  },
  {
    id: 'pmmvy',
    slug: 'pradhan-mantri-matru-vandana-yojana',
    title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    department: 'Ministry of Women and Child Development',
    ministry: 'Ministry of Women and Child Development',
    category: 'Women and Child Welfare',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Direct Cash Transfer',
    benefitHeadline: '₹5,000 maternity cash incentive (₹6,000 for second girl child)',
    shortDescription:
      'Maternity benefit providing wage compensation and nutrition support to pregnant women and lactating mothers across India.',
    fullDescription:
      'PMMVY offers partial wage loss compensation and improves maternal nutrition and institutional delivery outcomes. Eligible pregnant women and lactating mothers receive ₹5,000 in installments for the first living child, and ₹6,000 in a single installment if the second child is a girl.',
    eligibilityCriteria: [
      'Pregnant women and lactating mothers aged 19 years and above.',
      'Applicable for the first living child (and second child if it is a girl child) from socially and economically disadvantaged sections.',
      'Not in regular employment with Central/State Government or PSUs.',
    ],
    benefits: [
      '₹5,000 transferred in installments linked to early ANC registration and child vaccination milestones.',
      '₹6,000 incentive for the second child if the newborn is a girl.',
    ],
    requiredDocuments: [
      'Aadhaar Card of Mother',
      'Mother and Child Protection (MCP) Card',
      'Aadhaar-linked Bank or Post Office Account details',
      'Income / BPL / SC-ST / MGNREGA / e-Shram eligibility proof',
    ],
    applicationProcedure: [
      'Register at your nearest Anganwadi Centre (AWC) or through the PMMVY Citizen Portal.',
      'Submit MCP card details confirming early pregnancy registration and antenatal checkup.',
      'Receive DBT installments upon verification of vaccination milestones.',
    ],
    officialUrl: 'https://pmmvy.wcd.gov.in/',
    lastVerifiedDate: '2026-10-20',
    translations: {
      en: {
        title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
        shortDescription:
          'Maternity cash assistance of ₹5,000–₹6,000 for pregnant women and new mothers.',
        keywords: ['maternity', 'pregnant', 'mother', 'women', 'nutrition', 'child'],
      },
      hi: {
        title: 'प्रधानमंत्री मातृ वंदना योजना',
        shortDescription:
          'गर्भवती महिलाओं और स्तनपान कराने वाली माताओं के लिए ₹5,000 से ₹6,000 की मातृत्व सहायता।',
        keywords: ['गर्भवती', 'मातृ वंदना', 'महिला', 'माता', 'पोषण', 'शिशु'],
      },
      mr: {
        title: 'प्रधानमंत्री मातृ वंदना योजना',
        shortDescription:
          'गर्भवती महिला आणि स्तनदा मातांना पोषण व आरोग्य सहाय्यासाठी ₹५,००० ते ₹६,००० आर्थिक मदत.',
        keywords: ['गर्भवती', 'मातृ वंदना', 'महिला', 'माता', 'पोषण', 'बाळ'],
      },
    },
    eligibilityRules: {
      minAge: 19,
      maxAge: 45,
      genders: ['Female'],
      maxAnnualIncomeInr: 800000,
    },
  },
  {
    id: 'pm-mudra',
    slug: 'pradhan-mantri-mudra-yojana',
    title: 'Pradhan Mantri MUDRA Yojana (PMMY)',
    department: 'Department of Financial Services',
    ministry: 'Ministry of Finance',
    category: 'Business and Entrepreneurship',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Subsidy & Credit',
    benefitHeadline: 'Collateral-free business loans up to ₹20 lakh',
    shortDescription:
      'Collateral-free institutional credit for micro and small enterprises, shopkeepers, artisans, food processors, and service startups.',
    fullDescription:
      'Pradhan Mantri MUDRA Yojana (PMMY) provides non-corporate, non-farm micro and small businesses access to formal working capital and term loans without collateral security. Loans are structured across Shishu (up to ₹50,000), Kishor (₹50,001 to ₹5 lakh), Tarun (₹5 lakh to ₹10 lakh), and Tarun Plus (₹10 lakh to ₹20 lakh for repeat borrowers).',
    eligibilityCriteria: [
      'Any Indian citizen aged 18+ with a viable non-farm income-generating business plan in manufacturing, trading, or services.',
      'Applicant must not be a defaulter to any bank or financial institution.',
      'Proprietorships, partnerships, small shopkeepers, vendors, and micro-units are eligible.',
    ],
    benefits: [
      'Zero collateral / third-party guarantee required.',
      'Four structured tiers from ₹50,000 up to ₹20,00,000.',
      'MUDRA RuPay debit card for flexible working capital withdrawals.',
    ],
    requiredDocuments: [
      'Aadhaar Card and PAN Card',
      'Business Address Proof / Udyam Registration (if existing)',
      '6-month Bank Statement & Machinery / Equipment Quotation',
      'Simple Business Plan / Project Report',
    ],
    applicationProcedure: [
      'Apply online via the JanSamarth National Portal (jansamarth.in) or udyamimitra.in, or visit a participating bank branch.',
      'Select Business Activity Loan > MUDRA and enter projected turnover and loan amount.',
      'Upload KYC and business quotation to receive digital in-principle sanction.',
      'Complete final verification with the selected bank branch for disbursement.',
    ],
    officialUrl: 'https://www.mudra.org.in/',
    lastVerifiedDate: '2026-11-29',
    featured: true,
    translations: {
      en: {
        title: 'Pradhan Mantri MUDRA Yojana (PMMY)',
        shortDescription:
          'Collateral-free business loans up to ₹20 lakh for micro enterprises, vendors, and small startups.',
        keywords: ['loan', 'business', 'mudra', 'startup', 'msme', 'collateral free', 'entrepreneur', 'shop'],
      },
      hi: {
        title: 'प्रधानमंत्री मुद्रा योजना (पीएमएमवाई)',
        shortDescription:
          'छोटे व्यवसाय, दुकानदार और उद्यमियों को बिना गारंटी ₹20 लाख तक का व्यापार ऋण।',
        keywords: ['मुद्रा लोन', 'व्यापार', 'व्यवसाय', 'बिना गारंटी ऋण', 'उद्यमी', 'दुकान'],
      },
      mr: {
        title: 'प्रधानमंत्री मुद्रा योजना (पीएमएमवाय)',
        shortDescription:
          'लहान व्यावसायिक, दुकानदार आणि उद्योजकांसाठी विनातारण ₹२० लाखांपर्यंत व्यवसाय कर्ज.',
        keywords: ['मुद्रा कर्ज', 'व्यवसाय', 'उद्योग', 'विनातारण कर्ज', 'दुकानदार', 'उद्योजक'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed / Entrepreneur', 'Unemployed / Job Seeker'],
      requiresBusinessIntent: true,
    },
  },
  {
    id: 'pmegp',
    slug: 'prime-ministers-employment-generation-programme',
    title: "Prime Minister's Employment Generation Programme (PMEGP)",
    department: 'Khadi and Village Industries Commission (KVIC)',
    ministry: 'Ministry of Micro, Small and Medium Enterprises',
    category: 'Business and Entrepreneurship',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Subsidy & Credit',
    benefitHeadline: '15% to 35% capital subsidy on new manufacturing & service units',
    shortDescription:
      'Credit-linked subsidy scheme supporting first-generation entrepreneurs to establish new micro manufacturing units up to ₹50 lakh and service units up to ₹20 lakh.',
    fullDescription:
      'PMEGP generates sustainable self-employment in rural and urban India by offering substantial Margin Money (capital subsidy) on bank-financed projects. General category entrepreneurs receive 15% (urban) or 25% (rural) subsidy, while women, SC, ST, OBC, minority, and ex-servicemen applicants receive 25% (urban) or 35% (rural) subsidy.',
    eligibilityCriteria: [
      'Any individual aged 18 years or above.',
      'At least Class 8 pass required for projects costing above ₹10 lakh (manufacturing) or ₹5 lakh (service).',
      'Only new micro-enterprises are eligible; existing units are excluded.',
    ],
    benefits: [
      'Capital subsidy of 25%–35% in rural areas and 15%–25% in urban areas.',
      'Maximum project cost of ₹50 lakh for manufacturing and ₹20 lakh for service sector.',
      'Free Entrepreneurship Development Programme (EDP) training.',
    ],
    requiredDocuments: [
      'Aadhaar Card & PAN Card',
      'Educational Qualification Certificate (Class 8+ where applicable)',
      'Detailed Project Report (DPR)',
      'Caste / Rural Area Certificate (for special category 35% subsidy)',
    ],
    applicationProcedure: [
      'Register on the KVIC PMEGP e-Portal (kviconline.gov.in/pmegpeportal).',
      'Upload Aadhaar, project report, and select implementing agency (KVIC, KVIB, or DIC).',
      'Attend District Level Task Force Committee screening and complete EDP training.',
      'Bank sanctions loan and KVIC releases margin money subsidy into a 3-year lock-in account.',
    ],
    officialUrl: 'https://www.kviconline.gov.in/pmegpeportal/',
    lastVerifiedDate: '2026-11-05',
    translations: {
      en: {
        title: "Prime Minister's Employment Generation Programme (PMEGP)",
        shortDescription:
          'Up to 35% government subsidy on bank loans to launch new manufacturing or service enterprises.',
        keywords: ['pmegp', 'subsidy', 'manufacturing', 'entrepreneur', 'business', 'self employment', 'kvic'],
      },
      hi: {
        title: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (पीएमईजीपी)',
        shortDescription:
          'नया विनिर्माण या सेवा उद्योग शुरू करने के लिए बैंक ऋण पर 35% तक सरकारी सब्सिडी।',
        keywords: ['रोजगार सृजन', 'सब्सिडी', 'उद्योग', 'व्यापार', 'लोन', 'स्वरोजगार'],
      },
      mr: {
        title: 'पंतप्रधान रोजगार निर्मिती कार्यक्रम (पीएमईजीपी)',
        shortDescription:
          'नवीन उत्पादन किंवा सेवा उद्योग सुरू करण्यासाठी बँक कर्जावर ३५% पर्यंत शासकीय अनुदान.',
        keywords: ['रोजगार निर्मिती', 'अनुदान', 'उद्योग', 'व्यवसाय', 'कर्ज', 'स्वयंरोजगार'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed / Entrepreneur', 'Unemployed / Job Seeker'],
      requiresBusinessIntent: true,
    },
  },
  {
    id: 'standup-india',
    slug: 'stand-up-india-scheme',
    title: 'Stand-Up India Scheme',
    department: 'Department of Financial Services',
    ministry: 'Ministry of Finance',
    category: 'Business and Entrepreneurship',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Subsidy & Credit',
    benefitHeadline: 'Bank loans from ₹10 lakh to ₹1 crore for Women, SC & ST founders',
    shortDescription:
      'Facilitates greenfield enterprise loans between ₹10 lakh and ₹1 crore specifically for women entrepreneurs and SC/ST founders.',
    fullDescription:
      'Stand-Up India empowers underrepresented founders by ensuring every scheduled commercial bank branch facilitates at least one loan to a Scheduled Caste or Scheduled Tribe borrower and one loan to a woman borrower for setting up a greenfield enterprise in manufacturing, services, agri-allied activities, or trading.',
    eligibilityCriteria: [
      'Women entrepreneurs OR SC/ST entrepreneurs aged 18 years and above.',
      'Applicable strictly for greenfield (first-time) ventures.',
      'In non-individual enterprises, at least 51% shareholding and controlling stake must be held by an SC/ST or woman entrepreneur.',
    ],
    benefits: [
      'Composite loan (term loan + working capital) between ₹10 lakh and ₹1 crore.',
      'Up to 85% of project cost covered; repayment tenure up to 7 years with 18-month moratorium.',
      'Credit guarantee support via CGFSI without third-party collateral.',
    ],
    requiredDocuments: [
      'Identity & Address Proof (Aadhaar / PAN)',
      'SC/ST Certificate (where applicable) & Business Constitution Deed',
      'Detailed Project Report & Rent/Ownership Proof of Business Premises',
    ],
    applicationProcedure: [
      'Apply on the Stand-Up India portal (standupmitra.in) or JanSamarth portal.',
      'Connect with a handholding agency (DIC / SIDBI) for project report preparation if needed.',
      'Submit the application to your nearest scheduled commercial bank branch.',
    ],
    officialUrl: 'https://www.standupmitra.in/',
    lastVerifiedDate: '2026-10-18',
    translations: {
      en: {
        title: 'Stand-Up India Scheme',
        shortDescription:
          'Greenfield enterprise loans from ₹10 lakh to ₹1 crore for women and SC/ST entrepreneurs.',
        keywords: ['standup india', 'women entrepreneur', 'sc', 'st', '1 crore', 'greenfield', 'business loan'],
      },
      hi: {
        title: 'स्टैंड-अप इंडिया योजना',
        shortDescription:
          'महिलाओं और अनुसूचित जाति/जनजाति उद्यमियों के नए व्यवसाय के लिए ₹10 लाख से ₹1 करोड़ तक का ऋण।',
        keywords: ['स्टैंड अप इंडिया', 'महिला उद्यमी', 'उद्योग ऋण', 'व्यवसाय', 'एससी एसटी'],
      },
      mr: {
        title: 'स्टँड-अप इंडिया योजना',
        shortDescription:
          'महिला आणि अनुसूचित जाती/जमातीतील उद्योजकांना नवीन व्यवसायासाठी ₹१० लाख ते ₹१ कोटींपर्यंत कर्ज.',
        keywords: ['स्टँड अप इंडिया', 'महिला उद्योजक', 'व्यवसाय कर्ज', 'उद्योग'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      occupations: ['Self-Employed / Entrepreneur', 'Unemployed / Job Seeker'],
      genders: ['Female', 'Male', 'Other'],
      socialCategories: ['SC', 'ST', 'All'],
      requiresBusinessIntent: true,
    },
  },
  {
    id: 'mgnrega',
    slug: 'mgnrega-rural-employment-guarantee',
    title: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
    department: 'Department of Rural Development',
    ministry: 'Ministry of Rural Development',
    category: 'Employment',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Skill & Employment',
    benefitHeadline: '100 days of guaranteed wage employment per rural household annually',
    shortDescription:
      'Legal guarantee of at least 100 days of paid unskilled manual wage work per financial year to every rural household.',
    fullDescription:
      'MGNREGA strengthens rural livelihood security while creating durable community assets such as water conservation structures, rural roads, and land development works. If work is not provided within 15 days of demand, applicants are entitled to a daily unemployment allowance.',
    eligibilityCriteria: [
      'Adult members (18+ years) of any rural household willing to do unskilled manual work.',
      'Must reside in a Gram Panchayat area and hold a valid MGNREGA Job Card.',
    ],
    benefits: [
      'Minimum 100 days of guaranteed wage employment per household every financial year.',
      'Wages transferred directly to the worker’s bank or post office account within 15 days.',
      'Statutory unemployment allowance if employment is not assigned within 15 days of request.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'Ration Card / Rural Residence Proof',
      'Bank or Post Office Account details',
      'Passport-size photograph of adult household members',
    ],
    applicationProcedure: [
      'Submit a written or oral registration request to your local Gram Panchayat.',
      'Receive a verified MGNREGA Job Card within 15 days free of charge.',
      'Submit a dated work application to the Gram Panchayat or Programme Officer to receive work allocation.',
    ],
    officialUrl: 'https://nrega.nic.in/',
    lastVerifiedDate: '2026-11-10',
    translations: {
      en: {
        title: 'Mahatma Gandhi NREGA (MGNREGA)',
        shortDescription:
          '100 days of guaranteed rural wage employment per year for adult household members.',
        keywords: ['employment', 'rural', 'mgnrega', 'nrega', 'daily wage', 'job card', 'work guarantee'],
      },
      hi: {
        title: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी योजना (मनरेगा)',
        shortDescription:
          'प्रत्येक ग्रामीण परिवार को एक वर्ष में कम से कम 100 दिनों के गारंटीकृत रोजगार का अधिकार।',
        keywords: ['मनरेगा', 'रोजगार', 'ग्रामीण', 'मजदूरी', 'जॉब कार्ड', '100 दिन'],
      },
      mr: {
        title: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)',
        shortDescription:
          'ग्रामीण भागातील कुटुंबांना वर्षातून किमान १०० दिवसांच्या हमी रोजगाराची तरतूद.',
        keywords: ['मनरेगा', 'रोजगार हमी', 'ग्रामीण', 'मजुरी', 'जॉब कार्ड'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      residence: ['Rural'],
      occupations: ['Daily Wage / Informal Worker', 'Unemployed / Job Seeker', 'Farmer'],
    },
  },
  {
    id: 'pmkvy',
    slug: 'pradhan-mantri-kaushal-vikas-yojana',
    title: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)',
    department: 'Ministry of Skill Development and Entrepreneurship',
    ministry: 'Ministry of Skill Development and Entrepreneurship',
    category: 'Employment',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Skill & Employment',
    benefitHeadline: 'Free industry-certified skill training & placement assistance',
    shortDescription:
      'Zero-fee short-term vocational skill training, Recognition of Prior Learning (RPL), and placement support for Indian youth.',
    fullDescription:
      'PMKVY 4.0 equips Indian youth aged 15–45 with industry-relevant skills across healthcare, IT, green energy, electronics, logistics, and construction. Training is delivered free of cost through Skill India Centres and PM Kaushal Kendras, culminating in a nationally recognized NSQF certificate and placement linkage.',
    eligibilityCriteria: [
      'Unemployed youth, school/college dropouts, or workers seeking formal skill certification.',
      'Age between 15 and 45 years.',
      'Valid Aadhaar Card and active bank account.',
    ],
    benefits: [
      '100% free skill training, assessment, and government-recognized NSQF certification.',
      'Covers new-age job roles including AI data annotation, solar PV installation, and drone technician.',
      'Placement fairs, apprenticeship linkage, and ₹500–₹1,500 conveyance/boarding support for eligible trainees.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'Educational Certificate (where required by job role)',
      'Bank Account Details',
    ],
    applicationProcedure: [
      'Visit the Skill India Digital Hub (skillindiadigital.gov.in).',
      'Browse nearby PMKVY Training Centres and select a course matching your interest.',
      'Complete Aadhaar e-KYC and enroll in the upcoming batch.',
    ],
    officialUrl: 'https://www.skillindiadigital.gov.in/',
    lastVerifiedDate: '2026-11-24',
    featured: true,
    translations: {
      en: {
        title: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)',
        shortDescription:
          'Free certified vocational training and job placement support for youth aged 15–45.',
        keywords: ['skill', 'training', 'job', 'employment', 'youth', 'pmkvy', 'placement', 'vocational'],
      },
      hi: {
        title: 'प्रधानमंत्री कौशल विकास योजना (पीएमकेवीवाई 4.0)',
        shortDescription:
          'युवाओं के लिए निःशुल्क उद्योग-मान्यता प्राप्त कौशल प्रशिक्षण और रोजगार सहायता।',
        keywords: ['कौशल विकास', 'प्रशिक्षण', 'रोजगार', 'नौकरी', 'युवा', 'स्किल'],
      },
      mr: {
        title: 'प्रधानमंत्री कौशल्य विकास योजना (पीएमकेव्हीवाय ४.०)',
        shortDescription:
          'तरुणांसाठी मोफत व्यावसायिक कौशल्य प्रशिक्षण आणि रोजगार मार्गदर्शन.',
        keywords: ['कौशल्य विकास', 'प्रशिक्षण', 'नोकरी', 'रोजगार', 'तरुण'],
      },
    },
    eligibilityRules: {
      minAge: 15,
      maxAge: 45,
      occupations: ['Unemployed / Job Seeker', 'Student', 'Daily Wage / Informal Worker'],
    },
  },
  {
    id: 'pmay-urban',
    slug: 'pradhan-mantri-awas-yojana-urban',
    title: 'Pradhan Mantri Awas Yojana – Urban (PMAY-U 2.0)',
    department: 'Ministry of Housing and Urban Affairs',
    ministry: 'Ministry of Housing and Urban Affairs',
    category: 'Housing',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Housing & Infrastructure',
    benefitHeadline: '₹1.80 lakh interest subsidy or up to ₹2.50 lakh house assistance',
    shortDescription:
      'Affordable pucca housing assistance and home loan interest subsidy for urban EWS, LIG, and MIG families without a permanent house.',
    fullDescription:
      'PMAY-U 2.0 ensures "Housing for All" in urban towns and cities through four verticals: Beneficiary Led Construction (BLC), Affordable Housing in Partnership (AHP), Affordable Rental Housing (ARH), and Interest Subsidy Scheme (ISS).',
    eligibilityCriteria: [
      'Family (husband, wife, unmarried children) must not own a pucca house anywhere in India.',
      'Annual household income up to ₹3 lakh (EWS), ₹6 lakh (LIG), or ₹9 lakh (MIG for ISS).',
      'Must reside in an eligible statutory urban town/city.',
    ],
    benefits: [
      'Up to ₹2.50 lakh central & state grant for Beneficiary Led Construction on owned urban plot.',
      '4% interest subsidy up to ₹1.80 lakh on first ₹8 lakh home loan (for loans up to ₹25 lakh) under ISS.',
      'Mandatory ownership or co-ownership in the name of the adult female family member.',
    ],
    requiredDocuments: [
      'Aadhaar Cards of all family members',
      'Annual Family Income Certificate',
      'Affidavit stating no pucca house ownership in India',
      'Land ownership deed (for BLC) or Bank Loan sanction details (for ISS)',
    ],
    applicationProcedure: [
      'Visit the PMAY-U 2.0 portal (pmaymis.gov.in) or nearest Urban Local Body (Municipal Corporation) facilitation desk.',
      'Check eligibility and select your vertical (BLC, AHP, or ISS).',
      'Submit Aadhaar-authenticated form and income proof for ULB physical verification.',
    ],
    officialUrl: 'https://pmaymis.gov.in/',
    lastVerifiedDate: '2026-11-19',
    featured: true,
    translations: {
      en: {
        title: 'Pradhan Mantri Awas Yojana – Urban (PMAY-U 2.0)',
        shortDescription:
          'Home construction grant and home loan interest subsidy for urban families without a pucca house.',
        keywords: ['housing', 'home loan', 'house', 'awas', 'urban', 'subsidy', 'pucca house'],
      },
      hi: {
        title: 'प्रधानमंत्री आवास योजना – शहरी (पीएमएवाई-यू 2.0)',
        shortDescription:
          'शहरी गरीब और मध्यम वर्ग के परिवारों को पक्का घर बनाने के लिए अनुदान और होम लोन ब्याज सब्सिडी।',
        keywords: ['आवास', 'घर', 'मकान', 'शहरी', 'होम लोन', 'सब्सिडी', 'पक्का घर'],
      },
      mr: {
        title: 'प्रधानमंत्री आवास योजना – शहरी (पीएमएवाय-यू २.०)',
        shortDescription:
          'शहरी भागातील बेघर किंवा कच्च्या घरात राहणाऱ्या कुटुंबांना पक्के घर बांधण्यासाठी अनुदान व गृहकर्ज व्याज सवलत.',
        keywords: ['आवास', 'घरकुल', 'घर', 'गृहकर्ज', 'शहरी', 'अनुदान'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      maxAnnualIncomeInr: 900000,
      residence: ['Urban'],
    },
  },
  {
    id: 'pmay-gramin',
    slug: 'pradhan-mantri-awas-yojana-gramin',
    title: 'Pradhan Mantri Awas Yojana – Gramin (PMAY-G)',
    department: 'Department of Rural Development',
    ministry: 'Ministry of Rural Development',
    category: 'Housing',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Housing & Infrastructure',
    benefitHeadline: '₹1,20,000–₹1,30,000 rural pucca house grant + MGNREGA wages',
    shortDescription:
      'Financial assistance for rural homeless households and families living in zero, one, or two-room kutcha houses to build a durable pucca home.',
    fullDescription:
      'PMAY-G provides ₹1,20,000 in plain areas and ₹1,30,000 in hilly/difficult areas to construct a 25 sq. metre pucca house with hygienic cooking space, supplemented by ₹12,000 for toilet construction under Swachh Bharat Mission and 90–95 person-days of unskilled labour wages under MGNREGA.',
    eligibilityCriteria: [
      'Rural households listed in SECC-2011 / Awaas+ deprivation survey living in kutcha houses or homeless.',
      'No adult member in government service or owning motorized 2/3/4 wheeler agricultural equipment above exclusion thresholds.',
    ],
    benefits: [
      '₹1.20 lakh (plain) or ₹1.30 lakh (hill/IAP districts) in milestone-based DBT tranches.',
      'Additional 90–95 days of MGNREGA wage support for self-construction.',
      'Convergence with Swachh Bharat Mission (toilet), Ujjwala (LPG), and Saubhagya (electricity).',
    ],
    requiredDocuments: [
      'Aadhaar Card and MGNREGA Job Card',
      'Bank Account Passbook',
      'Swachh Bharat Mission number / Gram Sabha verification',
    ],
    applicationProcedure: [
      'Verify inclusion in the Awaas+ / Gram Sabha beneficiary priority list at your Gram Panchayat.',
      'Submit Aadhaar consent and bank details to the Panchayat Secretary for geo-tagged registration on AwaasSoft.',
      'Receive installments directly upon geo-tagged verification of foundation, lintel, and roof completion.',
    ],
    officialUrl: 'https://pmayg.nic.in/',
    lastVerifiedDate: '2026-10-28',
    translations: {
      en: {
        title: 'Pradhan Mantri Awas Yojana – Gramin (PMAY-G)',
        shortDescription:
          'Financial grant for rural families to build a pucca house with basic sanitation and electricity.',
        keywords: ['rural housing', 'gramin', 'awas', 'kutcha house', 'pucca house', 'village home'],
      },
      hi: {
        title: 'प्रधानमंत्री आवास योजना – ग्रामीण (पीएमएवाई-जी)',
        shortDescription:
          'ग्रामीण बेघर और कच्चे मकान वाले परिवारों को पक्का घर बनाने के लिए ₹1.20 लाख से ₹1.30 लाख सहायता।',
        keywords: ['ग्रामीण आवास', 'घर', 'पक्का मकान', 'गांव', 'आवास योजना'],
      },
      mr: {
        title: 'प्रधानमंत्री आवास योजना – ग्रामीण (पीएमएवाय-जी)',
        shortDescription:
          'ग्रामीण भागातील बेघर व कच्च्या घरातील कुटुंबांना पक्के घरकुल बांधण्यासाठी आर्थिक अनुदान.',
        keywords: ['ग्रामीण आवास', 'घरकुल', 'घर', 'गांव', 'पक्के घर'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      maxAnnualIncomeInr: 300000,
      residence: ['Rural'],
    },
  },
  {
    id: 'ayushman-bharat-pmjay',
    slug: 'ayushman-bharat-pm-jay',
    title: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)',
    department: 'National Health Authority (NHA)',
    ministry: 'Ministry of Health & Family Welfare',
    category: 'Social Welfare',
    applicableState: 'All India',
    governmentLevel: 'Centrally Sponsored',
    benefitType: 'Insurance & Health',
    benefitHeadline: '₹5 lakh annual cashless hospital cover per family + Senior 70+ cover',
    shortDescription:
      'Cashless secondary and tertiary hospitalization cover of ₹5 lakh per family per year across empaneled public and private hospitals, plus universal coverage for all citizens aged 70+.',
    fullDescription:
      'AB PM-JAY is the world’s largest publicly funded health assurance programme, covering over 1,900 medical and surgical procedures including pre-hospitalization (3 days) and post-hospitalization (15 days) expenses. In its expanded mandate, all senior citizens aged 70 years and above receive dedicated ₹5 lakh top-up health coverage regardless of income.',
    eligibilityCriteria: [
      'Families identified under SECC-2011 rural/urban deprivation criteria or state food security / ration card databases.',
      'ALL Indian senior citizens aged 70 years and above are eligible irrespective of household income (Vaya Vandana Card).',
    ],
    benefits: [
      'Cashless, paperless hospitalization coverage up to ₹5,00,000 per family annually.',
      'No cap on family size or age; all pre-existing conditions covered from day one.',
      'National portability across 29,000+ empaneled hospitals throughout India.',
    ],
    requiredDocuments: [
      'Aadhaar Card (mandatory for e-KYC and Senior 70+ Vaya Vandana Card)',
      'Ration Card / PMJAY Family ID',
      'Active Mobile Number',
    ],
    applicationProcedure: [
      'Check eligibility on beneficiary.nha.gov.in or the Ayushman App using your mobile number or Aadhaar.',
      'Complete Aadhaar OTP / face authentication e-KYC to generate and download your Ayushman Card.',
      'Present your Ayushman Card at the Ayushman Mitra desk of any empaneled hospital for cashless admission.',
    ],
    officialUrl: 'https://pmjay.gov.in/',
    lastVerifiedDate: '2026-12-01',
    featured: true,
    translations: {
      en: {
        title: 'Ayushman Bharat PM-JAY Health Assurance',
        shortDescription:
          'Free ₹5 lakh cashless hospitalization cover for vulnerable families and all senior citizens aged 70+.',
        keywords: ['health', 'hospital', 'ayushman', 'pmjay', 'insurance', 'medical', 'senior citizen', 'cashless'],
      },
      hi: {
        title: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना',
        shortDescription:
          'पात्र परिवारों और 70+ वरिष्ठ नागरिकों को प्रति वर्ष ₹5 लाख तक का निःशुल्क कैशलेस अस्पताल उपचार।',
        keywords: ['आयुष्मान', 'स्वास्थ्य', 'इलाज', 'अस्पताल', 'बीमा', 'वरिष्ठ नागरिक', '5 लाख'],
      },
      mr: {
        title: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना',
        shortDescription:
          'पात्र कुटुंबे आणि ७० वर्षांवरील सर्व ज्येष्ठ नागरिकांसाठी दरवर्षी ₹५ लाखांपर्यंत मोफत रुग्णालय उपचार.',
        keywords: ['आयुष्मान', 'आरोग्य', 'उपचार', 'हॉस्पिटल', 'विमा', 'ज्येष्ठ नागरिक'],
      },
    },
    eligibilityRules: {
      minAge: 0,
      maxAnnualIncomeInr: 500000,
    },
  },
  {
    id: 'atal-pension-yojana',
    slug: 'atal-pension-yojana',
    title: 'Atal Pension Yojana (APY)',
    department: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    ministry: 'Ministry of Finance',
    category: 'Social Welfare',
    applicableState: 'All India',
    governmentLevel: 'Central',
    benefitType: 'Direct Cash Transfer',
    benefitHeadline: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60',
    shortDescription:
      'Government-guaranteed contributory pension scheme tailored for unorganized sector workers to ensure lifelong monthly retirement income.',
    fullDescription:
      'Atal Pension Yojana provides guaranteed minimum monthly pensions of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 starting at age 60. Upon the subscriber’s demise, the same pension continues for the spouse, and after both pass away, the accumulated pension corpus is returned to the nominee.',
    eligibilityCriteria: [
      'Indian citizen aged between 18 and 40 years.',
      'Must hold an active savings bank or post office savings account.',
      'Subscriber must NOT be an income-tax payer (effective October 2022 rule).',
    ],
    benefits: [
      'Sovereign-guaranteed fixed pension between ₹1,000 and ₹5,000 per month from age 60.',
      '100% pension continuation to spouse and corpus return to nominee.',
      'Low monthly contribution starting at ₹42/month for early entrants aged 18.',
    ],
    requiredDocuments: [
      'Aadhaar Card',
      'Savings Bank / Post Office Account Passbook',
      'Active Mobile Number & Nominee Details',
    ],
    applicationProcedure: [
      'Visit your bank branch or open APY digitally via net banking / mobile banking app.',
      'Select your desired monthly pension slab (₹1,000 to ₹5,000) and contribution frequency.',
      'Authorize auto-debit and receive your Permanent Retirement Account Number (PRAN).',
    ],
    officialUrl: 'https://npscra.nsdl.co.in/scheme-details.php',
    lastVerifiedDate: '2026-11-02',
    translations: {
      en: {
        title: 'Atal Pension Yojana (APY)',
        shortDescription:
          'Guaranteed monthly retirement pension of ₹1,000 to ₹5,000 after age 60 for unorganized workers.',
        keywords: ['pension', 'retirement', 'atal', 'social security', 'worker', 'old age', 'income'],
      },
      hi: {
        title: 'अटल पेंशन योजना (एपीवाई)',
        shortDescription:
          'असंगठित क्षेत्र के कामगारों के लिए 60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 तक गारंटीकृत मासिक पेंशन।',
        keywords: ['पेंशन', 'अटल पेंशन', 'बुढ़ापा', 'मजदूर', 'सामाजिक सुरक्षा'],
      },
      mr: {
        title: 'अटल पेन्शन योजना (एपीवाय)',
        shortDescription:
          'असंघटित कामगारांसाठी वयाच्या ६० वर्षांनंतर ₹१,००० ते ₹५,००० हमी मासिक निवृत्तीवेतन.',
        keywords: ['पेन्शन', 'निवृत्तीवेतन', 'कामगार', 'सामाजिक सुरक्षा', 'वृद्धापकाळ'],
      },
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 40,
      maxAnnualIncomeInr: 700000,
      occupations: ['Daily Wage / Informal Worker', 'Farmer', 'Self-Employed / Entrepreneur', 'Homemaker'],
    },
  },
];
