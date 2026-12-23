window.BARNABY_SVG_HTML = `<svg viewBox="0 0 80 80" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="42" r="34" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
  <polygon points="16,28 22,8 34,24" fill="#EA580C" stroke="#9A3412" stroke-width="2.5"/>
  <polygon points="64,28 58,8 46,24" fill="#EA580C" stroke="#9A3412" stroke-width="2.5"/>
  <polygon points="19,25 23,13 31,24" fill="#FDE68A"/>
  <polygon points="61,25 57,13 49,24" fill="#FDE68A"/>
  <ellipse cx="40" cy="45" rx="24" ry="21" fill="#F97316" stroke="#9A3412" stroke-width="2.5"/>
  <path d="M18 46 C26 62, 54 62, 62 46 C55 42, 48 48, 40 48 C32 48, 25 42, 18 46 Z" fill="#FFFBEB"/>
  <circle cx="31" cy="39" r="4.2" fill="#1E293B"/>
  <circle cx="49" cy="39" r="4.2" fill="#1E293B"/>
  <circle cx="32.2" cy="37.8" r="1.4" fill="#FFFFFF"/>
  <circle cx="50.2" cy="37.8" r="1.4" fill="#FFFFFF"/>
  <circle cx="49" cy="39" r="8" stroke="#D97706" stroke-width="2" fill="rgba(254,243,199,0.2)"/>
  <ellipse cx="40" cy="47" rx="4.5" ry="3.2" fill="#1E293B"/>
  <path d="M35 53 Q40 57 45 53" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
  <polygon points="40,6 16,15 40,24 64,15" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
  <path d="M58 17 L62 29" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;
// =========================================================================
// 1. EXPANDED OXFORD ENGLISH FILE B1–B1+ CURRICULUM (DEFAULT LESSONS + CUSTOM CMS)
// =========================================================================
const DEFAULT_LESSONS = [
  {
    id: "1A",
    unit: "Unit 1A",
    fileGroup: "File 1–2: Present, Future & Experiences",
    title: "Present Simple & Continuous; Action vs Non-Action Verbs",
    cefr: "CEFR B1",
    category: "Grammar & Food Vocabulary",
    xpReward: 50,
    estTime: "15 мин",
    youtubeId: "7dvV6oPbRxE",
    youtubeUrl: "https://www.youtube.com/watch?v=7dvV6oPbRxE",
    youtubeTitle: "Present Simple and Present Continuous Tenses — Oxford Online English",
    summary: "Разбираем разницу между регулярными фактами, процессами прямо сейчас и глаголами состояния (non-action / stative verbs), которые не употребляются в Continuous.",
    rules: [
      {
        heading: "1. Present Simple vs Present Continuous",
        body: "Используйте Present Simple для постоянных ситуаций, привычек и расписаний (usually, always, every day). Используйте Present Continuous (am/is/are + V-ing) для действий в момент речи или во временном периоде вокруг настоящего (now, at the moment, this week)."
      },
      {
        heading: "2. Action vs Non-Action (Stative) Verbs",
        body: "Глаголы состояния (agree, believe, belong, depend, forget, hate, know, like, love, matter, mean, need, prefer, realize, remember, seem, want) описывают состояния и чувства — они используются ТОЛЬКО в Present Simple."
      },
      {
        heading: "3. Глаголы с двойным значением (have, think, see, look)",
        body: "'I have a car' (владение = Simple) vs 'I am having dinner' (действие = Continuous). 'I think you're right' (мнение = Simple) vs 'What are you thinking about?' (процесс мысли = Continuous)."
      }
    ],
    examples: [
      { en: "We usually eat out on Fridays, but tonight we are cooking at home.", ru: "Обычно по пятницам мы едим вне дома, но сегодня готовим дома.", tag: "Contrast" },
      { en: "I don't believe you right now. You need to tell the truth.", ru: "Я тебе сейчас не верю (believe и need — non-action verbs).", tag: "Non-Action" },
      { en: "She is having a shower at the moment.", ru: "Она сейчас принимает душ (have a shower = действие).", tag: "Dual Verb" }
    ],
    vocab: [
      { word: "cut down on", pron: "/kʌt daʊn ɒn/", meaning: "сократить потребление (сахара, кофе)" },
      { word: "eat out", pron: "/iːt aʊt/", meaning: "питаться вне дома (в ресторане)" },
      { word: "takeaway food", pron: "/ˈteɪkəweɪ fuːd/", meaning: "еда навынос" },
      { word: "wholemeal bread", pron: "/ˈhəʊlmiːl bred/", meaning: "цельнозерновой хлеб" }
    ],
    quiz: [
      {
        q: "Выбери правильную форму по правилу Oxford 1A: «Sorry, I can't talk right now — I ___ dinner with my family.»",
        options: ["have", "am having", "having", "has"],
        correct: "am having",
        explain: "В выражении 'have dinner' глагол have означает процесс/действие, поэтому в момент речи используем Present Continuous."
      },
      {
        q: "Какое предложение грамматически ВЕРНОЕ?",
        options: [
          "I am needing a new laptop this week.",
          "She isn't knowing the answer.",
          "What are you thinking about right now?",
          "This bag is belonging to Sarah."
        ],
        correct: "What are you thinking about right now?",
        explain: "Need, know и belong — stative verbs. Think в значении «обдумывать» — активное действие."
      },
      {
        q: "Дополни диалог: «A: What ___ your brother do? B: He's an architect, but he ___ working at the moment.»",
        options: ["does / isn't", "is / doesn't", "do / isn't", "does / doesn't"],
        correct: "does / isn't",
        explain: "Постоянная профессия — Present Simple (What does he do?), временная ситуация сейчас — Present Continuous (isn't working)."
      }
    ]
  },
  {
    id: "1B",
    unit: "Unit 1B",
    fileGroup: "File 1–2: Present, Future & Experiences",
    title: "Future Forms: Present Continuous, Be Going To, Will / Shall",
    cefr: "CEFR B1",
    category: "Future & Family",
    xpReward: 55,
    estTime: "18 мин",
    youtubeId: "UISiuiPd_FY",
    youtubeUrl: "https://www.youtube.com/watch?v=UISiuiPd_FY",
    youtubeTitle: "Will vs Be Going To vs Present Continuous — Future Forms",
    summary: "Как выбирать между 4 способами выразить будущее: договорённости, планы, очевидные прогнозы, спонтанные решения и предложения с Shall.",
    rules: [
      {
        heading: "1. Be going to + Infinitive (Планы и очевидные прогнозы)",
        body: "Используем для намерений (решение уже принято: I'm going to buy a car) и прогнозов с видимыми признаками (Look at those clouds! It's going to rain)."
      },
      {
        heading: "2. Present Continuous (Подтверждённые личные договорённости)",
        body: "Для встреч в ежедневнике с указанием времени/места: 'I'm meeting Jane at 6:00 PM', 'We're getting married in October'."
      },
      {
        heading: "3. Will / Won't и Shall I / Shall we...?",
        body: "Will — для спонтанных решений (I'll answer the phone!), обещаний и предложений. В вопросах-предложениях от 1-го лица (I / we) используем SHALL: 'Shall I carry your bag?', 'Shall we eat out tonight?'."
      }
    ],
    examples: [
      { en: "I'm seeing the dentist tomorrow at 10:30 AM.", ru: "Я иду к стоматологу завтра в 10:30 (запись подтверждена).", tag: "Arrangement" },
      { en: "Your bag looks heavy. Shall I carry it for you?", ru: "Твоя сумка выглядит тяжёлой. Давай я её понесу? (Предложение с I -> Shall I).", tag: "Offer (Shall)" },
      { en: "A: There's no milk. B: Don't worry, I'll buy some now.", ru: "Мгновенное решение в разговоре -> Will.", tag: "Instant Decision" }
    ],
    vocab: [
      { word: "extended family", pron: "/ɪkˌstendɪd ˈfæməli/", meaning: "большая семья со всеми родственниками" },
      { word: "only child", pron: "/ˌəʊnli ˈtʃaɪld/", meaning: "единственный ребёнок в семье" },
      { word: "sibling", pron: "/ˈsɪblɪŋ/", meaning: "родной брат или сестра" },
      { word: "get on well with", pron: "/ɡet ɒn wel wɪð/", meaning: "отлично ладить с кем-либо" }
    ],
    quiz: [
      {
        q: "«The phone is ringing! — Okay, I ___ answer it.»",
        options: ["am going to", "will", "am answering", "shall"],
        correct: "will",
        explain: "Спонтанное решение, принятое в секунду разговора, передаётся через will."
      },
      {
        q: "Как правильно предложить помощь по стандарту Oxford British English: «___ I open the window?»",
        options: ["Will", "Do", "Shall", "Are"],
        correct: "Shall",
        explain: "В вопросах-предложениях с I и we используется Shall I...? / Shall we...?"
      },
      {
        q: "«Look at the traffic! We ___ late for the flight.»",
        options: ["are going to be", "will be", "shall be", "are being"],
        correct: "are going to be",
        explain: "Прогноз на основе очевидного факта перед глазами (Look at the traffic!) строится через be going to."
      }
    ]
  },
  {
    id: "2A",
    unit: "Unit 2A",
    fileGroup: "File 1–2: Present, Future & Experiences",
    title: "Present Perfect vs Past Simple (Money & Experiences)",
    cefr: "CEFR B1",
    category: "Core Grammar",
    xpReward: 60,
    estTime: "20 мин",
    youtubeId: "zBzUJlOo930",
    youtubeUrl: "https://www.youtube.com/watch?v=zBzUJlOo930",
    youtubeTitle: "Present Perfect Verb Tense — Oxford Online English",
    summary: "Ключевое различие B1: когда важно точное время в прошлом (Past Simple), а когда жизненный опыт или результат сейчас (Present Perfect).",
    rules: [
      {
        heading: "1. Present Perfect (have/has + V3) — Опыт и результат в настоящем",
        body: "Используем для жизненного опыта без указания даты (I've been to London twice) и недавних действий с результатом сейчас (I've just lost my keys). Маркеры: ever, never, just, already, yet, recently."
      },
      {
        heading: "2. Past Simple (V2 / did) — Завершённое прошлое с точным временем",
        body: "Если есть вопрос 'When?' или маркер прошлого (yesterday, last night, in 2020, two days ago), обязательно используем Past Simple: 'I saw him yesterday'."
      },
      {
        heading: "3. Been to vs Gone to",
        body: "'He has been to Paris' = съездил и уже вернулся. 'He has gone to Paris' = уехал и сейчас находится там."
      }
    ],
    examples: [
      { en: "I've bought a new jacket! — Where did you buy it?", ru: "Новость (Present Perfect) -> Детали с вопросом Where/When (Past Simple).", tag: "Tense Shift" },
      { en: "Have you finished your report yet? — Yes, I've just sent it.", ru: "Yet в вопросах/отрицаниях в конце, just перед смысловым глаголом.", tag: "Just / Yet" },
      { en: "Where's Tom? — He's gone to the bank.", ru: "Он ушёл в банк и ещё не вернулся (has gone to).", tag: "Been vs Gone" }
    ],
    vocab: [
      { word: "afford", pron: "/əˈfɔːd/", meaning: "позволить себе финансово" },
      { word: "borrow from / lend to", pron: "/ˈbɒrəʊ / lend/", meaning: "занимать у (from) / одалживать кому-то (to)" },
      { word: "charge", pron: "/tʃɑːdʒ/", meaning: "брать плату за услугу" },
      { word: "mortgage", pron: "/ˈmɔːɡɪdʒ/", meaning: "ипотечный кредит" }
    ],
    quiz: [
      {
        q: "Исправь частую ошибку: «I ___ him at the conference two days ago.»",
        options: ["have seen", "saw", "had seen", "have saw"],
        correct: "saw",
        explain: "С маркером точного времени в прошлом (two days ago) всегда используется Past Simple."
      },
      {
        q: "«Anna isn't at the office today. She has ___ to Madrid for a conference.»",
        options: ["been", "gone", "went", "being"],
        correct: "gone",
        explain: "Анна всё ещё в Мадриде (её нет в офисе), поэтому has gone to."
      },
      {
        q: "«Can I borrow £20 ___ you until tomorrow?»",
        options: ["to", "from", "of", "on"],
        correct: "from",
        explain: "Borrow FROM somebody (занять у кого-то), lend TO somebody (одолжить кому-то)."
      }
    ]
  },
  {
    id: "2B",
    unit: "Unit 2B",
    fileGroup: "File 1–2: Present, Future & Experiences",
    title: "Present Perfect Simple vs Present Perfect Continuous",
    cefr: "CEFR B1",
    category: "Aspect & Duration",
    xpReward: 65,
    estTime: "20 мин",
    youtubeId: "Gyur6S_H9vE",
    youtubeUrl: "https://www.youtube.com/watch?v=Gyur6S_H9vE",
    youtubeTitle: "Present Perfect Simple & Continuous — Oxford English Now",
    summary: "Как сказать о действии, которое началось в прошлом и продолжается до сих пор (How long have you been learning English?), и когда важен процесс vs количество.",
    rules: [
      {
        heading: "1. Present Perfect Continuous (have/has been + V-ing) с FOR и SINCE",
        body: "Для длительных действий, начавшихся в прошлом и продолжающихся сейчас: 'I have been waiting for twenty minutes', 'She has been working here since May'."
      },
      {
        heading: "2. Фокус на процессе vs Фокус на завершённом количестве",
        body: "Continuous подчёркивает длительность или недавний процесс с видимым следом (I've been painting the kitchen). Simple подчёркивает завершённый результат и точное число (I've written three emails this morning)."
      },
      {
        heading: "3. Non-action verbs только в Present Perfect Simple",
        body: "С глаголами состояния (know, have, be, like) даже с for и since используем Simple: 'I've known Alex for ten years'."
      }
    ],
    examples: [
      { en: "How long have you been learning English?", ru: "Как давно ты учишь английский? (Процесс продолжается -> Continuous).", tag: "Duration" },
      { en: "I've known my best friend since primary school.", ru: "Know — глагол состояния, поэтому только Present Perfect Simple.", tag: "Stative Rule" },
      { en: "She has been cooking all afternoon — she has made three cakes!", ru: "Процесс (has been cooking) vs количественный итог (has made three cakes).", tag: "Process vs Quantity" }
    ],
    vocab: [
      { word: "filthy", pron: "/ˈfɪlθi/", meaning: "очень грязный (extreme adjective от dirty)" },
      { word: "exhausted", pron: "/ɪɡˈzɔːstɪd/", meaning: "совершенно измотанный (very tired)" },
      { word: "freezing", pron: "/ˈfriːzɪŋ/", meaning: "ледяной / очень холодный (very cold)" },
      { word: "terrified", pron: "/ˈterɪfaɪd/", meaning: "в ужасе (very afraid)" }
    ],
    quiz: [
      {
        q: "Выбери правильную форму: «We ___ each other since we were at university.»",
        options: ["have been knowing", "have known", "knew", "are knowing"],
        correct: "have known",
        explain: "Глагол know — stative verb (состояние), он не употребляется в Continuous даже с предлогом since."
      },
      {
        q: "Где акцент сделан на точном количестве завершённых действий?",
        options: [
          "I have been writing emails all morning.",
          "I have written six emails this morning.",
          "I have been reading this book for a week.",
          "How long have you been waiting?"
        ],
        correct: "I have written six emails this morning.",
        explain: "Когда указано точное количество (six emails), используется Present Perfect Simple."
      },
      {
        q: "Какое слово усиливает extreme adjectives (exhausted, freezing, filthy)?",
        options: ["very", "absolutely", "a bit", "more"],
        correct: "absolutely",
        explain: "С предельными прилагательными (extreme adjectives) используем 'absolutely' / 'completely' / 'really'."
      }
    ]
  },
  {
    id: "3A",
    unit: "Unit 3A",
    fileGroup: "File 3–4: Comparisons, Articles & Modals",
    title: "Comparatives & Superlatives (Transport & Cities)",
    cefr: "CEFR B1",
    category: "Grammar & Idioms",
    xpReward: 55,
    estTime: "15 мин",
    youtubeId: "uFpEp83Vh3k",
    youtubeUrl: "https://www.youtube.com/watch?v=uFpEp83Vh3k",
    youtubeTitle: "Oxford English Grammar Comparison & Structures",
    summary: "Продвинутые конструкции сравнения: much / a bit faster, (not) as...as, the same as и превосходная степень с Present Perfect + ever.",
    rules: [
      {
        heading: "1. Модификаторы сравнительной степени",
        body: "Для усиления разницы перед сравнительной степенью ставим much / a lot / far (намного), а для смягчения — a bit / a little / slightly (немного): 'The train is much faster than the coach'."
      },
      {
        heading: "2. Конструкции равенства: (not) as + adj/adv + as и the same as",
        body: "'The bus isn't as expensive as the train'. 'Your bag is the same colour as mine'."
      },
      {
        heading: "3. Superlatives + Present Perfect + ever",
        body: "После превосходной степени часто идёт 'I've ever + V3': 'It's the best film I've ever seen'."
      }
    ],
    examples: [
      { en: "Cycling in rush hour is much quicker than driving.", ru: "На велосипеде в час пик намного быстрее, чем на машине.", tag: "Modifier" },
      { en: "This laptop is just as powerful as the more expensive one.", ru: "Этот ноутбук такой же мощный, как и более дорогой.", tag: "As...As" },
      { en: "That was the most difficult exam I've ever taken!", ru: "Превосходная степень + Present Perfect + ever.", tag: "Superlative" }
    ],
    vocab: [
      { word: "rush hour", pron: "/ˈrʌʃ aʊə/", meaning: "час пик" },
      { word: "cycle lane", pron: "/ˈsaɪkl leɪn/", meaning: "велосипедная дорожка" },
      { word: "pedestrian area", pron: "/pəˈdestriən ˈeəriə/", meaning: "пешеходная зона" },
      { word: "speed limit", pron: "/ˈspiːd lɪmɪt/", meaning: "ограничение скорости" }
    ],
    quiz: [
      {
        q: "«Today's test was ___ harder than last week's.»",
        options: ["more", "much", "very", "as"],
        correct: "much",
        explain: "Перед сравнительной степенью (harder) используем much / a lot / a bit, но никогда не very."
      },
      {
        q: "«My new flat isn't as big ___ my old house.»",
        options: ["than", "as", "like", "from"],
        correct: "as",
        explain: "Конструкция сравнения равенства/неравенства: (not) as ... as."
      },
      {
        q: "«His car is the same model ___ mine.»",
        options: ["than", "as", "like", "with"],
        correct: "as",
        explain: "С выражением 'the same' всегда используется союз 'as' (the same ... as)."
      }
    ]
  },
  {
    id: "3B",
    unit: "Unit 3B",
    fileGroup: "File 3–4: Comparisons, Articles & Modals",
    title: "Articles: A / An, The, or Zero Article (—)",
    cefr: "CEFR B1",
    category: "Articles & Prepositions",
    xpReward: 60,
    estTime: "18 мин",
    youtubeId: "0djfJqWhnpY",
    youtubeUrl: "https://www.youtube.com/watch?v=0djfJqWhnpY",
    youtubeTitle: "Oxford English Grammar Rules & Articles in Context",
    summary: "Системные правила артиклей Oxford B1: когда нужен The, когда A/An с профессиями и когда артикль вообще не ставится при обобщениях.",
    rules: [
      {
        heading: "1. Неопределённый артикль A / An",
        body: "Используем с исчисляемыми существительными в ед. числе при первом упоминании, после there is, с профессиями (She's a lawyer) и в восклицаниях (What a lovely day!)."
      },
      {
        heading: "2. Определённый артикль THE",
        body: "Когда предмет уже упоминался или понятен из ситуации (Close the door), когда он единственный (the sun, the moon), с превосходной степенью (the best) и с местами досуга (go to the cinema / the theatre / the gym)."
      },
      {
        heading: "3. Нулевой артикль (Zero Article —)",
        body: "НЕ ставим артикль, когда говорим о вещах или людях ВООБЩЕ во мн. числе или с неисчисляемыми (Women talk more than men; Love is more important than money), а также в устойчивых выражениях go home, go to work, go to school, go to bed, by car/train."
      }
    ],
    examples: [
      { en: "I saw a dog in the garden. The dog was barking loudly.", ru: "Первое упоминание (a dog) -> повторное упоминание того же пса (the dog).", tag: "First vs Second" },
      { en: "Dogs make great companions, and life is better with pets.", ru: "Обобщение (собаки вообще, жизнь вообще) -> без артикля.", tag: "Generalization" },
      { en: "My sister goes to university by bus and comes home at 6 PM.", ru: "Устойчивые сочетания: to university, by bus, come home — без артикля.", tag: "Fixed Phrases" }
    ],
    vocab: [
      { word: "depend on", pron: "/dɪˈpend ɒn/", meaning: "зависеть от" },
      { word: "spend money on", pron: "/spend ˈmʌni ɒn/", meaning: "тратить деньги на" },
      { word: "apologize to sb for sth", pron: "/əˈpɒlədʒaɪz/", meaning: "извиняться перед кем-то за что-то" },
      { word: "fed up with", pron: "/fed ʌp wɪð/", meaning: "сыт по горло чем-либо" }
    ],
    quiz: [
      {
        q: "Выбери правильные артикли: «___ money doesn't always bring ___ happiness.»",
        options: ["The / the", "— / —", "A / a", "The / —"],
        correct: "— / —",
        explain: "Абстрактные неисчисляемые существительные в общем смысле употребляются без артикля."
      },
      {
        q: "«What time do you usually finish ___ work and go ___ home?»",
        options: ["the / to", "— / —", "a / the", "the / —"],
        correct: "— / —",
        explain: "В устойчивых выражениях finish work, go to work, go home артикли и предлог to не ставятся."
      },
      {
        q: "Выбери верный предлог из таблицы Oxford 3B: «I'm really fed up ___ this rainy weather!»",
        options: ["of", "with", "about", "at"],
        correct: "with",
        explain: "Устойчивое сочетание прилагательного с предлогом: be fed up WITH something."
      }
    ]
  },
  {
    id: "4A",
    unit: "Unit 4A",
    fileGroup: "File 3–4: Comparisons, Articles & Modals",
    title: "Modals of Obligation & Ability: Must, Have to, Should, Be able to",
    cefr: "CEFR B1",
    category: "Modal Verbs",
    xpReward: 65,
    estTime: "20 мин",
    youtubeId: "POFfLs0Uaio",
    youtubeUrl: "https://www.youtube.com/watch?v=POFfLs0Uaio",
    youtubeTitle: "Modal Verbs — Must, Have to and Should (Oxford Online English)",
    summary: "Критические отличия между строгим запретом (mustn't) и отсутствием необходимости (don't have to), плюс замена can на be able to во всех временах.",
    rules: [
      {
        heading: "1. Have to vs Must и ловушка Mustn't vs Don't have to",
        body: "В утверждениях must и have to близки по смыслу (обязанность), а в прошлом всегда HAD TO. В отрицаниях: 'mustn't' = СТРОГИЙ ЗАПРЕТ (нельзя), а 'don't have to' = НЕТ НЕОБХОДИМОСТИ (не обязательно)."
      },
      {
        heading: "2. Should / Shouldn't и Ought to",
        body: "Используются для совета и рекомендации: 'You should back up your files' = 'You ought to back up your files'."
      },
      {
        heading: "3. Can, Could и Be able to (Способность во всех временах)",
        body: "У глагола can есть только настоящее (can) и прошедшее (could). Для Present Perfect, Future, Infinitive и Gerund используем BE ABLE TO: 'I haven't been able to sleep recently', 'You'll be able to speak fluent English soon'."
      }
    ],
    examples: [
      { en: "You mustn't touch that wire — it's dangerous!", ru: "Строгий запрет -> mustn't.", tag: "Prohibition" },
      { en: "You don't have to wear a tie on Fridays, it's casual day.", ru: "Нет необходимости -> don't have to.", tag: "No Obligation" },
      { en: "I love being able to work from home twice a week.", ru: "После глагола love нужен герундий (-ing) -> being able to.", tag: "Be Able To" }
    ],
    vocab: [
      { word: "put phone on silent", pron: "/pʊt ɒn ˈsaɪlənt/", meaning: "перевести телефон в беззвучный режим" },
      { word: "hang up", pron: "/hæŋ ʌp/", meaning: "повесить трубку" },
      { word: "cut off", pron: "/kʌt ɒf/", meaning: "прервать связь (we were cut off)" },
      { word: "frustrated vs frustrating", pron: "/frʌˈstreɪtɪd/", meaning: "-ed (чувство человека) vs -ing (причина эмоции)" }
    ],
    quiz: [
      {
        q: "«Entrance to the museum is free on Sundays. You ___ pay anything.»",
        options: ["mustn't", "don't have to", "shouldn't", "can't"],
        correct: "don't have to",
        explain: "Платить не обязательно (нет необходимости) -> don't have to."
      },
      {
        q: "Почему нельзя сказать «I will can come tomorrow» и как правильно?",
        options: [
          "I will be able to come tomorrow.",
          "I will could come tomorrow.",
          "I can to come tomorrow.",
          "I am able come tomorrow."
        ],
        correct: "I will be able to come tomorrow.",
        explain: "После модального глагола will нельзя поставить can — используем конструкцию will be able to + V1."
      },
      {
        q: "Выбери правильное прилагательное (-ed или -ing): «The instructions were really ___, so I felt very ___.»",
        options: [
          "confusing / confused",
          "confused / confusing",
          "confusing / confusing",
          "confused / confused"
        ],
        correct: "confusing / confused",
        explain: "Инструкции вызывают путаницу (confusing), а человек испытывает чувство (confused)."
      }
    ]
  },
  {
    id: "5A",
    unit: "Unit 5A",
    fileGroup: "File 5–6: Narrative Tenses, Habits & Passive",
    title: "Narrative Tenses: Past Simple, Past Continuous, Past Perfect",
    cefr: "CEFR B1",
    category: "Storytelling & Sport",
    xpReward: 70,
    estTime: "22 мин",
    youtubeId: "iKi4Jy6r-0s",
    youtubeUrl: "https://www.youtube.com/watch?v=iKi4Jy6r-0s",
    youtubeTitle: "How to Use the Past Perfect & Narrative Tenses — Oxford Online English",
    summary: "Как рассказывать истории по-английски: цепочка событий (Past Simple), фоновая сцена (Past Continuous) и предпрошедшее действие (Past Perfect).",
    rules: [
      {
        heading: "1. Past Simple vs Past Continuous",
        body: "Past Simple — последовательные завершённые действия в рассказе (I arrived, checked in, and went to my room). Past Continuous (was/were + V-ing) — длительный фон в конкретный момент прошлого или прерванное действие: 'When they arrived, it was raining heavily'."
      },
      {
        heading: "2. Past Perfect (had + V3) — «Прошлое до прошлого»",
        body: "Используем, когда в рассказе о прошлом нужно вернуться ещё раньше назад и показать действие, которое завершилось ДО основного момента рассказа: 'When we got to the stadium, the match had already started'."
      }
    ],
    examples: [
      { en: "The sun was shining when we set off.", ru: "Описание фоновой атмосферы истории (Past Continuous) + начало действия (Past Simple).", tag: "Background" },
      { en: "I couldn't get into my flat because I had forgotten my keys at work.", ru: "Забыл ключи РАНЬШЕ (had forgotten), чем не смог войти (couldn't).", tag: "Past Perfect" },
      { en: "While the referee was looking the other way, the player scored.", ru: "Длительный процесс (was looking) прерван коротким событием (scored).", tag: "Interrupted" }
    ],
    vocab: [
      { word: "warm up", pron: "/wɔːm ʌp/", meaning: "разминаться перед тренировкой/матчем" },
      { word: "get injured", pron: "/ɡet ˈɪndʒəd/", meaning: "получить травму" },
      { word: "be sent off", pron: "/bi sent ɒf/", meaning: "быть удалённым с поля (красная карточка)" },
      { word: "beat vs win", pron: "/biːt / wɪn/", meaning: "beat a team (победить соперника) vs win a match/medal" }
    ],
    quiz: [
      {
        q: "«When we arrived at the cinema, the film ___ already ___.»",
        options: ["was / starting", "had / started", "has / started", "did / start"],
        correct: "had / started",
        explain: "Фильм начался ДО того, как мы пришли в кинотеатр (предпрошедшее действие -> Past Perfect: had started)."
      },
      {
        q: "«I ___ fast when the police officer stopped me.»",
        options: ["drove", "was driving", "had driven", "have been driving"],
        correct: "was driving",
        explain: "Длительное действие в процессе (was driving), которое было прервано коротким действием (stopped)."
      },
      {
        q: "Выбери правильный глагол по словарю Oxford 5A (Sport): «Arsenal ___ Chelsea 2–0 in yesterday's final.»",
        options: ["won", "beat", "gained", "scored"],
        correct: "beat",
        explain: "С названием команды-соперника всегда используется глагол BEAT (beat a team). Win используется с матчем или трофеем."
      }
    ]
  },
  {
    id: "5B",
    unit: "Unit 5B",
    fileGroup: "File 5–6: Narrative Tenses, Habits & Passive",
    title: "Past Habits: Used to, Didn't use to, Would, Be/Get used to",
    cefr: "CEFR B1",
    category: "Past & Habits",
    xpReward: 70,
    estTime: "22 мин",
    youtubeId: "tRq2X37Ax28",
    youtubeUrl: "https://www.youtube.com/watch?v=tRq2X37Ax28",
    youtubeTitle: "USED TO, WOULD, GET USED TO & BE USED TO — Oxford English Now",
    summary: "Привычки и состояния в прошлом (used to vs would) и привыкание к чему-то в настоящем (be used to / get used to + V-ing).",
    rules: [
      {
        heading: "1. Used to / Didn't use to + Infinitive",
        body: "Для привычек И состояний в прошлом, которые изменились: 'I used to have long hair', 'Did you use to play tennis?'. В вопросах и отрицаниях с did пишем 'use to' без -d."
      },
      {
        heading: "2. Would + Infinitive (Только повторяющиеся действия!)",
        body: "Would заменяет used to ТОЛЬКО с динамическими глаголами действия (Every summer we would swim in the lake). С глаголами состояния (live, be, have, know, like) использовать would НЕЛЬЗЯ!"
      },
      {
        heading: "3. Be used to / Get used to + Noun / V-ing",
        body: "'Be used to doing' = иметь привычку сейчас. 'Get used to doing' = быть в процессе привыкания к новому (I'm getting used to waking up early)."
      }
    ],
    examples: [
      { en: "We used to live in Leeds, but we moved to Bristol.", ru: "Live — состояние, поэтому только used to live (не would live).", tag: "State in Past" },
      { en: "My grandmother would bake fresh bread every Sunday morning.", ru: "Повторяющееся действие в прошлом -> можно would или used to.", tag: "Action Habit" },
      { en: "I still haven't got used to driving on the left.", ru: "После get used to всегда идёт существительное или герундий (-ing).", tag: "Get Used To" }
    ],
    vocab: [
      { word: "close friend", pron: "/kləʊs frend/", meaning: "близкий друг" },
      { word: "keep in touch", pron: "/kiːp ɪn tʌtʃ/", meaning: "поддерживать связь" },
      { word: "lose touch with", pron: "/luːz tʌtʃ wɪð/", meaning: "потерять связь с кем-либо" },
      { word: "have a lot in common", pron: "/hæv ə lɒt ɪn ˈkɒmən/", meaning: "иметь много общего" }
    ],
    quiz: [
      {
        q: "В каком предложении НЕЛЬЗЯ использовать 'would'?",
        options: [
          "Every Sunday we ___ visit our grandparents.",
          "I ___ be very shy when I was at primary school.",
          "My dad ___ read us a story every night.",
          "In summer we ___ go camping."
        ],
        correct: "I ___ be very shy when I was at primary school.",
        explain: "Be shy — состояние, а не повторяющееся динамическое действие. Используем только 'used to be'."
      },
      {
        q: "«I moved to London last month, so I'm still not used to ___ on the left.»",
        options: ["drive", "driving", "drove", "be driving"],
        correct: "driving",
        explain: "В конструкции 'be/get used to' частица to — предлог, после которого требуется герундий (driving)."
      },
      {
        q: "«She ___ like coffee, but now she drinks two cups a day.»",
        options: ["didn't used to", "didn't use to", "wouldn't", "not used to"],
        correct: "didn't use to",
        explain: "После didn't пишется начальная форма глагола без d: didn't use to."
      }
    ]
  },
  {
    id: "6A",
    unit: "Unit 6A",
    fileGroup: "File 5–6: Narrative Tenses, Habits & Passive",
    title: "The Passive Voice (All Tenses — Cinema & Film)",
    cefr: "CEFR B1",
    category: "Passive & Cinema",
    xpReward: 75,
    estTime: "20 мин",
    youtubeId: "CmqOXaSUpFo",
    youtubeUrl: "https://www.youtube.com/watch?v=CmqOXaSUpFo",
    youtubeTitle: "How to Use the Passive Voice in English — Oxford Online English",
    summary: "Как образуется и когда используется пассивный залог (be + V3) во всех временах на примере киноиндустрии: was directed by, is being filmed, has been nominated.",
    rules: [
      {
        heading: "1. Формула Passive Voice: BE (в нужном времени) + Past Participle (V3)",
        body: "Меняется только глагол BE по временам, а смысловой глагол всегда остаётся в 3-й форме (V3): Present Simple (is/are made), Past Simple (was/were filmed), Present Continuous (is/are being built), Present Perfect (has/have been released), Future (will be shown)."
      },
      {
        heading: "2. Предлог BY для указания автора или исполнителя",
        body: "Если нужно уточнить, КЕМ совершено действие, используем предлог BY: 'Gladiator was directed by Ridley Scott'."
      }
    ],
    examples: [
      { en: "The Lord of the Rings was filmed in New Zealand.", ru: "Past Simple Passive (was + V3).", tag: "Past Passive" },
      { en: "Wait a moment — the scene is being recorded right now.", ru: "Present Continuous Passive (is being + V3).", tag: "Continuous Passive" },
      { en: "The soundtrack was composed by Hans Zimmer.", ru: "Указание автора через предлог by.", tag: "Agent with BY" }
    ],
    vocab: [
      { word: "be based on a book", pron: "/bi beɪst ɒn/", meaning: "быть основанным на книге" },
      { word: "be dubbed into", pron: "/bi dʌbd ˈɪntə/", meaning: "быть дублированным на другой язык" },
      { word: "plot / script", pron: "/plɒt / skrɪpt/", meaning: "сюжет / сценарий фильма" },
      { word: "sequel", pron: "/ˈsiːkwəl/", meaning: "продолжение фильма (сиквел)" }
    ],
    quiz: [
      {
        q: "Выбери правильную форму Present Continuous Passive: «We can't enter the studio right now because a new scene ___.»",
        options: ["is filming", "is being filmed", "has been filmed", "was filmed"],
        correct: "is being filmed",
        explain: "Действие происходит прямо сейчас (right now) над сценой -> Present Continuous Passive (is being + V3)."
      },
      {
        q: "«Inception ___ directed ___ Christopher Nolan in 2010.»",
        options: ["was / by", "is / from", "has been / by", "was / with"],
        correct: "was / by",
        explain: "Точный год в прошлом (2010) требует Past Simple Passive (was directed), а автор вводится предлогом by."
      },
      {
        q: "Как сказать «Фильм снят по мотивам реальной истории» (Oxford Cinema Vocab)?",
        options: [
          "The film is based on a true story.",
          "The film is set on a true story.",
          "The film is played on a true story.",
          "The film is dubbed on a true story."
        ],
        correct: "The film is based on a true story.",
        explain: "Be based on = быть основанным на; be set in = происходить (о месте/времени действия фильма)."
      }
    ]
  },
  {
    id: "6B",
    unit: "Unit 6B",
    fileGroup: "File 5–6: Narrative Tenses, Habits & Passive",
    title: "Modals of Deduction: Might, Can't, Must (Present Evidence)",
    cefr: "CEFR B1+",
    category: "Deduction & Logic",
    xpReward: 75,
    estTime: "18 мин",
    youtubeId: "FMGxeChtYLc",
    youtubeUrl: "https://www.youtube.com/watch?v=FMGxeChtYLc",
    youtubeTitle: "Modal Verbs of Possibility & Deduction — Oxford Online English",
    summary: "Как делать логические выводы о настоящем: когда мы уверены на 99% (must be), когда уверены, что это невозможно (can't be), и когда сомневаемся (might/may/could be).",
    rules: [
      {
        heading: "1. MIGHT / MAY / COULD + V1 (Возможно, ~50% уверенности)",
        body: "Когда мы предполагаем, что что-то возможно, но не уверены: 'Don't call him now, he might be asleep'. В отрицании для «возможно, не» используем might not / may not."
      },
      {
        heading: "2. MUST + V1 (Должно быть, это точно так) vs CAN'T + V1 (Не может быть!)",
        body: "'She must be exhausted' (уверены, что да). Отрицательной парой к must в дедукции является CAN'T (а НЕ mustn't!): 'That can't be Claire's car — she doesn't know how to drive!'."
      }
    ],
    examples: [
      { en: "Nobody is answering the door. They must be out.", ru: "Логический вывод «Должно быть, их нет дома» -> must be.", tag: "Sure True (Must)" },
      { en: "He can't be a university professor — he looks about nineteen!", ru: "«Не может быть, чтобы он был профессором!» -> can't be.", tag: "Impossible (Can't)" },
      { en: "Take an umbrella — it might rain later this afternoon.", ru: "Предположение 50/50 -> might / may / could.", tag: "Possibility" }
    ],
    vocab: [
      { word: "stare at", pron: "/steər æt/", meaning: "пристально смотреть / уставиться" },
      { word: "point at", pron: "/pɔɪnt æt/", meaning: "указывать пальцем на" },
      { word: "nod your head", pron: "/nɒd jɔː hed/", meaning: "кивать головой" },
      { word: "whistle", pron: "/ˈwɪsl/", meaning: "насвистывать" }
    ],
    quiz: [
      {
        q: "Выбери правильный модальный глагол дедукции: «You've just eaten a whole pizza! You ___ be hungry again!»",
        options: ["mustn't", "can't", "might not", "shouldn't"],
        correct: "can't",
        explain: "Для выражения «Не может быть, чтобы ты снова был голоден!» используется только CAN'T be."
      },
      {
        q: "«Look at her diamond ring! It ___ cost a fortune.»",
        options: ["can", "must", "can't", "ought"],
        correct: "must",
        explain: "Логическая уверенность («Должно быть, оно стоит целое состояние») передаётся через must."
      },
      {
        q: "Как сказать «Возможно, она не придёт на вечеринку»?",
        options: [
          "She might not come to the party.",
          "She couldn't come to the party.",
          "She can't come to the party.",
          "She mustn't come to the party."
        ],
        correct: "She might not come to the party.",
        explain: "Отрицательное предположение («возможно, не») строится через might not / may not."
      }
    ]
  },
  {
    id: "7A",
    unit: "Unit 7A",
    fileGroup: "File 7–10: Conditionals, Reported Speech & Clauses",
    title: "First & Second Conditionals + Future Time Clauses",
    cefr: "CEFR B1+",
    category: "Conditionals & Education",
    xpReward: 80,
    estTime: "22 мин",
    youtubeId: "tfSi3foze3Q",
    youtubeUrl: "https://www.youtube.com/watch?v=tfSi3foze3Q",
    youtubeTitle: "Using Conditional Sentences in English — Oxford Online English",
    summary: "Реальные условия в будущем (First Conditional с unless, as soon as, until) против воображаемых ситуаций сейчас (Second Conditional: If I were you...).",
    rules: [
      {
        heading: "1. First Conditional & Future Time Clauses",
        body: "If / unless / when / as soon as / until + Present Simple, Will / Won't + V1. После союзов времени и условия НИКОГДА не ставится will!"
      },
      {
        heading: "2. Second Conditional (Нереальное настоящее/будущее)",
        body: "If + Past Simple, Would / Wouldn't + V1: 'If I had more money, I'd travel around the world'. В совете используем 'If I were you, I'd...'."
      }
    ],
    examples: [
      { en: "I'll call you as soon as I get my exam results.", ru: "После as soon as ставим Present Simple (get), а не will get.", tag: "Time Clause" },
      { en: "If I were you, I'd apply for that scholarship.", ru: "Классическая формула совета во 2nd Conditional.", tag: "Advice" },
      { en: "We'll eat outside unless it rains.", ru: "Unless + утвердительный глагол (unless it rains).", tag: "Unless" }
    ],
    vocab: [
      { word: "boarding school", pron: "/ˈbɔːdɪŋ skuːl/", meaning: "школа-пансион" },
      { word: "revise for an exam", pron: "/rɪˈvaɪz/", meaning: "повторять материал перед экзаменом" },
      { word: "cheat in an exam", pron: "/tʃiːt/", meaning: "списывать на экзамене" },
      { word: "be expelled", pron: "/bi ɪkˈspeld/", meaning: "быть отчисленным/исключённым" }
    ],
    quiz: [
      {
        q: "«I'll send you a message as soon as the plane ___.»",
        options: ["will land", "lands", "landed", "would land"],
        correct: "lands",
        explain: "В придаточных времени после as soon as используется Present Simple (lands)."
      },
      {
        q: "«If I ___ a million pounds right now, I would buy an island.»",
        options: ["have", "had", "would have", "will have"],
        correct: "had",
        explain: "Нереальная воображаемая ситуация сейчас -> Second Conditional (If + Past Simple)."
      },
      {
        q: "«He won't pass the test ___ he studies harder.»",
        options: ["until", "unless", "as soon as", "if"],
        correct: "unless",
        explain: "Unless означает «если не» (if he doesn't study harder)."
      }
    ]
  },
  {
    id: "8A",
    unit: "Unit 8A",
    fileGroup: "File 7–10: Conditionals, Reported Speech & Clauses",
    title: "Reported Speech (Statements, Questions & Commands)",
    cefr: "CEFR B1+",
    category: "Reported Speech & Work",
    xpReward: 85,
    estTime: "24 мин",
    youtubeId: "aYGLaSVlw2s",
    youtubeUrl: "https://www.youtube.com/watch?v=aYGLaSVlw2s",
    youtubeTitle: "Reported Speech & Indirect Speech — Oxford English Now",
    summary: "Сдвиг времён назад (Backshift) в косвенной речи, разница между say и tell, косвенные вопросы с прямым порядком слов и просьбы (told me to do).",
    rules: [
      {
        heading: "1. Сдвиг времён (Backshift) и Say vs Tell",
        body: "При пересказе после said / told me времена сдвигаются на шаг в прошлое: Present Simple -> Past Simple, Past Simple / Present Perfect -> Past Perfect (had + V3), will -> would. Помните: SAY something (to sb), но TELL somebody something!"
      },
      {
        heading: "2. Косвенные вопросы (Reported Questions)",
        body: "В косвенном вопросе порядок слов становится ПРЯМЫМ (подлежащее перед сказуемым), а do/does/did исчезают! Если нет вопросительного слова, добавляем IF или WHETHER: 'Where do you live?' -> 'She asked me where I lived'."
      }
    ],
    examples: [
      { en: "Direct: 'I have finished the project.' -> Reported: She said that she had finished the project.", ru: "Present Perfect переходит в Past Perfect (had finished).", tag: "Backshift" },
      { en: "Direct: 'Where did you work before?' -> Reported: He asked me where I had worked before.", ru: "Прямой порядок слов (where I had worked), без did.", tag: "Reported Question" },
      { en: "Direct: 'Please don't smoke here.' -> Reported: She asked him not to smoke there.", ru: "Просьба в отрицании -> asked sb not to + V1.", tag: "Command" }
    ],
    vocab: [
      { word: "apply for a job", pron: "/əˈplaɪ fɔːr ə dʒɒb/", meaning: "подавать резюме на вакансию" },
      { word: "be made redundant", pron: "/bi meɪd rɪˈdʌndənt/", meaning: "попасть под сокращение штата" },
      { word: "resign vs retire", pron: "/rɪˈzaɪn / rɪˈtaɪə/", meaning: "уволиться по собственному желанию vs выйти на пенсию" },
      { word: "work overtime", pron: "/wɜːk ˈəʊvətaɪm/", meaning: "работать сверхурочно" }
    ],
    quiz: [
      {
        q: "Переведи вопрос «Where do you live?» в косвенную речь: «She asked me ___.»",
        options: [
          "where did I live",
          "where I lived",
          "where do I live",
          "if where I lived"
        ],
        correct: "where I lived",
        explain: "В косвенном вопросе используется прямой порядок слов (подлежащее I + глагол в Past Simple lived) без вспомогательного did."
      },
      {
        q: "Выбери правильную пару say / tell: «He ___ me that he had ___ goodbye to everyone.»",
        options: ["told / said", "said / told", "told / told", "said / said"],
        correct: "told / said",
        explain: "После tell обязательно идёт кому (told me), а после say — что именно (said goodbye)."
      },
      {
        q: "Передай просьбу «Don't open the box!»: «He told me ___ the box.»",
        options: ["don't open", "to not opening", "not to open", "didn't open"],
        correct: "not to open",
        explain: "Повелительное наклонение в косвенной речи передаётся через told/asked sb (not) to + Infinitive."
      }
    ]
  },
  {
    id: "9A",
    unit: "Unit 9A",
    fileGroup: "File 7–10: Conditionals, Reported Speech & Clauses",
    title: "Third Conditional & Past Modals (Should have / Would have)",
    cefr: "CEFR B1+",
    category: "Hypothetical Past",
    xpReward: 90,
    estTime: "25 мин",
    youtubeId: "YgYqh5vX8oo",
    youtubeUrl: "https://www.youtube.com/watch?v=YgYqh5vX8oo",
    youtubeTitle: "Third Conditional — Unreal Conditional in the Past (Oxford English Now)",
    summary: "Как говорить об альтернативном прошлом и сожалениях: If + Past Perfect (had + V3), would have + V3. Настоящий рубеж между B1 и B2!",
    rules: [
      {
        heading: "1. Формула Third Conditional (Альтернативное прошлое)",
        body: "Используем для рассуждений о том, как могли бы сложиться события В ПРОШЛОМ, если бы условие было иным: If + Past Perfect (had / hadn't + V3), WOULD / WOULDN'T HAVE + V3."
      },
      {
        heading: "2. Типичная ошибка: НИКАКОГО would в части с IF!",
        body: "Никогда не говорите 'If I would have known...'! В части с If стоит строго Past Perfect: 'If I HAD known you were in hospital, I would have visited you'."
      }
    ],
    examples: [
      { en: "If we had left ten minutes earlier, we wouldn't have missed our flight.", ru: "В реальности мы вышли поздно и опоздали на рейс (сожаление о прошлом).", tag: "3rd Conditional" },
      { en: "I wouldn't have met my wife if I hadn't gone to that conference in 2019.", ru: "Цепочка судьбоносных событий в прошлом.", tag: "Turning Point" },
      { en: "If you had asked me, I could have helped you.", ru: "Could have + V3 = мог бы помочь тогда в прошлом.", tag: "Could Have" }
    ],
    vocab: [
      { word: "fortunately / unfortunately", pron: "/ˈfɔːtʃənətli/", meaning: "к счастью / к сожалению" },
      { word: "careless vs careful", pron: "/ˈkeələs / ˈkeəfl/", meaning: "невнимательный (беспечный) vs осторожный" },
      { word: "impatient", pron: "/ɪmˈpeɪʃnt/", meaning: "нетерпеливый" },
      { word: "miss a flight", pron: "/mɪs ə flaɪt/", meaning: "опоздать на рейс" }
    ],
    quiz: [
      {
        q: "Дополни предложение Third Conditional: «If I ___ about the traffic jam, I would have taken the train.»",
        options: ["knew", "had known", "would have known", "have known"],
        correct: "had known",
        explain: "В придаточном условия (If-clause) в 3-м типе условных всегда используется Past Perfect (had known)."
      },
      {
        q: "«We ___ got lost if we had used Google Maps.»",
        options: ["wouldn't", "wouldn't have", "hadn't", "didn't"],
        correct: "wouldn't have",
        explain: "В главной части Third Conditional используется конструкция would(n't) have + V3 (wouldn't have got lost)."
      },
      {
        q: "Образуй положительное наречие от слова 'luck' по модели Oxford 9A: «___, nobody was hurt in the crash.»",
        options: ["Luckily", "Unluckily", "Luckless", "Lucky"],
        correct: "Luckily",
        explain: "По смыслу («никто не пострадал») требуется положительное наречие 'Luckily' (к счастью)."
      }
    ]
  },
  {
    id: "10A",
    unit: "Unit 10A",
    fileGroup: "File 7–10: Conditionals, Reported Speech & Clauses",
    title: "Relative Clauses (Defining & Non-Defining) + Question Tags",
    cefr: "CEFR B1+",
    category: "Clauses & Fluency",
    xpReward: 95,
    estTime: "25 мин",
    youtubeId: "a_mFlafGyy8",
    youtubeUrl: "https://www.youtube.com/watch?v=a_mFlafGyy8",
    youtubeTitle: "Defining and Non-Defining Relative Clauses — Oxford English Now",
    summary: "Определительные придаточные с who, which, that, whose, where, правила запятых и разделительные вопросы (isn't it?, don't you?).",
    rules: [
      {
        heading: "1. Defining Relative Clauses (Важная уточняющая информация — БЕЗ запятых)",
        body: "Объясняют, о каком именно человеке или предмете идёт речь: who/that (для людей), which/that (для вещей), where (для места), whose (чей)."
      },
      {
        heading: "2. Non-Defining Relative Clauses (Дополнительная информация — В ЗАПЯТЫХ)",
        body: "Дают попутную информацию и выделяются запятыми! В них НЕЛЬЗЯ использовать THAT (только who или which): 'My brother, who lives in Rome, is an architect'."
      },
      {
        heading: "3. Question Tags (Разделительные «хвостики»)",
        body: "Плюс -> Минус, Минус -> Плюс: 'It's cold today, isn't it?', 'You haven't met Sarah, have you?'."
      }
    ],
    examples: [
      { en: "That's the woman whose dog bit the postman.", ru: "Whose = чей/чья.", tag: "Whose" },
      { en: "This painting, which was painted in 1889, is worth millions.", ru: "Non-defining в запятых -> используем только which (не that!).", tag: "Non-Defining" },
      { en: "You've been to Edinburgh before, haven't you?", ru: "Утверждение в Present Perfect -> отрицательный хвостик haven't you?", tag: "Question Tag" }
    ],
    vocab: [
      { word: "suspect", pron: "/ˈsʌspekt/", meaning: "подозреваемый (в детективе)" },
      { word: "witness", pron: "/ˈwɪtnəs/", meaning: "свидетель происшествия" },
      { word: "alibi", pron: "/ˈæləbaɪ/", meaning: "алиби" },
      { word: "solve a crime", pron: "/sɒlv ə kraɪm/", meaning: "раскрыть преступление" }
    ],
    quiz: [
      {
        q: "В предложении с запятыми (Non-Defining Clause) выбери единственно возможный вариант: «London, ___ is the capital of the UK, has over 8 million residents.»",
        options: ["that", "which", "where", "what"],
        correct: "which",
        explain: "В Non-Defining Relative Clauses (после запятой) запрещено использовать 'that' — ставится только 'which'."
      },
      {
        q: "Дополни Question Tag: «You didn't tell anyone my secret, ___?»",
        options: ["didn't you", "did you", "have you", "do you"],
        correct: "did you",
        explain: "Основная часть отрицательная в Past Simple (You didn't tell) -> хвостик положительный: did you?"
      },
      {
        q: "«That's the café ___ we first met five years ago.»",
        options: ["which", "where", "who", "whose"],
        correct: "where",
        explain: "Действие происходит внутри этого места -> относительное наречие места 'where'."
      }
    ]
  }
];

const DEFAULT_LEADERBOARD_PEERS = [
  { id: "peer1", name: "Екатерина Волкова", avatar: "🦊", cefr: "B2", xp: 820, streak: 19, completed: 9 },
  { id: "peer2", name: "Дмитрий Соколов", avatar: "🦁", cefr: "B1+", xp: 640, streak: 14, completed: 7 },
  { id: "peer3", name: "Анна Морозова", avatar: "🦉", cefr: "B1", xp: 510, streak: 11, completed: 5 },
  { id: "peer4", name: "Максим Лебедев", avatar: "🚀", cefr: "B1", xp: 410, streak: 6, completed: 4 },
  { id: "peer5", name: "София Орлова", avatar: "🇬🇧", cefr: "B1", xp: 290, streak: 4, completed: 3 },
  { id: "peer6", name: "Илья Козлов", avatar: "🎸", cefr: "B1", xp: 185, streak: 2, completed: 2 }
];

const DEFAULT_STATE = {
  user: {
    name: "Алексей Смирнов",
    email: "alexey.oxford@student.edu",
    avatar: "🎓",
    cefrTarget: "B2 Upper-Intermediate",
    dailyGoalXp: 150,
    soundEffects: true,
    sidebarCollapsed: false,
    sidebarFullyHidden: false,
    isAdminAuthenticated: false,
    theme: "light"
  },
  stats: {
    xp: 360,
    level: 4,
    streak: 7,
    completedLessons: ["1A", "1B"],
    lessonScores: { "1A": 100, "1B": 100 },
    watchedVideos: [],
    claimedVocab: [],
    claimedQuizzes: [],
    currentLessonId: "2A",
    unlockedViaMap: false
  },
  customLessons: [],
  api: {
    baseUrl: "https://foundation-models.api.cloud.ru/v1",
    model: "Qwen/Qwen3-Coder-Next",
    apiKey: ""
  },
  weakSpots: {
    "Present Perfect vs Past Simple": {
      unit: "2A",
      category: "Grammar",
      weight: 2.8,
      mistakesCount: 3,
      stability: 1.5,
      difficulty: 7.2,
      intervalDays: 1,
      lastMistake: "I have seen him yesterday -> I saw him yesterday"
    },
    "Past Habits: Used to vs Would": {
      unit: "5B",
      category: "Grammar",
      weight: 1.8,
      mistakesCount: 2,
      stability: 2.8,
      difficulty: 5.8,
      intervalDays: 3,
      lastMistake: "I would live in London -> I used to live in London"
    },
    "Third Conditional: If + Past Perfect": {
      unit: "9A",
      category: "Conditionals",
      weight: 1.5,
      mistakesCount: 1,
      stability: 3.2,
      difficulty: 6.1,
      intervalDays: 3,
      lastMistake: "If I would have known -> If I had known"
    }
  },
  debugLogs: [
    { time: "10:00:01", agent: "Agent #1 Router", event: "Инициализирован граф из 5 агентов (Mascot: Barnaby the Oxford Fox 🦊)", delta: "READY" },
    { time: "10:00:02", agent: "Agent #3 Memory", event: "Профиль FSRS загружен (демонстрационный курс Oxford B1 + анти-абуз XP защита)", delta: "OK" }
  ]
};

let appState = loadAppState();

function getAllLessons() {
  return [...DEFAULT_LESSONS, ...(appState.customLessons || [])];
}

function loadAppState() {
  try {
    const raw = localStorage.getItem("oxford_fox_state_v3");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        user: { ...DEFAULT_STATE.user, ...(parsed.user || {}) },
        stats: {
          ...DEFAULT_STATE.stats,
          ...(parsed.stats || {}),
          watchedVideos: parsed.stats?.watchedVideos || [],
          claimedVocab: parsed.stats?.claimedVocab || [],
          claimedQuizzes: parsed.stats?.claimedQuizzes || []
        },
        customLessons: parsed.customLessons || [],
        api: { ...DEFAULT_STATE.api, ...(parsed.api || {}) },
        weakSpots: parsed.weakSpots || DEFAULT_STATE.weakSpots,
        debugLogs: parsed.debugLogs || DEFAULT_STATE.debugLogs
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveAppState() {
  try {
    localStorage.setItem("oxford_fox_state_v3", JSON.stringify(appState));
  } catch (e) {}
  applyTheme();
  updateSidebarHud();
}

function applyTheme() {
  const root = document.documentElement;
  if (appState.user.theme === "dark") {
    root.classList.add("dark");
    document.body.className = "min-h-screen flex bg-slate-950 text-slate-100 overflow-x-hidden";
  } else {
    root.classList.remove("dark");
    document.body.className = "min-h-screen flex bg-slate-50 text-slate-800 overflow-x-hidden";
  }
}

function playFeedbackSound(type) {
  if (!appState.user.soundEffects) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (type === "success") {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === "warn") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.setValueAtTime(190, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === "fanfare") {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554.37, now + 0.1);
      osc.frequency.setValueAtTime(659.25, now + 0.2);
      osc.frequency.setValueAtTime(880, now + 0.3);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.55);
    }
  } catch (e) {}
}

function logEvent(agent, event, delta) {
  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  appState.debugLogs.unshift({ time: timeStr, agent, event, delta });
  if (appState.debugLogs.length > 60) appState.debugLogs.pop();
  saveAppState();
}

function showToast(title, subtitle, tone = "emerald") {
  const host = document.getElementById("toast-container");
  if (!host) return;
  const colorMap = {
    emerald: "bg-emerald-600 border-emerald-800 text-white",
    rose: "bg-rose-600 border-rose-800 text-white",
    amber: "bg-amber-500 border-amber-700 text-slate-950",
    indigo: "bg-indigo-600 border-indigo-800 text-white"
  };
  const el = document.createElement("div");
  el.className = `animate-pop px-4 py-3 rounded-2xl border-b-4 shadow-xl flex items-center gap-3 text-sm font-bold ${colorMap[tone] || colorMap.emerald}`;
  el.innerHTML = `
    <span class="text-xl">🦊</span>
    <div class="flex-1">
      <div>${title}</div>
      ${subtitle ? `<div class="text-xs font-normal opacity-90">${subtitle}</div>` : ""}
    </div>
  `;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-8px)";
    el.style.transition = "all 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

function getLeaderboardList() {
  const all = [
    ...DEFAULT_LEADERBOARD_PEERS,
    {
      id: "current_user",
      name: appState.user.name + " (Ты)",
      avatar: appState.user.avatar,
      cefr: appState.user.cefrTarget.split(" ")[0] || "B1",
      xp: appState.stats.xp,
      streak: appState.stats.streak,
      completed: appState.stats.completedLessons.length,
      isMe: true
    }
  ];
  return all.sort((a, b) => b.xp - a.xp);
}

function getUserRank() {
  const list = getLeaderboardList();
  const idx = list.findIndex(item => item.isMe);
  return idx >= 0 ? idx + 1 : list.length;
}

function modifyXP(delta, reason = "Практика Oxford") {
  const prevRank = getUserRank();
  appState.stats.xp = Math.max(0, appState.stats.xp + delta);
  appState.stats.level = Math.floor(appState.stats.xp / 100) + 1;
  const newRank = getUserRank();

  if (delta > 0) {
    playFeedbackSound("success");
    const rankMsg = newRank < prevRank
      ? `🎉 Ты поднялся на #${newRank} место в Таблице лидеров!`
      : `Место в рейтинге: #${newRank} • Уровень ${appState.stats.level} (${appState.stats.xp} XP)`;
    showToast(`+${delta} XP • ${reason}`, rankMsg, "amber");
  }
  logEvent("XP & Leaderboard", reason, `${delta >= 0 ? "+" : ""}${delta} XP`);
  saveAppState();
  refreshCurrentView();
}

