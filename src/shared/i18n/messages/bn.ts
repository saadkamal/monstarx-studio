import type { Messages } from '..'

/** Bengali. */
export const bn: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'শুরু করার আগে',
  'welcome.intro': 'MonstarX Studio আপনার নিজের কম্পিউটারেই AI মডেল চালায়। অনুগ্রহ করে আগে এটি পড়ুন।',
  'welcome.pointResearch': 'এটি শুধু পরীক্ষা-নিরীক্ষা ও গবেষণার জন্য তৈরি।',
  'welcome.pointResponsibility':
    'এতে কোনো মডেল নেই। কী লোড করবেন তা আপনিই বেছে নেন, এবং আপনি যেসব মডেল চালান ও সেগুলোর আউটপুট দিয়ে যা করেন, তার দায় আপনার।',
  'welcome.pointAbliterated':
    'কিছু মডেল থেকে, যেগুলোকে প্রায়ই abliterated বা uncensored বলা হয়, নিরাপত্তামূলক আচরণ সরিয়ে ফেলা হয়েছে। এমন কোনো মডেল চালালে আপনি তা সম্পূর্ণ নিজের ঝুঁকিতে চালাচ্ছেন।',
  'welcome.pointLiability':
    'সফটওয়্যারটি “যেমন আছে” ভিত্তিতে, কোনো ওয়ারেন্টি ছাড়াই দেওয়া হয়। এটি কীভাবে ব্যবহার করা হয় তার জন্য আমরা কোনো দায়ভার গ্রহণ করি না।',
  'welcome.acceptance': 'চালিয়ে গেলে আপনি সম্পূর্ণ দাবিত্যাগ মেনে নিচ্ছেন।',
  'welcome.readDisclaimer': 'সম্পূর্ণ দাবিত্যাগ পড়ুন',
  'welcome.backToSummary': 'সারসংক্ষেপে ফিরুন',
  'welcome.englishOnly': 'সম্পূর্ণ দাবিত্যাগটি ইংরেজিতে লেখা।',
  'welcome.accept': 'আমি বুঝেছি',
  'welcome.quit': 'প্রস্থান করুন',

  // The language list.
  'language.label': 'ভাষা',
  'language.choose': 'ভাষা বেছে নিন',
  'language.search': 'ভাষা খুঁজুন',
  'language.system': 'এই ডিভাইসের মতো',
  'language.systemDetail': 'বর্তমানে {language}',
  'language.noMatch': '“{query}”-এর সাথে মেলে এমন কোনো ভাষা নেই।',

  // Small controls used everywhere.
  'common.close': 'বন্ধ করুন',
  'common.cancel': 'বাতিল করুন',
  'common.copy': 'কপি করুন',
  'common.copied': 'কপি হয়েছে',
  'common.copyDetails': 'বিস্তারিত কপি করুন',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'এই কম্পিউটারে এখনো চলে না',
  'unsupported.body':
    'MonstarX Studio মডেল চালায় MLX দিয়ে, যার জন্য Apple silicon-যুক্ত Mac প্রয়োজন। llama.cpp-এর মাধ্যমে Windows সাপোর্ট আসছে।',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'চ্যাট',
  'sidebar.show': 'সাইডবার দেখান',
  'sidebar.hide': 'সাইডবার লুকান',
  'sidebar.newChat': 'নতুন চ্যাট',
  'sidebar.empty': 'আপনার চ্যাটগুলো এখানে দেখা যাবে।',
  'sidebar.groupToday': 'আজ',
  'sidebar.groupYesterday': 'গতকাল',
  'sidebar.groupPrevious7Days': 'আগের 7 দিন',
  'sidebar.groupPrevious30Days': 'আগের 30 দিন',
  'sidebar.groupOlder': 'আরও পুরোনো',
  'sidebar.untitledChat': 'নতুন চ্যাট',
  'sidebar.deleteChat': 'চ্যাট মুছুন',
  'sidebar.confirmDelete': 'মুছুন',
  'sidebar.models': 'মডেল',
  'sidebar.settings': 'সেটিংস',
  'sidebar.updateAvailable': 'আপডেট উপলভ্য',
  'sidebar.updateReady': 'আপডেট প্রস্তুত',
  'sidebar.updateVersion': 'সংস্করণ {version}',
  'sidebar.updateDownload': 'ডাউনলোড করুন',
  'sidebar.updateRestart': 'রিস্টার্ট করুন',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'মডেল সেটিংস দেখান',
  'topBar.hideModelSettings': 'মডেল সেটিংস লুকান',
  'topBar.modelReady': '{model} · প্রস্তুত · {size}',
  'topBar.modelLoading': '{model} লোড হচ্ছে',
  'topBar.modelFailed': '{model} লোড হয়নি',
  'topBar.noModel': 'কোনো মডেল লোড করা নেই',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'আপনি প্রস্তুত হলেই শুরু করুন',
  'conversation.emptyBody': '{model} লোড হয়েছে এবং পুরোপুরি এই কম্পিউটারেই চলছে।',
  'conversation.emptyBodyWithAdapter':
    '{adapter} সহ {model} লোড হয়েছে এবং পুরোপুরি এই কম্পিউটারেই চলছে।',
  'conversation.scrollToLatest': 'সর্বশেষ বার্তায় যান',
  'conversation.loadingModel': '{model} লোড হচ্ছে…',
  'conversation.showLoading': 'দেখান',
  'conversation.noModel': 'এই চ্যাট চালিয়ে যেতে একটি মডেল লোড করুন।',
  'conversation.chooseModel': 'মডেল বেছে নিন',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'সম্পাদনা করে আবার পাঠান',
  'message.editField': 'বার্তা সম্পাদনা করুন',
  'message.sendEdit': 'পাঠান',
  'message.retry': 'আবার চেষ্টা করুন',
  'message.waiting': 'মডেলের অপেক্ষায়',
  'message.reading': 'চ্যাট পড়া হচ্ছে, {total} টোকেনের মধ্যে {processed}',
  'message.thinking': 'চিন্তা করছে',
  'message.thinkingFor': '{duration} ধরে চিন্তা করছে',
  'message.thoughts': 'চিন্তাভাবনা',
  'message.thoughtFor': '{duration} ধরে চিন্তা করেছে',
  'message.stopped': 'থামানো হয়েছে',
  'message.lengthLimit': 'উত্তরের দৈর্ঘ্যের সীমায় পৌঁছেছে',
  'message.continue': 'চালিয়ে যান',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'আরও লম্বা উত্তর পেতে মডেল প্যানেলে “{setting}” বাড়ান।',
  'message.speed': '{rate} টোকেন/সেকেন্ড',
  'message.timeToFirstToken': 'প্রথম টোকেন পেতে {duration}',
  'message.replyTokens': '{count} টোকেন',
  'message.promptTokens': 'প্রম্পট: {prompt} টোকেন, এর মধ্যে {cached} আগের বার থেকে পুনরায় ব্যবহৃত',

  // The composer: where messages are written.
  'composer.label': 'বার্তা',
  'composer.placeholder': 'যেকোনো কিছু জিজ্ঞাসা করুন',
  'composer.send': 'পাঠান',
  'composer.stop': 'থামান (Esc)',
  'composer.busyElsewhere': 'অন্য একটি চ্যাটে এখনো উত্তর আসছে',
  'composer.modelHint': '{model}। মডেল সেটিংসের জন্য ক্লিক করুন।',
  'composer.modelHintWithAdapter': '{adapter} অ্যাডাপ্টার সহ {model}। মডেল সেটিংসের জন্য ক্লিক করুন।',
  'composer.thinking': 'চিন্তা',
  'composer.thinkingOff': 'চিন্তা বন্ধ',
  'composer.thinkingEffort': 'চিন্তা · {effort}',
  'composer.thinkingHint': 'উত্তর দেওয়ার আগে মডেলকে চিন্তা করতে দিন',
  'composer.thinkingChoiceOff': 'বন্ধ',
  'composer.contextHint':
    '{limit} টোকেনের মধ্যে {used} ব্যবহৃত হচ্ছে। চ্যাট কনটেক্সটের চেয়ে বড় হয়ে গেলে সবচেয়ে পুরোনো বার্তাগুলো বাদ পড়ে।',

  // Choosing a model: picking a folder.
  'chooser.title': 'একটি মডেল বেছে নিন',
  'chooser.intro':
    'এই কম্পিউটারে থাকা কোনো MLX মডেলের ফোল্ডার বেছে নিন। লোড হওয়ার আগে একটি অ্যাডাপ্টার যোগ করতে পারেন।',
  'chooser.chooseFolder': 'মডেলের ফোল্ডার বেছে নিন',
  'chooser.loadedNow': 'এখন লোড করা আছে',
  'chooser.inMemory': 'মেমোরিতে {size}',
  'chooser.unload': 'আনলোড করুন',
  'chooser.recent': 'সাম্প্রতিক',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'সব মডেল',
  'modelReview.showInFolder': 'ফোল্ডারে দেখান',
  'modelReview.format': 'ফরম্যাট',
  'modelReview.architecture': 'আর্কিটেকচার',
  'modelReview.size': 'আকার',
  'modelReview.fits': 'মেমোরিতে ধরবে',
  'modelReview.tightFit': 'মেমোরিতে কোনোমতে ধরবে',
  'modelReview.tooLarge': 'মেমোরির চেয়ে বড়',
  'modelReview.context': 'কনটেক্সট',
  'modelReview.contextValue': 'সর্বোচ্চ {count} টোকেন',
  'modelReview.supports': 'সাপোর্ট করে',
  'modelReview.supportsThinking': 'চিন্তা',
  'modelReview.supportsImages': 'ছবি',
  'modelReview.supportsTools': 'টুল',
  'modelReview.adapter': 'অ্যাডাপ্টার',
  'modelReview.noAdapter': 'নেই',
  'modelReview.addAdapter': 'অ্যাডাপ্টার যোগ করুন',
  'modelReview.removeAdapter': 'সরান',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} র‍্যাঙ্ক {rank}',
  'modelReview.adapterRank': 'অ্যাডাপ্টার র‍্যাঙ্ক {rank}',
  'modelReview.adapterLayers': '{count} লেয়ার',
  'modelReview.load': 'মডেল লোড করুন',
  'modelReview.tryAgain': 'আবার চেষ্টা করুন',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'মেমোরিতে {size} লোড হচ্ছে',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'অজানা',
  'modelFormat.fullPrecision': 'ফুল প্রিসিশন',
  'modelFormat.bits': '{bits}-বিট',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-বিট, কিছু লেয়ার {others}',

  // The panel beside the chat.
  'modelPanel.label': 'মডেল সেটিংস',
  'modelPanel.empty': 'মডেল লোড হলে সেটিংস এখানে দেখা যাবে।',
  'modelPanel.chooseModel': 'মডেল বেছে নিন',
  'modelPanel.adapterOn': 'অ্যাডাপ্টার চালু',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'লোড হতে {time} লেগেছে',
  'modelPanel.changeModel': 'মডেল বদলান',
  'modelPanel.unload': 'আনলোড করুন',
  'modelPanel.thinking': 'চিন্তা',
  'modelPanel.thinkingHint': 'উত্তর দেওয়ার আগে মডেলকে চিন্তা করতে দেয়। ধীর, তবে প্রায়ই ভালো।',
  'modelPanel.thinkingOn': 'চালু',
  'modelPanel.thinkingOff': 'বন্ধ',
  'modelPanel.context': 'কনটেক্সট',
  'modelPanel.contextHint': 'মডেল একবারে চ্যাটের কতটা দেখতে পায়। বেশি হলে মেমোরিও বেশি লাগে।',
  'modelPanel.contextHintMemory':
    'মডেল একবারে চ্যাটের কতটা দেখতে পায়। প্রতিটি আকারের পাশে দেখানো হয় ততটা লম্বা চ্যাটে কত মেমোরি লাগে।',
  'modelPanel.contextHintOver':
    'এত লম্বা চ্যাটের জন্য প্রায় {needed} লাগে, আর মডেল লোড থাকা অবস্থায় এই কম্পিউটারে প্রায় {spare} বাকি থাকে। লম্বা চ্যাট ধীর হয়ে যাবে বা থেমে যাবে।',
  'modelPanel.tokens': '{count} টোকেন',
  'modelPanel.overMemory': '{size} (মেমোরির চেয়ে বেশি)',
  'modelPanel.replyLength': 'উত্তরের দৈর্ঘ্য',
  'modelPanel.replyLengthHint': 'একটি উত্তর সর্বোচ্চ যতটা লম্বা হতে পারে, চিন্তা সহ।',
  'modelPanel.thinkingLimit': 'চিন্তার সীমা',
  'modelPanel.thinkingLimitNone': 'কোনো সীমা নেই',
  'modelPanel.thinkingLimitHint':
    '{limit} টোকেনের পর চিন্তা থেমে যায়, ফলে উত্তরের দৈর্ঘ্যের মধ্যে আসল উত্তরের জন্য অন্তত {answer} টোকেন বাকি থাকে।',
  'modelPanel.thinkingLimitHintNone':
    'চিন্তা উত্তরের পুরো দৈর্ঘ্য ব্যবহার করতে পারে। আসল উত্তরের জন্য জায়গা রাখতে একটি সীমা ঠিক করুন।',
  'modelPanel.systemPrompt': 'সিস্টেম প্রম্পট',
  'modelPanel.systemPromptHint': 'যে নির্দেশনা মডেল প্রতিটি চ্যাটে মেনে চলে।',
  'modelPanel.systemPromptPlaceholder': 'নেই',
  'modelPanel.more': 'আরও',
  'modelPanel.temperature': 'টেম্পারেচার',
  'modelPanel.temperatureHint': 'বেশি হলে উত্তরে বৈচিত্র্য বাড়ে। কম হলে উত্তর বেশি অনুমানযোগ্য হয়।',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'শব্দ বাছাইকে সবচেয়ে সম্ভাব্যগুলোর মধ্যে সীমিত রাখে। 1 দিলে এটি বন্ধ থাকে।',
  'modelPanel.reset': 'মডেলের ডিফল্টে রিসেট করুন',
  'modelPanel.localApi': 'লোকাল API',
  'modelPanel.localApiIntro':
    'মডেলটি লোড থাকা অবস্থায় OpenAI API ব্যবহার করে এমন অ্যাপগুলো এটি ব্যবহার করতে পারে।',
  'modelPanel.apiAddress': 'ঠিকানা',
  'modelPanel.copyApiAddress': 'ঠিকানা কপি করুন',
  'modelPanel.apiModel': 'মডেল',
  'modelPanel.copyApiModel': 'মডেল কপি করুন',
  'modelPanel.fallbackPort': 'পোর্ট {preferred} ব্যবহৃত হচ্ছিল, তাই এবার মডেলটি পোর্ট {port}-এ আছে।',
  'modelPanel.engineLog': 'ইঞ্জিন লগ',
  'modelPanel.engineLogLoading': 'লোড হচ্ছে…',
  'modelPanel.engineLogEmpty': 'এখনো কিছু নেই।',
  'modelPanel.engineLogRefresh': 'রিফ্রেশ করুন',
  'modelPanel.engineLogCopy': 'লগ কপি করুন',

  // Installing the engine that runs models.
  'engineSetup.title': 'ইঞ্জিন সেট আপ করুন',
  'engineSetup.intro':
    'MonstarX Studio মডেল চালায় MLX দিয়ে। সেটআপের সময় Python ও ইঞ্জিন অ্যাপের নিজের ফোল্ডারে ডাউনলোড হয়। এই কম্পিউটারের আর কিছুই বদলায় না।',
  'engineSetup.start': 'ইঞ্জিন সেট আপ করুন',
  'engineSetup.tryAgain': 'আবার চেষ্টা করুন',
  'engineSetup.useOwnPython': 'আমার নিজের Python এনভায়রনমেন্ট ব্যবহার করুন',
  'engineSetup.installingTitle': 'ইঞ্জিন সেট আপ হচ্ছে',
  'engineSetup.installingIntro': 'এতে কয়েক মিনিট লাগে এবং এটি একবারই করতে হয়।',
  'engineSetup.stepTools': 'ইনস্টলার ডাউনলোড',
  'engineSetup.stepPython': 'Python ইনস্টল',
  'engineSetup.stepEngine': 'MLX ইঞ্জিন ইনস্টল',
  'engineSetup.stepVerify': 'ঠিকমতো চলছে কি না যাচাই',

  // Settings.
  'settings.title': 'সেটিংস',
  'settings.appearance': 'থিম',
  'settings.themeSystem': 'সিস্টেম',
  'settings.themeLight': 'লাইট',
  'settings.themeDark': 'ডার্ক',
  'settings.apiPort': 'লোকাল API পোর্ট',
  'settings.apiPortHint':
    'অন্য অ্যাপগুলো লোড করা মডেলে পৌঁছায় {url} ঠিকানায়। পরিবর্তনটি পরের বার মডেল লোড হলে কার্যকর হবে।',
  'settings.engine': 'ইঞ্জিন',
  'settings.engineManaged': 'অ্যাপ নিজেই ইনস্টল ও পরিচালনা করে।',
  'settings.engineCustom': 'আপনার এনভায়রনমেন্ট: {path}',
  'settings.engineInstalling': 'ইনস্টল হচ্ছে…',
  'settings.engineMissing': 'এখনো ইনস্টল করা হয়নি।',
  'settings.engineSetUp': 'ইঞ্জিন সেট আপ করুন',
  'settings.engineReinstall': 'আবার ইনস্টল করুন',
  'settings.engineUseBuiltIn': 'বিল্ট-ইন ইঞ্জিন ব্যবহার করুন',
  'settings.engineUseOwnPython': 'আমার নিজের Python ব্যবহার করুন',
  'settings.engineChooseAnotherPython': 'অন্য Python বেছে নিন',
  'settings.updates': 'আপডেট',
  'settings.updatesDisabled': 'অ্যাপ সোর্স থেকে চালানো হলে বন্ধ থাকে।',
  'settings.updatesLatest': 'আপনার কাছে সর্বশেষ সংস্করণ আছে।',
  'settings.updatesNotChecked': 'এখনো যাচাই করা হয়নি।',
  'settings.updatesChecking': 'যাচাই করা হচ্ছে…',
  'settings.updatesAvailable': 'সংস্করণ {version} ডাউনলোডের জন্য উপলভ্য।',
  'settings.updatesDownloading': 'সংস্করণ {version} ডাউনলোড হচ্ছে, {percent}%',
  'settings.updatesReady': 'সংস্করণ {version} প্রস্তুত। অ্যাপ রিস্টার্ট হলে এটি ইনস্টল হবে।',
  'settings.updatesCheckNow': 'এখনই যাচাই করুন',
  'settings.updatesDownload': 'ডাউনলোড করুন',
  'settings.updatesRestart': 'আপডেট করতে রিস্টার্ট করুন',
  'settings.updatesTryAgain': 'আবার চেষ্টা করুন',
  'settings.updatesDownloadFromGitHub': 'GitHub থেকে ডাউনলোড করুন',
  'settings.autoUpdate': 'স্বয়ংক্রিয়ভাবে আপডেট যাচাই করুন',
  'settings.autoUpdateHint': 'অ্যাপ চালু হওয়ার সময় এবং কয়েক ঘণ্টা পরপর GitHub-এ নতুন সংস্করণ খোঁজে।',
  'settings.about': 'পরিচিতি',
  'settings.aboutHint': 'সংস্করণ {version}। বিনামূল্যের ও ওপেন সোর্স।',
  'settings.aboutOpen': 'পরিচিতি ও দাবিত্যাগ',

  // About the app and its makers.
  'about.title': 'MonstarX Studio সম্পর্কে',
  'about.pages': 'পৃষ্ঠা',
  'about.pageAbout': 'পরিচিতি',
  'about.pageDisclaimer': 'দাবিত্যাগ',
  'about.version': 'সংস্করণ {version}',
  'about.summary':
    'আপনার কম্পিউটারের কোনো ফোল্ডার থেকে লোকাল মডেল চালান, চাইলে অ্যাডাপ্টার সহ, একটি পরিচ্ছন্ন চ্যাট উইন্ডো ও লোকাল API-র মাধ্যমে।',
  'about.openSource':
    'MonstarX Studio একটি ওপেন-সোর্স প্রকল্প। {license} লাইসেন্সের অধীনে যে কেউ এটি ব্যবহার করতে, এর কোড পড়তে, বদলাতে ও শেয়ার করতে পারেন।',
  'about.author': 'লেখক',
  'about.company': 'কোম্পানি',
  'about.source': 'সোর্স',
  'about.sourceValue': 'ওপেন সোর্স',
  'about.viewOnGitHub': 'GitHub-এ দেখুন',
  'about.responsibility':
    'শুধু পরীক্ষা-নিরীক্ষা ও গবেষণার জন্য তৈরি। আপনি যেসব মডেল চালান এবং সেগুলো দিয়ে যা করেন, তার দায় আপনার।',
  'about.readDisclaimer': 'দাবিত্যাগ পড়ুন',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'শুধু পরীক্ষা-নিরীক্ষা ও গবেষণার জন্য। আপনি যেসব মডেল চালান, তার দায় আপনার।',
  'disclaimerNote.link': 'দাবিত্যাগ',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'কোড কপি করুন',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'এটি কোনো ফোল্ডার নয়।',
  'model.issue.notAFolder.hint': 'যে ফোল্ডারে মডেলের ফাইলগুলো আছে সেটি বেছে নিন।',
  'model.issue.isAdapter.message': 'এই ফোল্ডারটি একটি অ্যাডাপ্টার, মডেল নয়।',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'এটি যে মডেলের জন্য তৈরি সেটি বেছে নিন, তারপর “{button}” দিয়ে এই ফোল্ডারটি যোগ করুন।',
  'model.issue.noConfig.message': 'এই ফোল্ডারে পড়ার মতো কোনো config.json নেই।',
  'model.issue.noConfig.hint': 'মডেল ফোল্ডারে ওয়েট ফাইলগুলোর পাশে config.json থাকতে হবে।',
  'model.issue.unsupportedArchitecture.message':
    'ইনস্টল করা ইঞ্জিন এখনো "{architecture}" আর্কিটেকচার চালাতে পারে না।',
  'model.issue.unsupportedArchitecture.hint':
    'নতুন ইঞ্জিন হয়তো এটি সাপোর্ট করবে। সেটিংসে আপডেট আছে কি না দেখুন।',
  'model.issue.gguf.message': 'GGUF মডেল এখনো সাপোর্ট করা হয় না।',
  'model.issue.gguf.hint':
    'llama.cpp-এর মাধ্যমে GGUF সাপোর্টের পরিকল্পনা আছে। আপাতত একটি MLX মডেল বেছে নিন।',
  'model.issue.noWeights.message': 'এই ফোল্ডারে মডেলের কোনো ওয়েট নেই।',
  'model.issue.noWeights.hint': 'এমন ফোল্ডার বেছে নিন যাতে .safetensors ফাইল ও একটি config.json আছে।',
  'model.issue.pytorch.message': 'এটি একটি PyTorch মডেল, MLX-এ রূপান্তরিত নয়।',
  'model.issue.pytorch.hint':
    'mlx_lm.convert দিয়ে এটি রূপান্তর করুন, অথবা মডেলটির MLX সংস্করণ ডাউনলোড করুন।',
  'model.issue.unreadableWeights.message': '{file} পড়া যায়নি।',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} ডাউনলোড হয়তো অসম্পূর্ণ।',
  'model.issue.memoryTight.message':
    'এই মডেলের জন্য এই কম্পিউটারের GPU মেমোরির বেশির ভাগই লাগবে ({limit}-এর মধ্যে {size})।',
  'model.issue.memoryTight.hint': 'লোড করার আগে অন্য অ্যাপগুলো বন্ধ করুন এবং কনটেক্সট ছোট রাখুন।',
  'model.issue.memoryTooLarge.message':
    'এই মডেলটি এই কম্পিউটারের GPU মেমোরির চেয়ে বড় ({limit}-এর মধ্যে {size})।',
  'model.issue.memoryTooLarge.hint':
    'এটি খুব ধীরে চলবে অথবা লোডই হবে না। আরও ছোট কোয়ান্টাইজেশন ভালো কাজ করবে।',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'এটি একটি PyTorch (PEFT) অ্যাডাপ্টার, MLX অ্যাডাপ্টার নয়।',
  'adapter.issue.pytorch.hint': 'MLX মডেলের জন্য mlx-lm দিয়ে প্রশিক্ষিত বা রূপান্তরিত অ্যাডাপ্টার লাগে।',
  'adapter.issue.notAnAdapter.message': 'এই ফোল্ডারটি MLX অ্যাডাপ্টার নয়।',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'অ্যাডাপ্টার ফোল্ডারে {weights} ও {config} থাকে।',
  'adapter.issue.unreadable': 'অ্যাডাপ্টারটি পড়া যায়নি।',
  'adapter.issue.wrongModel.message': 'এই অ্যাডাপ্টারটি {model} নয়, অন্য একটি মডেলের জন্য তৈরি।',
  'adapter.issue.wrongModel.hint': 'এটি যে {total}টি লেয়ার বদলায়, তার মধ্যে {missing}টি এই মডেলে নেই।',
  'adapter.issue.wrongSize.message': 'এই অ্যাডাপ্টারটি {model}-এর সাথে মেলে না।',
  'adapter.issue.wrongSize.hint':
    'এটি যে {total}টি লেয়ার বদলায়, তার মধ্যে {different}টির আকার এই মডেলে ভিন্ন।',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'ইঞ্জিন ইনস্টল করা যায়নি।',
  'environment.error.installFailed.hint': 'ইন্টারনেট সংযোগ দেখে নিয়ে আবার চেষ্টা করুন।',
  'environment.error.customPython.message': 'আপনার বেছে নেওয়া Python এনভায়রনমেন্ট MLX মডেল চালাতে পারে না।',
  'environment.error.customPython.hint':
    'এতে mlx-lm ইনস্টল করুন, অথবা সেটিংসে গিয়ে বিল্ট-ইন ইঞ্জিনে ফিরে যান।',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'ইঞ্জিন এখনো সেট আপ করা হয়নি।',
  'engine.error.notSetUp.hint': 'ইঞ্জিন সেট আপ শেষ করুন, তারপর মডেলটি আবার লোড করুন।',
  'engine.error.noFreePort': 'এই কম্পিউটারে কোনো খালি নেটওয়ার্ক পোর্ট পাওয়া যায়নি।',
  'engine.error.portTaken.message': 'মডেল লোড হওয়ার সময় অন্য একটি অ্যাপ পোর্ট {port} ব্যবহার শুরু করেছে।',
  'engine.error.portTaken.hint': 'মডেলটি আবার লোড করুন, অথবা সেটিংসে অন্য পোর্ট বেছে নিন।',
  'engine.error.unsupportedArchitecture.message': 'ইঞ্জিন "{architecture}" আর্কিটেকচার চালাতে পারে না।',
  'engine.error.unsupportedArchitecture.hint':
    'নতুন ইঞ্জিন হয়তো এটি সাপোর্ট করবে। সেটিংসে আপডেট আছে কি না দেখুন।',
  'engine.error.outOfMemory.message': 'মডেল লোড করার সময় এই কম্পিউটারের মেমোরি ফুরিয়ে গেছে।',
  'engine.error.outOfMemory.hint': 'অন্য অ্যাপগুলো বন্ধ করে আবার চেষ্টা করুন, অথবা আরও ছোট মডেল ব্যবহার করুন।',
  'engine.error.missingFiles.message': 'মডেল ফোল্ডারে কিছু ফাইল নেই।',
  'engine.error.missingFiles.hint': 'ডাউনলোড শেষ হয়েছে কি না দেখুন, তারপর ফোল্ডারটি আবার বেছে নিন।',
  'engine.error.unreadableModel.message': 'ইঞ্জিন এই মডেলটি পড়তে পারেনি।',
  'engine.error.unreadableModel.hint':
    'এটি এমন লেআউটে বা ইঞ্জিনের এমন সংস্করণের জন্য রূপান্তর করা হয়েছে, যা এই ইঞ্জিন বোঝে না।',
  'engine.error.loadFailed.message': 'মডেলটি লোড করা যায়নি।',
  'engine.error.loadFailed.hint': 'ইঞ্জিন কী জানিয়েছে তা বিস্তারিত অংশে দেখা যাবে।',
  'engine.error.notAnswering.message': 'ইঞ্জিন মডেলটি লোড করেছে, কিন্তু উত্তর দেওয়া শুরু করেনি।',
  'engine.error.notAnswering.hint':
    'মডেলটি আবার লোড করুন। বারবার এমন হলে সেটিংসে অন্য পোর্ট দিয়ে চেষ্টা করুন।',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'ইঞ্জিনের মেমোরি ফুরিয়ে যাওয়ায় সেটি থেমে গেছে।',
  'engine.error.crashedOutOfMemory.hint':
    'আরও ছোট কনটেক্সট দিয়ে মডেলটি আবার লোড করুন, অথবা অন্য অ্যাপগুলো বন্ধ করুন।',
  'engine.error.crashed.message': 'ইঞ্জিন হঠাৎ থেমে গেছে।',
  'engine.error.crashed.hint': 'চালিয়ে যেতে মডেলটি আবার লোড করুন।',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'কোনো মডেল লোড করা নেই।',
  'chat.error.noModel.hint': 'আগে একটি মডেল লোড করুন।',
  'chat.error.overContextLimit':
    'এই চ্যাটের জন্য {needed} টোকেন দরকার, কিন্তু কনটেক্সটের সীমা {limit}। নতুন চ্যাট শুরু করুন, বার্তা ছোট করুন অথবা কনটেক্সটের সীমা বাড়ান।',
  'chat.error.noAnswer.message': 'ইঞ্জিন উত্তর দিতে পারেনি।',
  'chat.error.noAnswer.hint': 'সেটি কী জানিয়েছে তা বিস্তারিত অংশে দেখা যাবে।',
  'chat.error.notResponding.message': 'ইঞ্জিন সাড়া দেওয়া বন্ধ করে দিয়েছে।',
  'chat.error.notResponding.hint': 'চালিয়ে যেতে মডেলটি আবার লোড করুন।',

  // Why an update failed.
  'updates.error.checkFailed.message': 'আপডেট যাচাই করা যায়নি।',
  'updates.error.checkFailed.hint': 'ইন্টারনেট সংযোগ দেখে নিয়ে আবার চেষ্টা করুন।',
  'updates.error.installFailed.message': 'আপডেট ইনস্টল করা যায়নি।',
  'updates.error.installFailed.hint': 'এর বদলে আপনি GitHub থেকে নতুন সংস্করণ ডাউনলোড করতে পারেন।',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'ওই ফোল্ডারটি এই অ্যাপে বেছে নেওয়া হয়নি।',

  // The system file dialogs.
  'dialog.choosePython.title': 'একটি Python ইন্টারপ্রেটার বেছে নিন',
  'dialog.choosePython.message': 'যে এনভায়রনমেন্টে mlx-lm ইনস্টল করা আছে তার python ফাইলটি বেছে নিন।',
  'dialog.choosePython.button': 'এই Python ব্যবহার করুন',
  'dialog.chooseModel.title': 'মডেলের ফোল্ডার বেছে নিন',
  'dialog.chooseModel.button': 'মডেল বেছে নিন',
  'dialog.chooseAdapter.title': 'অ্যাডাপ্টারের ফোল্ডার বেছে নিন',
  'dialog.chooseAdapter.button': 'অ্যাডাপ্টার বেছে নিন',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': '{app} সম্পর্কে',
  'menu.app.settings': 'সেটিংস…',
  'menu.app.services': 'পরিষেবা',
  'menu.app.hide': '{app} লুকান',
  'menu.app.hideOthers': 'অন্যগুলো লুকান',
  'menu.app.showAll': 'সব দেখান',
  'menu.app.quit': '{app} থেকে প্রস্থান করুন',
  'menu.file.title': 'ফাইল',
  'menu.file.newChat': 'নতুন চ্যাট',
  'menu.file.openModel': 'মডেল খুলুন…',
  'menu.file.closeWindow': 'উইন্ডো বন্ধ করুন',
  'menu.edit.title': 'সম্পাদনা',
  'menu.edit.undo': 'আগের অবস্থায় ফিরুন',
  'menu.edit.redo': 'আবার করুন',
  'menu.edit.cut': 'কাট করুন',
  'menu.edit.copy': 'কপি করুন',
  'menu.edit.paste': 'পেস্ট করুন',
  'menu.edit.selectAll': 'সব নির্বাচন করুন',
  'menu.view.title': 'ভিউ',
  'menu.view.toggleSidebar': 'সাইডবার দেখান/লুকান',
  'menu.view.toggleModelPanel': 'মডেল প্যানেল দেখান/লুকান',
  'menu.view.actualSize': 'আসল আকার',
  'menu.view.zoomIn': 'জুম ইন',
  'menu.view.zoomOut': 'জুম আউট',
  'menu.view.toggleFullScreen': 'ফুল স্ক্রিন',
  'menu.window.title': 'উইন্ডো',
  'menu.window.minimize': 'মিনিমাইজ করুন',
  'menu.window.zoom': 'জুম',
  'menu.window.bringAllToFront': 'সব সামনে আনুন',
  'menu.help.title': 'সহায়তা',
  'menu.help.disclaimer': 'দাবিত্যাগ',
  'menu.help.github': 'GitHub-এ {app}',
  'menu.help.reportProblem': 'সমস্যা জানান',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'ন্যূনতম',
  'reasoning.effort.low': 'কম',
  'reasoning.effort.medium': 'মাঝারি',
  'reasoning.effort.high': 'বেশি',
  'reasoning.effort.xhigh': 'খুব বেশি',
  'reasoning.effort.max': 'সর্বোচ্চ',
}
