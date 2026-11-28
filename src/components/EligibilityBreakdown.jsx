
const translations = {
  en: {
    title: "Eligibility condition breakdown",
    passed: "Conditions met",
    unknown: "Need verification",
    failed: "Conditions not met",
    pass: "Appears to be met",
    pending: "Information not provided",
    fail: "Does not appear to be met",
    disclaimer:
      "This is an initial rule-based assessment, not an official eligibility decision."
  },
  bn: {
    title: "যোগ্যতার শর্তের বিবরণ",
    passed: "পূরণ হয়েছে",
    unknown: "যাচাই প্রয়োজন",
    failed: "পূরণ হয়নি",
    pass: "পূরণ হয়েছে বলে মনে হচ্ছে",
    pending: "তথ্য দেওয়া হয়নি",
    fail: "পূরণ হয়েছে বলে মনে হচ্ছে না",
    disclaimer:
      "এটি প্রাথমিক নিয়মভিত্তিক যাচাই, সরকারি যোগ্যতার সিদ্ধান্ত নয়।"
  },
  hi: {
    title: "पात्रता शर्तों का विवरण",
    passed: "शर्तें पूरी",
    unknown: "सत्यापन आवश्यक",
    failed: "शर्तें पूरी नहीं",
    pass: "पूरी होती दिख रही है",
    pending: "जानकारी नहीं दी गई",
    fail: "पूरी होती नहीं दिख रही",
    disclaimer:
      "यह शुरुआती नियम-आधारित जाँच है, आधिकारिक पात्रता निर्णय नहीं।"
  },
  bho: {
    title: "पात्रता के शर्त के जानकारी",
    passed: "शर्त पूरा",
    unknown: "जाँच जरूरी",
    failed: "शर्त पूरा नइखे",
    pass: "पूरा लागत बा",
    pending: "जानकारी नइखे मिलल",
    fail: "पूरा नइखे लागत",
    disclaimer:
      "ई शुरुआती जाँच बा, सरकारी पात्रता के अंतिम फैसला ना।"
  }
};

