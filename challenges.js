'use strict'

// Public practice data. Slugs are stable IDs for saved progress and shared links.
// Every track is ordered by difficulty. Evidence is plain text, never executable.
const tracks = [
  ['crypto', 'Крипто|Крипто|Crypto',
    'Сверь хеши, выбери ключ и проверь цифровую подпись.|Хештерді салыстыр, кілтті таңда және цифрлық қолтаңбаны тексер.|Compare hashes, select a key and verify a digital signature.',
    '<circle cx="11" cy="12" r="8"/><circle cx="9" cy="10" r="2"/><path d="m17 17 11 11m-7-7 4-4m0 8 4-4"/>'],
  ['web', 'Веб|Веб|Web',
    'Проследи переходы в браузере и прочитай заголовки HTTP.|Браузердегі өтулерді бақылап, HTTP тақырыптарын оқы.|Follow browser redirects and interpret HTTP headers.',
    '<rect x="2" y="5" width="28" height="22" rx="3"/><path d="M2 12h28M7 8.5h.1m4 0h.1M12 16l-4 4 4 4m8-8 4 4-4 4"/>'],
  ['pwn', 'PWN|PWN|PWN',
    'Разбери байты, регистры и расположение данных в памяти.|Байттарды, регистрлерді және жадтағы деректердің орнын зертте.|Read bytes, registers and data layouts in memory.',
    '<rect x="6" y="6" width="20" height="20" rx="3"/><path d="M11 2v4m5-4v4m5-4v4M11 26v4m5-4v4m5-4v4M2 11h4m-4 5h4m-4 5h4m20-10h4m-4 5h4m-4 5h4M11 12l4 4-4 4m6 0h4"/>'],
  ['stego', 'Стего|Стего|Stego',
    'Найди скрытые слова в строках, узорах и сигналах.|Мәтіннен, өрнектерден және сигналдардан жасырын сөздерді тап.|Spot hidden words in text, patterns and signals.',
    '<path d="M2 16Q16-5 30 16Q16 37 2 16Z"/><circle cx="16" cy="16" r="6"/><path d="M14 16h4m-2-2v4"/>'],
  ['forensics', 'Форензика|Форензика|Forensics',
    'Определи тип файла и восстанови ход событий по журналам.|Файл түрін анықтап, журналдардан оқиға ретін қалпына келтір.|Identify files and reconstruct events from logs.',
    '<path d="M6 27q4-4 4-12a6 6 0 0 1 12 0q0 9-4 14M3 20l1-5a12 12 0 0 1 24 0v3m-1 4-2 6M11 30q5-6 5-15"/>'],
  ['osint', 'OSINT|OSINT|OSINT',
    'Сопоставь афиши, карты и архивы вымышленного фестиваля.|Ойдан шығарылған фестивальдің афишасын, картасын және мұрағатын салыстыр.|Cross-check posters, maps and archives from a fictional festival.',
    '<circle cx="14" cy="14" r="11"/><path d="m22 22 7 7M14 7l4 5-4 9-4-9zM10 12h8"/>']
].map(([key, name, description, icon]) => ({ key, name, description, icon }))

const challenges = []
function challenge(slug, flag, skill, title, prompt, data, hint, first, second, tool = '') {
  const track = slug.split('-')[0]
  const level = 1 + challenges.filter(c => c.track === track).length
  challenges.push({ slug, track, level, points: level * 100, flag, data, tool,
    rows: [title, skill, prompt, hint], steps: [first, second] })
}

