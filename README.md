# LIFEBridge AI: Turning Real-World Crises into Action

**Live Deployed Application:** [https://crisis-bridge.vercel.app/](https://crisis-bridge.vercel.app/)  
**GitHub Repository:** [https://github.com/harshithasomashekar18/crisis-bridge](https://github.com/harshithasomashekar18/crisis-bridge)

LIFEBridge AI is a Gemini-powered multimodal emergency intelligence platform that transforms scattered, unstructured real-world crisis reports (text, images, screenshots, and live or uploaded voice recordings across English, Hindi, Kannada, Tamil, and Telugu) into structured, safety-verified situational summaries, prioritized action checklists, and shareable incident briefs.

> **Project Status:** **LIVE & DEPLOYED** — All 6 core features, anti-hallucination guardrails, safety-verified OpenStreetMap preview, deterministic Indian government helpline matching, and multilingual support (`Auto-Detect`, `English`, `हिंदी`, `ಕನ್ನಡ`, `தமிழ்`, `తెలుగు`) are live in production.

---

## System Workflow & Architecture

```mermaid
flowchart TD
    A["Citizen / Responder Input<br/>(Text, Photo/Screenshot, Live Mic or Audio)"] --> B["Multilingual Intake UI<br/>(Auto-Detect, English, हिंदी, ಕನ್ನಡ, தமிழ், తెలుగు)"]
    B -->|"multipart/form-data"| C["Next.js Server Route<br/>POST /api/analyze"]
    C --> D["Input Sanitization & Validation<br/>(MIME checks, size caps, prompt-injection delimiters)"]
    D --> E["Google Gemini AI<br/>(gemini-3.5-flash-lite + Strict JSON Schema)"]
    E --> F["Epistemic Separation & Guardrails<br/>(Facts vs. Media Signals vs. Unconfirmed Inferences vs. Unknowns)"]
    F --> G["Deterministic Indian Govt Registry<br/>(Verified 112, 108, 101, 1078, 1070, 1098, 181 + .gov.in)"]
    F --> H["Safety-Verified Location & Map<br/>(OpenStreetMap Preview + Google Maps Hospital/Police Lookup)"]
    F --> I["Panic-First Action Dashboard<br/>(Prioritized Checklist + One-Tap Call + .txt Brief Export)"]
    G --> I
    H --> I
```

---

## Key Features Implemented

1. **Multimodal Smart Input:** Accepts unstructured text messages, witness notes, images/screenshots (`<= 5 MB`), live browser microphone voice recordings, and uploaded audio clips (`<= 10 MB`).
2. **Auto-Detect & Multilingual Support:** Supports **Auto-Detect (Match Input Language)** alongside **English**, **Hindi (`हिंदी`)**, **Kannada (`ಕನ್ನಡ`)**, **Tamil (`தமிழ்`)**, and **Telugu (`తెలుగు`)** so users receive structured reports in the exact language they understand.
3. **Strict Anti-Hallucination & Provenance Guardrails:** Powered by server-side Google Gemini (`gemini-3.5-flash-lite`) with strict JSON schema validation, separating:
   - **User-Reported Facts** (explicitly stated by callers/witnesses)
   - **AI-Extracted Media Observations** (direct visual/audio signals with quality caveats)
   - **AI Inferences** (explicitly marked as unconfirmed interpretations)
   - **Unknown / Missing Information** (critical gaps like exact location or casualty count)
4. **Safety-Verified Location & Map Intelligence:** Renders an OpenStreetMap preview only when a user-reported location is present—clearly labeled **`USER-REPORTED LOCATION (UNVERIFIED BY GPS)`** so coordinates are never fabricated—paired with one-click Google Maps lookups for nearby hospitals and police stations.
5. **Deterministic Verified Emergency Services:** Matches incident categories to verified Indian government emergency numbers (`112`, `108`, `101`, `1078`, `1070`, `1098`, `181`) with official `.gov.in` links—never allowing AI to invent phone numbers.
6. **Smart Incident Brief Export:** Generates formatted plain-text reports with one-click copy and `.txt` file download for dispatchers and relief coordinators.

---

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, TypeScript)
- **Styling:** Tailwind CSS `4.3.3`
- **Icons:** `lucide-react` (`^1.91.0`)
- **AI SDK:** `@google/genai` (`^3.9.0`, server-side only with `gemini-3.5-flash-lite`)
- **Maps & Verification:** OpenStreetMap Embed + Deterministic `.gov.in` Registry
- **Deployment:** Vercel

---

## Project Structure

- `app/` — Next.js App Router pages, global styles, and server-side `/api/analyze` route handler
- `components/` — Modular UI components (`CrisisBridgeApp`, `SampleScenarios`, `IntakePanel`, `AnalysisDashboard`, `ActionPlanner`, `VerifiedResourcesPanel`, `LocationMapPanel`, `EpistemicCards`, `ReportModalOrExport`)
- `lib/` — Validation schemas, prompt safety guardrails, deterministic emergency resource registry, sample scenarios, and multilingual UI copy
- `types/` — Strict TypeScript interfaces for requests, responses, and triage schemas
- `docs/` — Architecture, AI safety rules, API documentation, bug tracker, testing report, and deployment guides

---

## Getting Started (Local Development)

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com
   cd crisis-bridge
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Google Gemini API key:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
