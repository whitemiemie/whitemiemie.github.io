import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { noteHash } from './note-hash.mjs';

/** 公开稿（中文，中英混排）：src/content/notes/<课程>/ */
export type Note = CollectionEntry<'notes'>;
/** 翻译稿（英文 / 马来文）：src/content/note-translations/<语言>/<课程>/，文件名和公开稿一一对应 */
export type NoteTranslation = CollectionEntry<'noteTranslations'>;

/** 排序用：取讲次里的第一个数字（"2–3" → 2） */
const lectureOrder = (note: Note) => Number(String(note.data.lecture).match(/\d+/)?.[0] ?? 0);

/** 某门课已整理的笔记，按讲次排序 */
export async function getCourseNotes(course: string): Promise<Note[]> {
  const all = await getCollection('notes', (e) => e.id.startsWith(`${course}/`));
  return all.sort((a, b) => lectureOrder(a) - lectureOrder(b));
}

/**
 * 从公开稿的一级标题拆出标题。
 * '# 06 Memory（记忆）' -> { en: 'Memory', zh: '记忆' }
 */
export function noteTitle(note: Note): { en: string; zh?: string } {
  const h1 = note.body?.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? note.data.title;
  const withoutNumber = h1.replace(/^\d+(?:[–-]\d+)?\s*/, '');
  const m = withoutNumber.match(/^(.*?)\s*[（(]([^）)]+)[）)]\s*$/);
  return m ? { en: m[1].trim(), zh: m[2].trim() } : { en: withoutNumber };
}

/** 显示用的讲次编号：6 → '06'，"2–3" → '02–03' */
export const lectureNo = (note: Note) => String(note.data.lecture).replace(/\d+/g, (n) => n.padStart(2, '0'));

/** 某篇公开稿在某种语言下的翻译稿；中文直接读公开稿，返回 undefined */
export async function getTranslation(note: Note, lang: Lang): Promise<NoteTranslation | undefined> {
  if (lang === 'zh') return undefined;
  const all = await getCollection('noteTranslations', (e) => e.id === `${lang}/${note.id}`);
  return all[0];
}

/** 翻译稿是不是照着现在这版公开稿翻的（公开稿更新后会变成 false） */
export const isTranslationCurrent = (note: Note, tr: NoteTranslation) => tr.data.source === noteHash(note.body);

/**
 * 卡片和翻页上显示的标题：主标题统一用课上的英文章节名（和课件一致），
 * 副标题是当前语言的译名（中文页 = 公开稿标题括号里的中文，马来文页 = 翻译稿的 title，英文页不需要）。
 */
export async function displayTitle(note: Note, lang: Lang): Promise<{ main: string; sub?: string }> {
  const t = noteTitle(note);
  if (lang === 'zh') return { main: t.en, sub: t.zh };
  if (lang === 'en') return { main: t.en };
  const tr = await getTranslation(note, lang);
  const sub = tr?.data.title;
  return { main: t.en, sub: sub && sub !== t.en ? sub : undefined };
}