challenge('crypto-digest', 'MINT', 'SHA-256', 'Контрольная сумма|Бақылау сомасы|Checksum',
  'Издатель прислал хеш по доверенному каналу. Вычисли SHA-256 трёх файлов и пришли метку точной копии.|Баспагер хешті сенімді арнамен жіберді. Үш файлдың SHA-256 хешін есептеп, дәл көшірменің белгісін енгіз.|The publisher sent a hash over a trusted channel. Compute SHA-256 for three files and submit the matching label.',
  'SHA-256\ne8a2813f5ed983891ddfd3984f2cb129e76abcc7f9ff6b1eacad381c5a51b8db\n\nNOVA   Atlas 07\nMINT   Atlas 7\nJADE   atlas 7',
  'Кнопка ниже считает хеш только для текста справа от метки, без перевода строки.|Төмендегі батырма тек белгінің оң жағындағы мәтінді жол ауыстырмай хештейді.|The button hashes only the text after each label with no trailing newline.',
  'Сравни все 64 знака с эталоном. Пробел внутри строки тоже входит в данные.|Барлық 64 таңбаны үлгімен салыстыр. Жолдағы бос орын да есептеледі.|Compare all 64 digits with the reference. The space inside the line counts too.',
  'Совпадает «Atlas 7» в строке MINT. В NOVA добавлен ноль, а в JADE изменилась первая буква.|MINT жолындағы «Atlas 7» сәйкес келеді. NOVA жолында қосымша нөл бар, JADE кіші әріптен басталады.|MINT matches “Atlas 7”. NOVA has an extra zero and JADE starts with a lowercase letter.', 'digest')

challenge('crypto-envelope', 'K8', 'KEY USAGE', 'Конверт для редакции|Редакцияға хат|Sealed envelope',
  'На 14 мая нужно выбрать действующий открытый ключ редакции PRESS для шифрования. Все даты одного года, отозванные ключи исключи. Введи ID.|14 мамырда шифрлау үшін PRESS редакциясының жарамды ашық кілтін таңда. Күндер бір жылға тиесілі. Күші жойылған кілтті алма. ID енгіз.|On May 14 select a valid public encryption key for PRESS. All dates are in the same year. Exclude revoked keys. Submit its ID.',
  'ID  OWNER  USE      MAY    STATUS\nK2  PRESS  VERIFY   01–31  OK\nK4  PRESS  ENCRYPT  01–20  REVOKED\nK6  PRESS  ENCRYPT  15–31  OK\nK8  PRESS  ENCRYPT  08–28  OK\nK9  STAGE  ENCRYPT  01–31  OK',
  'Сначала проверь владельца и назначение ключа, потом дату и статус.|Алдымен иесі мен мақсатын, кейін күні мен күйін тексер.|Filter by owner and usage first, then by date and status.',
  'Оставь строки PRESS с назначением ENCRYPT. VERIFY предназначен для проверки подписи.|PRESS және ENCRYPT бар жолдарды қалдыр. VERIFY қолтаңбаны тексеруге арналған.|Keep PRESS rows marked ENCRYPT. VERIFY is for checking signatures.',
  'K4 отозван, K6 действует с 15 мая. Только срок K8 охватывает 14 мая при статусе OK.|K4 күші жойылған, K6 15 мамырдан бастап жарамды. 14 мамырда OK күйімен тек K8 жарамды.|K4 is revoked. K6 starts on May 15. Only K8 is valid on May 14 with status OK.')

challenge('crypto-signature', 'R12', 'ECDSA · P-256', 'Подписанный релиз|Қолтаңбасы бар нұсқа|Signed release',
  'В архиве четыре сообщения от издателя. Проверь подписи доверенным открытым ключом. Введи ID самого нового релиза с верной подписью.|Мұрағатта баспагердің төрт хабары бар. Қолтаңбаларды сенімді ашық кілтпен тексер. Қолтаңбасы дұрыс ең жаңа нұсқаның ID мәнін енгіз.|The archive contains four publisher messages. Verify signatures with the trusted public key. Submit the ID of the newest valid release.',
  'R14   2026-03-20\nR09   2026-01-31\nR12   2026-03-03\nR11   2026-02-25',
  'Нажми «Проверить подписи». Сравнивай даты только у строк с отметкой OK.|«Қолтаңбаларды тексеру» батырмасын бас. Тек OK белгісі бар күндерді салыстыр.|Select Verify signatures. Compare dates only for OK rows.',
  'Браузер сверяет подпись каждой строки с её точным текстом и открытым ключом издателя.|Браузер әр жолдың қолтаңбасын оның нақты мәтінімен және баспагердің ашық кілтімен тексереді.|The browser checks each signature against the exact line and the publisher’s public key.',
  'R14 новее, но не прошёл проверку. Из подтверждённых сообщений R12 от 3 марта выходит позже январского и февральского.|R14 жаңарақ, бірақ тексеруден өтпеді. Расталған R12 3 наурызда шыққан, қаңтар мен ақпаннан кейін.|R14 is newer but failed verification. Of the valid messages, R12 on March 3 is later than January and February.', 'verify')

