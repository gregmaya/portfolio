// @ts-check
import { defineConfig } from 'astro/config';

// Deployed as its own GitHub Pages site at gregmaya.github.io/portfolio,
// separate from the CV at gregmaya.github.io/cv.
export default defineConfig({
  site: 'https://gregmaya.github.io',
  base: '/portfolio',
  build: { format: 'file', assets: 'assets' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
