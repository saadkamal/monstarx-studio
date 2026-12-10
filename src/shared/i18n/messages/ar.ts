import type { Messages } from '..'

/** Arabic (Modern Standard). */
export const ar: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'قبل أن تبدأ',
  'welcome.intro':
    'يشغّل MonstarX Studio نماذج الذكاء الاصطناعي على الكمبيوتر الخاص بك. يُرجى قراءة ما يلي أولًا.',
  'welcome.pointResearch': 'هذا التطبيق مخصَّص للتجربة والبحث فقط.',
  'welcome.pointResponsibility':
    'لا يتضمن التطبيق أي نموذج. أنت من يختار ما يُحمَّل، وأنت المسؤول عن النماذج التي تشغّلها وعمّا تفعله بمخرجاتها.',
  'welcome.pointAbliterated':
    'بعض النماذج، التي توصف غالبًا بأنها «منزوعة القيود» (abliterated) أو «غير خاضعة للرقابة» (uncensored)، أُزيلت منها ضوابط الأمان. إذا شغّلت نموذجًا منها، فأنت تفعل ذلك على مسؤوليتك الخاصة بالكامل.',
  'welcome.pointLiability':
    'يُقدَّم البرنامج كما هو، دون أي ضمان. ولا نتحمّل أي مسؤولية عن طريقة استخدامه.',
  'welcome.acceptance': 'بالمتابعة، فإنك تقبل إخلاء المسؤولية الكامل.',
  'welcome.readDisclaimer': 'قراءة إخلاء المسؤولية الكامل',
  'welcome.backToSummary': 'العودة إلى الملخص',
  'welcome.englishOnly': 'إخلاء المسؤولية الكامل مكتوب بالإنجليزية.',
  'welcome.accept': 'أفهم ذلك',
  'welcome.quit': 'إنهاء',

  // The language list.
  'language.label': 'اللغة',
  'language.choose': 'اختر لغة',
  'language.search': 'البحث عن لغة',
  'language.system': 'مثل لغة هذا الجهاز',
  'language.systemDetail': 'حاليًا: {language}',
  'language.noMatch': 'لا توجد لغة تطابق «{query}».',

  // Small controls used everywhere.
  'common.close': 'إغلاق',
  'common.cancel': 'إلغاء',
  'common.copy': 'نسخ',
  'common.copied': 'تم النسخ',
  'common.copyDetails': 'نسخ التفاصيل',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'غير متاح على هذا الكمبيوتر بعد',
  'unsupported.body':
    'يشغّل MonstarX Studio النماذج باستخدام MLX، وهو يتطلب كمبيوتر Mac مزوّدًا بسيليكون Apple. أما دعم Windows عبر llama.cpp فهو قادم.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'المحادثات',
  'sidebar.show': 'إظهار الشريط الجانبي',
  'sidebar.hide': 'إخفاء الشريط الجانبي',
  'sidebar.newChat': 'محادثة جديدة',
  'sidebar.empty': 'ستظهر محادثاتك هنا.',
  'sidebar.groupToday': 'اليوم',
  'sidebar.groupYesterday': 'أمس',
  'sidebar.groupPrevious7Days': 'آخر 7 أيام',
  'sidebar.groupPrevious30Days': 'آخر 30 يومًا',
  'sidebar.groupOlder': 'أقدم',
  'sidebar.untitledChat': 'محادثة جديدة',
  'sidebar.deleteChat': 'حذف المحادثة',
  'sidebar.confirmDelete': 'حذف',
  'sidebar.models': 'النماذج',
  'sidebar.settings': 'الإعدادات',
  'sidebar.updateAvailable': 'يتوفر تحديث',
  'sidebar.updateReady': 'التحديث جاهز',
  'sidebar.updateVersion': 'الإصدار {version}',
  'sidebar.updateDownload': 'تنزيل',
  'sidebar.updateRestart': 'إعادة التشغيل',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'إظهار إعدادات النموذج',
  'topBar.hideModelSettings': 'إخفاء إعدادات النموذج',
  'topBar.modelReady': '{model} · جاهز · {size}',
  'topBar.modelLoading': 'جارٍ تحميل {model}',
  'topBar.modelFailed': 'تعذّر تحميل {model}',
  'topBar.noModel': 'لا يوجد نموذج محمَّل',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'جاهز متى شئت',
  'conversation.emptyBody': 'النموذج {model} محمَّل ويعمل بالكامل على هذا الكمبيوتر.',
  'conversation.emptyBodyWithAdapter':
    'النموذج {model} مع المهايئ {adapter} محمَّل ويعمل بالكامل على هذا الكمبيوتر.',
  'conversation.scrollToLatest': 'الانتقال إلى أحدث رسالة',
  'conversation.loadingModel': 'جارٍ تحميل {model}…',
  'conversation.showLoading': 'إظهار',
  'conversation.noModel': 'حمِّل نموذجًا لمتابعة هذه المحادثة.',
  'conversation.chooseModel': 'اختيار نموذج',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'تعديل وإعادة الإرسال',
  'message.editField': 'تعديل الرسالة',
  'message.sendEdit': 'إرسال',
  'message.retry': 'إعادة المحاولة',
  'message.waiting': 'في انتظار النموذج',
  'message.reading': 'جارٍ قراءة المحادثة، {processed} من أصل {total} من الرموز',
  'message.thinking': 'جارٍ التفكير',
  'message.thinkingFor': 'جارٍ التفكير منذ {duration}',
  'message.thoughts': 'الأفكار',
  'message.thoughtFor': 'فكّر لمدة {duration}',
  'message.stopped': 'تم الإيقاف',
  'message.lengthLimit': 'تم بلوغ حد طول الرد',
  'message.continue': 'متابعة',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'للحصول على ردود أطول، ارفع قيمة «{setting}» في لوحة النموذج.',
  'message.speed': '{rate} رمز/ث',
  'message.timeToFirstToken': '{duration} حتى أول رمز',
  'message.replyTokens': 'الرموز: {count}',
  'message.promptTokens': 'الموجّه: {prompt} من الرموز، أُعيد استخدام {cached} منها من الدور السابق',

  // The composer: where messages are written.
  'composer.label': 'الرسالة',
  'composer.placeholder': 'اسأل عن أي شيء',
  'composer.send': 'إرسال',
  'composer.stop': 'إيقاف (Esc)',
  'composer.busyElsewhere': 'ما زالت محادثة أخرى تتلقى ردّها',
  'composer.modelHint': '{model}. انقر لفتح إعدادات النموذج.',
  'composer.modelHintWithAdapter': '{model} مع المهايئ {adapter}. انقر لفتح إعدادات النموذج.',
  'composer.thinking': 'التفكير',
  'composer.thinkingOff': 'التفكير متوقف',
  'composer.thinkingEffort': 'التفكير · {effort}',
  'composer.thinkingHint': 'دع النموذج يفكّر قبل أن يجيب',
  'composer.thinkingChoiceOff': 'إيقاف',
  'composer.contextHint':
    'يُستخدم {used} من أصل {limit} من الرموز. عندما تتجاوز المحادثة السياق، تُستبعد أقدم رسائلها.',

  // Choosing a model: picking a folder.
  'chooser.title': 'اختيار نموذج',
  'chooser.intro': 'اختر مجلد نموذج MLX على هذا الكمبيوتر. يمكنك إضافة مهايئ قبل تحميله.',
  'chooser.chooseFolder': 'اختيار مجلد النموذج',
  'chooser.loadedNow': 'المحمَّل الآن',
  'chooser.inMemory': '{size} في الذاكرة',
  'chooser.unload': 'إلغاء التحميل',
  'chooser.recent': 'الحديثة',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'كل النماذج',
  'modelReview.showInFolder': 'إظهار في المجلد',
  'modelReview.format': 'التنسيق',
  'modelReview.architecture': 'البنية',
  'modelReview.size': 'الحجم',
  'modelReview.fits': 'تتسع له الذاكرة',
  'modelReview.tightFit': 'بالكاد تتسع له الذاكرة',
  'modelReview.tooLarge': 'أكبر من الذاكرة',
  'modelReview.context': 'السياق',
  'modelReview.contextValue': 'حتى {count} رمز',
  'modelReview.supports': 'يدعم',
  'modelReview.supportsThinking': 'التفكير',
  'modelReview.supportsImages': 'الصور',
  'modelReview.supportsTools': 'الأدوات',
  'modelReview.adapter': 'المهايئ',
  'modelReview.noAdapter': 'لا يوجد',
  'modelReview.addAdapter': 'إضافة مهايئ',
  'modelReview.removeAdapter': 'إزالة',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind}، الرتبة {rank}',
  'modelReview.adapterRank': 'مهايئ، الرتبة {rank}',
  'modelReview.adapterLayers': 'الطبقات: {count}',
  'modelReview.load': 'تحميل النموذج',
  'modelReview.tryAgain': 'إعادة المحاولة',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'جارٍ تحميل {size} إلى الذاكرة',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'غير معروف',
  'modelFormat.fullPrecision': 'دقة كاملة',
  'modelFormat.bits': '{bits} بت',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} بت، وبعض الطبقات {others}',

  // The panel beside the chat.
  'modelPanel.label': 'إعدادات النموذج',
  'modelPanel.empty': 'تظهر الإعدادات هنا بعد تحميل نموذج.',
  'modelPanel.chooseModel': 'اختيار نموذج',
  'modelPanel.adapterOn': 'المهايئ مفعَّل',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'تم التحميل في {time}',
  'modelPanel.changeModel': 'تغيير النموذج',
  'modelPanel.unload': 'إلغاء التحميل',
  'modelPanel.thinking': 'التفكير',
  'modelPanel.thinkingHint': 'يتيح للنموذج أن يفكّر قبل أن يجيب. أبطأ، لكنه أفضل في الغالب.',
  'modelPanel.thinkingOn': 'تشغيل',
  'modelPanel.thinkingOff': 'إيقاف',
  'modelPanel.context': 'السياق',
  'modelPanel.contextHint':
    'مقدار ما يراه النموذج من المحادثة في آنٍ واحد. كلما زاد، زاد استخدام الذاكرة.',
  'modelPanel.contextHintMemory':
    'مقدار ما يراه النموذج من المحادثة في آنٍ واحد. يعرض كل حجم مقدار الذاكرة التي تستخدمها محادثة بهذا الطول.',
  'modelPanel.contextHintOver':
    'محادثة بهذا الطول تحتاج إلى نحو {needed}، ويتبقى في هذا الكمبيوتر نحو {spare} بعد تحميل النموذج. ستتباطأ المحادثات الطويلة أو تتوقف.',
  'modelPanel.tokens': '{count} رمز',
  'modelPanel.overMemory': '{size} (يتجاوز الذاكرة)',
  'modelPanel.replyLength': 'طول الرد',
  'modelPanel.replyLengthHint': 'أقصى طول للرد الواحد، بما في ذلك التفكير.',
  'modelPanel.thinkingLimit': 'حد التفكير',
  'modelPanel.thinkingLimitNone': 'بلا حد',
  'modelPanel.thinkingLimitHint':
    'يتوقف التفكير بعد {limit} من الرموز، فيبقى من الرد للإجابة ما لا يقل عن {answer} من الرموز.',
  'modelPanel.thinkingLimitHintNone':
    'يمكن أن يستهلك التفكير الرد بأكمله. اضبط حدًا ليبقى متسع للإجابة.',
  'modelPanel.systemPrompt': 'موجّه النظام',
  'modelPanel.systemPromptHint': 'تعليمات يتبعها النموذج في كل محادثة.',
  'modelPanel.systemPromptPlaceholder': 'لا يوجد',
  'modelPanel.more': 'المزيد',
  'modelPanel.temperature': 'درجة الحرارة',
  'modelPanel.temperatureHint': 'القيمة الأعلى أكثر تنوعًا. القيمة الأدنى أكثر قابلية للتوقع.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'يحصر اختيار الكلمات في الأكثر احتمالًا. القيمة 1 توقفه.',
  'modelPanel.reset': 'استعادة القيم الافتراضية للنموذج',
  'modelPanel.localApi': 'واجهة API المحلية',
  'modelPanel.localApiIntro':
    'يمكن للتطبيقات التي تتعامل مع واجهة OpenAI API استخدام هذا النموذج ما دام محمَّلًا.',
  'modelPanel.apiAddress': 'العنوان',
  'modelPanel.copyApiAddress': 'نسخ العنوان',
  'modelPanel.apiModel': 'النموذج',
  'modelPanel.copyApiModel': 'نسخ النموذج',
  'modelPanel.fallbackPort':
    'كان المنفذ {preferred} مستخدَمًا، لذا يعمل النموذج على المنفذ {port} هذه المرة.',
  'modelPanel.engineLog': 'سجل المحرك',
  'modelPanel.engineLogLoading': 'جارٍ التحميل…',
  'modelPanel.engineLogEmpty': 'لا شيء بعد.',
  'modelPanel.engineLogRefresh': 'تحديث',
  'modelPanel.engineLogCopy': 'نسخ السجل',

  // Installing the engine that runs models.
  'engineSetup.title': 'إعداد المحرك',
  'engineSetup.intro':
    'يشغّل MonstarX Studio النماذج باستخدام MLX. ينزّل الإعداد Python والمحرك إلى مجلد التطبيق نفسه. ولا يتغيّر أي شيء آخر على هذا الكمبيوتر.',
  'engineSetup.start': 'إعداد المحرك',
  'engineSetup.tryAgain': 'إعادة المحاولة',
  'engineSetup.useOwnPython': 'استخدام بيئة Python الخاصة بي',
  'engineSetup.installingTitle': 'جارٍ إعداد المحرك',
  'engineSetup.installingIntro': 'يستغرق هذا بضع دقائق ويحدث مرة واحدة فقط.',
  'engineSetup.stepTools': 'تنزيل المثبِّت',
  'engineSetup.stepPython': 'تثبيت Python',
  'engineSetup.stepEngine': 'تثبيت محرك MLX',
  'engineSetup.stepVerify': 'التحقق من أنه يعمل',

  // Settings.
  'settings.title': 'الإعدادات',
  'settings.appearance': 'المظهر',
  'settings.themeSystem': 'النظام',
  'settings.themeLight': 'فاتح',
  'settings.themeDark': 'داكن',
  'settings.apiPort': 'منفذ واجهة API المحلية',
  'settings.apiPortHint':
    'تصل التطبيقات الأخرى إلى النموذج المحمَّل على {url}. يسري التغيير عند تحميل نموذج في المرة القادمة.',
  'settings.engine': 'المحرك',
  'settings.engineManaged': 'مثبَّت ويديره التطبيق.',
  'settings.engineCustom': 'بيئتك: {path}',
  'settings.engineInstalling': 'جارٍ التثبيت…',
  'settings.engineMissing': 'غير مثبَّت بعد.',
  'settings.engineSetUp': 'إعداد المحرك',
  'settings.engineReinstall': 'إعادة التثبيت',
  'settings.engineUseBuiltIn': 'استخدام المحرك المضمَّن',
  'settings.engineUseOwnPython': 'استخدام Python الخاص بي',
  'settings.engineChooseAnotherPython': 'اختيار Python آخر',
  'settings.updates': 'التحديثات',
  'settings.updatesDisabled': 'متوقفة ما دام التطبيق يعمل من الكود المصدري.',
  'settings.updatesLatest': 'لديك أحدث إصدار.',
  'settings.updatesNotChecked': 'لم يتم التحقق بعد.',
  'settings.updatesChecking': 'جارٍ التحقق…',
  'settings.updatesAvailable': 'الإصدار {version} متاح للتنزيل.',
  'settings.updatesDownloading': 'جارٍ تنزيل الإصدار {version}، {percent}%',
  'settings.updatesReady': 'الإصدار {version} جاهز. سيُثبَّت عند إعادة تشغيل التطبيق.',
  'settings.updatesCheckNow': 'التحقق الآن',
  'settings.updatesDownload': 'تنزيل',
  'settings.updatesRestart': 'إعادة التشغيل للتحديث',
  'settings.updatesTryAgain': 'إعادة المحاولة',
  'settings.updatesDownloadFromGitHub': 'التنزيل من GitHub',
  'settings.autoUpdate': 'التحقق من التحديثات تلقائيًا',
  'settings.autoUpdateHint': 'يبحث في GitHub عن إصدار جديد عند بدء التطبيق وكل بضع ساعات.',
  'settings.about': 'حول',
  'settings.aboutHint': 'الإصدار {version}. مجاني ومفتوح المصدر.',
  'settings.aboutOpen': 'حول التطبيق وإخلاء المسؤولية',

  // About the app and its makers.
  'about.title': 'حول MonstarX Studio',
  'about.pages': 'الصفحة',
  'about.pageAbout': 'حول',
  'about.pageDisclaimer': 'إخلاء المسؤولية',
  'about.version': 'الإصدار {version}',
  'about.summary':
    'شغِّل نموذجًا محليًا من مجلد على الكمبيوتر، مع مهايئ اختياري، من خلال نافذة محادثة بسيطة وواجهة API محلية.',
  'about.openSource':
    'MonstarX Studio مشروع مفتوح المصدر. يمكن لأي شخص استخدامه وقراءة الكود الخاص به وتعديله ومشاركته بموجب ترخيص {license}.',
  'about.author': 'المؤلف',
  'about.company': 'الشركة',
  'about.source': 'المصدر',
  'about.sourceValue': 'مفتوح المصدر',
  'about.viewOnGitHub': 'عرض على GitHub',
  'about.responsibility':
    'مخصَّص للتجربة والبحث فقط. أنت المسؤول عن النماذج التي تشغّلها وعمّا تفعله بها.',
  'about.readDisclaimer': 'قراءة إخلاء المسؤولية',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'للتجربة والبحث فقط. أنت المسؤول عن النماذج التي تشغّلها.',
  'disclaimerNote.link': 'إخلاء المسؤولية',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'نسخ الكود',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'هذا ليس مجلدًا.',
  'model.issue.notAFolder.hint': 'اختر المجلد الذي يحتوي على ملفات النموذج.',
  'model.issue.isAdapter.message': 'هذا المجلد مهايئ وليس نموذجًا.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint': 'اختر النموذج الذي أُعدّ له، ثم أضف هذا المجلد باستخدام «{button}».',
  'model.issue.noConfig.message': 'لا يحتوي هذا المجلد على ملف config.json قابل للقراءة.',
  'model.issue.noConfig.hint': 'يحتاج مجلد النموذج إلى ملف config.json بجانب ملفات الأوزان.',
  'model.issue.unsupportedArchitecture.message':
    'لا يستطيع المحرك المثبَّت تشغيل البنية "{architecture}" حتى الآن.',
  'model.issue.unsupportedArchitecture.hint':
    'قد يدعمها محرك أحدث. تحقق من وجود تحديث في الإعدادات.',
  'model.issue.gguf.message': 'نماذج GGUF غير مدعومة بعد.',
  'model.issue.gguf.hint': 'من المخطط دعم GGUF عبر llama.cpp. اختر نموذج MLX في الوقت الحالي.',
  'model.issue.noWeights.message': 'لا يحتوي هذا المجلد على أوزان نموذج.',
  'model.issue.noWeights.hint': 'اختر مجلدًا يحتوي على ملفات بامتداد safetensors وملف config.json.',
  'model.issue.pytorch.message': 'هذا نموذج PyTorch، وليس نسخة محوَّلة إلى MLX.',
  'model.issue.pytorch.hint': 'حوِّله باستخدام mlx_lm.convert، أو نزِّل نسخة MLX من النموذج.',
  'model.issue.unreadableWeights.message': 'تعذّرت قراءة {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} ربما لم يكتمل التنزيل.',
  'model.issue.memoryTight.message':
    'يحتاج هذا النموذج إلى معظم ذاكرة معالج الرسومات في هذا الكمبيوتر ({size} من {limit}).',
  'model.issue.memoryTight.hint': 'أغلق التطبيقات الأخرى قبل تحميله، واجعل السياق قصيرًا.',
  'model.issue.memoryTooLarge.message':
    'هذا النموذج أكبر من ذاكرة معالج الرسومات في هذا الكمبيوتر ({size} من {limit}).',
  'model.issue.memoryTooLarge.hint':
    'سيعمل ببطء شديد أو سيتعذّر تحميله. تكميم أصغر سيعمل بشكل أفضل.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'هذا مهايئ PyTorch (PEFT)، وليس مهايئ MLX.',
  'adapter.issue.pytorch.hint': 'تحتاج نماذج MLX إلى مهايئ مدرَّب أو محوَّل باستخدام mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'هذا المجلد ليس مهايئ MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'يحتوي مجلد المهايئ على {weights} و{config}.',
  'adapter.issue.unreadable': 'تعذّرت قراءة المهايئ.',
  'adapter.issue.wrongModel.message': 'أُعدّ هذا المهايئ لنموذج آخر غير {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} من أصل {total} من الطبقات التي يغيّرها غير موجودة في هذا النموذج.',
  'adapter.issue.wrongSize.message': 'هذا المهايئ لا يلائم {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} من أصل {total} من الطبقات التي يغيّرها لها حجم مختلف في هذا النموذج.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'تعذّر تثبيت المحرك.',
  'environment.error.installFailed.hint': 'تحقق من اتصالك بالإنترنت، ثم حاول مرة أخرى.',
  'environment.error.customPython.message': 'بيئة Python التي اخترتها لا تستطيع تشغيل نماذج MLX.',
  'environment.error.customPython.hint': 'ثبّت mlx-lm فيها، أو عُد إلى المحرك المضمَّن من الإعدادات.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'لم يتم إعداد المحرك بعد.',
  'engine.error.notSetUp.hint': 'أكمل إعداد المحرك، ثم حمِّل النموذج مرة أخرى.',
  'engine.error.noFreePort': 'لم يُعثر على منفذ شبكة متاح على هذا الكمبيوتر.',
  'engine.error.portTaken.message': 'بدأ تطبيق آخر باستخدام المنفذ {port} أثناء تحميل النموذج.',
  'engine.error.portTaken.hint': 'حمِّل النموذج مرة أخرى، أو اختر منفذًا آخر في الإعدادات.',
  'engine.error.unsupportedArchitecture.message': 'لا يستطيع المحرك تشغيل البنية "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'قد يدعمها محرك أحدث. تحقق من وجود تحديث في الإعدادات.',
  'engine.error.outOfMemory.message': 'نفدت ذاكرة هذا الكمبيوتر أثناء تحميل النموذج.',
  'engine.error.outOfMemory.hint': 'أغلق التطبيقات الأخرى وحاول مرة أخرى، أو استخدم نموذجًا أصغر.',
  'engine.error.missingFiles.message': 'مجلد النموذج تنقصه ملفات.',
  'engine.error.missingFiles.hint': 'تأكد من اكتمال التنزيل، ثم اختر المجلد مرة أخرى.',
  'engine.error.unreadableModel.message': 'تعذّر على المحرك قراءة هذا النموذج.',
  'engine.error.unreadableModel.hint':
    'تم تحويله بتخطيط ملفات أو لإصدار من المحرك لا يفهمه هذا المحرك.',
  'engine.error.loadFailed.message': 'تعذّر تحميل النموذج.',
  'engine.error.loadFailed.hint': 'تعرض التفاصيل ما أبلغ به المحرك.',
  'engine.error.notAnswering.message': 'حمَّل المحرك النموذج لكنه لم يبدأ بالإجابة.',
  'engine.error.notAnswering.hint':
    'حمِّل النموذج مرة أخرى. إذا تكرر ذلك، جرّب منفذًا آخر في الإعدادات.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'نفدت ذاكرة المحرك فتوقف.',
  'engine.error.crashedOutOfMemory.hint':
    'حمِّل النموذج مرة أخرى بسياق أقصر، أو أغلق التطبيقات الأخرى.',
  'engine.error.crashed.message': 'توقف المحرك بشكل غير متوقع.',
  'engine.error.crashed.hint': 'حمِّل النموذج مرة أخرى للمتابعة.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'لا يوجد نموذج محمَّل.',
  'chat.error.noModel.hint': 'حمِّل نموذجًا أولًا.',
  'chat.error.overContextLimit':
    'تحتاج هذه المحادثة إلى {needed} من الرموز، لكن حد السياق هو {limit}. ابدأ محادثة جديدة، أو اختصر الرسالة، أو ارفع حد السياق.',
  'chat.error.noAnswer.message': 'تعذّر على المحرك الإجابة.',
  'chat.error.noAnswer.hint': 'تعرض التفاصيل ما أبلغ به.',
  'chat.error.notResponding.message': 'توقف المحرك عن الاستجابة.',
  'chat.error.notResponding.hint': 'حمِّل النموذج مرة أخرى للمتابعة.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'تعذّر التحقق من وجود تحديثات.',
  'updates.error.checkFailed.hint': 'تحقق من اتصالك بالإنترنت وحاول مرة أخرى.',
  'updates.error.installFailed.message': 'تعذّر تثبيت التحديث.',
  'updates.error.installFailed.hint': 'يمكنك تنزيل الإصدار الجديد من GitHub بدلًا من ذلك.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'لم يتم اختيار ذلك المجلد في هذا التطبيق.',

  // The system file dialogs.
  'dialog.choosePython.title': 'اختيار مفسِّر Python',
  'dialog.choosePython.message': 'اختر ملف python من بيئة مثبَّت فيها mlx-lm.',
  'dialog.choosePython.button': 'استخدام Python هذا',
  'dialog.chooseModel.title': 'اختيار مجلد نموذج',
  'dialog.chooseModel.button': 'اختيار النموذج',
  'dialog.chooseAdapter.title': 'اختيار مجلد مهايئ',
  'dialog.chooseAdapter.button': 'اختيار المهايئ',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'حول {app}',
  'menu.app.settings': 'الإعدادات…',
  'menu.app.services': 'الخدمات',
  'menu.app.hide': 'إخفاء {app}',
  'menu.app.hideOthers': 'إخفاء الآخرين',
  'menu.app.showAll': 'إظهار الكل',
  'menu.app.quit': 'إنهاء {app}',
  'menu.file.title': 'ملف',
  'menu.file.newChat': 'محادثة جديدة',
  'menu.file.openModel': 'فتح نموذج…',
  'menu.file.closeWindow': 'إغلاق النافذة',
  'menu.edit.title': 'تحرير',
  'menu.edit.undo': 'تراجع',
  'menu.edit.redo': 'إعادة',
  'menu.edit.cut': 'قص',
  'menu.edit.copy': 'نسخ',
  'menu.edit.paste': 'لصق',
  'menu.edit.selectAll': 'تحديد الكل',
  'menu.view.title': 'عرض',
  'menu.view.toggleSidebar': 'إظهار/إخفاء الشريط الجانبي',
  'menu.view.toggleModelPanel': 'إظهار/إخفاء لوحة النموذج',
  'menu.view.actualSize': 'الحجم الفعلي',
  'menu.view.zoomIn': 'تكبير',
  'menu.view.zoomOut': 'تصغير',
  'menu.view.toggleFullScreen': 'ملء الشاشة',
  'menu.window.title': 'نافذة',
  'menu.window.minimize': 'تصغير',
  'menu.window.zoom': 'تكبير/تصغير',
  'menu.window.bringAllToFront': 'إحضار الكل للأمام',
  'menu.help.title': 'مساعدة',
  'menu.help.disclaimer': 'إخلاء المسؤولية',
  'menu.help.github': '{app} على GitHub',
  'menu.help.reportProblem': 'الإبلاغ عن مشكلة',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'الأدنى',
  'reasoning.effort.low': 'منخفض',
  'reasoning.effort.medium': 'متوسط',
  'reasoning.effort.high': 'مرتفع',
  'reasoning.effort.xhigh': 'مرتفع جدًا',
  'reasoning.effort.max': 'الأقصى',
}