function markVideoWatchedOnce(lessonId) {
  if (!appState.stats.watchedVideos) appState.stats.watchedVideos = [];
  if (appState.stats.watchedVideos.includes(lessonId)) {
    playFeedbackSound("warn");
    showToast("Видео уже отмечено просмотренным!", "Анти-абуз защита: опыт за это видео уже был начислен ранее.", "indigo");
    return;
  }
  appState.stats.watchedVideos.push(lessonId);
  logEvent("Anti-Abuse Guard", `Видео урока ${lessonId} засчитано (1/1 раз)`, "+25 XP");
  modifyXP(25, `Просмотр видеолекции Unit ${lessonId}`);
}

function claimVocabOnce(lessonId, word) {
  const key = `${lessonId}::${word}`;
  if (!appState.stats.claimedVocab) appState.stats.claimedVocab = [];
  if (appState.stats.claimedVocab.includes(key)) {
    showToast("Слово уже изучено ✅", "Очки опыта за эту карточку уже получены.", "indigo");
    return;
  }
  appState.stats.claimedVocab.push(key);
  modifyXP(5, `Изучено слово: ${word}`);
}

function recordMistakeInMemory(topicName, unitId, mistakeDesc) {
  if (!appState.weakSpots[topicName]) {
    appState.weakSpots[topicName] = {
      unit: unitId,
      category: "Grammar",
      weight: 1.5,
      mistakesCount: 0,
      stability: 2.0,
      difficulty: 5.5,
      intervalDays: 1,
      lastMistake: mistakeDesc
    };
  }
  const spot = appState.weakSpots[topicName];
  spot.weight = +(spot.weight + 0.65).toFixed(2);
  spot.mistakesCount += 1;
  spot.difficulty = Math.min(10, +(spot.difficulty + 0.5).toFixed(1));
  spot.stability = Math.max(0.5, +(spot.stability * 0.7).toFixed(2));
  spot.intervalDays = 1;
  spot.lastMistake = mistakeDesc;
  logEvent("Agent #3 Memory", `Зафиксирована ошибка в теме '${topicName}' (Вес: ${spot.weight})`, "+0.65 Weight");
  saveAppState();
}

