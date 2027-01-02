# Chris Arsenault — Frontend Developer Portfolio

[View portfolio](https://chrisarsenault.tech/) · [Read the Songwriting Studio case study](https://chrisarsenault.tech/projects/songwriting-studio/)

I designed this portfolio in Figma and built it with Astro, TypeScript and Tailwind CSS. The [Songwriting Studio case study](src/pages/projects/songwriting-studio.astro) explores how I designed a songwriting workspace for two different moments — capturing an idea on a phone and arranging a song on desktop.

[![Light desktop homepage alongside the Songwriting Studio case study in dark mode on mobile](docs/images/portfolio-preview.png)](https://chrisarsenault.tech/)

## Technical decisions

- **Static pages with small interactive features.** Astro renders the portfolio at build time. Browser scripts handle the mobile menu and theme switcher. An inline script applies the saved theme before the first paint.
- **Shared design tokens.** [Global styles](src/styles/global.css) define the Tailwind CSS v4 colour palette, fluid typography and spacing. Both themes use the same semantic colour names, so components can adapt without duplicating styles.
- **One source for project details.** The homepage and case study share [typed project data](src/data/projects.ts). Each case study has its own Astro page, leaving room for a different narrative and layout.
- **Image loading by context.** The shared [ProjectPreview](src/components/projects/ProjectPreview.astro) serves responsive image sizes. The case study prioritizes the desktop screenshot near the top of the page. The homepage loads the same screenshot lazily further down.

## Features

- Responsive navigation, visible keyboard focus and reduced-motion support
- Light and dark themes with a saved preference and system fallback
- Self-hosted Manrope and DM Sans variable fonts, with Lucide icons
- Page-specific Open Graph and Twitter Cards, canonical URLs and a generated sitemap

## Lighthouse results

On January 2, 2027, I ran Lighthouse 13.9.1 against the production site three times per page and device profile. All 12 runs scored 100 for performance and SEO. The table shows median Largest Contentful Paint (LCP) for each profile.

| Page                          | Profile | Performance | SEO | Median LCP |
| ----------------------------- | ------- | ----------: | --: | ---------: |
| Homepage                      | Desktop |         100 | 100 |     0.25 s |
| Homepage                      | Mobile  |         100 | 100 |     0.91 s |
| Songwriting Studio case study | Desktop |         100 | 100 |     0.29 s |
| Songwriting Studio case study | Mobile  |         100 | 100 |     0.90 s |

These are lab measurements under simulated conditions. Visitors’ results vary with their device and connection.

## Getting started

Use Node.js 24.24.0 (pinned in [`.nvmrc`](.nvmrc)) and npm. If you manage Node with nvm, run `nvm install` in the repository first.

```sh
git clone https://github.com/chrisstanarsenault/portfolio2026.git
cd portfolio2026
npm ci
npm run dev -- --background
```

Open [localhost:4321](http://localhost:4321). Use `npm run astro -- dev status` to check the server and `npm run astro -- dev stop` to stop it.

## Scripts

| Command                                   | Purpose                                                          |
| ----------------------------------------- | ---------------------------------------------------------------- |
| `npm run validate`                        | Check formatting, lint, run Astro diagnostics and build the site |
| `npm run check`                           | Check Astro templates and TypeScript                             |
| `npm run lint` / `npm run lint:fix`       | Report ESLint issues or apply available fixes                    |
| `npm run format:check` / `npm run format` | Check Prettier formatting or write changes                       |
| `npm run build`                           | Generate the static site in `dist/`                              |
| `npm run preview`                         | Serve the latest production build locally                        |

## Project structure

```text
src/
├── assets/       Project screenshots processed by Astro
├── components/   Shared UI, navigation and project previews
├── data/         Project details and external links
├── layouts/      Shared page shell and metadata
├── pages/        Homepage and case study routes
├── styles/       Tailwind theme and global styles
└── types/        Shared TypeScript definitions
public/           Résumé, favicon, social images and robots.txt
docs/images/      README artwork
```

## Deployment

Vercel deploys the production site from `main`. [Astro configuration](astro.config.mjs) sets the production URL and generates the [sitemap](https://chrisarsenault.tech/sitemap-index.xml) at build time. [Vercel configuration](vercel.json) applies HTTP security headers at deployment.

## Author

**Chris Arsenault** · Senior Frontend Developer · [GitHub](https://github.com/chrisstanarsenault) · [LinkedIn](https://www.linkedin.com/in/chrisstanarsenault/)
