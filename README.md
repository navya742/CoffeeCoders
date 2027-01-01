# BriefReady — Briefs Made Clear

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Gemini API](https://img.shields.io/badge/Google%20Gemini-2.5%20Flash-4285F4?logo=google)
![Zod](https://img.shields.io/badge/Validation-Zod-3E67B1)
![Deployed on Render](https://img.shields.io/badge/Live-Render-46E3B7?logo=render)

**Stop guessing what the client meant.** Paste one client request and instantly see what is **clear**, what is **vague**, and what is **missing**—before you start quoting or building.

Built by **Team CoffeeCoders** (Jaypee Institute of Information Technology, Noida).

---

## Live Demo & Repo
- **Live App:** [https://coffeecoders-4miq.onrender.com](https://coffeecoders-4miq.onrender.com)
- **GitHub Repository:** [https://github.com/navya742/CoffeeCoders](https://github.com/navya742/CoffeeCoders)

---

## The Problem
Short client messages like *"Build us a modern website, quickly"* hide expensive assumptions:
- What does **"modern"** actually mean?
- How **"quick"** is the deadline?
- Which **pages and features** are included?
- Who provides the **text and images**?

According to PMI research, inaccurate requirements management contributes to **47%** of unsuccessful projects failing to meet goals, and **52%** of projects experience scope creep.

**Our rule:** *If the client didn't say it, we don't pretend they did.*

---

## Key Features
- **Brief Readiness Score Ring:** Instant percentage gauge showing how complete a client brief is and how many points still need clarification.
- **Colour-Coded Clarity Check:**
  - **Green (`Confirmed`):** Clearly stated with exact source evidence from the client's message.
  - **Yellow (`Unclear`):** Vague wording (e.g., *"modern look"*, *"ASAP"*) flagged with a ready-to-send question.
  - **Red (`Missing`):** Unmentioned essentials (e.g., content ownership) caught before work begins.
- **Click-to-Highlight Proof:** Clicking a requirement highlights the exact verbatim quote in the client's original message using character offset verification (`startIndex` / `endIndex`).
- **Privacy Mask (`lib/privacyMask.ts`):** Automatically detects and masks phone numbers, emails, and budget amounts before sending text to the Gemini API, with manual selection for names. Original details are restored locally in your browser.
- **Requirement Filtering:** Quickly filter extracted points across **All**, **Confirmed**, **Unclear**, and **Missing**.
- **Interactive Clarification Cards:** Generates prioritized follow-up questions with inline fields to record the client's answers.
- **Strict Validation (`lib/schema.ts` & `lib/validator.ts`):** Uses Gemini `2.5 Flash` with structured JSON output, Zod schema validation, and verbatim quote matching. No matching source words = no `Confirmed` label.

---

## How It Works (Architecture)
1. **Input (Browser):** Paste the raw client message into the Next.js + React interface.
2. **Privacy Mask (Browser):** Swap sensitive details (phone, email, budgets, selected names) for placeholders like `[PHONE]`, `[BUDGET]`, `[NAME]`.
3. **Server Route (`app/api/analyze/route.ts`):** Holds `GEMINI_API_KEY` securely on the Node.js server and calls Gemini.
4. **LLM Extraction:** Returns structured requirements, status labels, exact quotes, and follow-up questions as JSON.
5. **Validator (`lib/schema.ts` & `lib/validator.ts`):** Validates schema with Zod and verifies quote existence against the message.
6. **Restore & Highlight (Browser):** Restores masked private details locally and highlights each verified quote in place.
7. **Review & Export:** Edit points, log client answers, and keep the agreed brief.

---

## Tech Stack
- **Frontend:** Next.js 16 (App Router, Turbopack), React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes (Node.js)
- **AI Model:** Google Gemini API (`gemini-2.5-flash`) with structured JSON output
- **Validation:** Zod + verbatim character-offset quote matcher
- **Privacy:** Local pattern-matching PII mask + manual name masking (no database, no logins, no model training)
- **Hosting:** Render / Vercel + GitHub

---

## Project Structure
```text
CoffeeCoders/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts     # Backend API route (Gemini + validation)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx             # Main BriefReady UI
├── lib/
│   ├── privacyMask.ts       # Local PII masking & restoration helper
│   ├── schema.ts            # Zod & Gemini response schema
│   └── validator.ts         # Verbatim quote & offset validator
├── next-env.d.ts
├── package.json
└── tsconfig.json
