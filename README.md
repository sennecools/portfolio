# Senne Cools — Portfolio

Personal portfolio and blog. Next.js (App Router), TypeScript, plain CSS, MDX for posts.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Development server              |
| `npm run build`     | Production build                |
| `npm test`          | Unit tests (Vitest)             |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | TypeScript, no emit             |

## Pages

Every page exists in Dutch at the root and in English under `/en`.

| Route                        | Source                                     |
| ---------------------------- | ------------------------------------------ |
| `/`, `/en`                   | `src/app/[locale]/page.tsx`                |
| `/work/<slug>`, `/en/work/…` | `src/app/[locale]/work/[slug]/page.tsx`    |
| `/blog`, `/en/blog`          | `src/app/[locale]/blog/page.tsx`           |
| `/blog/<slug>`, `/en/blog/…` | `src/app/[locale]/blog/[slug]/page.tsx`    |
| `/blog/rss.xml`              | `src/app/blog/rss.xml/route.ts` (English)  |

## Languages

`src/middleware.ts` serves Dutch without a prefix (it rewrites `/work/astrum` to `/nl/work/astrum` internally,
and redirects `/nl/work/astrum` to `/work/astrum`, so old `/nl` links keep working). Other languages keep their prefix.

- **Interface text** (buttons, headings, the form, the 404 page) — `src/i18n/dictionary.ts`.
- **Languages and URLs** — `src/i18n/config.ts`. Write links with `localePath(locale, "/blog")`.

To add a language: add its code to `locales` in `src/i18n/config.ts` with a name, a date format and an
Open Graph locale, add its dictionary, then run `npm run typecheck`. Every piece of content that still
needs a translation shows up as an error. Blog posts stay in English (`postLocale`); on other languages they
are marked as English and say so under the title.

## Editing content

All copy lives in `src/content`, none of it in components. Text that differs per language is written
as `{ en: "…", nl: "…" }`; a plain string reads the same in every language (a name, a version).

- **About you** — `src/content/site.ts`. Values in `[brackets]` are placeholders still to fill in.
- **Projects** — one file per project in `src/content/projects`, listed in order in
  `src/content/projects.ts`. Leave a project out of that list to take it off the site (Sen's Network is
  kept that way). `placement` decides where it shows on the home page: `featured` (one, large, and also listed with the rest),
  `strand` (the three cards) or `index` (the list). `icon` picks the monochrome glyph shown before the
  stack line (the set is in `src/components/icon.tsx`). Card summaries stay at or under 105 characters in
  every language, so the three cards end on the same line; a test checks it. Leave `challenges` empty
  unless the problem is one a reader would follow, and leave `stackRows` out unless a stack choice needs
  explaining: the stack line already lists the technology. Set `testData: true` when the screenshots show made-up data:
  a small "test data, no real people" label then sits on the images.
- **Blog posts** — one `.mdx` file per post in `src/content/posts`. The file name is the URL. The blog is
  switched off for now (`blog: false` in `src/content/site.ts`): its pages answer 404 and the nav shows a CV
  link in its place. Set it to `true` to bring it back.

  ```mdx
  ---
  title: "Title of the post"
  date: "2026-10-12"
  summary: "One or two sentences shown on the blog index and under the title."
  tags: [Updates, packctl]
  draft: true
  ---

  Body in Markdown.
  ```

  Posts with `draft: true` show up in `npm run dev` and are left out of production builds.
  A code fence can carry a file name: ` ```rs:src/plan.rs `.

### Images

| What              | Where                                                         |
| ----------------- | ------------------------------------------------------------- |
| Project cover     | `public/projects/<slug>/cover.png`, then set `cover` on the project |
| Project gallery   | any file in `public/`, set `src` on the gallery item          |
| Post cover        | any file in `public/`, set `cover` in the post frontmatter     |
| Your photos       | `public/about/hero.jpg` (hero) and `about.jpg` (About), set in `site.photos` |
| CV                | `public/senne-cools-cv-en.pdf` and `-nl.pdf`, built from `cv/` (see below) |

Until an image is set, the design's orange plate is shown in its place on cards. A case study without a
cover skips the image block. Slideshow images of any shape sit letterboxed in one 16:10 frame; captures
at 16:10 fill it edge to edge.

### CV

The CV text lives in `cv/content.mjs`, in Dutch and English. After changing it, run `npm run cv`: it renders
both versions with a local Brave or Chrome (set `CHROME_PATH` if neither is found) and writes
`public/senne-cools-cv-nl.pdf` and `public/senne-cools-cv-en.pdf`. Each language of the site links its own
version; on desktop it opens in a dialog over the page (`src/components/cv-dialog.tsx`), on phones in a new tab. The phone number is left out on purpose, because the PDFs are public. To send one with your number,
run `CV_PHONE="+32 …" npm run cv`: it also writes `cv/.build/senne-cools-cv-<lang>-met-telefoon.pdf`, which git ignores.
The layout is a plain single-column text CV, so it also reads cleanly in applicant tracking systems.

## Contact form

The form posts to a server action (`src/app/actions/contact.ts`) that validates the input,
rate-limits by IP and sends the message through [Resend](https://resend.com).

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. Without a key the form tells
visitors to email you directly instead of failing silently.

## Deploying

The site is built for [Vercel](https://vercel.com): import the GitHub repository, keep the defaults and
add `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) under Environment Variables.
The site lives on <https://sennerd.com> (`www` redirects there). That address is used for RSS, the sitemap and
social cards; set `NEXT_PUBLIC_SITE_URL` to override it.

## Design

The CSS in `src/app/globals.css` is taken from the design file class for class, so the two can be
compared directly. The whole palette derives from one signal colour, `--h`, on `.page`.

Entrance, scroll and typing animations from the design are intentionally not implemented yet.
