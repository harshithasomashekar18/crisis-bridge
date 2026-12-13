# Bug Tracker

Tracks known defects, reproduction steps, severity, and resolution status.

**Current Open Bugs:** 0 (2 bugs discovered and resolved during Milestone 5 live end-to-end verification on 2026-12-13.)

---

## Resolved Bugs

| ID | Summary | Severity | Status | Discovered | Resolution |
| --- | --- | --- | --- | --- | --- |
| BUG-001 | `POST /api/analyze` returned Next.js 500 error because `export const runtime = "nodejs"` is incompatible with `cacheComponents: true` in Next.js `16.5.1` | High | **RESOLVED** | 2026-12-13 | Removed `export const runtime = "nodejs"` from `app/api/analyze/route.ts` per Next.js 16 Cache Components migration docs (Node.js runtime is default). |
| BUG-002 | Live Gemini call to `gemini-2.5-flash` returned `404 NOT_FOUND` (`model no longer available to new users`); transient `503` demand spikes observed on subsequent call | High | **RESOLVED** | 2026-12-13 | Updated `DEFAULT_GEMINI_MODEL` in `app/api/analyze/route.ts` to `gemini-3.5-flash-lite` and added one automatic 900ms retry for transient `503` upstream responses. |
