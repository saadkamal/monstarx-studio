import type { Messages } from '..'

/** Russian. */
export const ru: Messages = {
  'router.review': 'Проверить другой моделью',
  'router.reviewPrompt': 'Проверь этот ответ. Укажи возможные ошибки и предложи улучшения.',
  'router.needKey': 'Подключите API-ключ OpenRouter',
  'router.getKey': 'Получить API-ключ',
  'router.notice':
    'Ваши сообщения и вложения отправляются в OpenRouter и поставщику модели. Действуют ваши тарифы OpenRouter.',
  'router.search': 'Поиск по модели или поставщику',
  'router.free': 'Бесплатно',
  'router.noMatches': 'Нет моделей, подходящих под эти фильтры.',
  'router.compare': 'Сравнить с локальной моделью',
  'router.chooseLocal': 'Загрузите локальную модель для сравнения.',
  'router.loadLocal': 'Загрузите {model}, чтобы продолжить сравнение.',
  'router.pairedHint':
    'Обе модели отвечают на каждое сообщение. При последующих вопросах каждая видит только свои предыдущие ответы.',
  'router.follow': 'Продолжить с этой моделью',
  'router.context': 'Контекст в токенах: {count}',
  'router.rates': '{input} за ввод · {output} за вывод на миллион токенов',
  'router.catalogError': 'OpenRouter не удалось получить список ваших моделей.',
  'router.keyStorage': 'Защищённое хранилище ключей недоступно на этом компьютере.',
  'router.unavailable': 'У этого ключа больше нет доступа к модели.',
  'router.interrupted': 'Поставщик прервал ответ.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Прежде чем начать',
  'welcome.intro':
    'MonstarX Studio запускает модели ИИ на вашем собственном компьютере. Пожалуйста, сначала прочтите это.',
  'welcome.pointResearch': 'Приложение предназначено только для экспериментов и исследований.',
  'welcome.pointResponsibility':
    'В нём нет ни одной модели. Вы сами выбираете, что загружать, и несёте ответственность за модели, которые запускаете, и за то, как используете результаты их работы.',
  'welcome.pointAbliterated':
    'Из некоторых моделей, которые часто называют аблитерированными (abliterated) или моделями без цензуры (uncensored), удалены механизмы безопасности. Если вы запускаете такую модель, вы делаете это исключительно на свой страх и риск.',
  'welcome.pointLiability':
    'Программа предоставляется «как есть», без каких-либо гарантий. Мы не несём ответственности за то, как она используется.',
  'welcome.acceptance':
    'Продолжая, вы принимаете полный текст отказа от ответственности (дисклеймер).',
  'welcome.readDisclaimer': 'Прочитать полный дисклеймер',
  'welcome.backToSummary': 'Назад к краткой версии',
  'welcome.englishOnly': 'Полный текст дисклеймера приведён на английском языке.',
  'welcome.accept': 'Я понимаю',
  'welcome.quit': 'Выйти',
  'welcomeStore.title': 'Добро пожаловать в MonstarX Studio',
  'welcomeStore.intro': 'Мощные модели ИИ — прямо на вашем компьютере.',
  'welcomeStore.pointOffline':
    'Работает офлайн. В самолёте, в поезде, где угодно: когда модель уже на вашем компьютере, подключение к интернету не нужно.',
  'welcomeStore.pointFree': 'Локальный чат бесплатен, без регистрации и платы за токены.',
  'welcomeStore.pointPrivate':
    'В локальном чате ваши сообщения и файлы остаются на этом компьютере.',
  'welcomeStore.pointCareful':
    'Модели, как и любой ИИ, могут ошибаться, поэтому проверяйте всё важное. На ответ можно пожаловаться прямо в приложении.',
  'welcomeStore.start': 'Начать',

  // The language list.
  'language.label': 'Язык',
  'language.choose': 'Выберите язык',
  'language.search': 'Поиск языка',
  'language.system': 'Как на этом устройстве',
  'language.systemDetail': 'Сейчас: {language}',
  'language.noMatch': 'Язык по запросу «{query}» не найден.',

  // Small controls used everywhere.
  'common.close': 'Закрыть',
  'common.cancel': 'Отменить',
  'common.copy': 'Скопировать',
  'common.copied': 'Скопировано',
  'common.copyDetails': 'Скопировать подробности',
  'common.memoryInUse': 'Занимает {size} памяти',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Этот компьютер пока не поддерживается',
  'unsupported.body':
    'MonstarX Studio запускает модели на Mac с чипом Apple с помощью MLX, а на Windows — с помощью llama.cpp. На этом компьютере запустить их не получится.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Чаты',
  'sidebar.show': 'Показать боковое меню',
  'sidebar.hide': 'Скрыть боковое меню',
  'sidebar.newChat': 'Новый чат',
  'sidebar.empty': 'Здесь появятся ваши чаты.',
  'sidebar.groupToday': 'Сегодня',
  'sidebar.groupYesterday': 'Вчера',
  'sidebar.groupPrevious7Days': 'Предыдущие 7 дней',
  'sidebar.groupPrevious30Days': 'Предыдущие 30 дней',
  'sidebar.groupOlder': 'Ранее',
  'sidebar.untitledChat': 'Новый чат',
  'sidebar.deleteChat': 'Удалить чат',
  'sidebar.confirmDelete': 'Удалить',
  'sidebar.models': 'Модели',
  'sidebar.settings': 'Настройки',
  'sidebar.updateAvailable': 'Доступно обновление',
  'sidebar.updateReady': 'Обновление готово',
  'sidebar.updateVersion': 'Версия {version}',
  'sidebar.updateDownload': 'Скачать',
  'sidebar.updateRestart': 'Перезапуск',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Показать настройки модели',
  'topBar.hideModelSettings': 'Скрыть настройки модели',
  'topBar.modelReady': '{model} · Готова · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Готова · на {host}',
  'topBar.modelLoading': 'Загружается {model}',
  'topBar.modelFailed': 'Не удалось загрузить {model}',
  'topBar.noModel': 'Модель не загружена',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Можно начинать',
  'conversation.emptyBody': 'Модель {model} загружена и работает полностью на этом компьютере.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    'Модель {model} работает на компьютере {host}. Ваши сообщения передаются на него по сети.',
  'conversation.emptyBodyWithAdapter':
    'Модель {model} с адаптером {adapter} загружена и работает полностью на этом компьютере.',
  'conversation.scrollToLatest': 'Перейти к последнему сообщению',
  'conversation.loadingModel': 'Загружается {model}…',
  'conversation.showLoading': 'Показать',
  'conversation.noModel': 'Загрузите модель, чтобы продолжить этот чат.',
  'conversation.chooseModel': 'Выбрать модель',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Изменить и отправить заново',
  'message.editField': 'Изменить сообщение',
  'message.sendEdit': 'Отправить',
  'message.retry': 'Повторить',
  'report.open': 'Пожаловаться на ответ',
  'report.title': 'Жалоба на ответ',
  'report.intro':
    'Если ответ вредный или оскорбительный, пожалуйста, сообщите нам. Откроется почтовое приложение с жалобой на адрес {email}. Ничего не будет отправлено, пока вы сами не отправите письмо.',
  'report.contents':
    'В жалобу входят ответ, название модели и версия приложения. Ваше сообщение в неё не входит — добавьте его, если это поможет.',
  'report.prompt': 'Что было не так с этим ответом?',
  'report.send': 'Открыть письмо',
  'report.copy': 'Скопировать жалобу',
  'message.waiting': 'Ожидание модели',
  'message.reading': 'Чтение чата, токенов: {processed} из {total}',
  'message.thinking': 'Размышляет',
  'message.thinkingFor': 'Размышляет {duration}',
  'message.thoughts': 'Размышления',
  'message.thoughtFor': 'Размышление заняло {duration}',
  'message.stopped': 'Остановлено',
  'message.lengthLimit': 'Достигнут предел длины ответа',
  'message.continue': 'Продолжить',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Чтобы ответы были длиннее, увеличьте значение «{setting}» в панели модели.',
  'message.speed': '{rate} ток/с',
  'message.timeToFirstToken': '{duration} до первого токена',
  'message.replyTokens': 'токенов: {count}',
  'message.promptTokens':
    'Токенов в промпте: {prompt}, из них повторно использовано с прошлого хода: {cached}',

  // The composer: where messages are written.
  'composer.label': 'Сообщение',
  'composer.placeholder': 'Спросите что угодно',
  'composer.send': 'Отправить',
  'composer.stop': 'Остановить (Esc)',
  'composer.busyElsewhere': 'В другом чате ещё пишется ответ',
  'composer.modelHint': '{model}. Нажмите, чтобы открыть настройки модели.',
  'composer.modelHintWithAdapter':
    '{model} с адаптером {adapter}. Нажмите, чтобы открыть настройки модели.',
  'composer.thinking': 'Размышление',
  'composer.thinkingOff': 'Без размышления',
  'composer.thinkingEffort': 'Размышление · {effort}',
  'composer.thinkingHint': 'Дать модели поразмышлять перед ответом',
  'composer.thinkingChoiceOff': 'Выкл.',
  'composer.contextHint':
    'Использовано токенов: {used} из {limit}. Когда чат перестаёт помещаться в контекст, самые старые сообщения отбрасываются.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Прикреплённые файлы занимают около {count} токенов.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Прикрепить файлы',
  'composer.dropFiles': 'Отпустите файлы, чтобы прикрепить их',
  'composer.removeFile': 'Убрать {name}',
  'composer.readingFile': 'Чтение…',
  'composer.dismissProblems': 'Закрыть',
  'composer.imagesNotRead':
    'Эта модель не может читать изображения. Уберите их, чтобы отправить сообщение.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Около {count} токенов',
  'attachment.viewImage': 'Открыть {name}',
  'attachment.viewText': 'Показать текст, прочитанный из файла {name}',
  'attachment.textNote': 'Это текст, который модель читает из файла.',
  'attachment.problem.unsupported':
    'Файл {name} нельзя прикрепить. Можно прикреплять текстовые файлы и файлы с кодом, PDF, файлы Word, Excel, PowerPoint и OpenDocument, а также изображения.',
  'attachment.problem.convertFirst':
    'Файл {name} в старом формате или в формате Apple. Чтобы прикрепить его, сохраните файл в PDF или в более новом формате Word, Excel или PowerPoint.',
  'attachment.problem.imageFormat':
    'Изображение {name} в формате, который здесь нельзя прочитать. Прикрепите вместо него PNG, JPEG, WebP или GIF.',
  'attachment.problem.imagesUnsupported':
    '{name} — изображение, а эта модель не может читать изображения.',
  'attachment.problem.tooLarge': 'Файл {name} слишком большой, чтобы его прикрепить.',
  'attachment.problem.tooLong':
    'В файле {name} больше текста, чем модель может прочитать за один раз.',
  'attachment.problem.noText':
    'В файле {name} нет текста, который можно прочитать. Отсканированный документ содержит только изображения страниц.',
  'attachment.problem.locked':
    'Файл {name} защищён паролем. Сохраните его копию без пароля, чтобы прикрепить её.',
  'attachment.problem.unreadable': 'Не удалось прочитать {name}. Возможно, файл повреждён.',
  'attachment.problem.tooMany': 'К одному сообщению можно прикрепить до {count} файлов.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Поздоровайтесь и представьтесь одним коротким предложением.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Выбор модели',
  'chooser.intro':
    'Скачайте модель из списка ниже или откройте папку с моделью MLX на этом компьютере. Перед загрузкой можно добавить адаптер.',
  'chooser.chooseFolder': 'Выбрать папку с моделью',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Скачайте модель из списка ниже или откройте файл модели GGUF на этом компьютере. Перед загрузкой можно добавить адаптер.',
  'chooser.chooseFile': 'Выбрать файл GGUF',
  'chooser.loadedNow': 'Сейчас загружена',
  'chooser.inMemory': '{size} в памяти',
  'chooser.unload': 'Выгрузить',
  'chooser.connect': 'Подключиться к серверу',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'На компьютере {host}',
  'chooser.disconnect': 'Отключиться',

  // Connecting to a model on another computer.
  'connect.title': 'Подключение к серверу',
  'connect.intro':
    'Общайтесь с моделью, которая работает на другом компьютере: в другом MonstarX Studio с включённым общим доступом, в LM Studio, Ollama или на любом сервере с OpenAI-совместимым API.',
  'connect.found': 'В этой сети',
  'connect.search': 'Искать в сети',
  'connect.searching': 'Поиск…',
  'connect.looking': 'Поиск серверов…',
  'connect.nothingFound':
    'Пока ничего не найдено. Копии MonstarX Studio с включённым общим доступом появляются здесь автоматически. Чтобы найти LM Studio и Ollama на других компьютерах, запустите поиск в сети.',
  'connect.thisComputer': 'Этот компьютер',
  'connect.address': 'Адрес',
  'connect.addressPlaceholder': '192.168.1.20 или studio.local:8090',
  'connect.key': 'Ключ доступа',
  'connect.keyPlaceholder': 'Если у сервера он есть',
  'connect.connect': 'Подключиться',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Серверы',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} на {host}',
  'connect.use': 'Использовать',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-совместимый сервер',

  'connections.title': 'Общий доступ в этой сети',
  'connections.none': 'Нет подключённых компьютеров',
  'connections.one': 'Подключён 1 компьютер',
  'connections.many': 'Подключено компьютеров: {count}',
  'connections.replying': 'Пишется ответ',
  'connections.present': 'Подключён',
  'connections.activeNow': 'Активен сейчас',
  'connections.lastSeen': 'Последний запрос {time}',
  'connections.computerReplying': '{computer} (пишется ответ)',
  'connections.hint':
    'Другие компьютеры подключаются по этому адресу с ключом доступа из настроек.',
  'connections.settings': 'Настройки общего доступа',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Ваши модели',
  'chooser.deleteModel': 'Удалить модель',
  'chooser.confirmDelete': 'Удалить',
  'chooser.removeFromList': 'Убрать из списка',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Скачать модель',
  'download.button': 'Скачать',
  'download.open': 'Открыть',
  'download.resume': 'Возобновить',
  'download.retry': 'Повторить',
  'download.cancel': 'Отменить скачивание',
  // Shown while another download runs first.
  'download.waiting': 'Ожидание',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'осталось {time}',
  'download.paused': 'Приостановлено на {percent}',
  'download.showMore':
    'Показать ещё {count}, которым нужно больше памяти, чем есть на этом компьютере',
  'download.showLess': 'Скрыть модели, которым нужно больше памяти',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Модели скачиваются в папку {folder}.',
  'download.changeFolder': 'Изменить',
  'download.changeFolderBusy': 'Папку можно будет изменить, когда скачивания завершатся.',
  'download.sourceLink': 'Открыть исходную модель на Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Показать подробности',
  'download.hideDetails': 'Скрыть подробности',
  'download.madeBy': 'Разработчик',
  'download.released': 'Дата выхода',
  'download.parameters': 'Параметры',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} активных',
  'download.license': 'Лицензия',
  'download.original': 'Исходная модель',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Скачивается из',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Повседневные задачи',
  'download.strength.reasoning': 'Рассуждения',
  'download.strength.coding': 'Программирование',
  'download.strength.lightweight': 'Небольшая и быстрая',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Все модели',
  'modelReview.showInFolder': 'Показать в папке',
  'modelReview.format': 'Формат',
  'modelReview.architecture': 'Архитектура',
  'modelReview.size': 'Размер',
  'modelReview.fits': 'Помещается в память',
  'modelReview.tightFit': 'Едва помещается в память',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Частично на процессоре',
  'modelReview.tooLarge': 'Не помещается в память',
  'modelReview.context': 'Контекст',
  'modelReview.contextValue': 'До {count} токенов',
  'modelReview.supports': 'Поддерживает',
  'modelReview.supportsThinking': 'Размышление',
  'modelReview.supportsImages': 'Изображения',
  'modelReview.supportsTools': 'Инструменты',
  'modelReview.adapter': 'Адаптер',
  'modelReview.noAdapter': 'Нет',
  'modelReview.addAdapter': 'Добавить адаптер',
  'modelReview.removeAdapter': 'Убрать',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind}, ранг {rank}',
  'modelReview.adapterRank': 'Адаптер, ранг {rank}',
  'modelReview.adapterLayers': 'слоёв: {count}',
  'modelReview.load': 'Загрузить модель',
  'modelReview.tryAgain': 'Повторить',
  'modelReview.engineSetup':
    'Эта модель работает на более новой версии движка. Она установится при первой загрузке модели. Это займёт несколько минут и нужно только один раз.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Загрузка {size} в память',
  'modelLoading.engineSetup': 'Установка версии движка, нужной этой модели',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Неизвестно',
  'modelFormat.fullPrecision': 'полная точность',
  'modelFormat.bits': '{bits} бит',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} бит, часть слоёв — {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Настройки модели',
  'modelPanel.empty': 'Настройки появятся здесь после загрузки модели.',
  'modelPanel.chooseModel': 'Выбрать модель',
  'modelPanel.adapterOn': 'Адаптер включён',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'загружена за {time}',
  'modelPanel.changeModel': 'Сменить модель',
  'modelPanel.unload': 'Выгрузить',
  'modelPanel.disconnect': 'Отключиться',
  'modelPanel.thinking': 'Размышление',
  'modelPanel.thinkingHint': 'Модель размышляет перед ответом. Медленнее, но часто лучше.',
  'modelPanel.thinkingOn': 'Вкл.',
  'memorySaver.label': 'Экономия памяти',
  'memorySaver.compact': 'Меньшие пакеты',
  'memorySaver.compactHint':
    'Меньшие пакеты требуют меньше временной памяти. Модель остаётся загруженной целиком, и ответы могут занимать больше времени.',
  'memorySaver.hint':
    'Использует SSD, чтобы модель занимала только этот объём памяти. Модель та же, но отвечает медленнее. Чем больше памяти, тем быстрее ответы.',
  'memorySaver.imagesHint': 'Для изображений нужно 10 ГБ.',
  'memorySaver.draftHint': 'При первом запуске загружается {size}.',
  'memorySaver.dense':
    'Для режимов 5 ГБ, 10 ГБ и 15 ГБ нужна модель со смесью экспертов (MoE), которая использует для каждого слова лишь часть весов.',
  'memorySaver.incompatible':
    'Для режимов 5 ГБ, 10 ГБ и 15 ГБ нужна совместимая модель MLX без адаптера.',
  'memorySaver.draft': 'Подготовка черновой модели…',
  'modelPanel.thinkingOff': 'Выкл.',
  'modelPanel.context': 'Контекст',
  'modelPanel.contextHint':
    'Какую часть чата модель видит за один раз. Чем больше контекст, тем больше нужно памяти.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Модель загружена с контекстом в {loaded} токенов. Чтобы использовать более длинный контекст, перезагрузите её.',
  'modelPanel.reload': 'Перезагрузить',
  'modelPanel.contextHintMemory':
    'Какую часть чата модель видит за один раз. Для каждого размера указано, сколько памяти займёт чат такой длины.',
  'modelPanel.contextHintOver':
    'Чату такой длины нужно около {needed}, а с загруженной моделью на этом компьютере остаётся около {spare}. Длинные чаты будут замедляться или останавливаться.',
  'modelPanel.tokens': '{count} токенов',
  'modelPanel.overMemory': '{size} (не хватит памяти)',
  'modelPanel.replyLength': 'Длина ответа',
  'modelPanel.replyLengthHint': 'Наибольшая длина одного ответа, включая размышление.',
  'modelPanel.thinkingLimit': 'Предел размышления',
  'modelPanel.thinkingLimitNone': 'Без ограничений',
  'modelPanel.thinkingLimitHint':
    'Размышление останавливается после {limit} токенов, так что на сам ответ остаётся не менее {answer} токенов.',
  'modelPanel.thinkingLimitHintNone':
    'Размышление может занять всю длину ответа. Задайте предел, чтобы оставить место для самого ответа.',
  'modelPanel.systemPrompt': 'Системный промпт',
  'modelPanel.systemPromptHint': 'Инструкции, которым модель следует в каждом чате.',
  'modelPanel.systemPromptPlaceholder': 'Нет',
  'modelPanel.more': 'Дополнительно',
  'modelPanel.temperature': 'Температура',
  'modelPanel.temperatureHint': 'Выше — разнообразнее. Ниже — предсказуемее.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Ограничивает выбор слов самыми вероятными. Значение 1 отключает ограничение.',
  'modelPanel.reset': 'Сбросить к значениям модели',
  'modelPanel.localApi': 'Локальный API',
  'modelPanel.localApiIntro':
    'Приложения, которые работают с API OpenAI, могут использовать эту модель, пока она загружена.',
  'modelPanel.server': 'Сервер',
  'modelPanel.serverIntro':
    'Эта модель работает на другом компьютере. Ваши сообщения и файлы передаются на него по сети.',
  'modelPanel.apiAddress': 'Адрес',
  'modelPanel.copyApiAddress': 'Скопировать адрес',
  'modelPanel.apiModel': 'Модель',
  'modelPanel.copyApiModel': 'Скопировать модель',
  'modelPanel.fallbackPort':
    'Порт {preferred} был занят, поэтому в этот раз модель работает на порту {port}.',
  'modelPanel.engineLog': 'Журнал движка',
  'modelPanel.engineLogLoading': 'Загрузка…',
  'modelPanel.engineLogEmpty': 'Пока ничего нет.',
  'modelPanel.engineLogRefresh': 'Обновить',
  'modelPanel.engineLogCopy': 'Скопировать журнал',

  // Installing the engine that runs models.
  'engineSetup.title': 'Установка движка',
  'engineSetup.intro':
    'MonstarX Studio запускает модели с помощью MLX. Установка скачивает Python и движок в собственную папку приложения. Больше на этом компьютере ничего не меняется.',
  'engineSetup.start': 'Установить движок',
  'engineSetup.tryAgain': 'Повторить',
  'engineSetup.useOwnPython': 'Использовать своё окружение Python',
  'engineSetup.installingTitle': 'Идёт установка движка',
  'engineSetup.installingIntro': 'Это займёт несколько минут и нужно только один раз.',
  'engineSetup.installingIntroShipped': 'Это займёт немного времени, но только в первый раз.',
  'engineSetup.stepTools': 'Скачивание установщика',
  'engineSetup.stepPython': 'Установка Python',
  'engineSetup.stepEngine': 'Установка движка MLX',
  'engineSetup.stepVerify': 'Проверка работы',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio запускает модели с помощью llama.cpp. Установка скачивает сборку для видеокарты этого компьютера в собственную папку приложения. Больше на этом компьютере ничего не меняется.',
  'engineSetup.installingIntroLlama': 'Это займёт минуту-другую и нужно только один раз.',
  'engineSetup.stepDownload': 'Скачивание llama.cpp',
  'engineSetup.stepGraphics': 'Проверка видеокарты',

  // Settings.
  'settings.title': 'Настройки',
  'settings.appearance': 'Оформление',
  'settings.themeSystem': 'Авто',
  'settings.themeLight': 'Светлое',
  'settings.themeDark': 'Тёмное',
  'settings.apiPort': 'Порт локального API',
  'settings.apiPortHint':
    'Другие приложения обращаются к загруженной модели по адресу {url}. Изменение вступит в силу при следующей загрузке модели.',
  'settings.share': 'Общий доступ в этой сети',
  'settings.shareHint':
    'Позволяет другим компьютерам в этой сети общаться с загруженной здесь моделью по ключу доступа. macOS может один раз спросить, разрешить ли MonstarX Studio принимать входящие подключения.',
  'settings.shareAddress': 'Адрес',
  'settings.shareKey': 'Ключ доступа',
  'settings.shareNewKey': 'Новый ключ',
  'settings.shareKeyHint':
    'Введите адрес и ключ в MonstarX Studio на другом компьютере или в любом приложении, которое работает с API OpenAI. Новый ключ закрывает доступ всем компьютерам со старым ключом.',
  'settings.shareConnected': 'Подключены',
  'settings.engine': 'Движок',
  'settings.engineManaged': 'Установлен и обслуживается приложением.',
  'settings.engineShipped': 'Встроен в приложение.',
  'settings.engineCustom': 'Ваше окружение: {path}',
  'settings.engineInstalling': 'Установка…',
  'settings.engineMissing': 'Ещё не установлен.',
  'settings.engineSetUp': 'Установить движок',
  'settings.engineReinstall': 'Переустановить',
  'settings.engineUseBuiltIn': 'Вернуть встроенный движок',
  'settings.engineUseOwnPython': 'Использовать свой Python',
  'settings.engineChooseAnotherPython': 'Выбрать другой Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Видеокарта не найдена: модели работают на процессоре.',
  'settings.engineProcessorChosen':
    'Модели работают на процессоре, как задано ниже в разделе «Видеокарта».',
  'settings.engineCheckAgain': 'Проверить снова',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Видеокарта',
  'settings.graphicsHint':
    'Для каждого типа видеокарт у llama.cpp есть своя сборка. «Автоматически» выбирает самую быструю из тех, что может использовать этот компьютер. При смене скачивается выбранная сборка.',
  'settings.graphicsHintShipped':
    '«Автоматически» запускает модели на видеокарте, если она есть. «Только процессор» не задействует её.',
  'settings.graphicsAuto': 'Автоматически',
  'settings.graphicsCpu': 'Только процессор',
  'settings.modelsFolder': 'Папка с моделями',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Скачанные модели сохраняются в папку {folder}.',
  'settings.greeting': 'Здороваться при загрузке модели',
  'settings.greetingHint':
    'Модель здоровается с вами, как только загрузится. Заодно она прогревается, так что на ваше первое сообщение ответит быстро.',
  'settings.updates': 'Обновления',
  'settings.updatesDisabled': 'Отключены, пока приложение запущено из исходного кода.',
  'settings.updatesAppStore': 'App Store обновляет MonstarX Studio автоматически.',
  'settings.updatesMicrosoftStore': 'Microsoft Store обновляет MonstarX Studio автоматически.',
  'settings.updatesLatest': 'У вас последняя версия.',
  'settings.updatesNotChecked': 'Ещё не проверялись.',
  'settings.updatesChecking': 'Проверка…',
  'settings.updatesAvailable': 'Версия {version} доступна для скачивания.',
  'settings.updatesDownloading': 'Скачивается версия {version}, {percent}%',
  'settings.updatesReady': 'Версия {version} готова. Она установится при перезапуске приложения.',
  'settings.updatesCheckNow': 'Проверить сейчас',
  'settings.updatesDownload': 'Скачать',
  'settings.updatesRestart': 'Перезапустить и обновить',
  'settings.updatesTryAgain': 'Повторить',
  'settings.updatesDownloadFromGitHub': 'Скачать с GitHub',
  'settings.autoUpdate': 'Автоматически проверять обновления',
  'settings.autoUpdateHint':
    'Ищет новую версию на GitHub при запуске приложения и каждые несколько часов.',
  'settings.advanced': 'Дополнительно',
  'settings.menuBar': 'Показывать в строке меню',
  'settings.menuBarHint':
    'Показывает в строке меню, какая модель загружена, сколько памяти она занимает и кто подключён, и позволяет выгрузить её оттуда. Если закрыть окно, MonstarX Studio продолжит работать в строке меню.',
  'settings.tray': 'Показывать в системном трее',
  'settings.trayHint':
    'Показывает в системном трее, какая модель загружена, сколько памяти она занимает и кто подключён, и позволяет выгрузить её оттуда. Если закрыть окно, MonstarX Studio продолжит работать в системном трее.',
  'settings.openAtLogin': 'Открывать при входе в систему',
  'settings.openAtLoginHint':
    'Запускает MonstarX Studio, когда вы входите в систему на этом компьютере.',
  'settings.openAtLoginFromSource': 'Доступно в установленном приложении.',
  'settings.openAtLoginApproval':
    'Ожидание вашего разрешения. Включите MonstarX Studio в Системных настройках, в разделе «Основные» › «Объекты входа».',
  'settings.openLoginItems': 'Открыть «Объекты входа»',
  'settings.openAtLoginInSystem':
    'Windows запускает MonstarX Studio при входе в систему, после того как вы включите его в Параметрах, в разделе «Приложения» › «Автозагрузка».',
  'settings.openStartupApps': 'Открыть параметры автозагрузки',
  'settings.startInMenuBar': 'Запускать в строке меню',
  'settings.startInMenuBarHint':
    'При входе в систему MonstarX Studio открывается без окна. Окно можно открыть из строки меню, когда понадобится.',
  'settings.startInTray': 'Запускать в системном трее',
  'settings.startInTrayHint':
    'При входе в систему MonstarX Studio открывается без окна. Окно можно открыть из системного трея, когда понадобится.',
  'settings.startupModel': 'Загружать модель при запуске',
  'settings.startupModelHint':
    'При каждом запуске MonstarX Studio загружает эту модель с её сохранёнными настройками, чтобы она была готова для вас, других приложений и других компьютеров.',
  'settings.startupModelNone': 'Нет',
  'settings.about': 'О приложении',
  'settings.aboutHint': 'Версия {version}. Бесплатное приложение с открытым исходным кодом.',
  'settings.aboutOpen': 'О приложении и дисклеймер',

  // About the app and its makers.
  'about.title': 'О приложении MonstarX Studio',
  'about.pages': 'Страница',
  'about.pageAbout': 'Сведения',
  'about.pageDisclaimer': 'Дисклеймер',
  'about.version': 'Версия {version}',
  'about.summary':
    'Запускайте локальную модель из папки на своём компьютере, при желании с адаптером, — в аккуратном окне чата и с локальным API.',
  'about.openSource':
    'MonstarX Studio — проект с открытым исходным кодом. Любой может использовать его, читать его код, изменять и распространять на условиях лицензии {license}.',
  'about.author': 'Автор',
  'about.company': 'Компания',
  'about.source': 'Код',
  'about.sourceValue': 'Открытый исходный код',
  'about.viewOnGitHub': 'Открыть на GitHub',
  'about.privacy': 'Конфиденциальность',
  'about.privacyValue': 'Данные не собираются',
  'about.privacyPolicy': 'Политика конфиденциальности',
  'about.responsibility':
    'Создано только для экспериментов и исследований. Вы несёте ответственность за модели, которые запускаете, и за то, что с ними делаете.',
  'about.readDisclaimer': 'Прочитать дисклеймер',
  'about.responsibilityStore':
    'Модели работают на вашем компьютере и могут ошибаться. Вы сами выбираете, какие модели запускать, и несёте ответственность за то, как используете их ответы.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Только для экспериментов и исследований. Вы несёте ответственность за модели, которые запускаете.',
  'disclaimerNote.link': 'Дисклеймер',
  'disclaimerNote.textStore': 'Модели могут ошибаться. Проверяйте всё важное.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Скопировать код',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Этой модели больше нет на месте.',
  'model.issue.missing.hint': 'Она перемещена или удалена либо находится на неподключённом диске.',
  'model.issue.notAFolder.message': 'Это не папка.',
  'model.issue.notAFolder.hint': 'Выберите папку с файлами модели.',
  'model.issue.isAdapter.message': 'В этой папке адаптер, а не модель.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Выберите модель, для которой он создан, а затем добавьте эту папку кнопкой «{button}».',
  'model.issue.noConfig.message': 'В этой папке нет читаемого файла config.json.',
  'model.issue.noConfig.hint': 'В папке модели рядом с файлами весов должен быть config.json.',
  'model.issue.unsupportedArchitecture.message':
    'Установленный движок пока не может запускать архитектуру «{architecture}».',
  'model.issue.unsupportedArchitecture.hint':
    'Возможно, её поддерживает более новый движок. Проверьте наличие обновления в настройках.',
  'model.issue.gguf.message': 'Модели GGUF пока не работают на Mac.',
  'model.issue.gguf.hint':
    'Они работают в MonstarX Studio для Windows. На Mac выберите модель MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Это не модель GGUF.',
  'model.issue.notGguf.hint': '{reason} Выберите файл .gguf.',
  'model.issue.chooseGguf.hint': 'Выберите файл модели .gguf.',
  'model.issue.ggufFolder.message':
    'В этой папке находятся файлы GGUF. Откройте вместо папки один из них.',
  'model.issue.ggufIsAdapter.message': 'Этот файл — адаптер, а не модель.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Выберите модель, для которой он создан, а затем добавьте этот файл кнопкой «{button}».',
  'model.issue.ggufIsProjector.message':
    'Этот файл — часть модели для работы с изображениями, а не сама модель.',
  'model.issue.ggufIsProjector.hint':
    'Выберите основной файл модели .gguf. Приложение найдёт этот файл рядом с ним и будет использовать его для изображений.',
  'model.issue.ggufNotFirstPart.message':
    'Это одна из частей модели, разделённой на несколько файлов.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Выберите первую часть — {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Не хватает одной из частей модели: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Модель разделена на несколько файлов (всего {parts}). Храните их все в одной папке.',
  'model.issue.mlxNeedsMac.message': 'Это модель MLX, а она работает только на Mac.',
  'model.issue.mlxNeedsMac.hint': 'Скачайте версию модели в формате GGUF и выберите её файл .gguf.',
  'model.issue.noWeights.message': 'В этой папке нет весов модели.',
  'model.issue.noWeights.hint': 'Выберите папку, в которой есть файлы .safetensors и config.json.',
  'model.issue.pytorch.message': 'Это модель PyTorch, не преобразованная в формат MLX.',
  'model.issue.pytorch.hint':
    'Преобразуйте её с помощью mlx_lm.convert или скачайте версию модели для MLX.',
  'model.issue.unreadableWeights.message': 'Не удалось прочитать {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Возможно, файл скачан не полностью.',
  'model.issue.memoryTight.message':
    'Модель займёт большую часть памяти графического процессора этого компьютера ({size} из {limit}).',
  'model.issue.memoryTight.hint':
    'Перед загрузкой закройте другие приложения и не задавайте большой контекст.',
  'model.issue.memoryTooLarge.message':
    'Модель не помещается в память графического процессора этого компьютера ({size} из {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Она будет работать очень медленно или не загрузится. Лучше подойдёт квантование с меньшим числом бит.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Модель займёт большую часть памяти этого компьютера ({size} из {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Модель не помещается в память этого компьютера ({size} из {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Модель не помещается в память видеокарты ({size} из {limit}).',
  'model.issue.memoryPartial.hint':
    'Часть модели будет работать на процессоре, а это медленнее. Быстрее будет квантование с меньшим числом бит.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Это адаптер PyTorch (PEFT), а не адаптер MLX.',
  'adapter.issue.pytorch.hint':
    'Моделям MLX нужен адаптер, обученный или преобразованный с помощью mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Эта папка не является адаптером MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'В папке адаптера находятся файлы {weights} и {config}.',
  'adapter.issue.unreadable': 'Не удалось прочитать адаптер.',
  'adapter.issue.wrongModel.message': 'Этот адаптер создан не для {model}, а для другой модели.',
  'adapter.issue.wrongModel.hint':
    'Адаптер изменяет слоёв: {total}. Из них в этой модели отсутствует: {missing}.',
  'adapter.issue.notGgufAdapter.message': 'Этот файл не является адаптером GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Модели GGUF нужен адаптер LoRA, преобразованный в GGUF, например с помощью convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Он создан для архитектуры {adapter}, а у этой модели архитектура {model}.',
  'adapter.issue.wrongSize.message': 'Этот адаптер не подходит к модели {model}.',
  'adapter.issue.wrongSize.hint':
    'Адаптер изменяет слоёв: {total}. Из них в этой модели имеют другой размер: {different}.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Не удалось установить движок.',
  'environment.error.installFailed.hint': 'Проверьте подключение к интернету и повторите попытку.',
  'environment.error.customPython.message':
    'Выбранное окружение Python не может запускать модели MLX.',
  'environment.error.customPython.hint':
    'Установите в него mlx-lm или вернитесь к встроенному движку в настройках.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Движок ещё не установлен.',
  'engine.error.notSetUp.hint': 'Завершите установку движка, затем загрузите модель снова.',
  'engine.error.noFreePort': 'На этом компьютере не найден свободный сетевой порт.',
  'engine.error.portTaken.message':
    'Пока модель загружалась, порт {port} заняло другое приложение.',
  'engine.error.portTaken.hint': 'Загрузите модель снова или выберите другой порт в настройках.',
  'engine.error.unsupportedArchitecture.message':
    'Движок не может запускать архитектуру «{architecture}».',
  'engine.error.unsupportedArchitecture.hint':
    'Возможно, её поддерживает более новый движок. Проверьте наличие обновления в настройках.',
  'engine.error.outOfMemory.message': 'При загрузке модели на этом компьютере закончилась память.',
  'engine.error.outOfMemory.hint':
    'Закройте другие приложения и повторите попытку или выберите модель поменьше.',
  'engine.error.missingFiles.message': 'В папке модели не хватает файлов.',
  'engine.error.missingFiles.hint': 'Убедитесь, что скачивание завершено, и выберите папку снова.',
  'engine.error.unreadableModel.message': 'Движок не смог прочитать эту модель.',
  'engine.error.unreadableModel.hint':
    'Модель преобразована в структуру файлов или для версии движка, которые этот движок не понимает.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Файл для изображений рядом с этой моделью ей не подходит.',
  'engine.error.projector.hint':
    'Замените файл mmproj в папке модели на файл, созданный для этой модели, или удалите его, чтобы загрузить модель без поддержки изображений.',
  'engine.error.adapter.message': 'Адаптер не подходит к этой модели.',
  'engine.error.adapter.hint': 'Выберите адаптер, созданный для этой модели.',
  'engine.error.loadFailed.message': 'Не удалось загрузить модель.',
  'engine.error.loadFailed.hint': 'В подробностях показано, что сообщил движок.',
  'engine.error.notAnswering.message': 'Движок загрузил модель, но не начал отвечать.',
  'engine.error.notAnswering.hint':
    'Загрузите модель снова. Если это повторяется, попробуйте другой порт в настройках.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Движку не хватило памяти, и он остановился.',
  'engine.error.crashedOutOfMemory.hint':
    'Загрузите модель снова с меньшим контекстом или закройте другие приложения.',
  'engine.error.crashed.message': 'Движок неожиданно остановился.',
  'engine.error.crashed.hint': 'Чтобы продолжить, загрузите модель снова.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Модель не загружена.',
  'chat.error.noModel.hint': 'Сначала загрузите модель.',
  'chat.error.overContextLimit':
    'Этому чату нужно токенов: {needed}, а предел контекста — {limit}. Начните новый чат, сократите сообщение или увеличьте предел контекста.',
  'chat.error.noAnswer.message': 'Движок не смог ответить.',
  'chat.error.noAnswer.hint': 'В подробностях показано, что он сообщил.',
  'chat.error.notResponding.message': 'Движок перестал отвечать.',
  'chat.error.notResponding.hint': 'Чтобы продолжить, загрузите модель снова.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Не удалось проверить наличие обновлений.',
  'updates.error.checkFailed.hint': 'Проверьте подключение к интернету и повторите попытку.',
  'updates.error.installFailed.message': 'Не удалось установить обновление.',
  'updates.error.installFailed.hint': 'Вместо этого можно скачать новую версию с GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Скачивание прервалось.',
  'library.error.network.hint':
    'Проверьте подключение к интернету и нажмите «Повторить». Скачивание продолжится с того места, где прервалось.',
  'library.error.damaged.message': 'Один из скачанных файлов повреждён.',
  'library.error.damaged.hint': 'Нажмите «Повторить», чтобы скачать его заново.',
  'library.error.unavailable.message': 'Эта модель больше недоступна на Hugging Face.',
  'library.error.unavailable.hint':
    'Возможно, её перенесли или сделали закрытой. В более новой версии приложения она может снова появиться в списке.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Недостаточно свободного места.',
  'library.error.diskFull.hint':
    'Для скачивания нужно ещё {size}, а свободно {free}. Освободите место или выберите другую папку с моделями, затем нажмите «Повторить».',
  'library.error.diskFullNow.hint':
    'Во время скачивания на диске закончилось место. Освободите место и нажмите «Повторить».',
  'library.error.folder.message': 'Не удаётся записать файлы в папку с моделями.',
  'library.error.folder.hint': 'Выберите другую папку с моделями, затем нажмите «Повторить».',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'В папке с моделями уже есть папка с таким именем.',
  'library.error.exists.hint':
    'Переместите или переименуйте папку {folder}, затем нажмите «Повторить».',
  'library.error.notInFolder': 'Здесь можно удалять только модели из папки с моделями.',
  'library.error.inUse': 'Эта модель загружена. Выгрузите её, прежде чем удалять.',
  'library.error.busy': 'Дождитесь окончания скачиваний, прежде чем менять папку с моделями.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Введите адрес, например 192.168.1.20 или studio.local:8090.',
  'network.error.unreachable':
    'По адресу {address} нет ответа. Проверьте адрес и убедитесь, что другой компьютер работает, подключён к этой сети и на нём включён общий доступ.',
  'network.error.keyNeeded': 'Этому серверу нужен ключ доступа.',
  'network.error.keyRefused': 'Сервер не принял ключ доступа.',
  'network.error.notModelServer': 'По адресу {address} что-то ответило, но это не сервер моделей.',
  'network.error.noModels': 'На этом сервере нет моделей для чата.',
  'network.error.modelGone': 'Эта модель больше недоступна на сервере.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': 'Компьютер {host} перестал отвечать.',
  'network.error.lostHint':
    'Убедитесь, что другой компьютер работает и подключён к этой сети, и повторите попытку.',
  'network.error.shareFailed': 'Не удалось включить общий доступ на порту {port}.',
  'network.error.shareFailedHint':
    'Возможно, этот порт занят другим приложением. Закройте это приложение, затем выключите и снова включите общий доступ.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Эта папка не была выбрана в этом приложении.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Выберите интерпретатор Python',
  'dialog.choosePython.message': 'Выберите файл python из окружения, в котором установлен mlx-lm.',
  'dialog.choosePython.button': 'Использовать этот Python',
  'dialog.chooseModel.title': 'Выберите папку с моделью',
  'dialog.chooseModel.button': 'Выбрать модель',
  'dialog.chooseGguf.title': 'Выберите файл модели GGUF',
  'dialog.chooseAdapter.title': 'Выберите папку с адаптером',
  'dialog.chooseGgufAdapter.title': 'Выберите файл адаптера GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Модели GGUF',
  'dialog.chooseAdapter.button': 'Выбрать адаптер',
  'dialog.chooseModelsFolder.title': 'Выберите, куда сохранять скачанные модели',
  'dialog.chooseModelsFolder.button': 'Использовать эту папку',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'О приложении {app}',
  'menu.app.settings': 'Настройки…',
  'menu.app.services': 'Службы',
  'menu.app.hide': 'Скрыть {app}',
  'menu.app.hideOthers': 'Скрыть остальные',
  'menu.app.showAll': 'Показать все',
  'menu.app.quit': 'Завершить {app}',
  'menu.file.title': 'Файл',
  'menu.file.newChat': 'Новый чат',
  'menu.file.openModel': 'Открыть модель…',
  'menu.file.closeWindow': 'Закрыть окно',
  'menu.edit.title': 'Правка',
  'menu.edit.undo': 'Отменить',
  'menu.edit.redo': 'Повторить',
  'menu.edit.cut': 'Вырезать',
  'menu.edit.copy': 'Скопировать',
  'menu.edit.paste': 'Вставить',
  'menu.edit.selectAll': 'Выбрать все',
  'menu.view.title': 'Вид',
  'menu.view.toggleSidebar': 'Показать/скрыть боковое меню',
  'menu.view.toggleModelPanel': 'Показать/скрыть панель модели',
  'menu.view.actualSize': 'Фактический размер',
  'menu.view.zoomIn': 'Увеличить',
  'menu.view.zoomOut': 'Уменьшить',
  'menu.view.toggleFullScreen': 'Полноэкранный режим',
  'menu.window.title': 'Окно',
  'menu.window.minimize': 'Убрать в Dock',
  'menu.window.zoom': 'Изменить масштаб',
  'menu.window.bringAllToFront': 'Все окна — на передний план',
  'menu.help.title': 'Справка',
  'menu.help.disclaimer': 'Дисклеймер',
  'menu.help.github': '{app} на GitHub',
  'menu.help.reportProblem': 'Сообщить о проблеме',

  'tray.unload': 'Выгрузить модель',
  'tray.stopLoading': 'Остановить загрузку',
  'tray.load': 'Загрузить модель',
  'tray.noModels': 'Моделей пока нет',
  'tray.allModels': 'Все модели…',
  'tray.share': 'Общий доступ в этой сети',
  'tray.open': 'Открыть {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Минимум',
  'reasoning.effort.low': 'Низкий',
  'reasoning.effort.medium': 'Средний',
  'reasoning.effort.high': 'Высокий',
  'reasoning.effort.xhigh': 'Очень высокий',
  'reasoning.effort.max': 'Максимум',

  // Chats in which the model works as an agent.
  'agent.pill': 'Агент',
  'agent.menuTitle': 'Поручите работу модели',
  'agent.menuBody':
    'В выбранной вами папке она читает, пишет и упорядочивает файлы, выполняет команды и использует ваши коннекторы.',
  'agent.chooseFolder': 'Выбрать папку…',
  'agent.newFolder': 'Начать с пустой папки',
  'agent.recentFolders': 'Недавние папки',
  'agent.connectors': 'Коннекторы…',
  'agent.turnOff': 'Выключить',
  'agent.noTools':
    'Модель {model} не умеет пользоваться инструментами, поэтому не может работать как агент. Выберите модель, которая это умеет.',
  'agent.mode.label': 'Когда агент спрашивает разрешение',
  'agent.mode.ask': 'Сначала спрашивать',
  'agent.mode.askHint':
    'Вы видите и разрешаете каждое изменение и каждую команду до их выполнения.',
  'agent.mode.auto': 'Работать самостоятельно',
  'agent.mode.autoHint':
    'Изменяет файлы и выполняет команды в папке, не спрашивая. Спрашивает перед всем, что выходит за её пределы.',
  'agent.mode.autoHintCommands':
    'Изменяет файлы в папке, не спрашивая. Спрашивает перед каждой командой.',
  'agent.empty.title': 'Что нужно сделать?',
  'agent.empty.body':
    'Модель {model} работает в папке «{folder}». Вы видите каждый шаг и можете отменить её изменения.',
  'agent.empty.context':
    'Сейчас контекст этой модели вмещает {count} токенов. С большим контекстом агент работает лучше.',
  'agent.empty.raise': 'Использовать {count}',
  'agent.sentTo':
    'Всё, что она читает в папке, отправляется туда, где работает эта модель: {place}.',
  'agent.placeholder': 'Опишите задачу',
  'agent.contextHint':
    'Использовано токенов: {used} из {limit}. Когда чат перестаёт помещаться в контекст, его ранние части заменяются кратким изложением.',
  'agent.step.read': 'Чтение',
  'agent.step.list': 'Просмотр',
  'agent.step.search': 'Поиск',
  'agent.step.write': 'Запись',
  'agent.step.edit': 'Правка',
  'agent.step.move': 'Перемещение',
  'agent.step.delete': 'Удаление',
  'agent.step.folder': 'Новая папка',
  'agent.step.sum': 'Вычисление',
  'agent.step.command': 'Запуск',
  'agent.status.preparing': 'Пишется',
  'agent.status.asking': 'Ждёт вашего ответа',
  'agent.status.running': 'Выполняется',
  'agent.status.done': 'Готово',
  'agent.status.failed': 'Ошибка',
  'agent.status.refused': 'Не разрешено',
  'agent.status.stopped': 'Остановлено',
  'agent.step.noOutput': 'Нет вывода',
  'agent.step.notShown': 'Содержимое не показано: это не текст или оно слишком большое.',
  'agent.writing': 'Пишется следующий шаг, токенов: {count}',
  'agent.compacted': 'Ранние части этого чата заменены кратким изложением, чтобы освободить место.',
  'agent.ask.change': 'Разрешить это изменение?',
  'agent.ask.command': 'Выполнить эту команду?',
  'agent.ask.connector': 'Использовать {connector}?',
  'agent.ask.reachFolder':
    'Она может изменять файлы только в этой папке и не имеет доступа к интернету.',
  'agent.ask.reachInternet': 'Она использует интернет, а изменять файлы может только в этой папке.',
  'agent.ask.reachAll': 'Ей доступно на этом компьютере всё, что доступно вам.',
  'agent.ask.gitHook':
    'Git сам запускает этот файл, например при коммите. Разрешайте, только если знаете, что он делает.',
  'agent.ask.allow': 'Разрешить',
  'agent.ask.always': 'Всегда в этом чате',
  'agent.ask.alwaysChanges': 'Разрешает любые изменения файлов в этой папке до конца этого чата',
  'agent.ask.alwaysCommands':
    'Разрешает до конца этого чата все команды, у которых доступ не шире, чем у этой',
  'agent.ask.alwaysThis': 'Разрешает только это действие до конца этого чата',
  'agent.ask.alwaysTool':
    'Разрешает этот инструмент до конца этого чата, о чём бы его ни попросили',
  'agent.ask.no': 'Не разрешать',
  'agent.changed': 'Изменено файлов: {count}',
  'agent.undo': 'Отменить изменения',
  'agent.undone': 'Изменения отменены',
  'agent.undoSkipped': 'Оставлены как есть, потому что с тех пор изменились: {files}',
  'agent.replaced.trash': 'То, что было до этого, лежит в Корзине: {name}',
  'agent.replaced.recycleBin': 'То, что было до этого, лежит в Корзине: {name}',
  'agent.replaced.folder': 'То, что было до этого, теперь в папке {name}',
  'agent.undoPartial':
    'Копии некоторых файлов сохранить не удалось, поэтому отменить можно не всё.',
  'agent.undoFirst':
    'Сначала отмените изменения, внесённые этим ответом, или напишите новое сообщение.',
  'agent.notify.asking': 'Агенту нужно ваше разрешение',
  'agent.notify.done': 'Агент закончил работу',
  'agent.error.folderTooWide':
    'Агент не может работать в этой папке: в ней системные файлы, ключи или вообще все ваши данные. Выберите папку, в которой есть только то, что нужно агенту.',
  'agent.error.folderGone': 'Этой папки больше нет: {folder}',
  'agent.error.busy': 'Агент ещё работает в этом чате.',
  'agent.error.nothingToUndo': 'Отменять больше нечего.',
  'agent.undoneFolder': 'Отменённые изменения {time}',
  'agent.error.ended': 'Агент неожиданно остановился. Чтобы продолжить, отправьте сообщение.',
  'dialog.chooseAgentFolder.title': 'Выберите папку, в которой будет работать агент',
  'dialog.startProgram.title': 'Запустить эту программу для агента?',
  'dialog.startProgram.body':
    'Она запускается каждый раз, когда работает агент, и может делать на этом компьютере всё, что можете вы. Продолжайте, только если знаете, что это за программа.',
  'dialog.startProgram.button': 'Запустить',
  'connectors.title': 'Коннекторы',
  'connectors.hint':
    'Сервисы и программы, которые дают агенту больше инструментов, например ваши заметки, календарь или хостинг кода. Подойдёт всё, что поддерживает MCP (Model Context Protocol).',
  'connectors.add': 'Добавить…',
  'connectors.tools': 'Инструментов: {count}',
  'connectors.connecting': 'Подключение…',
  'connectors.needsSignIn': 'Нужно выполнить вход.',
  'connectors.signIn': 'Войти…',
  'connectors.finishInBrowser': 'Завершите вход в браузере.',
  'connectors.check': 'Проверить снова',
  'connectors.edit': 'Изменить {name}',
  'connectors.remove': 'Убрать',
  'connectors.addTitle': 'Добавление коннектора',
  'connectors.editTitle': 'Изменение коннектора',
  'connectors.name': 'Название',
  'connectors.kind': 'Тип',
  'connectors.web': 'Сервис в интернете',
  'connectors.program': 'Программа на этом компьютере',
  'connectors.address': 'Адрес',
  'connectors.command': 'Команда',
  'connectors.commandHint': 'Так, как вы ввели бы её в терминале.',
  'connectors.keys': 'Ключи',
  'connectors.keysHintWeb':
    'Только если их требует сервис: они отправляются как заголовки. Сервис с собственным входом вместо этого откроется в браузере. Ключи хранятся в зашифрованном виде.',
  'connectors.keysHintProgram':
    'Только если их требует программа: они передаются ей как переменные окружения. Ключи хранятся в зашифрованном виде.',
  'connectors.addKey': 'Добавить ключ',
  'connectors.keyName': 'Имя ключа',
  'connectors.keyValue': 'Значение',
  'connectors.keySaved': 'Сохранено',
  'connectors.removeKey': 'Убрать {name}',
  'connectors.trustWeb':
    'Агент может отправлять в этот сервис то, что читает. Добавляйте только сервисы, которым доверяете.',
  'connectors.trustProgram':
    'Программа может делать на этом компьютере всё, что можете вы. Добавляйте только программы, которым доверяете.',
  'connectors.save': 'Сохранить',
  'connectors.error.name': 'Введите название коннектора.',
  'connectors.error.address': 'Введите полный адрес, начиная с https://',
  'connectors.error.program': 'Введите команду, которая запускает программу.',
  'connectors.error.secret':
    '«{name}» нельзя использовать. Проверьте, нет ли в имени и значении пробелов и переносов строк.',
  'connectors.error.timeout': 'Ответ не пришёл вовремя.',
}
