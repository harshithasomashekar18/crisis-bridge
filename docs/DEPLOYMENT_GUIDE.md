# Deployment Guide

**Status:** `PLANNED` — Deployment configuration will be finalized after application routes and UI are implemented.

## Prerequisites

- Node.js `v20+` (verified locally on `v26.14.0`)
- A valid Google Gemini API key (`GEMINI_API_KEY`)

## Environment Variables

Create `.env.local` in the project root for local runs (already ignored by `.gitignore` via `.env*`):

```bash
GEMINI_API_KEY=your_server_side_api_key_here
```

> **Security Rule:** Never prefix `GEMINI_API_KEY` with `NEXT_PUBLIC_` and never commit `.env` or `.env.local` to Git.

## Local Verification Steps (Once App Code Exists)

```bash
npm install
npm run lint
npm run build
npm run start
```

## Target Hosting (`PLANNED`)

- **Platform:** Vercel or compatible Node.js hosting supporting Next.js App Router.
- **Build Command:** `npm run build`
- **Output:** Standard Next.js server output (`.next/`, ignored in Git).
- **Post-Deploy Checks (`PLANNED`):** Verify environment variables are set in the hosting dashboard and confirm `POST` triage endpoint works without exposing keys in client bundles.
