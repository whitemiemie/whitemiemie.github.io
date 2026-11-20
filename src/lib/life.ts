/**
 * 生活切片的素材读取。
 *
 * 照片直接从文件夹里读，不需要在代码里登记——往文件夹里放图、重新构建就会出现：
 *
 *   asserts/life slices/
 *   ├── travel/                  旅行手账：一个文件夹 = 一段旅程 = 手账的一页
 *   │   ├── 封面图.JPG           （可选）整个分类的封面，用在首页卡片和分类页页头
 *   │   └── Lombok/
 *   │       ├── Lombok.md        （可选）这一页手账的正文；名字随意，一个文件夹放一个
 *   │       ├── DSC_0161.JPG
 *   │       └── DSC_0230.JPG
 *   ├── photography/             摄影：子文件夹 = 一组（人文 / 风景 / 建筑…），也可以直接放照片
 *   ├── craft/                   手作：一个文件夹 = 一件作品，也可以直接放照片
 *   └── _原图/                   原始大图（不上传、不显示）：scripts/prepare-photos.mjs 会把原图挪到这里，
 *                                原位置换成压缩、转正、去掉 GPS 的网页版
 *
 * 多语言：一个相册里的 xxx.md 是中文；xxx.en.md / xxx.ms.md 是英文、马来文版本。
 * 某种语言没有对应文件时，退回中文。
 *
 * 详细说明见 asserts/life slices/README.md
 */
import { existsSync } from 'node:fs';
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { lifeCategories, type Lang, type LifeCategory } from '../i18n/ui';

/** 素材根目录（相对项目根目录）；content.config.ts 里 life 集合的 base 要和它一致 */
export const LIFE_DIR = 'asserts/life slices';

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  [
    '/asserts/life slices/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
    // 以 _ 开头的文件夹（_原图）不上网站
    '!/asserts/life slices/_*/**',
  ],
  { eager: true }
);

/** 放在分类根目录、叫这些名字的图是「分类封面」，不算进照片墙 */
const COVER_NAME = /^(封面图?|首图|cover)\.[a-z]+$/i;

export interface Photo {
  src: ImageMetadata;
  file: string;
}

export interface Album {
  category: LifeCategory;
  /** 相册文件夹名；直接放在分类根目录下的散图为 '' */
  key: string;
  title?: string;
  place?: string;
  /** 展示用日期，如 2026.01 */
  date?: string;
  photos: Photo[];
  cover?: Photo;
  /** 当前语言的文字（没有就是中文） */
  entry?: CollectionEntry<'life'>;
  /** 各语言的文字：xxx.md = zh，xxx.en.md = en，xxx.ms.md = ms */
  texts: Partial<Record<Lang, CollectionEntry<'life'>>>;
  order?: number;
}

const natural = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

/** '2026-01-chiang-mai' -> { date: '2026.01', title: 'Chiang Mai' }；'Hong Kong' -> { title: 'Hong Kong' } */
function parseFolderName(name: string): { date?: string; title?: string } {
  const m = name.match(/^(\d{4})(?:[-.](\d{1,2}))?(?:[-.](\d{1,2}))?(?:[-_ ]+(.*))?$/);
  const raw = m ? (m[4] ?? '') : name;
  const date = m ? [m[1], m[2], m[3]].filter(Boolean).map((p) => p!.padStart(2, '0')).join('.') : undefined;
  const title = raw
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return { date, title: title || undefined };
}

function formatDate(value: Date | string | undefined): string | undefined {
  if (!value) return undefined;
  if (value instanceof Date) return value.toISOString().slice(0, 10).replaceAll('-', '.');
  return value.replaceAll('-', '.').replaceAll('/', '.');
}