challenge('web-redirect', 'MAP', 'HTTP · 302', 'Куда ведёт афиша?|Афиша қайда апарады?|Poster redirect',
  'Браузер открыл /go. Найди конечную страницу по журналу и введи слово из её заголовка Title.|Браузер /go бетін ашты. Журналдан соңғы бетті тауып, оның Title сөзін енгіз.|The browser opened /go. Follow the log and submit the word in the final page’s Title.',
  '/plan   200   Title=MAP\n/news   200   Title=SUN\n/go     302   Location=/today\n/today  301   Location=/plan',
  'При кодах 301 и 302 следующая строка определяется значением Location.|301 және 302 кезінде келесі жолды Location мәнінен тап.|For 301 and 302 follow the Location value.',
  'Начни с /go и перейди по Location к /today. Порядок строк в журнале здесь не важен.|/go жолынан бастап Location арқылы /today бетіне өт. Жолдардың реті маңызды емес.|Start at /go and follow Location to /today. Row order does not matter.',
  'Ещё один переход ведёт к /plan. Здесь ответ 200, а в поле Title стоит MAP.|Келесі өту /plan бетіне әкеледі. Жауап коды 200, Title мәні MAP.|The second redirect goes to /plan. Its response is 200 with Title MAP.')

challenge('web-path', 'ATLAS', 'URL · PATH', 'Потерянная иллюстрация|Жоғалған сурет|Missing illustration',
  'Дан адрес документа и относительный путь к картинке. Определи, какой ресурс выберет браузер. Введи его метку.|Құжат мекенжайы мен суреттің салыстырмалы жолы берілген. Браузер таңдаған ресурстың белгісін енгіз.|Use the document URL and the relative image path to find the resource selected by the browser. Submit its label.',
  'https://club.example/kz/may/day.html\n../img/./hall.svg\n\nDUNE    /img/hall.svg\nATLAS   /kz/img/hall.svg\nBAY     /kz/may/img/hall.svg',
  'Начни с папки документа. Две точки поднимают на уровень, одна оставляет на месте.|Құжат қалтасынан баста. Екі нүкте бір деңгей жоғары апарады, бір нүкте орныңда қалдырады.|Start from the document folder. Two dots go up one level, one dot stays put.',
  'Убери имя day.html. Базовая папка /kz/may/. Переход на уровень выше оставляет /kz/.|day.html атауын алып таста. Бастапқы қалта /kz/may/. Бір деңгей жоғары шықсаң, /kz/ қалады.|Drop day.html to get /kz/may/. Going up one level leaves /kz/.',
  'Добавь img/hall.svg. Сегмент с одной точкой ничего не меняет. Путь /kz/img/hall.svg отмечен как ATLAS.|img/hall.svg жолын қос. Бір нүкте жолды өзгертпейді. /kz/img/hall.svg жолының белгісі — ATLAS.|Append img/hall.svg. The single dot does not change the folder. The path /kz/img/hall.svg matches ATLAS.')

challenge('web-cache', 'LIME', 'CACHE-CONTROL', 'Билет в браузере|Браузердегі билет|Cached ticket',
  'Какая политика разрешает хранить билет только в личном кеше, но требует проверки у сервера перед каждым повторным использованием? Введи метку.|Қай саясат билетті тек жеке кэште сақтауға рұқсат беріп, әр қайта қолданар алдында серверден тексеруді талап етеді? Белгіні енгіз.|Which policy allows storage only in a private cache and requires server validation before every reuse? Submit the label.',
  'Cache-Control\n\nSNOW   no-store\nLAKE   public, no-cache\nLIME   private, no-cache\nMOON   private, max-age=600',
  'Условия хранения и повторного использования проверяются отдельно.|Сақтау мен қайта пайдалану шарттарын бөлек тексер.|Check storage and reuse separately.',
  'private исключает общий кеш. no-store вообще запрещает сохранять ответ. Остаются LIME и MOON.|private ортақ кэшті алып тастайды. no-store сақтауға тыйым салады. LIME және MOON қалды.|private excludes shared caches. no-store prevents storage altogether. That leaves LIME and MOON.',
  'no-cache требует проверки перед повторным использованием. У MOON ответ может оставаться свежим 600 секунд. Подходит LIME.|no-cache әр қайта қолданарда тексеруді талап етеді. MOON жауабы 600 секунд жаңа болуы мүмкін. LIME сәйкес келеді.|no-cache requires validation before reuse. MOON can stay fresh for 600 seconds. Choose LIME.')

