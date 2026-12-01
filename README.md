# Franklin Osuji — Cloud & DevOps Engineer

Portfolio for Franklin Osuji, a cloud and DevOps engineer in Berlin. The site is a Next.js static export
hosted on Cloudflare Pages, and it is written the way the work is done: every project links to its own
repository, and says what was tested and what was not.

- **Live:** https://cfo-dev.pages.dev/
- **GitHub:** https://github.com/franklinosuji2-afk
- **LinkedIn:** https://www.linkedin.com/in/cfo-dev/
- **Email:** franklin.osuji2@gmail.com

## What is in here

| Path | What it is |
| --- | --- |
| `app/` | The single page: layout, metadata, and `globals.css` (design tokens, layout, components, print) |
| `components/` | One file per section: `Hero`, `Projects`, `Experience`, `Skills`, `Credentials`, `Pipeline`, `Contact` |
| `public/` | CVs in English and German, project diagrams and screenshots, `_headers` |
| `scripts/` | `csp-hashes.mjs` (post-build CSP), `verify-dist.mjs` (export checks), `preview.mjs` (local server with the real headers) |
| `.github/workflows/site-ci.yml` | Lint, type-check, build, export verification, dependency audit, Trivy |

## Running it

Requires Node.js 20.9 or newer (22 is recommended, see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint, type-check, build and verify the export
npm start          # serve dist/ with the production security headers on http://127.0.0.1:4173
```

`npm run build` writes the static export to `dist/`, then `scripts/csp-hashes.mjs` replaces
`'unsafe-inline'` in `script-src` with SHA-256 hashes of the inline scripts that Next.js actually emitted.
`scripts/verify-dist.mjs` then fails the build if a link, image, header or hash is wrong.

## Content rules

These are the rules the copy follows, and they are worth keeping if you edit it:

1. **Say what is proven.** Each project has a section for what the README calls verified and what is still
   untested. Do not remove it to make a project look stronger; it is the reason the page is credible.
2. **No invented numbers.** Test counts, dates and results come from the project repository or the CI run.
3. **One source of truth for links.** `components/site.ts` holds the email, GitHub, LinkedIn, CV paths and
   the site URL. Change them there, not in each component.
4. **Projects are data.** Each entry in `components/Projects.tsx` is a plain object. Add an entry, a
   diagram in `public/projects/`, and the section renders itself.

## Security

- Strict Content-Security-Policy, HSTS, `frame-ancestors 'none'` and `object-src 'none'`, all in
  `public/_headers`. The only third-party request is GitHub's CI badge image.
- No analytics, no tracking scripts, no contact form and no server: contact is a `mailto:` link, so there
  is nothing to submit or store.
- Every inline script must be covered by a CSP hash, or `verify-dist.mjs` fails the build.

## Deployment

Cloudflare Pages builds `npm run build` and serves `dist/`. The build reads `CF_PAGES_COMMIT_SHA` and
`CF_PAGES_BRANCH` to show the deployed commit in the "How this site is built" section; a local build says
`local` instead of guessing.
