// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sheafpack.org',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Plain code blocks, styled by site.css in light and dark.
  markdown: { syntaxHighlight: false },
});
