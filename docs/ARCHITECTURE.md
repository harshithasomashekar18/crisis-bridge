# Architecture — LIFEBridge AI: Turning Real-World Crises into Action

**Status:** Milestone 5 Live Verification Complete (`types/crisis.ts`, `lib/verified-resources.ts`, `lib/crisis-validation.ts`, `app/api/analyze/route.ts`, `components/`, `app/page.tsx`).

## 1. High-Level Stack

- **Frontend & Routing:** Next.js `16.5.1` (App Router) with React `19.3.1` and TypeScript `^5`
- **Styling & Icons:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) and `lucide-react`
- **AI Integration:** Server-side Google Gemini API via `@google/genai`
- **Linting:** ESLint `^10` with `eslint-config-next`

## 2. Planned System Flow

```text
[Client UI (Next.js App Router — DONE)]
        │
        │  POST /api/analyze (multipart/form-data: description, image, audio, language)
        ▼
[app/api/analyze/route.ts (Server-Side Node.js Runtime — DONE)]
        │  1. Validate & sanitize text + MIME/size-check media (lib/crisis-validation.ts)
        │  2. Encode image/audio as base64 inline parts & wrap text in untrusted delimiters
        │  3. Call Google Gemini (gemini-3.5-flash-lite) via @google/genai with responseSchema
        │  4. Strictly validate parsed JSON on server (validateCrisisAnalysisResult)
        │  5. Attach verified Indian emergency services (lib/verified-resources.ts)
        ▼
[CrisisAnalyzeSuccessResponse JSON]
   - analysis (User-Reported Facts, AI Media Observations, AI Inferences, Unknowns, Actions)
   - verifiedResources (Deterministic official .gov.in helplines: 112, 108, 101, 1078, 1070, 1098, 181)
   - metadata (language, model, analyzedAt, inputTypes)
```

## 3. Architectural Boundaries

1. **Client Boundary (`app/` client components — `DONE`):**
   - Renders intake forms, sample scenarios, structured triage cards, visual provenance badges, interactive action planner, verified resource cards, and brief export (`components/`).
   - Never holds API keys or calls Gemini directly.
2. **Server & Domain Boundary (`DONE`):**
   - `types/crisis.ts` — Shared TypeScript interfaces and enum tuples for requests, responses, and verified resources.
   - `lib/verified-resources.ts` — Curated, audited registry of Indian official emergency services and `getVerifiedResourcesForIncident(category, urgencyLevel)`.
   - `lib/crisis-validation.ts` — Input sanitization, media MIME/size validation, Gemini `Schema`, anti-hallucination system instructions, and server-side JSON validator.
   - `app/api/analyze/route.ts` — Default Node.js `POST` handler enforcing `GEMINI_API_KEY` isolation, 30s timeout (`AbortController`), transient `503` retry, and clean HTTP error mapping.
3. **Current App Entry Files:**
   - `app/layout.tsx` (LIFEBridge AI metadata), `app/page.tsx` (`CrisisBridgeApp`), `app/globals.css`.
   - `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`.
