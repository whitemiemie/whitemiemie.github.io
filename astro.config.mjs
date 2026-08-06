import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://whitemiemie.github.io',
  devToolbar: { enabled: false },
  build: {
    // 输出到 docs/ 之外的默认 dist/，由 GitHub Actions 发布
    format: 'directory',
  },
});