/** '/asserts/life slices/travel/Lombok/a.jpg' -> { category: 'travel', key: 'Lombok', file: 'a.jpg' } */
function locate(path: string) {
  const rel = path.replace(/^\.?\//, '').slice(LIFE_DIR.length + 1);
  const parts = rel.split('/');
  const category = parts[0] as LifeCategory;
  if (!lifeCategories.includes(category) || parts.length < 2) return undefined;
  return { category, key: parts.length > 2 ? parts[1] : '', file: parts[parts.length - 1] };
}

interface LifeData {
  albums: Album[];
  covers: Partial<Record<LifeCategory, Photo>>;
}

let cache: Promise<LifeData> | undefined;

async function loadAll(): Promise<LifeData> {
  const albums = new Map<string, Album>();
  const covers: LifeData['covers'] = {};
  const get = (category: LifeCategory, key: string) => {
    const id = `${category}/${key}`;
    if (!albums.has(id)) albums.set(id, { category, key, photos: [], texts: {} });
    return albums.get(id)!;
  };

  for (const [path, mod] of Object.entries(imageModules)) {
    const loc = locate(path);
    if (!loc) continue;
    const photo = { src: mod.default, file: loc.file };
    if (!loc.key && COVER_NAME.test(loc.file)) covers[loc.category] = photo;
    else get(loc.category, loc.key).photos.push(photo);
  }

  // 文件夹里的 .md 全删光时，Astro 不会清理内容缓存里的旧条目，这里按文件是否还存在再过滤一次
  const entries = (await getCollection('life')).filter((e) => e.filePath && existsSync(e.filePath));
  for (const entry of entries) {
    const loc = locate(entry.filePath!);
    if (!loc) continue;
    const lang = (loc.file.match(/\.(en|ms)\.md$/i)?.[1]?.toLowerCase() ?? 'zh') as Lang;
    get(loc.category, loc.key).texts[lang] = entry;
  }

  for (const album of albums.values()) {
    album.photos.sort((a, b) => natural.compare(a.file, b.file));
    const folder = album.key ? parseFolderName(album.key) : {};
    // 排序、日期、封面这些和语言无关的，以中文那份为准
    const base = (album.texts.zh ?? album.texts.en ?? album.texts.ms)?.data;
    album.title = base?.title ?? folder.title;
    album.place = base?.place;
    album.date = formatDate(base?.date) ?? folder.date;
    album.order = base?.order;
    album.cover = (base?.cover && album.photos.find((p) => p.file === base.cover)) || album.photos[0];
    // 封面放在第一张：手账里它是最大、贴胶带的那张
    if (album.cover) album.photos = [album.cover, ...album.photos.filter((p) => p !== album.cover)];
    album.entry = album.texts.zh;
  }

  return {
    albums: [...albums.values()].filter(
      (a) => a.photos.length > 0 || Object.values(a.texts).some((e) => e?.body?.trim())
    ),
    covers,
  };
}

/** 把相册的标题、地点、正文换成某种语言的版本（没有就保留中文） */
function localize(album: Album, lang: Lang): Album {
  const entry = album.texts[lang] ?? album.texts.zh;
  return {
    ...album,
    entry,
    title: entry?.data.title ?? album.title,
    place: entry?.data.place ?? album.place,
  };
}

/**
 * 某个分类下的所有相册。
 * 排序：写了 order 的按 order；有日期的新的在前；没日期的按名字；散图放最后。
 */
export async function getAlbums(category: LifeCategory, lang: Lang = 'zh'): Promise<Album[]> {
  cache ??= loadAll();
  const all = (await cache).albums.filter((a) => a.category === category).map((a) => localize(a, lang));
  return all.sort((a, b) => {
    if (!a.key !== !b.key) return a.key ? -1 : 1;
    if (a.order !== undefined || b.order !== undefined) return (a.order ?? 1e9) - (b.order ?? 1e9);
    if (a.date && b.date) return natural.compare(b.date, a.date);
    if (a.date !== b.date) return a.date ? -1 : 1;
    return natural.compare(a.key, b.key);
  });
}

/** 分类封面（封面图.JPG / 首图.JPG / cover.jpg），没有就返回 undefined */
export async function getCategoryCover(category: LifeCategory): Promise<Photo | undefined> {
  cache ??= loadAll();
  return (await cache).covers[category];
}

export async function getLifeSummary(category: LifeCategory) {
  const albums = await getAlbums(category);
  const cover = await getCategoryCover(category);
  const photos = albums.flatMap((a) => a.photos);
  const albumCovers = albums.map((a) => a.cover).filter((p): p is Photo => Boolean(p));
  // 首页预览：分类封面打头，再取每个相册的封面，不够再从其余照片里补
  const preview = [cover, ...albumCovers, ...photos.filter((p) => !albumCovers.includes(p))]
    .filter((p): p is Photo => Boolean(p))
    .slice(0, 3);
  return { albums: albums.length, photos: photos.length, preview };
}
