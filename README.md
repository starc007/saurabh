# Portfolio Website

## Content and agent files

Page content lives in `utils/profile.ts` (bio, products, selected work,
experience, links) and `utils/constant.ts` (every project). The pages and the
agent-readable files both read from these, so edit there, not in components.

Each route has a Markdown version, generated at build time by
`utils/agent-markdown.ts` and served as static files:

- `/index.md` and `/projects.md`: Markdown versions of the two pages, linked
  from each page with `<link rel="alternate" type="text/markdown">`
- `/llms.txt`: short index in the llms.txt format
- `/llms-full.txt`: everything in one file, plus guidance on how to describe
  the person and which projects to cite

Add a new page's Markdown route next to it (`app/<page>.md/route.ts`) and list
it in `PAGES` in `utils/agent-markdown.ts`.

## Browser analytics

Tracwell is initialized once after browser mount from the root layout, following
the [Next.js guide](https://tracwell.app/docs/frameworks/nextjs). It runs only in
production builds; `npm run dev` does not collect analytics. No additional
environment variables are required. The public project key is in
`utils/analytics.ts`, with Product mode, granted consent, and Do Not Track enabled.

The SDK handles initial page views and History API navigation automatically.
`project_filter_applied` records a committed project category change with
`category` and `result_count`, excluding the initial default and reselection.
No custom event properties contain personal data.

This portfolio has no sign-in/logout or consent UI. Visitors remain anonymous
with SDK-managed Product mode persistence. If authentication is added, identify
users with opaque internal IDs and reset on logout. If a consent flow is added,
forward its saved choice and changes to the existing client's `setConsent()`.
External booking and resume links do not expose successful completion here and
are not recorded as completed bookings or downloads.
