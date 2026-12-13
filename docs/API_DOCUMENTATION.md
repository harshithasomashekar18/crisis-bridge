# API Documentation

**Status:** `PLANNED` — No API routes have been implemented yet (Milestone 2A scaffold only).

## Planned Endpoints

### 1. `POST /api/triage` (`PLANNED`)
- **Purpose:** Accepts raw crisis text/notes from the client and invokes Google Gemini server-side via `@google/genai` to return a structured, safety-categorized crisis brief.
- **Auth / Secrets:** Uses server-side `process.env.GEMINI_API_KEY` (never exposed to browser).
- **Planned Request Body (JSON):**
  - `reportText` (`string`, required, bounded length)
  - `context` (`string`, optional)
- **Planned Response Body (JSON):**
  - `userReportedFacts`
  - `aiExtracted`
  - `aiInferences`
  - `verifiedExternalInfo`
  - `unknowns`
  - `metadata` (model, timestamp, warnings)
- **Planned Error Codes:**
  - `400 Bad Request` — Missing, empty, or oversized input
  - `500 Internal Server Error` — Missing server configuration or unhandled error (sanitized message)
  - `502 / 503` — Upstream Gemini API error or invalid structured response

> Endpoint paths, schemas, and status codes will be finalized and updated here as routes are implemented.