function rateFSRS(topicName, grade) {
  const spot = appState.weakSpots[topicName];
  if (!spot) return;
  spot.difficulty = Math.min(10, Math.max(1, +(spot.difficulty - 0.8 * (grade - 3)).toFixed(1)));
  if (grade === 1) {
    spot.stability = Math.max(0.5, +(spot.stability * 0.5).toFixed(2));
    spot.weight = +(spot.weight + 0.4).toFixed(2);
    playFeedbackSound("warn");
    showToast(`Повторение FSRS: ${topicName}`, "Интервал сброшен до 1 дня для закрепления", "rose");
  } else {
    const factor = 1 + (11 - spot.difficulty) * 0.15 * (grade - 1);
    spot.stability = +(spot.stability * factor).toFixed(2);
    spot.weight = Math.max(0.5, +(spot.weight - 0.35).toFixed(2));
    modifyXP(15, `FSRS тренировка (${topicName})`);
  }
  spot.intervalDays = grade === 1 ? 1 : Math.max(1, Math.round(spot.stability));
  logEvent("Agent #4 SRS", `FSRS пересчёт '${topicName}': S=${spot.stability}, D=${spot.difficulty}`, `След. показ: ${spot.intervalDays} дн.`);
  saveAppState();
  refreshCurrentView();
}

