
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

  // An "any" rule represents a condition that is always satisfied.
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
  const priority = {
    potential: 0,
    "more-info": 1
  };

  return evaluateAllSchemes(profile)
    .filter(
      (scheme) => scheme.status !== "not-eligible"
    )
    .sort(
      (a, b) => priority[a.status] - priority[b.status]
    );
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
  "unmarried",
  "student",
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
    // Ignore schemes already ruled out by known answers.
    .filter((scheme) => scheme.status !== "not-eligible");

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
      // First prioritise questions useful to more schemes.
      if (countA !== countB) {
        return countB - countA;
      }

      // Then use the predefined question priority.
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
