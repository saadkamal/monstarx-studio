import type { Messages } from '..'

/** Arabic (Modern Standard). */
export const ar: Messages = {
  'router.review': 'مراجعة بالنموذج الآخر',
  'router.reviewPrompt': 'راجع هذه الإجابة وحدد أي أخطاء واقترح تحسينات.',
  'router.needKey': 'اربط مفتاح API الخاص بك في OpenRouter',
  'router.getKey': 'احصل على مفتاح API',
  'router.notice':
    'تُرسل رسائلك ومرفقاتك إلى OpenRouter وإلى مزوّد النموذج. تُطبّق أسعار OpenRouter الخاصة بك.',
  'router.search': 'ابحث باسم النموذج أو المزوّد',
  'router.free': 'مجاني',
  'router.noMatches': 'لا توجد نماذج تطابق هذه المرشحات.',
  'router.compare': 'قارن بنموذج محلي',
  'router.chooseLocal': 'حمّل نموذجًا محليًا للمقارنة.',
  'router.loadLocal': 'حمّل {model} لاستئناف المقارنة.',
  'router.pairedHint':
    'يجيب النموذجان عن كل رسالة. وعند المتابعة يرى كل نموذج إجاباته السابقة فقط.',
  'router.follow': 'تابع بهذا النموذج',
  'router.context': '{count} رمز سياق',
  'router.rates': '{input} للإدخال · {output} للإخراج لكل مليون رمز',
  'router.catalogError': 'تعذّر على OpenRouter عرض نماذجك.',
  'router.keyStorage': 'التخزين الآمن للمفاتيح غير متاح على هذا الكمبيوتر.',
  'router.unavailable': 'لم يعد هذا النموذج متاحًا لهذا المفتاح.',
  'router.interrupted': 'أوقف المزوّد الرد قبل اكتماله.',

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
  'welcomeStore.title': 'مرحبًا بك في MonstarX Studio',
  'welcomeStore.intro': 'نماذج ذكاء اصطناعي قوية، تعمل مباشرةً على الكمبيوتر الخاص بك.',
  'welcomeStore.pointOffline':
    'يعمل دون اتصال. في الطائرة أو القطار أو في أي مكان: بمجرد أن يكون النموذج على الكمبيوتر الخاص بك، لن تحتاج إلى اتصال بالإنترنت.',
  'welcomeStore.pointFree': 'الدردشة المحلية مجانية ولا تتطلب حسابًا أو رسومًا لكل رمز.',
  'welcomeStore.pointPrivate': 'تبقى رسائلك وملفاتك على هذا الكمبيوتر في الدردشة المحلية.',
  'welcomeStore.pointCareful':
    'كأي ذكاء اصطناعي، قد تخطئ النماذج، لذا تحقق من المعلومات المهمة. ويمكنك الإبلاغ عن أي رد من داخل التطبيق.',
  'welcomeStore.start': 'البدء',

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
  'common.memoryInUse': 'يستخدم {size} من الذاكرة',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'غير متاح على هذا الكمبيوتر بعد',
  'unsupported.body':
    'يشغّل MonstarX Studio النماذج باستخدام MLX على كمبيوتر Mac مزوّد بسيليكون Apple، وباستخدام llama.cpp على Windows. ولا يمكنه تشغيلها على هذا الكمبيوتر.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · جاهز · على {host}',
  'topBar.modelLoading': 'جارٍ تحميل {model}',
  'topBar.modelFailed': 'تعذّر تحميل {model}',
  'topBar.noModel': 'لا يوجد نموذج محمَّل',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'جاهز متى شئت',
  'conversation.emptyBody': 'النموذج {model} محمَّل ويعمل بالكامل على هذا الكمبيوتر.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote': 'النموذج {model} يعمل على {host}. تُرسل رسائلك إليه عبر الشبكة.',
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
  'report.open': 'الإبلاغ عن هذا الرد',
  'report.title': 'الإبلاغ عن هذا الرد',
  'report.intro':
    'إذا كان أحد الردود ضارًا أو مسيئًا، فيُرجى إبلاغنا. سيُفتح تطبيق البريد الإلكتروني لديك وفيه بلاغ موجَّه إلى {email}، ولن يُرسَل أي شيء حتى ترسله بنفسك.',
  'report.contents':
    'يتضمن البلاغ الرد واسم النموذج وإصدار التطبيق. أما رسالتك فلا تُضمَّن فيه، ويمكنك إضافتها إن كان ذلك مفيدًا.',
  'report.prompt': 'ما المشكلة في هذا الرد؟',
  'report.send': 'فتح البريد الإلكتروني',
  'report.copy': 'نسخ البلاغ',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'تستهلك الملفات المرفقة نحو {count} من الرموز.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'إرفاق ملفات',
  'composer.dropFiles': 'أفلِت الملفات لإرفاقها',
  'composer.removeFile': 'إزالة {name}',
  'composer.readingFile': 'جارٍ القراءة…',
  'composer.dismissProblems': 'إغلاق',
  'composer.imagesNotRead': 'لا يستطيع هذا النموذج قراءة الصور. أزِلها لإرسال الرسالة.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'نحو {count} من الرموز',
  'attachment.viewImage': 'عرض {name}',
  'attachment.viewText': 'إظهار النص المقروء من {name}',
  'attachment.textNote': 'هذا هو النص الذي يقرؤه النموذج من الملف.',
  'attachment.problem.unsupported':
    'لا يمكن إرفاق {name}. يمكنك إرفاق الملفات النصية وملفات الكود، وملفات PDF، وملفات Word وExcel وPowerPoint وOpenDocument، والصور.',
  'attachment.problem.convertFirst':
    '{name} محفوظ بتنسيق قديم أو بتنسيق Apple. لإرفاقه، احفظه بتنسيق PDF أو كملف Word أو Excel أو PowerPoint بتنسيق أحدث.',
  'attachment.problem.imageFormat':
    '{name} بتنسيق صور لا يمكن قراءته هنا. أرفق صورة PNG أو JPEG أو WebP أو GIF بدلًا من ذلك.',
  'attachment.problem.imagesUnsupported': '{name} صورة، ولا يستطيع هذا النموذج قراءة الصور.',
  'attachment.problem.tooLarge': 'حجم {name} كبير جدًا للإرفاق.',
  'attachment.problem.tooLong': 'يحتوي {name} على نص أطول من أن يقرأه نموذج في آنٍ واحد.',
  'attachment.problem.noText':
    'لا يحتوي {name} على نص يمكن قراءته. المستند الممسوح ضوئيًا لا يضم سوى صور صفحاته.',
  'attachment.problem.locked': '{name} محمي بكلمة مرور. احفظ نسخة منه دون كلمة المرور لإرفاقها.',
  'attachment.problem.unreadable': 'تعذّرت قراءة {name}. ربما يكون الملف تالفًا.',
  'attachment.problem.tooMany': 'يمكن إرفاق ما يصل إلى {count} من الملفات برسالة واحدة.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'قل مرحبًا وعرِّف بنفسك في جملة واحدة قصيرة.',

  // Choosing a model: picking a folder.
  'chooser.title': 'اختيار نموذج',
  'chooser.intro':
    'نزِّل نموذجًا من القائمة أدناه، أو افتح مجلد نموذج MLX على هذا الكمبيوتر. يمكنك إضافة مهايئ قبل تحميله.',
  'chooser.chooseFolder': 'اختيار مجلد النموذج',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'نزِّل نموذجًا من القائمة أدناه، أو افتح ملف نموذج GGUF على هذا الكمبيوتر. يمكنك إضافة مهايئ قبل تحميله.',
  'chooser.chooseFile': 'اختيار ملف GGUF',
  'chooser.loadedNow': 'المحمَّل الآن',
  'chooser.inMemory': '{size} في الذاكرة',
  'chooser.unload': 'إلغاء التحميل',
  'chooser.connect': 'الاتصال بخادم',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'على {host}',
  'chooser.disconnect': 'قطع الاتصال',

  // Connecting to a model on another computer.
  'connect.title': 'الاتصال بخادم',
  'connect.intro':
    'تحدّث مع نموذج يعمل على كمبيوتر آخر: نسخة أخرى من MonstarX Studio تشارك نموذجها، أو LM Studio، أو Ollama، أو أي خادم بواجهة API متوافقة مع OpenAI.',
  'connect.found': 'على هذه الشبكة',
  'connect.search': 'البحث في الشبكة',
  'connect.searching': 'جارٍ البحث…',
  'connect.looking': 'جارٍ البحث عن خوادم…',
  'connect.nothingFound':
    'لم يُعثر على شيء بعد. تظهر هنا تلقائيًا نسخ MonstarX Studio التي تشارك نموذجًا. ابحث في الشبكة للعثور على LM Studio وOllama على أجهزة كمبيوتر أخرى.',
  'connect.thisComputer': 'هذا الكمبيوتر',
  'connect.address': 'العنوان',
  'connect.addressPlaceholder': '192.168.1.20 أو studio.local:8090',
  'connect.key': 'مفتاح الوصول',
  'connect.keyPlaceholder': 'إذا كان للخادم مفتاح',
  'connect.connect': 'اتصال',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'الخوادم',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} على {host}',
  'connect.use': 'استخدام',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'خادم متوافق مع OpenAI',

  'connections.title': 'تتم المشاركة على هذه الشبكة',
  'connections.none': 'لا توجد أجهزة كمبيوتر متصلة',
  'connections.one': 'كمبيوتر واحد متصل',
  'connections.many': 'أجهزة الكمبيوتر المتصلة: {count}',
  'connections.replying': 'جارٍ كتابة رد',
  'connections.present': 'متصل',
  'connections.activeNow': 'نشط الآن',
  'connections.lastSeen': 'آخر طلب {time}',
  'connections.computerReplying': '{computer} (جارٍ كتابة رد)',
  'connections.hint':
    'تتصل أجهزة الكمبيوتر الأخرى باستخدام هذا العنوان ومفتاح الوصول الموجود في الإعدادات.',
  'connections.settings': 'إعدادات المشاركة',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'نماذجك',
  'chooser.deleteModel': 'حذف النموذج',
  'chooser.confirmDelete': 'حذف',
  'chooser.removeFromList': 'إزالة من القائمة',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'تنزيل نموذج',
  'download.button': 'تنزيل',
  'download.open': 'فتح',
  'download.resume': 'استئناف',
  'download.retry': 'إعادة المحاولة',
  'download.cancel': 'إلغاء التنزيل',
  // Shown while another download runs first.
  'download.waiting': 'في الانتظار',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'يتبقى {time}',
  'download.paused': 'متوقف مؤقتًا عند {percent}',
  'download.showMore': 'عرض النماذج التي تحتاج إلى ذاكرة أكبر مما يتوفر في هذا الكمبيوتر ({count})',
  'download.showLess': 'إخفاء النماذج التي تحتاج إلى ذاكرة أكبر',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'تُحفظ التنزيلات في {folder}.',
  'download.changeFolder': 'تغيير',
  'download.changeFolderBusy': 'يمكن تغيير المجلد بعد اكتمال التنزيلات.',
  'download.sourceLink': 'فتح النموذج الأصلي على Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'إظهار التفاصيل',
  'download.hideDetails': 'إخفاء التفاصيل',
  'download.madeBy': 'المطوِّر',
  'download.released': 'تاريخ الإصدار',
  'download.parameters': 'المعلمات',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}، منها {active} نشطة',
  'download.license': 'الترخيص',
  'download.original': 'النموذج الأصلي',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'مصدر التنزيل',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'للاستخدام اليومي',
  'download.strength.reasoning': 'الاستدلال',
  'download.strength.coding': 'البرمجة',
  'download.strength.lightweight': 'صغير وسريع',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'كل النماذج',
  'modelReview.showInFolder': 'إظهار في المجلد',
  'modelReview.format': 'التنسيق',
  'modelReview.architecture': 'البنية',
  'modelReview.size': 'الحجم',
  'modelReview.fits': 'تتسع له الذاكرة',
  'modelReview.tightFit': 'بالكاد تتسع له الذاكرة',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'جزء منه على المعالج',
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
  'modelReview.engineSetup':
    'يعمل هذا النموذج على إصدار أحدث من المحرك. يُثبَّت هذا الإصدار عند تحميل النموذج لأول مرة، ويستغرق ذلك بضع دقائق مرة واحدة فقط.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'جارٍ تحميل {size} إلى الذاكرة',
  'modelLoading.engineSetup': 'جارٍ تثبيت إصدار المحرك الذي يحتاجه هذا النموذج',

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
  'modelPanel.disconnect': 'قطع الاتصال',
  'modelPanel.thinking': 'التفكير',
  'modelPanel.thinkingHint': 'يتيح للنموذج أن يفكّر قبل أن يجيب. أبطأ، لكنه أفضل في الغالب.',
  'modelPanel.thinkingOn': 'تشغيل',
  'memorySaver.label': 'توفير الذاكرة',
  'memorySaver.compact': 'دفعات أصغر',
  'memorySaver.compactHint':
    'تستخدم الدفعات الأصغر ذاكرة مؤقتة أقل. يبقى النموذج كاملاً في الذاكرة وقد تستغرق الردود وقتًا أطول.',
  'memorySaver.hint':
    'يستخدم قرص SSD ليبقى استهلاك النموذج للذاكرة عند هذا الحد. النموذج نفسه مع ردود أبطأ. كلما زادت الذاكرة كانت الردود أسرع.',
  'memorySaver.imagesHint': 'تتطلب الصور 10 غيغابايت.',
  'memorySaver.draftHint': 'يُنزَّل {size} عند أول استخدام.',
  'memorySaver.dense':
    'تتطلب الخيارات 5 و10 و15 غيغابايت نموذجًا من نوع مزيج الخبراء، وهو يستخدم جزءًا فقط من أوزانه لكل كلمة.',
  'memorySaver.incompatible': 'تتطلب الخيارات 5 و10 و15 غيغابايت نموذج MLX متوافقًا من دون محوّل.',
  'memorySaver.draft': 'جارٍ تجهيز نموذج المسودة…',
  'modelPanel.thinkingOff': 'إيقاف',
  'modelPanel.context': 'السياق',
  'modelPanel.contextHint':
    'مقدار ما يراه النموذج من المحادثة في آنٍ واحد. كلما زاد، زاد استخدام الذاكرة.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'حُمِّل النموذج بسياق طوله {loaded} من الرموز. أعِد تحميله لاستخدام السياق الأطول.',
  'modelPanel.reload': 'إعادة التحميل',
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
  'modelPanel.server': 'الخادم',
  'modelPanel.serverIntro':
    'يعمل هذا النموذج على كمبيوتر آخر. تُرسل رسائلك وملفاتك إليه عبر الشبكة.',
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
  'engineSetup.installingIntroShipped': 'يستغرق هذا لحظات، في المرة الأولى فقط.',
  'engineSetup.stepTools': 'تنزيل المثبِّت',
  'engineSetup.stepPython': 'تثبيت Python',
  'engineSetup.stepEngine': 'تثبيت محرك MLX',
  'engineSetup.stepVerify': 'التحقق من أنه يعمل',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'يشغّل MonstarX Studio النماذج باستخدام llama.cpp. ينزّل الإعداد نسخة llama.cpp المناسبة لبطاقة الرسومات في هذا الكمبيوتر إلى مجلد التطبيق نفسه. ولا يتغيّر أي شيء آخر على هذا الكمبيوتر.',
  'engineSetup.installingIntroLlama': 'يستغرق هذا دقيقة أو دقيقتين ويحدث مرة واحدة فقط.',
  'engineSetup.stepDownload': 'تنزيل llama.cpp',
  'engineSetup.stepGraphics': 'التحقق من بطاقة الرسومات',

  // Settings.
  'settings.title': 'الإعدادات',
  'settings.appearance': 'المظهر',
  'settings.themeSystem': 'النظام',
  'settings.themeLight': 'فاتح',
  'settings.themeDark': 'داكن',
  'settings.apiPort': 'منفذ واجهة API المحلية',
  'settings.apiPortHint':
    'تصل التطبيقات الأخرى إلى النموذج المحمَّل على {url}. يسري التغيير عند تحميل نموذج في المرة القادمة.',
  'settings.share': 'المشاركة على هذه الشبكة',
  'settings.shareHint':
    'يتيح لأجهزة الكمبيوتر الأخرى على هذه الشبكة المحادثة مع النموذج المحمَّل هنا باستخدام مفتاح الوصول. قد يسأل macOS مرة واحدة عمّا إذا كان يُسمح لتطبيق MonstarX Studio بقبول الاتصالات الواردة.',
  'settings.shareAddress': 'العنوان',
  'settings.shareKey': 'مفتاح الوصول',
  'settings.shareNewKey': 'مفتاح جديد',
  'settings.shareKeyHint':
    'أدخل العنوان والمفتاح في MonstarX Studio على الكمبيوتر الآخر، أو في أي تطبيق يستخدم واجهة OpenAI API. المفتاح الجديد يمنع وصول كل كمبيوتر كان لديه المفتاح القديم.',
  'settings.shareConnected': 'الأجهزة المتصلة',
  'settings.engine': 'المحرك',
  'settings.engineManaged': 'مثبَّت ويديره التطبيق.',
  'settings.engineShipped': 'مضمَّن في التطبيق.',
  'settings.engineCustom': 'بيئتك: {path}',
  'settings.engineInstalling': 'جارٍ التثبيت…',
  'settings.engineMissing': 'غير مثبَّت بعد.',
  'settings.engineSetUp': 'إعداد المحرك',
  'settings.engineReinstall': 'إعادة التثبيت',
  'settings.engineUseBuiltIn': 'استخدام المحرك المضمَّن',
  'settings.engineUseOwnPython': 'استخدام Python الخاص بي',
  'settings.engineChooseAnotherPython': 'اختيار Python آخر',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'لم يُعثر على بطاقة رسومات: تعمل النماذج على المعالج.',
  'settings.engineProcessorChosen': 'تعمل النماذج على المعالج، وفق إعداد «الرسومات» أدناه.',
  'settings.engineCheckAgain': 'التحقق مجددًا',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'الرسومات',
  'settings.graphicsHint':
    'تتوفر من llama.cpp نسخة لكل نوع من بطاقات الرسومات. يختار الخيار «تلقائي» أسرع نسخة يمكن لهذا الكمبيوتر استخدامها. وعند التغيير، تُنزَّل النسخة المختارة.',
  'settings.graphicsHintShipped':
    'يُشغِّل الخيار «تلقائي» النماذج على بطاقة الرسومات إن وُجدت، أما «المعالج فقط» فيُبقيها بعيدة عنها.',
  'settings.graphicsAuto': 'تلقائي',
  'settings.graphicsCpu': 'المعالج فقط',
  'settings.modelsFolder': 'مجلد النماذج',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'تُحفظ النماذج المنزَّلة في {folder}.',
  'settings.greeting': 'إلقاء التحية عند تحميل نموذج',
  'settings.greetingHint':
    'يحيّيك النموذج عند اكتمال تحميله. ويهيّئه ذلك أيضًا، فيأتي الرد على رسالتك الأولى سريعًا.',
  'settings.updates': 'التحديثات',
  'settings.updatesDisabled': 'متوقفة ما دام التطبيق يعمل من الكود المصدري.',
  'settings.updatesAppStore': 'يحافظ App Store على تحديث MonstarX Studio.',
  'settings.updatesMicrosoftStore': 'يحافظ Microsoft Store على تحديث MonstarX Studio.',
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
  'settings.advanced': 'متقدم',
  'settings.menuBar': 'إظهار في شريط القوائم',
  'settings.menuBarHint':
    'من شريط القوائم، اطّلع على النموذج المحمَّل ومقدار الذاكرة التي يستخدمها والأجهزة المتصلة، وألغِ تحميله. عند إغلاق النافذة، يظل MonstarX Studio يعمل هناك.',
  'settings.tray': 'إظهار في علبة النظام',
  'settings.trayHint':
    'من علبة النظام، اطّلع على النموذج المحمَّل ومقدار الذاكرة التي يستخدمها والأجهزة المتصلة، وألغِ تحميله. عند إغلاق النافذة، يظل MonstarX Studio يعمل هناك.',
  'settings.openAtLogin': 'فتح عند تسجيل الدخول',
  'settings.openAtLoginHint': 'يشغّل MonstarX Studio عند تسجيل دخولك إلى هذا الكمبيوتر.',
  'settings.openAtLoginFromSource': 'متاح في التطبيق المثبَّت.',
  'settings.openAtLoginApproval':
    'في انتظار إذنك. فعِّل MonstarX Studio في إعدادات النظام، ضمن عام › عناصر الدخول.',
  'settings.openLoginItems': 'فتح عناصر الدخول',
  'settings.openAtLoginInSystem':
    'يبدأ Windows تشغيل MonstarX Studio عند تسجيل الدخول بعد تفعيله في الإعدادات، ضمن التطبيقات › بدء التشغيل.',
  'settings.openStartupApps': 'فتح إعدادات بدء التشغيل',
  'settings.startInMenuBar': 'بدء التشغيل في شريط القوائم',
  'settings.startInMenuBarHint':
    'عند تسجيل الدخول، يُفتح MonstarX Studio دون نافذة. افتح النافذة من شريط القوائم عندما تحتاج إليها.',
  'settings.startInTray': 'بدء التشغيل في علبة النظام',
  'settings.startInTrayHint':
    'عند تسجيل الدخول، يُفتح MonstarX Studio دون نافذة. افتح النافذة من علبة النظام عندما تحتاج إليها.',
  'settings.startupModel': 'تحميل نموذج عند بدء التشغيل',
  'settings.startupModelHint':
    'في كل مرة يُشغَّل فيها MonstarX Studio، يحمّل هذا النموذج بإعداداته المحفوظة، ليكون جاهزًا لك وللتطبيقات الأخرى ولأجهزة الكمبيوتر الأخرى.',
  'settings.startupModelNone': 'لا يوجد',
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
  'about.privacy': 'الخصوصية',
  'about.privacyValue': 'لا يجمع أي بيانات',
  'about.privacyPolicy': 'سياسة الخصوصية',
  'about.responsibility':
    'مخصَّص للتجربة والبحث فقط. أنت المسؤول عن النماذج التي تشغّلها وعمّا تفعله بها.',
  'about.readDisclaimer': 'قراءة إخلاء المسؤولية',
  'about.responsibilityStore':
    'تعمل النماذج على الكمبيوتر الخاص بك وقد تخطئ. أنت من يختار النماذج التي تشغّلها، وأنت المسؤول عن طريقة استخدامك لردودها.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'للتجربة والبحث فقط. أنت المسؤول عن النماذج التي تشغّلها.',
  'disclaimerNote.link': 'إخلاء المسؤولية',
  'disclaimerNote.textStore': 'قد تخطئ النماذج. تحقق من المعلومات المهمة.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'نسخ الكود',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'لم يعد هذا النموذج موجودًا.',
  'model.issue.missing.hint': 'تم نقله أو حذفه، أو أنه على قرص غير متصل.',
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
  'model.issue.gguf.message': 'لا تعمل نماذج GGUF على Mac بعد.',
  'model.issue.gguf.hint':
    'تعمل في إصدار Windows من MonstarX Studio. أما على Mac، فاختر نموذج MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'هذا ليس نموذج GGUF.',
  'model.issue.notGguf.hint': '{reason} اختر ملف GGUF.',
  'model.issue.chooseGguf.hint': 'اختر ملف GGUF الخاص بالنموذج.',
  'model.issue.ggufFolder.message': 'يحتوي هذا المجلد على ملفات GGUF. افتح أحدها بدلًا من ذلك.',
  'model.issue.ggufIsAdapter.message': 'هذا الملف مهايئ وليس نموذجًا.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'اختر النموذج الذي أُعدّ له، ثم أضف هذا الملف باستخدام «{button}».',
  'model.issue.ggufIsProjector.message':
    'هذا الملف هو الجزء الخاص بالصور في نموذج ما، وليس النموذج نفسه.',
  'model.issue.ggufIsProjector.hint':
    'اختر ملف GGUF الرئيسي للنموذج. يعثر التطبيق على هذا الملف بجانبه ويستخدمه للصور.',
  'model.issue.ggufNotFirstPart.message': 'هذا جزء من نموذج مقسَّم إلى عدة ملفات.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'اختر الجزء الأول، وهو {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'أحد أجزاء هذا النموذج مفقود: {file}.',
  'model.issue.ggufPartMissing.hint':
    'هذا النموذج مقسَّم إلى {parts} من الملفات. احتفظ بها جميعًا في المجلد نفسه.',
  'model.issue.mlxNeedsMac.message': 'هذا نموذج MLX، ولا يعمل إلا على Mac.',
  'model.issue.mlxNeedsMac.hint': 'نزِّل نسخة GGUF من النموذج، ثم اختر ملف GGUF الخاص بها.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'يحتاج هذا النموذج إلى معظم ذاكرة هذا الكمبيوتر ({size} من {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'هذا النموذج أكبر من ذاكرة هذا الكمبيوتر ({size} من {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'هذا النموذج أكبر من ذاكرة بطاقة الرسومات ({size} من {limit}).',
  'model.issue.memoryPartial.hint':
    'سيعمل جزء منه على المعالج، وهو أبطأ. تكميم أصغر سيعمل بشكل أسرع.',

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
  'adapter.issue.notGgufAdapter.message': 'هذا الملف ليس مهايئ GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'يحتاج نموذج GGUF إلى مهايئ LoRA محوَّل إلى GGUF، باستخدام convert_lora_to_gguf.py مثلًا.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint': 'أُعدّ للبنية {adapter}، أما هذا النموذج فبنيته {model}.',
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'ملف الصور الموجود بجانب هذا النموذج لا يلائمه.',
  'engine.error.projector.hint':
    'استبدل ملف mmproj الموجود في مجلده بالملف المُعدّ لهذا النموذج، أو أزِله لتحميل النموذج من دون صور.',
  'engine.error.adapter.message': 'المهايئ لا يلائم هذا النموذج.',
  'engine.error.adapter.hint': 'اختر مهايئًا مُعدًّا لهذا النموذج.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'توقف التنزيل.',
  'library.error.network.hint':
    'تحقق من اتصالك بالإنترنت، ثم انقر على «إعادة المحاولة». سيُستأنف التنزيل من حيث توقف.',
  'library.error.damaged.message': 'كان أحد الملفات المنزَّلة تالفًا.',
  'library.error.damaged.hint': 'انقر على «إعادة المحاولة» لتنزيله مرة أخرى.',
  'library.error.unavailable.message': 'لم يعد هذا النموذج متاحًا على Hugging Face.',
  'library.error.unavailable.hint':
    'ربما نُقل أو أصبح خاصًا. قد يُدرجه إصدار أحدث من التطبيق مرة أخرى.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'لا توجد مساحة خالية كافية.',
  'library.error.diskFull.hint':
    'يحتاج هذا التنزيل إلى مساحة إضافية قدرها {size}، والمساحة الخالية {free}. حرِّر بعض المساحة أو اختر مجلد نماذج آخر، ثم انقر على «إعادة المحاولة».',
  'library.error.diskFullNow.hint':
    'امتلأ القرص أثناء التنزيل. حرِّر بعض المساحة، ثم انقر على «إعادة المحاولة».',
  'library.error.folder.message': 'تتعذّر الكتابة في مجلد النماذج.',
  'library.error.folder.hint': 'اختر مجلد نماذج آخر، ثم انقر على «إعادة المحاولة».',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'يوجد بالفعل مجلد بهذا الاسم في مجلد النماذج.',
  'library.error.exists.hint': 'انقل {folder} أو أعد تسميته، ثم انقر على «إعادة المحاولة».',
  'library.error.notInFolder': 'يمكن هنا حذف النماذج الموجودة في مجلد النماذج فقط.',
  'library.error.inUse': 'هذا النموذج محمَّل. ألغِ تحميله قبل حذفه.',
  'library.error.busy': 'انتظر حتى تكتمل التنزيلات قبل تغيير مجلد النماذج.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'أدخل عنوانًا مثل 192.168.1.20 أو studio.local:8090.',
  'network.error.unreachable':
    'لم يستجب أي شيء على {address}. تحقق من العنوان، ومن أن الكمبيوتر الآخر يعمل ومتصل بهذه الشبكة وأن المشاركة مفعَّلة عليه.',
  'network.error.keyNeeded': 'يحتاج هذا الخادم إلى مفتاح وصول.',
  'network.error.keyRefused': 'لم يقبل الخادم مفتاح الوصول.',
  'network.error.notModelServer': 'استجاب شيء ما على {address}، لكنه ليس خادم نماذج.',
  'network.error.noModels': 'لا يوفّر هذا الخادم أي نماذج للمحادثة.',
  'network.error.modelGone': 'لم يعد ذلك النموذج متاحًا على الخادم.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': 'توقف {host} عن الاستجابة.',
  'network.error.lostHint': 'تأكد من أن الكمبيوتر الآخر يعمل ومتصل بهذه الشبكة، ثم حاول مرة أخرى.',
  'network.error.shareFailed': 'تعذّر بدء المشاركة على المنفذ {port}.',
  'network.error.shareFailedHint':
    'ربما يستخدم تطبيق آخر هذا المنفذ. أغلقه، ثم أوقف المشاركة وشغّلها مرة أخرى.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'لم يتم اختيار ذلك المجلد في هذا التطبيق.',

  // The system file dialogs.
  'dialog.choosePython.title': 'اختيار مفسِّر Python',
  'dialog.choosePython.message': 'اختر ملف python من بيئة مثبَّت فيها mlx-lm.',
  'dialog.choosePython.button': 'استخدام Python هذا',
  'dialog.chooseModel.title': 'اختيار مجلد نموذج',
  'dialog.chooseModel.button': 'اختيار النموذج',
  'dialog.chooseGguf.title': 'اختيار ملف نموذج GGUF',
  'dialog.chooseAdapter.title': 'اختيار مجلد مهايئ',
  'dialog.chooseGgufAdapter.title': 'اختيار ملف مهايئ GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'نماذج GGUF',
  'dialog.chooseAdapter.button': 'اختيار المهايئ',
  'dialog.chooseModelsFolder.title': 'اختيار مكان حفظ النماذج المنزَّلة',
  'dialog.chooseModelsFolder.button': 'استخدام هذا المجلد',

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

  'tray.unload': 'إلغاء تحميل النموذج',
  'tray.stopLoading': 'إيقاف التحميل',
  'tray.load': 'تحميل نموذج',
  'tray.noModels': 'لا توجد نماذج بعد',
  'tray.allModels': 'كل النماذج…',
  'tray.share': 'المشاركة على هذه الشبكة',
  'tray.open': 'فتح {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'الأدنى',
  'reasoning.effort.low': 'منخفض',
  'reasoning.effort.medium': 'متوسط',
  'reasoning.effort.high': 'مرتفع',
  'reasoning.effort.xhigh': 'مرتفع جدًا',
  'reasoning.effort.max': 'الأقصى',

  // Chats in which the model works as an agent.
  'agent.pill': 'الوكيل',
  'agent.menuTitle': 'دع النموذج ينجز العمل',
  'agent.menuBody': 'في مجلد تختاره، يقرأ الملفات ويكتبها وينظّمها، ويشغّل الأوامر، ويستخدم موصِّلاتك.',
  'agent.chooseFolder': 'اختيار مجلد…',
  'agent.newFolder': 'البدء بمجلد فارغ',
  'agent.recentFolders': 'المجلدات الأخيرة',
  'agent.connectors': 'الموصِّلات…',
  'agent.turnOff': 'إلغاء التفعيل',
  'agent.noTools':
    'لا يستطيع النموذج {model} استخدام الأدوات، لذا لا يمكنه العمل كوكيل. اختر نموذجًا يستطيع ذلك.',
  'agent.mode.label': 'متى يطلب الوكيل الإذن',
  'agent.mode.ask': 'السؤال أولًا',
  'agent.mode.askHint': 'ترى كل تغيير وكل أمر، وتسمح به، قبل تنفيذه.',
  'agent.mode.auto': 'العمل تلقائيًا',
  'agent.mode.autoHint':
    'يغيّر الملفات ويشغّل الأوامر داخل المجلد دون أن يسأل. ويسأل قبل أي شيء يتجاوز ذلك.',
  'agent.mode.autoHintCommands': 'يغيّر الملفات داخل المجلد دون أن يسأل. ويسأل قبل كل أمر.',
  'agent.empty.title': 'ما الذي تريد إنجازه؟',
  'agent.empty.body': 'النموذج {model} يعمل في «{folder}». ترى كل خطوة، ويمكنك التراجع عمّا يغيّره.',
  'agent.empty.context':
    'يتسع سياق هذا النموذج الآن لعدد {count} من الرموز. يعمل الوكيل بشكل أفضل مع سياق أكبر.',
  'agent.empty.raise': 'استخدام {count}',
  'agent.sentTo': 'ما يقرؤه في المجلد يُرسل إلى {place}، حيث يعمل هذا النموذج.',
  'agent.placeholder': 'صِف مهمة',
  'agent.contextHint':
    'يُستخدم {used} من أصل {limit} من الرموز. عندما تتجاوز المحادثة السياق، تُلخَّص أجزاؤها السابقة.',
  'agent.step.read': 'قراءة',
  'agent.step.list': 'استعراض',
  'agent.step.search': 'بحث',
  'agent.step.write': 'كتابة',
  'agent.step.edit': 'تعديل',
  'agent.step.move': 'نقل',
  'agent.step.delete': 'حذف',
  'agent.step.folder': 'مجلد جديد',
  'agent.step.sum': 'حساب',
  'agent.step.command': 'تشغيل',
  'agent.status.preparing': 'قيد الكتابة',
  'agent.status.asking': 'في انتظارك',
  'agent.status.running': 'قيد التنفيذ',
  'agent.status.done': 'تم',
  'agent.status.failed': 'فشل',
  'agent.status.refused': 'لم يُسمح به',
  'agent.status.stopped': 'تم الإيقاف',
  'agent.step.noOutput': 'لا توجد مخرجات',
  'agent.step.notShown': 'المحتوى غير معروض: إما أنه ليس نصًا أو أنه كبير جدًا.',
  'agent.writing': 'جارٍ كتابة الخطوة التالية، {count} من الرموز',
  'agent.compacted': 'لُخِّصت الأجزاء السابقة من هذه المحادثة لتوفير مساحة.',
  'agent.ask.change': 'هل تسمح بهذا التغيير؟',
  'agent.ask.command': 'هل تسمح بتشغيل هذا الأمر؟',
  'agent.ask.connector': 'هل تسمح باستخدام {connector}؟',
  'agent.ask.reachFolder': 'يمكنه تغيير الملفات في هذا المجلد فقط، ولا يمكنه الوصول إلى الإنترنت.',
  'agent.ask.reachInternet': 'يستخدم الإنترنت، ويمكنه تغيير الملفات في هذا المجلد فقط.',
  'agent.ask.reachAll': 'يمكنه الوصول إلى كل ما يمكنك الوصول إليه على هذا الكمبيوتر.',
  'agent.ask.gitHook':
    'يشغّل Git هذا الملف من تلقاء نفسه، مثلًا عند تنفيذ commit. لا تسمح به إلا إذا كنت تعرف ما يفعله.',
  'agent.ask.allow': 'السماح',
  'agent.ask.always': 'دائمًا في هذه المحادثة',
  'agent.ask.alwaysChanges': 'يسمح بكل تغييرات الملفات في هذا المجلد حتى نهاية هذه المحادثة',
  'agent.ask.alwaysCommands':
    'يسمح بكل أمر لا يصل إلى أبعد مما يصل إليه هذا الأمر حتى نهاية هذه المحادثة',
  'agent.ask.alwaysThis': 'يسمح بهذا تحديدًا حتى نهاية هذه المحادثة',
  'agent.ask.alwaysTool': 'يسمح بهذه الأداة، مهما كان المطلوب منها، حتى نهاية هذه المحادثة',
  'agent.ask.no': 'عدم السماح',
  'agent.changed': 'الملفات التي تغيّرت: {count}',
  'agent.undo': 'تراجع',
  'agent.undone': 'تم التراجع عن التغييرات',
  'agent.undoSkipped': 'تُركت كما هي لأنها تغيّرت منذ ذلك الحين: {files}',
  'agent.replaced.trash': 'ما كان موجودًا قبل ذلك أصبح في سلة المهملات: {name}',
  'agent.replaced.recycleBin': 'ما كان موجودًا قبل ذلك أصبح في سلة المحذوفات: {name}',
  'agent.replaced.folder': 'ما كان موجودًا قبل ذلك أصبح في المجلد {name}',
  'agent.undoPartial': 'تعذّر الاحتفاظ بنسخة من بعض الملفات، لذا لا يمكن التراجع عن كل شيء.',
  'agent.undoFirst': 'تراجع أولًا عمّا غيّره هذا الرد، أو اكتب رسالة جديدة.',
  'agent.notify.asking': 'يحتاج الوكيل إلى إذنك',
  'agent.notify.done': 'أنهى الوكيل عمله',
  'agent.error.folderTooWide':
    'لا يمكن للوكيل العمل في هذا المجلد، لأنه يحتوي على ملفات النظام أو مفاتيح أو كل ما لديك. اختر مجلدًا لا يضم إلا ما يحتاج إليه الوكيل.',
  'agent.error.folderGone': 'لم يعد هذا المجلد موجودًا: {folder}',
  'agent.error.busy': 'ما زال الوكيل يعمل في هذه المحادثة.',
  'agent.error.nothingToUndo': 'لم يبقَ شيء يمكن التراجع عنه.',
  'agent.undoneFolder': 'تغييرات تم التراجع عنها {time}',
  'agent.error.ended': 'توقف الوكيل بشكل غير متوقع. أرسل رسالة للمتابعة.',
  'dialog.chooseAgentFolder.title': 'اختيار مجلد ليعمل فيه الوكيل',
  'dialog.startProgram.title': 'هل تريد تشغيل هذا البرنامج للوكيل؟',
  'dialog.startProgram.body':
    'يعمل هذا البرنامج كلما عمل الوكيل، ويمكنه أن يفعل على هذا الكمبيوتر كل ما يمكنك فعله. لا تتابع إلا إذا كنت تعرف ما هو.',
  'dialog.startProgram.button': 'تشغيل',
  'connectors.title': 'الموصِّلات',
  'connectors.hint':
    'خدمات وبرامج تمنح الوكيل مزيدًا من الأدوات، مثل ملاحظاتك أو تقويمك أو منصة استضافة الكود. يمكن استخدام أي خدمة أو برنامج يدعم MCP (Model Context Protocol).',
  'connectors.add': 'إضافة…',
  'connectors.tools': 'الأدوات: {count}',
  'connectors.connecting': 'جارٍ الاتصال…',
  'connectors.needsSignIn': 'يلزم تسجيل دخولك.',
  'connectors.signIn': 'تسجيل الدخول…',
  'connectors.finishInBrowser': 'أكمل تسجيل الدخول في المتصفح.',
  'connectors.check': 'التحقق مجددًا',
  'connectors.edit': 'تعديل {name}',
  'connectors.remove': 'إزالة',
  'connectors.addTitle': 'إضافة موصِّل',
  'connectors.editTitle': 'تعديل الموصِّل',
  'connectors.name': 'الاسم',
  'connectors.kind': 'النوع',
  'connectors.web': 'خدمة على الويب',
  'connectors.program': 'برنامج على هذا الكمبيوتر',
  'connectors.address': 'العنوان',
  'connectors.command': 'الأمر',
  'connectors.commandHint': 'كما تكتبه في الوحدة الطرفية.',
  'connectors.keys': 'المفاتيح',
  'connectors.keysHintWeb':
    'فقط إذا طلبتها الخدمة: تُرسل كترويسات. أما الخدمة التي لها تسجيل دخول خاص بها فتُفتح في المتصفح بدلًا من ذلك. تُحفظ المفاتيح مشفَّرة.',
  'connectors.keysHintProgram':
    'فقط إذا طلبها البرنامج: تُمرَّر إليه كمتغيرات بيئة. تُحفظ المفاتيح مشفَّرة.',
  'connectors.addKey': 'إضافة مفتاح',
  'connectors.keyName': 'اسم المفتاح',
  'connectors.keyValue': 'القيمة',
  'connectors.keySaved': 'محفوظة',
  'connectors.removeKey': 'إزالة {name}',
  'connectors.trustWeb':
    'يمكن للوكيل إرسال ما يقرؤه إلى هذه الخدمة. لا تُضِف إلا الخدمات التي تثق بها.',
  'connectors.trustProgram':
    'يعمل البرنامج بكل ما لديك من صلاحيات على هذا الكمبيوتر. لا تُضِف إلا البرامج التي تثق بها.',
  'connectors.save': 'حفظ',
  'connectors.error.name': 'أدخل اسمًا للموصِّل.',
  'connectors.error.address': 'أدخل العنوان الكامل بدءًا من https://',
  'connectors.error.program': 'أدخل الأمر الذي يشغّل البرنامج.',
  'connectors.error.secret':
    'لا يمكن استخدام «{name}». تأكد من خلو الاسم والقيمة من المسافات وفواصل الأسطر.',
  'connectors.error.timeout': 'لم يستجب في الوقت المناسب.',
}
