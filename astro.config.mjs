import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://logicforward.pages.dev',integrations:[sitemap()]});