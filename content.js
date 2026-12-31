// Strings use Russian | Kazakh | English.
const copy = {
  "title": "Основы кибербезопасности|Киберқауіпсіздік негіздері|Cybersecurity basics",
  "summary": "Научись проверять ссылки, защищать аккаунты и читать журналы событий.|Сілтемелерді тексеруді, аккаунттарды қорғауды және оқиға журналдарын оқуды үйрен.|Learn to check links, protect accounts and read event logs.",
  "start": "Начать курс|Курсты бастау|Start course",
  "resume": "Продолжить|Жалғастыру|Continue",
  "lessons": "Уроки|Сабақтар|Lessons",
  "practice": "Практика CTF|CTF жаттығулары|CTF practice",
  "badges": "Награды|Жетістіктер|Badges",
  "completed": "Пройдено|Орындалды|Completed",
  "open": "Открыть|Ашу|Open",
  "review": "Повторить|Қайталау|Review",
  "check": "Проверить|Тексеру|Check",
  "correct": "Верно!|Дұрыс!|Correct!",
  "retry": "Попробуй ещё раз.|Қайталап көр.|Try again.",
  "next": "Дальше|Келесі|Next",
  "hint": "Подсказка|Көмек|Hint",
  "saved": "Прогресс хранится в этом браузере.|Нәтижелер осы браузерде сақталады.|Progress is stored in this browser.",
  "session": "Прогресс сохранится до перезагрузки страницы.|Нәтиже бет қайта жүктелгенге дейін сақталады.|Progress lasts until you reload this page.",
  "complete": "Курс пройден|Курс аяқталды|Course complete",
  "earned": "Получено|Алынды|Earned",
  "locked": "Пока закрыто|Әзірге жабық|Locked",
  "first": "Первый шаг|Алғашқы қадам|First step",
  "firstDescription": "Пройди любое задание или урок.|Кез келген тапсырманы немесе сабақты аяқта.|Complete any lesson or challenge.",
  "scholar": "Теоретик|Теоретик|Scholar",
  "scholarDescription": "Заверши три урока.|Үш сабақты аяқта.|Finish all three lessons.",
  "analyst": "Аналитик|Талдаушы|Analyst",
  "analystDescription": "Найди все три флага CTF.|Үш CTF жалаушасын тап.|Find all three CTF flags.",
  "back": "К списку заданий|Тапсырмалар тізіміне|Back to activities",
  "flag": "Введи флаг|Жалаушаны енгіз|Enter the flag",
  "lesson": "Урок|Сабақ|Lesson",
  "badge": "Награда|Жетістік|Badge",
  "nextUp": "Далее|Келесі|Up next"
}

// title, summary, explanation, question, three options, feedback
const lessons = [
  {
    "answer": 1,
    "rows": [
      "Как распознать фишинг|Фишингті қалай тануға болады|Spot phishing",
      "Проверь адрес отправителя и выбери безопасный способ связи.|Жіберушінің мекенжайын тексеріп, қауіпсіз байланыс жолын таңда.|Check the sender and choose a safe way to respond.",
      "Тебе пишут «Стипендию отменят через час» и просят войти по ссылке. Срочность мешает спокойно проверить сообщение. Имя отправителя легко скопировать. Открой портал через свою закладку и проверь уведомления там.|«Бір сағаттан кейін шәкіртақың тоқтайды» деген хат келіп, сілтемеге өтуді сұрады. Асықтыру хатты тексеруге кедергі келтіреді. Жіберушінің атын көшіру оңай. Порталды өзің сақтаған бетбелгі арқылы ашып, хабарландыруларды тексер.|An email says your scholarship expires in an hour and asks you to sign in. Urgency discourages careful checks. A sender name is easy to copy. Use your own bookmark to check the student portal.",
      "Как уточнить статус стипендии?|Шәкіртақы күйін қалай тексересің?|How should you check your scholarship status?",
      "Ответить на письмо|Хатқа жауап беру|Reply to the email",
      "Открыть портал через закладку|Порталды бетбелгі арқылы ашу|Use your saved portal bookmark",
      "Перейти по ссылке из письма|Хаттағы сілтемені ашу|Follow the email link",
      "Используй знакомый канал связи, который ты выбрал сам.|Өзің таңдаған таныс байланыс арнасын пайдалан.|Use a known channel you chose independently."
    ]
  },
  {
    "answer": 2,
    "rows": [
      "Защита аккаунта|Аккаунтты қорғау|Protect your account",
      "Разберись, что делать с неожиданным запросом на вход.|Күтпеген кіру сұрауы келсе, не істеу керегін біл.|Handle an unexpected sign-in request.",
      "Для каждого сервиса создай уникальный пароль в менеджере паролей. Включи многофакторную аутентификацию (MFA). Даже если пароль узнают, для входа потребуется ещё одно подтверждение.|Құпиясөз менеджерінде әр қызметке бөлек құпиясөз жаса. Көп факторлы аутентификацияны (MFA) қос. Құпиясөзді біреу біліп қойса да, кіру үшін қосымша растау қажет болады.|Create a unique password for each service with a password manager. Enable multifactor authentication (MFA). Even if someone learns the password, signing in requires another factor.",
      "Пришёл запрос MFA, хотя ты не входил. Что делать?|Кіруге әрекет жасамадың, бірақ MFA сұрауы келді. Не істейсің?|You receive an MFA prompt you did not initiate. What do you do?",
      "Подтвердить один раз|Бір рет растау|Approve once",
      "Переслать код в чат группы|Кодты топқа жіберу|Send the code to a group chat",
      "Отклонить и проверить активность аккаунта|Қабылдамай, аккаунттағы әрекеттерді тексеру|Deny and check account activity",
      "Подтверждай только собственные попытки входа. Проверь сеансы через официальное приложение.|Тек өзің бастаған кіру әрекетін раста. Сеанстарды ресми қолданбада тексер.|Approve only your own sign-ins. Review sessions in the official app."
    ]
  },
  {
    "answer": 0,
    "rows": [
      "HTTPS и сеть|HTTPS және желі|HTTPS and networks",
      "Узнай, что защищает TLS при подключении к сайту.|Сайтқа қосылғанда TLS нені қорғайтынын біл.|Learn what TLS protects when you connect to a website.",
      "HTTPS использует TLS для защиты данных между браузером и сервером. При корректной проверке сертификата браузер проверяет подлинность сервера для указанного домена. У поддельного сайта тоже может быть сертификат для его собственного адреса.|HTTPS браузер мен сервер арасындағы деректерді TLS арқылы қорғайды. Сертификатты дұрыс тексергенде браузер көрсетілген домен серверінің түпнұсқалығын растайды. Жалған сайттың да өз мекенжайына арналған сертификаты болуы мүмкін.|HTTPS uses TLS to protect data between browser and server. Proper certificate validation authenticates the server for the domain you opened. A deceptive site can also have a valid certificate for its own domain.",
      "Что даёт корректное HTTPS-соединение?|Дұрыс орнатылған HTTPS байланысы не береді?|What does a valid HTTPS connection provide?",
      "Шифрование данных в пути|Жолдағы деректерді шифрлау|Encryption in transit",
      "Гарантию честности продавца|Сатушының адалдығына кепілдік|A guarantee of an honest seller",
      "Защиту от всех вирусов|Барлық вирустан қорғау|Protection from every virus",
      "Даже при HTTPS сверяй домен с известным адресом.|HTTPS болса да, доменді белгілі мекенжаймен салыстыр.|Check the domain against a known address even with HTTPS."
    ]
  }
]

