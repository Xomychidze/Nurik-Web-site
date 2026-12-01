/*
 * content.js — ALL site text lives here, separate from layout (index.html)
 * and behaviour (app.js). One object per language: kk, ru, en.
 * Rule: every key must exist in all three languages (checked by tests/check-i18n.mjs).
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
      themeDay: "Day shift",
      themeNight: "Night shift",
      themeAria: "Switch colour theme",
      backToTop: "Back to top",
      konami: "Vulnerability found: you know the Konami code. Bounty: 1 coffee ☕",
      coffeeFull: "Overcaffeinated. Proceed with caution.",
      noscript: "This site needs JavaScript to switch languages."
    },
    nav: {
      home: "Home", education: "Education", learning: "Courses",
      projects: "Projects", life: "Beyond class", plans: "Plans", contact: "Contact"
    },
    hero: {
      hello: "Hi, I'm Nurik",
      tagline: "Student by day. SOC analyst by night. Sometimes the other way round.",
      intro: "3rd-year Information Systems student at KBTU in Almaty. I work as a SOC analyst — reading suspicious logs is literally my job — and I'm training to break (and fix) web apps.",
      cta1: "Open the incident report",
      cta2: "Open a ticket"
    },
    terminal: [
      ["whoami", "nurik — student, SOC analyst, professional night owl"],
      ["uptime", "since 08:00 yesterday · coffee 73%"],
      ["cat goals.txt", "web pentesting → bug bounty → sleep (someday)"],
      ["sudo sleep", "Permission denied: shift in progress"]
    ],
    status: {
      title: "Live status",
      time: "Almaty time",
      doing: "Probably",
      night: "reading logs at 4 a.m.",
      morning: "fighting the alarm clock",
      day: "in class or on shift (or both, somehow)",
      evening: "debugging something, coffee in hand",
      coffee: "Coffee level",
      refill: "Refill ☕",
      sleep: "Sleep debt",
      sleepValue: "404: not found"
    },
    ticker: [
      "[LOW] Coffee supply below 30%",
      "[INFO] User 'nurik' logged in at 08:00. Never logged out.",
      "[MEDIUM] Suspicious activity: studying on a day off",
      "[HIGH] Deadline detected nearby",
      "[FALSE POSITIVE] \"He is sleeping\""
    ],
    sections: {
      education: { title: "Education & work", sub: "Where the training data came from" },
      learning: { title: "Courses & learning", sub: "Logs of things I study" },
      projects: { title: "Projects", sub: "Evidence of skills (no exploits included)" },
      life: { title: "Beyond class", sub: "Low severity, high fun" },
      plans: { title: "Future plans", sub: "Roadmap (subject to coffee availability)" },
      contact: { title: "Contact", sub: "Open a ticket — I triage fast" }
    },
    education: [
      {
        title: "KBTU — Kazakh-British Technical University",
        meta: "Almaty · 2024 — now",
        text: "Bachelor's degree in Information Systems, 3rd year. Security, software engineering and a lot of late-night labs."
      },
      {
        title: "High school",
        meta: "TODO: school name · years",
        text: "TODO: one line about the school."
      }
    ],
    work: {
      title: "SOC analyst — KMF",
      meta: "Since August 2026",
      text: "I monitor alerts, triage incidents and learn to tell real threats from noise.",
      cycleLabel: "My shift cycle",
      day: "Day 08–20", night: "Night", off: "Day off"
    },
    learning: {
      statusNow: "in progress",
      items: [
        { title: "Ethical Hacking (INFS 4139)", text: "Labs on MITM with Bettercap, OWASP web attacks, WPA2, Android and IoT security. Only inside an isolated lab." },
        { title: "Software Engineering", text: "Requirements, design, UML, testing and launch. This website is my TSIS project for the course." },
        { title: "Cisco NetAcad — Cybersecurity Essentials 2", text: "Network security, common threats and how defenders respond to them." },
        { title: "Soft Skills in English", text: "Presenting, discussing and arguing in English — handy for explaining alerts to humans." }
      ]
    },
    projects: [
      { title: "KazKor Check", tags: ["Angular", "MVP", "Hackathon"], text: "Hackathon MVP (Nunchi, AKNC) that checks deals on Korean cosmetics: a free check for buyers and a paid deal check for sellers. I built the MVP frontend. Our team got to the semifinal." },
      { title: "Student banking system", tags: ["Team lead", "Backend"], text: "I lead a student team building a banking system: planning, splitting the work and keeping everyone moving." },
      { title: "This website", tags: ["HTML", "CSS", "JavaScript", "AI-assisted"], text: "Vibe-coded with an AI assistant, then reviewed, tested and deployed by me. Three languages, two shifts (themes), zero trackers." }
    ],
    life: {
      achTitle: "Activities & achievements",
      hobTitle: "Hobbies",
      achievements: [
        "Member of the KBTU Student Senate",
        "Founder and lead of Web3 Club KBTU",
        "Semifinalist of the Nunchi hackathon",
        "Got a SOC analyst job while studying full-time"
      ],
      hobbies: [
        "Video games — and the real history behind them (Kingdom Come, Assassin's Creed, Ghost of Tsushima)",
        "Popular science",
        "AI and new tech",
        "Running my own Telegram channel"
      ]
    },
    plans: [
      { when: "Now", text: "Get into web pentesting: OWASP Top 10, practice labs and my first bug bounty report." },
      { when: "Also now", text: "Level up in SOC: threat triage, host investigation on Windows and Linux, threat hunting." },
      { when: "Next", text: "Finish my degree at KBTU, grow my channel to YouTube and maybe build a startup." }
    ],
    contact: {
      note: "Write to me on GitHub or Telegram. No phone numbers or addresses here — it's a security person's website after all.",
      privacyTitle: "Privacy",
      privacy: "No cookies, no analytics, no trackers. Your language and theme choice is stored only in your browser (localStorage). I publish only what I'm comfortable sharing: no phone, address, grades or documents."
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
      themeDay: "Дневная смена",
      themeNight: "Ночная смена",
      themeAria: "Переключить цветовую тему",
      backToTop: "Наверх",
      konami: "Найдена уязвимость: вы знаете код Konami. Баунти: 1 кофе ☕",
      coffeeFull: "Перебор кофеина. Действуйте осторожно.",
      noscript: "Для переключения языков сайту нужен JavaScript."
    },
    nav: {
      home: "Главная", education: "Образование", learning: "Предметы",
      projects: "Проекты", life: "Вне пар", plans: "Планы", contact: "Контакты"
    },
    hero: {
      hello: "Привет, я Нурик",
      tagline: "Студент днём. SOC-аналитик ночью. Иногда наоборот.",
      intro: "Студент 3 курса Information Systems в КБТУ, Алматы. Работаю SOC-аналитиком — читать подозрительные логи буквально моя работа — и учусь ломать (и чинить) веб-приложения.",
      cta1: "Открыть отчёт об инциденте",
      cta2: "Создать тикет"
    },
    terminal: [
      ["whoami", "nurik — студент, SOC-аналитик, профессиональная сова"],
      ["uptime", "с 08:00 вчерашнего дня · кофе 73%"],
      ["cat goals.txt", "веб-пентест → баг-баунти → сон (когда-нибудь)"],
      ["sudo sleep", "Отказано в доступе: идёт смена"]
    ],
    status: {
      title: "Статус сейчас",
      time: "Время в Алматы",
      doing: "Скорее всего",
      night: "читает логи в 4 утра",
      morning: "сражается с будильником",
      day: "на парах или на смене (или как-то сразу везде)",
      evening: "что-то дебажит с кофе в руке",
      coffee: "Уровень кофе",
      refill: "Долить ☕",
      sleep: "Долг по сну",
      sleepValue: "404: не найден"
    },
    ticker: [
      "[LOW] Запас кофе ниже 30%",
      "[INFO] Пользователь «nurik» вошёл в 08:00. И так и не вышел.",
      "[MEDIUM] Подозрительная активность: учёба в выходной",
      "[HIGH] Поблизости обнаружен дедлайн",
      "[FALSE POSITIVE] «Он спит»"
    ],
    sections: {
      education: { title: "Образование и работа", sub: "Откуда взялась обучающая выборка" },
      learning: { title: "Предметы и обучение", sub: "Логи того, что я изучаю" },
      projects: { title: "Проекты", sub: "Доказательства навыков (эксплойты не прилагаются)" },
      life: { title: "Вне пар", sub: "Критичность низкая, фан высокий" },
      plans: { title: "Планы", sub: "Роадмап (зависит от наличия кофе)" },
      contact: { title: "Контакты", sub: "Создайте тикет — разбираю быстро" }
    },
    education: [
      {
        title: "КБТУ — Казахстанско-Британский технический университет",
        meta: "Алматы · 2024 — сейчас",
        text: "Бакалавриат, Information Systems, 3 курс. Безопасность, разработка ПО и очень много ночных лаб."
      },
      {
        title: "Школа",
        meta: "TODO: название школы · годы",
        text: "TODO: одна строка о школе."
      }
    ],
    work: {
      title: "SOC-аналитик — KMF",
      meta: "С августа 2026",
      text: "Мониторю алерты, разбираю инциденты и учусь отличать настоящие угрозы от шума.",
      cycleLabel: "Мой график смен",
      day: "День 08–20", night: "Ночь", off: "Выходной"
    },
    learning: {
      statusNow: "в процессе",
      items: [
        { title: "Ethical Hacking (INFS 4139)", text: "Лабы: MITM с Bettercap, веб-атаки из OWASP, WPA2, безопасность Android и IoT. Только в изолированной лаборатории." },
        { title: "Software Engineering", text: "Требования, проектирование, UML, тестирование и запуск. Этот сайт — мой проект TSIS по этому курсу." },
        { title: "Cisco NetAcad — Cybersecurity Essentials 2", text: "Сетевая безопасность, типичные угрозы и то, как на них реагируют защитники." },
        { title: "Soft Skills in English", text: "Презентации, дискуссии и аргументация на английском — пригодится, чтобы объяснять алерты людям." }
      ]
    },
    projects: [
      { title: "KazKor Check", tags: ["Angular", "MVP", "Хакатон"], text: "MVP для хакатона Nunchi (АКНЦ): проверка сделок с корейской косметикой — бесплатная проверка для покупателей и платная для продавцов. Я делал фронтенд MVP. Команда дошла до полуфинала." },
      { title: "Студенческая банковская система", tags: ["Тимлид", "Backend"], text: "Руковожу студенческой командой, которая делает банковскую систему: планирование, распределение задач и чтобы все двигались." },
      { title: "Этот сайт", tags: ["HTML", "CSS", "JavaScript", "С помощью ИИ"], text: "Сделан вайб-кодингом с ИИ-ассистентом, затем проверен, протестирован и задеплоен мной. Три языка, две смены (темы), ноль трекеров." }
    ],
    life: {
      achTitle: "Активности и достижения",
      hobTitle: "Хобби",
      achievements: [
        "Член студенческого сената КБТУ",
        "Основатель и лидер Web3 Club KBTU",
        "Полуфиналист хакатона Nunchi",
        "Устроился SOC-аналитиком, совмещая с очной учёбой"
      ],
      hobbies: [
        "Видеоигры — и реальная история за ними (Kingdom Come, Assassin's Creed, Ghost of Tsushima)",
        "Научпоп",
        "ИИ и новые технологии",
        "Веду свой Telegram-канал"
      ]
    },
    plans: [
      { when: "Сейчас", text: "Зайти в веб-пентест: OWASP Top 10, практические лабы и мой первый баг-баунти репорт." },
      { when: "Тоже сейчас", text: "Прокачаться в SOC: триаж угроз, расследование на хостах Windows и Linux, threat hunting." },
      { when: "Дальше", text: "Закончить КБТУ, вырастить канал до YouTube и, может быть, сделать стартап." }
    ],
    contact: {
      note: "Пишите в GitHub или Telegram. Телефонов и адресов тут нет — всё-таки сайт безопасника.",
      privacyTitle: "Конфиденциальность",
      privacy: "Никаких cookies, аналитики и трекеров. Выбор языка и темы хранится только в вашем браузере (localStorage). Я публикую только то, чем готов делиться: без телефона, адреса, оценок и документов."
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
      themeDay: "Күндізгі ауысым",
      themeNight: "Түнгі ауысым",
      themeAria: "Түс тақырыбын ауыстыру",
      backToTop: "Жоғарыға",
      konami: "Осалдық табылды: сіз Konami кодын білесіз. Баунти: 1 кофе ☕",
      coffeeFull: "Кофеин тым көп. Абай болыңыз.",
      noscript: "Тілді ауыстыру үшін сайтқа JavaScript қажет."
    },
    nav: {
      home: "Басты бет", education: "Білім", learning: "Пәндер",
      projects: "Жобалар", life: "Сабақтан тыс", plans: "Жоспарлар", contact: "Байланыс"
    },
    hero: {
      hello: "Сәлем, мен Нурикпін",
      tagline: "Күндіз — студент. Түнде — SOC-талдаушы. Кейде керісінше.",
      intro: "Алматыдағы ҚБТУ-да Information Systems мамандығы бойынша 3-курста оқимын. SOC-талдаушы болып жұмыс істеймін — күдікті логтарды оқу шынымен менің жұмысым — және веб-қосымшаларды бұзуды (әрі түзетуді) үйреніп жүрмін.",
      cta1: "Инцидент есебін ашу",
      cta2: "Тикет ашу"
    },
    terminal: [
      ["whoami", "nurik — студент, SOC-талдаушы, кәсіби үкі"],
      ["uptime", "кеше 08:00-ден бері · кофе 73%"],
      ["cat goals.txt", "веб-пентест → баг-баунти → ұйқы (бір күні)"],
      ["sudo sleep", "Рұқсат жоқ: ауысым жүріп жатыр"]
    ],
    status: {
      title: "Қазіргі статус",
      time: "Алматы уақыты",
      doing: "Мүмкін",
      night: "таңғы 4-те логтарды оқып отыр",
      morning: "оятқышпен күресіп жатыр",
      day: "сабақта немесе ауысымда (кейде екеуінде бірден)",
      evening: "қолында кофе, бірдеңені дебаг жасап отыр",
      coffee: "Кофе деңгейі",
      refill: "Кофе құю ☕",
      sleep: "Ұйқы қарызы",
      sleepValue: "404: табылмады"
    },
    ticker: [
      "[LOW] Кофе қоры 30%-дан төмен",
      "[INFO] «nurik» қолданушысы 08:00-де кірді. Әлі шыққан жоқ.",
      "[MEDIUM] Күдікті белсенділік: демалыс күні оқу",
      "[HIGH] Жақын маңда дедлайн анықталды",
      "[FALSE POSITIVE] «Ол ұйықтап жатыр»"
    ],
    sections: {
      education: { title: "Білім және жұмыс", sub: "Оқыту деректері қайдан келді" },
      learning: { title: "Пәндер мен оқу", sub: "Мен оқып жүрген нәрселердің логтары" },
      projects: { title: "Жобалар", sub: "Дағдылардың дәлелі (эксплойттар қоса берілмейді)" },
      life: { title: "Сабақтан тыс", sub: "Қауіп деңгейі төмен, қызығы көп" },
      plans: { title: "Болашақ жоспарлар", sub: "Жол картасы (кофенің болуына байланысты)" },
      contact: { title: "Байланыс", sub: "Тикет ашыңыз — тез қараймын" }
    },
    education: [
      {
        title: "ҚБТУ — Қазақстан-Британ техникалық университеті",
        meta: "Алматы · 2024 — қазір",
        text: "Бакалавриат, Information Systems, 3-курс. Қауіпсіздік, бағдарламалық қамтамасыз етуді әзірлеу және түнгі зертханалық жұмыстар өте көп."
      },
      {
        title: "Мектеп",
        meta: "TODO: мектеп атауы · жылдар",
        text: "TODO: мектеп туралы бір жол."
      }
    ],
    work: {
      title: "SOC-талдаушы — KMF",
      meta: "2026 жылдың тамызынан бері",
      text: "Алерттерді бақылаймын, инциденттерді талдаймын және нағыз қауіпті шуылдан ажыратуды үйренемін.",
      cycleLabel: "Менің ауысым кестем",
      day: "Күндіз 08–20", night: "Түн", off: "Демалыс"
    },
    learning: {
      statusNow: "оқып жатырмын",
      items: [
        { title: "Ethical Hacking (INFS 4139)", text: "Зертханалық жұмыстар: Bettercap арқылы MITM, OWASP веб-шабуылдары, WPA2, Android және IoT қауіпсіздігі. Тек оқшауланған зертханада." },
        { title: "Software Engineering", text: "Талаптар, жобалау, UML, тестілеу және іске қосу. Бұл сайт — осы пән бойынша менің TSIS жобам." },
        { title: "Cisco NetAcad — Cybersecurity Essentials 2", text: "Желі қауіпсіздігі, жиі кездесетін қауіптер және қорғаушылардың оларға қалай әрекет ететіні." },
        { title: "Soft Skills in English", text: "Ағылшынша презентация, талқылау және дәлелдеу — алерттерді адамдарға түсіндіру үшін пайдалы." }
      ]
    },
    projects: [
      { title: "KazKor Check", tags: ["Angular", "MVP", "Хакатон"], text: "Nunchi хакатонына (АКНЦ) арналған MVP: корей косметикасы бойынша мәмілелерді тексеру — сатып алушыларға тегін, сатушыларға ақылы тексеру. MVP фронтендін мен жасадым. Командамыз жартылай финалға жетті." },
      { title: "Студенттік банк жүйесі", tags: ["Тимлид", "Backend"], text: "Банк жүйесін жасап жатқан студенттік команданы басқарамын: жоспарлау, тапсырмаларды бөлу және жұмыстың тоқтамауын қадағалау." },
      { title: "Осы сайт", tags: ["HTML", "CSS", "JavaScript", "ЖИ көмегімен"], text: "ЖИ-ассистентпен vibe coding арқылы жасалды, содан кейін өзім тексеріп, тестілеп, жарияладым. Үш тіл, екі ауысым (тақырып), бірде-бір трекер жоқ." }
    ],
    life: {
      achTitle: "Белсенділік және жетістіктер",
      hobTitle: "Хоббилер",
      achievements: [
        "ҚБТУ студенттік сенатының мүшесі",
        "Web3 Club KBTU негізін қалаушы және жетекшісі",
        "Nunchi хакатонының жартылай финалисі",
        "Күндізгі оқумен қатар SOC-талдаушы болып жұмысқа орналастым"
      ],
      hobbies: [
        "Бейнеойындар — және олардың артындағы нақты тарих (Kingdom Come, Assassin's Creed, Ghost of Tsushima)",
        "Ғылыми-көпшілік контент",
        "ЖИ және жаңа технологиялар",
        "Өз Telegram-арнамды жүргіземін"
      ]
    },
    plans: [
      { when: "Қазір", text: "Веб-пентестке кірісу: OWASP Top 10, практикалық зертханалар және алғашқы баг-баунти есебім." },
      { when: "Бұл да қазір", text: "SOC-та өсу: қауіптерді сұрыптау, Windows және Linux хосттарында тергеу, threat hunting." },
      { when: "Кейін", text: "ҚБТУ-ды бітіру, арнамды YouTube-қа дейін өсіру және, мүмкін, стартап құру." }
    ],
    contact: {
      note: "GitHub немесе Telegram арқылы жазыңыз. Мұнда телефон мен мекенжай жоқ — бұл қауіпсіздік маманының сайты ғой.",
      privacyTitle: "Құпиялылық",
      privacy: "Cookie, аналитика және трекерлер жоқ. Тіл мен тақырып таңдауыңыз тек браузеріңізде (localStorage) сақталады. Мен тек бөлісуге дайын ақпаратты жариялаймын: телефон, мекенжай, бағалар мен құжаттар жоқ."
    },
    footer: {
      made: "ЖИ-мен vibe coding арқылы жасалды, адам тексерді (ұйықтамаған болса керек).",
      hint: "сс: ↑ ↑ ↓ ↓ ← → ← → B A"
    }
  }
};

/* Links are language-independent. Telegram is filled in once the channel URL is confirmed. */
window.SITE_LINKS = [
  { label: "GitHub", handle: "@Xomychidze", url: "https://github.com/Xomychidze" },
  { label: "Telegram", handle: "TODO: channel", url: "" }
];
