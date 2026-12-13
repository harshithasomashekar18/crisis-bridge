# Project Master — LIFEBridge AI: Turning Real-World Crises into Action

**Last Updated:** 2026-12-13  
**Current Phase:** Milestone 2B — API Key Setup, Branding Update & First GitHub Push (`DONE`); Milestone 3 (`PLANNED`)

## 1. Overview

**LIFEBridge AI: Turning Real-World Crises into Action** is a web application built with Next.js (App Router), TypeScript, Tailwind CSS, and server-side Google Gemini integration (`@google/genai`). Its purpose is to bridge the gap between raw, fragmented crisis information and structured, verifiable situational awareness without introducing AI hallucinations.

## 2. Repository & Environment

- **Remote Repository:** `https://github.com/harshithasomashekar18/crisis-bridge.git`
- **Default Branch:** `main`
- **Local Toolchain Verified:**
  - Git `2.56.1.windows.2`
  - Node.js `v26.14.0`
  - npm `11.21.3`
- **Repository Size Target:** Keep dependencies minimal and repo well under 10 MB.

## 3. Milestone Status

| Milestone | Scope | Status |
| --- | --- | --- |
| Milestone 1 | Git init, `main` branch, GitHub remote, toolchain verification | **DONE** |
| Milestone 2A | Mandatory `docs/` files, `README.md`, Next.js scaffold, `@google/genai` & `lucide-react` install | **DONE** |
| Milestone 2B | LIFEBridge AI branding update, `.env.local` & `.env.example` setup, `.gitignore` verification, first GitHub push | **DONE** |
| Milestone 3+ | Core schema, AI safety prompt contract, server API routes, triage UI | **PLANNED** |
| Verification | Automated tests, accessibility checks, production build verification | **PLANNED** |
| Deployment | Environment setup, Vercel/production deploy, submission checklist sign-off | **PLANNED** |

## 4. Non-Negotiable Constraints

1. **No Fabricated Emergency Data:** Never invent phone numbers, addresses, shelter locations, medical advice, or response ETAs (see [AI_SAFETY_RULES.md](AI_SAFETY_RULES.md)).
2. **Server-Side Secrets Only:** `GEMINI_API_KEY` must only be accessed in server-side route handlers/server modules.
3. **Factual Documentation:** Every status entry must distinguish `DONE`, `IN PROGRESS`, and `PLANNED`.
