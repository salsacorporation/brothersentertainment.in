// @ts-check
import { defineConfig } from 'astro/config';

// Brothers Entertainment — static corporate website.
// Deployed to GitHub Pages with the custom domain https://brothersentertainment.in
export default defineConfig({
  site: 'https://brothersentertainment.in',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});