const fieldLabels = {
  en: {
    state: "State",
    ageBand: "Age group",
    gender: "Applicant gender",
    farmer: "Farmer status",
    landRecord: "Land or cultivation documents",
    pmExcluded: "PM-KISAN exclusion conditions",
    poorHousehold: "Poor-household requirements",
    existingLpg: "Existing LPG connection",
    bankAccount: "Savings account",
    incomeTaxPayer: "Income-tax payer status",
    notifiedCrop: "Notified crop and area",
    cropInterest: "Insurable crop interest",
    streetVendor: "Street-vendor status",
    vendorProof: "Vendor identity or recommendation",
    govEmployee: "Government employment or pension",
    unmarried: "Unmarried status",
    student: "Student status",
    familyIncome: "Family income requirement",
    stCategory: "Scheduled Tribe category",
    receivesPension: "Existing government pension",
    otherGovHealthInsurance: "Other government health insurance",
    medicalAllowance: "Medical allowance"
  },
  bn: {
    state: "রাজ্য",
    ageBand: "বয়স",
    gender: "আবেদনকারীর লিঙ্গ",
    farmer: "কৃষকের পরিচয়",
    landRecord: "জমি বা চাষের নথি",
    pmExcluded: "PM-KISAN বর্জন শর্ত",
    poorHousehold: "দরিদ্র পরিবারের শর্ত",
    existingLpg: "আগের LPG সংযোগ",
    bankAccount: "সেভিংস অ্যাকাউন্ট",
    incomeTaxPayer: "আয়কর প্রদানকারীর অবস্থা",
    notifiedCrop: "বিজ্ঞপ্তিতে থাকা ফসল ও এলাকা",
    cropInterest: "ফসলের বিমাযোগ্য স্বার্থ",
    streetVendor: "রাস্তার বিক্রেতার পরিচয়",
    vendorProof: "বিক্রেতার পরিচয় বা সুপারিশ",
    govEmployee: "সরকারি চাকরি বা পেনশন",
    unmarried: "অবিবাহিত অবস্থা",
    student: "শিক্ষার্থী পরিচয়",
    familyIncome: "পরিবারের আয়ের শর্ত",
    stCategory: "তফসিলি উপজাতি সম্প্রদায়",
    receivesPension: "অন্য সরকারি পেনশন",
    otherGovHealthInsurance: "অন্য সরকারি স্বাস্থ্যবিমা",
    medicalAllowance: "চিকিৎসা ভাতা"
  },
  hi: {
    state: "राज्य",
    ageBand: "आयु वर्ग",
    gender: "आवेदक का लिंग",
    farmer: "किसान की स्थिति",
    landRecord: "भूमि या खेती के दस्तावेज़",
    pmExcluded: "PM-KISAN अपवर्जन शर्तें",
    poorHousehold: "गरीब परिवार की शर्तें",
    existingLpg: "पहले से LPG कनेक्शन",
    bankAccount: "बचत खाता",
    incomeTaxPayer: "आयकरदाता की स्थिति",
    notifiedCrop: "अधिसूचित फसल और क्षेत्र",
    cropInterest: "फसल में बीमा योग्य हित",
    streetVendor: "सड़क विक्रेता की स्थिति",
    vendorProof: "विक्रेता पहचान या सिफारिश",
    govEmployee: "सरकारी नौकरी या पेंशन",
    unmarried: "अविवाहित स्थिति",
    student: "विद्यार्थी की स्थिति",
    familyIncome: "परिवार की आय संबंधी शर्त",
    stCategory: "अनुसूचित जनजाति श्रेणी",
    receivesPension: "अन्य सरकारी पेंशन",
    otherGovHealthInsurance: "अन्य सरकारी स्वास्थ्य बीमा",
    medicalAllowance: "चिकित्सा भत्ता"
  },
  bho: {
    state: "राज्य",
    ageBand: "उमिर",
    gender: "आवेदक के लिंग",
    farmer: "किसान के स्थिति",
    landRecord: "जमीन या खेती के कागज",
    pmExcluded: "PM-KISAN के रोक वाली शर्त",
    poorHousehold: "गरीब परिवार के शर्त",
    existingLpg: "पहिले से LPG कनेक्शन",
    bankAccount: "बचत खाता",
    incomeTaxPayer: "आयकर देवे के स्थिति",
    notifiedCrop: "अधिसूचित फसल आ इलाका",
    cropInterest: "फसल में बीमा योग्य हित",
    streetVendor: "सड़क विक्रेता के स्थिति",
    vendorProof: "विक्रेता पहचान या सिफारिश",
    govEmployee: "सरकारी नौकरी या पेंशन",
    unmarried: "बियाह के स्थिति",
    student: "विद्यार्थी के स्थिति",
    familyIncome: "परिवार के आमदनी के शर्त",
    stCategory: "अनुसूचित जनजाति श्रेणी",
    receivesPension: "दूसर सरकारी पेंशन",
    otherGovHealthInsurance: "दूसर सरकारी स्वास्थ्य बीमा",
    medicalAllowance: "चिकित्सा भत्ता"
  }
};

export default function EligibilityBreakdown({
  checks = [],
  language = "en"
}) {
  const t = translations[language] || translations.en;
  const labels = fieldLabels[language] || fieldLabels.en;

  const passed = checks.filter(
    (item) => item.status === "pass"
  ).length;

  const unknown = checks.filter(
    (item) => item.status === "unknown"
  ).length;

  const failed = checks.filter(
    (item) => item.status === "fail"
  ).length;

  if (checks.length === 0) {
    return null;
  }

  return (
    <div className="eligibility-breakdown">
      <h4>{t.title}</h4>

      <div className="eligibility-summary">
        <span className="matched">
          ✓ {t.passed}: {passed}
        </span>

        <span className="needs-info">
          ? {t.unknown}: {unknown}
        </span>

        <span className="not-matched">
          × {t.failed}: {failed}
        </span>
      </div>

      <div className="eligibility-list">
        {checks.map((check, index) => {
          const status =
            check.status === "pass"
              ? "matched"
              : check.status === "fail"
                ? "not-matched"
                : "needs-info";

          const statusText =
            check.status === "pass"
              ? t.pass
              : check.status === "fail"
                ? t.fail
                : t.pending;

          const symbol =
            check.status === "pass"
              ? "✓"
              : check.status === "fail"
                ? "×"
                : "?";

          return (
            <div
              className="eligibility-item"
              key={`${check.field}-${index}`}
            >
              <span className={`eligibility-status ${status}`}>
                {symbol}
              </span>

              <div>
                <strong>
                  {labels[check.field] || check.field}
                </strong>

                <small>{statusText}</small>
              </div>
            </div>
          );
        })}
      </div>

      <p className="eligibility-disclaimer">
        {t.disclaimer}
      </p>
    </div>
  );
}
