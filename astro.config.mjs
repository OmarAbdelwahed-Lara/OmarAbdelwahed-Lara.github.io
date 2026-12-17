// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// ---------------------------------------------------------------------------
// SITE ADDRESS
// When you publish, put your real address here, e.g.
//   'https://omarabdelwahed.github.io'
// The GitHub deploy workflow fills this in automatically, so you only need to
// change it if you host somewhere else or buy your own domain.
// ---------------------------------------------------------------------------
const SITE = process.env.SITE_URL || 'https://example.github.io';

// If the site lives in a sub-folder (e.g. https://user.github.io/portfolio),
// BASE_PATH must be '/portfolio'. For https://user.github.io it stays '/'.
const BASE = process.env.BASE_PATH || '/';

// Removes <!-- notes --> from project Markdown so private editing notes
// never appear in the published pages.
function rehypeStripComments() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.filter(
      (c) => !(c.type === 'comment' || (c.type === 'raw' && /^\s*<!--[\s\S]*-->\s*$/.test(c.value)))
    );
    node.children.forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeStripComments],
  },
});
