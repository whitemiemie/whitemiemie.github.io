/**
 * 全站翻译词典。
 * 首屏问候语「Hello, I am Komiu Chan」按用户要求三语保持一致，
 * 因此不放在这里翻译，直接写死在 Hero.astro。
 */

export const defaultLang = 'en' as const;

export const languages = {
  en: 'English',
  zh: '中文',
  ms: 'Bahasa Melayu',
} as const;

export type Lang = keyof typeof languages;

/** 顶栏里的语言切换只放简称，全称放在提示文字里 */
export const languagesShort: Record<Lang, string> = {
  en: 'EN',
  zh: '中',
  ms: 'BM',
};

export const htmlLang: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-Hans',
  ms: 'ms',
};

/** 生活切片的三个分类，顺序 = 首页卡片顺序 = 网址 /life/<slug>/ */
export const lifeCategories = ['travel', 'photography', 'craft'] as const;
export type LifeCategory = (typeof lifeCategories)[number];

export const ui = {
  en: {
    'meta.title': 'Komiu — Psychology, AI & Life in Progress',
    'meta.description':
      "Komiu's personal site — psychology study notes, the projects I'm dreaming up and helping build, plus a travel journal, photography, and craft.",
    'meta.ogTitle': "Hi, I'm Komiu",
    'meta.ogDescription': 'Finding new connections between psychology, AI, and real life.',
    skipToContent: 'Skip to main content',

    'nav.ariaLabel': 'Main navigation',
    'nav.homeAria': 'Back to home',
    'nav.projects': 'Projects',
    'nav.notes': 'Notes',
    'nav.life': 'Life Slices',
    'nav.about': 'About',
    'nav.contact': 'Say Hi',
    'nav.langSwitcherAria': 'Language',

    'hero.lead':
      "I'm a psychology student at HELP University who likes to learn by doing — across psychology, AI, and entrepreneurship. This is where I keep the projects I've built, the skills I'm sharpening, and the moments from study and life worth holding onto.",
    'hero.cue': 'See my projects',
    'hero.photoAlt': 'Komiu on a grassy slope at dusk, with a resting deer behind her',

    'status.concept': 'Early concept',
    'status.wip': 'In progress',
    'status.poc': 'Proof of concept',
    'status.live': 'Live',

    'projects.title': 'Projects',
    'projects.roleLabel': 'My role',
    'projects.more': 'View full case study',

    'notes.title': 'Notes',
    'notes.lead':
      "Courses I'm taking, and the notes I write while revising. They're mostly for me, but I'm sharing them in case they help someone learning the same thing.",
    'notes.pending': "Nothing written yet — I'll jot things down here when something clicks.",
    'notes.lecturesLabel': 'Written up so far',
    'notes.lectureCount': (n: number) => `${n} ${n === 1 ? 'lecture' : 'lectures'}`,
    'notes.disclaimer':
      'These are my own revision notes, not official course material, so there may be mistakes. If you spot one, do tell me.',
    'notes.courses': [
      {
        id: 'psy111',
        code: 'PSY111',
        tab: 'Intro to Psychology',
        title: 'Introduction to Psychology',
        titleZh: undefined as string | undefined,
        scope:
          "A course I'm taking at HELP University: memory, learning, emotion, the nervous system… When I revise, I close my notes and explain each lecture out loud first, then check the slides for gaps. Each lecture goes up here once it's written.",
        source: 'HELP University',
        status: 'In progress',
      },
      {
        id: 'google-ux',
        code: 'Coursera',
        tab: 'UX Design',
        title: 'Google UX Design Professional Certificate',
        titleZh: undefined as string | undefined,
        scope:
          "Just started on Coursera. The first course is about what makes a good user experience and how to design around people — I'll jot down the interesting bits here.",
        source: 'Coursera · Google',
        status: 'Just started',
      },
    ],

    'reader.close': 'Close notes',
    'reader.newTab': 'Open in new tab',
    'reader.loading': 'Opening the notes…',

    'note.back': 'Back to notes',
    'note.lecture': (n: number) => `Lecture ${n}`,
    'note.created': 'Written up',
    'note.langNotice':
      'These notes are written in Chinese, with English terms kept as they appear in the lectures.',
    'note.prev': 'Previous lecture',
    'note.next': 'Next lecture',

    'life.title': 'Life Slices',
    'life.lead':
      "Outside of projects, I get to know the world through travel, photography, and craft. This corner is slowly growing into a travel journal, a photo wall, and a shelf of things I've made. Open any card and have a look.",
    'life.ariaLabel': 'The three themes of Life Slices',
    'life.slices': [
      {
        title: 'Travel',
        english: 'Wander',
        mark: '走',
        line: "Going somewhere new isn't only about arriving — it's also about stepping away from familiar answers for a while.",
        details: ['Travel journal', 'People & small moments on the road', 'A sense of place'],
        cta: 'Open the travel journal',
        pageTitle: 'Travel Journal',
        pageIntro:
          'One page for every trip: where I went, what I saw, what I was thinking at the time. Not many photos, just the ones worth remembering.',
        empty:
          "The first page is still being written. Once the photos and words from a trip are sorted, they'll be pasted in here page by page.",
      },
      {
        title: 'Photography',
        english: 'Notice',
        mark: '看',
        line: 'I like catching the moments that pass quickly but are worth remembering.',
        details: ['Light & shadow', 'Accidental composition', 'Everyday detail'],
        cta: 'See the photos',
        pageTitle: 'Photography',
        pageIntro:
          'Light, shadows, street corners, accidental compositions: moments that pass quickly but are worth remembering.',
        empty: "Still picking photos. The first set will be up soon.",
      },
      {
        title: 'Craft',
        english: 'Make',
        mark: '做',
        line: "Making something slowly by hand turns an idea from something in my head into something I can touch.",
        details: ['Material texture', 'The making process', 'Finishing & giving'],
        cta: 'See the pieces',
        pageTitle: 'Craft',
        pageIntro:
          "Making something slowly by hand turns an idea in my head into something I can touch. Here are the pieces I've made, and sometimes how they came together.",
        empty: 'Still photographing the pieces. They\'ll be up soon.',
      },
    ],
    'life.photoCount': (n: number) => `${n} ${n === 1 ? 'photo' : 'photos'}`,

    'lifePage.back': 'Back to Life Slices',
    'lifePage.more': 'Keep wandering',
    'lifePage.page': (n: number) => `Page ${n}`,
    'lifePage.loose': 'Loose pages',

    'lightbox.close': 'Close',
    'lightbox.prev': 'Previous photo',
    'lightbox.next': 'Next photo',

    'player.title': "Today's B-side",
    'player.line': 'A little sound for you while you browse — play it only if you want to.',
    'player.open': 'Open the record player',
    'player.close': 'Close the record player',
    'player.play': 'Play',
    'player.pause': 'Pause',
    'player.prev': 'Previous track',
    'player.next': 'Next track',
    'player.list': 'Pick a song',
    'player.seek': 'Playback position',
    'player.idle': 'Nothing playing yet',
    'player.trackN': (n: number) => `Track ${n}`,
    'player.secret': 'Title kept secret',
    'nav.menu': 'Menu',
    'notes.tabsAria': 'Courses',
    'quiz.title': 'Questions I quiz myself with',
    'quiz.invite': 'Want to try one?',
    'quiz.from': (no: string, title: string) => `From lecture ${no} · ${title}`,
    'quiz.correct': 'Correct!',
    'quiz.wrong': (answer: string) => `Not quite — the answer is ${answer}.`,
    'quiz.next': 'Another one',
    'quiz.read': 'Read this lecture',
    'quiz.langNote': 'The questions come from my notes, so they are in Chinese for now.',
    'quiz.progress': (i: number, n: number) => `${i} / ${n}`,
    'postcard.label': 'Write me something',
    'postcard.placeholder': 'Hi Komiu, …',
    'postcard.topicsLabel': 'Not sure what to write? Pick a start:',
    'postcard.topics': [
      { label: 'Recommend a song', starter: "Hi Komiu, here's a song for you: " },
      { label: 'Share a place', starter: "Hi Komiu, here's a place I love: " },
      { label: 'Talk psychology', starter: "Hi Komiu, I've been curious about something in psychology: " },
      { label: 'Make something together', starter: 'Hi Komiu, I have an idea we could work on together: ' },
      { label: 'Just say hi', starter: 'Hi Komiu, just stopping by to say hi!' },
    ],
    'postcard.send': 'Send',
    'postcard.sent': 'Your email app is open with everything filled in — just hit send.',
    'postcard.subject': 'A postcard from your website',
    'postcard.or': 'Or copy my email',

    'about.title': 'About Me',
    'about.paragraphs': [
      "I'm Komiu, a psychology student at HELP University. I've always wondered why people think and choose the way they do, and I like turning the odd ideas in my head into web pages — things you can actually click on.",
      'These days I\'m at lobomiao, working on small, real projects with friends; I handle the early brainstorming. The rest of the time I travel, take photos and make things by hand. My mom says I "want to learn everything" — she\'s probably right.',
    ],
    'about.sideTitle': 'Lately',
    'about.now': [
      { label: 'Learning', text: 'Intro to Psychology · Google UX Design' },
      { label: 'Making', text: 'autojot · a game that teaches through play' },
      { label: 'Dreaming', text: 'opening a little online shop someday' },
      { label: 'Collecting', text: 'travel journals, photos and handmade things' },
    ],

    'contact.title': 'Come say hi',
    'contact.body':
      "No need to be formal. Recommend a song, tell me about a place you've been, talk psychology, or just say hello. I'll write back.",
    'contact.copyDone': 'Copied',
    'contact.copyStatus': (email: string) => `Email ${email} copied to clipboard`,
    'contact.copyFail': "Couldn't copy — please select the email address manually",
    'contact.resident': 'Based in',

    'project.back': 'Back to projects',
    'project.roleLabel': 'My role',
    'project.linkLabel': 'Project link',
    'project.mailCta': 'Want to talk about this project? Send an email',
  },

  zh: {
    'meta.title': 'Komiu — 心理学、AI 与生活探索',
    'meta.description':
      'Komiu 的个人网站：心理学学习笔记、正在构思和参与的项目，以及旅行手账、摄影与手作。',
    'meta.ogTitle': '你好，我是 Komiu',
    'meta.ogDescription': '在心理学、AI 与真实生活之间，寻找新的连接。',
    skipToContent: '跳到主要内容',

    'nav.ariaLabel': '主导航',
    'nav.homeAria': '回到首页',
    'nav.projects': '项目',
    'nav.notes': '笔记',
    'nav.life': '生活切片',
    'nav.about': '关于我',
    'nav.contact': '打个招呼',
    'nav.langSwitcherAria': '语言',

    'hero.lead':
      '我是 HELP University 的心理学学生，喜欢在心理学、AI 与创业实践之间边学边做。这里记录我做过的项目、正在打磨的技能，以及学习与生活中那些让我想留下来的片段。',
    'hero.cue': '看我的项目',
    'hero.photoAlt': 'Komiu 在黄昏的草坡上，身后有一只卧着的小鹿',

    'status.concept': '构思中',
    'status.wip': '进行中',
    'status.poc': '概念验证中',
    'status.live': '已上线',

    'projects.title': '项目',
    'projects.roleLabel': '我的角色',
    'projects.more': '查看完整案例',

    'notes.title': '笔记',
    'notes.lead':
      '我正在上的课，和复习时写下的笔记。主要是写给自己的，顺便分享出来——如果你也在学，希望能帮上一点忙。',
    'notes.pending': '还没开始写，学到有意思的地方就记在这里。',
    'notes.lecturesLabel': '已整理',
    'notes.lectureCount': (n: number) => `${n} 讲`,
    'notes.disclaimer':
      '这些是我自己复习时的整理和理解，不是课程的官方材料，难免有错。发现了的话，告诉我呀。',
    'notes.courses': [
      {
        id: 'psy111',
        code: 'PSY111',
        tab: '心理学导论',
        title: 'Introduction to Psychology',
        titleZh: '心理学导论',
        scope:
          '这学期在 HELP University 上的课：记忆、学习、情绪、神经系统……复习时我习惯先合上笔记自己讲一遍，再对照课件补漏，整理好一讲就放上来一讲。',
        source: 'HELP University',
        status: '整理中',
      },
      {
        id: 'google-ux',
        code: 'Coursera',
        tab: 'UX 设计',
        title: 'Google UX Design Professional Certificate',
        titleZh: 'Google 用户体验设计专业证书',
        scope:
          '在 Coursera 上刚开始学。第一门课在讲什么是好的用户体验、怎样以人为中心去设计——学到有意思的地方，会记在这里。',
        source: 'Coursera · Google',
        status: '刚开始',
      },
    ],

    'reader.close': '关闭笔记',
    'reader.newTab': '新标签页打开',
    'reader.loading': '正在翻开笔记…',

    'note.back': '返回笔记',
    'note.lecture': (n: number) => `第 ${n} 讲`,
    'note.created': '整理于',
    'note.langNotice': '',
    'note.prev': '上一讲',
    'note.next': '下一讲',

    'life.title': '生活切片',
    'life.lead':
      '项目之外，我用旅行、摄影和手作认识世界。这里会慢慢长成我的旅行手账、照片墙和作品架——点开任意一张卡片，进去看看。',
    'life.ariaLabel': '生活切片的三个主题',
    'life.slices': [
      {
        title: '旅行',
        english: 'Wander',
        mark: '走',
        line: '去新的地方，不只是为了抵达，也为了暂时离开熟悉的答案。',
        details: ['旅行手账', '路上的人与小事', '地方感'],
        cta: '翻开旅行手账',
        pageTitle: '旅行手账',
        pageIntro: '每一段旅程留一页：去了哪里、看见了什么、当时在想什么。照片不求多，求记得住。',
        empty: '第一页手账还在写。旅行的照片和文字整理好后，会一页一页贴在这里。',
      },
      {
        title: '摄影',
        english: 'Notice',
        mark: '看',
        line: '我喜欢捕捉那些很快会过去、但值得被记住的瞬间。',
        details: ['光与影', '偶然构图', '生活细节'],
        cta: '看照片',
        pageTitle: '摄影',
        pageIntro: '光、影子、街角、偶然的构图——那些很快会过去、但值得被记住的瞬间。',
        empty: '照片还在挑，很快会放上第一组。',
      },
      {
        title: '手作',
        english: 'Make',
        mark: '做',
        line: '用手慢慢完成一件东西，让想法从脑海里变得可触摸。',
        details: ['材料质感', '制作过程', '完成与赠送'],
        cta: '看作品',
        pageTitle: '手作',
        pageIntro: '用手慢慢完成一件东西，让想法从脑海里变得可触摸。这里放我做过的作品，有时也放做的过程。',
        empty: '作品还在拍照，很快放上来。',
      },
    ],
    'life.photoCount': (n: number) => `${n} 张照片`,

    'lifePage.back': '返回生活切片',
    'lifePage.more': '也去看看',
    'lifePage.page': (n: number) => `第 ${n} 页`,
    'lifePage.loose': '零散的几页',

    'lightbox.close': '关闭',
    'lightbox.prev': '上一张',
    'lightbox.next': '下一张',

    'player.title': '今天的 B 面',
    'player.line': '给正在浏览的你，一点可以自己决定要不要播放的声音。',
    'player.open': '打开唱片机',
    'player.close': '收起唱片机',
    'player.play': '播放',
    'player.pause': '暂停',
    'player.prev': '上一首',
    'player.next': '下一首',
    'player.list': '选一首歌',
    'player.seek': '播放进度',
    'player.idle': '还没开始播放',
    'player.trackN': (n: number) => `第 ${n} 首`,
    'player.secret': '歌名保密',
    'nav.menu': '菜单',
    'notes.tabsAria': '课程',
    'quiz.title': '复习时给自己出的题',
    'quiz.invite': '你也试试？',
    'quiz.from': (no: string, title: string) => `出自第 ${no} 讲 · ${title}`,
    'quiz.correct': '答对了！',
    'quiz.wrong': (answer: string) => `差一点，正确答案是 ${answer}。`,
    'quiz.next': '换一题',
    'quiz.read': '读这一讲',
    'quiz.langNote': '',
    'quiz.progress': (i: number, n: number) => `第 ${i} / ${n} 题`,
    'postcard.label': '写点什么给我',
    'postcard.placeholder': 'Hi Komiu，……',
    'postcard.topicsLabel': '不知道写什么？挑一个开头：',
    'postcard.topics': [
      { label: '推荐一首歌', starter: 'Hi Komiu，推荐一首歌给你：' },
      { label: '分享一个地方', starter: 'Hi Komiu，跟你分享一个我很喜欢的地方：' },
      { label: '聊聊心理学', starter: 'Hi Komiu，我最近对一个心理学问题很好奇：' },
      { label: '一起做点什么', starter: 'Hi Komiu，我有个想法，想找你一起做：' },
      { label: '只是打个招呼', starter: 'Hi Komiu，路过你的网站，来打个招呼！' },
    ],
    'postcard.send': '寄出',
    'postcard.sent': '邮箱已经打开了，内容都填好啦，按发送就好。',
    'postcard.subject': '一张从你网站寄来的明信片',
    'postcard.or': '或者复制邮箱',

    'about.title': '关于我',
    'about.paragraphs': [
      '我是 Komiu，在 HELP University 读心理学。我一直好奇人为什么会这样想、这样选，也喜欢把脑子里冒出来的奇思妙想做成网页，变成能点开的东西。',
      '现在在 lobomiao 和伙伴们做一些能落地的小项目，我负责最前面的 brainstorm。其他时间，我在旅行、拍照、做手工——妈妈说我「什么都想学」，大概是真的。',
    ],
    'about.sideTitle': '最近',
    'about.now': [
      { label: '在学', text: '心理学导论 · Google UX Design' },
      { label: '在做', text: 'autojot · 一个用游戏讲知识的构想' },
      { label: '在想', text: '以后开一家自己的小网店' },
      { label: '在攒', text: '旅行手账、照片和手作' },
    ],

    'contact.title': '来打个招呼吧',
    'contact.body':
      '不用很正式。推荐一首歌、分享你去过的地方、聊聊心理学，或者只是说声你好，都可以。我会回信的。',
    'contact.copyDone': '已复制',
    'contact.copyStatus': (email: string) => `邮箱 ${email} 已复制到剪贴板`,
    'contact.copyFail': '复制失败，请手动选择邮箱地址',
    'contact.resident': '常驻',

    'project.back': '返回项目列表',
    'project.roleLabel': '我的角色',
    'project.linkLabel': '项目链接',
    'project.mailCta': '想聊聊这个项目？写封邮件',
  },

  ms: {
    'meta.title': 'Komiu — Psikologi, AI & Kehidupan yang Berkembang',
    'meta.description':
      'Laman peribadi Komiu — nota pembelajaran psikologi, projek yang sedang dirangka dan dibangunkan, serta jurnal perjalanan, fotografi dan kraf tangan.',
    'meta.ogTitle': 'Hai, saya Komiu',
    'meta.ogDescription': 'Mencari kaitan baharu antara psikologi, AI, dan kehidupan sebenar.',
    skipToContent: 'Langkau ke kandungan utama',

    'nav.ariaLabel': 'Navigasi utama',
    'nav.homeAria': 'Kembali ke laman utama',
    'nav.projects': 'Projek',
    'nav.notes': 'Nota',
    'nav.life': 'Serpihan Hidup',
    'nav.about': 'Tentang Saya',
    'nav.contact': 'Sapa Saya',
    'nav.langSwitcherAria': 'Bahasa',

    'hero.lead':
      'Saya seorang pelajar psikologi di HELP University yang suka belajar sambil buat — merentasi psikologi, AI, dan keusahawanan. Di sinilah saya simpan projek yang saya bina, kemahiran yang sedang saya asah, serta detik-detik dari pembelajaran dan kehidupan yang bernilai untuk disimpan.',
    'hero.cue': 'Lihat projek saya',
    'hero.photoAlt': 'Komiu di lereng berumput waktu senja, dengan seekor rusa yang berbaring di belakangnya',

    'status.concept': 'Peringkat idea',
    'status.wip': 'Sedang berjalan',
    'status.poc': 'Bukti konsep',
    'status.live': 'Sudah dilancarkan',

    'projects.title': 'Projek',
    'projects.roleLabel': 'Peranan saya',
    'projects.more': 'Lihat kajian kes penuh',

    'notes.title': 'Nota',
    'notes.lead':
      'Kursus yang sedang saya ambil, dan nota yang saya tulis semasa mengulang kaji. Kebanyakannya untuk diri sendiri, tapi saya kongsikan kalau-kalau ia membantu sesiapa yang sedang belajar perkara yang sama.',
    'notes.pending': 'Belum ditulis lagi — saya akan catat di sini bila ada yang menarik.',
    'notes.lecturesLabel': 'Sudah disusun',
    'notes.lectureCount': (n: number) => `${n} kuliah`,
    'notes.disclaimer':
      'Ini nota ulang kaji saya sendiri, bukan bahan rasmi kursus, jadi mungkin ada silap. Kalau terjumpa, beritahu saya ya.',
    'notes.courses': [
      {
        id: 'psy111',
        code: 'PSY111',
        tab: 'Pengenalan Psikologi',
        title: 'Introduction to Psychology',
        titleZh: undefined as string | undefined,
        scope:
          'Kursus yang saya ambil di HELP University: ingatan, pembelajaran, emosi, sistem saraf… Semasa ulang kaji, saya tutup nota dan terangkan setiap kuliah dengan kata-kata sendiri dahulu, kemudian semak slaid untuk yang tertinggal. Setiap kuliah dimuat naik di sini selepas siap ditulis.',
        source: 'HELP University',
        status: 'Sedang disusun',
      },
      {
        id: 'google-ux',
        code: 'Coursera',
        tab: 'Reka Bentuk UX',
        title: 'Google UX Design Professional Certificate',
        titleZh: undefined as string | undefined,
        scope:
          'Baru bermula di Coursera. Kursus pertama tentang apa yang menjadikan pengalaman pengguna yang baik dan cara mereka bentuk berpusatkan manusia — bahagian yang menarik akan saya catat di sini.',
        source: 'Coursera · Google',
        status: 'Baru bermula',
      },
    ],

    'reader.close': 'Tutup nota',
    'reader.newTab': 'Buka di tab baharu',
    'reader.loading': 'Sedang membuka nota…',

    'note.back': 'Kembali ke nota',
    'note.lecture': (n: number) => `Kuliah ${n}`,
    'note.created': 'Disusun pada',
    'note.langNotice':
      'Nota ini ditulis dalam bahasa Cina, dengan istilah bahasa Inggeris dikekalkan seperti dalam kuliah.',
    'note.prev': 'Kuliah sebelumnya',
    'note.next': 'Kuliah seterusnya',

    'life.title': 'Serpihan Hidup',
    'life.lead':
      'Selain projek, saya mengenali dunia melalui perjalanan, fotografi dan kraf tangan. Ruang ini perlahan-lahan akan menjadi jurnal perjalanan, dinding foto dan rak hasil tangan saya. Bukalah mana-mana kad untuk melihat.',
    'life.ariaLabel': 'Tiga tema Serpihan Hidup',
    'life.slices': [
      {
        title: 'Perjalanan',
        english: 'Wander',
        mark: '走',
        line: 'Pergi ke tempat baharu bukan sekadar untuk sampai — ia juga untuk seketika meninggalkan jawapan yang biasa.',
        details: ['Jurnal perjalanan', 'Manusia & detik kecil di perjalanan', 'Rasa sesebuah tempat'],
        cta: 'Buka jurnal perjalanan',
        pageTitle: 'Jurnal Perjalanan',
        pageIntro:
          'Satu halaman untuk setiap perjalanan: ke mana saya pergi, apa yang saya lihat, apa yang saya fikirkan ketika itu. Bukan banyak foto, cuma yang patut dikenang.',
        empty:
          'Halaman pertama masih ditulis. Setelah foto dan catatan perjalanan disusun, ia akan ditampal di sini halaman demi halaman.',
      },
      {
        title: 'Fotografi',
        english: 'Notice',
        mark: '看',
        line: 'Saya suka menangkap detik yang cepat berlalu tetapi wajar dikenang.',
        details: ['Cahaya & bayang', 'Komposisi tidak dirancang', 'Perincian kehidupan seharian'],
        cta: 'Lihat foto',
        pageTitle: 'Fotografi',
        pageIntro:
          'Cahaya, bayang-bayang, sudut jalan, komposisi yang tidak dirancang: detik yang cepat berlalu tetapi wajar dikenang.',
        empty: 'Foto masih dipilih. Set pertama akan dimuat naik tidak lama lagi.',
      },
      {
        title: 'Kraf Tangan',
        english: 'Make',
        mark: '做',
        line: 'Menyiapkan sesuatu perlahan-lahan dengan tangan menjadikan idea yang tadinya hanya di fikiran, sesuatu yang boleh disentuh.',
        details: ['Tekstur bahan', 'Proses penghasilan', 'Siap & dihadiahkan'],
        cta: 'Lihat hasil kraf',
        pageTitle: 'Kraf Tangan',
        pageIntro:
          'Menyiapkan sesuatu perlahan-lahan dengan tangan menjadikan idea di fikiran sesuatu yang boleh disentuh. Di sini saya kumpulkan hasil tangan saya, kadang-kadang bersama prosesnya.',
        empty: 'Hasil kraf masih sedang difoto. Akan dimuat naik tidak lama lagi.',
      },
    ],
    'life.photoCount': (n: number) => `${n} foto`,

    'lifePage.back': 'Kembali ke Serpihan Hidup',
    'lifePage.more': 'Teruskan meneroka',
    'lifePage.page': (n: number) => `Halaman ${n}`,
    'lifePage.loose': 'Halaman lepas',

    'lightbox.close': 'Tutup',
    'lightbox.prev': 'Foto sebelumnya',
    'lightbox.next': 'Foto seterusnya',

    'player.title': 'Sisi B Hari Ini',
    'player.line': 'Sedikit bunyi untuk anda semasa melayari — mainkan hanya jika mahu.',
    'player.open': 'Buka pemain piring hitam',
    'player.close': 'Tutup pemain piring hitam',
    'player.play': 'Main',
    'player.pause': 'Jeda',
    'player.prev': 'Lagu sebelumnya',
    'player.next': 'Lagu seterusnya',
    'player.list': 'Pilih lagu',
    'player.seek': 'Kedudukan main balik',
    'player.idle': 'Belum ada lagu dimainkan',
    'player.trackN': (n: number) => `Lagu ${n}`,
    'player.secret': 'Tajuk dirahsiakan',
    'nav.menu': 'Menu',
    'notes.tabsAria': 'Kursus',
    'quiz.title': 'Soalan ulang kaji saya',
    'quiz.invite': 'Nak cuba?',
    'quiz.from': (no: string, title: string) => `Daripada kuliah ${no} · ${title}`,
    'quiz.correct': 'Betul!',
    'quiz.wrong': (answer: string) => `Hampir — jawapannya ${answer}.`,
    'quiz.next': 'Soalan lain',
    'quiz.read': 'Baca kuliah ini',
    'quiz.langNote': 'Soalan diambil daripada nota saya, jadi buat masa ini dalam bahasa Cina.',
    'quiz.progress': (i: number, n: number) => `${i} / ${n}`,
    'postcard.label': 'Tulis sesuatu untuk saya',
    'postcard.placeholder': 'Hai Komiu, …',
    'postcard.topicsLabel': 'Tak tahu nak tulis apa? Pilih permulaan:',
    'postcard.topics': [
      { label: 'Cadangkan lagu', starter: 'Hai Komiu, ini lagu untuk awak: ' },
      { label: 'Kongsi satu tempat', starter: 'Hai Komiu, ini tempat yang saya suka: ' },
      { label: 'Berbual tentang psikologi', starter: 'Hai Komiu, saya tertanya-tanya tentang satu perkara dalam psikologi: ' },
      { label: 'Buat sesuatu bersama', starter: 'Hai Komiu, saya ada idea yang kita boleh buat bersama: ' },
      { label: 'Sekadar menegur', starter: 'Hai Komiu, singgah sekejap untuk ucap hai!' },
    ],
    'postcard.send': 'Hantar',
    'postcard.sent': 'Aplikasi e-mel sudah dibuka dan semuanya sudah diisi — tekan hantar sahaja.',
    'postcard.subject': 'Sekeping poskad dari laman web anda',
    'postcard.or': 'Atau salin e-mel saya',

    'about.title': 'Tentang Saya',
    'about.paragraphs': [
      'Saya Komiu, pelajar psikologi di HELP University. Saya selalu tertanya-tanya mengapa orang berfikir dan membuat pilihan sebegitu, dan saya suka menjadikan idea-idea pelik dalam kepala sebagai laman web — sesuatu yang boleh diklik.',
      'Kini saya di lobomiao, mengusahakan projek kecil yang nyata bersama rakan-rakan; saya menguruskan sumbang saran di peringkat awal. Selebihnya, saya mengembara, mengambil gambar dan membuat kraf tangan. Ibu saya kata saya "mahu belajar semua benda" — mungkin betul.',
    ],
    'about.sideTitle': 'Kebelakangan ini',
    'about.now': [
      { label: 'Belajar', text: 'Pengenalan Psikologi · Google UX Design' },
      { label: 'Membuat', text: 'autojot · permainan yang mengajar melalui main' },
      { label: 'Impian', text: 'membuka kedai dalam talian kecil suatu hari nanti' },
      { label: 'Mengumpul', text: 'jurnal perjalanan, foto dan kraf tangan' },
    ],

    'contact.title': 'Jom tegur saya',
    'contact.body':
      'Tak perlu formal. Cadangkan lagu, ceritakan tempat yang pernah awak pergi, berbual tentang psikologi, atau sekadar ucap hai. Saya akan balas.',
    'contact.copyDone': 'Disalin',
    'contact.copyStatus': (email: string) => `E-mel ${email} telah disalin ke papan keratan`,
    'contact.copyFail': 'Gagal menyalin — sila pilih alamat e-mel secara manual',
    'contact.resident': 'Berpangkalan di',

    'project.back': 'Kembali ke senarai projek',
    'project.roleLabel': 'Peranan saya',
    'project.linkLabel': 'Pautan projek',
    'project.mailCta': 'Nak berbincang tentang projek ini? Hantar e-mel',
  },
} as const;
