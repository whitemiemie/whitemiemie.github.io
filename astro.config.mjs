import { defineConfig } from 'astro/config';
import remarkObsidian from './src/lib/remark-obsidian.mjs';

export default defineConfig({
  site: 'https://whitemiemie.github.io',
  devToolbar: { enabled: false },
  i18n: {
    locales: ['en', 'zh', 'ms'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // 笔记来自 Obsidian：支持 callout 与 [[双链]]
    remarkPlugins: [remarkObsidian],
    syntaxHighlight: {
      type: 'shiki',
      // mermaid 代码块交给浏览器端的 mermaid 画成图，不做语法高亮
      excludeLangs: ['mermaid', 'math'],
    },
  },
  build: {
    // 输出到 docs/ 之外的默认 dist/，由 GitHub Actions 发布
    format: 'directory',
  },
});
