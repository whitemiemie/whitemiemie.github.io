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

export const ui = {
  en: {
    'meta.title': 'Komiu — Psychology, AI & Life in Progress',
    'meta.description':
      "Komiu's personal site — notes on studying psychology, building AI-assisted products, reworking a three-generation family jewellery brand, and observations from travel, photography, and craft.",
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

    'status.wip': 'In progress',
    'status.poc': 'Proof of concept',
    'status.live': 'Live',

    'projects.title': 'Projects',
    'projects.roleLabel': 'My role',
    'projects.learnedLabel': 'What I learned',
    'projects.more': 'View full case study',

    'notes.title': 'Notes',
    'notes.lead':
      "This is my own course archive — built first so I can look things up later, and only secondarily for anyone else to read. Only material I've actually organized goes up here; nothing is posted just to keep a schedule.",
    'notes.sourceLabel': 'Source',
    'notes.modeLabel': 'Study mode',
    'notes.langLabel': 'Notes language',
    'notes.openLabel': "What's public",
    'notes.pending': "Will open for reading here once it's organized",
    'notes.disclaimer':
      "Courses marked as self-study from open materials are my own record of learning from publicly available course content — they don't indicate formal enrollment at the source institution. Notes contain only my own writing and reflection, with sources credited where quoted.",
    'notes.courses': [
      {
        code: '9.00',
        title: 'Introduction to Psychology',
        titleZh: undefined as string | undefined,
        scope:
          'Research methods, neural and cognitive foundations, memory and learning, developmental and social psychology — I read it alongside my coursework at HELP.',
        source: 'MIT OpenCourseWare',
        mode: 'Self-study from open courseware',
        lang: 'Notes in Chinese / source material in English',
        open: 'Only my own writing and reflections are public',
        status: 'In progress',
      },
      {
        code: '6.1010 (formerly 6.009)',
        title: 'Fundamentals of Programming',
        titleZh: undefined as string | undefined,
        scope:
          'Mostly Python labs — recursion, data abstraction, graph search, interpreters. I wanted to get more solid at turning ideas into working prototypes.',
        source: 'MIT OpenCourseWare',
        mode: 'Self-study from open courseware',
        lang: 'Notes in Chinese / source material in English',
        open: 'Only my own writing and reflections are public',
        status: 'In progress',
      },
    ],

    'life.title': 'Life Slices',
    'life.lead':
      'Outside of projects, I like getting to know the world through travel, photography, and craft — they remind me to slow down and notice what never shows up on a to-do list.',
    'life.ariaLabel': 'The three themes of Life Slices',
    'life.slices': [
      {
        title: 'Travel',
        english: 'Wander',
        mark: '走',
        line: "Going somewhere new isn't only about arriving — it's also about stepping away from familiar answers for a while.",
        details: ['City observations', 'People & small moments on the road', 'A sense of place'],
      },
      {
        title: 'Photography',
        english: 'Notice',
        mark: '看',
        line: 'I like catching the moments that pass quickly but are worth remembering.',
        details: ['Light & shadow', 'Accidental composition', 'Everyday detail'],
      },
      {
        title: 'Craft',
        english: 'Make',
        mark: '做',
        line: "Making something slowly by hand turns an idea from something in my head into something I can touch.",
        details: ['Material texture', 'The making process', 'Finishing & giving'],
      },
    ],
    'life.quote': 'My mom always says I "want to learn everything" — every single thing.',
    'life.statusTitle': 'Digital showcase · In progress',
    'life.statusBody':
      'Slowly picking out the first set of pieces from film rolls and the craft table.',

    'about.title': 'About Me',
    'about.paragraphs': [
      '"Why do people think and choose the way they do?" — I\'ve been chasing that question since I was young, and it\'s led me into psychology, and just as much into product, branding, and AI.',
      "I study psychology at HELP University, and alongside that I run Chin Soon Jewellery with my family — a three-generation jewellery store that's been open since 1993. My part has been taking it from the counter into a full online operation: brand, product, packaging sampling, supplier coordination, and using AI to turn all of that into methods I can reuse. It's given me something very concrete to think about: how trust actually gets built.",
      "I'm also building my own products, from a children's story companion to a personal assistant. I enjoy finding problems, pushing on their edges, and turning ideas into working prototypes. AI is a tool I'm still learning, but what matters more to me is the judgment behind it — who a solution is actually for, and what shouldn't be automated.",
      'The rest of my time goes to travel, reading, photography, and craft. Travel shows me other ways of living, photography teaches me to notice what\'s easy to miss, and craft trains patience. My mom says I "want to learn everything" — and I suspect that\'s not going to change.',
    ],
    'about.sideTitle': "What I'm working on",
    'about.abilities': [
      'Spotting and defining problems from real situations',
      'Untangling product positioning, user roles, information structure, and business rules',
      'Extending brand strategy into product, packaging, supplier collaboration, and online operations',
      "Turning a brand's story into content and digital experience",
      'Using AI for research, prototyping, coding, and iteration — and turning frequent methods into reusable Skills',
      'Building connections between psychology, product, and everyday observation',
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
      'Komiu 的个人网站，记录心理学学习、AI 产品实践、家族珠宝品牌重构与数字化经营，以及旅行、摄影和手作中的观察。',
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

    'status.wip': '进行中',
    'status.poc': '概念验证中',
    'status.live': '已上线',

    'projects.title': '项目',
    'projects.roleLabel': '我的角色',
    'projects.learnedLabel': '我学到的',
    'projects.more': '查看完整案例',

    'notes.title': '笔记',
    'notes.lead':
      '这里是我自己的课程资料库，先为了方便回看，其次才给别人看。只放已经整理过的内容，不预设选题、不凑更新。',
    'notes.sourceLabel': '来源',
    'notes.modeLabel': '学习方式',
    'notes.langLabel': '笔记语言',
    'notes.openLabel': '公开范围',
    'notes.pending': '整理完成后在这里开放阅读',
    'notes.disclaimer':
      '标注为公开课自学的课程，是我按公开课程材料自己学习的记录，不代表在对应机构正式修读。笔记只包含我本人撰写的整理与反思，引用处保留来源。',
    'notes.courses': [
      {
        code: '9.00',
        title: 'Introduction to Psychology',
        titleZh: '心理学导论',
        scope:
          '研究方法、神经与认知基础、记忆与学习、发展与社会心理。和我在 HELP 的专业课互相对照着看。',
        source: 'MIT OpenCourseWare',
        mode: '公开课自学',
        lang: '中文笔记 / 英文原始材料',
        open: '只公开我自己写的整理与反思',
        status: '整理中',
      },
      {
        code: '6.1010（原 6.009）',
        title: 'Fundamentals of Programming',
        titleZh: '程序设计基础',
        scope: 'Python 实验为主：递归、数据抽象、图搜索、解释器。想把「能把想法做成原型」这件事变得更扎实。',
        source: 'MIT OpenCourseWare',
        mode: '公开课自学',
        lang: '中文笔记 / 英文原始材料',
        open: '只公开我自己写的整理与反思',
        status: '整理中',
      },
    ],

    'life.title': '生活切片',
    'life.lead':
      '项目之外，我也喜欢用旅行、摄影和手作认识世界——它们提醒我慢下来，看见那些不会主动出现在任务清单里的东西。',
    'life.ariaLabel': '生活切片的三个主题',
    'life.slices': [
      {
        title: '旅行',
        english: 'Wander',
        mark: '走',
        line: '去新的地方，不只是为了抵达，也为了暂时离开熟悉的答案。',
        details: ['城市观察', '路上的人与小事', '地方感'],
      },
      {
        title: '摄影',
        english: 'Notice',
        mark: '看',
        line: '我喜欢捕捉那些很快会过去、但值得被记住的瞬间。',
        details: ['光与影', '偶然构图', '生活细节'],
      },
      {
        title: '手作',
        english: 'Make',
        mark: '做',
        line: '用手慢慢完成一件东西，让想法从脑海里变得可触摸。',
        details: ['材料质感', '制作过程', '完成与赠送'],
      },
    ],
    'life.quote': '妈妈常说我「麦给都爱学」——什么都要学。',
    'life.statusTitle': '作品电子展 · 整理中',
    'life.statusBody': '正在从胶卷与手作桌里，慢慢挑出第一组作品。',

    'about.title': '关于我',
    'about.paragraphs': [
      '「人为什么会这样想、这样选？」——这个问题我从小追着问，一路问进了心理学，也问进了产品、品牌和 AI。',
      '我在 HELP University 读心理学，同时和家里一起经营 Chin Soon Jewellery——一家从 1993 年开到今天的三代珠宝店。我做的事是把它从柜台带进一整套线上经营：品牌、产品、包装打样、供应商协作，再用 AI 把这些沉淀成可复用的方法。它让我很具体地琢磨一件事：信任到底是怎么被建立起来的。',
      '我也在做自己的产品，从儿童故事陪伴到个人助理。我享受发现问题、追问边界，再把想法做成能用的原型。AI 是我正在学的工具，但我更在意工具背后的判断：为谁解决问题，什么不该被自动化。',
      '剩下的时间给旅行、阅读、摄影和手作。旅行让我看见别的活法，摄影让我留意容易错过的细节，手作练耐心。妈妈说我「什么都要学」，大概会一直这样。',
    ],
    'about.sideTitle': '我正在做的事',
    'about.abilities': [
      '从真实情境中发现和定义问题',
      '梳理产品定位、用户角色、信息结构与业务规则',
      '将品牌策略延伸到产品、包装、供应商协作与线上运营',
      '将品牌故事转化为内容和数字体验',
      '借助 AI 完成研究、原型、编程与迭代，并把高频方法沉淀成可复用的 Skill',
      '在心理学、产品和生活观察之间建立连接',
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
      'Laman peribadi Komiu — catatan tentang belajar psikologi, membina produk berbantukan AI, membina semula jenama barangan kemas keluarga tiga generasi, serta pemerhatian dari perjalanan, fotografi dan kraf tangan.',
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

    'status.wip': 'Sedang berjalan',
    'status.poc': 'Bukti konsep',
    'status.live': 'Sudah dilancarkan',

    'projects.title': 'Projek',
    'projects.roleLabel': 'Peranan saya',
    'projects.learnedLabel': 'Apa yang saya pelajari',
    'projects.more': 'Lihat kajian kes penuh',

    'notes.title': 'Nota',
    'notes.lead':
      'Ini ialah arkib kursus peribadi saya — dibina terutamanya untuk rujukan saya sendiri, dan barulah untuk dibaca orang lain. Hanya bahan yang telah saya susun benar-benar dimuat naik; tiada catatan dibuat sekadar untuk mengekalkan jadual.',
    'notes.sourceLabel': 'Sumber',
    'notes.modeLabel': 'Cara belajar',
    'notes.langLabel': 'Bahasa nota',
    'notes.openLabel': 'Skop terbuka',
    'notes.pending': 'Akan dibuka untuk dibaca di sini setelah disusun',
    'notes.disclaimer':
      'Kursus yang ditanda sebagai belajar sendiri daripada bahan terbuka adalah rekod pembelajaran saya sendiri daripada kandungan kursus yang tersedia secara umum — ia tidak menunjukkan pendaftaran rasmi di institusi sumber. Nota hanya mengandungi tulisan dan renungan saya sendiri, dengan sumber dinyatakan apabila dipetik.',
    'notes.courses': [
      {
        code: '9.00',
        title: 'Introduction to Psychology',
        scope:
          'Kaedah penyelidikan, asas neural dan kognitif, ingatan dan pembelajaran, psikologi perkembangan dan sosial — saya membacanya bersama kursus rasmi saya di HELP.',
        source: 'MIT OpenCourseWare',
        mode: 'Belajar sendiri daripada courseware terbuka',
        lang: 'Nota dalam bahasa Cina / bahan sumber dalam bahasa Inggeris',
        open: 'Hanya tulisan dan renungan saya sendiri yang didedahkan',
        status: 'Sedang disusun',
      },
      {
        code: '6.1010 (dahulunya 6.009)',
        title: 'Fundamentals of Programming',
        scope:
          'Kebanyakannya makmal Python — rekursi, abstraksi data, carian graf, interpreter. Saya mahu lebih mantap dalam menukar idea menjadi prototaip yang berfungsi.',
        source: 'MIT OpenCourseWare',
        mode: 'Belajar sendiri daripada courseware terbuka',
        lang: 'Nota dalam bahasa Cina / bahan sumber dalam bahasa Inggeris',
        open: 'Hanya tulisan dan renungan saya sendiri yang didedahkan',
        status: 'Sedang disusun',
      },
    ],

    'life.title': 'Serpihan Hidup',
    'life.lead':
      'Selain projek, saya juga suka mengenali dunia melalui perjalanan, fotografi dan kraf tangan — ia mengingatkan saya untuk perlahankan langkah dan perasan perkara yang tidak pernah muncul dalam senarai tugasan.',
    'life.ariaLabel': 'Tiga tema Serpihan Hidup',
    'life.slices': [
      {
        title: 'Perjalanan',
        english: 'Wander',
        mark: '走',
        line: 'Pergi ke tempat baharu bukan sekadar untuk sampai — ia juga untuk seketika meninggalkan jawapan yang biasa.',
        details: ['Pemerhatian bandar', 'Manusia & detik kecil di perjalanan', 'Rasa sesebuah tempat'],
      },
      {
        title: 'Fotografi',
        english: 'Notice',
        mark: '看',
        line: 'Saya suka menangkap detik yang cepat berlalu tetapi wajar dikenang.',
        details: ['Cahaya & bayang', 'Komposisi tidak dirancang', 'Perincian kehidupan seharian'],
      },
      {
        title: 'Kraf Tangan',
        english: 'Make',
        mark: '做',
        line: 'Menyiapkan sesuatu perlahan-lahan dengan tangan menjadikan idea yang tadinya hanya di fikiran, sesuatu yang boleh disentuh.',
        details: ['Tekstur bahan', 'Proses penghasilan', 'Siap & dihadiahkan'],
      },
    ],
    'life.quote': 'Emak saya selalu kata saya "nak belajar semua benda" — betul-betul semua.',
    'life.statusTitle': 'Pameran digital · Sedang disusun',
    'life.statusBody':
      'Sedang memilih perlahan-lahan set karya pertama daripada gulungan filem dan meja kraf.',

    'about.title': 'Tentang Saya',
    'about.paragraphs': [
      '"Kenapa manusia berfikir dan membuat pilihan sedemikian?" — Saya sudah bertanya soalan ini sejak kecil, dan ia membawa saya ke bidang psikologi, dan sama banyaknya ke produk, penjenamaan, dan AI.',
      'Saya belajar psikologi di HELP University, dan pada masa yang sama menguruskan Chin Soon Jewellery bersama keluarga — sebuah kedai barangan kemas tiga generasi yang telah beroperasi sejak 1993. Bahagian saya ialah membawanya daripada kaunter kepada satu operasi dalam talian yang lengkap: jenama, produk, pensampelan pembungkusan, kerjasama dengan pembekal, dan menggunakan AI untuk menjadikan semua ini kaedah yang boleh diguna semula. Ia memberi saya sesuatu yang sangat konkrit untuk difikirkan: bagaimana sebenarnya kepercayaan dibina.',
      'Saya juga membina produk saya sendiri, daripada pendamping cerita kanak-kanak hingga pembantu peribadi. Saya suka mencari masalah, menyoal sempadannya, dan menukar idea kepada prototaip yang benar-benar berfungsi. AI ialah alat yang masih saya pelajari, tetapi yang lebih penting bagi saya ialah pertimbangan di sebaliknya — untuk siapa sesuatu penyelesaian itu dibina, dan apa yang tidak sepatutnya diautomasikan.',
      'Baki masa saya diberikan kepada perjalanan, pembacaan, fotografi dan kraf tangan. Perjalanan menunjukkan saya cara hidup yang lain, fotografi mengajar saya perasan perincian yang mudah terlepas pandang, dan kraf tangan melatih kesabaran. Emak saya kata saya "nak belajar semua benda" — dan nampaknya itu tidak akan berubah.',
    ],
    'about.sideTitle': 'Apa yang sedang saya lakukan',
    'about.abilities': [
      'Mengenal pasti dan mentakrifkan masalah daripada situasi sebenar',
      'Menyusun kedudukan produk, peranan pengguna, struktur maklumat dan peraturan perniagaan',
      'Melanjutkan strategi jenama kepada produk, pembungkusan, kerjasama pembekal dan operasi dalam talian',
      'Menukar kisah jenama kepada kandungan dan pengalaman digital',
      'Menggunakan AI untuk penyelidikan, prototaip, pengekodan dan iterasi — serta menukar kaedah yang kerap digunakan kepada Skill yang boleh diguna semula',
      'Membina kaitan antara psikologi, produk dan pemerhatian kehidupan seharian',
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
