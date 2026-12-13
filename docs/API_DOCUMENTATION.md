# API Documentation — LIFEBridge AI

**Status:** `POST /api/analyze` implemented (`DONE` — Milestone 3); Frontend UI integration (`PLANNED`).

## Endpoints

### `POST /api/analyze` (`DONE`)
Accepts `multipart/form-data` containing unstructured crisis text and/or multimodal media (image screenshot, audio recording), runs server-side Google Gemini analysis (`@google/genai` using `gemini-3.5-flash-lite` by default, configurable via `GEMINI_MODEL`), validates the structured output on the server, and pairs it with deterministic official emergency contacts from `lib/verified-resources.ts`.

- **Runtime:** Node.js (default runtime under Next.js 16 Cache Components)
- **Auth / Secrets:** Server-side only via `process.env.GEMINI_API_KEY` (never exposed to clients)
- **Timeout:** 30 seconds (`AbortController` via `abortSignal`)

#### Request (`multipart/form-data`)
| Field | Type | Required | Constraints / Notes |
| --- | --- | --- | --- |
| `description` (or `text`) | `string` | Optional* | Max `8000` characters; sanitized against control chars & delimiter injection |
| `image` | `File` | Optional* | Max `5 MB`; `image/jpeg`, `image/png`, `image/webp`, `image/gif`, `image/heic`, `image/heif` |
| `audio` | `File` | Optional* | Max `10 MB`; `audio/mpeg`, `audio/mp3`, `audio/wav`, `audio/x-wav`, `audio/webm`, `audio/ogg`, `audio/mp4`, `audio/aac`, `audio/m4a`, `audio/x-m4a`, `audio/flac` |
| `language` | `"en" \| "hi"` | Optional | Defaults to `"en"`; `"hi"` outputs Hindi (Devanagari) descriptions while preserving enum keys |

> \*At least one of `description`, `image`, or `audio` must be non-empty.

#### Success Response (`200 OK`, `application/json`)
Returns `CrisisAnalyzeSuccessResponse` (defined in `types/crisis.ts`):
- `analysis`:
  - `incidentCategory`: `'Road Accident' | 'Flood / Natural Disaster' | 'Medical Emergency' | 'Missing Person' | 'Food Shortage' | 'Public Safety Threat' | 'Other'`
  - `urgencyLevel`: `'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW'`
  - `incidentSummary`: `string`
  - `userReportedFacts`: `string[]`
  - `aiExtractedObservations`: `string[]`
  - `aiInferences`: `string[]`
  - `unknownOrMissingInfo`: `string[]`
  - `locationStatus`: `{ extractedLocation: string | null; isConfirmed: boolean; note: string }`
  - `peoplePotentiallyAffected`: `string`
  - `immediateHazards`: `string[]`
  - `recommendedActions`: `Array<{ stepNumber: number; action: string; priority: 'IMMEDIATE' | 'SHORT_TERM' | 'FOLLOW_UP'; safetyWarning?: string }>`
  - `safetyDisclaimer`: `string`
- `verifiedResources`: `VerifiedResource[]` — deterministically selected from `lib/verified-resources.ts` (`112`, `108`, `101`, `1078`, `1070`, `1098`, `181`) with `.gov.in` official URLs
- `metadata`: `{ language, model, analyzedAt, inputTypes }`

#### Error Responses (`CrisisAnalyzeErrorResponse`)
| HTTP Status | `code` | Cause |
| --- | --- | --- |
| `400` | `INVALID_REQUEST` / `EMPTY_INPUT` | Malformed form data, unsupported language, empty file, or no text/media provided |
| `413` | `PAYLOAD_TOO_LARGE` | Description > 8,000 chars, image > 5 MB, or audio > 10 MB |
| `415` | `UNSUPPORTED_MEDIA_TYPE` | Disallowed image or audio MIME type |
| `429` | `RATE_LIMITED` | Upstream Gemini API rate limit reached |
| `500` | `SERVER_CONFIG_ERROR` | Missing `GEMINI_API_KEY` on server |
| `502` | `AI_RESPONSE_INVALID` / `UPSTREAM_ERROR` | Empty/malformed AI output, failed server schema validation, or upstream error |
| `503` | `UPSTREAM_ERROR` | Upstream AI service temporarily unavailable |
| `504` | `UPSTREAM_TIMEOUT` | Gemini request exceeded 30-second timeout |
