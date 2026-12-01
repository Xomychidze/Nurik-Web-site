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
    nav: { about: "About", experience: "Experience", projects: "Projects", life: "Beyond class", plans: "Plans", contact: "Contact" },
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
      school: { title: "School No. 12", meta: "Secondary school", text: "A regular schoolkid. The plot twist came later." },
      kbtu: { title: "KBTU", meta: "Almaty · 2024 — now", text: "Kazakh-British Technical University. Bachelor's in Information Systems, 3rd year. Security, software engineering and a lot of late-night labs." },
      outpeer: { title: "Outpeer", meta: "IT school · TODO: years", text: "Took IT courses here alongside university — and built my first projects." }
    },
    experience: {
      label: "Experience",
      title: { a: "Where I've", em: "worked.", b: "" },
      cycleLabel: "My shift cycle",
      day: "Day", night: "Night", off: "Off",
      jobs: [
        { company: "KMF", role: "SOC analyst", when: "Aug 2026 — now", text: "I monitor alerts, triage incidents and learn to tell real threats from noise. 12-hour shifts, day and night." },
        { company: "koz AI", role: "TODO: role", when: "TODO: dates", text: "I was on the team here — a short but useful chapter." },
        { company: "Freedom", role: "TODO: role", when: "TODO: dates", text: "Data work: SQL queries and dashboards." },
        { company: "Outsourcing", role: "TODO: role", when: "TODO: dates", text: "Data and analytics tasks for clients." }
      ]
    },
    projects: {
      label: "Projects",
      title: { a: "Things I've", em: "built.", b: "" },
      items: [
        { title: "GameHub", glyph: "GG", sticker: "Full-stack", tags: ["Django REST", "Angular 19", "JWT"], text: "A full-stack game store: Django REST API and an Angular 19 frontend, with sign-up and JWT login, a game catalogue by genre and an admin panel." },
        { title: "Forest Racing", glyph: "VS", sticker: "2 players", tags: ["HTML5 Canvas", "JavaScript", "AI-assisted"], text: "Top-down racing for two on one phone: split screen, four zones from a sunny forest to snowy mountains, power-ups and a garage with six cars." },
        { title: "TODO: Outpeer project", glyph: "OP", sticker: "Outpeer", tags: ["TODO"], text: "TODO: what it is and what I built." }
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
    nav: { about: "Обо мне", experience: "Опыт", projects: "Проекты", life: "Вне пар", plans: "Планы", contact: "Контакты" },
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
      school: { title: "Школа № 12", meta: "Средняя школа", text: "Обычный школьник. Сюжетный поворот случился позже." },
      kbtu: { title: "КБТУ", meta: "Алматы · 2024 — сейчас", text: "Казахстанско-Британский технический университет. Бакалавриат, Information Systems, 3 курс. Безопасность, разработка ПО и очень много ночных лаб." },
      outpeer: { title: "Outpeer", meta: "IT-школа · TODO: годы", text: "Проходил IT-курсы параллельно с университетом — и сделал тут первые проекты." }
    },
    experience: {
      label: "Опыт",
      title: { a: "Где я", em: "работал.", b: "" },
      cycleLabel: "Мой график смен",
      day: "День", night: "Ночь", off: "Выходной",
      jobs: [
        { company: "KMF", role: "SOC-аналитик", when: "Авг 2026 — сейчас", text: "Мониторю алерты, разбираю инциденты и учусь отличать настоящие угрозы от шума. Смены по 12 часов, днём и ночью." },
        { company: "koz AI", role: "TODO: роль", when: "TODO: даты", text: "Был в команде — короткая, но полезная глава." },
        { company: "Freedom", role: "TODO: роль", when: "TODO: даты", text: "Работа с данными: SQL-запросы и дашборды." },
        { company: "Аутсорс", role: "TODO: роль", when: "TODO: даты", text: "Задачи по данным и аналитике для клиентов." }
      ]
    },
    projects: {
      label: "Проекты",
      title: { a: "Что я", em: "сделал.", b: "" },
      items: [
        { title: "GameHub", glyph: "GG", sticker: "Full-stack", tags: ["Django REST", "Angular 19", "JWT"], text: "Магазин игр full-stack: API на Django REST и фронтенд на Angular 19, регистрация и вход по JWT, каталог игр по жанрам и админка." },
        { title: "Лесные гонки", glyph: "VS", sticker: "2 игрока", tags: ["HTML5 Canvas", "JavaScript", "С помощью ИИ"], text: "Гонки с видом сверху для двоих на одном телефоне: экран пополам, четыре зоны от солнечного леса до снежных гор, бонусы и гараж на шесть машин." },
        { title: "TODO: проект Outpeer", glyph: "OP", sticker: "Outpeer", tags: ["TODO"], text: "TODO: что это и что я сделал." }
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
    nav: { about: "Мен туралы", experience: "Тәжірибе", projects: "Жобалар", life: "Сабақтан тыс", plans: "Жоспарлар", contact: "Байланыс" },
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
      school: { title: "№12 мектеп", meta: "Орта мектеп", text: "Қарапайым оқушы. Сюжеттің бұрылысы кейін болды." },
      kbtu: { title: "ҚБТУ", meta: "Алматы · 2024 — қазір", text: "Қазақстан-Британ техникалық университеті. Бакалавриат, Information Systems, 3-курс. Қауіпсіздік, бағдарламалық жасақтама және түнгі зертханалық жұмыстар өте көп." },
      outpeer: { title: "Outpeer", meta: "IT-мектеп · TODO: жылдар", text: "Университетпен қатар IT-курстардан өттім — алғашқы жобаларымды осында жасадым." }
    },
    experience: {
      label: "Тәжірибе",
      title: { a: "Қайда", em: "жұмыс істедім.", b: "" },
      cycleLabel: "Менің ауысым кестем",
      day: "Күндіз", night: "Түн", off: "Демалыс",
      jobs: [
        { company: "KMF", role: "SOC-талдаушы", when: "2026 ж. тамыз — қазір", text: "Алерттерді бақылаймын, инциденттерді талдаймын және нағыз қауіпті шуылдан ажыратуды үйренемін. 12 сағаттық ауысымдар, күндіз де, түнде де." },
        { company: "koz AI", role: "TODO: рөл", when: "TODO: мерзім", text: "Командада болдым — қысқа, бірақ пайдалы тарау." },
        { company: "Freedom", role: "TODO: рөл", when: "TODO: мерзім", text: "Деректермен жұмыс: SQL-сұраулар және дашбордтар." },
        { company: "Аутсорс", role: "TODO: рөл", when: "TODO: мерзім", text: "Клиенттерге арналған деректер мен аналитика тапсырмалары." }
      ]
    },
    projects: {
      label: "Жобалар",
      title: { a: "Мен", em: "жасағандар.", b: "" },
      items: [
        { title: "GameHub", glyph: "GG", sticker: "Full-stack", tags: ["Django REST", "Angular 19", "JWT"], text: "Full-stack ойын дүкені: Django REST API және Angular 19 фронтенді, тіркелу және JWT арқылы кіру, жанрлар бойынша ойын каталогы және әкімші панелі." },
        { title: "Орман жарысы", glyph: "VS", sticker: "2 ойыншы", tags: ["HTML5 Canvas", "JavaScript", "ЖИ көмегімен"], text: "Бір телефонда екі адамға арналған жоғарыдан көрінетін жарыс: экран екіге бөлінген, күнді орманнан қарлы тауларға дейін төрт аймақ, бонустар және алты көлігі бар гараж." },
        { title: "TODO: Outpeer жобасы", glyph: "OP", sticker: "Outpeer", tags: ["TODO"], text: "TODO: бұл не және мен не жасадым." }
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
  { label: "Telegram", handle: "@whitehord", url: "https://t.me/whitehord" }
];
/* Put a cut-out portrait (transparent PNG/WebP) in assets/img/ and set the path here, e.g. "assets/img/portrait.webp". Empty = abstract art only. */
window.SITE_PORTRAIT = "";
