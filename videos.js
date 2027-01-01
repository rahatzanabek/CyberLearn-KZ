// Each seven-second chapter is burned into the corresponding MP4.
// The same lines drive playback, optional speech and accessible transcripts.
const videos = [
  [
    "Фишинг|Фишинг|Phishing",
    "Письмо требует срочно подтвердить стипендию. Сначала остановись.|Хатта шәкіртақыны дереу растау сұралады. Асықпа.|An email says you must confirm your scholarship now. Pause before acting.",
    "Видишь знакомое имя в начале ссылки? Сравни адрес целиком.|Сілтеменің басы таныс па? Мекенжайды толық салыстыр.|The start of the link looks familiar. Compare the whole address.",
    "После знакомого адреса есть лишняя часть. Ссылка ведёт на другой сайт.|Таныс мекенжайдан кейін артық бөлік бар. Сілтеме басқа сайтқа апарады.|Extra words follow the familiar address. That link goes to a different site.",
    "Закрой письмо. Открой портал из своей закладки и проверь уведомления.|Хатты жап. Порталды өз бетбелгіңнен ашып, хабарландыруларды тексер.|Close the email. Use your own bookmark to check messages on the portal."
  ],
  [
    "Защита аккаунта|Аккаунтты қорғау|Account safety",
    "На телефоне запрос на вход. Ты сейчас открываешь этот сервис?|Телефонға кіру сұрауы келді. Қазір осы сервиске кіріп жатырсың ба?|A sign-in prompt appears on your phone. Are you signing in right now?",
    "Если запрос чужой, отклони его. Никому не сообщай код.|Өзің кіріп жатпасаң, сұрауды қабылдама. Кодты ешкімге айтпа.|If the request is unexpected, deny it. Keep the code to yourself.",
    "Сам открой приложение. В разделе безопасности проверь устройства и время входа.|Қолданбаны өзің аш. Қауіпсіздік бөлімінен құрылғылар мен кіру уақытын тексер.|Open the app yourself. In security settings, check devices and sign-in times.",
    "Выйди из незнакомых сеансов. При подозрении на взлом смени пароль.|Бейтаныс сеанстарды аяқта. Біреу кірді деп күдіктенсең, құпиясөзді ауыстыр.|Sign out unfamiliar sessions. If you suspect a break-in, change your password."
  ],
  [
    "Безопасность сайта|Сайт қауіпсіздігі|Website safety",
    "Ты открываешь сайт. Что означают буквы HTTPS перед его адресом?|Сайтты аштың. Мекенжай алдындағы HTTPS нені білдіреді?|You open a site. What do the letters HTTPS before the address tell you?",
    "Браузер шифрует данные в пути до сайта. Это защищает их от чтения по дороге.|Браузер сайтқа баратын деректерді шифрлайды. Жолда оларды оқу қиын.|Your browser encrypts the data in transit to protect it from eavesdropping.",
    "У двух разных сайтов может быть HTTPS. Даже если один из них поддельный.|Екі түрлі сайт та HTTPS қолдана алады. Біреуі жалған болуы мүмкін.|Two different sites can both use HTTPS. One of them could be a fake.",
    "Сравни адрес с проверенным. Если адрес другой, не вводи пароль.|Мекенжайды сенімді нұсқамен салыстыр. Сәйкес келмесе, құпиясөзді енгізбе.|Compare the address with a trusted one. If it differs, keep your password out."
  ],
  [
    "Доступ к файлам|Файлға қол жеткізу|File sharing",
    "Алия проверяет твой отчёт. Ей нужно оставить замечания без правки текста.|Әлия есебіңді тексереді. Ол мәтінді өзгертпей пікір қалдыруы керек.|Aliya is reviewing your report. She needs to comment without changing your text.",
    "В настройках доступа выбери аккаунт Алии. Проверь адрес получателя.|Рұқсат баптауынан Әлияның аккаунтын таңда. Алушының мекенжайын тексер.|In sharing settings, select Aliya’s account. Verify the recipient’s address.",
    "Выбери роль комментатора. Редактор мог бы менять весь документ.|Пікір қалдыруға рұқсат бер. Редактор құжатты толық өзгерте алады.|Choose the commenter role. An editor could change the entire document.",
    "Ограничь доступ по ссылке. После проверки удали лишние разрешения.|Сілтеме арқылы кіруді шекте. Тексерістен кейін артық рұқсаттарды алып таста.|Restrict link access. Once the review is over, remove unnecessary permissions."
  ],
  [
    "Резервные копии|Сақтық көшірмелер|Backups",
    "В полдень файл испортился. Какая копия поможет вернуть проект?|Түсте файл бүлінді. Жобаны қай көшірмеден қалпына келтіруге болады?|A file was corrupted at noon. Which backup can help you recover your project?",
    "Копия после полудня может содержать ошибку. Ищи версию до сбоя.|Түстен кейінгі көшірмеде де қате болуы мүмкін. Ақауға дейінгі нұсқаны ізде.|A backup made after noon may contain the error. Look for an earlier version.",
    "Среди ранних копий выбери самую свежую из тех, что успешно проверены.|Ертерек жасалған көшірмелердің ішінен тексерістен өткен ең жаңасын таңда.|Of the earlier copies, choose the latest one that passed a restore test.",
    "Восстанови её в отдельную папку. Открой файлы, пока оригинал ещё на месте.|Оны бөлек қалтаға қалпына келтір. Түпнұсқаны сақтап, файлдарды ашып көр.|Restore to a separate folder. Open the files while keeping the original intact."
  ],
  [
    "Геоданные на фото|Фотодағы геодеректер|Photo location",
    "На снимке нет адреса. Но где ещё может быть записано место съёмки?|Фотода мекенжай көрінбейді. Түсірілген жер тағы қайда жазылуы мүмкін?|There is no address in the photo. Where else might the location be stored?",
    "Открой сведения о файле. Поля GPS могут содержать широту и долготу.|Файл туралы мәліметті аш. GPS өрістерінде ендік пен бойлық болуы мүмкін.|Open file details. GPS fields can contain the latitude and longitude.",
    "Для публикации создай копию без геоданных. Смена имени файла их не удалит.|Жариялау үшін геодерексіз көшірме жаса. Атауды өзгерту деректерді өшірмейді.|Export a copy without location data. Renaming the file will not remove it.",
    "Проверь поля GPS в копии. Посмотри, нет ли в кадре номеров домов и вывесок.|Көшірмедегі GPS өрістерін тексер. Суретте үй нөмірлері мен маңдайша жоқ па?|Check the copy’s GPS fields. Look for house numbers or signs in the picture, too."
  ]
]