// Offline fixtures. R14 was signed before its date changed. Only the public key is distributed.
const samples = {
  "key": "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEoW/88ZkG1+YW/2wPhWNaomZqI9RUM3Np0YJsAZQZkDf5IMByGfpaPppnK9JZbdkvAUhiSivdk1UGJ31mTZqSMQ==",
  "signatures": [
    "0Hmgr3ZkEeAww9K3AxLL8/9psuat8QzoYIniOg6Eazhlzt5RxM2zqqK850sFWG7yxJRlmgc4cRbKHipIqbl6xQ==",
    "PM09jkoL+IMotkMV9Fy+zBuMCDc77xPoceENookQPz+yLRdK+P4YEejUOI4UBGAI38xBYyE+RZr5tUuKihVPvw==",
    "rBsmpY6aOsqmfmIj7dTZ0GNpWxnOAtdS5U0/G3ICf67gmNe+rCBWpZLi9lNTHgGfzmdxvCbh4sYR3cCA3PHeqw==",
    "caISv9SvvRZBPV2B8X5/LksAUlh+CaTFykbEmM4eBF9EDaDkTy6LuzfVI4kbN5Bl09lPhY2pt/Y5OA3stQmYng=="
  ],
  "digests": [
    "feaf61ef51e0b351e488a93e9eec6430698e341b245a84b89ee077859c9b9dea",
    "e8a2813f5ed983891ddfd3984f2cb129e76abcc7f9ff6b1eacad381c5a51b8db",
    "463996ac83e2064e3c3f32d146dab1a55e76b963b2f29cb5e6d2d238bd0a951b"
  ]
}

challenge('pwn-bytes', '2F91', 'LITTLE ENDIAN', 'Два байта|Екі байт|Two bytes',
  'В учебной памяти с адреса 04 начинается 16-битное число. Младший байт записан первым. Введи четыре шестнадцатеричных знака без 0x.|Оқу жадында 16 биттік сан 04 мекенжайынан басталады. Алдымен кіші байт жазылған. Төрт оналтылық таңбаны 0x белгісінсіз енгіз.|A 16-bit number starts at address 04 in this model. The low byte comes first. Enter four hexadecimal digits without 0x.',
  'ADDR   02  03  04  05  06  07\nBYTE   00  AC  91  2F  E0  10',
  '16 бит занимают два байта. Меняй местами целые байты, сохраняя порядок цифр в каждом.|16 бит екі байт алады. Әр байттың ішіндегі таңбаларды өзгертпей, байттарды ауыстыр.|16 bits take two bytes. Swap whole bytes, keeping the digits inside each one intact.',
  'Прочитай ячейки 04 и 05. В них лежат 91 и 2F, а соседние байты в число не входят.|04 және 05 ұяшықтарын оқы. Оларда 91 және 2F бар, көрші байттар санға кірмейді.|Read cells 04 and 05. They hold 91 and 2F. The adjacent bytes are outside the number.',
  'При обычной записи старший байт 2F идёт слева, младший 91 справа. Получаем 2F91.|Санды жазғанда үлкен байт 2F сол жақта, кіші байт 91 оң жақта тұрады. Нәтиже 2F91.|Write the high byte 2F on the left and the low byte 91 on the right to get 2F91.')

