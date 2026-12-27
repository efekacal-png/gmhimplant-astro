import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gmhimplant.com',
  compressHTML: true,
  build: {
    assets: '_astro',
    inlineStylesheets: 'always',
  },
});
