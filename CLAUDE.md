# CLAUDE.md — maintenance guide for AI assistants

Static Astro 7 + TypeScript site for the Lee Neurolab (KIST Brain Science Institute).
Deployed to GitHub Pages via `.github/workflows/deploy.yml`.

## Hard rules

- **Never fabricate content.** Do not invent publications, people, results, awards, dates, emails, phone numbers, or addresses.
  If information is missing, leave it as a placeholder (`placeholder: true` in content, `null` in `src/config/contact.ts`).
- **Never publish, push, deploy, or upload** anything without explicit approval from the user.
  This includes `git push`, creating GitHub repos, and enabling Pages.
- Do not copy code, text, or images from other lab websites. Use only images the lab provides.
- Keep English as the site language unless asked otherwise.

## Architecture

- **Identity/config:** `src/config/site.ts`, `navigation.ts`, and `contact.ts` hold all lab-wide values. Never hard-code the lab name, institution, or contact details in components.
- **Content:** `src/content/**`, validated by Zod schemas in `src/content.config.ts`. Files prefixed `_` are templates and are ignored by the glob loaders.
- **Queries:** `src/utils/content.ts` holds sorting, grouping, team role order (`ROLE_GROUPS`), and lab-author highlighting. Put new query logic here, not in pages.
- **Links:** always wrap internal hrefs with `withBase()` from `src/utils/url.ts`. The site may be served under a sub-path (`BASE_PATH`). `ArrowLink` already does this.
- **Images:** use `Figure.astro` (it handles optimization and the placeholder fallback), or `<Image>` from `astro:assets`. Never put content images in `public/`.
- **Pages** in `src/pages/` should only assemble components.

## Design rules (see `src/styles/tokens.css`)

- Use CSS variables from `tokens.css`; no hard-coded colors or font sizes in components.
- Restrained academic style:
  - No card shadows, gradients (except the functional hero scrim), heavy rounded corners (max `--radius: 2px`), icon fonts, or decorative animation.
  - Separate sections with whitespace and 1px rules (`--color-rule`).
  - Typography: headings use `--font-serif` (Source Serif 4); UI and body use `--font-sans` (Inter).
  - Accent color `--color-accent` (deep teal) is for links and small markers. `--color-signal` (vermilion) is very sparing: numbers and categories only.
- Motion: only the short hero fade-in and hover transitions. `prefers-reduced-motion` is respected globally.
- Scoped `<style>` in each component; global rules only in `global.css`.
- Accessibility:
  - Every image needs `alt` (decorative images use `alt=""`).
  - Keep the heading order logical.
  - Keep focus styles visible.

## Commands

```bash
npm run dev                 # local dev server
npm run build               # astro check + build (must pass with 0 errors before finishing a task)
npm run check:placeholders  # lists unfinished content (exits 1 if any)
```

On Windows Git Bash, prefix sub-path builds with `MSYS_NO_PATHCONV=1`.

## Typical tasks

- **Add a publication / member / news item / gallery image:** copy the `_template` file in the matching `src/content/` folder.
- **Add a schema field:** update `src/content.config.ts`, then the component that renders it, then the `_template` file, then the README.
- **Add a page:**
  1. Create `src/pages/<name>.astro` using `BaseLayout` + `PageHeader`.
  2. Add it to `src/config/navigation.ts` if it belongs in the menu.
- **Before finishing:** run `npm run build` and confirm 0 errors.
  - Warnings about empty `publications`/`gallery` collections are expected until content is added.
