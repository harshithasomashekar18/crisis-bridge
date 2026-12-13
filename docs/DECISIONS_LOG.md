# Decisions Log

Records key architectural, tooling, and product decisions with their rationale.

---

### DEC-001: Use Next.js App Router + TypeScript + Tailwind CSS
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** Need a lightweight full-stack framework capable of hosting both the responsive frontend UI and secure server-side API route handlers in one minimal repository.
- **Decision:** Scaffold with `create-next-app` using App Router, TypeScript, Tailwind CSS, ESLint, and no `src/` directory.
- **Consequences:** Single deployable unit, native server-side route handlers for Gemini API calls, minimal dependency footprint.

### DEC-002: Server-Side Only `@google/genai` Integration
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** Exposing Gemini API keys in client-side code creates security and quota risks, and client prompts can be tampered with.
- **Decision:** Install the official `@google/genai` SDK and restrict all Gemini calls to server-side Next.js Route Handlers (`PLANNED`).
- **Consequences:** API keys remain in `.env.local` / server environment variables; safety system prompts cannot be bypassed from the browser.

### DEC-003: Strict 5-Category Epistemic Separation in AI Outputs
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** In crisis scenarios, hallucinated phone numbers, locations, or unverified assumptions presented as fact can cause real-world harm.
- **Decision:** Require every AI output schema and UI view (`PLANNED`) to separate: (1) User-Reported Facts, (2) AI-Extracted Signals, (3) AI Inferences, (4) Verified External Info, and (5) Unknowns.
- **Consequences:** Slightly more verbose output structure, substantially higher trustworthiness and safety alignment.

### DEC-004: Minimal Package Footprint (`@google/genai` + `lucide-react` only)
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** Repository must stay lightweight and well under 10 MB.
- **Decision:** Add only `@google/genai` and `lucide-react` on top of the minimal Next.js scaffold; avoid heavy UI component suites or unnecessary runtime dependencies.
- **Consequences:** Faster installs, smaller bundles, lower maintenance overhead.

### DEC-005: Official Branding ("LIFEBridge AI: Turning Real-World Crises into Action")
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** Aligning project identity across metadata, root README, and documentation for final presentation and judging clarity.
- **Decision:** Adopt **"LIFEBridge AI: Turning Real-World Crises into Action"** as the official project title across `app/layout.tsx`, `README.md`, and `docs/`, while keeping the GitHub repository URL (`https://github.com/harshithasomashekar18/crisis-bridge.git`) unchanged to preserve existing remote tracking.
- **Consequences:** Clear, consistent branding without breaking Git remote history or existing links.

### DEC-006: Exclude `.env.local` While Tracking `.env.example`
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** `create-next-app` defaults `.gitignore` to `.env*`, which ignores `.env.example` as well as `.env.local`.
- **Decision:** Keep `.env*` ignored in `.gitignore` and add an explicit `!.env.example` exception so safe template variables can be committed while real API keys in `.env.local` remain strictly untracked.
- **Consequences:** Contributors get a clear template without risking secret exposure.

### DEC-007: Zero-Key Text-Query Map Preview & Anti-GPS-Fabrication Guardrails
- **Date:** 2026-12-13
- **Status:** Accepted
- **Context:** Crisis coordinators benefit from quick map context and hospital/police lookup links when a location is reported, but fabricating GPS coordinates, pins, or live responder tracking would violate `docs/AI_SAFETY_RULES.md`.
- **Decision:** Add `components/LocationMapPanel.tsx` which only renders a zero-key map preview (`maps.google.com/maps?q=...&output=embed`) and external Google Maps / OpenStreetMap lookup links when `locationStatus.extractedLocation` is non-null, explicitly labeling unconfirmed locations as `"USER-REPORTED LOCATION (UNVERIFIED BY GPS)"` and displaying `"Location Unknown / Not Provided"` whenever no location was supplied.
- **Consequences:** Useful spatial dispatch shortcuts with zero API keys and zero hallucinated coordinates.