challenge('pwn-stack', '19', 'STACK · LIFO', 'Последним вошёл|Соңғы кірген|Last in',
  'Стек пуст. PUSH кладёт число наверх, POP переносит верхнее число в регистр и убирает его из стека. Сложи значения A и B в конце.|Стек бос. PUSH санды үстіне қояды, POP жоғарғы санды регистрге көшіріп, стектен алады. Соңында A мен B мәндерін қос.|The stack starts empty. PUSH adds a value on top. POP moves the top value into a register, removing it from the stack. Add the final A and B.',
  '01   PUSH  8\n02   PUSH  4\n03   POP   A\n04   PUSH  15\n05   POP   B',
  'Рисуй стопку снизу вверх. При POP забери только верхнюю карточку.|Төменнен жоғары қарай сыз. POP кезінде тек үстіңгі картаны ал.|Draw a pile from bottom to top. Each POP removes only the top card.',
  'После первых двух шагов 4 лежит над 8. На шаге 03 значение 4 переходит в A, в стеке остаётся 8.|Екінші қадамнан кейін 4 саны 8 үстінде. 03-қадамда 4 саны A регистріне ауысып, стекте 8 қалады.|After two steps, 4 sits on 8. Step 03 moves 4 into A, leaving 8 on the stack.',
  'Добавь 15 поверх 8. Следующий POP записывает 15 в B. Сумма регистров равна 4 + 15 = 19.|8 үстіне 15 қой. Келесі POP 15 санын B регистріне жазады. Қосындысы 4 + 15 = 19.|Place 15 above 8. The next POP puts 15 into B. The sum is 4 + 15 = 19.')

challenge('pwn-layout', '12', 'ABI · ALIGNMENT', 'Пустые клетки|Бос ұяшықтар|Padding bytes',
  'Размести поля по порядку с нулевого смещения. Начало каждого поля кратно ALIGN, общий размер кратен 4. Сколько байт займёт вся запись с отступами?|Өрістерді нөлден бастап ретімен орналастыр. Әр өріс басы ALIGN санына, жазбаның жалпы ұзындығы 4-ке еселі. Бос орындармен бірге қанша байт қажет?|Lay out the fields in order from offset 0. Each starting offset must be a multiple of ALIGN and total size a multiple of 4. Count all bytes including padding.',
  'FIELD   SIZE   ALIGN\nkind      1       1\ncount     4       4\nzone      2       2\nmark      1       1',
  'После каждого поля округли смещение вверх до ближайшего разрешённого начала следующего поля.|Әр өрістен соң ығысуды келесі өріске рұқсат етілген ең жақын орынға дейін жоғары дөңгелекте.|Round each next offset up to the next field’s alignment if needed.',
  'kind занимает байт 0. Следующее кратное четырём смещение равно 4. Байты 1–3 пусты, count занимает 4–7.|kind 0-байтта. Төртке еселі келесі орын 4. 1–3 бос, count 4–7 аралығында.|kind takes byte 0. The next multiple of four is 4. Bytes 1–3 are padding, and count uses 4–7.',
  'zone занимает 8–9, mark занимает 10. Добавь ещё один байт в конце. Итого 12 байт с индексами 0–11.|zone 8–9, mark 10 байтын алады. Соңына тағы бір байт қос. Барлығы 0–11 аралығындағы 12 байт.|zone uses 8–9 and mark uses 10. Add one final padding byte to reach 12 bytes indexed 0–11.')

challenge('stego-lines', 'ORBIT', 'ACROSTIC', 'На полях|Жол шетінде|In the margin',
  'В пяти строках спрятан позывной. Прочитай левый край сверху вниз. Введи слово латиницей.|Бес жолда шақыру белгісі жасырылған. Сол жақ шетін жоғарыдан төмен оқы. Сөзді латын әріптерімен енгіз.|A call sign is hidden in five lines. Read the left edge from top to bottom. Submit the word in Latin letters.',
  'Over the hills\nRain on the lake\nBirds in the clouds\nIce on the trail\nTime to go home',
  'Переводить стихотворение не нужно. Возьми одинаковую позицию в каждой строке.|Өлеңді аударудың қажеті жоқ. Әр жолдан бірдей орынды ал.|No translation is needed. Take the same position from every line.',
  'Такое сообщение называется акростихом. Первые буквы трёх верхних строк дают O, R и B.|Мұндай хабар акростих деп аталады. Алғашқы үш жолдың бас әріптері O, R және B.|This is an acrostic. The first letters of the first three lines give O, R and B.',
  'Добавь I из Ice и T из Time. Получится позывной ORBIT.|Ice сөзінен I және Time сөзінен T қос. ORBIT шығады.|Take I from Ice and T from Time to finish ORBIT.')

