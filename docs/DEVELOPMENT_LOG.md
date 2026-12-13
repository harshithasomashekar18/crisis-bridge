# Development Log

All entries reflect verified work actually performed in the repository.

---

## 2026-12-13

### Milestone 1 — Repository Initialization & Toolchain Verification (`DONE`)
- Initialized Git repository in `crisis-bridge`.
- Renamed default branch to `main` (`git branch -M main`).
- Connected remote `origin` to `https://github.com/harshithasomashekar18/crisis-bridge.git`.
- Verified local environment tools on Windows:
  - Git: `2.56.1.windows.2`
  - Node.js: `v26.14.0`
  - npm: `11.21.3`
- Confirmed no application code was created during Milestone 1.

### Milestone 2A — Documentation Structure & Next.js Project Scaffold (`DONE`)
- Scaffolded Next.js `16.5.1` app (App Router, TypeScript `^5`, Tailwind CSS `4.3.3`, ESLint `^10`, no `src/` directory, `@/*` import alias).
- Verified `.gitignore` ignores `/node_modules`, `/.next/`, and `.env*` (covering `.env` and `.env.local`).
- Created root `README.md` and initialized all 11 mandatory documentation files under `docs/`.
- Installed `@google/genai` (`^3.9.0`) and `lucide-react` (`^1.91.0`).
- UI components and API routes intentionally deferred to subsequent milestones (`PLANNED`).

### Milestone 2B — API Key Setup, Branding Update & First GitHub Push (`DONE`)
- Updated official branding to **"LIFEBridge AI: Turning Real-World Crises into Action"** across `README.md`, `app/layout.tsx` metadata, and `docs/` while keeping the GitHub repository URL (`crisis-bridge`) unchanged.
- Logged naming and `.env.example` tracking decisions in `docs/DECISIONS_LOG.md`.
- Created `.env.local` with `GEMINI_API_KEY` (strictly gitignored) and `.env.example` with a placeholder key (explicitly allowed via `!.env.example` in `.gitignore`).
- Verified via `git status` and `git check-ignore` that `.env.local` is ignored and untracked.
- Committed initial documentation and Next.js scaffold and pushed to `origin main`.

### Milestone 3 — Core Data Types, Verified Emergency Registry & Server-Side Gemini API (`DONE`)
- Checked installed `@google/genai` (`3.9.0`) TypeScript definitions and Next.js Route Handler docs before implementation.
- Created `types/crisis.ts` with strong interfaces and enum tuples separating `userReportedFacts`, `aiExtractedObservations`, `aiInferences`, `unknownOrMissingInfo`, `locationStatus`, `recommendedActions`, and `safetyDisclaimer`.
- Created `lib/verified-resources.ts` with 7 verified Indian official emergency helplines (`112`, `108`, `101`, `1078`, `1070`, `1098`, `181`) backed by `.gov.in` sources and deterministic `getVerifiedResourcesForIncident(category, urgencyLevel)` matching.
- Created `lib/crisis-validation.ts` and `app/api/analyze/route.ts` (`POST` multipart handler) supporting text, image (<= 5 MB), audio (<= 10 MB), and `'en' | 'hi'` output language using `gemini-2.5-flash` with `responseMimeType: "application/json"`, strict `responseSchema`, prompt-injection delimiters, server-side response validation, 30s timeout handling, and clean HTTP error responses.
- Verified TypeScript compilation via `npx tsc --noEmit` (exit code 0, zero errors).
- Frontend UI page intentionally deferred to Milestone 4 (`PLANNED`).

### Milestone 4 — Modular Emergency Intelligence Dashboard UI (`DONE`)
- Created `lib/sample-scenarios.ts` with 6 labeled `SAMPLE SCENARIO` presets (Flood, Road Accident, Hindi Medical Emergency, Missing Person, Hindi Food Shortage, Public Safety Threat) that pre-fill the form for live `/api/analyze` execution.
- Created `lib/ui-copy.ts` for consistent English (`en`) and Hindi (`hi`) UI labels.
- Created modular UI components under `components/`:
  - `Header.tsx`, `SampleScenarios.tsx`, `IntakePanel.tsx` (bilingual toggle, image upload <= 5 MB with preview, live `MediaRecorder` voice recording + audio upload <= 10 MB, loading & retry states), `AnalysisDashboard.tsx`, `EpistemicCards.tsx` (4-way fact/observation/inference/unknown separation), `ActionPlanner.tsx` (checkable priority-ordered checklist with safety warnings), `VerifiedResourcesPanel.tsx` (official `.gov.in` helplines), `ReportModalOrExport.tsx` (brief preview modal, clipboard copy, `.txt` download), and `CrisisBridgeApp.tsx` with persistent 112 safety disclaimer footer.
- Wired `app/page.tsx` and updated `app/globals.css` for crisp light-mode slate/white/navy styling and print layout.
- Verified TypeScript (`npx tsc --noEmit`) and ESLint (`npm run lint`) both passed with exit code 0 (0 errors, 0 warnings).

### Milestone 5 — Live End-to-End Verification (`DONE`)
- Started `next dev` and verified `GET http://localhost:3000` returned HTTP `200` with `"LIFEBridge AI"` rendered cleanly.
- Identified and fixed `BUG-001`: removed `export const runtime = "nodejs"` from `app/api/analyze/route.ts` due to Next.js `16.5.1` `cacheComponents: true` incompatibility.
- Identified and fixed `BUG-002`: updated `DEFAULT_GEMINI_MODEL` from `gemini-2.5-flash` (`404 NOT_FOUND` for new users) to `gemini-3.5-flash-lite` and added one automatic 900ms retry for transient `503` high-demand errors.
- Verified live `POST http://localhost:3000/api/analyze` against the real `GEMINI_API_KEY` for both the English flood scenario (`HTTP 200`, `Flood / Natural Disaster`, `CRITICAL`, resources `112`, `1078`, `1070`, `108`, `101`) and Hindi medical scenario (`HTTP 200`, `Medical Emergency`, `CRITICAL`, Devanagari Hindi output, resources `108`, `112`).
- Logged fixes and observed timings in `docs/BUG_TRACKER.md` and `docs/TESTING_REPORT.md`.

### Milestone 5B — Location & Map Intelligence Panel (`DONE`)
- Created `components/LocationMapPanel.tsx` obeying `docs/AI_SAFETY_RULES.md` (zero fabricated coordinates/GPS pins/responder tracking).
- Displays `USER-REPORTED LOCATION (UNVERIFIED BY GPS)` or `CONFIRMED LOCATION`, a zero-key text-query map preview, OpenStreetMap search link, and Google Maps shortcuts for the location, nearest hospitals, and nearest police station when `extractedLocation` is present; displays `Location Unknown / Not Provided` when missing.
- Integrated `LocationMapPanel` into `components/AnalysisDashboard.tsx` and updated `docs/DECISIONS_LOG.md` (`DEC-007`), `docs/AI_SAFETY_RULES.md`, and `docs/TASK_TRACKER.md`.
