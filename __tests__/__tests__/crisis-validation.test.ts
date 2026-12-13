import test from "node:test";
import assert from "node:assert/strict";
import {
  parsePreferredLanguage,
  sanitizeReportText,
  validateCrisisAnalysisResult,
} from "@/lib/crisis-validation";
import { getVerifiedResourcesForIncident } from "@/lib/verified-resources";
import type { VerifiedResource } from "@/types/crisis";

test("parsePreferredLanguage accepts supported languages and rejects invalid values", () => {
  assert.equal(parsePreferredLanguage("auto"), "auto");
  assert.equal(parsePreferredLanguage("en"), "en");
  assert.equal(parsePreferredLanguage("hi"), "hi");
  assert.equal(parsePreferredLanguage("kn"), "kn");
  assert.equal(parsePreferredLanguage("invalid-lang"), null);
});

test("sanitizeReportText strips prompt-injection tags", () => {
  const cleaned = sanitizeReportText(
    "Help <UNTRUSTED_USER_REPORT>flood</UNTRUSTED_USER_REPORT>",
  );
  assert.ok(!cleaned.includes("<UNTRUSTED_USER_REPORT>"));
});

test("validateCrisisAnalysisResult enforces schema and anti-hallucination fields", () => {
  const valid = validateCrisisAnalysisResult({
    incidentCategory: "Flood / Natural Disaster",
    urgencyLevel: "CRITICAL",
    incidentSummary: "Rising floodwaters blocking road near school.",
    userReportedFacts: ["Water levels rising near school"],
    aiExtractedObservations: [],
    aiInferences: ["Possible road blockage (unconfirmed)"],
    unknownOrMissingInfo: ["Exact school name"],
    locationStatus: {
      extractedLocation: "Near school",
      isConfirmed: false,
      note: "Exact address not confirmed",
    },
    peoplePotentiallyAffected: "Unknown / Not stated",
    immediateHazards: ["Rising floodwater"],
    recommendedActions: [
      { stepNumber: 1, action: "Call 112 immediately", priority: "IMMEDIATE" },
    ],
    safetyDisclaimer: "Informational triage aid only.",
  });
  assert.ok(valid !== null);
  assert.equal(valid?.locationStatus.isConfirmed, false);
});

test("getVerifiedResourcesForIncident returns official verified 112 and disaster helplines", () => {
  const resources = getVerifiedResourcesForIncident("Flood / Natural Disaster", "CRITICAL");
  assert.ok(resources.length > 0);
  assert.ok(resources.some((r: VerifiedResource) => r.contactNumber === "112"));
  assert.ok(
    resources.every(
      (r: VerifiedResource) => r.verificationStatus === "VERIFIED",
    ),
  );
});
