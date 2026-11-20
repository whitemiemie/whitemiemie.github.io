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
    'hero.tags': [
      'Behavioral insight',
      'Problem finding & solving',
      'AI-assisted creation',
      'Brand & product practice',
      'Cross-cultural travel',
      'Lifelong learning',
    ],
    'hero.tagsAria': 'Areas I care about',
    'hero.cue': 'See my projects',
    'hero.photoAlt': 'Komiu on a grassy slope at dusk, with a resting deer behind her',

    'status.concept': 'Early concept',
    'status.wip': 'In progress',
    'status.poc': 'Proof of concept',
    'status.live': 'Live',

    'projects.title': 'Projects',
    'projects.roleLabel': 'My role',
    'projects.learnedLabel': 'What I learned',
    'projects.more': 'View full case study',

    'notes.title': 'Notes',
    'notes.lead':
      "My own course archive, built first so I can look things up later, and only then for anyone else. Only material I've actually organised goes up here. Pick a lecture and the notes open right on this page.",
    'notes.sourceLabel': 'Source',
    'notes.modeLabel': 'Study mode',
    'notes.langLabel': 'Notes language',
    'notes.openLabel': "What's public",
    'notes.pending': "Will open for reading here once it's organised",
    'notes.lecturesLabel': 'Written up so far',
    'notes.lectureCount': (n: number) => `${n} ${n === 1 ? 'lecture' : 'lectures'}`,
    'notes.disclaimer':
      "PSY111 is a course I'm taking at HELP University. The notes are only my own revision and understanding. They aren't official course material and don't represent my lecturers' views. There may be mistakes, and I'm happy to hear about them.",
    'notes.courses': [
      {
        id: 'psy111',
        code: 'PSY111',
        title: 'Introduction to Psychology',
        titleZh: undefined as string | undefined,
        scope:
          'Personality, intelligence, motivation and emotion, memory, learning, language and thought, the nervous system, sensation and perception. Before finals I go through it one lecture at a time: recall it out loud, check against the slides, answer follow-up questions, then write the notes.',
        source: 'HELP University',
        mode: 'Enrolled course',
        lang: 'Notes in Chinese / slides in English',
        open: 'Only my own notes; no lecture slides',
        status: 'In progress',
      },
      {
        id: 'google-ux',
        code: 'Coursera',
        title: 'Google UX Design Professional Certificate',
        titleZh: undefined as string | undefined,
        scope:
          "Just started the first course, Foundations of User Experience (UX) Design: what makes a good user experience, user-centred design, and the stages a product goes through from idea to launch. I want to get more rigorous about who I'm solving problems for.",
        source: 'Coursera · Google',
        mode: 'Online, self-paced',
        lang: 'Notes in Chinese / course in English',
        open: "My own notes, once they're organised",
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
    'life.quote': 'My mom always says I "want to learn everything" — every single thing.',
    'life.statusTitle': 'Journal & gallery · Updated as I go',
    'life.statusBody': 'Photos and journal pages are added a few at a time.',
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

    'about.title': 'About Me',
    'about.paragraphs': [
      '"Why do people think and choose the way they do?" I\'ve always been curious about that question, which is why I\'m studying psychology at HELP University. How memories get rebuilt, how emotions shape judgment, why a small habit is so hard to change: these are the things I keep asking about.',
      "Outside class, I build web pages. When a quirky idea pops into my head, I like turning it into something you can actually click on and see, and this site is one of them. There's a lot I want to learn. Lately I've been exploring UX design, or how to make an idea not just work but feel good to use. Someday I'd also like to try opening an online shop of my own.",
      "Right now I'm at lobomiao studio, exploring practical, hands-on projects with my partners. My part is the early brainstorming: laying fuzzy ideas out on the table, asking who they really help and with what, and narrowing down the directions worth pursuing.",
      'The rest of my time goes to travel, photography, and craft. Travel shows me other ways of living, photography teaches me to notice what\'s easy to miss, and craft trains patience. My mom says I "want to learn everything", and I suspect that\'s not going to change.',
    ],
    'about.sideTitle': "What I'm working on",
    'about.abilities': [
      'Studying psychology at HELP University and writing up PSY111 notes as I go',
      'Taking the Google UX Design certificate on Coursera — just getting started',
      'Early ideation and product design for autojot at lobomiao studio',
      'Sketching out a game that teaches through play',
      'Building web pages that turn odd ideas into things you can click',
      'Putting together a travel journal, photos, and craft pieces',
    ],

    'contact.title': 'Maybe we could talk',
    'contact.body':
      "If you're working on something related to psychology, AI, or travel — or just want to trade an interesting question — feel free to write to me.",
    'contact.button': 'Send an email',
    'contact.copyHint': 'Click to copy',
    'contact.copyDone': 'Copied',
    'contact.copyStatus': (email: string) => `Email ${email} copied to clipboard`,
    'contact.copyFail': "Couldn't copy — please select the email address manually",
    'contact.welcomeAria': 'Kinds of contact I welcome',
    'contact.welcome': [
      'Project collaboration',
      'Internship or job opportunities',
      'Cross-disciplinary exchange',
      'Startup & branding chats',
    ],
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
    'hero.tags': ['行为洞察', '问题发现与解决', 'AI 辅助创造', '品牌与产品实践', '跨文化旅行', '终身学习'],
    'hero.tagsAria': '我关注的方向',
    'hero.cue': '看我的项目',
    'hero.photoAlt': 'Komiu 在黄昏的草坡上，身后有一只卧着的小鹿',

    'status.concept': '构思中',
    'status.wip': '进行中',
    'status.poc': '概念验证中',
    'status.live': '已上线',

    'projects.title': '项目',
    'projects.roleLabel': '我的角色',
    'projects.learnedLabel': '我学到的',
    'projects.more': '查看完整案例',

    'notes.title': '笔记',
    'notes.lead':
      '这里是我自己的课程资料库：先为了方便自己回看，其次才给别人看，只放已经整理过的内容。点开某一讲，笔记会直接在这个页面里展开。',
    'notes.sourceLabel': '来源',
    'notes.modeLabel': '学习方式',
    'notes.langLabel': '笔记语言',
    'notes.openLabel': '公开范围',
    'notes.pending': '整理完成后在这里开放阅读',
    'notes.lecturesLabel': '已整理',
    'notes.lectureCount': (n: number) => `${n} 讲`,
    'notes.disclaimer':
      'PSY111 是我在 HELP University 修读的课程。笔记只包含我自己复习时的整理和理解，不是课程官方材料，也不代表授课老师的观点；难免有错漏，欢迎指出。',
    'notes.courses': [
      {
        id: 'psy111',
        code: 'PSY111',
        title: 'Introduction to Psychology',
        titleZh: '心理学导论',
        scope:
          '人格、智力、动机与情绪、记忆、学习、语言与思维、神经系统、感觉与知觉。期末前我一讲一讲地过：先凭记忆口述，再对照课件、回答追问，最后写成笔记，整理好的会陆续放上来。',
        source: 'HELP University',
        mode: '本人修读的课程',
        lang: '中文笔记 / 英文课件',
        open: '只公开我自己整理的笔记，不放课件原文',
        status: '整理中',
      },
      {
        id: 'google-ux',
        code: 'Coursera',
        title: 'Google UX Design Professional Certificate',
        titleZh: 'Google 用户体验设计专业证书',
        scope:
          '刚开始学第一门课 Foundations of User Experience (UX) Design：什么是好的用户体验、以用户为中心的设计、一个产品从想法到上线要经过哪些阶段。想把「为谁解决什么问题」这件事做得更专业。',
        source: 'Coursera · Google',
        mode: '线上课程自学',
        lang: '中文笔记 / 英文课程',
        open: '整理好后公开我自己的笔记',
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
    'life.quote': '妈妈常说我「麦给都爱学」——什么都要学。',
    'life.statusTitle': '旅行手账与作品展 · 陆续更新',
    'life.statusBody': '照片和手账会一页一页慢慢放上来。',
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

    'about.title': '关于我',
    'about.paragraphs': [
      '「人为什么会这样想、这样选？」——我一直对这个问题很好奇，所以现在在 HELP University 读心理学。记忆怎样被重新构建、情绪怎样影响判断、一个小习惯为什么那么难改，这些都是我会一直追问下去的东西。',
      '课堂之外，我也自己做网页。脑子里冒出来的奇思妙想，我喜欢把它们做成真的能点开、能看见的东西——这个网站就是其中一个。我想学的东西很多，最近在探索的是用户体验设计：怎样让一个想法不只是「能用」，而是让人用得舒服。以后，我也想试着开一家自己的网店。',
      '现在，我在 lobomiao 工作室和合作伙伴一起，探索一些能真正落地的项目。我主要负责前期的 brainstorm：把模糊的想法摊开来，追问它到底在为谁解决什么问题，再一起筛出值得做下去的方向。',
      '其他时间，我喜欢旅行、拍照和做手工。旅行让我看见别的活法，摄影让我留意容易错过的细节，手作练耐心。妈妈说我「什么都要学」，大概会一直这样。',
    ],
    'about.sideTitle': '我正在做的事',
    'about.abilities': [
      '在 HELP University 读心理学，边学边整理 PSY111 笔记',
      '在 Coursera 上学 Google UX Design，刚刚起步',
      '在 lobomiao 工作室参与 autojot 的前期构思与产品设计',
      '构思一款用游戏来讲知识的游戏',
      '自己写网页，把奇思妙想做成能点开的东西',
      '整理旅行手账、照片和手作作品',
    ],

    'contact.title': '也许我们可以聊聊',
    'contact.body':
      '如果你正在做与心理学、AI 或旅行有关的事情，或者只是想交换一个有趣的问题，欢迎写信给我。',
    'contact.button': '写封邮件',
    'contact.copyHint': '点击复制',
    'contact.copyDone': '已复制',
    'contact.copyStatus': (email: string) => `邮箱 ${email} 已复制到剪贴板`,
    'contact.copyFail': '复制失败，请手动选择邮箱地址',
    'contact.welcomeAria': '欢迎的联系类型',
    'contact.welcome': ['项目合作', '实习或工作机会', '跨学科交流', '创业与品牌交流'],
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
    'hero.tags': [
      'Wawasan tingkah laku',
      'Mengenal pasti & menyelesaikan masalah',
      'Penciptaan berbantukan AI',
      'Amalan jenama & produk',
      'Perjalanan rentas budaya',
      'Pembelajaran sepanjang hayat',
    ],
    'hero.tagsAria': 'Bidang yang saya minati',
    'hero.cue': 'Lihat projek saya',
    'hero.photoAlt': 'Komiu di lereng berumput waktu senja, dengan seekor rusa yang berbaring di belakangnya',

    'status.concept': 'Peringkat idea',
    'status.wip': 'Sedang berjalan',
    'status.poc': 'Bukti konsep',
    'status.live': 'Sudah dilancarkan',

    'projects.title': 'Projek',
    'projects.roleLabel': 'Peranan saya',
    'projects.learnedLabel': 'Apa yang saya pelajari',
    'projects.more': 'Lihat kajian kes penuh',

    'notes.title': 'Nota',
    'notes.lead':
      'Arkib kursus peribadi saya, dibina terutamanya untuk rujukan sendiri, barulah untuk orang lain. Hanya bahan yang sudah disusun dimuat naik di sini. Pilih satu kuliah dan nota akan dibuka terus di halaman ini.',
    'notes.sourceLabel': 'Sumber',
    'notes.modeLabel': 'Cara belajar',
    'notes.langLabel': 'Bahasa nota',
    'notes.openLabel': 'Skop terbuka',
    'notes.pending': 'Akan dibuka untuk dibaca di sini setelah disusun',
    'notes.lecturesLabel': 'Sudah disusun',
    'notes.lectureCount': (n: number) => `${n} kuliah`,
    'notes.disclaimer':
      'PSY111 ialah kursus yang saya ambil di HELP University. Nota ini hanya mengandungi ulang kaji dan pemahaman saya sendiri, bukan bahan rasmi kursus dan tidak mewakili pandangan pensyarah. Mungkin ada kesilapan, dan saya mengalu-alukan teguran.',
    'notes.courses': [
      {
        id: 'psy111',
        code: 'PSY111',
        title: 'Introduction to Psychology',
        scope:
          'Personaliti, kecerdasan, motivasi dan emosi, ingatan, pembelajaran, bahasa dan pemikiran, sistem saraf, serta sensasi dan persepsi. Sebelum peperiksaan akhir, saya ulang kaji satu kuliah demi satu kuliah: mengingat semula secara lisan, menyemak dengan slaid, menjawab soalan susulan, kemudian menulis nota.',
        source: 'HELP University',
        mode: 'Kursus yang saya daftar',
        lang: 'Nota dalam bahasa Cina / slaid dalam bahasa Inggeris',
        open: 'Hanya nota saya sendiri; tiada slaid kuliah',
        status: 'Sedang disusun',
      },
      {
        id: 'google-ux',
        code: 'Coursera',
        title: 'Google UX Design Professional Certificate',
        scope:
          'Baru bermula dengan kursus pertama, Foundations of User Experience (UX) Design: apa itu pengalaman pengguna yang baik, reka bentuk berpusatkan pengguna, dan peringkat yang dilalui sesuatu produk dari idea hingga dilancarkan. Saya mahu lebih teliti tentang untuk siapa saya menyelesaikan masalah.',
        source: 'Coursera · Google',
        mode: 'Dalam talian, ikut kadar sendiri',
        lang: 'Nota dalam bahasa Cina / kursus dalam bahasa Inggeris',
        open: 'Nota saya sendiri, setelah disusun',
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
    'life.quote': 'Emak saya selalu kata saya "nak belajar semua benda" — betul-betul semua.',
    'life.statusTitle': 'Jurnal & galeri · Dikemas kini dari semasa ke semasa',
    'life.statusBody': 'Foto dan halaman jurnal ditambah sedikit demi sedikit.',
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

    'about.title': 'Tentang Saya',
    'about.paragraphs': [
      '"Kenapa manusia berfikir dan membuat pilihan sedemikian?" Saya sentiasa ingin tahu tentang soalan ini, sebab itulah saya kini belajar psikologi di HELP University. Bagaimana ingatan dibina semula, bagaimana emosi mempengaruhi pertimbangan, kenapa tabiat kecil begitu sukar diubah: inilah perkara yang terus saya tanyakan.',
      'Di luar kelas, saya juga membina laman web. Apabila idea pelik muncul dalam kepala, saya suka menjadikannya sesuatu yang benar-benar boleh diklik dan dilihat, dan laman ini salah satunya. Banyak perkara yang saya mahu pelajari. Kebelakangan ini saya sedang meneroka reka bentuk pengalaman pengguna (UX), iaitu bagaimana menjadikan sesuatu idea bukan sekadar boleh digunakan, tetapi selesa digunakan. Suatu hari nanti, saya juga mahu mencuba membuka kedai dalam talian sendiri.',
      'Kini saya berada di studio lobomiao, meneroka projek-projek praktikal bersama rakan kongsi. Bahagian saya ialah sumbang saran di peringkat awal: membentangkan idea yang masih kabur, bertanya untuk siapa dan masalah apa yang sebenarnya diselesaikan, kemudian memilih hala tuju yang berbaloi untuk diteruskan.',
      'Baki masa saya diberikan kepada perjalanan, fotografi dan kraf tangan. Perjalanan menunjukkan saya cara hidup yang lain, fotografi mengajar saya perasan perincian yang mudah terlepas pandang, dan kraf tangan melatih kesabaran. Emak saya kata saya "nak belajar semua benda", dan nampaknya itu tidak akan berubah.',
    ],
    'about.sideTitle': 'Apa yang sedang saya lakukan',
    'about.abilities': [
      'Belajar psikologi di HELP University sambil menyusun nota PSY111',
      'Mengikuti sijil Google UX Design di Coursera — baru bermula',
      'Penjanaan idea awal dan reka bentuk produk autojot di studio lobomiao',
      'Merangka permainan yang mengajar melalui bermain',
      'Membina laman web yang menjadikan idea pelik sesuatu yang boleh diklik',
      'Menyusun jurnal perjalanan, foto dan hasil kraf tangan',
    ],

    'contact.title': 'Mungkin kita boleh berbual',
    'contact.body':
      'Jika anda sedang mengusahakan sesuatu yang berkaitan dengan psikologi, AI atau perjalanan — atau sekadar mahu berkongsi soalan yang menarik — jangan segan untuk tulis kepada saya.',
    'contact.button': 'Hantar e-mel',
    'contact.copyHint': 'Klik untuk salin',
    'contact.copyDone': 'Disalin',
    'contact.copyStatus': (email: string) => `E-mel ${email} telah disalin ke papan keratan`,
    'contact.copyFail': 'Gagal menyalin — sila pilih alamat e-mel secara manual',
    'contact.welcomeAria': 'Jenis hubungan yang dialu-alukan',
    'contact.welcome': [
      'Kerjasama projek',
      'Peluang latihan atau pekerjaan',
      'Pertukaran merentas disiplin',
      'Perbualan tentang start-up & penjenamaan',
    ],
    'contact.resident': 'Berpangkalan di',

    'project.back': 'Kembali ke senarai projek',
    'project.roleLabel': 'Peranan saya',
    'project.linkLabel': 'Pautan projek',
    'project.mailCta': 'Nak berbincang tentang projek ini? Hantar e-mel',
  },
} as const;