const labs = [
  {
    "flag": "B",
    "data": "A  campus.example.info.test\nB  campus.example\nC  campus-example.test",
    "rows": [
      "Адрес портала|Портал мекенжайы|Portal address",
      "Найди точное совпадение домена.|Доменнің дәл сәйкестігін тап.|Find the exact domain match.",
      "Адрес портала — campus.example. Введи букву верной строки в формате KZ{X}.|Портал мекенжайы — campus.example. Дұрыс жолдың әрпін KZ{X} түрінде енгіз.|The portal is campus.example. Enter the matching row letter as KZ{X}.",
      "Сравни весь адрес до последней буквы.|Мекенжайды соңғы әрпіне дейін салыстыр.|Compare the entire address, including its ending."
    ]
  },
  {
    "flag": "104",
    "data": "101  guest  DENY\n102  admin  OK\n103  guest  DENY\n104  guest  OK",
    "rows": [
      "Журнал входов|Кіру журналы|Sign-in log",
      "Восстанови порядок событий по журналу.|Журналдан оқиғалар ретін анықта.|Reconstruct events from a log.",
      "Найди номер первого успешного входа guest после двух отказов. Формат KZ{123}.|Екі рет бас тартылғаннан кейін guest алғаш сәтті кірген жазбаның нөмірін тап. Үлгісі KZ{123}.|Find the first successful guest login after two denials. Format KZ{123}.",
      "Учитывай только строки guest. OK означает успех.|Тек guest жолдарын қара. OK — сәтті кіру.|Only count guest rows. OK means success."
    ]
  },
  {
    "flag": "NOTE",
    "data": "1  HTTPS  FILE\n3  HTTPS  MAP\n2  HTTP   NOTE",
    "rows": [
      "Пакет без TLS|TLS жоқ пакет|Missing TLS",
      "Найди запись без защиты HTTPS.|HTTPS қорғанысы жоқ жазбаны тап.|Spot a record without HTTPS protection.",
      "В учебной таблице найди метку запроса по обычному HTTP. Формат KZ{WORD}.|Оқу кестесінен қарапайым HTTP сұрауының белгісін тап. Үлгісі KZ{WORD}.|Find the label for plain HTTP in this sample table. Format KZ{WORD}.",
      "Проверь вторую колонку и возьми слово из третьей.|Екінші бағанды тексеріп, үшіншісіндегі сөзді ал.|Check column two and use the word in column three."
    ]
  }
]

// Explanations for completed CTF activities.
const solutions = [
  "Только в строке B адрес заканчивается на campus.example и целиком совпадает с указанным. В строке A после example идёт ещё .info.test.|Тек B жолындағы мекенжай campus.example атауымен толық сәйкес келеді. A жолында example сөзінен кейін тағы .info.test бар.|Only B matches campus.example exactly. A continues with .info.test after example.",
  "Записи 101 и 103 показывают два отказа для guest. Вход 102 принадлежит admin. Первый успешный вход guest отмечен номером 104.|101 және 103 жазбаларында guest кіре алмады. 102 жазбасы admin қолданушысына тиесілі. guest алғаш сәтті кірген жазбаның нөмірі — 104.|Entries 101 and 103 show denied guest logins. Entry 102 belongs to admin. The first successful guest login is 104.",
  "В строке 2 указан HTTP без TLS. Метка этой строки — NOTE. В остальных строках используется HTTPS.|2-жолда TLS қолданбайтын HTTP көрсетілген. Жолдың белгісі — NOTE. Қалған жолдарда HTTPS қолданылады.|Row 2 uses plain HTTP, so the label is NOTE. The other rows use HTTPS."
]