function toggleSidebarCollapse() {
  if (appState.user.sidebarFullyHidden) {
    appState.user.sidebarFullyHidden = false;
    appState.user.sidebarCollapsed = false;
  } else {
    appState.user.sidebarCollapsed = !appState.user.sidebarCollapsed;
  }
  saveAppState();
}

function toggleFullHideSidebar() {
  appState.user.sidebarFullyHidden = !appState.user.sidebarFullyHidden;
  saveAppState();
}

function toggleMobileSidebar() {
  const sb = document.getElementById("left-sidebar");
  const backdrop = document.getElementById("mobile-backdrop");
  if (!sb) return;
  appState.user.sidebarFullyHidden = false;
  sb.classList.remove("sidebar-hidden-desktop");
  sb.classList.toggle("-translate-x-full");
  if (backdrop) backdrop.classList.toggle("hidden");
}

function updateSidebarHud() {
  const s = appState.stats;
  const rank = getUserRank();
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("hud-streak", `${s.streak} дн.`);
  setTxt("hud-xp", `${s.xp} XP`);
  setTxt("hud-level", `Ур. ${s.level}`);
  setTxt("hud-rank", `#${rank} в лиге`);
  setTxt("hud-xp-compact", `${s.xp}`);
  setTxt("hud-rank-compact", `#${rank}`);
  setTxt("hud-streak-compact", `${s.streak}`);
  setTxt("hud-user-name", appState.user.name);
  setTxt("hud-user-avatar", appState.user.avatar);

  const sb = document.getElementById("left-sidebar");
  const toggleIcon = document.getElementById("sidebar-collapse-icon");
  const reopenBtn = document.getElementById("desktop-reopen-sidebar-btn");
  if (sb) {
    if (appState.user.sidebarFullyHidden) {
      sb.classList.add("sidebar-hidden-desktop");
      if (reopenBtn) reopenBtn.classList.remove("hidden");
    } else {
      sb.classList.remove("sidebar-hidden-desktop");
      if (reopenBtn) reopenBtn.classList.add("hidden");
    }

    if (appState.user.sidebarCollapsed) {
      sb.classList.add("sidebar-collapsed");
      if (toggleIcon) toggleIcon.textContent = "➡️";
    } else {
      sb.classList.remove("sidebar-collapsed");
      if (toggleIcon) toggleIcon.textContent = "⬅️ Компактный вид";
    }
  }

  const currentPage = window.CURRENT_PAGE || "index";
  document.querySelectorAll("[data-nav-page]").forEach(btn => {
    const target = btn.getAttribute("data-nav-page");
    if (target === "admin" && !appState.user.isAdminAuthenticated) {
      btn.className = "hidden";
      return;
    }
    if (target === currentPage) {
      btn.className = "w-full px-3.5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm bg-emerald-500 text-white shadow-sm flex items-center gap-3 transition-all";
    } else {
      btn.className = "w-full px-3.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 transition-all";
    }
  });
}

function openLessonFromRoadmap(lessonId) {
  appState.stats.currentLessonId = lessonId;
  appState.stats.unlockedViaMap = true;
  logEvent("Agent #1 Router", `Переход с карты чекпоинтов в урок Unit ${lessonId}`, "Map -> Lesson");
  saveAppState();
  navigateTo("lesson", lessonId, true);
}

function navigateTo(page, lessonId = null, fromRoadmap = false) {
  if (page === "lesson" && !fromRoadmap && !appState.stats.unlockedViaMap) {
    showToast("Доступ к урокам только через Карту чекпоинтов! 🗺️", "Выбери нужный чекпоинт на карте курса, чтобы начать урок.", "amber");
    page = "roadmap";
  }
  if (page === "admin" && !appState.user.isAdminAuthenticated) {
    showToast("🔒 Доступ закрыт для обычных пользователей", "Админ-студия доступна только преподавателям после ввода ключа в Настройках или Отладке.", "rose");
    page = "settings";
  }

  if (lessonId) {
    appState.stats.currentLessonId = lessonId;
    saveAppState();
  }

  if (window.SPA_MODE) {
    window.CURRENT_PAGE = page;
    document.querySelectorAll(".spa-page-section").forEach(sec => sec.classList.add("hidden"));
    const targetSec = document.getElementById(`page-${page}`);
    if (targetSec) targetSec.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    updateSidebarHud();
    refreshCurrentView();
    return;
  }

  const fileMap = {
    index: "index.html",
    roadmap: "roadmap.html",
    lesson: `lesson.html?unit=${encodeURIComponent(lessonId || appState.stats.currentLessonId || "1A")}&fromMap=1`,
    leaderboard: "leaderboard.html",
    admin: "admin.html",
    settings: "settings.html",
    debug: "debug.html"
  };
  window.location.href = fileMap[page] || "index.html";
}

function refreshCurrentView() {
  const page = window.CURRENT_PAGE || "index";
  if (page === "index") renderHubPage();
  else if (page === "roadmap") renderRoadmapPage();
  else if (page === "lesson") renderLessonPage();
  else if (page === "leaderboard") renderLeaderboardPage();
  else if (page === "admin") renderAdminPage();
  else if (page === "settings") renderSettingsPage();
  else if (page === "debug") renderDebugPage();
}