challenge('stego-grid', 'GLOW', 'MASK · 4 × 4', 'Трафарет|Трафарет|The stencil',
  'Совмести трафарет с буквами. Прочитай видимые буквы слева направо, затем сверху вниз.|Трафаретті әріптерге беттестір. Көрінген әріптерді әр жолда солдан оңға, жоғарыдан төмен оқы.|Lay the stencil over the letters. Read exposed letters left to right, then top to bottom.',
  'A G R S    · ○ · ·\nL B I O    ○ · · ○\nE K N D    · · · ·\nJ T W F    · · ○ ·',
  'Кружок обозначает отверстие. Третью строку пропусти.|Шеңбер тесікті белгілейді. Үшінші жолды өткізіп жібер.|Circles mark holes. Skip the third row.',
  'В первом ряду открыта вторая буква G. Во втором видны первая и четвёртая буквы L и O.|Бірінші жолда екінші әріп G ашық. Екінші жолда бірінші және төртінші әріптер L мен O көрінеді.|The first row exposes its second letter G. The second row exposes the first and fourth, L and O.',
  'В четвёртом ряду открыта третья буква W. Соедини G, L, O и W в слово GLOW.|Төртінші жолда үшінші әріп W көрінеді. G, L, O және W әріптерінен GLOW шығады.|Row four reveals its third letter W. Combine G, L, O and W to read GLOW.', 'mask')

challenge('stego-pixels', 'SKY', 'PIXELS · ASCII', 'На один тон|Бір реңк|One shade apart',
  'Каждая строка задаёт яркость восьми пикселей. Чётное число означает 0, нечётное — 1. Собери три буквы по таблице ASCII.|Әр жол сегіз пиксельдің жарықтығын көрсетеді. Жұп сан 0, тақ сан 1 береді. ASCII кестесімен үш әріпті жина.|Each row gives the brightness of eight pixels. Even is 0 and odd is 1. Read three letters with the ASCII table.',
  '80 81 80 81 80 80 81 81\n80 81 80 80 81 80 81 81\n80 81 80 81 81 80 80 81\n\nK  01001011    S  01010011\nY  01011001    N  01001110',
  'Смотри на последнюю двоичную цифру каждого числа. Читай слева направо, по одной букве на строку.|Әр санның ең кіші битін қара. Солдан оңға қарай оқы, әр жол бір әріп.|Read each number’s least significant bit. Work left to right, one letter per row.',
  'Замени все 80 нулями, а 81 единицами. Первая строка даёт 01010011, то есть S.|80 санын нөлге, 81 санын бірге ауыстыр. Бірінші жол 01010011, яғни S.|Replace 80 by zero and 81 by one. Row one gives 01010011, which is S.',
  'Дальше получаются 01001011 и 01011001. По таблице это K и Y. Слово целиком — SKY.|Келесі жолдар 01001011 және 01011001. Кестеде K және Y. Толық сөз SKY.|The next rows yield 01001011 and 01011001, or K and Y. The word is SKY.')

challenge('forensics-magic', 'F7', 'FILE SIGNATURE', 'Файл без имени|Атаусыз файл|Nameless file',
  'Файлы потеряли расширения. Найди ID файла, первые восемь байт которого совпадают с сигнатурой PNG.|Файл кеңейтімдері жойылған. Алғашқы сегіз байты PNG сигнатурасына сәйкес файлдың ID мәнін тап.|File extensions were lost. Submit the ID whose first eight bytes match the PNG signature.',
  'PNG  89 50 4E 47 0D 0A 1A 0A\n\nF2   89 50 4E 47 00 00 00 00\nF7   89 50 4E 47 0D 0A 1A 0A\nF9   50 4B 03 04 14 00 00 08',
  'Сравни и начало, и конец сигнатуры.|Сигнатураның басы мен соңын салыстыр.|Compare both halves of the signature.',
  'Первые четыре байта 89 50 4E 47 есть у F2 и F7. F9 можно исключить.|Алғашқы 89 50 4E 47 байттары F2 мен F7 файлдарында бар. F9 сәйкес емес.|Both F2 and F7 start with 89 50 4E 47. Exclude F9.',
  'Только F7 заканчивает заголовок байтами 0D 0A 1A 0A. Совпадение заголовка ещё не доказывает целостность файла.|Тек F7 тақырыбы 0D 0A 1A 0A байттарымен аяқталады. Бұл файлдың бүтіндігін толық дәлелдемейді.|Only F7 ends the header with 0D 0A 1A 0A. A header match alone cannot prove the file is intact.')

