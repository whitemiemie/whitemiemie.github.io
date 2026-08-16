import { ui, defaultLang, type Lang } from './ui';

type UiEn = typeof ui.en;

/** 翻译取词：ui[lang] 缺的字段自动回退到默认语言（英文），避免漏译时页面报错 */
export function useTranslations(lang: Lang) {
  return function t<K extends keyof UiEn>(key: K): UiEn[K] {
    const table = ui[lang] as Partial<UiEn>;
    return (table[key] ?? ui[defaultLang][key]) as UiEn[K];
  };
}

/**
 * 把一个「不带语言前缀」的路径转换成当前语言下的实际链接。
 * 例：localizedHref('zh', '/#projects') -> '/zh/#projects'
 *     localizedHref('en', '/') -> '/'
 */
export function localizedHref(lang: Lang, path: string) {
  if (lang === defaultLang) return path;
  if (path === '/') return `/${lang}/`;
  return `/${lang}${path}`;
}

export type { Lang };