function renderHubPage() {
  const container = document.getElementById("hub-dynamic-root");
  if (!container) return;

  const lessons = getAllLessons();
  const s = appState.stats;
  const u = appState.user;
  const completedCount = s.completedLessons.length;
  const totalCount = lessons.length;
  const coursePct = Math.round((completedCount / totalCount) * 100);
  const rank = getUserRank();
  const top3 = getLeaderboardList().slice(0, 4);

  const fileGroups = [
    { name: "File 1–2: Present, Future & Experiences", units: "Units 1A, 1B, 2A, 2B", desc: "Настоящие и будущие времена, Present Perfect vs Past Simple и длительность с for/since.", icon: "🌱" },
    { name: "File 3–4: Comparisons, Articles & Modals", units: "Units 3A, 3B, 4A", desc: "Степени сравнения, система артиклей A/An/The и модальные глаголы обязанности и способности.", icon: "⚡" },
    { name: "File 5–6: Narrative Tenses, Habits & Passive", units: "Units 5A, 5B, 6A, 6B", desc: "Времена для историй (Past Perfect), прошлые привычки (used to / would), пассивный залог и дедукция.", icon: "🎬" },
    { name: "File 7–10: Conditionals, Reported Speech & Clauses", units: "Units 7A, 8A, 9A, 10A + Custom", desc: "Условные предложения 1, 2 и 3 типа, косвенная речь, Relative Clauses и разделительные вопросы.", icon: "👑" }
  ];

  const groupsHtml = fileGroups.map(g => `
    <div class="duo-card bg-white dark:bg-slate-800 p-4 flex flex-col justify-between hover:border-amber-400">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-2xl">${g.icon}</span>
          <span class="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">${g.units}</span>
        </div>
        <h4 class="font-extrabold text-sm sm:text-base mb-1">${g.name}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 mb-3">${g.desc}</p>
      </div>
      <button onclick="navigateTo('roadmap')" class="w-full duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-extrabold py-2 rounded-xl text-xs">
        🗺️ Перейти к урокам на Карте чекпоинтов →
      </button>
    </div>
  `).join("");

  const top3Html = top3.map((p, idx) => `
    <div class="flex items-center justify-between p-2.5 rounded-xl ${p.isMe ? 'bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-400' : 'bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700'}">
      <div class="flex items-center gap-2.5">
        <span class="w-6 text-center font-black text-xs ${idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : idx === 2 ? 'text-orange-600' : 'text-slate-500'}">
          ${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
        </span>
        <span class="text-lg">${p.avatar}</span>
        <div>
          <div class="text-xs font-extrabold">${p.name}</div>
          <div class="text-[10px] text-slate-400">CEFR ${p.cefr} • 🔥 ${p.streak} дн.</div>
        </div>
      </div>
      <span class="text-xs font-black text-amber-600 dark:text-amber-400">${p.xp} XP</span>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="duo-card bg-gradient-to-br from-amber-500 via-orange-500 to-indigo-700 text-white p-6 sm:p-8 border-amber-700 mb-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-8 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div class="w-24 h-24 sm:w-28 sm:h-28 shrink-0 mascot-float bg-white/15 backdrop-blur rounded-3xl p-2 border-2 border-white/30 shadow-lg">
            ${window.BARNABY_SVG_HTML || "🦊"}
          </div>
          <div class="space-y-2.5 text-center sm:text-left">
            <div class="inline-flex items-center gap-2 bg-black/25 px-3 py-1 rounded-full text-xs font-extrabold">
              <span>🦊 Учебный помощник: Лорд Барнаби (Barnaby the Oxford Fox)</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-black leading-tight">
              Привет, ${u.name}! Добро пожаловать в Оксфордский Хаб!
            </h2>
            <p class="text-xs sm:text-sm text-amber-50 leading-relaxed">
              «Я — <strong>Лорд Барнаби</strong>, лис-профессор Оксфорда и лицо нашей платформы! Я управляю командой из <strong>5 ролей по локальным правилам</strong> и буду сопровождать тебя внутри каждого урока. Помни: попасть на страницы уроков можно только по цепочке на <strong>Карте чекпоинтов</strong>!»
            </p>
            <div class="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
              <button onclick="navigateTo('roadmap')" class="duo-btn bg-white text-slate-900 hover:bg-amber-50 border-slate-300 font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <span>🗺️ Открыть Карту чекпоинтов (${completedCount}/${totalCount})</span>
              </button>
              <button onclick="navigateTo('leaderboard')" class="duo-btn bg-slate-900/80 hover:bg-slate-900 border-black text-amber-300 font-extrabold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <span>🏆 Таблица лидеров (#${rank} место)</span>
              </button>
              ${appState.user.isAdminAuthenticated ? `
              <button onclick="navigateTo('admin')" class="duo-btn bg-indigo-600 hover:bg-indigo-500 border-indigo-800 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <span>🛠️ Админ-студия преподавателя</span>
              </button>` : ""}
            </div>
          </div>
        </div>

        <div class="lg:col-span-4 bg-black/25 backdrop-blur-md rounded-2xl p-5 border border-white/20 space-y-3">
          <div class="flex justify-between items-center">
            <span class="text-xs uppercase tracking-wider font-bold text-amber-200">Прогресс программы B1</span>
            <span class="text-lg font-black">${coursePct}%</span>
          </div>
          <div class="w-full bg-black/30 h-3.5 rounded-full overflow-hidden">
            <div class="bg-emerald-400 h-full transition-all duration-500" style="width: ${coursePct}%"></div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-center text-xs pt-1">
            <div class="bg-white/10 p-2 rounded-xl">
              <div class="text-[10px] text-amber-200">Уроков</div>
              <div class="font-black text-sm">${completedCount}/${totalCount}</div>
            </div>
            <div class="bg-white/10 p-2 rounded-xl">
              <div class="text-[10px] text-amber-200">Опыт XP</div>
              <div class="font-black text-sm">${s.xp}</div>
            </div>
            <div class="bg-white/10 p-2 rounded-xl">
              <div class="text-[10px] text-amber-200">Лига</div>
              <div class="font-black text-sm">#${rank}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="duo-card bg-white dark:bg-slate-800 p-5 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span class="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Локальный симулятор • JavaScript</span>
          <h3 class="text-lg font-black">🤖 Команда из 5 ролей помощника под управлением Лорда Барнаби</h3>
        </div>
        <button onclick="navigateTo('debug')" class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline">
          Открыть живую телеметрию агентов →
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div class="p-3.5 rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/50 dark:bg-amber-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">🧭</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-200 text-amber-900">Агент #1</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Router Agent</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Анализирует твой вопрос и мгновенно выбирает нужного агента-специалиста.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">💬</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-200 text-emerald-900">Агент #2</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Speaking Partner</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Предлагает составить фразу по теме урока.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-rose-300 dark:border-rose-700 bg-rose-50/50 dark:bg-rose-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">🔍</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-rose-200 text-rose-900">Агент #3</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Error & Memory</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Фоновый детектор ошибок: считает веса слабых тем в JSON-профиле.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-purple-300 dark:border-purple-700 bg-purple-50/50 dark:bg-purple-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">🧠</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-200 text-purple-900">Агент #4</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Интервальное повторение</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Оценивает сроки по упрощённой формуле с учётом сложности и стабильности.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-indigo-50/50 dark:bg-indigo-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">📚</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-indigo-200 text-indigo-900">Агент #5</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Curriculum Prof.</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Объясняет правила Oxford, нюансы грамматики, артиклей и лексики.</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-lg font-black">🗺️ Архитектура курса Oxford English File (${totalCount} модулей)</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Уроки открываются строго через Карту чекпоинтов по цепочке</p>
          </div>
          <button onclick="navigateTo('roadmap')" class="text-xs font-extrabold text-emerald-600 hover:underline">Открыть карту →</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${groupsHtml}
        </div>
      </div>

      <div class="lg:col-span-5 space-y-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-black text-sm flex items-center gap-2">🏆 Топ Оксфордской Лиги по XP</h4>
            <button onclick="navigateTo('leaderboard')" class="text-xs font-extrabold text-amber-600 hover:underline">Вся таблица →</button>
          </div>
          <div class="space-y-2">
            ${top3Html}
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
          <div class="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-3">
            <div class="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-xl">🦊</div>
            <div class="flex-1">
              <div class="font-black text-sm">Барнаби • режим правил</div>
              <div class="text-[11px] text-slate-500">Задай вопрос по любой теме курса или проверь фразу</div>
            </div>
          </div>

          <div id="hub-chat-log" class="space-y-2 text-xs max-h-48 overflow-y-auto pr-1">
            <div class="bg-amber-50 dark:bg-slate-700/70 p-3 rounded-xl border border-amber-200 dark:border-slate-600">
              <div class="font-extrabold text-amber-800 dark:text-amber-300 mb-0.5">🦊 Лорд Барнаби (Router Agent #1)</div>
              Могу подсказать две типичные ошибки с Present Perfect и if. За правилом перейди в урок.
            </div>
          </div>

          <div class="flex gap-2">
            <input id="hub-chat-input" type="text" placeholder="Спроси Барнаби или напиши фразу по-английски..." 
              class="flex-1 border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500"
              onkeydown="if(event.key==='Enter') runHubChat()" />
            <button onclick="runHubChat()" class="duo-btn bg-amber-500 hover:bg-amber-400 border-amber-700 text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-xs">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function escapeText(value) {
  const node = document.createElement("span");
  node.textContent = value;
  return node.innerHTML;
}

function runHubChat(presetText = null) {
  const input = document.getElementById("hub-chat-input");
  const text = presetText || (input ? input.value.trim() : "");
  if (!text) return;
  if (input && !presetText) input.value = "";

  const log = document.getElementById("hub-chat-log");
  if (!log) return;

  log.innerHTML += `
    <div class="bg-emerald-500 text-white p-2.5 rounded-xl ml-6">
      <div class="font-bold text-[10px] opacity-80">Ты</div>
      <div>${escapeText(text)}</div>
    </div>
  `;

  const resp = generateBarnabyAgentResponse(text, null);
  log.innerHTML += `
    <div class="bg-amber-50 dark:bg-slate-700 p-2.5 rounded-xl mr-4 border border-amber-200 dark:border-slate-600">
      <div class="font-extrabold text-[10px] text-amber-700 dark:text-amber-300">🦊 ${resp.badge}</div>
      <div class="mt-0.5">${resp.reply}</div>
    </div>
  `;
  log.scrollTop = log.scrollHeight;
}

function generateBarnabyAgentResponse(userText, lessonContext = null, forcedAgent = "auto") {
  const lower = userText.toLowerCase();
  const unitLabel = lessonContext ? `${lessonContext.unit} (${lessonContext.title})` : "Oxford B1 Course";

  // Приближённый разбор одной реплики, без словаря и синтаксического дерева.
  const phrase = lower.replace(/’/g, "'").replace(/\s+/g, " ");
  const perfect = /\b(?:have|has|haven't|hasn't)\b|'ve\b|'s\b/;
  const pastTime = /\b(?:yesterday|ago|last (?:week|month|year|night|summer|winter|spring|autumn|fall|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|in (?:19|20)\d{2})\b/;
  if (perfect.test(phrase) && pastTime.test(phrase) && !/\bsince\b/.test(phrase)) {
    recordMistakeInMemory("Present Perfect vs Past Simple", "2A", userText);
    return {
      badge: "Лорд Барнаби • Агент #3 (Аналитик ошибок) + Агент #5 (Грамматист)",
      reply: `Я заметил важную ловушку! С точным временем в прошлом (<em>yesterday, ago, last week</em>) нельзя использовать Present Perfect. Скажи в <strong>Past Simple</strong>: <em>"I saw him yesterday"</em>. Я записал эту тему в твой FSRS-профиль для повторения!`
    };
  }
  if (/\bif (?:i|you|he|she|we|they|it) would\b/.test(phrase)) {
    recordMistakeInMemory("Third Conditional: If + Past Perfect", "9A", userText);
    return {
      badge: "Лорд Барнаби • Агент #3 (Аналитик ошибок)",
      reply: `Осторожно с условными предложениями! Если речь о гипотетическом условии, проверь <em>would</em> после <strong>if</strong>. Во 2-м типе используй Past Simple (<em>If I knew</em>), а в 3-м типе — Past Perfect (<em>If I had known</em>).`
    };
  }

  let target = forcedAgent;
  if (target === "auto") {
    if (lower.includes("правил") || lower.includes("почему") || lower.includes("разниц") || lower.includes("объясн") || lower.includes("понят") || lower.includes("как работ") || lower.includes("приме")) {
      target = "curriculum";
    } else if (lower.includes("тренир") || lower.includes("задан") || lower.includes("тест") || lower.includes("fsrs") || lower.includes("повтор")) {
      target = "srs";
    } else if (lower.includes("ошибк") || lower.includes("проверь")) {
      target = "memory";
    } else {
      target = "speaking";
    }
  }

  logEvent("Agent #1 Router", `Вопрос пользователя направлен к агенту '${target}' (${unitLabel})`, "Routed");

  if (target === "curriculum" && !lessonContext) {
    return { badge: "Лорд Барнаби • Методист", reply: "Открой урок на карте и нажми «Объясни правило проще». Я покажу правило и пример по выбранной теме." };
  }

  if (target === "curriculum" && lessonContext) {
    const r0 = lessonContext.rules[0] ? lessonContext.rules[0].body : lessonContext.summary;
    const ex0 = lessonContext.examples[0] ? `«${lessonContext.examples[0].en}» (${lessonContext.examples[0].ru})` : "";
    return {
      badge: `Лорд Барнаби • Агент #5 (Методист ${lessonContext.unit})`,
      reply: `Давай разберём тему <strong>${lessonContext.title}</strong> простыми словами:<br>• <strong>Главное правило:</strong> ${r0}<br>• <strong>Образец из урока:</strong> ${ex0}<br>Если хочешь, спроси меня про конкретный пример или сдай мини-тест ниже за +XP!`
    };
  }

  if (target === "srs") {
    const spotEntries = Object.entries(appState.weakSpots).sort((a, b) => b[1].weight - a[1].weight);
    const topSpot = spotEntries[0] ? spotEntries[0][0] : "Present Perfect vs Past Simple";
    return {
      badge: "Лорд Барнаби • Агент #4 (Интервальное повторение)",
      reply: `По данным памяти Агента #3 твоя приоритетная тема для закрепления сейчас — <strong>${topSpot}</strong>. Реши проверочные карточки ниже в уроке, чтобы повысить стабильность памяти FSRS и заработать XP для Таблицы лидеров!`
    };
  }

  if (target === "memory") {
    const count = Object.keys(appState.weakSpots).length;
    return {
      badge: "Лорд Барнаби • Агент #3 (Error & Memory)",
      reply: `В этой теме студенты чаще всего путают маркеры времени и порядок слов. Сейчас в твоём профиле отслеживается <strong>${count}</strong> тем. Проверь себя в квизе ниже!`
    };
  }

  return {
    badge: `Лорд Барнаби • Агент #2 (Собеседник ${lessonContext ? lessonContext.unit : 'Oxford'})`,
    reply: `Great point! 🦊 Speaking practice is the fastest way to master <strong>${lessonContext ? lessonContext.title : 'Oxford B1'}</strong>. Can you make one more sentence of your own using a word from the Vocabulary Bank of this lesson?`
  };
}

