import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.getaroofingpro.com',
  output: 'static',
  build: {
    trailingSlash: 'always',
  },
  trailingSlash: 'always',
});