challenge('forensics-trace', 'E6', 'LOG · SESSION', 'След одной сессии|Бір сеанстың ізі|One session',
  'Найди первую выгрузку отчёта report после его открытия в сессии S4. Строки перемешаны. Введи ID события.|S4 сеансында report ашылғаннан кейінгі бірінші экспортты тап. Жолдар аралас. Оқиға ID мәнін енгіз.|Find the first export of report after it was opened in session S4. Rows are shuffled. Submit the event ID.',
  'E9  14:16  S4  EXPORT  report\nE3  14:10  S4  OPEN    report\nE2  14:09  S4  EXPORT  report\nE4  14:11  S7  EXPORT  report\nE8  14:12  S4  EXPORT  cover\nE6  14:13  S4  EXPORT  report',
  'Сначала отфильтруй по сессии и файлу, затем сравни время.|Алдымен сеанс пен файлды сүз, кейін уақытты салыстыр.|Filter by session and file before comparing times.',
  'Открытие произошло в 14:10. Исключи E2 до открытия, E4 из другой сессии и E8 с другим файлом.|Файл 14:10-да ашылды. Ертерек E2, басқа сеанстағы E4 және басқа файлдағы E8 жарамайды.|The file opened at 14:10. Exclude E2 before that, E4 in another session and E8 for a different file.',
  'Сравни E6 в 14:13 и E9 в 14:16. Раньше произошла выгрузка E6.|14:13-тегі E6 мен 14:16-дағы E9 оқиғасын салыстыр. E6 ертерек.|Compare E6 at 14:13 with E9 at 14:16. E6 came first.')

challenge('forensics-clock', '42', 'UTC · TIMELINE', 'Часы спешат|Сағат алда|Clock drift',
  'Вычисли число минут от SAVE до SYNC. Часы ноутбука спешат на 7 минут, сервер точен. Даты указаны по местному времени каждого устройства.|SAVE пен SYNC арасындағы минут санын тап. Ноутбук сағаты 7 минут алда, сервер уақыты дұрыс. Әр күн құрылғының жергілікті уақытымен жазылған.|Find the minutes between SAVE and SYNC. The laptop clock is 7 minutes fast. Server time is correct. Dates are local to each device.',
  'LAPTOP   UTC+05   02 JAN 00:50   SAVE\nSERVER   UTC+00   01 JAN 20:25   SYNC',
  'Сначала вычти погрешность из времени SAVE. При переводе в UTC меняется дата.|Алдымен SAVE уақытынан сағат қатесін шегер. UTC уақытына ауысқанда күн өзгереді.|Subtract the clock error from SAVE first. Converting to UTC crosses midnight.',
  'Реальное местное время сохранения 00:43. Вычти 5 часов и получишь 19:43 UTC первого января.|Нақты жергілікті сақтау уақыты 00:43. 5 сағатты шегерсең, 1 қаңтардағы 19:43 UTC шығады.|The actual local save time is 00:43. Subtract 5 hours to get January 1 at 19:43 UTC.',
  'До 20:00 осталось 17 минут, затем ещё 25 минут до SYNC. Вместе 42 минуты.|20:00-ге дейін 17 минут, одан SYNC уақытына дейін 25 минут. Барлығы 42 минут.|There are 17 minutes until 20:00 and 25 more until SYNC. Total 42 minutes.')

challenge('osint-poster', 'PINE', 'SOURCE CHECK', 'Смена сцены|Сахна өзгерді|Stage change',
  'Найди актуальную сцену форума по последнему сообщению организатора TEAM. Все публикации учебные. Введи название сцены.|TEAM ұйымдастырушысының соңғы хабарынан форум өтетін сахнаны тап. Барлық жазба оқу үшін жасалған. Сахна атауын енгіз.|Find the current forum stage using the latest post from organizer TEAM. The posts are fictional. Submit the stage name.',
  '09:10  TEAM   FORUM   LAKE\n10:20  TEAM   FORUM   PINE\n10:35  BLOG   FORUM   HILL\n11:05  TEAM   MUSIC   PARK',
  'Учитывай одновременно источник, название события и время.|Дереккөзді, шара атауын және уақытты бірге қара.|Check the source, event name and time together.',
  'Оставь публикации TEAM о FORUM. В 10:35 писал блог, а в 11:05 речь о музыке.|TEAM жазған FORUM хабарларын қалдыр. 10:35-те блог жазды, 11:05-те әңгіме музыка туралы.|Keep TEAM posts about FORUM. The 10:35 post is from a blog and the 11:05 post is about music.',
  'Обновление 10:20 заменяет объявление 09:10. Последняя подтверждённая сцена — PINE.|10:20-дағы жаңарту 09:10-дағы хабарды ауыстырды. Соңғы расталған сахна PINE.|The 10:20 update supersedes the 09:10 post. The latest confirmed stage is PINE.')

