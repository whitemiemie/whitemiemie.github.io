/**
 * 统一的 slug 规则：笔记集合的 id 和笔记里 [[双链]] 的跳转地址都用它算，
 * 两边必须一致，否则双链会指向不存在的页面。
 * 例：'10-Nerve Cells and Synapses' -> '10-nerve-cells-and-synapses'
 */
export function slugify(input) {
  return String(input)
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\p{Letter}\p{Number}-]+/gu, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
