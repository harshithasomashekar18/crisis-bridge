# Task Tracker

Tasks are prioritized according to the judging rubric:
- **HIGH:** Code Quality & Problem Statement Alignment
- **MEDIUM:** Security & Efficiency
- **LOW:** Testing & Accessibility

---

## HIGH Priority — Code Quality & Problem Statement Alignment

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| T-001 | Initialize Git repository, `main` branch, and GitHub `origin` remote | **DONE** | Completed in Milestone 1 (2026-12-13) |
| T-002 | Create `docs/` (11 files) and initial `README.md` | **DONE** | Milestone 2A |
| T-003 | Scaffold Next.js App Router + TypeScript + Tailwind CSS + ESLint | **DONE** | Next.js `16.5.1` scaffolded in Milestone 2A |
| T-004 | Install `@google/genai` and `lucide-react` | **DONE** | Installed `@google/genai` `^3.9.0` and `lucide-react` `^1.91.0` |
| T-005 | Update branding to "LIFEBridge AI: Turning Real-World Crises into Action" | **DONE** | Milestone 2B (`README.md`, `app/layout.tsx`, `docs/`) |
| T-006 | Define strict crisis-triage TypeScript types separating fact categories | **DONE** | Milestone 3 (`types/crisis.ts`) |
| T-007 | Build verified Indian official emergency registry & deterministic matcher | **DONE** | Milestone 3 (`lib/verified-resources.ts`) |
| T-008 | Implement server-side Gemini multimodal triage API & JSON validation | **DONE** | Milestone 3 (`app/api/analyze/route.ts`, `lib/crisis-validation.ts`) |
| T-009 | Build core LIFEBridge AI intake & structured brief UI | **DONE** | Milestone 4 (`components/`, `lib/sample-scenarios.ts`, `lib/ui-copy.ts`, `app/page.tsx`) |
| T-010 | Add safety-compliant Location & Map Intelligence Panel | **DONE** | `components/LocationMapPanel.tsx` integrated in `AnalysisDashboard.tsx` (zero fabricated GPS) |

## MEDIUM Priority — Security & Efficiency

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| T-101 | Verify `.gitignore` excludes `.env`, `.env.local`, `node_modules`, `.next` | **DONE** | Covered by `/node_modules`, `/.next/`, `.env*` (with `!.env.example`) |
| T-102 | Configure `.env.local` (ignored) and `.env.example` (template) & push safe files | **DONE** | Milestone 2B |
| T-103 | Enforce server-side-only `GEMINI_API_KEY` handling & input validation | **DONE** | Milestone 3 (`app/api/analyze/route.ts`, `lib/crisis-validation.ts`) |
| T-104 | Add bounded output tokens, timeouts, and error status mapping | **DONE** | Milestone 3 (2048 maxOutputTokens, 30s AbortController, 429/502/503/504 handling) |
| T-105 | Keep dependency footprint minimal (< 10 MB repo target) | **IN PROGRESS** | Only core Next.js, `@google/genai`, `lucide-react` |

## LOW Priority — Testing & Accessibility

| ID | Task | Status | Notes |
| --- | --- | --- | --- |
| T-201 | Add unit/integration tests for parser, validation, and safety rules | **PLANNED** | To be logged in `docs/TESTING_REPORT.md` |
| T-202 | Audit keyboard navigation, ARIA labels, and contrast ratios | **PLANNED** | Verify WCAG AA compliance once UI is built |
| T-203 | Run `npx tsc --noEmit` and `npm run lint` verification | **DONE** | Re-verified after Milestone 5 route fixes |
| T-204 | Run live end-to-end `next dev` + English & Hindi `/api/analyze` verification | **DONE** | Milestone 5 (`HTTP 200` for both scenarios) |
| T-205 | Run `npm run build` verification | **PLANNED** | Final production build check |
