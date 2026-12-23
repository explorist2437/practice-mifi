// Уроки курса. Файл читают и сайт, и агенты (backend/course.py), поэтому после знака = должен быть чистый JSON.
window.DEFAULT_LESSONS = [
  {
    "id": "1A",
    "unit": "Unit 1A",
    "fileGroup": "File 1–2: Present, Future & Experiences",
    "title": "Present Simple & Continuous; Action vs Non-Action Verbs",
    "cefr": "CEFR B1",
    "category": "Grammar & Food Vocabulary",
    "xpReward": 50,
    "estTime": "15 мин",
    "youtubeId": "7dvV6oPbRxE",
    "youtubeUrl": "https://www.youtube.com/watch?v=7dvV6oPbRxE",
    "youtubeTitle": "Present Simple and Present Continuous Tenses — Oxford Online English",
    "summary": "Разбираем разницу между регулярными фактами, процессами прямо сейчас и глаголами состояния (non-action / stative verbs), которые не употребляются в Continuous.",
    "rules": [
      {
        "heading": "1. Present Simple vs Present Continuous",
        "body": "Используйте Present Simple для постоянных ситуаций, привычек и расписаний (usually, always, every day). Используйте Present Continuous (am/is/are + V-ing) для действий в момент речи или во временном периоде вокруг настоящего (now, at the moment, this week)."
      },
      {
        "heading": "2. Action vs Non-Action (Stative) Verbs",
        "body": "Глаголы состояния (agree, believe, belong, depend, forget, hate, know, like, love, matter, mean, need, prefer, realize, remember, seem, want) описывают состояния и чувства — они используются ТОЛЬКО в Present Simple."
      },
      {
        "heading": "3. Глаголы с двойным значением (have, think, see, look)",
        "body": "'I have a car' (владение = Simple) vs 'I am having dinner' (действие = Continuous). 'I think you're right' (мнение = Simple) vs 'What are you thinking about?' (процесс мысли = Continuous)."
      }
    ],
    "examples": [
      {
        "en": "We usually eat out on Fridays, but tonight we are cooking at home.",
        "ru": "Обычно по пятницам мы едим вне дома, но сегодня готовим дома.",
        "tag": "Contrast"
      },
      {
        "en": "I don't believe you right now. You need to tell the truth.",
        "ru": "Я тебе сейчас не верю (believe и need — non-action verbs).",
        "tag": "Non-Action"
      },
      {
        "en": "She is having a shower at the moment.",
        "ru": "Она сейчас принимает душ (have a shower = действие).",
        "tag": "Dual Verb"
      }
    ],
    "vocab": [
      {
        "word": "cut down on",
        "pron": "/kʌt daʊn ɒn/",
        "meaning": "сократить потребление (сахара, кофе)"
      },
      {
        "word": "eat out",
        "pron": "/iːt aʊt/",
        "meaning": "питаться вне дома (в ресторане)"
      },
      {
        "word": "takeaway food",
        "pron": "/ˈteɪkəweɪ fuːd/",
        "meaning": "еда навынос"
      },
      {
        "word": "wholemeal bread",
        "pron": "/ˈhəʊlmiːl bred/",
        "meaning": "цельнозерновой хлеб"
      }
    ],
    "quiz": [
      {
        "q": "Выбери правильную форму по правилу Oxford 1A: «Sorry, I can't talk right now — I ___ dinner with my family.»",
        "options": [
          "have",
          "am having",
          "having",
          "has"
        ],
        "correct": "am having",
        "explain": "В выражении 'have dinner' глагол have означает процесс/действие, поэтому в момент речи используем Present Continuous."
      },
      {
        "q": "Какое предложение грамматически ВЕРНОЕ?",
        "options": [
          "I am needing a new laptop this week.",
          "She isn't knowing the answer.",
          "What are you thinking about right now?",
          "This bag is belonging to Sarah."
        ],
        "correct": "What are you thinking about right now?",
        "explain": "Need, know и belong — stative verbs. Think в значении «обдумывать» — активное действие."
      },
      {
        "q": "Дополни диалог: «A: What ___ your brother do? B: He's an architect, but he ___ working at the moment.»",
        "options": [
          "does / isn't",
          "is / doesn't",
          "do / isn't",
          "does / doesn't"
        ],
        "correct": "does / isn't",
        "explain": "Постоянная профессия — Present Simple (What does he do?), временная ситуация сейчас — Present Continuous (isn't working)."
      }
    ]
  },
  {
    "id": "1B",
    "unit": "Unit 1B",
    "fileGroup": "File 1–2: Present, Future & Experiences",
    "title": "Future Forms: Present Continuous, Be Going To, Will / Shall",
    "cefr": "CEFR B1",
    "category": "Future & Family",
    "xpReward": 55,
    "estTime": "18 мин",
    "youtubeId": "UISiuiPd_FY",
    "youtubeUrl": "https://www.youtube.com/watch?v=UISiuiPd_FY",
    "youtubeTitle": "Will vs Be Going To vs Present Continuous — Future Forms",
    "summary": "Как выбирать между 4 способами выразить будущее: договорённости, планы, очевидные прогнозы, спонтанные решения и предложения с Shall.",
    "rules": [
      {
        "heading": "1. Be going to + Infinitive (Планы и очевидные прогнозы)",
        "body": "Используем для намерений (решение уже принято: I'm going to buy a car) и прогнозов с видимыми признаками (Look at those clouds! It's going to rain)."
      },
      {
        "heading": "2. Present Continuous (Подтверждённые личные договорённости)",
        "body": "Для встреч в ежедневнике с указанием времени/места: 'I'm meeting Jane at 6:00 PM', 'We're getting married in October'."
      },
      {
        "heading": "3. Will / Won't и Shall I / Shall we...?",
        "body": "Will — для спонтанных решений (I'll answer the phone!), обещаний и предложений. В вопросах-предложениях от 1-го лица (I / we) используем SHALL: 'Shall I carry your bag?', 'Shall we eat out tonight?'."
      }
    ],
    "examples": [
      {
        "en": "I'm seeing the dentist tomorrow at 10:30 AM.",
        "ru": "Я иду к стоматологу завтра в 10:30 (запись подтверждена).",
        "tag": "Arrangement"
      },
      {
        "en": "Your bag looks heavy. Shall I carry it for you?",
        "ru": "Твоя сумка выглядит тяжёлой. Давай я её понесу? (Предложение с I -> Shall I).",
        "tag": "Offer (Shall)"
      },
      {
        "en": "A: There's no milk. B: Don't worry, I'll buy some now.",
        "ru": "Мгновенное решение в разговоре -> Will.",
        "tag": "Instant Decision"
      }
    ],
    "vocab": [
      {
        "word": "extended family",
        "pron": "/ɪkˌstendɪd ˈfæməli/",
        "meaning": "большая семья со всеми родственниками"
      },
      {
        "word": "only child",
        "pron": "/ˌəʊnli ˈtʃaɪld/",
        "meaning": "единственный ребёнок в семье"
      },
      {
        "word": "sibling",
        "pron": "/ˈsɪblɪŋ/",
        "meaning": "родной брат или сестра"
      },
      {
        "word": "get on well with",
        "pron": "/ɡet ɒn wel wɪð/",
        "meaning": "отлично ладить с кем-либо"
      }
    ],
    "quiz": [
      {
        "q": "«The phone is ringing! — Okay, I ___ answer it.»",
        "options": [
          "am going to",
          "will",
          "am answering",
          "shall"
        ],
        "correct": "will",
        "explain": "Спонтанное решение, принятое в секунду разговора, передаётся через will."
      },
      {
        "q": "Как правильно предложить помощь по стандарту Oxford British English: «___ I open the window?»",
        "options": [
          "Will",
          "Do",
          "Shall",
          "Are"
        ],
        "correct": "Shall",
        "explain": "В вопросах-предложениях с I и we используется Shall I...? / Shall we...?"
      },
      {
        "q": "«Look at the traffic! We ___ late for the flight.»",
        "options": [
          "are going to be",
          "will be",
          "shall be",
          "are being"
        ],
        "correct": "are going to be",
        "explain": "Прогноз на основе очевидного факта перед глазами (Look at the traffic!) строится через be going to."
      }
    ]
  },
  {
    "id": "2A",
    "unit": "Unit 2A",
    "fileGroup": "File 1–2: Present, Future & Experiences",
    "title": "Present Perfect vs Past Simple (Money & Experiences)",
    "cefr": "CEFR B1",
    "category": "Core Grammar",
    "xpReward": 60,
    "estTime": "20 мин",
    "youtubeId": "Gyur6S_H9vE",
    "youtubeUrl": "https://www.youtube.com/watch?v=Gyur6S_H9vE",
    "youtubeTitle": "What is the difference between the Past Simple and the Present Perfect? — Oxford English Now",
    "summary": "Ключевое различие B1: когда важно точное время в прошлом (Past Simple), а когда жизненный опыт или результат сейчас (Present Perfect).",
    "rules": [
      {
        "heading": "1. Present Perfect (have/has + V3) — Опыт и результат в настоящем",
        "body": "Используем для жизненного опыта без указания даты (I've been to London twice) и недавних действий с результатом сейчас (I've just lost my keys). Маркеры: ever, never, just, already, yet, recently."
      },
      {
        "heading": "2. Past Simple (V2 / did) — Завершённое прошлое с точным временем",
        "body": "Если есть вопрос 'When?' или маркер прошлого (yesterday, last night, in 2020, two days ago), обязательно используем Past Simple: 'I saw him yesterday'."
      },
      {
        "heading": "3. Been to vs Gone to",
        "body": "'He has been to Paris' = съездил и уже вернулся. 'He has gone to Paris' = уехал и сейчас находится там."
      }
    ],
    "examples": [
      {
        "en": "I've bought a new jacket! — Where did you buy it?",
        "ru": "Новость (Present Perfect) -> Детали с вопросом Where/When (Past Simple).",
        "tag": "Tense Shift"
      },
      {
        "en": "Have you finished your report yet? — Yes, I've just sent it.",
        "ru": "Yet в вопросах/отрицаниях в конце, just перед смысловым глаголом.",
        "tag": "Just / Yet"
      },
      {
        "en": "Where's Tom? — He's gone to the bank.",
        "ru": "Он ушёл в банк и ещё не вернулся (has gone to).",
        "tag": "Been vs Gone"
      }
    ],
    "vocab": [
      {
        "word": "afford",
        "pron": "/əˈfɔːd/",
        "meaning": "позволить себе финансово"
      },
      {
        "word": "borrow from / lend to",
        "pron": "/ˈbɒrəʊ / lend/",
        "meaning": "занимать у (from) / одалживать кому-то (to)"
      },
      {
        "word": "charge",
        "pron": "/tʃɑːdʒ/",
        "meaning": "брать плату за услугу"
      },
      {
        "word": "mortgage",
        "pron": "/ˈmɔːɡɪdʒ/",
        "meaning": "ипотечный кредит"
      }
    ],
    "quiz": [
      {
        "q": "Исправь частую ошибку: «I ___ him at the conference two days ago.»",
        "options": [
          "have seen",
          "saw",
          "had seen",
          "have saw"
        ],
        "correct": "saw",
        "explain": "С маркером точного времени в прошлом (two days ago) всегда используется Past Simple."
      },
      {
        "q": "«Anna isn't at the office today. She has ___ to Madrid for a conference.»",
        "options": [
          "been",
          "gone",
          "went",
          "being"
        ],
        "correct": "gone",
        "explain": "Анна всё ещё в Мадриде (её нет в офисе), поэтому has gone to."
      },
      {
        "q": "«Can I borrow £20 ___ you until tomorrow?»",
        "options": [
          "to",
          "from",
          "of",
          "on"
        ],
        "correct": "from",
        "explain": "Borrow FROM somebody (занять у кого-то), lend TO somebody (одолжить кому-то)."
      }
    ]
  },
  {
    "id": "2B",
    "unit": "Unit 2B",
    "fileGroup": "File 1–2: Present, Future & Experiences",
    "title": "Present Perfect Simple vs Present Perfect Continuous",
    "cefr": "CEFR B1",
    "category": "Aspect & Duration",
    "xpReward": 65,
    "estTime": "20 мин",
    "youtubeId": "YwY1SvH3Mp8",
    "youtubeUrl": "https://www.youtube.com/watch?v=YwY1SvH3Mp8",
    "youtubeTitle": "How to Use the Present Perfect Simple and Present Perfect Continuous — Oxford Online English",
    "summary": "Как сказать о действии, которое началось в прошлом и продолжается до сих пор (How long have you been learning English?), и когда важен процесс vs количество.",
    "rules": [
      {
        "heading": "1. Present Perfect Continuous (have/has been + V-ing) с FOR и SINCE",
        "body": "Для длительных действий, начавшихся в прошлом и продолжающихся сейчас: 'I have been waiting for twenty minutes', 'She has been working here since May'."
      },
      {
        "heading": "2. Фокус на процессе vs Фокус на завершённом количестве",
        "body": "Continuous подчёркивает длительность или недавний процесс с видимым следом (I've been painting the kitchen). Simple подчёркивает завершённый результат и точное число (I've written three emails this morning)."
      },
      {
        "heading": "3. Non-action verbs только в Present Perfect Simple",
        "body": "С глаголами состояния (know, have, be, like) даже с for и since используем Simple: 'I've known Alex for ten years'."
      }
    ],
    "examples": [
      {
        "en": "How long have you been learning English?",
        "ru": "Как давно ты учишь английский? (Процесс продолжается -> Continuous).",
        "tag": "Duration"
      },
      {
        "en": "I've known my best friend since primary school.",
        "ru": "Know — глагол состояния, поэтому только Present Perfect Simple.",
        "tag": "Stative Rule"
      },
      {
        "en": "She has been cooking all afternoon — she has made three cakes!",
        "ru": "Процесс (has been cooking) vs количественный итог (has made three cakes).",
        "tag": "Process vs Quantity"
      }
    ],
    "vocab": [
      {
        "word": "filthy",
        "pron": "/ˈfɪlθi/",
        "meaning": "очень грязный (extreme adjective от dirty)"
      },
      {
        "word": "exhausted",
        "pron": "/ɪɡˈzɔːstɪd/",
        "meaning": "совершенно измотанный (very tired)"
      },
      {
        "word": "freezing",
        "pron": "/ˈfriːzɪŋ/",
        "meaning": "ледяной / очень холодный (very cold)"
      },
      {
        "word": "terrified",
        "pron": "/ˈterɪfaɪd/",
        "meaning": "в ужасе (very afraid)"
      }
    ],
    "quiz": [
      {
        "q": "Выбери правильную форму: «We ___ each other since we were at university.»",
        "options": [
          "have been knowing",
          "have known",
          "knew",
          "are knowing"
        ],
        "correct": "have known",
        "explain": "Глагол know — stative verb (состояние), он не употребляется в Continuous даже с предлогом since."
      },
      {
        "q": "Где акцент сделан на точном количестве завершённых действий?",
        "options": [
          "I have been writing emails all morning.",
          "I have written six emails this morning.",
          "I have been reading this book for a week.",
          "How long have you been waiting?"
        ],
        "correct": "I have written six emails this morning.",
        "explain": "Когда указано точное количество (six emails), используется Present Perfect Simple."
      },
      {
        "q": "Какое слово усиливает extreme adjectives (exhausted, freezing, filthy)?",
        "options": [
          "very",
          "absolutely",
          "a bit",
          "more"
        ],
        "correct": "absolutely",
        "explain": "С предельными прилагательными (extreme adjectives) используем 'absolutely' / 'completely' / 'really'."
      }
    ]
  },
  {
    "id": "3A",
    "unit": "Unit 3A",
    "fileGroup": "File 3–4: Comparisons, Articles & Modals",
    "title": "Comparatives & Superlatives (Transport & Cities)",
    "cefr": "CEFR B1",
    "category": "Grammar & Idioms",
    "xpReward": 55,
    "estTime": "15 мин",
    "youtubeId": "oGr7l3q7SMI",
    "youtubeUrl": "https://www.youtube.com/watch?v=oGr7l3q7SMI",
    "youtubeTitle": "Comparative & Superlative Adjectives — English with Lucy",
    "summary": "Продвинутые конструкции сравнения: much / a bit faster, (not) as...as, the same as и превосходная степень с Present Perfect + ever.",
    "rules": [
      {
        "heading": "1. Модификаторы сравнительной степени",
        "body": "Для усиления разницы перед сравнительной степенью ставим much / a lot / far (намного), а для смягчения — a bit / a little / slightly (немного): 'The train is much faster than the coach'."
      },
      {
        "heading": "2. Конструкции равенства: (not) as + adj/adv + as и the same as",
        "body": "'The bus isn't as expensive as the train'. 'Your bag is the same colour as mine'."
      },
      {
        "heading": "3. Superlatives + Present Perfect + ever",
        "body": "После превосходной степени часто идёт 'I've ever + V3': 'It's the best film I've ever seen'."
      }
    ],
    "examples": [
      {
        "en": "Cycling in rush hour is much quicker than driving.",
        "ru": "На велосипеде в час пик намного быстрее, чем на машине.",
        "tag": "Modifier"
      },
      {
        "en": "This laptop is just as powerful as the more expensive one.",
        "ru": "Этот ноутбук такой же мощный, как и более дорогой.",
        "tag": "As...As"
      },
      {
        "en": "That was the most difficult exam I've ever taken!",
        "ru": "Превосходная степень + Present Perfect + ever.",
        "tag": "Superlative"
      }
    ],
    "vocab": [
      {
        "word": "rush hour",
        "pron": "/ˈrʌʃ aʊə/",
        "meaning": "час пик"
      },
      {
        "word": "cycle lane",
        "pron": "/ˈsaɪkl leɪn/",
        "meaning": "велосипедная дорожка"
      },
      {
        "word": "pedestrian area",
        "pron": "/pəˈdestriən ˈeəriə/",
        "meaning": "пешеходная зона"
      },
      {
        "word": "speed limit",
        "pron": "/ˈspiːd lɪmɪt/",
        "meaning": "ограничение скорости"
      }
    ],
    "quiz": [
      {
        "q": "«Today's test was ___ harder than last week's.»",
        "options": [
          "more",
          "much",
          "very",
          "as"
        ],
        "correct": "much",
        "explain": "Перед сравнительной степенью (harder) используем much / a lot / a bit, но никогда не very."
      },
      {
        "q": "«My new flat isn't as big ___ my old house.»",
        "options": [
          "than",
          "as",
          "like",
          "from"
        ],
        "correct": "as",
        "explain": "Конструкция сравнения равенства/неравенства: (not) as ... as."
      },
      {
        "q": "«His car is the same model ___ mine.»",
        "options": [
          "than",
          "as",
          "like",
          "with"
        ],
        "correct": "as",
        "explain": "С выражением 'the same' всегда используется союз 'as' (the same ... as)."
      }
    ]
  },
  {
    "id": "3B",
    "unit": "Unit 3B",
    "fileGroup": "File 3–4: Comparisons, Articles & Modals",
    "title": "Articles: A / An, The, or Zero Article (—)",
    "cefr": "CEFR B1",
    "category": "Articles & Prepositions",
    "xpReward": 60,
    "estTime": "18 мин",
    "youtubeId": "4ZufR8iYL7w",
    "youtubeUrl": "https://www.youtube.com/watch?v=4ZufR8iYL7w",
    "youtubeTitle": "Articles in English: 5 Levels of Difficulty — Oxford Online English",
    "summary": "Системные правила артиклей Oxford B1: когда нужен The, когда A/An с профессиями и когда артикль вообще не ставится при обобщениях.",
    "rules": [
      {
        "heading": "1. Неопределённый артикль A / An",
        "body": "Используем с исчисляемыми существительными в ед. числе при первом упоминании, после there is, с профессиями (She's a lawyer) и в восклицаниях (What a lovely day!)."
      },
      {
        "heading": "2. Определённый артикль THE",
        "body": "Когда предмет уже упоминался или понятен из ситуации (Close the door), когда он единственный (the sun, the moon), с превосходной степенью (the best) и с местами досуга (go to the cinema / the theatre / the gym)."
      },
      {
        "heading": "3. Нулевой артикль (Zero Article —)",
        "body": "НЕ ставим артикль, когда говорим о вещах или людях ВООБЩЕ во мн. числе или с неисчисляемыми (Women talk more than men; Love is more important than money), а также в устойчивых выражениях go home, go to work, go to school, go to bed, by car/train."
      }
    ],
    "examples": [
      {
        "en": "I saw a dog in the garden. The dog was barking loudly.",
        "ru": "Первое упоминание (a dog) -> повторное упоминание того же пса (the dog).",
        "tag": "First vs Second"
      },
      {
        "en": "Dogs make great companions, and life is better with pets.",
        "ru": "Обобщение (собаки вообще, жизнь вообще) -> без артикля.",
        "tag": "Generalization"
      },
      {
        "en": "My sister goes to university by bus and comes home at 6 PM.",
        "ru": "Устойчивые сочетания: to university, by bus, come home — без артикля.",
        "tag": "Fixed Phrases"
      }
    ],
    "vocab": [
      {
        "word": "depend on",
        "pron": "/dɪˈpend ɒn/",
        "meaning": "зависеть от"
      },
      {
        "word": "spend money on",
        "pron": "/spend ˈmʌni ɒn/",
        "meaning": "тратить деньги на"
      },
      {
        "word": "apologize to sb for sth",
        "pron": "/əˈpɒlədʒaɪz/",
        "meaning": "извиняться перед кем-то за что-то"
      },
      {
        "word": "fed up with",
        "pron": "/fed ʌp wɪð/",
        "meaning": "сыт по горло чем-либо"
      }
    ],
    "quiz": [
      {
        "q": "Выбери правильные артикли: «___ money doesn't always bring ___ happiness.»",
        "options": [
          "The / the",
          "— / —",
          "A / a",
          "The / —"
        ],
        "correct": "— / —",
        "explain": "Абстрактные неисчисляемые существительные в общем смысле употребляются без артикля."
      },
      {
        "q": "«What time do you usually finish ___ work and go ___ home?»",
        "options": [
          "the / to",
          "— / —",
          "a / the",
          "the / —"
        ],
        "correct": "— / —",
        "explain": "В устойчивых выражениях finish work, go to work, go home артикли и предлог to не ставятся."
      },
      {
        "q": "Выбери верный предлог из таблицы Oxford 3B: «I'm really fed up ___ this rainy weather!»",
        "options": [
          "of",
          "with",
          "about",
          "at"
        ],
        "correct": "with",
        "explain": "Устойчивое сочетание прилагательного с предлогом: be fed up WITH something."
      }
    ]
  },
  {
    "id": "4A",
    "unit": "Unit 4A",
    "fileGroup": "File 3–4: Comparisons, Articles & Modals",
    "title": "Modals of Obligation & Ability: Must, Have to, Should, Be able to",
    "cefr": "CEFR B1",
    "category": "Modal Verbs",
    "xpReward": 65,
    "estTime": "20 мин",
    "youtubeId": "POFfLs0Uaio",
    "youtubeUrl": "https://www.youtube.com/watch?v=POFfLs0Uaio",
    "youtubeTitle": "Modal Verbs — Must, Have to and Should (Oxford Online English)",
    "summary": "Критические отличия между строгим запретом (mustn't) и отсутствием необходимости (don't have to), плюс замена can на be able to во всех временах.",
    "rules": [
      {
        "heading": "1. Have to vs Must и ловушка Mustn't vs Don't have to",
        "body": "В утверждениях must и have to близки по смыслу (обязанность), а в прошлом всегда HAD TO. В отрицаниях: 'mustn't' = СТРОГИЙ ЗАПРЕТ (нельзя), а 'don't have to' = НЕТ НЕОБХОДИМОСТИ (не обязательно)."
      },
      {
        "heading": "2. Should / Shouldn't и Ought to",
        "body": "Используются для совета и рекомендации: 'You should back up your files' = 'You ought to back up your files'."
      },
      {
        "heading": "3. Can, Could и Be able to (Способность во всех временах)",
        "body": "У глагола can есть только настоящее (can) и прошедшее (could). Для Present Perfect, Future, Infinitive и Gerund используем BE ABLE TO: 'I haven't been able to sleep recently', 'You'll be able to speak fluent English soon'."
      }
    ],
    "examples": [
      {
        "en": "You mustn't touch that wire — it's dangerous!",
        "ru": "Строгий запрет -> mustn't.",
        "tag": "Prohibition"
      },
      {
        "en": "You don't have to wear a tie on Fridays, it's casual day.",
        "ru": "Нет необходимости -> don't have to.",
        "tag": "No Obligation"
      },
      {
        "en": "I love being able to work from home twice a week.",
        "ru": "После глагола love нужен герундий (-ing) -> being able to.",
        "tag": "Be Able To"
      }
    ],
    "vocab": [
      {
        "word": "put phone on silent",
        "pron": "/pʊt ɒn ˈsaɪlənt/",
        "meaning": "перевести телефон в беззвучный режим"
      },
      {
        "word": "hang up",
        "pron": "/hæŋ ʌp/",
        "meaning": "повесить трубку"
      },
      {
        "word": "cut off",
        "pron": "/kʌt ɒf/",
        "meaning": "прервать связь (we were cut off)"
      },
      {
        "word": "frustrated vs frustrating",
        "pron": "/frʌˈstreɪtɪd/",
        "meaning": "-ed (чувство человека) vs -ing (причина эмоции)"
      }
    ],
    "quiz": [
      {
        "q": "«Entrance to the museum is free on Sundays. You ___ pay anything.»",
        "options": [
          "mustn't",
          "don't have to",
          "shouldn't",
          "can't"
        ],
        "correct": "don't have to",
        "explain": "Платить не обязательно (нет необходимости) -> don't have to."
      },
      {
        "q": "Почему нельзя сказать «I will can come tomorrow» и как правильно?",
        "options": [
          "I will be able to come tomorrow.",
          "I will could come tomorrow.",
          "I can to come tomorrow.",
          "I am able come tomorrow."
        ],
        "correct": "I will be able to come tomorrow.",
        "explain": "После модального глагола will нельзя поставить can — используем конструкцию will be able to + V1."
      },
      {
        "q": "Выбери правильное прилагательное (-ed или -ing): «The instructions were really ___, so I felt very ___.»",
        "options": [
          "confusing / confused",
          "confused / confusing",
          "confusing / confusing",
          "confused / confused"
        ],
        "correct": "confusing / confused",
        "explain": "Инструкции вызывают путаницу (confusing), а человек испытывает чувство (confused)."
      }
    ]
  },
  {
    "id": "5A",
    "unit": "Unit 5A",
    "fileGroup": "File 5–6: Narrative Tenses, Habits & Passive",
    "title": "Narrative Tenses: Past Simple, Past Continuous, Past Perfect",
    "cefr": "CEFR B1",
    "category": "Storytelling & Sport",
    "xpReward": 70,
    "estTime": "22 мин",
    "youtubeId": "iKi4Jy6r-0s",
    "youtubeUrl": "https://www.youtube.com/watch?v=iKi4Jy6r-0s",
    "youtubeTitle": "How to Use the Past Perfect & Narrative Tenses — Oxford Online English",
    "summary": "Как рассказывать истории по-английски: цепочка событий (Past Simple), фоновая сцена (Past Continuous) и предпрошедшее действие (Past Perfect).",
    "rules": [
      {
        "heading": "1. Past Simple vs Past Continuous",
        "body": "Past Simple — последовательные завершённые действия в рассказе (I arrived, checked in, and went to my room). Past Continuous (was/were + V-ing) — длительный фон в конкретный момент прошлого или прерванное действие: 'When they arrived, it was raining heavily'."
      },
      {
        "heading": "2. Past Perfect (had + V3) — «Прошлое до прошлого»",
        "body": "Используем, когда в рассказе о прошлом нужно вернуться ещё раньше назад и показать действие, которое завершилось ДО основного момента рассказа: 'When we got to the stadium, the match had already started'."
      }
    ],
    "examples": [
      {
        "en": "The sun was shining when we set off.",
        "ru": "Описание фоновой атмосферы истории (Past Continuous) + начало действия (Past Simple).",
        "tag": "Background"
      },
      {
        "en": "I couldn't get into my flat because I had forgotten my keys at work.",
        "ru": "Забыл ключи РАНЬШЕ (had forgotten), чем не смог войти (couldn't).",
        "tag": "Past Perfect"
      },
      {
        "en": "While the referee was looking the other way, the player scored.",
        "ru": "Длительный процесс (was looking) прерван коротким событием (scored).",
        "tag": "Interrupted"
      }
    ],
    "vocab": [
      {
        "word": "warm up",
        "pron": "/wɔːm ʌp/",
        "meaning": "разминаться перед тренировкой/матчем"
      },
      {
        "word": "get injured",
        "pron": "/ɡet ˈɪndʒəd/",
        "meaning": "получить травму"
      },
      {
        "word": "be sent off",
        "pron": "/bi sent ɒf/",
        "meaning": "быть удалённым с поля (красная карточка)"
      },
      {
        "word": "beat vs win",
        "pron": "/biːt / wɪn/",
        "meaning": "beat a team (победить соперника) vs win a match/medal"
      }
    ],
    "quiz": [
      {
        "q": "«When we arrived at the cinema, the film ___ already ___.»",
        "options": [
          "was / starting",
          "had / started",
          "has / started",
          "did / start"
        ],
        "correct": "had / started",
        "explain": "Фильм начался ДО того, как мы пришли в кинотеатр (предпрошедшее действие -> Past Perfect: had started)."
      },
      {
        "q": "«I ___ fast when the police officer stopped me.»",
        "options": [
          "drove",
          "was driving",
          "had driven",
          "have been driving"
        ],
        "correct": "was driving",
        "explain": "Длительное действие в процессе (was driving), которое было прервано коротким действием (stopped)."
      },
      {
        "q": "Выбери правильный глагол по словарю Oxford 5A (Sport): «Arsenal ___ Chelsea 2–0 in yesterday's final.»",
        "options": [
          "won",
          "beat",
          "gained",
          "scored"
        ],
        "correct": "beat",
        "explain": "С названием команды-соперника всегда используется глагол BEAT (beat a team). Win используется с матчем или трофеем."
      }
    ]
  },
  {
    "id": "5B",
    "unit": "Unit 5B",
    "fileGroup": "File 5–6: Narrative Tenses, Habits & Passive",
    "title": "Past Habits: Used to, Didn't use to, Would, Be/Get used to",
    "cefr": "CEFR B1",
    "category": "Past & Habits",
    "xpReward": 70,
    "estTime": "22 мин",
    "youtubeId": "tRq2X37Ax28",
    "youtubeUrl": "https://www.youtube.com/watch?v=tRq2X37Ax28",
    "youtubeTitle": "USED TO, WOULD, GET USED TO & BE USED TO — Oxford English Now",
    "summary": "Привычки и состояния в прошлом (used to vs would) и привыкание к чему-то в настоящем (be used to / get used to + V-ing).",
    "rules": [
      {
        "heading": "1. Used to / Didn't use to + Infinitive",
        "body": "Для привычек И состояний в прошлом, которые изменились: 'I used to have long hair', 'Did you use to play tennis?'. В вопросах и отрицаниях с did пишем 'use to' без -d."
      },
      {
        "heading": "2. Would + Infinitive (Только повторяющиеся действия!)",
        "body": "Would заменяет used to ТОЛЬКО с динамическими глаголами действия (Every summer we would swim in the lake). С глаголами состояния (live, be, have, know, like) использовать would НЕЛЬЗЯ!"
      },
      {
        "heading": "3. Be used to / Get used to + Noun / V-ing",
        "body": "'Be used to doing' = иметь привычку сейчас. 'Get used to doing' = быть в процессе привыкания к новому (I'm getting used to waking up early)."
      }
    ],
    "examples": [
      {
        "en": "We used to live in Leeds, but we moved to Bristol.",
        "ru": "Live — состояние, поэтому только used to live (не would live).",
        "tag": "State in Past"
      },
      {
        "en": "My grandmother would bake fresh bread every Sunday morning.",
        "ru": "Повторяющееся действие в прошлом -> можно would или used to.",
        "tag": "Action Habit"
      },
      {
        "en": "I still haven't got used to driving on the left.",
        "ru": "После get used to всегда идёт существительное или герундий (-ing).",
        "tag": "Get Used To"
      }
    ],
    "vocab": [
      {
        "word": "close friend",
        "pron": "/kləʊs frend/",
        "meaning": "близкий друг"
      },
      {
        "word": "keep in touch",
        "pron": "/kiːp ɪn tʌtʃ/",
        "meaning": "поддерживать связь"
      },
      {
        "word": "lose touch with",
        "pron": "/luːz tʌtʃ wɪð/",
        "meaning": "потерять связь с кем-либо"
      },
      {
        "word": "have a lot in common",
        "pron": "/hæv ə lɒt ɪn ˈkɒmən/",
        "meaning": "иметь много общего"
      }
    ],
    "quiz": [
      {
        "q": "В каком предложении НЕЛЬЗЯ использовать 'would'?",
        "options": [
          "Every Sunday we ___ visit our grandparents.",
          "I ___ be very shy when I was at primary school.",
          "My dad ___ read us a story every night.",
          "In summer we ___ go camping."
        ],
        "correct": "I ___ be very shy when I was at primary school.",
        "explain": "Be shy — состояние, а не повторяющееся динамическое действие. Используем только 'used to be'."
      },
      {
        "q": "«I moved to London last month, so I'm still not used to ___ on the left.»",
        "options": [
          "drive",
          "driving",
          "drove",
          "be driving"
        ],
        "correct": "driving",
        "explain": "В конструкции 'be/get used to' частица to — предлог, после которого требуется герундий (driving)."
      },
      {
        "q": "«She ___ like coffee, but now she drinks two cups a day.»",
        "options": [
          "didn't used to",
          "didn't use to",
          "wouldn't",
          "not used to"
        ],
        "correct": "didn't use to",
        "explain": "После didn't пишется начальная форма глагола без d: didn't use to."
      }
    ]
  },
  {
    "id": "6A",
    "unit": "Unit 6A",
    "fileGroup": "File 5–6: Narrative Tenses, Habits & Passive",
    "title": "The Passive Voice (All Tenses — Cinema & Film)",
    "cefr": "CEFR B1",
    "category": "Passive & Cinema",
    "xpReward": 75,
    "estTime": "20 мин",
    "youtubeId": "CmqOXaSUpFo",
    "youtubeUrl": "https://www.youtube.com/watch?v=CmqOXaSUpFo",
    "youtubeTitle": "How to Use the Passive Voice in English — Oxford Online English",
    "summary": "Как образуется и когда используется пассивный залог (be + V3) во всех временах на примере киноиндустрии: was directed by, is being filmed, has been nominated.",
    "rules": [
      {
        "heading": "1. Формула Passive Voice: BE (в нужном времени) + Past Participle (V3)",
        "body": "Меняется только глагол BE по временам, а смысловой глагол всегда остаётся в 3-й форме (V3): Present Simple (is/are made), Past Simple (was/were filmed), Present Continuous (is/are being built), Present Perfect (has/have been released), Future (will be shown)."
      },
      {
        "heading": "2. Предлог BY для указания автора или исполнителя",
        "body": "Если нужно уточнить, КЕМ совершено действие, используем предлог BY: 'Gladiator was directed by Ridley Scott'."
      }
    ],
    "examples": [
      {
        "en": "The Lord of the Rings was filmed in New Zealand.",
        "ru": "Past Simple Passive (was + V3).",
        "tag": "Past Passive"
      },
      {
        "en": "Wait a moment — the scene is being recorded right now.",
        "ru": "Present Continuous Passive (is being + V3).",
        "tag": "Continuous Passive"
      },
      {
        "en": "The soundtrack was composed by Hans Zimmer.",
        "ru": "Указание автора через предлог by.",
        "tag": "Agent with BY"
      }
    ],
    "vocab": [
      {
        "word": "be based on a book",
        "pron": "/bi beɪst ɒn/",
        "meaning": "быть основанным на книге"
      },
      {
        "word": "be dubbed into",
        "pron": "/bi dʌbd ˈɪntə/",
        "meaning": "быть дублированным на другой язык"
      },
      {
        "word": "plot / script",
        "pron": "/plɒt / skrɪpt/",
        "meaning": "сюжет / сценарий фильма"
      },
      {
        "word": "sequel",
        "pron": "/ˈsiːkwəl/",
        "meaning": "продолжение фильма (сиквел)"
      }
    ],
    "quiz": [
      {
        "q": "Выбери правильную форму Present Continuous Passive: «We can't enter the studio right now because a new scene ___.»",
        "options": [
          "is filming",
          "is being filmed",
          "has been filmed",
          "was filmed"
        ],
        "correct": "is being filmed",
        "explain": "Действие происходит прямо сейчас (right now) над сценой -> Present Continuous Passive (is being + V3)."
      },
      {
        "q": "«Inception ___ directed ___ Christopher Nolan in 2010.»",
        "options": [
          "was / by",
          "is / from",
          "has been / by",
          "was / with"
        ],
        "correct": "was / by",
        "explain": "Точный год в прошлом (2010) требует Past Simple Passive (was directed), а автор вводится предлогом by."
      },
      {
        "q": "Как сказать «Фильм снят по мотивам реальной истории» (Oxford Cinema Vocab)?",
        "options": [
          "The film is based on a true story.",
          "The film is set on a true story.",
          "The film is played on a true story.",
          "The film is dubbed on a true story."
        ],
        "correct": "The film is based on a true story.",
        "explain": "Be based on = быть основанным на; be set in = происходить (о месте/времени действия фильма)."
      }
    ]
  },
  {
    "id": "6B",
    "unit": "Unit 6B",
    "fileGroup": "File 5–6: Narrative Tenses, Habits & Passive",
    "title": "Modals of Deduction: Might, Can't, Must (Present Evidence)",
    "cefr": "CEFR B1+",
    "category": "Deduction & Logic",
    "xpReward": 75,
    "estTime": "18 мин",
    "youtubeId": "FMGxeChtYLc",
    "youtubeUrl": "https://www.youtube.com/watch?v=FMGxeChtYLc",
    "youtubeTitle": "Modal Verbs of Possibility & Deduction — Oxford Online English",
    "summary": "Как делать логические выводы о настоящем: когда мы уверены на 99% (must be), когда уверены, что это невозможно (can't be), и когда сомневаемся (might/may/could be).",
    "rules": [
      {
        "heading": "1. MIGHT / MAY / COULD + V1 (Возможно, ~50% уверенности)",
        "body": "Когда мы предполагаем, что что-то возможно, но не уверены: 'Don't call him now, he might be asleep'. В отрицании для «возможно, не» используем might not / may not."
      },
      {
        "heading": "2. MUST + V1 (Должно быть, это точно так) vs CAN'T + V1 (Не может быть!)",
        "body": "'She must be exhausted' (уверены, что да). Отрицательной парой к must в дедукции является CAN'T (а НЕ mustn't!): 'That can't be Claire's car — she doesn't know how to drive!'."
      }
    ],
    "examples": [
      {
        "en": "Nobody is answering the door. They must be out.",
        "ru": "Логический вывод «Должно быть, их нет дома» -> must be.",
        "tag": "Sure True (Must)"
      },
      {
        "en": "He can't be a university professor — he looks about nineteen!",
        "ru": "«Не может быть, чтобы он был профессором!» -> can't be.",
        "tag": "Impossible (Can't)"
      },
      {
        "en": "Take an umbrella — it might rain later this afternoon.",
        "ru": "Предположение 50/50 -> might / may / could.",
        "tag": "Possibility"
      }
    ],
    "vocab": [
      {
        "word": "stare at",
        "pron": "/steər æt/",
        "meaning": "пристально смотреть / уставиться"
      },
      {
        "word": "point at",
        "pron": "/pɔɪnt æt/",
        "meaning": "указывать пальцем на"
      },
      {
        "word": "nod your head",
        "pron": "/nɒd jɔː hed/",
        "meaning": "кивать головой"
      },
      {
        "word": "whistle",
        "pron": "/ˈwɪsl/",
        "meaning": "насвистывать"
      }
    ],
    "quiz": [
      {
        "q": "Выбери правильный модальный глагол дедукции: «You've just eaten a whole pizza! You ___ be hungry again!»",
        "options": [
          "mustn't",
          "can't",
          "might not",
          "shouldn't"
        ],
        "correct": "can't",
        "explain": "Для выражения «Не может быть, чтобы ты снова был голоден!» используется только CAN'T be."
      },
      {
        "q": "«Look at her diamond ring! It ___ cost a fortune.»",
        "options": [
          "can",
          "must",
          "can't",
          "ought"
        ],
        "correct": "must",
        "explain": "Логическая уверенность («Должно быть, оно стоит целое состояние») передаётся через must."
      },
      {
        "q": "Как сказать «Возможно, она не придёт на вечеринку»?",
        "options": [
          "She might not come to the party.",
          "She couldn't come to the party.",
          "She can't come to the party.",
          "She mustn't come to the party."
        ],
        "correct": "She might not come to the party.",
        "explain": "Отрицательное предположение («возможно, не») строится через might not / may not."
      }
    ]
  },
  {
    "id": "7A",
    "unit": "Unit 7A",
    "fileGroup": "File 7–10: Conditionals, Reported Speech & Clauses",
    "title": "First & Second Conditionals + Future Time Clauses",
    "cefr": "CEFR B1+",
    "category": "Conditionals & Education",
    "xpReward": 80,
    "estTime": "22 мин",
    "youtubeId": "tfSi3foze3Q",
    "youtubeUrl": "https://www.youtube.com/watch?v=tfSi3foze3Q",
    "youtubeTitle": "Using Conditional Sentences in English — Oxford Online English",
    "summary": "Реальные условия в будущем (First Conditional с unless, as soon as, until) против воображаемых ситуаций сейчас (Second Conditional: If I were you...).",
    "rules": [
      {
        "heading": "1. First Conditional & Future Time Clauses",
        "body": "If / unless / when / as soon as / until + Present Simple, Will / Won't + V1. После союзов времени и условия НИКОГДА не ставится will!"
      },
      {
        "heading": "2. Second Conditional (Нереальное настоящее/будущее)",
        "body": "If + Past Simple, Would / Wouldn't + V1: 'If I had more money, I'd travel around the world'. В совете используем 'If I were you, I'd...'."
      }
    ],
    "examples": [
      {
        "en": "I'll call you as soon as I get my exam results.",
        "ru": "После as soon as ставим Present Simple (get), а не will get.",
        "tag": "Time Clause"
      },
      {
        "en": "If I were you, I'd apply for that scholarship.",
        "ru": "Классическая формула совета во 2nd Conditional.",
        "tag": "Advice"
      },
      {
        "en": "We'll eat outside unless it rains.",
        "ru": "Unless + утвердительный глагол (unless it rains).",
        "tag": "Unless"
      }
    ],
    "vocab": [
      {
        "word": "boarding school",
        "pron": "/ˈbɔːdɪŋ skuːl/",
        "meaning": "школа-пансион"
      },
      {
        "word": "revise for an exam",
        "pron": "/rɪˈvaɪz/",
        "meaning": "повторять материал перед экзаменом"
      },
      {
        "word": "cheat in an exam",
        "pron": "/tʃiːt/",
        "meaning": "списывать на экзамене"
      },
      {
        "word": "be expelled",
        "pron": "/bi ɪkˈspeld/",
        "meaning": "быть отчисленным/исключённым"
      }
    ],
    "quiz": [
      {
        "q": "«I'll send you a message as soon as the plane ___.»",
        "options": [
          "will land",
          "lands",
          "landed",
          "would land"
        ],
        "correct": "lands",
        "explain": "В придаточных времени после as soon as используется Present Simple (lands)."
      },
      {
        "q": "«If I ___ a million pounds right now, I would buy an island.»",
        "options": [
          "have",
          "had",
          "would have",
          "will have"
        ],
        "correct": "had",
        "explain": "Нереальная воображаемая ситуация сейчас -> Second Conditional (If + Past Simple)."
      },
      {
        "q": "«He won't pass the test ___ he studies harder.»",
        "options": [
          "when",
          "unless",
          "as soon as",
          "if"
        ],
        "correct": "unless",
        "explain": "Unless означает «если не» (if he doesn't study harder)."
      }
    ]
  },
  {
    "id": "8A",
    "unit": "Unit 8A",
    "fileGroup": "File 7–10: Conditionals, Reported Speech & Clauses",
    "title": "Reported Speech (Statements, Questions & Commands)",
    "cefr": "CEFR B1+",
    "category": "Reported Speech & Work",
    "xpReward": 85,
    "estTime": "24 мин",
    "youtubeId": "aYGLaSVlw2s",
    "youtubeUrl": "https://www.youtube.com/watch?v=aYGLaSVlw2s",
    "youtubeTitle": "Reported Speech & Indirect Speech — Oxford English Now",
    "summary": "Сдвиг времён назад (Backshift) в косвенной речи, разница между say и tell, косвенные вопросы с прямым порядком слов и просьбы (told me to do).",
    "rules": [
      {
        "heading": "1. Сдвиг времён (Backshift) и Say vs Tell",
        "body": "При пересказе после said / told me времена сдвигаются на шаг в прошлое: Present Simple -> Past Simple, Past Simple / Present Perfect -> Past Perfect (had + V3), will -> would. Помните: SAY something (to sb), но TELL somebody something!"
      },
      {
        "heading": "2. Косвенные вопросы (Reported Questions)",
        "body": "В косвенном вопросе порядок слов становится ПРЯМЫМ (подлежащее перед сказуемым), а do/does/did исчезают! Если нет вопросительного слова, добавляем IF или WHETHER: 'Where do you live?' -> 'She asked me where I lived'."
      }
    ],
    "examples": [
      {
        "en": "Direct: 'I have finished the project.' -> Reported: She said that she had finished the project.",
        "ru": "Present Perfect переходит в Past Perfect (had finished).",
        "tag": "Backshift"
      },
      {
        "en": "Direct: 'Where did you work before?' -> Reported: He asked me where I had worked before.",
        "ru": "Прямой порядок слов (where I had worked), без did.",
        "tag": "Reported Question"
      },
      {
        "en": "Direct: 'Please don't smoke here.' -> Reported: She asked him not to smoke there.",
        "ru": "Просьба в отрицании -> asked sb not to + V1.",
        "tag": "Command"
      }
    ],
    "vocab": [
      {
        "word": "apply for a job",
        "pron": "/əˈplaɪ fɔːr ə dʒɒb/",
        "meaning": "подавать резюме на вакансию"
      },
      {
        "word": "be made redundant",
        "pron": "/bi meɪd rɪˈdʌndənt/",
        "meaning": "попасть под сокращение штата"
      },
      {
        "word": "resign vs retire",
        "pron": "/rɪˈzaɪn / rɪˈtaɪə/",
        "meaning": "уволиться по собственному желанию vs выйти на пенсию"
      },
      {
        "word": "work overtime",
        "pron": "/wɜːk ˈəʊvətaɪm/",
        "meaning": "работать сверхурочно"
      }
    ],
    "quiz": [
      {
        "q": "Переведи вопрос «Where do you live?» в косвенную речь: «She asked me ___.»",
        "options": [
          "where did I live",
          "where I lived",
          "where do I live",
          "if where I lived"
        ],
        "correct": "where I lived",
        "explain": "В косвенном вопросе используется прямой порядок слов (подлежащее I + глагол в Past Simple lived) без вспомогательного did."
      },
      {
        "q": "Выбери правильную пару say / tell: «He ___ me that he had ___ goodbye to everyone.»",
        "options": [
          "told / said",
          "said / told",
          "told / told",
          "said / said"
        ],
        "correct": "told / said",
        "explain": "После tell обязательно идёт кому (told me), а после say — что именно (said goodbye)."
      },
      {
        "q": "Передай просьбу «Don't open the box!»: «He told me ___ the box.»",
        "options": [
          "don't open",
          "to not opening",
          "not to open",
          "didn't open"
        ],
        "correct": "not to open",
        "explain": "Повелительное наклонение в косвенной речи передаётся через told/asked sb (not) to + Infinitive."
      }
    ]
  },
  {
    "id": "9A",
    "unit": "Unit 9A",
    "fileGroup": "File 7–10: Conditionals, Reported Speech & Clauses",
    "title": "Third Conditional & Past Modals (Should have / Would have)",
    "cefr": "CEFR B1+",
    "category": "Hypothetical Past",
    "xpReward": 90,
    "estTime": "25 мин",
    "youtubeId": "YgYqh5vX8oo",
    "youtubeUrl": "https://www.youtube.com/watch?v=YgYqh5vX8oo",
    "youtubeTitle": "Third Conditional — Unreal Conditional in the Past (Oxford English Now)",
    "summary": "Как говорить об альтернативном прошлом и сожалениях: If + Past Perfect (had + V3), would have + V3. Настоящий рубеж между B1 и B2!",
    "rules": [
      {
        "heading": "1. Формула Third Conditional (Альтернативное прошлое)",
        "body": "Используем для рассуждений о том, как могли бы сложиться события В ПРОШЛОМ, если бы условие было иным: If + Past Perfect (had / hadn't + V3), WOULD / WOULDN'T HAVE + V3."
      },
      {
        "heading": "2. Типичная ошибка: НИКАКОГО would в части с IF!",
        "body": "Никогда не говорите 'If I would have known...'! В части с If стоит строго Past Perfect: 'If I HAD known you were in hospital, I would have visited you'."
      }
    ],
    "examples": [
      {
        "en": "If we had left ten minutes earlier, we wouldn't have missed our flight.",
        "ru": "В реальности мы вышли поздно и опоздали на рейс (сожаление о прошлом).",
        "tag": "3rd Conditional"
      },
      {
        "en": "I wouldn't have met my wife if I hadn't gone to that conference in 2019.",
        "ru": "Цепочка судьбоносных событий в прошлом.",
        "tag": "Turning Point"
      },
      {
        "en": "If you had asked me, I could have helped you.",
        "ru": "Could have + V3 = мог бы помочь тогда в прошлом.",
        "tag": "Could Have"
      }
    ],
    "vocab": [
      {
        "word": "fortunately / unfortunately",
        "pron": "/ˈfɔːtʃənətli/",
        "meaning": "к счастью / к сожалению"
      },
      {
        "word": "careless vs careful",
        "pron": "/ˈkeələs / ˈkeəfl/",
        "meaning": "невнимательный (беспечный) vs осторожный"
      },
      {
        "word": "impatient",
        "pron": "/ɪmˈpeɪʃnt/",
        "meaning": "нетерпеливый"
      },
      {
        "word": "miss a flight",
        "pron": "/mɪs ə flaɪt/",
        "meaning": "опоздать на рейс"
      }
    ],
    "quiz": [
      {
        "q": "Дополни предложение Third Conditional: «If I ___ about the traffic jam, I would have taken the train.»",
        "options": [
          "knew",
          "had known",
          "would have known",
          "have known"
        ],
        "correct": "had known",
        "explain": "В придаточном условия (If-clause) в 3-м типе условных всегда используется Past Perfect (had known)."
      },
      {
        "q": "«We ___ got lost if we had used Google Maps.»",
        "options": [
          "wouldn't",
          "wouldn't have",
          "hadn't",
          "didn't"
        ],
        "correct": "wouldn't have",
        "explain": "В главной части Third Conditional используется конструкция would(n't) have + V3 (wouldn't have got lost)."
      },
      {
        "q": "Образуй положительное наречие от слова 'luck' по модели Oxford 9A: «___, nobody was hurt in the crash.»",
        "options": [
          "Luckily",
          "Unluckily",
          "Luckless",
          "Lucky"
        ],
        "correct": "Luckily",
        "explain": "По смыслу («никто не пострадал») требуется положительное наречие 'Luckily' (к счастью)."
      }
    ]
  },
  {
    "id": "10A",
    "unit": "Unit 10A",
    "fileGroup": "File 7–10: Conditionals, Reported Speech & Clauses",
    "title": "Relative Clauses (Defining & Non-Defining) + Question Tags",
    "cefr": "CEFR B1+",
    "category": "Clauses & Fluency",
    "xpReward": 95,
    "estTime": "25 мин",
    "youtubeId": "a_mFlafGyy8",
    "youtubeUrl": "https://www.youtube.com/watch?v=a_mFlafGyy8",
    "youtubeTitle": "Defining and Non-Defining Relative Clauses — Oxford English Now",
    "summary": "Определительные придаточные с who, which, that, whose, where, правила запятых и разделительные вопросы (isn't it?, don't you?).",
    "rules": [
      {
        "heading": "1. Defining Relative Clauses (Важная уточняющая информация — БЕЗ запятых)",
        "body": "Объясняют, о каком именно человеке или предмете идёт речь: who/that (для людей), which/that (для вещей), where (для места), whose (чей)."
      },
      {
        "heading": "2. Non-Defining Relative Clauses (Дополнительная информация — В ЗАПЯТЫХ)",
        "body": "Дают попутную информацию и выделяются запятыми! В них НЕЛЬЗЯ использовать THAT (только who или which): 'My brother, who lives in Rome, is an architect'."
      },
      {
        "heading": "3. Question Tags (Разделительные «хвостики»)",
        "body": "Плюс -> Минус, Минус -> Плюс: 'It's cold today, isn't it?', 'You haven't met Sarah, have you?'."
      }
    ],
    "examples": [
      {
        "en": "That's the woman whose dog bit the postman.",
        "ru": "Whose = чей/чья.",
        "tag": "Whose"
      },
      {
        "en": "This painting, which was painted in 1889, is worth millions.",
        "ru": "Non-defining в запятых -> используем только which (не that!).",
        "tag": "Non-Defining"
      },
      {
        "en": "You've been to Edinburgh before, haven't you?",
        "ru": "Утверждение в Present Perfect -> отрицательный хвостик haven't you?",
        "tag": "Question Tag"
      }
    ],
    "vocab": [
      {
        "word": "suspect",
        "pron": "/ˈsʌspekt/",
        "meaning": "подозреваемый (в детективе)"
      },
      {
        "word": "witness",
        "pron": "/ˈwɪtnəs/",
        "meaning": "свидетель происшествия"
      },
      {
        "word": "alibi",
        "pron": "/ˈæləbaɪ/",
        "meaning": "алиби"
      },
      {
        "word": "solve a crime",
        "pron": "/sɒlv ə kraɪm/",
        "meaning": "раскрыть преступление"
      }
    ],
    "quiz": [
      {
        "q": "В предложении с запятыми (Non-Defining Clause) выбери единственно возможный вариант: «London, ___ is the capital of the UK, has over 8 million residents.»",
        "options": [
          "that",
          "which",
          "where",
          "what"
        ],
        "correct": "which",
        "explain": "В Non-Defining Relative Clauses (после запятой) запрещено использовать 'that' — ставится только 'which'."
      },
      {
        "q": "Дополни Question Tag: «You didn't tell anyone my secret, ___?»",
        "options": [
          "didn't you",
          "did you",
          "have you",
          "do you"
        ],
        "correct": "did you",
        "explain": "Основная часть отрицательная в Past Simple (You didn't tell) -> хвостик положительный: did you?"
      },
      {
        "q": "«That's the café ___ we first met five years ago.»",
        "options": [
          "which",
          "where",
          "who",
          "whose"
        ],
        "correct": "where",
        "explain": "Действие происходит внутри этого места -> относительное наречие места 'where'."
      }
    ]
  }
];
