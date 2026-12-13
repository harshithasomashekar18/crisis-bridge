# LIFEBridge AI: Turning Real-World Crises into Action

LIFEBridge AI is a lightweight web application designed to help users and responders organize chaotic, unstructured crisis reports into clear, structured, and safety-verified situational summaries using Next.js and server-side Google Gemini AI.

> **Project Status:** Milestone 2B Complete (Branding, `.env.local` / `.env.example` environment setup, documentation, and initial GitHub push to `crisis-bridge`; UI & API routes **PLANNED**)

## Core Goals (Planned)

- **Structured Crisis Triage:** Transform unstructured emergency notes, messages, or observations into clear action-oriented briefs.
- **Strict Anti-Hallucination Guardrails:** Separate **User-Reported Facts**, **AI-Extracted Signals**, **AI Inferences**, **Verified External Info**, and **Unknown / Missing Details** so critical information is never fabricated.
- **Server-Side AI Integration:** Keep Google Gemini API keys and prompt safety logic strictly on the server via Next.js App Router route handlers.
- **Lightweight & Accessible UI:** Fast, responsive, accessible interface built with TypeScript, Tailwind CSS, and `lucide-react`.

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, TypeScript)
- **Styling:** Tailwind CSS `4.3.3`
- **Icons:** `lucide-react` (`^1.91.0`)
- **AI SDK:** `@google/genai` (`^3.9.0`, server-side only)
- **Linting:** ESLint (`eslint-config-next`)

## Project Structure

- `app/` — Next.js App Router pages, layouts, and planned API route handlers
- `docs/` — Project documentation, safety rules, architecture, decision logs, and testing reports

## Documentation Index

- [Project Master](docs/PROJECT_MASTER.md)
- [Development Log](docs/DEVELOPMENT_LOG.md)
- [Task Tracker](docs/TASK_TRACKER.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Decisions Log](docs/DECISIONS_LOG.md)
- [Bug Tracker](docs/BUG_TRACKER.md)
- [Testing Report](docs/TESTING_REPORT.md)
- [AI Safety Rules](docs/AI_SAFETY_RULES.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [Submission Checklist](docs/SUBMISSION_CHECKLIST.md)

## Getting Started (Local Development)

> Note: Application UI and API routes are currently **PLANNED** and not yet implemented beyond the initial Next.js scaffold.

```bash
npm install
npm run dev
```

Environment variables (such as `GEMINI_API_KEY`) must be placed in `.env.local` (see `.env.example`, ignored by Git) and never exposed to client bundles.
