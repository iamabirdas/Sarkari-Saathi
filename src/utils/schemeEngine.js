
import { schemes } from "../data/schemes";

// --------------------------------------------------
// BASIC HELPERS
// --------------------------------------------------

function isMissing(value) {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  );
}

function evaluateRule(profile, rule) {
  if (!rule || !rule.field || !rule.op) {
    return {
      field: rule?.field || "unknown",
      status: "unknown"
    };
  }

  if (rule.op === "any") {
    return {
      field: rule.field,
      status: "pass"
    };
  }

  const actual = profile[rule.field];

  if (isMissing(actual)) {
    return {
      field: rule.field,
      status: "unknown"
    };
  }

  let passed;

  switch (rule.op) {
    case "eq":
      passed = actual === rule.value;
      break;

    case "neq":
      passed = actual !== rule.value;
      break;

    case "in":
      if (!Array.isArray(rule.value)) {
        return { field: rule.field, status: "unknown" };
      }
      passed = rule.value.includes(actual);
      break;

    case "notIn":
      if (!Array.isArray(rule.value)) {
        return { field: rule.field, status: "unknown" };
      }
      passed = !rule.value.includes(actual);
      break;

    case "gt":
    case "gte":
    case "lt":
    case "lte": {
      if (
        typeof actual !== "number" ||
        typeof rule.value !== "number" ||
        !Number.isFinite(actual) ||
        !Number.isFinite(rule.value)
      ) {
        return { field: rule.field, status: "unknown" };
      }

      if (rule.op === "gt") passed = actual > rule.value;
      if (rule.op === "gte") passed = actual >= rule.value;
      if (rule.op === "lt") passed = actual < rule.value;
      if (rule.op === "lte") passed = actual <= rule.value;
      break;
    }

    case "truthy":
      passed = actual === true;
      break;

    case "falsy":
      passed = actual === false;
      break;

    default:
      return {
        field: rule.field,
        status: "unknown"
      };
  }

  return {
    field: rule.field,
    status: passed ? "pass" : "fail"
  };
}

// --------------------------------------------------
// SCHEME RELEVANCE SCORING
// --------------------------------------------------

function getRelevanceScore(scheme, profile) {
  let score = 0;

  const isWestBengal = profile.state === "West Bengal";
  const isWoman = profile.gender === "woman";

  const studentAge =
    ["13to17", "18to19"].includes(profile.ageBand);

  const pensionAge =
    ["18to19", "20to24", "25to40"].includes(profile.ageBand);

  switch (scheme.id) {
    // KANYASHREE: Strong priority for matching students.
    case "kanyashree":
      if (profile.student === true) score += 100;
      if (isWoman) score += 25;
      if (isWestBengal) score += 15;
      if (studentAge) score += 15;
      if (profile.unmarried === true) score += 10;
      break;

    // FARMER SCHEMES
    case "pm-kisan":
    case "pmfby":
    case "krishak-bandhu":
      if (profile.farmer === true) score += 70;
      if (isWestBengal && scheme.id === "krishak-bandhu") {
        score += 20;
      }
      if (profile.landRecord === true) score += 10;
      break;

    // STREET VENDOR
    case "pmsvanidhi":
      if (profile.streetVendor === true) score += 80;
      if (profile.vendorProof === true) score += 20;
      break;

    // WOMEN'S HOUSEHOLD WELFARE
    case "pmuy":
      if (isWoman) score += 30;
      if (profile.poorHousehold === true) score += 30;
      if (profile.existingLpg === false) score += 20;
      break;

    // ANNAPURNA
    case "lakshmir-bhandar":
      if (isWoman) score += 30;
      if (isWestBengal) score += 20;
      if (
        ["25to40", "41to59", "60only"].includes(profile.ageBand)
      ) {
        score += 20;
      }
      break;

    // APY: A general contributory pension scheme.
    // It remains a possible match for eligible adults,
    // but does not outrank a directly relevant student scheme.
    case "apy":
      if (pensionAge) score += 15;
      if (profile.bankAccount === true) score += 5;
      if (profile.incomeTaxPayer === false) score += 5;
      break;

    // JAI JOHAR
    case "jai-johar":
      if (isWestBengal) score += 20;
      if (profile.stCategory === true) score += 30;
      if (
        ["60only", "61plus"].includes(profile.ageBand)
      ) {
        score += 40;
      }
      break;

    // SWASTHYA SATHI
    case "swasthya-sathi":
      if (isWestBengal) score += 30;
      break;

    default:
      break;
  }

  return score;
}

