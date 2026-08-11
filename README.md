This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




<!-- 
You are given a small Next.js app skeleton. Build a single page that demonstrates frontend ownership and a simple supporting backend API. The goal is to evaluate your ability to implement React/Next.js UI, a lightweight Node.js API route, a region/language toggle, and a small "AI-assisted" documentation helper (implemented without external paid APIs).

Requirements (complete within ~30 minutes):

*   Implement a Next.js page at /docs that:

    *   Fetches a list of documentation entries from a local API route (/api/docs).
    *   Renders a responsive list of document cards showing title, language, and a short excerpt.
    *   Provides a client-side search box to filter documents by title or body text (instant filtering).
    *   Provides a language selector (e.g., "en" / "es") that filters the list by language and demonstrates region-aware UI (show currently selected region code).
    *   For each document show a "Summarize" button that calls an API route (/api/summarize) sending the document body and returns a short summary. The summary should be displayed inline under the document card.
    *   Handle loading and error states clearly (spinner/text).
    *   Use React hooks; keep UI accessible and responsive.

*   Implement two API routes in Next.js (pages/api or app/api depending on Next.js version):

    *   GET /api/docs

        *   Returns a JSON array of 6 sample documents (mix of English and Spanish). Each document: id, title, language, body.

    *   POST /api/summarize

        *   Accepts JSON { id, body } and returns { id, summary }.
        *   Implement a simple summarization algorithm server-side (no external paid AI calls). For example, return the first 2 sentences, or a two-line extractive "best sentences" approach based on sentence length and presence of keywords. The implementation should be deterministic and simple.

Evaluation points (what this checks):

*   React / Next.js page routing and data fetching (Client-side fetch to API)
*   State management with hooks (search, language selection, loading/error per-summarize)
*   Building a small Node.js API route and processing request body
*   UI responsiveness and accessibility
*   Thoughtful error handling and clean code structure
*   Understanding of multilingual/region-aware filtering

Deliverables (what to run in a live environment):

*   A minimal Next.js project (or a single-file app pages/api + pages/docs) that can be started with npm run dev.
*   No external paid services required.

Technologies relevant to the challenge:

*   JavaScript (ES2020+)
*   React
*   Next.js (API routes)
*   Node.js (server-side code within Next.js API routes)
*   Fetch API (client-side)
*   Optional: simple CSS or Tailwind (plain CSS acceptable)

Timebox: Keep this solvable in under 30 minutes. Focus on correctness and clarity rather than styling. -->