function renderRoadmapPage() {
  const container = document.getElementById("roadmap-dynamic-root");
  if (!container) return;

  const lessons = getAllLessons();
  const s = appState.stats;
  let foundFirstUnfinished = false;

  const nodesHtml = lessons.map((les, idx) => {
    const isCompleted = s.completedLessons.includes(les.id);
    const isWatched = (s.watchedVideos || []).includes(les.id);
    let status = "available";
    if (isCompleted) {
      status = "completed";
    } else if (!foundFirstUnfinished) {
      status = "current";
      foundFirstUnfinished = true;
    }

    const offsetClasses = [
      "sm:translate-x-0",
      "sm:translate-x-8",
      "sm:translate-x-14",
      "sm:translate-x-4",
      "sm:-translate-x-8",
      "sm:translate-x-0"
    ];
    const offset = offsetClasses[idx % offsetClasses.length];

    const badgeColor = status === "completed"
      ? "bg-emerald-500 border-emerald-700 text-white ring-4 ring-emerald-200 dark:ring-emerald-900"
      : status === "current"
      ? "bg-amber-400 border-amber-600 text-slate-950 ring-8 ring-amber-200 dark:ring-amber-900/60"
      : "bg-indigo-600 border-indigo-800 text-white";

    const icon = status === "completed" ? "⭐" : status === "current" ? "🦊" : "📘";

    return `
      <div class="relative flex flex-col items-center w-full ${offset}">
        ${idx > 0 ? `<div class="w-1.5 h-8 ${isCompleted ? 'bg-emerald-400' : 'bg-slate-300 dark:bg-slate-700'} rounded-full -mt-1 mb-1"></div>` : ""}
        <div class="duo-card bg-white dark:bg-slate-800 p-5 w-full max-w-2xl checkpoint-node flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${status === 'current' ? 'border-amber-400 dark:border-amber-500 shadow-lg' : ''}">
          <div class="flex items-center gap-4">
            <button onclick="openLessonFromRoadmap('${les.id}')" class="w-16 h-16 rounded-2xl border-b-4 flex flex-col items-center justify-center shrink-0 font-black ${badgeColor}">
              <span class="text-xl">${icon}</span>
              <span class="text-[11px]">${les.id}</span>
            </button>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">${les.unit}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${les.fileGroup || 'Oxford B1'}</span>
                ${les.isCustom ? '<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">Авторский урок</span>' : ''}
              </div>
              <h3 class="font-extrabold text-base sm:text-lg mt-0.5">${les.title}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${les.summary}</p>
              <div class="flex flex-wrap items-center gap-3 mt-2 text-xs font-bold text-slate-500">
                <span>${isWatched ? '✅ Видео просмотрено' : '🎬 Видеоурок Oxford'}</span>
                <span class="text-amber-500">⚡ +${les.xpReward} XP</span>
                <span>⏱ ${les.estTime}</span>
              </div>
            </div>
          </div>
          <button onclick="openLessonFromRoadmap('${les.id}')" class="duo-btn w-full sm:w-auto shrink-0 px-4 py-2.5 rounded-xl font-extrabold text-xs ${status === 'current' ? 'bg-amber-400 hover:bg-amber-300 border-amber-600 text-slate-950' : 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white'}">
            ${status === "completed" ? "Открыть чекпоинт" : "Войти в урок →"}
          </button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <div class="duo-card bg-white dark:bg-slate-800 p-6 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950 p-1.5 shrink-0">${window.BARNABY_SVG_HTML || "🦊"}</div>
          <div>
            <span class="text-xs font-black uppercase tracking-wider text-emerald-600">Единственный вход в уроки • Oxford B1–B1+</span>
            <h2 class="text-2xl font-black mt-0.5">🗺️ Карта чекпоинтов курса (${lessons.length} уроков)</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Нажми на любой чекпоинт ниже, чтобы открыть страницу урока вместе с Лордом Барнаби, видеолекцией YouTube и тестом.
            </p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center">
            <div class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">Пройдено чекпоинтов</div>
            <div class="text-base font-black text-emerald-600">${s.completedLessons.length} из ${lessons.length}</div>
          </div>
        </div>
      </div>

      <div class="flex flex-col items-center space-y-2 pb-12">
        ${nodesHtml}
      </div>
    </div>
  `;
}

let currentQuizAnswers = {};

function renderLessonPage() {
  const container = document.getElementById("lesson-dynamic-root");
  if (!container) return;

  const lessons = getAllLessons();

  if (!window.SPA_MODE) {
    const params = new URLSearchParams(window.location.search);
    const qUnit = params.get("unit");
    const fromMap = params.get("fromMap");
    if (!fromMap && !appState.stats.unlockedViaMap) {
      navigateTo("roadmap");
      return;
    }
    if (qUnit && lessons.some(l => l.id === qUnit)) {
      appState.stats.currentLessonId = qUnit;
    }
  }

  const lessonId = appState.stats.currentLessonId || "1A";
  const lesson = lessons.find(l => l.id === lessonId) || lessons[0];
  const isCompleted = appState.stats.completedLessons.includes(lesson.id);
  const isVideoWatched = (appState.stats.watchedVideos || []).includes(lesson.id);

  const rulesHtml = lesson.rules.map(r => `
    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700">
      <h4 class="font-extrabold text-sm text-indigo-700 dark:text-indigo-400 mb-1.5">${r.heading}</h4>
      <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${r.body}</p>
    </div>
  `).join("");

  const examplesHtml = lesson.examples.map(ex => `
    <div class="p-3.5 rounded-xl border-2 border-emerald-100 dark:border-slate-700 bg-emerald-50/40 dark:bg-slate-800/60 flex flex-col justify-between">
      <div>
        <span class="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 mb-1.5">${ex.tag}</span>
        <p class="font-extrabold text-sm text-slate-900 dark:text-white">«${ex.en}»</p>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5">${ex.ru}</p>
    </div>
  `).join("");

  const vocabHtml = lesson.vocab.map(v => {
    const vKey = `${lesson.id}::${v.word}`;
    const isClaimed = (appState.stats.claimedVocab || []).includes(vKey);
    const safeWord = v.word.replace(/'/g, "\\'");
    return `
      <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
        <div>
          <div class="font-extrabold text-sm text-slate-800 dark:text-slate-100">${v.word} <span class="text-xs font-mono text-slate-400">${v.pron}</span></div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${v.meaning}</div>
        </div>
        <button ${isClaimed ? 'disabled' : ''} onclick="claimVocabOnce('${lesson.id}', '${safeWord}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${isClaimed ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 cursor-not-allowed' : 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300'}">
          ${isClaimed ? '✅ Изучено (+5 XP)' : '+5 XP Запомнить'}
        </button>
      </div>
    `;
  }).join("");

  const quizHtml = lesson.quiz.map((qItem, qIdx) => {
    const key = `${lesson.id}_${qIdx}`;
    const chosen = currentQuizAnswers[key];
    const alreadyRewarded = (appState.stats.claimedQuizzes || []).includes(key);
    return `
      <div class="p-4 rounded-2xl border-2 ${chosen ? (chosen === qItem.correct ? 'border-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/20' : 'border-rose-400 bg-rose-50/30 dark:bg-rose-950/20') : 'border-slate-200 dark:border-slate-700'} space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-black uppercase text-slate-400">Задание ${qIdx + 1} из ${lesson.quiz.length}</span>
          ${chosen ? `<span class="text-xs font-extrabold ${chosen === qItem.correct ? 'text-emerald-600' : 'text-rose-600'}">${chosen === qItem.correct ? (alreadyRewarded ? '✅ Верно (+20 XP получено)' : '✅ Верно!') : '❌ Ошибка (Записано в FSRS Агентом #3)'}</span>` : ""}
        </div>
        <p class="font-extrabold text-sm sm:text-base">${qItem.q}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${qItem.options.map(opt => {
            const isSelected = chosen === opt;
            const isRight = opt === qItem.correct;
            let btnStyle = "border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-white dark:bg-slate-900";
            if (chosen) {
              if (isRight) btnStyle = "border-emerald-500 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-100";
              else if (isSelected) btnStyle = "border-rose-500 bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-100";
            }
            const safeOpt = opt.replace(/'/g, "\\'");
            return `
              <button onclick="answerLessonQuiz('${lesson.id}', ${qIdx}, '${safeOpt}')" class="p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-bold transition-all ${btnStyle}">
                ${opt}
              </button>
            `;
          }).join("")}
        </div>
        ${chosen ? `
          <div class="p-3 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <strong>🦊 Комментарий Лорда Барнаби:</strong> ${qItem.explain}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <button onclick="navigateTo('roadmap')" class="duo-btn bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 px-4 py-2 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-2">
        <span>🗺️ ← Вернуться на Карту чекпоинтов для выбора другого урока</span>
      </button>
      <div class="text-xs font-bold text-slate-400">
        🔒 Переход между уроками осуществляется через Карту курса
      </div>
    </div>

    <div class="duo-card bg-white dark:bg-slate-800 p-6 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-black bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">${lesson.unit}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">${lesson.cefr}</span>
            <span class="text-xs font-bold text-amber-500">⚡ Награда за чекпоинт: +${lesson.xpReward} XP</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black">${lesson.title}</h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">${lesson.summary}</p>
        </div>
        <div>
          ${isCompleted
            ? `<span class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 font-extrabold text-xs">✅ Чекпоинт пройден (+${lesson.xpReward} XP получено)</span>`
            : `<button onclick="completeLessonCheckpoint('${lesson.id}')" class="duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs">Завершить чекпоинт (+${lesson.xpReward} XP)</button>`
          }
        </div>
      </div>
    </div>

    <div class="duo-card bg-gradient-to-r from-amber-50 via-orange-50 to-indigo-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 border-amber-300 dark:border-amber-700 p-5 mb-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div class="lg:col-span-5 flex items-start gap-4">
          <div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 mascot-float bg-white dark:bg-slate-900 rounded-2xl p-1.5 border-2 border-amber-400 shadow">
            ${window.BARNABY_SVG_HTML || "🦊"}
          </div>
          <div>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950">Подсказки по локальным правилам</span>
            <h3 class="font-black text-base mt-1">Лорд Барнаби и 5 ролей помощника по теме ${lesson.unit}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Не понял правило или сомневаешься в примере? Спроси меня прямо здесь или нажми быструю кнопку ниже — я подключу нужного агента!
            </p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              <button onclick="askLessonBarnaby('Объясни главное правило этого урока проще и с примером', 'curriculum')" class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold">
                📚 Объясни правило проще (#5)
              </button>
              <button onclick="askLessonBarnaby('Какие типичные ошибки делают студенты в этой теме?', 'memory')" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold">
                🔍 Частые ловушки (#3)
              </button>
              <button onclick="askLessonBarnaby('Let us practice speaking on this topic!', 'speaking')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">
                💬 Диалог по теме (#2)
              </button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 flex flex-col bg-white dark:bg-slate-950 rounded-2xl p-4 border-2 border-amber-200 dark:border-slate-700">
          <div id="lesson-barnaby-chat" class="space-y-2 text-xs max-h-44 overflow-y-auto mb-3 pr-1">
            <div class="p-3 rounded-xl bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-800">
              <div class="font-extrabold text-amber-800 dark:text-amber-400">🦊 Лорд Барнаби (Куратор урока ${lesson.unit})</div>
              <div class="mt-0.5">Мы разбираем тему <strong>«${lesson.title}»</strong>. Задай мне любой вопрос — что именно кажется непонятным?</div>
            </div>
          </div>
          <div class="flex gap-2">
            <input id="lesson-barnaby-input" type="text" placeholder="Спроси Лорда Барнаби: «Почему здесь такая форма?» или напиши свой пример..."
              class="flex-1 border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
              onkeydown="if(event.key==='Enter') askLessonBarnaby()" />
            <button onclick="askLessonBarnaby()" class="duo-btn bg-amber-500 hover:bg-amber-400 border-amber-700 text-slate-950 font-black px-4 py-2 rounded-xl text-xs">
              Спросить 🦊
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 space-y-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <h3 class="font-black text-base sm:text-lg flex items-center gap-2">
            <span>📘</span> Грамматические правила (Oxford Grammar Bank)
          </h3>
          <div class="space-y-3">
            ${rulesHtml}
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <h3 class="font-black text-base sm:text-lg flex items-center gap-2">
            <span>💬</span> Примеры из реальной речи с разбором
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${examplesHtml}
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-black text-base sm:text-lg">🎯 Практический чекпоинт по ${lesson.unit}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Правильный ответ даёт +20 XP в Таблицу лидеров (1 раз за задание). Ошибка записывает тему в память FSRS!</p>
            </div>
          </div>
          <div class="space-y-4">
            ${quizHtml}
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 space-y-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-black text-base flex items-center gap-2">
              <span>🎬</span> Видеолекция курса (YouTube Player)
            </h3>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">Oxford Video</span>
          </div>
          <p class="text-xs font-semibold text-slate-600 dark:text-slate-300">${lesson.youtubeTitle}</p>

          <div class="relative w-full overflow-hidden rounded-2xl bg-slate-950 border-2 border-slate-200 dark:border-slate-700" style="padding-top: 56.25%;">
            <button type="button" class="absolute inset-0 w-full text-white font-bold" onclick="this.replaceWith(this.nextElementSibling.content.cloneNode(true))">
              ▶ Загрузить видео<br><span class="text-xs text-slate-300">Для YouTube нужен интернет</span>
            </button>
            <template>
            <iframe
              class="absolute inset-0 w-full h-full"
              src="https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0"
              title="${lesson.youtubeTitle}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen>
            </iframe>
            </template>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
            <div class="text-xs font-bold text-slate-500">Прямая ссылка на ролик YouTube:</div>
            <div class="flex items-center justify-between gap-2">
              <a href="${lesson.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-indigo-600 dark:text-indigo-400 underline break-all">
                ${lesson.youtubeUrl}
              </a>
              <button onclick="copyVideoLink('${lesson.youtubeUrl}')" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-bold shrink-0">
                Копировать
              </button>
            </div>
            ${isVideoWatched
              ? `<button disabled class="w-full mt-2 bg-emerald-100 dark:bg-emerald-950 border-2 border-emerald-400 text-emerald-800 dark:text-emerald-300 font-extrabold py-2.5 rounded-xl text-xs cursor-not-allowed">
                   ✅ Видео уже просмотрено (+25 XP начислено, повтор запрещён)
                 </button>`
              : `<button onclick="markVideoWatchedOnce('${lesson.id}')" class="w-full mt-2 duo-btn bg-indigo-600 hover:bg-indigo-500 border-indigo-800 text-white font-bold py-2.5 rounded-xl text-xs">
                   📺 Отметить видео просмотренным (+25 XP • 1 раз)
                 </button>`
            }
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
          <h3 class="font-black text-base flex items-center gap-2">
            <span>🔤</span> Vocabulary Bank (${lesson.unit})
          </h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Каждое слово начисляет +5 XP один раз без возможности накрутки:</p>
          <div class="space-y-2.5">
            ${vocabHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}

function askLessonBarnaby(presetQuestion = null, forcedMode = "auto") {
  const lessons = getAllLessons();
  const lesson = lessons.find(l => l.id === appState.stats.currentLessonId) || lessons[0];
  const input = document.getElementById("lesson-barnaby-input");
  const text = presetQuestion || (input ? input.value.trim() : "");
  if (!text) return;
  if (input && !presetQuestion) input.value = "";

  const chatBox = document.getElementById("lesson-barnaby-chat");
  if (!chatBox) return;

  chatBox.innerHTML += `
    <div class="bg-emerald-500 text-white p-2.5 rounded-xl ml-8">
      <div class="font-bold text-[10px] opacity-80">Ты (Вопрос по ${lesson.unit})</div>
      <div>${escapeText(text)}</div>
    </div>
  `;

  const resp = generateBarnabyAgentResponse(text, lesson, forcedMode);
  chatBox.innerHTML += `
    <div class="p-3 rounded-xl bg-amber-50 dark:bg-slate-900 border border-amber-300 dark:border-slate-700 mr-4">
      <div class="font-extrabold text-[10px] text-amber-800 dark:text-amber-400">🦊 ${resp.badge}</div>
      <div class="mt-1">${resp.reply}</div>
    </div>
  `;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function copyVideoLink(url) {
  try {
    const temp = document.createElement("textarea");
    temp.value = url;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast("Ссылка скопирована!", url, "indigo");
  } catch (e) {}
}

function answerLessonQuiz(lessonId, qIdx, selectedOption) {
  const lessons = getAllLessons();
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return;
  const qItem = lesson.quiz[qIdx];
  const key = `${lessonId}_${qIdx}`;

  if (!appState.stats.claimedQuizzes) appState.stats.claimedQuizzes = [];
  currentQuizAnswers[key] = selectedOption;

  if (selectedOption === qItem.correct) {
    if (!appState.stats.claimedQuizzes.includes(key)) {
      appState.stats.claimedQuizzes.push(key);
      modifyXP(20, `Верный ответ в ${lesson.unit} (#${qIdx + 1})`);
    } else {
      showToast("Верно! ✅", "Опыт за этот вопрос уже был начислен ранее.", "emerald");
      renderLessonPage();
    }
  } else {
    playFeedbackSound("warn");
    recordMistakeInMemory(`${lesson.unit}: ${lesson.title.split(';')[0]}`, lesson.id, `${selectedOption} -> ${qItem.correct}`);
    showToast("Ошибка разобрана Лордом Барнаби 🦊", "Тема добавлена в FSRS-профиль для интервального повторения", "rose");
    renderLessonPage();
  }
}

function completeLessonCheckpoint(lessonId) {
  const lessons = getAllLessons();
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return;
  if (appState.stats.completedLessons.includes(lessonId)) {
    showToast("Чекпоинт уже завершён!", "Награда за этот урок уже получена.", "indigo");
    return;
  }
  if (!lesson.quiz.every((_, i) => appState.stats.claimedQuizzes.includes(lessonId + "_" + i))) {
    showToast("Сначала пройди мини-тест", "Ответь верно на каждый вопрос хотя бы один раз.", "amber");
    return;
  }
  appState.stats.completedLessons.push(lessonId);
  appState.stats.streak += 1;
  appState.stats.lessonScores[lessonId] = 100;
  playFeedbackSound("fanfare");
  modifyXP(lesson.xpReward, `Чекпоинт ${lesson.unit} успешно завершён!`);
  renderLessonPage();
}

function renderLeaderboardPage() {
  const container = document.getElementById("leaderboard-dynamic-root");
  if (!container) return;

  const list = getLeaderboardList();
  const myRank = getUserRank();
  const s = appState.stats;

  const rowsHtml = list.map((p, idx) => {
    const rankNum = idx + 1;
    const medal = rankNum === 1 ? "🥇 1" : rankNum === 2 ? "🥈 2" : rankNum === 3 ? "🥉 3" : `#${rankNum}`;
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 ${p.isMe ? 'bg-amber-50/90 dark:bg-amber-950/40 font-extrabold' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}">
        <td class="py-3.5 px-4 text-sm font-black ${rankNum <= 3 ? 'text-amber-500' : 'text-slate-500'}">${medal}</td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-3">
            <span class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-lg">${p.avatar}</span>
            <div>
              <div class="text-sm font-extrabold flex items-center gap-2">
                <span>${p.name}</span>
                ${p.isMe ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black">Это ты</span>' : ''}
              </div>
              <div class="text-xs text-slate-400">Целевой уровень: CEFR ${p.cefr}</div>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-4 text-xs font-bold text-orange-500">🔥 ${p.streak} дн.</td>
        <td class="py-3.5 px-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">✅ ${p.completed} ур.</td>
        <td class="py-3.5 px-4 text-right font-black text-sm text-amber-600 dark:text-amber-400">⚡ ${p.xp} XP</td>
      </tr>
    `;
  }).join("");

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="duo-card bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-700 text-white p-6 border-amber-700 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-white/15 p-1.5 shrink-0">${window.BARNABY_SVG_HTML || "🦊"}</div>
          <div>
            <span class="text-xs font-black uppercase tracking-wider text-amber-100">Oxford Championship League</span>
            <h2 class="text-2xl font-black mt-0.5">🏆 Таблица лидеров по опыту (XP)</h2>
            <p class="text-xs text-amber-50 mt-1">
              Зарабатывай честный XP за прохождение чекпоинтов на карте, ответы в тестах и изучение лексики, чтобы занять #1 место в Оксфордской лиге!
            </p>
          </div>
        </div>
        <div class="bg-black/25 px-5 py-3 rounded-2xl text-center border border-white/20">
          <div class="text-xs text-amber-200 font-bold">Твоё текущее место</div>
          <div class="text-2xl font-black">#${myRank} из ${list.length}</div>
          <div class="text-xs font-bold text-emerald-300">${s.xp} XP</div>
        </div>
      </div>

      <div class="duo-card bg-white dark:bg-slate-800 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-[11px] font-black uppercase text-slate-400">
                <th class="py-3 px-4">Ранг</th>
                <th class="py-3 px-4">Студент курса</th>
                <th class="py-3 px-4">Ударный режим</th>
                <th class="py-3 px-4">Чекпоинты</th>
                <th class="py-3 px-4 text-right">Опыт (XP)</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function extractYoutubeId(urlOrId) {
  if (!urlOrId) return "7dvV6oPbRxE";
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "7dvV6oPbRxE";
}

// Dynamic draft arrays for multi-rule, multi-example, multi-vocab, and multi-question lesson builder
let adminDraftRules = [
  { heading: "1. Основное грамматическое правило", body: "Подробное объяснение структуры, маркеров времени и исключений." },
  { heading: "2. Нюансы употребления и ловушки CEFR", body: "В каких случаях носители языка выбирают альтернативную конструкцию." }
];
let adminDraftExamples = [
  { en: "We had to put off the meeting until Friday because of the strike.", ru: "Нам пришлось отложить встречу до пятницы из-за забастовки.", tag: "Context 1" },
  { en: "Never put off until tomorrow what you can do today.", ru: "Никогда не откладывай на завтра то, что можешь сделать сегодня.", tag: "Idiom" }
];
let adminDraftVocab = [
  { word: "put off", pron: "/pʊt ɒf/", meaning: "отложить на более поздний срок (postpone)" },
  { word: "call off", pron: "/kɔːl ɒf/", meaning: "полностью отменить мероприятие (cancel)" }
];
let adminDraftQuizzes = [
  {
    q: "Какой фразовый глагол означает «отменить встречу» (to cancel)?",
    options: ["call off", "put off", "look after", "take off"],
    correct: "call off",
    explain: "Call off = отменить полностью; put off = перенести на другое время."
  },
  {
    q: "Выбери грамматически правильный порядок слов с местоимением:",
    options: ["Please turn it off.", "Please turn off it.", "Please off turn it.", "Please it turn off."],
    correct: "Please turn it off.",
    explain: "Личное местоимение (it/them) у разделяемых фразовых глаголов всегда ставится МЕЖДУ глаголом и частицей."
  }
];

function syncAdminDraftInputsFromDom() {
  adminDraftRules.forEach((r, idx) => {
    const h = document.getElementById(`adm-rule-h-${idx}`);
    const b = document.getElementById(`adm-rule-b-${idx}`);
    if (h) r.heading = h.value;
    if (b) r.body = b.value;
  });
  adminDraftExamples.forEach((ex, idx) => {
    const en = document.getElementById(`adm-ex-en-${idx}`);
    const ru = document.getElementById(`adm-ex-ru-${idx}`);
    const tag = document.getElementById(`adm-ex-tag-${idx}`);
    if (en) ex.en = en.value;
    if (ru) ex.ru = ru.value;
    if (tag) ex.tag = tag.value;
  });
  adminDraftVocab.forEach((v, idx) => {
    const w = document.getElementById(`adm-voc-w-${idx}`);
    const p = document.getElementById(`adm-voc-p-${idx}`);
    const m = document.getElementById(`adm-voc-m-${idx}`);
    if (w) v.word = w.value;
    if (p) v.pron = p.value;
    if (m) v.meaning = m.value;
  });
  adminDraftQuizzes.forEach((qItem, idx) => {
    const q = document.getElementById(`adm-q-text-${idx}`);
    const o0 = document.getElementById(`adm-q-opt0-${idx}`);
    const o1 = document.getElementById(`adm-q-opt1-${idx}`);
    const o2 = document.getElementById(`adm-q-opt2-${idx}`);
    const o3 = document.getElementById(`adm-q-opt3-${idx}`);
    const exp = document.getElementById(`adm-q-exp-${idx}`);
    if (q) qItem.q = q.value;
    if (o0 && o1 && o2 && o3) {
      qItem.options = [o0.value, o1.value, o2.value, o3.value];
      qItem.correct = o0.value;
    }
    if (exp) qItem.explain = exp.value;
  });
}

function addAdminRuleRow() {
  syncAdminDraftInputsFromDom();
  adminDraftRules.push({
    heading: `${adminDraftRules.length + 1}. Дополнительное правило`,
    body: "Описание грамматической конструкции и случаев употребления..."
  });
  renderAdminPage();
}

function removeAdminRuleRow(idx) {
  if (adminDraftRules.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftRules.splice(idx, 1);
  renderAdminPage();
}

function addAdminExampleRow() {
  syncAdminDraftInputsFromDom();
  adminDraftExamples.push({
    en: "New example sentence in English.",
    ru: "Перевод примера и грамматический комментарий.",
    tag: `Example #${adminDraftExamples.length + 1}`
  });
  renderAdminPage();
}

function removeAdminExampleRow(idx) {
  if (adminDraftExamples.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftExamples.splice(idx, 1);
  renderAdminPage();
}

function addAdminVocabRow() {
  syncAdminDraftInputsFromDom();
  adminDraftVocab.push({
    word: "new expression",
    pron: "/njuː ɪkˈspreʃn/",
    meaning: "перевод и значение выражения"
  });
  renderAdminPage();
}

function removeAdminVocabRow(idx) {
  if (adminDraftVocab.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftVocab.splice(idx, 1);
  renderAdminPage();
}

function addAdminQuizRow() {
  syncAdminDraftInputsFromDom();
  adminDraftQuizzes.push({
    q: `Вопрос #${adminDraftQuizzes.length + 1}: Выбери правильный вариант ответа:`,
    options: ["Правильный ответ", "Дистрактор 2", "Дистрактор 3", "Дистрактор 4"],
    correct: "Правильный ответ",
    explain: "Развёрнутое пояснение от Лорда Барнаби, почему этот ответ верный."
  });
  renderAdminPage();
}

function removeAdminQuizRow(idx) {
  if (adminDraftQuizzes.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftQuizzes.splice(idx, 1);
  renderAdminPage();
}

function lockAdminSession() {
  appState.user.isAdminAuthenticated = false;
  logEvent("Security Guard", "Выход из режима администратора (Админ-студия скрыта)", "LOCKED");
  saveAppState();
  showToast("Режим администратора выключен 🔒", "Админ-студия скрыта от обычных пользователей", "indigo");
  navigateTo("index");
}

function renderAdminPage() {
  const container = document.getElementById("admin-dynamic-root");
  if (!container) return;

  if (!appState.user.isAdminAuthenticated) {
    container.innerHTML = `
      <div class="max-w-md mx-auto duo-card bg-white dark:bg-slate-800 p-6 text-center space-y-4">
        <div class="text-4xl">🔒</div>
        <h2 class="text-xl font-black">Доступ только для преподавателей и администраторов</h2>
        <p class="text-xs text-slate-500">Обычные студенты не имеют доступа к загрузке и редактированию уроков курса.</p>
        <button onclick="navigateTo('settings')" class="duo-btn bg-indigo-600 border-indigo-800 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl">
          Перейти к авторизации преподавателя в Настройках →
        </button>
      </div>
    `;
    return;
  }

  const customList = appState.customLessons || [];
  const customHtml = customList.length === 0
    ? `<div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs text-slate-500">Пока нет пользовательских уроков. Создай свой урок с любым количеством правил и вопросов слева или загрузи демо-урок B2!</div>`
    : customList.map(les => `
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
          <div>
            <span class="text-xs font-black text-purple-600 dark:text-purple-400">${les.unit} (${les.cefr}) • Правил: ${les.rules.length}, Вопросов: ${les.quiz.length}</span>
            <h4 class="font-extrabold text-sm">${les.title}</h4>
            <p class="text-xs text-slate-500 mt-0.5">${les.summary}</p>
          </div>
          <div class="flex gap-2 shrink-0">
            <button onclick="openLessonFromRoadmap('${les.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold">Проверить</button>
            <button onclick="deleteCustomLesson('${les.id}')" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold">Удалить</button>
          </div>
        </div>
      `).join("");

  const rulesBuilderHtml = adminDraftRules.map((r, idx) => `
    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-indigo-600 dark:text-indigo-400">📘 Правило #${idx + 1}</span>
        ${adminDraftRules.length > 1 ? `<button onclick="removeAdminRuleRow(${idx})" class="text-[11px] font-bold text-rose-500 hover:underline">✕ Удалить правило</button>` : ""}
      </div>
      <input id="adm-rule-h-${idx}" type="text" value="${r.heading.replace(/"/g, '&quot;')}" placeholder="Заголовок правила" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold" />
      <textarea id="adm-rule-b-${idx}" rows="2" placeholder="Подробное объяснение правила..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs">${r.body}</textarea>
    </div>
  `).join("");

  const examplesBuilderHtml = adminDraftExamples.map((ex, idx) => `
    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-emerald-600 dark:text-emerald-400">💬 Пример #${idx + 1}</span>
        ${adminDraftExamples.length > 1 ? `<button onclick="removeAdminExampleRow(${idx})" class="text-[11px] font-bold text-rose-500 hover:underline">✕ Удалить пример</button>` : ""}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input id="adm-ex-en-${idx}" type="text" value="${ex.en.replace(/"/g, '&quot;')}" placeholder="Фраза на английском" class="sm:col-span-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-bold" />
        <input id="adm-ex-tag-${idx}" type="text" value="${(ex.tag || 'Grammar').replace(/"/g, '&quot;')}" placeholder="Тег (напр. Idiom)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
      </div>
      <input id="adm-ex-ru-${idx}" type="text" value="${ex.ru.replace(/"/g, '&quot;')}" placeholder="Перевод и комментарий на русском" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
    </div>
  `).join("");

  const vocabBuilderHtml = adminDraftVocab.map((v, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
      <input id="adm-voc-w-${idx}" type="text" value="${v.word.replace(/"/g, '&quot;')}" placeholder="Слово (EN)" class="sm:col-span-4 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-bold" />
      <input id="adm-voc-p-${idx}" type="text" value="${v.pron.replace(/"/g, '&quot;')}" placeholder="/транскрипция/" class="sm:col-span-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono" />
      <input id="adm-voc-m-${idx}" type="text" value="${v.meaning.replace(/"/g, '&quot;')}" placeholder="Значение (RU)" class="sm:col-span-4 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
      ${adminDraftVocab.length > 1 ? `<button onclick="removeAdminVocabRow(${idx})" class="sm:col-span-1 text-rose-500 font-bold text-xs">✕</button>` : `<span class="sm:col-span-1"></span>`}
    </div>
  `).join("");

  const quizzesBuilderHtml = adminDraftQuizzes.map((qItem, idx) => `
    <div class="p-4 rounded-xl bg-indigo-50/50 dark:bg-slate-900 border-2 border-indigo-200 dark:border-slate-700 space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-indigo-700 dark:text-indigo-300">🎯 Тестовый вопрос #${idx + 1}</span>
        ${adminDraftQuizzes.length > 1 ? `<button onclick="removeAdminQuizRow(${idx})" class="text-[11px] font-bold text-rose-500 hover:underline">✕ Удалить вопрос</button>` : ""}
      </div>
      <input id="adm-q-text-${idx}" type="text" value="${qItem.q.replace(/"/g, '&quot;')}" placeholder="Формулировка вопроса или предложения с пропуском..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold" />
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input id="adm-q-opt0-${idx}" type="text" value="${(qItem.options[0] || '').replace(/"/g, '&quot;')}" placeholder="✅ Правильный ответ" class="border-2 border-emerald-500 bg-emerald-50/40 dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-bold" />
        <input id="adm-q-opt1-${idx}" type="text" value="${(qItem.options[1] || '').replace(/"/g, '&quot;')}" placeholder="❌ Вариант 2 (неверный)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
        <input id="adm-q-opt2-${idx}" type="text" value="${(qItem.options[2] || '').replace(/"/g, '&quot;')}" placeholder="❌ Вариант 3 (неверный)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
        <input id="adm-q-opt3-${idx}" type="text" value="${(qItem.options[3] || '').replace(/"/g, '&quot;')}" placeholder="❌ Вариант 4 (неверный)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
      </div>
      <input id="adm-q-exp-${idx}" type="text" value="${(qItem.explain || '').replace(/"/g, '&quot;')}" placeholder="Пояснение Лорда Барнаби при ответе ученика..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
    </div>
  `).join("");

  container.innerHTML = `
    <div class="max-w-5xl mx-auto space-y-6">
      <div class="duo-card bg-slate-900 text-white p-6 border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-xs font-black uppercase tracking-wider text-amber-400">🔒 Закрытая зона преподавателя • CMS & Curriculum Builder</span>
          <h2 class="text-2xl font-black mt-0.5">🛠️ Админ-студия: Многоблочный конструктор уроков</h2>
          <p class="text-xs text-slate-300 mt-1">
            Обычным пользователям эта страница недоступна. Добавляй сколько угодно правил, примеров, слов и тестовых вопросов!
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="addPresetCustomLesson()" class="duo-btn bg-amber-400 hover:bg-amber-300 border-amber-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs">
            ⚡ Загрузить демо-урок Unit 10B
          </button>
          <button onclick="lockAdminSession()" class="duo-btn bg-rose-600 hover:bg-rose-500 border-rose-800 text-white font-bold px-4 py-2 rounded-xl text-xs">
            🔒 Выйти из режима админа
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 duo-card bg-white dark:bg-slate-800 p-6 space-y-5">
          <h3 class="font-black text-base">➕ Создать новый урок (с несколькими правилами и вопросами)</h3>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Код юнита (напр. 11A)</label>
              <input id="adm-id" type="text" placeholder="11A" value="11A" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-bold" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Уровень CEFR</label>
              <input id="adm-cefr" type="text" value="CEFR B2" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-bold" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Награда за урок (XP)</label>
              <input id="adm-xp" type="number" value="85" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-bold" />
            </div>
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Название темы урока</label>
            <input id="adm-title" type="text" value="Phrasal Verbs: Separable vs Inseparable" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-sm font-semibold" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Краткое описание (для Карты чекпоинтов)</label>
            <input id="adm-summary" type="text" value="Разбираем разделяемые и неразделяемые фразовые глаголы с видеолекцией и практикой." class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-xs" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Ссылка на ролик YouTube (или 11-значный ID видео)</label>
            <input id="adm-yt" type="text" value="https://www.youtube.com/watch?v=4GMU08J98MQ" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-xs font-mono" />
          </div>

          <!-- ДИНАМИЧЕСКИЙ СПИСОК ПРАВИЛ -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">📘 Блок правил урока (${adminDraftRules.length})</span>
              <button onclick="addAdminRuleRow()" class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">+ Добавить ещё правило</button>
            </div>
            <div class="space-y-2.5">
              ${rulesBuilderHtml}
            </div>
          </div>

          <!-- ДИНАМИЧЕСКИЙ СПИСОК ПРИМЕРОВ -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">💬 Примеры предложений (${adminDraftExamples.length})</span>
              <button onclick="addAdminExampleRow()" class="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">+ Добавить ещё пример</button>
            </div>
            <div class="space-y-2.5">
              ${examplesBuilderHtml}
            </div>
          </div>

          <!-- ДИНАМИЧЕСКИЙ СЛОВАРЬ УРОКА -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">🔤 Словарь урока Vocabulary (${adminDraftVocab.length})</span>
              <button onclick="addAdminVocabRow()" class="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-black">+ Добавить слово</button>
            </div>
            <div class="space-y-2">
              ${vocabBuilderHtml}
            </div>
          </div>

          <!-- ДИНАМИЧЕСКИЙ КОНСТРУКТОР ТЕСТОВЫХ ВОПРОСОВ -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">🎯 Вопросы квиза (${adminDraftQuizzes.length})</span>
              <button onclick="addAdminQuizRow()" class="px-3 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold">+ Добавить ещё вопрос</button>
            </div>
            <div class="space-y-3">
              ${quizzesBuilderHtml}
            </div>
          </div>

          <button onclick="createCustomLessonFromForm()" class="w-full duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-black py-3 rounded-xl text-xs sm:text-sm">
            🚀 Опубликовать урок в курс (${adminDraftRules.length} правил, ${adminDraftQuizzes.length} вопросов)
          </button>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
            <h3 class="font-black text-base">📦 Загруженные авторские уроки (${customList.length})</h3>
            <div class="space-y-2.5">
              ${customHtml}
            </div>
          </div>

          <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
            <h3 class="font-black text-sm">📥 Импорт урока через JSON</h3>
            <p class="text-xs text-slate-500">Можно вставить готовый JSON-объект урока с массивом rules и quiz:</p>
            <textarea id="adm-json-box" rows="4" placeholder='{"id":"12A","unit":"Unit 12A","title":"Inversion in English","rules":[...],"quiz":[...]}' class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl p-2.5 text-xs font-mono"></textarea>
            <button onclick="importLessonFromJson()" class="w-full duo-btn bg-indigo-600 border-indigo-800 text-white font-bold py-2 rounded-xl text-xs">
              Импортировать JSON-урок
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function createCustomLessonFromForm() {
  syncAdminDraftInputsFromDom();
  const rawId = (document.getElementById("adm-id")?.value.trim() || `U${Date.now().toString().slice(-3)}`).toUpperCase();
  const cefr = document.getElementById("adm-cefr")?.value.trim() || "CEFR B2";
  const xpReward = parseInt(document.getElementById("adm-xp")?.value || "85", 10);
  const title = document.getElementById("adm-title")?.value.trim() || "Custom Oxford Module";
  const summary = document.getElementById("adm-summary")?.value.trim() || "Авторский урок, созданный в Админ-студии курса.";
  const ytRaw = document.getElementById("adm-yt")?.value.trim() || "https://www.youtube.com/watch?v=4GMU08J98MQ";
  const ytId = extractYoutubeId(ytRaw);

  const newLesson = {
    id: rawId,
    unit: `Unit ${rawId}`,
    fileGroup: "Custom Admin Modules",
    title,
    cefr,
    category: "Custom Module",
    xpReward,
    estTime: "20 мин",
    youtubeId: ytId,
    youtubeUrl: `https://www.youtube.com/watch?v=${ytId}`,
    youtubeTitle: `${title} — Video Lesson`,
    summary,
    isCustom: true,
    rules: JSON.parse(JSON.stringify(adminDraftRules)),
    examples: JSON.parse(JSON.stringify(adminDraftExamples)),
    vocab: JSON.parse(JSON.stringify(adminDraftVocab)),
    quiz: JSON.parse(JSON.stringify(adminDraftQuizzes))
  };

  appState.customLessons = (appState.customLessons || []).filter(l => l.id !== rawId);
  appState.customLessons.push(newLesson);
  logEvent("Admin CMS", `Добавлен урок Unit ${rawId} (${newLesson.rules.length} правил, ${newLesson.quiz.length} вопр.)`, "+1 Lesson");
  saveAppState();
  playFeedbackSound("fanfare");
  showToast(`Урок Unit ${rawId} опубликован! 🎉`, `Правил: ${newLesson.rules.length}, Вопросов: ${newLesson.quiz.length}`, "emerald");
  renderAdminPage();
}

