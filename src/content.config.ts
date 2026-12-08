import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { slugify } from './lib/slug.mjs';

/**
 * 项目集合。
 * frontmatter = 首页卡片用的结构化字段；正文 = 详情页的完整案例。
 * 两处共用同一份文件，避免首页与详情页口径漂移（内容.md 16.3）。
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    /** 首页排序，小的在前 */
    order: z.number(),
    /** 项目正式名 */
    name: z.string(),
    /** 展示标题：短而有画面 */
    headline: z.string(),
    /** 一句话概述 */
    summary: z.string(),
    /** 我的角色（首页要突出） */
    role: z.string(),
    period: z.string(),
    /**
     * 严格区分阶段，不把计划写成成果（内容.md 13）；文案在 src/i18n/ui.ts 按语言翻译。
     * concept = 构思中（比 poc 更早，还没有任何原型）
     * prep = 筹备中（已经决定要做，细节暂不公开）
     */
    status: z.enum(['concept', 'prep', 'wip', 'poc', 'live']),
    /** 一条最想让人带走的收获（首页要突出） */
    learned: z.string(),
    /** 封面图，没有就不渲染图位，不放占位图 */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** 对外可公开的链接，未确认前留空 */
    link: z.string().url().optional(),
  }),
});

/**
 * 课程笔记（公开稿）。
 * 原稿在私人仓库 knowledge-notes，用 `npm run notes`（scripts/sync-notes.mjs）筛成公开稿放进来。
 * 这里的文件每次同步都会被覆盖：要改内容请改原稿，不要直接改这里。
 * 目录名 = 课程（如 psy111），文件名经 slugify 后成为网址，如 /notes/psy111/06-memory/
 */
const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
    generateId: ({ entry }) =>
      entry
        .replace(/\.md$/, '')
        .split('/')
        .map((part) => slugify(part))
        .join('/'),
  }),
  schema: z
    .object({
      course: z.string(),
      /** 讲次：6，或者两讲合成一篇时写成 "2–3" */
      lecture: z.union([z.number(), z.string()]),
      title: z.string(),
      /** 一句话收获（可选；首页目前不显示） */
      takeaway: z.string().optional(),
      created: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
    })
    .passthrough(),
});

/**
 * 笔记的英文 / 马来文翻译稿。
 * src/content/note-translations/<语言>/<课程>/<和公开稿同名>.md，id 形如 "en/psy111/06-memory"。
 * 中文页直接读公开稿（中英混排）；英文、马来文页读这里，整篇都是对应的语言。
 * 翻译稿照着公开稿翻，不经过原稿，所以不会带进任何私人内容。
 * `source` = 翻译时那版公开稿正文的指纹（src/lib/note-hash.mjs），公开稿更新后
 * `npm run notes` 会列出哪些翻译需要重翻。
 */
const noteTranslations = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/note-translations',
    generateId: ({ entry }) =>
      entry
        .replace(/\.md$/, '')
        .split('/')
        .map((part) => slugify(part))
        .join('/'),
  }),
  schema: z.object({
    course: z.string(),
    lecture: z.union([z.number(), z.string()]),
    /** 这一讲在该语言里的标题，如 "Ingatan" */
    title: z.string(),
    source: z.string(),
    created: z.coerce.date().optional(),
  }),
});

/**
 * 生活切片的文字部分（照片本身由 src/lib/life.ts 直接从文件夹读取）。
 * asserts/life slices/<分类>/<相册文件夹>/<任意名字>.md —— 每个相册一份，可选（中文）；
 * 同名的 .en.md / .ms.md 是英文、马来文版本；
 * 可以只写正文，也可以在开头加 frontmatter 写标题、地点、日期。
 */
const life = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/README.md', '!_*/**'], base: './asserts/life slices' }),
  schema: z.object({
    title: z.string().optional(),
    place: z.string().optional(),
    /** 2026-01 或 2026-01-15 都可以 */
    date: z.union([z.date(), z.string()]).optional(),
    /** 封面照片的文件名，不写就用第一张 */
    cover: z.string().optional(),
    /** 手动排序用，小的在前；不写就按日期 / 文件夹名 */
    order: z.number().optional(),
  }),
});

export const collections = { projects, notes, noteTranslations, life };
