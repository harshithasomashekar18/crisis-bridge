import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();

test("supported languages include auto, en, hi, kn, ta, and te", () => {
  const typesSource = fs.readFileSync(
    path.join(rootDir, "types", "crisis.ts"),
    "utf8",
  );
  for (const lang of ['"auto"', '"en"', '"hi"', '"kn"', '"ta"', '"te"']) {
    assert.ok(typesSource.includes(lang), `Missing language ${lang}`);
  }
});

test("anti-hallucination prompt rules forbid fabricating helpline numbers and enforce evidence separation", () => {
  const validationSource = fs.readFileSync(
    path.join(rootDir, "lib", "crisis-validation.ts"),
    "utf8",
  );
  assert.ok(validationSource.includes("NEVER fabricate or guess phone numbers"));
  assert.ok(validationSource.includes("userReportedFacts"));
  assert.ok(validationSource.includes("aiExtractedObservations"));
  assert.ok(validationSource.includes("aiInferences"));
  assert.ok(validationSource.includes("unknownOrMissingInfo"));
});

test("verified emergency registry contains official Indian 112 and 108 helplines", () => {
  const resourcesSource = fs.readFileSync(
    path.join(rootDir, "lib", "verified-resources.ts"),
    "utf8",
  );
  assert.ok(resourcesSource.includes('"112"'));
  assert.ok(resourcesSource.includes('"108"'));
  assert.ok(resourcesSource.includes('.gov.in'));
});

test("API route enforces server-side key usage and input validation", () => {
  const routeSource = fs.readFileSync(
    path.join(rootDir, "app", "api", "analyze", "route.ts"),
    "utf8",
  );
  assert.ok(routeSource.includes("process.env.GEMINI_API_KEY"));
  assert.ok(routeSource.includes("EMPTY_INPUT"));
});
