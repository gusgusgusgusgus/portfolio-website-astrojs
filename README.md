# Augustin Seminel — Portfolio

My personal portfolio website, built with [Astro](https://astro.build) and available in French (default) and English.
I update it whenever I ship a new project or my experience changes.

<p>
  <img src="performance/lighthouse_performance.svg" alt="Lighthouse performance score" height="80">
  <img src="performance/lighthouse_accessibility.svg" alt="Lighthouse accessibility score" height="80">
  <img src="performance/lighthouse_best-practices.svg" alt="Lighthouse best practices score" height="80">
  <img src="performance/lighthouse_seo.svg" alt="Lighthouse SEO score" height="80">
</p>

## Features

- **Bilingual (FR / EN)** with `@astrolicious/i18n` and i18next
- **Sections:** Hero, About, Projects (with clickable previews), Experience (grouped by role, in tabs), Contributions and Contact
- **Contact form** sent with [Resend](https://resend.com), through a server API route (`/api/contact`) with rate limiting
- **Light / dark theme** toggle
- **SEO:** sitemap, Open Graph images, JSON-LD structured data (`astro-seo-schema`)
- **Self-hosted analytics** with Matomo

## Tech stack

| Area            | Tools                                        |
| --------------- | -------------------------------------------- |
| Framework       | Astro 7, TypeScript                          |
| Server          | `@astrojs/node` (standalone)                 |
| i18n            | `@astrolicious/i18n`, i18next                |
| Icons & images  | `astro-icon`, `sharp`                        |
| Email           | Resend                                       |
| Code quality    | Biome, Husky + lint-staged, `astro check`    |
| Package manager | pnpm                                         |

## Getting started

**Requirements:** Node.js ≥ 22.12 and pnpm (enable it with `corepack enable`).

```bash
pnpm install
cp .env.example .env   # then fill in the values
pnpm dev               # http://localhost:4321
```

### Environment variables

| Variable             | Purpose                                               | Required        |
| -------------------- | ----------------------------------------------------- | --------------- |
| `SITE_URL`           | Production URL (sitemap, canonical URLs, OG images)   | Build           |
| `RESEND_API_KEY`     | Resend API key for the contact form                   | Contact form    |
| `CONTACT_TO_EMAIL`   | Address that receives contact messages                | Contact form    |
| `CONTACT_FROM_EMAIL` | Sender address (must be verified in Resend)           | Contact form    |

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Start the dev server                         |
| `pnpm build`        | Type-check (`astro check`), then build       |
| `pnpm preview`      | Preview the production build                 |
| `pnpm lint`         | Lint and format check with Biome             |
| `pnpm lint:fix`     | Apply Biome fixes                            |
| `pnpm format`       | Format the code with Biome                   |
| `pnpm check-types`  | Run TypeScript without emitting files        |

A pre-commit hook runs Biome on staged files.

## Project structure

```text
src/
├── components/   # UI components (cards, navbar, contact form…)
├── data/         # Long content (experiences, links) kept in TS
├── locales/      # fr/ and en/ translation files
├── pages/
│   ├── _home/    # Home page sections
│   └── api/      # Server routes (contact)
├── routes/       # Localised routes
├── lib/          # Server helpers (contact, rate limiting)
├── scripts/      # Background animations (starfield, grid)
└── styles/
```

> Long content lives in `src/data/*.ts` instead of the locale JSON files, because large i18next literal types trigger TS2589 in `astro check`.

## Deployment

The site runs in a Docker container on a Hostinger VPS:

```bash
docker build --build-arg SITE_URL=https://your-domain.com -t portfolio .
docker run -p 4321:4321 --env-file .env portfolio
```

`SITE_URL` is required at build time and must start with `https://`.
A webhook on `main` redeploys to production automatically.

## Credits

Based on the [Unicorn Sparkle](https://github.com/UXCorpRangel) template by UXCorpRangel.

## License

MIT