function addPresetCustomLesson() {
  const preset = {
    id: "10B",
    unit: "Unit 10B",
    fileGroup: "File 7–10: Conditionals, Reported Speech & Clauses",
    title: "Expressing Wishes & Regrets: I wish / If only (Past & Would)",
    cefr: "CEFR B2",
    category: "Advanced Grammar",
    xpReward: 95,
    estTime: "20 мин",
    youtubeId: "4GMU08J98MQ",
    youtubeUrl: "https://www.youtube.com/watch?v=4GMU08J98MQ",
    youtubeTitle: "Complete Guide to Advanced English Modals & Wishes — Oxford Online English",
    summary: "Как выражать желания относительно настоящего (I wish I knew), раздражение (I wish you wouldn't...) и сожаления о прошлом (I wish I had studied harder).",
    isCustom: true,
    rules: [
      {
        heading: "1. I wish / If only + Past Simple (Желание изменить настоящее)",
        body: "Когда мы хотим, чтобы ситуация сейчас была другой: 'I wish I spoke Spanish' (жаль, что я сейчас не говорю по-испански), 'I wish I were taller'."
      },
      {
        heading: "2. I wish / If only + Past Perfect (Сожаление о прошлом)",
        body: "Для сожалений о том, что уже произошло или не произошло в прошлом: 'I wish I hadn't bought those expensive shoes'."
      },
      {
        heading: "3. I wish / If only + Would + Infinitive (Раздражение поведением)",
        body: "Когда мы хотим, чтобы кто-то другой перестал делать что-то раздражающее: 'I wish you wouldn't interrupt me all the time!' (Не используется с I о самом себе)."
      }
    ],
    examples: [
      { en: "I wish I lived closer to my office.", ru: "Желание в настоящем -> Past Simple (lived).", tag: "Present Wish" },
      { en: "If only we had booked the tickets earlier!", ru: "Сожаление о прошлом -> Past Perfect (had booked).", tag: "Past Regret" },
      { en: "I wish the neighbours wouldn't play loud music at night.", ru: "Жалоба на чужое поведение -> would(n't) + V1.", tag: "Annoyance" }
    ],
    vocab: [
      { word: "regret doing sth", pron: "/rɪˈɡret/", meaning: "сожалеть о сделанном в прошлом" },
      { word: "if only", pron: "/ɪf ˈəʊnli/", meaning: "если бы только (усиленный аналог I wish)" }
    ],
    quiz: [
      {
        q: "«I'm exhausted today. I wish I ___ to bed so late last night.»",
        options: ["hadn't gone", "didn't go", "wouldn't go", "haven't gone"],
        correct: "hadn't gone",
        explain: "Сожаление о прошлом (last night) после I wish требует Past Perfect (hadn't gone)."
      },
      {
        q: "«I wish I ___ how to play the piano right now.»",
        options: ["knew", "know", "would know", "had known"],
        correct: "knew",
        explain: "Желание изменить состояние в настоящем (right now) требует Past Simple после I wish."
      }
    ]
  };
  appState.customLessons = (appState.customLessons || []).filter(l => l.id !== "10B");
  appState.customLessons.push(preset);
  logEvent("Admin CMS", "Загружен демо-урок Unit 10B (3 правила, 2 вопроса)", "+1 Lesson");
  saveAppState();
  playFeedbackSound("fanfare");
  showToast("Демо-урок Unit 10B добавлен!", "Открой Карту чекпоинтов, чтобы пройти его", "emerald");
  renderAdminPage();
}

