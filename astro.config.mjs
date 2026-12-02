import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://musicbysunny.com',
  build: { format: 'file' },
  trailingSlash: 'never',
});
