import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://goldentrianglemotorcycle.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
