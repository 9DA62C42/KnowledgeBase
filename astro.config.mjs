import { defineConfig } from 'astro/config';

// SITE_URL is the origin (plus any non-repo prefix) where the site is hosted.
// BASE_PATH is the subpath the site is served from, e.g. /KnowledgeBase.
// The defaults target a GitHub Pages project site for this repository.
const site = process.env.SITE_URL || 'https://9da62c42.github.io';
const rawBase = process.env.BASE_PATH || '/KnowledgeBase';
const trimmedBase = rawBase.replace(/^\/+|\/+$/g, '');
const base = trimmedBase ? `/${trimmedBase}` : '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
