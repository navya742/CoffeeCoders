# BriefReady — Briefs Made Clear

**BriefReady** is an AI-powered client brief analyzer that turns vague, unstructured client messages into clear, verified requirements and actionable follow-up questions before development starts.

Built by **Team CoffeeCoders**.

---

## Live Demo
- **Deployed App:** [Add your Vercel URL here after deploying]
- **Repository:** https://github.com/navya742/CoffeeCoders

---

## Key Features
- **Brief Readiness Score Ring:** Instant percentage gauge (`0%–100%`) showing how complete a client brief is and how many gaps remain.
- **Inline Source Evidence Highlighting:** Verbatim highlights straight from the client's original message—**green** for `Confirmed` requirements and **amber** for `Unclear` ones—verified using character offsets (`startIndex` / `endIndex`).
- **Privacy Masking (`lib/privacyMask.ts`):** Detects and masks sensitive information (names, phone numbers, budgets, etc.) before sending text to the Gemini API.
- **Requirement Filtering:** Filter extracted items between **All**, **Confirmed**, **Unclear**, and **Missing**.
- **Interactive Clarification Cards:** Automatically generates prioritized follow-up questions for missing or unclear points, with inline inputs to log client replies.
- **Strict Schema Validation:** Uses Gemini `2.5 Flash` with structured `responseSchema` and Zod validation (`lib/schema.ts` & `lib/validator.ts`).
- **Agreed Brief Summary:** Consolidates confirmed deliverables and logged client answers into a clean summary view.

---

## Tech Stack
- **Framework:** Next.js (App Router, Turbopack)
- **Language:** TypeScript
- **AI Model:** Google Gemini API (`gemini-2.5-flash`)
- **Validation:** Zod
- **Deployment:** Vercel

---

## Project Structure
```text
CoffeeCoders/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts     # Backend API route calling Gemini + validation
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx             # Main BriefReady UI
├── lib/
│   ├── privacyMask.ts       # PII masking helper
│   ├── schema.ts            # Zod & Gemini response schema
│   └── validator.ts         # Offset & evidence quote validator
├── next-env.d.ts
├── package.json
└── tsconfig.json
