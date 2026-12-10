import type { Messages } from '..'

/** Russian. */
export const ru: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Этот компьютер пока не поддерживается',
  'unsupported.body':
    'MonstarX Studio запускает модели с помощью MLX, а для этого нужен Mac с чипом Apple. Поддержка Windows через llama.cpp уже на подходе.',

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
  'topBar.modelLoading': 'Загружается {model}',
  'topBar.modelFailed': 'Не удалось загрузить {model}',
  'topBar.noModel': 'Модель не загружена',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Можно начинать',
  'conversation.emptyBody': 'Модель {model} загружена и работает полностью на этом компьютере.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Выбор модели',
  'chooser.intro':
    'Укажите папку с моделью MLX на этом компьютере. Перед загрузкой можно добавить адаптер.',
  'chooser.chooseFolder': 'Выбрать папку с моделью',
  'chooser.loadedNow': 'Сейчас загружена',
  'chooser.inMemory': '{size} в памяти',
  'chooser.unload': 'Выгрузить',
  'chooser.recent': 'Недавние',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Все модели',
  'modelReview.showInFolder': 'Показать в папке',
  'modelReview.format': 'Формат',
  'modelReview.architecture': 'Архитектура',
  'modelReview.size': 'Размер',
  'modelReview.fits': 'Помещается в память',
  'modelReview.tightFit': 'Едва помещается в память',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Загрузка {size} в память',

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
  'modelPanel.thinking': 'Размышление',
  'modelPanel.thinkingHint': 'Модель размышляет перед ответом. Медленнее, но часто лучше.',
  'modelPanel.thinkingOn': 'Вкл.',
  'modelPanel.thinkingOff': 'Выкл.',
  'modelPanel.context': 'Контекст',
  'modelPanel.contextHint':
    'Какую часть чата модель видит за один раз. Чем больше контекст, тем больше нужно памяти.',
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
  'engineSetup.stepTools': 'Скачивание установщика',
  'engineSetup.stepPython': 'Установка Python',
  'engineSetup.stepEngine': 'Установка движка MLX',
  'engineSetup.stepVerify': 'Проверка работы',

  // Settings.
  'settings.title': 'Настройки',
  'settings.appearance': 'Оформление',
  'settings.themeSystem': 'Авто',
  'settings.themeLight': 'Светлое',
  'settings.themeDark': 'Тёмное',
  'settings.apiPort': 'Порт локального API',
  'settings.apiPortHint':
    'Другие приложения обращаются к загруженной модели по адресу {url}. Изменение вступит в силу при следующей загрузке модели.',
  'settings.engine': 'Движок',
  'settings.engineManaged': 'Установлен и обслуживается приложением.',
  'settings.engineCustom': 'Ваше окружение: {path}',
  'settings.engineInstalling': 'Установка…',
  'settings.engineMissing': 'Ещё не установлен.',
  'settings.engineSetUp': 'Установить движок',
  'settings.engineReinstall': 'Переустановить',
  'settings.engineUseBuiltIn': 'Вернуть встроенный движок',
  'settings.engineUseOwnPython': 'Использовать свой Python',
  'settings.engineChooseAnotherPython': 'Выбрать другой Python',
  'settings.updates': 'Обновления',
  'settings.updatesDisabled': 'Отключены, пока приложение запущено из исходного кода.',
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
  'about.responsibility':
    'Создано только для экспериментов и исследований. Вы несёте ответственность за модели, которые запускаете, и за то, что с ними делаете.',
  'about.readDisclaimer': 'Прочитать дисклеймер',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Только для экспериментов и исследований. Вы несёте ответственность за модели, которые запускаете.',
  'disclaimerNote.link': 'Дисклеймер',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Скопировать код',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'Модели GGUF пока не поддерживаются.',
  'model.issue.gguf.hint':
    'Поддержка GGUF через llama.cpp запланирована. Пока выберите модель MLX.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Эта папка не была выбрана в этом приложении.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Выберите интерпретатор Python',
  'dialog.choosePython.message': 'Выберите файл python из окружения, в котором установлен mlx-lm.',
  'dialog.choosePython.button': 'Использовать этот Python',
  'dialog.chooseModel.title': 'Выберите папку с моделью',
  'dialog.chooseModel.button': 'Выбрать модель',
  'dialog.chooseAdapter.title': 'Выберите папку с адаптером',
  'dialog.chooseAdapter.button': 'Выбрать адаптер',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Минимум',
  'reasoning.effort.low': 'Низкий',
  'reasoning.effort.medium': 'Средний',
  'reasoning.effort.high': 'Высокий',
  'reasoning.effort.xhigh': 'Очень высокий',
  'reasoning.effort.max': 'Максимум',
}
