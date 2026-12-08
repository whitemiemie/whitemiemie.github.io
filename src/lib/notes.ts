import { getCollection, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'notes'>;

/** 排序用：取讲次里的第一个数字（"2–3" → 2） */
const lectureOrder = (note: Note) => Number(String(note.data.lecture).match(/\d+/)?.[0] ?? 0);

/** 某门课已整理的笔记，按讲次排序 */
export async function getCourseNotes(course: string): Promise<Note[]> {
  const all = await getCollection('notes', (e) => e.id.startsWith(`${course}/`));
  return all.sort((a, b) => lectureOrder(a) - lectureOrder(b));
}

export async function getAllNotes(): Promise<Note[]> {
  const all = await getCollection('notes');
  return all.sort((a, b) => a.id.localeCompare(b.id) || lectureOrder(a) - lectureOrder(b));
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

/** 显示用的讲次编号：6 → '06'，"2–3" → '02–03' */
export const lectureNo = (note: Note) => String(note.data.lecture).replace(/\d+/g, (n) => n.padStart(2, '0'));

/* ---------------------------------------------------------------------------
 * 首页「考考你」：直接从笔记里的「练习题」读选择题，笔记更新题目就跟着更新。
 * 认的格式（和笔记里一致）：
 *   **Q1.** 题干
 *   A. …　B. …　C. …　D. …          ← 选项之间是全角空格
 *
 *   > [!success]- 答案
 *   > **B**。解析……
 * 简答题（没有 A–D 选项）会被跳过。
 * ------------------------------------------------------------------------- */

export interface QuizQuestion {
  /** 讲次，如 '06' */
  no: string;
  lecture: string;
  /** 已转成安全的 HTML（只保留 **加粗**） */
  stem: string;
  options: { key: string; html: string }[];
  answer: string;
  explain: string;
  noteId: string;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s: string) => escapeHtml(s.trim()).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const QUESTION_RE = /^\*\*Q\d+\.\*\*\s*(.+)\n(.+)\n\n> \[!success\][^\n]*\n((?:>.*(?:\n|$))+)/gm;

export async function getQuizQuestions(course: string): Promise<QuizQuestion[]> {
  const notes = await getCourseNotes(course);
  const out: QuizQuestion[] = [];
  for (const note of notes) {
    const body = note.body ?? '';
    for (const m of body.matchAll(QUESTION_RE)) {
      const [, stem, optionLine, answerBlock] = m;
      const parts = optionLine.split('　').map((p) => p.trim()).filter(Boolean);
      const options = parts.map((p) => p.match(/^([A-D])\.\s*(.+)$/));
      if (options.length < 2 || options.some((o) => !o)) continue;

      const answerText = answerBlock
        .split('\n')
        .map((l) => l.replace(/^>\s?/, ''))
        .join(' ')
        .trim();
      const a = answerText.match(/^\*\*([A-D])\*\*[。.]?\s*(.*)$/s);
      if (!a) continue;

      // 笔记里大部分题的答案都是 B，访客很快会发现规律。
      // 首页上把正确选项轮流挪到 A/B/C/D（其余选项保持原来的相对顺序），
      // 解析里提到的选项字母同步换掉。笔记页本身不受影响。
      const keys = options.map((o) => o![1]);
      const texts = options.map((o) => o![2]);
      const from = keys.indexOf(a[1]);
      if (from === -1) continue;
      const target = out.length % keys.length;
      const order = texts.map((_, i) => i).filter((i) => i !== from);
      order.splice(target, 0, from);
      const newKeyOf = new Map(order.map((oldIndex, newIndex) => [keys[oldIndex], keys[newIndex]]));
      const explain = a[2].replace(/(?<![A-Za-z])[A-D](?![A-Za-z])/g, (k) => newKeyOf.get(k) ?? k);

      out.push({
        no: lectureNo(note),
        lecture: noteTitle(note).en,
        stem: inline(stem),
        options: order.map((oldIndex, newIndex) => ({ key: keys[newIndex], html: inline(texts[oldIndex]) })),
        answer: keys[target],
        explain: inline(explain),
        noteId: note.id,
      });
    }
  }
  return out;
}
