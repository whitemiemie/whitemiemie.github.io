/**
 * 站点级事实源（内容.md 16.3）。
 * 姓名、联系方式、链接只在这里改一次，全站与将来的英文版、PDF 都从这里取。
 */

export const site = {
  displayName: 'Komiu',
  nameZh: '陈可苗',
  nameEn: 'Ko Miu Chan',
  email: 'chankm000@gmail.com',
  location: 'Kuala Lumpur, Malaysia',
  locationNote: 'often elsewhere',
  timezone: 'UTC+8',
};

/**
 * 公开渠道。
 * verified=false 的条目不会渲染到页面上。
 * 内容.md 14.2 第 7 条：Instagram 是由 @komiu.chan 推定的，小红书是短链，
 * 两者都需要本人点开核实后才能公开——在那之前不上线，避免链到别人的账号。
 */
export const channels = [
  {
    label: 'Email',
    value: 'chankm000@gmail.com',
    href: 'mailto:chankm000@gmail.com',
    verified: true,
  },
  {
    label: 'GitHub',
    value: 'whitemiemie',
    href: 'https://github.com/whitemiemie',
    verified: true,
  },
  {
    label: 'Instagram',
    value: 'komiu.chan',
    href: 'https://www.instagram.com/komiu.chan/',
    verified: false,
  },
  {
    label: '小红书',
    value: 'Komiu',
    href: 'https://xhslink.cn/m/B2LYLNo4gJ',
    verified: false,
  },
];

export const publicChannels = channels.filter((c) => c.verified);
