import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from 'rehype-external-links';

export default defineConfig({
  site: 'https://mattgilbert.co',
  // Astro 7 defaults to 'jsx', which strips whitespace between inline elements.
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    // Astro 7's default processor (Sätteri) doesn't run rehype plugins.
    processor: unified({
      rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }]],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'one-dark-pro',
      },
      defaultColor: false,
    },
  },
});
