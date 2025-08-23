// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://tree-service-website-ihvpt1vda-ironwoodtcs-projects.vercel.app',
  integrations: [sitemap()]
});
