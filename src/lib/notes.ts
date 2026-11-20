import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

/** 某门课已整理的笔记，按讲次排序 */
export async function getCourseNotes(course: string): Promise<Note[]> {
  const all = await getCollection('notes', (e) => e.id.startsWith(`${course}/`));
  return all.sort((a, b) => a.data.lecture - b.data.lecture);
}

export async function getAllNotes(): Promise<Note[]> {
  const all = await getCollection('notes');
  return all.sort((a, b) => a.id.localeCompare(b.id) || a.data.lecture - b.data.lecture);
}

/**
 * 从笔记正文的一级标题拆出展示用的标题。
 * '# 06 Memory（记忆）' -> { en: 'Memory', zh: '记忆' }
 */
export function noteTitle(note: Note): { en: string; zh?: string } {
  const h1 = note.body?.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? note.data.title;
  const withoutNumber = h1.replace(/^\d+\s*/, '');
  const m = withoutNumber.match(/^(.*?)\s*[（(]([^）)]+)[）)]\s*$/);
  return m ? { en: m[1].trim(), zh: m[2].trim() } : { en: withoutNumber };
}

export const lectureNo = (note: Note) => String(note.data.lecture).padStart(2, '0');
