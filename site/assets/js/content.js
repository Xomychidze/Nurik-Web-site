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
      outpeer: { title: "Outpeer", meta: "AI Engineer course · 2025 — 2026", text: "Classic ML, computer vision, NLP and deep learning. Three projects defended, certificate received." },
    },
    experience: {
      label: "Experience",
      title: { a: "Where I've", em: "worked.", b: "" },
      cycleLabel: "My shift cycle",
      day: "Day", night: "Night", off: "Off",
      jobs: [
        { company: "KMF", role: "SOC analyst", when: "Aug 2026 — now", text: "I monitor alerts, triage incidents and learn to tell real threats from noise. 12-hour shifts, day and night." },
        { company: "Koz AI", role: "ML engineer", when: "Nov 2025 — Mar 2026", text: "A startup chapter: I was on the ML team, working with time-series models and validating model output." },
        { company: "Freedom Pay", role: "Data analyst & engineer intern", when: "Jul — Oct 2025", text: "Built 5+ QlikSense dashboards for business metrics, helped speed up call-centre task handling by 20% and migrated 150 tables (1.5M+ rows) through S3." }
      ]
    },
    projects: {
      label: "Projects",
      title: { a: "Things I've", em: "built.", b: "" },
      outpeerTitle: "Outpeer AI Engineer course",
      gamesTitle: "Games",
      items: [
        { group: "outpeer", title: "Crime Recognition", glyph: "REC", sticker: "NLP + CV", tags: ["YOLO", "CLIP", "Streamlit"], text: "A prototype video-analytics system inspired by Kazakhstan's Sergek cameras: YOLO and CLIP find offences in images and video and match them to articles of the Administrative Code. 83% detection accuracy." },
        { group: "outpeer", title: "Emotion Recognition", glyph: ":-)", sticker: "7 emotions", tags: ["ResNet18", "FER-2013", "Streamlit"], text: "A ResNet18 classifier for seven emotions trained on FER-2013, with a web page that works with uploaded photos or a live camera." },
        { group: "outpeer", title: "Movie Recommender", glyph: "200K", sticker: "Classic ML", tags: ["Python", "Pandas", "Scikit-learn"], text: "Cosine-similarity recommendations over 200,000+ films from 1891 to 2015, built on a Kaggle dataset. Tell it a movie, get similar ones." },
        { group: "games", title: "Platformer", glyph: "1UP", sticker: "Unity", tags: ["C#", "Unity"], text: "A 2D platformer in Unity: six enemy types, lots of platforms and one full level." },
        { group: "games", title: "3D Shooter", glyph: "FPS", sticker: "Tech demo", tags: ["C#", "Unity"], text: "A 3D shooter tech demo in Unity with a player, weapons and animations." }
      ]
    },
    life: {
      label: "Beyond class",
      title: { a: "Beyond", em: "class.", b: "" },
      achievements: [
        "Head of Education, KBTU Student Senate",
        "Founder of Web3 Club KBTU",
        "ICPC 2024: quarterfinal stage, 9 problems solved",
        "CTF 2024: 3 contests, 7 reverse-engineering tasks",
        "Nunchi hackathon semifinalist",
        "SOC job while studying full-time"
      ],
      hobTitle: "Things I'm into",
      hobbies: ["Video games", "History behind games", "Mobile games market", "Popular science", "AI & new tech", "Chinese (HSK 1)", "My Telegram channel"]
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
      outpeer: { title: "Outpeer", meta: "Курс AI Engineer · 2025 — 2026", text: "Классический ML, компьютерное зрение, NLP и deep learning. Три проекта с защитой, получил сертификат." },
    },
    experience: {
      label: "Опыт",
      title: { a: "Где я", em: "работал.", b: "" },
      cycleLabel: "Мой график смен",
      day: "День", night: "Ночь", off: "Выходной",
      jobs: [
        { company: "KMF", role: "SOC-аналитик", when: "Авг 2026 — сейчас", text: "Мониторю алерты, разбираю инциденты и учусь отличать настоящие угрозы от шума. Смены по 12 часов, днём и ночью." },
        { company: "Koz AI", role: "ML-инженер", when: "Ноя 2025 — Мар 2026", text: "Стартап-глава: был в ML-команде, работал с моделями временных рядов и проверял выходные данные моделей." },
        { company: "Freedom Pay", role: "Стажёр data analyst & engineer", when: "Июл — Окт 2025", text: "Построил 5+ дашбордов в QlikSense для бизнес-метрик, помог ускорить обработку задач колл-центра на 20% и мигрировал 150 таблиц (1,5M+ строк) через S3." }
      ]
    },
    projects: {
      label: "Проекты",
      title: { a: "Что я", em: "сделал.", b: "" },
      outpeerTitle: "Курс AI Engineer в Outpeer",
      gamesTitle: "Игры",
      items: [
        { group: "outpeer", title: "Crime Recognition", glyph: "REC", sticker: "NLP + CV", tags: ["YOLO", "CLIP", "Streamlit"], text: "Прототип видеоаналитики по мотивам камер «Сергек»: YOLO и CLIP находят нарушения на фото и видео и сопоставляют их со статьями КоАП РК. Точность детекции 83%." },
        { group: "outpeer", title: "Emotion Recognition", glyph: ":-)", sticker: "7 эмоций", tags: ["ResNet18", "FER-2013", "Streamlit"], text: "Классификатор семи эмоций на ResNet18, обученный на FER-2013, с веб-страницей для загрузки фото или работы с камерой." },
        { group: "outpeer", title: "Рекомендации фильмов", glyph: "200K", sticker: "Классический ML", tags: ["Python", "Pandas", "Scikit-learn"], text: "Рекомендации по косинусному сходству среди 200 000+ фильмов с 1891 по 2015 год на датасете с Kaggle. Называешь фильм — получаешь похожие." },
        { group: "games", title: "Платформер", glyph: "1UP", sticker: "Unity", tags: ["C#", "Unity"], text: "2D-платформер на Unity: шесть типов врагов, много платформ и один полноценный уровень." },
        { group: "games", title: "3D-шутер", glyph: "FPS", sticker: "Техно-демо", tags: ["C#", "Unity"], text: "Техно-демо 3D-шутера на Unity: игрок, оружие и анимации." }
      ]
    },
    life: {
      label: "Вне пар",
      title: { a: "Вне", em: "пар.", b: "" },
      achievements: [
        "Head of Education в студенческом сенате КБТУ",
        "Основатель Web3 Club KBTU",
        "ICPC 2024: четвертьфинал, 9 решённых задач",
        "CTF 2024: 3 соревнования, 7 задач по реверсу",
        "Полуфиналист хакатона Nunchi",
        "Работа в SOC параллельно с очной учёбой"
      ],
      hobTitle: "Чем увлекаюсь",
      hobbies: ["Видеоигры", "История за играми", "Рынок мобильных игр", "Научпоп", "ИИ и новые технологии", "Китайский (HSK 1)", "Мой Telegram-канал"]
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
      outpeer: { title: "Outpeer", meta: "AI Engineer курсы · 2025 — 2026", text: "Классикалық ML, компьютерлік көру, NLP және deep learning. Үш жобаны қорғадым, сертификат алдым." },
    },
    experience: {
      label: "Тәжірибе",
      title: { a: "Қайда", em: "жұмыс істедім.", b: "" },
      cycleLabel: "Менің ауысым кестем",
      day: "Күндіз", night: "Түн", off: "Демалыс",
      jobs: [
        { company: "KMF", role: "SOC-талдаушы", when: "2026 ж. тамыз — қазір", text: "Алерттерді бақылаймын, инциденттерді талдаймын және нағыз қауіпті шуылдан ажыратуды үйренемін. 12 сағаттық ауысымдар, күндіз де, түнде де." },
        { company: "Koz AI", role: "ML-инженер", when: "2025 ж. қараша — 2026 ж. наурыз", text: "Стартап кезеңі: ML-командада болдым, уақыттық қатар модельдерімен жұмыс істеп, модельдердің нәтижелерін тексердім." },
        { company: "Freedom Pay", role: "Data analyst & engineer тағылымдамашысы", when: "2025 ж. шілде — қазан", text: "Бизнес-метрикаларға арналған QlikSense-те 5+ дашборд жасадым, колл-орталық тапсырмаларын өңдеуді 20%-ға жылдамдатуға көмектестім және S3 арқылы 150 кестені (1,5M+ жол) көшірдім." }
      ]
    },
    projects: {
      label: "Жобалар",
      title: { a: "Мен", em: "жасағандар.", b: "" },
      outpeerTitle: "Outpeer-дегі AI Engineer курсы",
      gamesTitle: "Ойындар",
      items: [
        { group: "outpeer", title: "Crime Recognition", glyph: "REC", sticker: "NLP + CV", tags: ["YOLO", "CLIP", "Streamlit"], text: "«Сергек» камераларының үлгісімен жасалған бейнеталдау прототипі: YOLO мен CLIP фото мен бейнеден құқықбұзушылықтарды тауып, оларды ҚР ӘҚБтК баптарымен сәйкестендіреді. Анықтау дәлдігі 83%." },
        { group: "outpeer", title: "Emotion Recognition", glyph: ":-)", sticker: "7 эмоция", tags: ["ResNet18", "FER-2013", "Streamlit"], text: "FER-2013 деректерінде оқытылған ResNet18 негізіндегі жеті эмоцияның классификаторы, фото жүктеуге немесе камерамен жұмыс істеуге арналған веб-беті бар." },
        { group: "outpeer", title: "Фильм ұсыныстары", glyph: "200K", sticker: "Классикалық ML", tags: ["Python", "Pandas", "Scikit-learn"], text: "Kaggle деректері негізінде 1891–2015 жылдардағы 200 000+ фильм арасында косинустық ұқсастық бойынша ұсыныстар. Фильмді атайсың — ұқсастарын аласың." },
        { group: "games", title: "Платформер", glyph: "1UP", sticker: "Unity", tags: ["C#", "Unity"], text: "Unity-дегі 2D платформер: жаудың алты түрі, көп платформа және бір толық деңгей." },
        { group: "games", title: "3D-шутер", glyph: "FPS", sticker: "Техно-демо", tags: ["C#", "Unity"], text: "Unity-дегі 3D-шутердің техно-демосы: ойыншы, қару және анимациялар." }
      ]
    },
    life: {
      label: "Сабақтан тыс",
      title: { a: "Сабақтан", em: "тыс.", b: "" },
      achievements: [
        "ҚБТУ студенттік сенатының Head of Education-ы",
        "Web3 Club KBTU негізін қалаушы",
        "ICPC 2024: ширек финал, 9 есеп шешілді",
        "CTF 2024: 3 жарыс, реверс бойынша 7 тапсырма",
        "Nunchi хакатонының жартылай финалисі",
        "Күндізгі оқумен қатар SOC-та жұмыс"
      ],
      hobTitle: "Немен әуестенемін",
      hobbies: ["Бейнеойындар", "Ойындардың артындағы тарих", "Мобильді ойындар нарығы", "Ғылыми-көпшілік контент", "ЖИ және жаңа технологиялар", "Қытай тілі (HSK 1)", "Telegram-арнам"]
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
  { label: "Telegram", handle: "@WhiteHord", url: "https://t.me/WhiteHord" }
];
/* Put a cut-out portrait (transparent PNG/WebP) in assets/img/ and set the path here, e.g. "assets/img/portrait.webp". Empty = abstract art only. */
window.SITE_PORTRAIT = "";
