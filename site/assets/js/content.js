/*
 * content.js — ALL site text lives here, separate from layout (index.html)
 * and behaviour (app.js). One object per language: kk, ru, en.
 * Rule: every key must exist in all three languages (checked by tests/check-i18n.mjs).
 * Title-like fields split into { a, em, b } so each language can put the italic accent word where its grammar wants it.
 */
window.SITE_CONTENT = {
  en: {
    meta: {
      title: "Nurik — student by day, SOC analyst by night",
      description: "Personal website of Timuruly Nurmukhamed (Nurik): Information Systems student at KBTU, SOC analyst, future web pentester."
    },
    ui: {
      skip: "Skip to content",
      menu: "Menu",
      language: "Language",
      sayHi: "Say hi",
      backToTop: "Back to top",
      konami: "Vulnerability found: you know the Konami code. Bounty: 1 coffee ☕",
      noscript: "This site needs JavaScript to switch languages."
    },
    nav: { about: "About", projects: "Projects", life: "Beyond class", plans: "Plans", contact: "Contact" },
    hero: {
      eyebrow: "Personal site · Almaty, KZ",
      lines: ["Student", "by day.", "Analyst", "by night."],
      intro: "I'm Nurik — a 3rd-year Information Systems student at KBTU and a SOC analyst. Reading suspicious logs is literally my job. Breaking (and fixing) web apps is the plan.",
      cta1: "See my work",
      cta2: "About me",
      badge: "NIGHT SHIFT • DAY SHIFT • NIGHT SHIFT • DAY SHIFT • ",
      sticker: "Sleep: 404 not found",
      stats: [
        { n: "3rd", l: "year at KBTU" },
        { n: "12h", l: "shifts, day and night" },
        { n: "∞", l: "cups of coffee" }
      ]
    },
    marquee: ["SOC analyst", "Future pentester", "Web3 Club founder", "Student senate", "Professional night owl"],
    about: {
      label: "About",
      title: { a: "I study Information Systems at KBTU, read logs for a living and break web apps", em: "for fun.", b: "" },
      school: { title: "High school", meta: "TODO: school name · years", text: "TODO: one line about the school." },
      kbtu: { title: "KBTU", meta: "Almaty · 2024 — now", text: "Kazakh-British Technical University. Bachelor's in Information Systems, 3rd year. Security, software engineering and a lot of late-night labs." },
      work: {
        title: "SOC analyst at KMF",
        meta: "Since August 2026",
        text: "I monitor alerts, triage incidents and learn to tell real threats from noise.",
        cycleLabel: "My shift cycle",
        day: "Day", night: "Night", off: "Off"
      }
    },
    projects: {
      label: "Projects",
      title: { a: "Things I've", em: "built.", b: "" },
      items: [
        { title: "KazKor Check", sticker: "Semifinal", tags: ["Angular", "MVP", "Hackathon"], text: "Hackathon MVP (Nunchi, AKNC) that checks deals on Korean cosmetics: a free check for buyers and a paid deal check for sellers. I built the MVP frontend." },
        { title: "Student bank", sticker: "Team lead", tags: ["Team lead", "Backend"], text: "I lead a student team building a banking system: planning, splitting the work and keeping everyone moving." },
        { title: "This website", sticker: "You are here", tags: ["HTML", "CSS", "JavaScript", "AI-assisted"], text: "Vibe-coded with an AI assistant, then reviewed, tested and deployed by me. Three languages, zero trackers." }
      ]
    },
    life: {
      label: "Beyond class",
      title: { a: "Beyond", em: "class.", b: "" },
      achievements: [
        "KBTU Student Senate",
        "Founder of Web3 Club KBTU",
        "Nunchi hackathon semifinalist",
        "SOC job while studying full-time"
      ],
      hobTitle: "Things I'm into",
      hobbies: ["Video games", "History behind games", "Popular science", "AI & new tech", "My Telegram channel"]
    },
    plans: {
      label: "Plans",
      title: { a: "A simple plan.", em: "A lot of coffee.", b: "" },
      steps: [
        { when: "Now", title: "Break the web", text: "Web pentesting: OWASP Top 10, practice labs and my first bug bounty report." },
        { when: "Also now", title: "Hunt threats", text: "Level up in SOC: threat triage, host investigation on Windows and Linux, threat hunting." },
        { when: "Next", title: "Ship something big", text: "Finish KBTU, grow my channel to YouTube and maybe build a startup." }
      ]
    },
    contact: {
      label: "Contact",
      title: { a: "Let's build something", em: "secure", b: "together." },
      note: "Write to me on GitHub or Telegram. No phone numbers or addresses here — it's a security person's website after all.",
      privacyTitle: "Privacy",
      privacy: "No cookies, no analytics, no trackers. Your language choice is stored only in your browser (localStorage). I publish only what I'm comfortable sharing: no phone, address, grades or documents."
    },
    footer: {
      made: "Vibe-coded with AI, reviewed by a human (allegedly awake).",
      hint: "psst: ↑ ↑ ↓ ↓ ← → ← → B A"
    }
  },

  ru: {
    meta: {
      title: "Нурик — студент днём, SOC-аналитик ночью",
      description: "Личный сайт Нурика (Timuruly Nurmukhamed): студент Information Systems в КБТУ, SOC-аналитик, будущий веб-пентестер."
    },
    ui: {
      skip: "Перейти к содержимому",
      menu: "Меню",
      language: "Язык",
      sayHi: "Написать",
      backToTop: "Наверх",
      konami: "Найдена уязвимость: вы знаете код Konami. Баунти: 1 кофе ☕",
      noscript: "Для переключения языков сайту нужен JavaScript."
    },
    nav: { about: "Обо мне", projects: "Проекты", life: "Вне пар", plans: "Планы", contact: "Контакты" },
    hero: {
      eyebrow: "Личный сайт · Алматы, KZ",
      lines: ["Студент", "днём.", "Аналитик", "ночью."],
      intro: "Я Нурик — студент 3 курса Information Systems в КБТУ и SOC-аналитик. Читать подозрительные логи — буквально моя работа. Ломать (и чинить) веб-приложения — мой план.",
      cta1: "Смотреть работы",
      cta2: "Обо мне",
      badge: "НОЧНАЯ СМЕНА • ДНЕВНАЯ СМЕНА • НОЧНАЯ СМЕНА • ДНЕВНАЯ СМЕНА • ",
      sticker: "Сон: 404 не найден",
      stats: [
        { n: "3", l: "курс в КБТУ" },
        { n: "12ч", l: "смены, днём и ночью" },
        { n: "∞", l: "чашек кофе" }
      ]
    },
    marquee: ["SOC-аналитик", "Будущий пентестер", "Основатель Web3 Club", "Студенческий сенат", "Профессиональная сова"],
    about: {
      label: "Обо мне",
      title: { a: "Учусь на Information Systems в КБТУ, читаю логи за зарплату и ломаю веб-приложения", em: "ради интереса.", b: "" },
      school: { title: "Школа", meta: "TODO: название школы · годы", text: "TODO: одна строка о школе." },
      kbtu: { title: "КБТУ", meta: "Алматы · 2024 — сейчас", text: "Казахстанско-Британский технический университет. Бакалавриат, Information Systems, 3 курс. Безопасность, разработка ПО и очень много ночных лаб." },
      work: {
        title: "SOC-аналитик в KMF",
        meta: "С августа 2026",
        text: "Мониторю алерты, разбираю инциденты и учусь отличать настоящие угрозы от шума.",
        cycleLabel: "Мой график смен",
        day: "День", night: "Ночь", off: "Выходной"
      }
    },
    projects: {
      label: "Проекты",
      title: { a: "Что я", em: "сделал.", b: "" },
      items: [
        { title: "KazKor Check", sticker: "Полуфинал", tags: ["Angular", "MVP", "Хакатон"], text: "MVP для хакатона Nunchi (АКНЦ): проверка сделок с корейской косметикой — бесплатная проверка для покупателей и платная для продавцов. Я делал фронтенд MVP." },
        { title: "Студ. банк", sticker: "Тимлид", tags: ["Тимлид", "Backend"], text: "Руковожу студенческой командой, которая делает банковскую систему: планирование, распределение задач и чтобы все двигались." },
        { title: "Этот сайт", sticker: "Вы здесь", tags: ["HTML", "CSS", "JavaScript", "С помощью ИИ"], text: "Сделан вайб-кодингом с ИИ-ассистентом, затем проверен, протестирован и задеплоен мной. Три языка, ноль трекеров." }
      ]
    },
    life: {
      label: "Вне пар",
      title: { a: "Вне", em: "пар.", b: "" },
      achievements: [
        "Студенческий сенат КБТУ",
        "Основатель Web3 Club KBTU",
        "Полуфиналист хакатона Nunchi",
        "Работа в SOC параллельно с очной учёбой"
      ],
      hobTitle: "Чем увлекаюсь",
      hobbies: ["Видеоигры", "История за играми", "Научпоп", "ИИ и новые технологии", "Мой Telegram-канал"]
    },
    plans: {
      label: "Планы",
      title: { a: "Простой план.", em: "Много кофе.", b: "" },
      steps: [
        { when: "Сейчас", title: "Ломать веб", text: "Веб-пентест: OWASP Top 10, практические лабы и мой первый баг-баунти репорт." },
        { when: "Тоже сейчас", title: "Охотиться на угрозы", text: "Прокачаться в SOC: триаж угроз, расследование на хостах Windows и Linux, threat hunting." },
        { when: "Дальше", title: "Сделать что-то большое", text: "Закончить КБТУ, вырастить канал до YouTube и, может быть, сделать стартап." }
      ]
    },
    contact: {
      label: "Контакты",
      title: { a: "Давайте сделаем что-то", em: "надёжное", b: "вместе." },
      note: "Пишите в GitHub или Telegram. Телефонов и адресов тут нет — всё-таки сайт безопасника.",
      privacyTitle: "Конфиденциальность",
      privacy: "Никаких cookies, аналитики и трекеров. Выбор языка хранится только в вашем браузере (localStorage). Я публикую только то, чем готов делиться: без телефона, адреса, оценок и документов."
    },
    footer: {
      made: "Сделано вайб-кодингом с ИИ, проверено человеком (предположительно не спящим).",
      hint: "псс: ↑ ↑ ↓ ↓ ← → ← → B A"
    }
  },

  kk: {
    meta: {
      title: "Нурик — күндіз студент, түнде SOC-талдаушы",
      description: "Нуриктің (Timuruly Nurmukhamed) жеке сайты: ҚБТУ-дағы Information Systems студенті, SOC-талдаушы, болашақ веб-пентестер."
    },
    ui: {
      skip: "Мазмұнға өту",
      menu: "Мәзір",
      language: "Тіл",
      sayHi: "Жазу",
      backToTop: "Жоғарыға",
      konami: "Осалдық табылды: сіз Konami кодын білесіз. Баунти: 1 кофе ☕",
      noscript: "Тілді ауыстыру үшін сайтқа JavaScript қажет."
    },
    nav: { about: "Мен туралы", projects: "Жобалар", life: "Сабақтан тыс", plans: "Жоспарлар", contact: "Байланыс" },
    hero: {
      eyebrow: "Жеке сайт · Алматы, KZ",
      lines: ["Күндіз", "студент.", "Түнде", "аналитик."],
      intro: "Мен Нурикпін — ҚБТУ-да Information Systems мамандығының 3-курс студентімін әрі SOC-талдаушымын. Күдікті логтарды оқу — шынымен менің жұмысым. Веб-қосымшаларды бұзу (әрі түзету) — менің жоспарым.",
      cta1: "Жұмыстарымды көру",
      cta2: "Мен туралы",
      badge: "ТҮНГІ АУЫСЫМ • КҮНДІЗГІ АУЫСЫМ • ТҮНГІ АУЫСЫМ • КҮНДІЗГІ АУЫСЫМ • ",
      sticker: "Ұйқы: 404 табылмады",
      stats: [
        { n: "3", l: "ҚБТУ-дағы курс" },
        { n: "12с", l: "ауысым, күндіз де, түнде де" },
        { n: "∞", l: "кесе кофе" }
      ]
    },
    marquee: ["SOC-талдаушы", "Болашақ пентестер", "Web3 Club негізін қалаушы", "Студенттік сенат", "Кәсіби үкі"],
    about: {
      label: "Мен туралы",
      title: { a: "ҚБТУ-да Information Systems оқимын, жалақы үшін логтарды оқимын және веб-қосымшаларды", em: "қызық үшін", b: "бұзамын." },
      school: { title: "Мектеп", meta: "TODO: мектеп атауы · жылдар", text: "TODO: мектеп туралы бір жол." },
      kbtu: { title: "ҚБТУ", meta: "Алматы · 2024 — қазір", text: "Қазақстан-Британ техникалық университеті. Бакалавриат, Information Systems, 3-курс. Қауіпсіздік, бағдарламалық жасақтама және түнгі зертханалық жұмыстар өте көп." },
      work: {
        title: "KMF-тегі SOC-талдаушы",
        meta: "2026 жылдың тамызынан бері",
        text: "Алерттерді бақылаймын, инциденттерді талдаймын және нағыз қауіпті шуылдан ажыратуды үйренемін.",
        cycleLabel: "Менің ауысым кестем",
        day: "Күндіз", night: "Түн", off: "Демалыс"
      }
    },
    projects: {
      label: "Жобалар",
      title: { a: "Мен", em: "жасағандар.", b: "" },
      items: [
        { title: "KazKor Check", sticker: "Жартылай финал", tags: ["Angular", "MVP", "Хакатон"], text: "Nunchi хакатонына (АКНЦ) арналған MVP: корей косметикасы бойынша мәмілелерді тексеру — сатып алушыларға тегін, сатушыларға ақылы тексеру. MVP фронтендін мен жасадым." },
        { title: "Студ. банк", sticker: "Тимлид", tags: ["Тимлид", "Backend"], text: "Банк жүйесін жасап жатқан студенттік команданы басқарамын: жоспарлау, тапсырмаларды бөлу және жұмыстың тоқтамауын қадағалау." },
        { title: "Осы сайт", sticker: "Сіз осындасыз", tags: ["HTML", "CSS", "JavaScript", "ЖИ көмегімен"], text: "ЖИ-ассистентпен vibe coding арқылы жасалды, содан кейін өзім тексеріп, тестілеп, жарияладым. Үш тіл, бірде-бір трекер жоқ." }
      ]
    },
    life: {
      label: "Сабақтан тыс",
      title: { a: "Сабақтан", em: "тыс.", b: "" },
      achievements: [
        "ҚБТУ студенттік сенаты",
        "Web3 Club KBTU негізін қалаушы",
        "Nunchi хакатонының жартылай финалисі",
        "Күндізгі оқумен қатар SOC-та жұмыс"
      ],
      hobTitle: "Немен әуестенемін",
      hobbies: ["Бейнеойындар", "Ойындардың артындағы тарих", "Ғылыми-көпшілік контент", "ЖИ және жаңа технологиялар", "Telegram-арнам"]
    },
    plans: {
      label: "Жоспарлар",
      title: { a: "Қарапайым жоспар.", em: "Кофе көп.", b: "" },
      steps: [
        { when: "Қазір", title: "Вебті бұзу", text: "Веб-пентест: OWASP Top 10, практикалық зертханалар және алғашқы баг-баунти есебім." },
        { when: "Бұл да қазір", title: "Қауіптерді аулау", text: "SOC-та өсу: қауіптерді сұрыптау, Windows және Linux хосттарында тергеу, threat hunting." },
        { when: "Кейін", title: "Үлкен нәрсе жасау", text: "ҚБТУ-ды бітіру, арнамды YouTube-қа дейін өсіру және, мүмкін, стартап құру." }
      ]
    },
    contact: {
      label: "Байланыс",
      title: { a: "Бірге", em: "қауіпсіз", b: "нәрсе жасайық." },
      note: "GitHub немесе Telegram арқылы жазыңыз. Мұнда телефон мен мекенжай жоқ — бұл қауіпсіздік маманының сайты ғой.",
      privacyTitle: "Құпиялылық",
      privacy: "Cookie, аналитика және трекерлер жоқ. Тіл таңдауыңыз тек браузеріңізде (localStorage) сақталады. Мен тек бөлісуге дайын ақпаратты жариялаймын: телефон, мекенжай, бағалар мен құжаттар жоқ."
    },
    footer: {
      made: "ЖИ-мен vibe coding арқылы жасалды, адам тексерді (ұйықтамаған болса керек).",
      hint: "сс: ↑ ↑ ↓ ↓ ← → ← → B A"
    }
  }
};

/* Language-independent settings. */
window.SITE_LINKS = [
  { label: "GitHub", handle: "@Xomychidze", url: "https://github.com/Xomychidze" },
  { label: "Telegram", handle: "TODO: channel", url: "" }
];
/* Put a cut-out portrait (transparent PNG/WebP) in assets/img/ and set the path here, e.g. "assets/img/portrait.webp". Empty = abstract art only. */
window.SITE_PORTRAIT = "";
