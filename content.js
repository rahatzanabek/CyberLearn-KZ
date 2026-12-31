// Translation order: Russian | Kazakh | English. Keep activity IDs stable.
const copy = {
  "title": "Основы кибербезопасности|Киберқауіпсіздік негіздері|Cybersecurity basics",
  "summary": "Проверь подозрительное письмо, разберись с правами доступа и восстанови учебный проект из копии.|Күмәнді хатты тексер, кіру рұқсаттарын ретте және оқу жобасын сақтық көшірмеден қалпына келтір.|Check a suspicious email, review file permissions and choose a backup to recover a class project.",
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
  "scholarDescription": "Пройди уроки 1–3.|1–3 сабақтарды аяқта.|Finish lessons 1–3.",
  "analyst": "Аналитик|Талдаушы|Analyst",
  "analystDescription": "Реши задания CTF 1–3.|1–3 CTF тапсырмаларын орында.|Solve CTF challenges 1–3.",
  "back": "К списку заданий|Тапсырмалар тізіміне|Back to activities",
  "flag": "Введи флаг|Жалаушаны енгіз|Enter the flag",
  "lesson": "Урок|Сабақ|Lesson",
  "badge": "Награда|Жетістік|Badge",
  "nextUp": "Далее|Келесі|Up next",
  "outline": "6 уроков  /  6 заданий CTF|6 сабақ  /  6 CTF тапсырмасы|6 lessons  /  6 CTF challenges",
  "guardian": "Защитник данных|Деректер қорғаушысы|Data guardian",
  "guardianDescription": "Пройди уроки 4–6.|4–6 сабақтарды аяқта.|Finish lessons 4–6.",
  "detective": "Детектив|Ізкесуші|Detective",
  "detectiveDescription": "Реши задания CTF 4–6.|4–6 CTF тапсырмаларын орында.|Solve CTF challenges 4–6.",
  "graduate": "Выпускник|Түлек|Graduate",
  "graduateDescription": "Заверши все уроки и задания CTF.|Барлық сабақ пен CTF тапсырмасын аяқта.|Complete every lesson and CTF challenge.",
  "share": "Поделиться курсом|Курсты бөлісу|Share course",
  "link": "Ссылка на задание|Тапсырма сілтемесі|Copy activity link",
  "linkCopied": "Ссылка скопирована|Сілтеме көшірілді|Link copied",
  "manual": "Выдели и скопируй текст|Мәтінді белгілеп, көшіріп ал|Select and copy the text",
  "feedback": "Оставить отзыв|Пікір қалдыру|Give feedback",
  "question": "Что было полезно или что стоит изменить?|Не пайдалы болды? Нені өзгерткен жөн?|What helped you or what could be clearer?",
  "privacy": "Не указывай личные данные. Кнопка «Черновик на GitHub» передаст текст в адресной строке. Отзыв станет публичным только после отправки на GitHub.|Жеке деректерді жазба. Пікірдің бастапқы нұсқасын GitHub-та ашқанда мәтін сол сайтқа жіберіледі. Пікірді сол жерде жіберген соң ғана ол барлығына көрінеді.|Leave out personal data. Opening a draft sends your text to GitHub in the URL. It only becomes public when you submit it there.",
  "chat": "Копировать для чата|Чатқа көшіру|Copy for chat",
  "draft": "Черновик на GitHub ↗|GitHub-та ашу ↗|Draft on GitHub ↗",
  "ready": "Готово! Вставь отзыв в чат группы.|Дайын! Пікірді топ чатына қой.|Copied! Paste your feedback into the group chat.",
  "comment": "Отзыв|Пікір|Feedback",
  "required": "Сначала напиши отзыв.|Алдымен пікір жаз.|Write your feedback first.",
  "long": "Текст слишком длинный для ссылки. Скопируй отзыв и вставь его в GitHub вручную.|Мәтін сілтеме үшін тым ұзын. Пікірді көшіріп, GitHub-қа өзің қой.|This text is too long for a link. Copy it and paste it into GitHub.",
  "general": "Отзыв о курсе|Курс туралы пікір|Course feedback",
  "credits": "Исходный код|Бастапқы код|Source code"
}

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
    ],
    "id": 0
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
    ],
    "id": 1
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
    ],
    "id": 2
  },
  {
    "id": 6,
    "answer": 1,
    "rows": [
      "Доступ к документу|Құжатқа қол жеткізу|File permissions",
      "Выдай одногруппнику ровно те права, которые нужны для проверки отчёта.|Есепті тексеру үшін топтасыңа қажетті құқықтарды ғана бер.|Give a classmate just enough access to review a report.",
      "Ты подготовил отчёт. В общем документе читатель видит текст, комментатор оставляет замечания, а редактор меняет сам текст. Если отчёт нужен одному человеку, открой доступ его аккаунту и проверь, кому ещё доступна ссылка.|Есепті дайындадың. Ортақ құжатта оқырман мәтінді көреді, пікір қалдырушы ескертпе жазады, ал редактор мәтінді өзгерте алады. Есепті бір адамға ғана жіберсең, оның аккаунтына рұқсат беріп, сілтемені тағы кім аша алатынын тексер.|You have a report to share. A viewer can read the document, a commenter can leave notes and an editor can change the text. If only one person needs the report, invite their account and check who else can open the link.",
      "Алия должна оставить замечания, сохранив исходный текст. Какие права ей дать?|Әлия бастапқы мәтінді өзгертпей, ескертпе жазуы керек. Оған қандай рұқсат бересің?|Aliya needs to leave notes without changing the original text. What access should she have?",
      "Чтение|Тек оқу|Viewer",
      "Комментирование|Пікір қалдыру|Commenter",
      "Редактирование|Өңдеу|Editor",
      "Чтения недостаточно для замечаний. Комментатор может дать обратную связь без права менять текст.|Тек оқу құқығымен ескертпе жазу мүмкін емес. Пікір қалдырушы мәтінді өзгертпей ұсыныс бере алады.|A viewer cannot add notes. A commenter can give feedback without editing the report."
    ]
  },
  {
    "id": 7,
    "answer": 2,
    "rows": [
      "Резервные копии|Сақтық көшірмелер|Backup recovery",
      "Убедись, что проект можно восстановить до сдачи работы.|Жобаны тапсыруға дейін оны қалпына келтіруге болатынын тексер.|Make sure you can recover a project before the deadline.",
      "Вчера ты скопировал проект на отдельный диск. Сообщение об успешном копировании ещё не показывает, что все файлы открываются. Восстанови копию в новую папку, проверь ключевые файлы и сравни их с ожидаемой версией. Сохрани оригинал.|Кеше жобаны бөлек дискіге көшірдің. Көшіру аяқталса да, барлық файлдың ашылатынын тексеру қажет. Көшірмені жаңа қалтаға қалпына келтіріп, негізгі файлдарды ашып, керекті нұсқамен салыстыр. Түпнұсқаны сақта.|Yesterday you backed up your project to a separate drive. A successful copy message cannot tell you whether every file opens. Restore into a new folder, inspect key files and compare them with the version you expect. Keep the original intact.",
      "Как проверить копию, сохранив текущую работу?|Қазіргі жұмысты сақтай отырып, көшірмені қалай тексересің?|How can you check the backup while keeping the current work safe?",
      "Проверить только имя архива|Тек мұрағат атауын тексеру|Only check the archive name",
      "Сразу заменить исходную папку|Бастапқы қалтаны бірден ауыстыру|Overwrite the original folder immediately",
      "Восстановить в отдельную папку и открыть файлы|Бөлек қалтаға қалпына келтіріп, файлдарды ашу|Restore to a separate folder and open the files",
      "Пробное восстановление покажет, какие файлы пригодны для работы. Отдельная папка защищает оригинал от перезаписи.|Сынақ үшін қалпына келтіру қай файлды пайдалануға болатынын көрсетеді. Бөлек қалта түпнұсқаны сақтайды.|A test restore shows which files are usable. A separate folder prevents overwriting the original."
    ]
  },
  {
    "id": 8,
    "answer": 0,
    "rows": [
      "Геоданные на фото|Фотосуреттегі геодеректер|Photo location data",
      "Узнай, что может раскрыть место съёмки за пределами кадра.|Сурет түсірілген орынды кадрдан тыс қандай дерек көрсететінін біл.|See what can reveal where a photo was taken beyond the visible scene.",
      "Снимок макета готов для публикации. Помимо изображения файл может содержать метаданные, например координаты GPS. Проверь свойства файла. Если делишься копией без геоданных, проверь именно её и посмотри, нет ли в кадре адреса.|Макеттің суреті жариялауға дайын. Файлда суреттен бөлек GPS координаттары сияқты метадеректер болуы мүмкін. Файл қасиеттерін қара. Геодеректерсіз көшірмені жіберсең, сол көшірмені тексеріп, кадрда мекенжай көрінбейтініне көз жеткіз.|Your model is ready to show. The photo file may contain metadata such as GPS coordinates. Review the file details. If you export a copy without location data, check that copy and look for visible clues such as a street address.",
      "Что поможет убедиться, что в файле для публикации нет координат?|Жарияланатын файлда координаттар жоқ екенін қалай тексересің?|How can you check that your exported file contains no GPS coordinates?",
      "Проверить метаданные экспортированной копии|Жіберілетін көшірменің метадеректерін тексеру|Inspect the exported copy’s metadata",
      "Только переименовать файл|Тек файл атауын өзгерту|Just rename the file",
      "Смотреть только на фон снимка|Тек суреттің артқы көрінісін қарау|Only look at the background",
      "Имя файла и видимое изображение не показывают все его метаданные. Проверь поля местоположения перед отправкой.|Файл атауы мен суреттің өзінен барлық метадерек көрінбейді. Жіберер алдында орналасқан жер туралы өрістерді тексер.|The file name and visible scene do not show all metadata. Check the location fields before sharing."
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
    ],
    "id": 3,
    "solution": "Только в строке B адрес заканчивается на campus.example и целиком совпадает с указанным. В строке A после example идёт ещё .info.test.|Тек B жолындағы мекенжай campus.example атауымен толық сәйкес келеді. A жолында example сөзінен кейін тағы .info.test бар.|Only B matches campus.example exactly. A continues with .info.test after example."
  },
  {
    "flag": "104",
    "data": "101  guest  DENY\n102  admin  OK\n103  guest  DENY\n104  guest  OK",
    "rows": [
      "Журнал входов|Кіру журналы|Sign-in log",
      "Восстанови порядок событий по журналу.|Журналдан оқиғалар ретін анықта.|Reconstruct events from a log.",
      "Найди номер первого успешного входа guest после двух отказов. Формат KZ{123}.|Екі рет бас тартылғаннан кейін guest алғаш сәтті кірген жазбаның нөмірін тап. Үлгісі KZ{123}.|Find the first successful guest login after two denials. Format KZ{123}.",
      "Учитывай только строки guest. OK означает успех.|Тек guest жолдарын қара. OK — сәтті кіру.|Only count guest rows. OK means success."
    ],
    "id": 4,
    "solution": "Записи 101 и 103 показывают два отказа для guest. Вход 102 принадлежит admin. Первый успешный вход guest отмечен номером 104.|101 және 103 жазбаларында guest кіре алмады. 102 жазбасы admin қолданушысына тиесілі. guest алғаш сәтті кірген жазбаның нөмірі — 104.|Entries 101 and 103 show denied guest logins. Entry 102 belongs to admin. The first successful guest login is 104."
  },
  {
    "flag": "NOTE",
    "data": "1  HTTPS  FILE\n3  HTTPS  MAP\n2  HTTP   NOTE",
    "rows": [
      "Пакет без TLS|TLS жоқ пакет|Missing TLS",
      "Найди запись без защиты HTTPS.|HTTPS қорғанысы жоқ жазбаны тап.|Spot a record without HTTPS protection.",
      "В учебной таблице найди метку запроса по обычному HTTP. Формат KZ{WORD}.|Оқу кестесінен қарапайым HTTP сұрауының белгісін тап. Үлгісі KZ{WORD}.|Find the label for plain HTTP in this sample table. Format KZ{WORD}.",
      "Проверь вторую колонку и возьми слово из третьей.|Екінші бағанды тексеріп, үшіншісіндегі сөзді ал.|Check column two and use the word in column three."
    ],
    "id": 5,
    "solution": "В строке 2 указан HTTP без TLS. Метка этой строки — NOTE. В остальных строках используется HTTPS.|2-жолда TLS қолданбайтын HTTP көрсетілген. Жолдың белгісі — NOTE. Қалған жолдарда HTTPS қолданылады.|Row 2 uses plain HTTP, so the label is NOTE. The other rows use HTTPS."
  },
  {
    "id": 9,
    "flag": "A2",
    "data": "ID   WHO     ROLE       LINK\nA1   Aliya   EDIT       OFF\nA2   Aliya   COMMENT    OFF\nA3   Aliya   COMMENT    ON\nA4   Group   COMMENT    OFF",
    "rows": [
      "Кому виден отчёт?|Есеп кімге көрінеді?|Who can see the report?",
      "Сопоставь получателя, роль и доступ по ссылке.|Алушыны, рөлді және сілтеме рұқсатын салыстыр.|Match a recipient, a role and a link setting.",
      "Выбери одну настройку. Только Алия может оставить комментарий, редактирование запрещено, общая ссылка отключена. Введи ID в формате KZ{XX}.|Бір баптауды таңда. Тек Әлия пікір қалдыра алады, өңдеуге тыйым салынған, ортақ сілтеме өшірулі. ID мәнін KZ{XX} түрінде жаз.|Pick one setting. Only Aliya should be able to comment, with no editing or public link. Enter its ID as KZ{XX}.",
      "Проверь все три условия. OFF отключает общую ссылку.|Үш шартты да тексер. OFF ортақ сілтемені өшіреді.|Check all three conditions. OFF disables the public link."
    ],
    "solution": "В A2 получатель — Aliya, роль — COMMENT, ссылка отключена. A1 разрешает правки, A3 открывает ссылку, а A4 даёт доступ группе.|A2 жолында алушы — Aliya, рөлі — COMMENT, сілтеме өшірулі. A1 өңдеуге рұқсат береді, A3 сілтемені қосады, A4 топқа рұқсат береді.|A2 combines Aliya, COMMENT and OFF. A1 allows editing, A3 enables the link and A4 gives access to the group."
  },
  {
    "id": 10,
    "flag": "R4",
    "data": "ID    TIME    TEST\nR2    08:00   PASS\nR7    11:50   FAIL\nR4    10:30   PASS\nR1    12:15   PASS",
    "rows": [
      "Версия до сбоя|Ақауға дейінгі нұсқа|Before the outage",
      "Подбери проверенную копию по времени сбоя.|Ақау уақытын ескеріп, тексерілген көшірмені таңда.|Use a timeline to choose a verified backup.",
      "В 12:00 файл испорчен. Все записи за один день. Найди самую позднюю копию до сбоя, которая прошла проверку восстановления. Формат KZ{XX}.|Сағат 12:00-де файл бүлінді. Барлық жазба бір күнге тиесілі. Ақауға дейін жасалған және қалпына келтіру сынағынан өткен ең соңғы көшірмені тап. Үлгісі KZ{XX}.|A file was corrupted at 12:00. All rows are from the same day. Find the latest backup before the incident that passed a restore test. Format KZ{XX}.",
      "Оставь только PASS до полудня. Строки не по порядку.|Түске дейінгі PASS жолдарын ғана қара. Жолдар ретімен берілмеген.|Keep only PASS rows before noon. The table is not sorted."
    ],
    "solution": "В 11:50 тест не пройден, а 12:15 уже после сбоя. Из двух подходящих копий R4 в 10:30 новее R2 в 08:00.|11:50-дегі сынақ сәтсіз, ал 12:15 ақаудан кейін. Қалған екеуінің ішінде 10:30-дағы R4 көшірмесі 08:00-дегі R2-ден жаңа.|11:50 failed the test and 12:15 was too late. Of the two valid copies, R4 at 10:30 is newer than R2 at 08:00."
  },
  {
    "id": 11,
    "flag": "24",
    "data": "1   ImageWidth      1600\n2   GPSLatitude     [value]\n3   ImageHeight     900\n4   GPSLongitude    [value]\n5   Orientation     1",
    "rows": [
      "Скрытые координаты|Жасырын координаттар|Hidden coordinates",
      "Найди пару полей в учебных метаданных снимка.|Суреттің оқу үлгісіндегі метадеректерден екі өрісті тап.|Find a pair of fields in sample photo metadata.",
      "Перед публикацией копии найди строки с широтой и долготой. Запиши их номера в порядке возрастания, без пробела. Формат KZ{XY}.|Көшірмені жарияламас бұрын ендік пен бойлық көрсетілген жолдарды тап. Нөмірлерін өсу ретімен бос орынсыз жаз. Үлгісі KZ{XY}.|Before sharing a copy, identify the latitude and longitude fields. Enter their row numbers in ascending order with no spaces. Format KZ{XY}.",
      "Нужны две строки, начинающиеся с GPS после номера.|Нөмірден кейін GPS әріптерінен басталатын екі жолды ізде.|Look for two field names beginning with GPS."
    ],
    "solution": "Строка 2 хранит широту, а строка 4 — долготу. Ширина, высота и ориентация описывают изображение.|2-жолда ендік, 4-жолда бойлық сақталады. Ені, биіктігі және бағыты суретті сипаттайды.|Row 2 holds latitude and row 4 holds longitude. Width, height and orientation describe the image."
  }
]