// --------------------------------------------------
// EVALUATE ONE SCHEME
// --------------------------------------------------

function evaluateScheme(scheme, profile) {
  const rules = Array.isArray(scheme.rules)
    ? scheme.rules
    : [];

  const checks = rules.map((rule) =>
    evaluateRule(profile, rule)
  );

  const hasFailedCondition = checks.some(
    (check) => check.status === "fail"
  );

  const hasUnknownCondition = checks.some(
    (check) => check.status === "unknown"
  );

  let status;

  if (hasFailedCondition) {
    status = "not-eligible";
  } else if (hasUnknownCondition) {
    status = "more-info";
  } else {
    status = "potential";
  }

  return {
    ...scheme,
    checks,
    status
  };
}

// --------------------------------------------------
// EVALUATE ALL SCHEMES
// --------------------------------------------------

function evaluateAllSchemes(profile = {}) {
  return schemes.map((scheme) =>
    evaluateScheme(scheme, profile)
  );
}

// --------------------------------------------------
// FIND POTENTIAL AND INCOMPLETE MATCHES
// --------------------------------------------------

export function findEligibleSchemes(profile = {}) {
  const statusPriority = {
    potential: 0,
    "more-info": 1
  };

  return evaluateAllSchemes(profile)
    .filter(
      (scheme) => scheme.status !== "not-eligible"
    )
    .sort((a, b) => {
      // First: prioritise schemes relevant to the user's situation.
      const relevanceA = getRelevanceScore(a, profile);
      const relevanceB = getRelevanceScore(b, profile);

      if (relevanceA !== relevanceB) {
        return relevanceB - relevanceA;
      }

      // Second: prioritise confirmed matches over incomplete matches.
      return (
        statusPriority[a.status] -
        statusPriority[b.status]
      );
    });
}

// --------------------------------------------------
// FIND EXCLUDED SCHEMES
// --------------------------------------------------

export function getExcludedSchemes(profile = {}) {
  return evaluateAllSchemes(profile).filter(
    (scheme) => scheme.status === "not-eligible"
  );
}

// --------------------------------------------------
// FOLLOW-UP QUESTION PRIORITY
// --------------------------------------------------

const QUESTION_PRIORITY = [
  "state",
  "ageBand",
  "gender",

  // Farmer-related schemes
  "farmer",
  "landRecord",
  "pmExcluded",
  "notifiedCrop",
  "cropInterest",

  // Household and financial details
  "poorHousehold",
  "existingLpg",
  "bankAccount",
  "incomeTaxPayer",

  // Street-vendor schemes
  "streetVendor",
  "vendorProof",

  // Government employment and pension
  "govEmployee",
  "receivesPension",

  // Student and social welfare schemes
  "student",
  "unmarried",
  "familyIncome",
  "stCategory",

  // Swasthya Sathi
  "otherGovHealthInsurance",
  "medicalAllowance"
];

// --------------------------------------------------
// FIND THE MOST USEFUL MISSING QUESTIONS
// --------------------------------------------------

export function getMissingFields(profile = {}) {
  const candidates = evaluateAllSchemes(profile)
    .filter(
      (scheme) => scheme.status !== "not-eligible"
    );

  const fieldCounts = new Map();

  for (const scheme of candidates) {
    const unknownFields = new Set(
      scheme.checks
        .filter((check) => check.status === "unknown")
        .map((check) => check.field)
        .filter((field) => field !== "unknown")
    );

    for (const field of unknownFields) {
      fieldCounts.set(
        field,
        (fieldCounts.get(field) || 0) + 1
      );
    }
  }

  return Array.from(fieldCounts.entries())
    .sort(([fieldA, countA], [fieldB, countB]) => {
      if (countA !== countB) {
        return countB - countA;
      }

      const priorityA = QUESTION_PRIORITY.indexOf(fieldA);
      const priorityB = QUESTION_PRIORITY.indexOf(fieldB);

      const safePriorityA =
        priorityA === -1 ? 999 : priorityA;

      const safePriorityB =
        priorityB === -1 ? 999 : priorityB;

      return safePriorityA - safePriorityB;
    })
    .map(([field]) => field);
}
