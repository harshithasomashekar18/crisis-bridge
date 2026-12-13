# AI Safety & Anti-Hallucination Rules

These rules govern all prompts, structured output schemas, API handlers, and UI displays in LIFEBridge AI.

## 1. Zero-Fabrication Mandate

- **NEVER fabricate phone numbers, emergency hotlines, radio frequencies, URLs, street addresses, shelter names, hospital capacities, or response ETAs.**
- If an external contact, address, or resource is not explicitly present in the user's input or an explicitly verified data source, mark it as **Unknown / Not Provided**.
- Never guess missing coordinates, timestamps, casualty counts, or severity confirmations.

## 2. Mandatory 5-Way Provenance Separation

All AI-processed crisis outputs (`PLANNED`) must strictly separate information into five distinct categories:

1. **User-Reported Facts**
   - Direct statements, quotes, numbers, names, or locations explicitly stated in the user's submitted text.
   - Must not be altered or embellished.
2. **AI-Extracted**
   - Structured fields normalized directly from User-Reported Facts (e.g., extracted incident type, mentioned location strings, timestamp references) without adding external facts.
3. **AI Inferences**
   - Suggested priorities, possible risks, or recommended clarifying questions derived from context.
   - Must always be explicitly labeled as **Inference / Unverified**.
4. **Verified External Info**
   - Facts retrieved from an explicitly trusted, verified external feed or static verified registry (if integrated).
   - If no verified external source is connected or matched, this section must remain empty or state `None available`.
5. **Unknown / Missing Details**
   - Critical gaps needed for safe triage (e.g., exact location, number of people affected, immediate hazards, callback contact) that were not provided.

## 3. UI & Error-Handling Safeguards

- Display visible provenance labels/badges so users never confuse an **AI Inference** with a **User-Reported Fact** or **Verified External Info**.
- Include a clear disclaimer that LIFEBridge AI is an organization/triage aid and **not** a replacement for contacting official emergency services (e.g., local emergency dispatch).
- On Gemini API failure, timeout, or schema mismatch, fail safely with a clear error state—never synthesize fallback crisis facts.

## 4. Location & Map Intelligence Rules

- **NEVER fabricate GPS coordinates, map pins, or live responder tracking.**
- Only render a map preview or external map lookup links when `locationStatus.extractedLocation` is non-empty.
- Label unconfirmed text locations explicitly as **`USER-REPORTED LOCATION (UNVERIFIED BY GPS)`** (displaying **`CONFIRMED LOCATION`** only when `locationStatus.isConfirmed === true`).
- When `extractedLocation` is `null` or empty, render **`Location Unknown / Not Provided`** and instruct the coordinator to request a landmark, street address, or PIN code from the reporter.
