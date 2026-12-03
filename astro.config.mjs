// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment target.
 * - SITE_URL:  full origin, e.g. https://<user>.github.io  (or a custom domain)
 * - BASE_PATH: sub-path for GitHub Pages project sites, e.g. /lee-neurolab-website
 *              Use "/" for a user site (<user>.github.io) or a custom domain.
 * The GitHub Actions workflow sets both automatically (see .github/workflows/deploy.yml).
 */
const site = process.env.SITE_URL ?? 'https://example.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