function deleteCustomLesson(id) {
  appState.customLessons = (appState.customLessons || []).filter(l => l.id !== id);
  logEvent("Admin CMS", `Удалён пользовательский урок ${id}`, "Deleted");
  saveAppState();
  showToast(`Урок ${id} удалён`, "Карта чекпоинтов обновлена", "rose");
  renderAdminPage();
}

function importLessonFromJson() {
  const raw = document.getElementById("adm-json-box")?.value.trim();
  if (!raw) return;
  try {
    const obj = JSON.parse(raw);
    const id = (obj.id || "12A").toString();
    const lesson = {
      id,
      unit: obj.unit || `Unit ${id}`,
      fileGroup: obj.fileGroup || "Custom Imported",
      title: obj.title || "Imported Oxford Lesson",
      cefr: obj.cefr || "CEFR B2",
      category: "Imported",
      xpReward: obj.xpReward || 75,
      estTime: obj.estTime || "15 мин",
      youtubeId: extractYoutubeId(obj.youtubeUrl || obj.youtubeId || "7dvV6oPbRxE"),
      youtubeUrl: obj.youtubeUrl || "https://www.youtube.com/watch?v=7dvV6oPbRxE",
      youtubeTitle: obj.youtubeTitle || "Oxford English Video Lesson",
      summary: obj.summary || "Импортированный через JSON урок.",
      isCustom: true,
      rules: obj.rules || [{ heading: "1. Основное правило", body: obj.summary || "Правило урока" }],
      examples: obj.examples || [{ en: "Example sentence in English.", ru: "Пример предложения с переводом.", tag: "Imported" }],
      vocab: obj.vocab || [{ word: "fluency", pron: "/ˈfluːənsi/", meaning: "беглость речи" }],
      quiz: obj.quiz || [{ q: "Проверочный вопрос урока:", options: ["Верный ответ", "Вариант 2"], correct: "Верный ответ", explain: "Пояснение к ответу." }]
    };
    appState.customLessons = (appState.customLessons || []).filter(l => l.id !== id);
    appState.customLessons.push(lesson);
    saveAppState();
    showToast(`JSON-урок ${lesson.unit} успешно импортирован!`, lesson.title, "emerald");
    renderAdminPage();
  } catch (e) {
    showToast("Ошибка разбора JSON", "Проверь синтаксис кавычек в JSON-строке", "rose");
  }
}

function renderSettingsPage() {
  const container = document.getElementById("settings-dynamic-root");
  if (!container) return;

  const u = appState.user;
  const api = appState.api;
  const avatars = ["🎓", "🦊", "🦁", "🦉", "🚀", "🇬🇧"];

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="duo-card bg-white dark:bg-slate-800 p-6">
        <h2 class="text-2xl font-black">⚙️ Настройки пользователя и темы оформления</h2>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Настрой свой профиль для Таблицы лидеров, выбери светлую или тёмную тему и параметры бокового меню.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-6 space-y-4">
          <h3 class="font-black text-base">👤 Профиль в Таблице лидеров</h3>
          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1.5">Аватар студента</label>
            <div class="flex gap-2">
              ${avatars.map(av => `
                <button onclick="updateUserSetting('avatar', '${av}')" class="w-11 h-11 rounded-xl text-xl flex items-center justify-center border-2 ${u.avatar === av ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950' : 'border-slate-200 dark:border-slate-700'}">
                  ${av}
                </button>
              `).join("")}
            </div>
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Имя в рейтинге</label>
            <input id="set-name" type="text" value="${u.name}" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-sm font-semibold" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Email аккаунта</label>
            <input id="set-email" type="email" value="${u.email}" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-sm font-semibold" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Целевой уровень CEFR</label>
              <select id="set-cefr" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl px-3 py-2 text-xs font-bold">
                <option value="B1 Intermediate" ${u.cefrTarget === 'B1 Intermediate' ? 'selected' : ''}>B1 Intermediate</option>
                <option value="B2 Upper-Intermediate" ${u.cefrTarget === 'B2 Upper-Intermediate' ? 'selected' : ''}>B2 Upper-Intermediate</option>
                <option value="C1 Advanced" ${u.cefrTarget === 'C1 Advanced' ? 'selected' : ''}>C1 Advanced</option>
              </select>
            </div>
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Дневная цель (XP)</label>
              <select id="set-goal" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl px-3 py-2 text-xs font-bold">
                <option value="100" ${u.dailyGoalXp == 100 ? 'selected' : ''}>100 XP</option>
                <option value="150" ${u.dailyGoalXp == 150 ? 'selected' : ''}>150 XP</option>
                <option value="250" ${u.dailyGoalXp == 250 ? 'selected' : ''}>250 XP</option>
              </select>
            </div>
          </div>

          <button onclick="saveProfileForm()" class="w-full duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-extrabold py-2.5 rounded-xl text-xs">
            💾 Сохранить профиль
          </button>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-6 space-y-4">
          <h3 class="font-black text-base">🎨 Интерфейс и тема</h3>

          <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div>
              <div class="font-extrabold text-sm">Тема оформления</div>
              <div class="text-xs text-slate-500">Светлая или тёмная тема сайта</div>
            </div>
            <button onclick="toggleThemeMode()" class="duo-btn px-4 py-2 rounded-xl text-xs font-extrabold ${u.theme === 'dark' ? 'bg-amber-400 border-amber-600 text-slate-950' : 'bg-slate-800 border-slate-950 text-white'}">
              ${u.theme === "dark" ? "☀️ Светлая тема" : "🌙 Тёмная тема"}
            </button>
          </div>

          <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div>
              <div class="font-extrabold text-sm">Боковая панель слева</div>
              <div class="text-xs text-slate-500">Развёрнутое или компактное меню</div>
            </div>
            <button onclick="toggleSidebarCollapse(); renderSettingsPage();" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              ${u.sidebarCollapsed ? "Развернуть меню" : "Свернуть меню"}
            </button>
          </div>

          <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div>
              <div class="font-extrabold text-sm">Звуковые эффекты (Web Audio)</div>
              <div class="text-xs text-slate-500">Мелодия при начислении XP и повышении ранга</div>
            </div>
            <input type="checkbox" ${u.soundEffects ? "checked" : ""} onchange="updateUserSetting('soundEffects', this.checked)" class="w-5 h-5 accent-emerald-500" />
          </div>

          <div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2">
            <div class="font-extrabold text-xs text-indigo-800 dark:text-indigo-200 uppercase">🔐 Доступ преподавателя (Админ-студия уроков)</div>
            <p class="text-[11px] text-slate-500">Обычным студентам добавление уроков недоступно. Введи ключ преподавателя (код: <strong>oxford2026</strong>), чтобы открыть Админ-студию в меню:</p>
            ${u.isAdminAuthenticated ? `
              <div class="flex items-center justify-between gap-2 pt-1">
                <span class="text-xs font-extrabold text-emerald-600">✅ Режим преподавателя активен</span>
                <div class="flex gap-1.5">
                  <button onclick="navigateTo('admin')" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">Открыть студию</button>
                  <button onclick="lockAdminSession()" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold">Выйти</button>
                </div>
              </div>
            ` : `
              <div class="flex gap-2 pt-1">
                <input id="admin-pin-input" type="password" placeholder="Код преподавателя (oxford2026)" class="flex-1 border border-indigo-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-1.5 text-xs font-mono" />
                <button onclick="unlockAdminWithPin()" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">Войти</button>
              </div>
            `}
          </div>

          <div class="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-2">
            <div class="font-extrabold text-xs text-rose-800 dark:text-rose-200 uppercase">Сброс данных</div>
            <button onclick="resetAllProgress()" class="w-full px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">
              🔄 Сбросить прогресс и анти-абуз метки
            </button>
          </div>
        </div>
      </div>

      <div class="duo-card bg-white dark:bg-slate-800 p-6 space-y-4">
        <h3 class="font-black text-base">🔌 Параметры модели (макет, вызовов API нет)</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Base URL</label>
            <input id="set-api-url" type="text" value="${api.baseUrl}" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-mono" />
          </div>
          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Модель</label>
            <input id="set-api-model" type="text" value="${api.model}" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-mono" />
          </div>
          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">API Key</label>
            <input id="set-api-key" type="password" disabled placeholder="Офлайн-режим. Ключ не нужен" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-mono" />
          </div>
        </div>
        <button onclick="saveApiForm()" class="duo-btn bg-indigo-600 hover:bg-indigo-500 border-indigo-800 text-white font-bold px-5 py-2 rounded-xl text-xs">
          Сохранить параметры API
        </button>
      </div>
    </div>
  `;
}

function updateUserSetting(key, val) {
  appState.user[key] = val;
  saveAppState();
  showToast("Настройка сохранена", `${key}: ${val}`, "emerald");
  refreshCurrentView();
}

function toggleThemeMode() {
  appState.user.theme = appState.user.theme === "dark" ? "light" : "dark";
  saveAppState();
  refreshCurrentView();
}

function unlockAdminWithPin() {
  const pin = document.getElementById("admin-pin-input")?.value.trim();
  if (pin === "oxford2026" || pin === "admin") {
    appState.user.isAdminAuthenticated = true;
    logEvent("Security Guard", "Преподаватель авторизован в Админ-студии", "ADMIN_OK");
    saveAppState();
    playFeedbackSound("fanfare");
    showToast("Доступ преподавателя открыт! 🔓", "Теперь в левом меню доступна Админ-студия уроков", "emerald");
    navigateTo("admin");
  } else {
    playFeedbackSound("warn");
    showToast("Неверный ключ преподавателя", "Подсказка для теста: введи oxford2026", "rose");
  }
}

function saveProfileForm() {
  const name = document.getElementById("set-name")?.value.trim();
  const email = document.getElementById("set-email")?.value.trim();
  const cefr = document.getElementById("set-cefr")?.value;
  const goal = parseInt(document.getElementById("set-goal")?.value || "150", 10);
  if (name) appState.user.name = name;
  if (email) appState.user.email = email;
  if (cefr) appState.user.cefrTarget = cefr;
  appState.user.dailyGoalXp = goal;
  saveAppState();
  showToast("Профиль обновлён!", `${appState.user.name} • Таблица лидеров синхронизирована`, "emerald");
  refreshCurrentView();
}

function saveApiForm() {
  appState.api.baseUrl = document.getElementById("set-api-url")?.value.trim() || appState.api.baseUrl;
  appState.api.model = document.getElementById("set-api-model")?.value.trim() || appState.api.model;
  appState.api.apiKey = document.getElementById("set-api-key")?.value.trim() || "";
  saveAppState();
  showToast("Параметры LLM API сохранены!", appState.api.model, "indigo");
}

function resetAllProgress() {
  localStorage.removeItem("oxford_fox_state_v3");
  appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  currentQuizAnswers = {};
  saveAppState();
  showToast("Состояние сброшено", "Все показатели возвращены к начальным", "rose");
  refreshCurrentView();
}

function renderDebugPage() {
  const container = document.getElementById("debug-dynamic-root");
  if (!container) return;

  const s = appState.stats;
  const myRank = getUserRank();
  const weakRows = Object.entries(appState.weakSpots).sort((a, b) => b[1].weight - a[1].weight).map(([topic, data]) => {
    const pct = Math.min(100, Math.round((data.weight / 5) * 100));
    const safeTopic = topic.replace(/'/g, "\\'");
    return `
      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-extrabold text-emerald-400">[Unit ${data.unit}]</span>
            <span class="text-xs font-bold text-white ml-1">${topic}</span>
          </div>
          <span class="text-[11px] font-mono text-rose-400">
            Weight: ${data.weight.toFixed(2)} | S=${data.stability} | D=${data.difficulty} | Next: ${data.intervalDays}d
          </span>
        </div>
        <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div class="bg-rose-500 h-full transition-all" style="width:${pct}%"></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span class="text-[11px] text-slate-400 font-mono">Последняя ошибка: ${escapeText(data.lastMistake)}</span>
          <div class="flex gap-1.5">
            <button onclick="rateFSRS('${safeTopic}', 1)" class="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold">1. Again</button>
            <button onclick="rateFSRS('${safeTopic}', 2)" class="px-2 py-1 rounded bg-amber-600 text-white text-[10px] font-bold">2. Hard (+15 XP)</button>
            <button onclick="rateFSRS('${safeTopic}', 3)" class="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold">3. Good (+15 XP)</button>
            <button onclick="rateFSRS('${safeTopic}', 4)" class="px-2 py-1 rounded bg-sky-600 text-white text-[10px] font-bold">4. Easy (+15 XP)</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const logsHtml = appState.debugLogs.map(item => `
    <div class="flex items-start justify-between gap-3 py-1.5 border-b border-slate-800 text-[11px] font-mono">
      <span class="text-slate-500 shrink-0">${item.time}</span>
      <span class="text-amber-400 font-bold shrink-0">[${item.agent}]</span>
      <span class="text-slate-200 flex-1">${item.event}</span>
      <span class="text-emerald-400 font-bold shrink-0">${item.delta}</span>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="space-y-6">
      <div class="duo-card bg-slate-900 text-white p-6 border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-xs font-mono uppercase tracking-wider text-emerald-400">OxfordFox • Локальный симулятор на JavaScript</span>
          <h2 class="text-2xl font-black mt-0.5">🧪 Лаборатория отладки (Debug Console)</h2>
          <p class="text-xs text-slate-400 mt-1">
            Проверяй работу всех 5 агентов, эвристику повторения, защиту от повторного клика по видео и динамическое продвижение в Таблице лидеров.
          </p>
        </div>
        <button onclick="resetAllProgress()" class="duo-btn bg-rose-600 border-rose-800 text-white text-xs font-extrabold px-4 py-2 rounded-xl">
          🔄 Сбросить State
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="duo-card bg-white dark:bg-slate-800 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-400 uppercase">Опыт (XP ⚡ & Лига)</div>
          <div class="text-2xl font-black text-amber-500">${s.xp} XP • #${myRank} место</div>
          <div class="flex gap-2 pt-1">
            <button onclick="modifyXP(50, 'Debug: Тест +50 XP')" class="flex-1 duo-btn bg-amber-500 border-amber-700 text-slate-950 text-xs font-black py-1.5 rounded-lg">+50 XP</button>
            <button onclick="modifyXP(150, 'Debug: Тест обгона в Лиге')" class="flex-1 duo-btn bg-indigo-600 border-indigo-800 text-white text-xs font-bold py-1.5 rounded-lg">+150 XP</button>
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-400 uppercase">Ударный режим (Streak 🔥)</div>
          <div class="text-2xl font-black text-orange-500">${s.streak} дней 🔥</div>
          <div class="flex gap-2 pt-1">
            <button onclick="appState.stats.streak += 1; logEvent('Streak Engine', 'Увеличен ударный режим', '+1 день 🔥'); saveAppState(); refreshCurrentView();" class="flex-1 duo-btn bg-orange-500 border-orange-700 text-white text-xs font-bold py-1.5 rounded-lg">+1 день 🔥</button>
            <button onclick="appState.stats.streak = 1; saveAppState(); refreshCurrentView();" class="flex-1 duo-btn bg-slate-200 dark:bg-slate-700 border-slate-400 text-xs font-bold py-1.5 rounded-lg">Сброс</button>
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-400 uppercase">Анти-абуз реестр (Защита XP)</div>
          <div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
            Просмотрено видео: ${(s.watchedVideos || []).length} • Заданий: ${(s.claimedQuizzes || []).length}
          </div>
          <p class="text-[11px] text-slate-500">Защищает от повторного фарма XP на одном и том же видео или вопросе.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 duo-card bg-slate-950 text-slate-100 p-5 border-slate-800 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-black text-base text-emerald-400">🧠 Память Агента #3 и Симулятор FSRS (Агент #4)</h3>
            <button onclick="recordMistakeInMemory('Reported Questions Word Order', '8A', 'asked where did I live -> asked where I lived'); refreshCurrentView();" class="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold">
              + Симулировать ошибку (Unit 8A)
            </button>
          </div>
          <div class="space-y-3">
            ${weakRows}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="duo-card bg-slate-950 text-slate-100 p-5 border-slate-800">
            <h3 class="font-black text-sm text-indigo-400 mb-2">📡 Журнал событий 5 агентов</h3>
            <div class="max-h-56 overflow-y-auto space-y-1">
              ${logsHtml}
            </div>
          </div>

          <div class="duo-card bg-slate-950 text-slate-100 p-5 border-slate-800">
            <h3 class="font-black text-sm text-amber-400 mb-2">📄 JSON Профиль состояния (localStorage)</h3>
            <pre class="text-[11px] text-emerald-300 font-mono overflow-x-auto max-h-60 bg-slate-900 p-3 rounded-xl">${escapeText(JSON.stringify({ stats: appState.stats, customLessonsCount: (appState.customLessons || []).length, weakSpots: appState.weakSpots }, null, 2))}</pre>
          </div>
        </div>
      </div>
    </div>
  `;
}

window.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  updateSidebarHud();
  refreshCurrentView();
});