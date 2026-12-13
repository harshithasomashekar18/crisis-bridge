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
