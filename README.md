# Dhruv Solanki’s portfolio

A Next.js App Router portfolio with React, TypeScript, Tailwind CSS, GSAP and Lenis.

## Local development

Use Node.js 22 or 24 and npm. The installed Lucide version declares React 18 peer support, so use the legacy peer resolver with this lockfile.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Edit the page order in `app/page.tsx`, profile details in `lib/site.ts`, and project descriptions and technology arrays in `lib/projects.ts`.

## Configuration

The Resend key is optional. Set it in `.env.local` for development and in the hosting environment for deployment.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-only Resend key. Set it at build time to show the contact form and at runtime to deliver messages. Without it, visitors can still use the direct email link. |

The contact route uses `contact@sodhruv.me` as the sender. Verify the sending domain in Resend before enabling delivery. Change the sender in `app/api/contact/route.ts` and the recipient in `lib/site.ts` when adapting the site. Rebuild after changing configuration.

## Checks

```sh
npm run lint
npx tsc --noEmit
npm run build
npx playwright install chromium
npm test
```

Playwright starts the production build on localhost port 3189. To use an installed Chrome browser instead, set `PLAYWRIGHT_CHANNEL=chrome`. Tests cover nine viewport widths, keyboard navigation, motion, project badges, section numbering, social metadata and contact validation. Form delivery is mocked. The form interaction test skips when the build has no Resend key. A placeholder key at build time is sufficient for local form tests.

## Portfolio content

The canonical origin is https://sodhruv.me. The order in `lib/projects.ts` drives case-study navigation and the work archive. Use `featured` for the initial view and assign filters from `lib/categories.ts`. Rebuild to regenerate static case studies, sharing images and the sitemap.

The current default is `public/resume.pdf`. Add genuine files in `public/resumes/` and rebuild to enable the selector. The first file overrides the legacy default.

- `Dhruv-Solanki-Full-Stack-Developer.pdf`
- `Dhruv-Solanki-Flutter-Developer.pdf`
- `Dhruv-Solanki-AI-Developer.pdf`

## Deployment

Run `npm run build` and `npm start` on a Node.js host or deploy with a Next.js provider. The build fetches Manrope from Google Fonts. The contact route requires a server runtime. Its request counters live in memory and reset on restart. Multi-instance deployments need a shared rate limiter for a site-wide limit.
