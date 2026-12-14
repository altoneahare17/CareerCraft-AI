# CareerCraft AI — AI Resume & Career Assistant

CareerCraft AI is a web app that helps job seekers (graduates, professionals and career switchers) prepare application materials faster, without fabricating anything. It was built for the **CAPACITI AI Skills Acceleration Programme** project "AI-Powered Workplace Productivity Assistant".

> **Status:** Preview and production build verified. Browser checks passed for all four tools, including live AI generation for CVs, cover letters, and professional emails. Automated tests passed (4/4).

## Features

| Feature | What it does | How it works |
| --- | --- | --- |
| **CV Builder** | Turns your details into a structured, ATS-readable CV draft | AI generation (server-side) |
| **ATS CV Optimizer** | Compares your CV with a job description and shows matched and missing keywords | Local keyword-overlap analysis in the browser |
| **Cover Letter Generator** | Drafts a tailored letter from your real evidence, the role and the company | AI generation (server-side) |
| **Professional Email Generator** | Drafts a job-application or follow-up email with a subject line in a formal, warm or concise tone | AI generation (server-side) |

## Tech stack

- **Frontend:** React 19, TanStack Start and Router, TypeScript, Tailwind CSS, shadcn/ui (Radix)
- **Backend:** TanStack server functions, so all AI calls run on the server
- **AI:** Lovable AI Gateway (`@lovable.dev/ai-gateway`)
- **Validation:** Zod schemas with length limits on every input
- **Testing:** Vitest and Testing Library
- **Built with:** [Lovable](https://lovable.dev)

## Security and privacy

- **No API keys in frontend code.** Generation goes through a server function (`src/lib/career-ai.functions.ts` → `src/lib/career-ai.server.ts`), and the gateway key exists only on the server.
- **No personal data stored.** CV content and form inputs are not saved to a database.
- **Prompt-injection guard.** User input is passed to the model as data (`applicantData`), never as instructions.
- **Safe error messages.** Users see friendly errors, and internal details are logged on the server only.

## Responsible AI

The system prompt tells the model to:
- use only the facts the user supplied
- never invent employers, dates, qualifications, skills, achievements or numbers
- mark missing details with `[Add ...]` and uncertain claims with `[Verify this detail]`

The app also tells users that every output is a draft they must review. The ATS result is a keyword estimate, **not** a guaranteed ATS score, and users should add only skills they actually have.

## Prompt engineering

Each prompt follows **Role → Context → Constraints → Output**:
- **Role:** a careful career-writing assistant
- **Context:** target role, company, job description and applicant details
- **Constraints:** use supplied facts only, add placeholders for gaps, no implied experience
- **Output:** a concise, professional plain-text draft with no preamble

See `src/lib/career-ai.server.ts` for the exact prompts.

## Running locally

```bash
npm install
npm run dev      # start the dev server
npm test         # run the tests
npm run build    # production build
```

AI generation needs the Lovable AI Gateway environment provided by Lovable. When run outside Lovable, the AI features return a friendly error, and the ATS Optimizer still works.

## Project structure

```
src/
  routes/            # Pages: dashboard, cv-builder, ats-optimizer, cover-letter, professional-email
  components/career/ # Shared draft workspace and form fields
  lib/
    ats-analysis.ts      # Local keyword-overlap logic (+ tests)
    career-ai.schema.ts  # Zod input validation
    career-ai.functions.ts / career-ai.server.ts  # Secure server-side AI calls
```

## Known limitations and future work

- The ATS Optimizer uses keyword matching, not AI, so it doesn't understand synonyms or context.
- The email tones are formal, warm and concise. The CAPACITI brief also mentions informal and persuasive tones and audience options (client, manager, team), which are not implemented yet.
- CV template switching and PDF export are not implemented yet.
- Time saved hasn't been measured with real users yet.

## Acknowledgements

Built for the CAPACITI AI Skills Acceleration Programme.