
export const schemes = [
  // 1. PM-KISAN
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    government: "Central Government",
    category: "Agriculture",
    benefit: "₹6,000 per year in three instalments.",
    description:
      "Income support for eligible landholding farmer families, transferred directly to their bank accounts.",
    eligibilityNotes: [
      "The applicant must belong to an eligible landholding farmer family.",
      "The land mutation date must generally be on or before 1 February 2019.",
      "Succession-based transfers after this date may qualify under prescribed exceptions.",
      "Only one eligible member per farmer family can receive the benefit.",
      "Institutional landholders and specified higher-income and employment categories are excluded.",
      "Aadhaar-based eKYC and prescribed bank-account verification are required."
    ],
    documents: [
      "Aadhaar or prescribed identity document",
      "Land ownership records",
      "Bank account details",
      "Mobile number",
      "Family details, where required",
      "Other documents requested during official verification"
    ],
    application:
      "Apply through the PM-KISAN portal using New Farmer Registration, or visit a Common Service Centre (CSC) or local Agriculture Department office. Complete the prescribed eKYC process.",
    url: "https://pmkisan.gov.in/",
    sourceName: "Department of Agriculture and Farmers Welfare",
    sourceUrl:
      "https://agriculture.wb.gov.in/pm-krishak-samman-nidhi-pm-kisan-",
    sourceNote:
      "West Bengal Agriculture Department information. Check the latest central guidelines and beneficiary status before applying.",
    rules: [
      { field: "farmer", op: "eq", value: true },
      { field: "landRecord", op: "eq", value: true },
      { field: "pmExcluded", op: "eq", value: false }
    ]
  },

  // 2. PRADHAN MANTRI UJJWALA YOJANA
  {
    id: "pmuy",
    name: "Pradhan Mantri Ujjwala Yojana",
    government: "Central Government",
    category: "Energy and Household Welfare",
    benefit:
      "Deposit-free LPG connection for eligible adult women from poor households, with applicable refill subsidies.",
    description:
      "Supports access to cleaner cooking fuel for women from eligible poor households.",
    eligibilityNotes: [
      "Applicant must be a woman aged 18 or above.",
      "The applicant must belong to a poor household under the prescribed deprivation criteria.",
      "The household must not have another LPG connection registered to a family member listed in its family-composition document.",
      "Eligible household categories and the prescribed deprivation declaration must be checked.",
      "The application is subject to KYC and household verification."
    ],
    documents: [
      "Aadhaar identity document",
      "Ration card or prescribed family-composition document",
      "Bank account details",
      "Address proof where required",
      "KYC application form",
      "Prescribed deprivation declaration"
    ],
    application:
      "Apply through the official PMUY portal or visit an authorised LPG distributor. The distributor can help with KYC and the application process.",
    url: "https://www.pmuy.gov.in/",
    sourceName: "Ministry of Petroleum and Natural Gas",
    sourceUrl: "https://www.pmuy.gov.in/faq.html",
    sourceNote:
      "Official PMUY eligibility criteria and FAQ. Household category and connection conditions require verification.",
    rules: [
      { field: "gender", op: "eq", value: "woman" },
      {
        field: "ageBand",
        op: "in",
        value: [
          "18to19",
          "20to24",
          "25to40",
          "41to59",
          "60only",
          "61plus"
        ]
      },
      { field: "poorHousehold", op: "eq", value: true },
      { field: "existingLpg", op: "eq", value: false }
    ]
  },

  // 3. ATAL PENSION YOJANA
  {
    id: "apy",
    name: "Atal Pension Yojana",
    government: "Central Government",
    category: "Pension",
    benefit:
      "Guaranteed minimum monthly pension of ₹1,000 to ₹5,000 after age 60, depending on the chosen pension slab and contributions.",
    description:
      "A contributory pension scheme intended to provide retirement income to eligible subscribers.",
    eligibilityNotes: [
      "Applicant must be an Indian citizen aged 18 to 40.",
      "A savings bank or post office savings account is required.",
      "From 1 October 2022, a person who is or has been an income-tax payer is not eligible to open a new APY account.",
      "The contribution depends on joining age and selected pension amount.",
      "Only one APY account is permitted per subscriber.",
      "Existing subscribers who joined before the exclusion date are treated under the applicable transitional provisions."
    ],
    documents: [
      "Bank or post office savings account",
      "Prescribed enrolment form",
      "Identity and nominee details",
      "Mobile number, where available"
    ],
    application:
      "Contact the bank or post office where you maintain your savings account and request APY enrolment. Review the contribution amount before joining.",
    url: "https://financialservices.gov.in/atal-pension-yojana",
    sourceName: "Pension Fund Regulatory and Development Authority",
    sourceUrl:
      "https://pfrda.org.in/web/pfrda/w/faqs/atal-pension-yojana",
    sourceNote:
      "Official APY FAQ. Check the latest joining conditions with the bank or post office.",
    rules: [
      {
        field: "ageBand",
        op: "in",
        value: ["18to19", "20to24", "25to40"]
      },
      { field: "bankAccount", op: "eq", value: true },
      { field: "incomeTaxPayer", op: "eq", value: false }
    ]
  },

  // 4. PRADHAN MANTRI FASAL BIMA YOJANA
  {
    id: "pmfby",
    name: "Pradhan Mantri Fasal Bima Yojana",
    government: "Central Government",
    category: "Agriculture and Crop Insurance",
    benefit:
      "Crop insurance protection against specified crop losses and notified risks.",
    description:
      "Provides financial protection to farmers against eligible crop losses caused by specified natural calamities, pests and diseases.",
    eligibilityNotes: [
      "The farmer must cultivate a notified crop in a notified insurance area.",
      "The farmer must have an insurable interest in the crop.",
      "Sharecroppers and tenant farmers may qualify with prescribed cultivation documents.",
      "Non-loanee farmers can enrol voluntarily, subject to applicable notifications and deadlines.",
      "Availability of crops and insurance areas depends on the season and State notification.",
      "Premium rates, enrolment dates and documentation must be checked for the relevant season."
    ],
    documents: [
      "Prescribed identity document",
      "Bank account details",
      "Land records or permitted cultivation documents",
      "Sowing certificate or other prescribed evidence, where required",
      "Crop and season details",
      "Details of the notified village or insurance area"
    ],
    application:
      "First check whether your crop and area are notified for the relevant season. Enrol through an authorised CSC, bank, PACS or the official PMFBY portal within the applicable deadline. Keep your application acknowledgement.",
    url: "https://pmfby.gov.in/",
    sourceName: "Ministry of Agriculture and Farmers Welfare",
    sourceUrl: "https://pmfby.gov.in/",
    sourceNote:
      "Crop availability, insurance areas, premium and enrolment deadlines are season-specific. Verify the current notification.",
    rules: [
      { field: "farmer", op: "eq", value: true },
      { field: "notifiedCrop", op: "eq", value: true },
      { field: "cropInterest", op: "eq", value: true }
    ]
  },

  // 5. PM SVANIDHI
  {
    id: "pmsvanidhi",
    name: "PM Street Vendor's AtmaNirbhar Nidhi",
    government: "Central Government",
    category: "Small Business and Livelihood",
    benefit:
      "Progressive collateral-free working-capital loans of up to ₹15,000, ₹25,000 and ₹50,000 in successive tranches, subject to scheme conditions.",
    description:
      "Supports eligible street vendors with working capital to maintain and grow their small businesses.",
    eligibilityNotes: [
      "Applicant must be an eligible street vendor.",
      "Vending activity and location must fall within the scheme's coverage.",
      "A Certificate of Vending, vendor identity card or prescribed Letter of Recommendation may be required.",
      "Higher loan tranches depend on repayment of earlier loans and scheme conditions.",
      "This is a loan, not a free cash grant.",
      "The restructured scheme has extended its lending period until March 2030."
    ],
    documents: [
      "Certificate of Vending or vendor identity card, where available",
      "Letter of Recommendation, where applicable",
      "Prescribed KYC documents",
      "Bank account details",
      "Mobile number"
    ],
    application:
      "Apply through the PM SVANidhi portal or mobile application, or seek assistance from your Urban Local Body, Town Vending Committee, bank or CSC.",
    url: "https://pmsvanidhi.mohua.gov.in/",
    sourceName: "Ministry of Housing and Urban Affairs",
    sourceUrl:
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2161157",
    sourceNote:
      "PIB release on the restructured scheme. Loan approval and tranche eligibility depend on verification and repayment conditions.",
    rules: [
      { field: "streetVendor", op: "eq", value: true },
      { field: "vendorProof", op: "eq", value: true }
    ]
  },

  // 6. KRISHAK BANDHU
  {
    id: "krishak-bandhu",
    name: "Krishak Bandhu (Natun)",
    government: "West Bengal Government",
    category: "Agriculture",
    benefit:
      "Annual cultivation assistance of up to ₹10,000, with a minimum of ₹4,000 on a pro-rata basis for eligible smaller landholdings. Separate death-benefit support is also provided under scheme conditions.",
    description:
      "West Bengal's farmer-support programme providing cultivation assistance and social security to eligible farming families.",
    eligibilityNotes: [
      "Applicant must be an eligible farmer of West Bengal.",
      "Cultivable landholding and prescribed land records are relevant to registration.",
      "Farmers with one acre or more of cultivable land are eligible for the maximum annual assistance.",
      "Eligible smaller landholdings receive assistance on a pro-rata basis, subject to the minimum amount.",
      "The death-benefit component provides a one-time grant for eligible farmer deaths between ages 18 and 60, subject to scheme conditions.",
      "Final registration and payment are subject to official verification.",
      "Landless agricultural labourers may have a separate assistance route; this record covers the landholding farmer programme."
    ],
    documents: [
      "Voter identity document",
      "Land records or prescribed cultivation documents",
      "Bank passbook or account details",
      "Mobile number",
      "Other documents requested by the Agriculture Department"
    ],
    application:
      "Contact the Assistant Director of Agriculture at your block office for registration and verification. Check the official Krishak Bandhu portal for current beneficiary and application information.",
    url: "https://krishakbandhu.wb.gov.in/",
    sourceName: "West Bengal Department of Agriculture",
    sourceUrl: "https://krishakbandhu.wb.gov.in/about_kb",
    sourceNote:
      "Official scheme description. Landholding, registration and payment details are subject to government verification.",
    rules: [
      { field: "state", op: "eq", value: "West Bengal" },
      { field: "farmer", op: "eq", value: true },
      { field: "landRecord", op: "eq", value: true }
    ]
  },

  // 7. ANNAPURNA YOJANA
  // Existing ID retained for translation compatibility.
  {
    id: "lakshmir-bhandar",
    name: "Annapurna Yojana",
    government: "West Bengal Government",
    category: "Women's Welfare",
    benefit: "₹3,000 per month for eligible beneficiaries.",
    description:
      "West Bengal's monthly financial assistance programme for eligible women. Existing eligible Lakshmir Bhandar beneficiaries are covered by the migration provisions in the 2026 notification.",
    eligibilityNotes: [
      "Applicant must be a woman residing in West Bengal.",
      "Applicant must be aged between 25 and 60 years.",
      "Applicant must not be paying income tax.",
      "Applicants in specified permanent government employment or receiving specified regular government salary or pension are excluded.",
      "The benefit is transferred through DBT to the beneficiary's Aadhaar-linked bank account.",
      "Existing Lakshmir Bhandar beneficiaries are covered by the migration provisions, subject to the notification's exceptions.",
      "New applications and final sanction are subject to official verification."
    ],
    documents: [
      "EPIC or Voter ID",
      "Aadhaar document, as prescribed",
      "Aadhaar-linked bank account details",
      "Active mobile number",
      "Other documents requested during official verification"
    ],
    application:
      "Check the current Annapurna Yojana application facility and instructions through the West Bengal government social security portal. Applicants may also seek assistance from their BDO, SDO or the relevant Kolkata Municipal Corporation office.",
    url: "https://socialsecurity.wb.gov.in/",
    sourceName: "West Bengal Department of Women and Child Development and Social Welfare",
    sourceUrl: "https://socialsecurity.wb.gov.in/",
    sourceNote:
      "Introduced through the 19 May 2026 notification. Check the current Annapurna Yojana portal and notification for exclusions, migration and application status.",
    rules: [
      { field: "state", op: "eq", value: "West Bengal" },
      { field: "gender", op: "eq", value: "woman" },
      {
        field: "ageBand",
        op: "in",
        value: ["25to40", "41to59", "60only"]
      },
      { field: "govEmployee", op: "eq", value: false },
      { field: "incomeTaxPayer", op: "eq", value: false }
    ]
  },

  // 8. KANYASHREE PRAKALPA
  {
    id: "kanyashree",
    name: "Kanyashree Prakalpa",
    government: "West Bengal Government",
    category: "Education and Women's Welfare",
    benefit:
      "K1: ₹1,000 annual scholarship. K2: ₹25,000 one-time grant, subject to the relevant conditions.",
    description:
      "Supports girls' education and aims to discourage early marriage through annual scholarships and a one-time grant.",
    eligibilityNotes: [
      "Applicant must be an unmarried girl residing in West Bengal.",
      "She must be enrolled in and regularly attending a recognised educational institution.",
      "K1 is generally for eligible girls aged 13 to 18.",
      "K2 is generally for eligible girls aged 18 to 19.",
      "The published annual family-income limit is ₹1,20,000, with specified exceptions.",
      "A bank account in the beneficiary's name is required.",
      "The institution verifies the application and applicable conditions."
    ],
    documents: [
      "Birth certificate or prescribed age proof",
      "School or institution enrolment confirmation",
      "Declaration of unmarried status",
      "Bank passbook details",
      "Parent or guardian identity document",
      "Family income proof, where required",
      "Photograph"
    ],
    application:
      "Contact the recognised school or educational institution. Applications are processed through the institution and the official Kanyashree portal.",
    url: "https://kanyashree.wb.gov.in/",
    sourceName: "West Bengal Department of Women and Child Development and Social Welfare",
    sourceUrl: "https://kanyashree.wb.gov.in/faq",
    sourceNote:
      "Official Kanyashree FAQ. Income-limit exceptions and component-specific requirements must be checked.",
    rules: [
      { field: "state", op: "eq", value: "West Bengal" },
      { field: "gender", op: "eq", value: "woman" },
      {
        field: "ageBand",
        op: "in",
        value: ["13to17", "18to19"]
      },
      { field: "unmarried", op: "eq", value: true },
      { field: "student", op: "eq", value: true },
      { field: "familyIncome", op: "eq", value: true }
    ]
  },

  // 9. JAI JOHAR
  {
    id: "jai-johar",
    name: "Jai Johar Old Age Pension",
    government: "West Bengal Government",
    category: "Pension and Social Security",
    benefit:
      "₹1,000 per month, subject to the applicable pension rules.",
    description:
      "Monthly old-age pension support for eligible senior citizens belonging to Scheduled Tribe communities in West Bengal.",
    eligibilityNotes: [
      "Applicant must be a resident of West Bengal.",
      "Applicant must belong to the Scheduled Tribe community.",
      "Applicant must be at least 60 years old.",
      "Applicant must not receive another disqualifying social-security or government pension.",
      "A bank account and prescribed identity and community documents are required.",
      "Final eligibility is subject to official verification."
    ],
    documents: [
      "Age proof",
      "Scheduled Tribe certificate",
      "Voter ID or other identity document",
      "Residential proof",
      "Digital ration card, where required",
      "Bank passbook details",
      "Passport-size photograph"
    ],
    application:
      "Check the official Jai Bangla portal or contact the BDO in rural areas, SDO in municipal areas or the Kolkata Municipal Corporation authority in KMC areas.",
    url: "https://jaibangla.wb.gov.in/",
    sourceName: "Government of West Bengal",
    sourceUrl: "https://jaibangla.wb.gov.in/",
    sourceNote:
      "Check the current Jai Bangla pension guidelines for age, community, pension and application conditions.",
    rules: [
      { field: "state", op: "eq", value: "West Bengal" },
      {
        field: "ageBand",
        op: "in",
        value: ["60only", "61plus"]
      },
      { field: "stCategory", op: "eq", value: true },
      { field: "receivesPension", op: "eq", value: false },
      { field: "bankAccount", op: "eq", value: true }
    ]
  },

  // 10. SWASTHYA SATHI
  {
    id: "swasthya-sathi",
    name: "Swasthya Sathi",
    government: "West Bengal Government",
    category: "Healthcare",
    benefit:
      "Basic cashless health cover of up to ₹5 lakh per family per year for eligible hospitalisation.",
    description:
      "West Bengal's paperless, cashless, smart-card-based health coverage programme for eligible families.",
    eligibilityNotes: [
      "Applicant should be a permanent resident of West Bengal.",
      "Families already covered by specified government health insurance or assurance schemes may be excluded.",
      "Government employees receiving medical allowance as part of their salary may be excluded under applicable criteria.",
      "The scheme covers eligible secondary and tertiary hospital care.",
      "Family composition and final eligibility are verified by the authorities.",
      "Confirm current exclusions and enrolment conditions through the official portal."
    ],
    documents: [
      "Aadhaar identity document, where prescribed",
      "Voter ID or other identity proof",
      "Ration card",
      "Permanent residence proof",
      "Family member details",
      "Other documents requested at enrolment"
    ],
    application:
      "Check enrolment and application options through the official Swasthya Sathi portal or visit a designated enrolment camp, BDO or municipal office.",
    url: "https://swasthyasathi.gov.in/",
    sourceName: "Government of West Bengal",
    sourceUrl: "https://swasthyasathi.gov.in/",
    sourceNote:
      "Official scheme portal. Confirm current family coverage, exclusions and enrolment rules with the authorities.",
    rules: [
      { field: "state", op: "eq", value: "West Bengal" },
      {
        field: "otherGovHealthInsurance",
        op: "eq",
        value: false
      },
      {
        field: "medicalAllowance",
        op: "eq",
        value: false
      }
    ]
  }
];