challenge('osint-map', 'B2', 'MAP · GRID', 'Место встречи|Кездесу орны|Meeting point',
  'На схеме север сверху. Волонтёры встречаются в одной клетке к востоку от сцены и в одной клетке к югу от моста. Введи координату, сначала букву.|Сызбада солтүстік жоғарыда. Еріктілер сахнадан бір тор шығысқа және көпірден бір тор оңтүстікке қарай кездеседі. Алдымен әріпті жаз.|North is up. Volunteers meet one cell east of the stage and one cell south of the bridge. Enter the cell, letter first.',
  '       A       B       C\n 1    TENT   BRIDGE   PARK\n 2    STAGE   PLAZA   FOOD\n 3    LAKE    HALL    BUS',
  'Проверь маршрут от каждого ориентира. Вправо меняется буква, вниз растёт номер.|Әр нысаннан бағытты тексер. Оңға қарай әріп өзгереді, төмен қарай сан өседі.|Check both routes. Moving right changes the letter. Moving down increases the number.',
  'Сцена STAGE находится в A2. На одну клетку правее будет B2.|STAGE сахнасы A2 торында. Одан бір тор оңға B2 болады.|STAGE is in A2. One cell right leads to B2.',
  'Мост BRIDGE находится в B1. На одну клетку ниже снова B2. Оба условия выполнены.|BRIDGE көпірі B1 торында. Одан бір тор төмен B2. Екі шарт та орындалады.|BRIDGE sits in B1. One cell down also gives B2, confirming both clues.')

challenge('osint-archive', 'IRIS', 'ARCHIVE · CROSS-CHECK', 'Старая афиша|Ескі афиша|Archived poster',
  'По архиву на 12 июня включительно найди код зала, где тогда планировали показ SKY. Сверь его со справочником того же дня и введи название зала.|12 маусымды қоса алғандағы мұрағаттан SKY көрсетілімі жоспарланған зал кодын тап. Сол күнгі анықтамамен салыстырып, зал атауын енгіз.|Use the archive through June 12 inclusive to find the venue code planned for SKY at that time. Look it up in the directory for that date and submit the venue name.',
  'PROGRAM / JUNE\n08  SKY   H3\n11  SKY   H7\n12  SEA   H3\n14  SKY   H1\n\nVENUES / JUNE\n10  H7=ROSE  H3=LUNA  H1=BAY\n12  H7=IRIS  H3=LUNA  H1=BAY\n15  H7=OAK   H3=LUNA  H1=BAY',
  'Дата среза относится к обоим источникам. Возьми последнюю подходящую версию каждого.|Көрсетілген күн екі дереккөзге де қатысты. Екеуінен де сол күнге дейінгі соңғы тиісті нұсқаны ал.|The date limit applies to both sources. Use the latest relevant version in each.',
  'К 12 июня последнее обновление SKY вышло 11 июня. Оно указывает на H7. Публикация 12 июня относится к SEA.|12 маусымға дейін SKY туралы соңғы хабар 11 маусымда шыққан. Онда H7 жазылған. 12 маусымдағысы SEA туралы.|By June 12 the latest SKY update was on June 11. It lists H7. The June 12 update covers SEA.',
  'В справочнике за 12 июня H7 называется IRIS. ROSE встречается в старой версии, OAK появится позже.|12 маусымдағы анықтамада H7 атауы IRIS. ROSE ескі нұсқада, OAK кейін шығады.|On June 12 the directory maps H7 to IRIS. ROSE was earlier and OAK came later.')
