import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL : adresse publique du site (ex. https://uataa.com). BASE_PATH : sous-dossier éventuel (ex. /uataa).
const site = process.env.SITE_URL;
const base = process.env.BASE_PATH || '/';
const indexable = process.env.PUBLIC_INDEXABLE === 'true';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // La page du parcours reste hors de Google (réservée à ceux qui ont fait le questionnaire).
  integrations: site && indexable ? [sitemap({ filter: (page) => !page.includes('/manas-prakriti/parcours/') })] : [],
});
