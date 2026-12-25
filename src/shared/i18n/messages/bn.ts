import type { Messages } from '..'

/** Bengali. */
export const bn: Messages = {
  'router.review': 'অন্য মডেল দিয়ে পর্যালোচনা করুন',
  'router.reviewPrompt': 'এই উত্তরটি পর্যালোচনা করুন। ভুল থাকলে চিহ্নিত করুন এবং উন্নতির পরামর্শ দিন।',
  'router.needKey': 'আপনার OpenRouter API কী যুক্ত করুন',
  'router.getKey': 'একটি API কী নিন',
  'router.notice':
    'আপনার বার্তা ও সংযুক্তি OpenRouter এবং মডেল সরবরাহকারীর কাছে পাঠানো হয়। আপনার OpenRouter-এর হার প্রযোজ্য।',
  'router.search': 'মডেল বা সরবরাহকারীর নাম দিয়ে খুঁজুন',
  'router.free': 'বিনামূল্যে',
  'router.noMatches': 'এই ফিল্টারের সঙ্গে কোনো মডেল মেলেনি।',
  'router.compare': 'স্থানীয় মডেলের সঙ্গে তুলনা করুন',
  'router.chooseLocal': 'তুলনা করতে একটি স্থানীয় মডেল লোড করুন।',
  'router.loadLocal': 'তুলনা আবার শুরু করতে {model} লোড করুন।',
  'router.pairedHint':
    'দুই মডেলই প্রতিটি বার্তার উত্তর দেয়। পরের প্রশ্নে প্রতিটি মডেল শুধু নিজের আগের উত্তরগুলো দেখে।',
  'router.follow': 'এই মডেল দিয়ে চালিয়ে যান',
  'router.context': '{count} কনটেক্সট টোকেন',
  'router.rates': 'প্রতি দশ লক্ষ টোকেনে ইনপুট {input} · আউটপুট {output}',
  'router.catalogError': 'OpenRouter আপনার মডেলের তালিকা আনতে পারেনি।',
  'router.keyStorage': 'এই কম্পিউটারে কী নিরাপদে সংরক্ষণ করা যাচ্ছে না।',
  'router.unavailable': 'এই কী দিয়ে মডেলটি আর ব্যবহার করা যাচ্ছে না।',
  'router.interrupted': 'সরবরাহকারী উত্তরটি মাঝপথে থামিয়ে দিয়েছে।',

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
  'welcomeStore.title': 'MonstarX Studio-তে স্বাগতম',
  'welcomeStore.intro': 'শক্তিশালী AI মডেল, চলে সরাসরি আপনার কম্পিউটারে।',
  'welcomeStore.pointOffline':
    'অফলাইনেও চলে। প্লেনে, ট্রেনে, যেকোনো জায়গায়: একবার আপনার কম্পিউটারে মডেল চলে এলে আর ইন্টারনেট সংযোগ লাগে না।',
  'welcomeStore.pointFree': 'স্থানীয় চ্যাট বিনামূল্যে। অ্যাকাউন্ট বা টোকেনপ্রতি ফি লাগে না।',
  'welcomeStore.pointPrivate': 'স্থানীয় চ্যাটে আপনার বার্তা ও ফাইল এই কম্পিউটারেই থাকে।',
  'welcomeStore.pointCareful':
    'যেকোনো AI-র মতোই মডেলও ভুল করতে পারে, তাই গুরুত্বপূর্ণ তথ্য যাচাই করে নিন। আপনি অ্যাপ থেকেই যেকোনো উত্তর রিপোর্ট করতে পারেন।',
  'welcomeStore.start': 'শুরু করুন',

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
  'common.memoryInUse': '{size} মেমোরি ব্যবহার করছে',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'এই কম্পিউটারে এখনো চলে না',
  'unsupported.body':
    'MonstarX Studio মডেল চালায় Apple silicon-যুক্ত Mac-এ MLX দিয়ে, আর Windows-এ llama.cpp দিয়ে। এই কম্পিউটারে এটি মডেল চালাতে পারে না।',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · প্রস্তুত · {host}-এ',
  'topBar.modelLoading': '{model} লোড হচ্ছে',
  'topBar.modelFailed': '{model} লোড হয়নি',
  'topBar.noModel': 'কোনো মডেল লোড করা নেই',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'আপনি প্রস্তুত হলেই শুরু করুন',
  'conversation.emptyBody': '{model} লোড হয়েছে এবং পুরোপুরি এই কম্পিউটারেই চলছে।',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote': '{model} {host}-এ চলছে। আপনার বার্তাগুলো নেটওয়ার্কের মাধ্যমে সেখানে যায়।',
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
  'report.open': 'এই উত্তরটি রিপোর্ট করুন',
  'report.title': 'এই উত্তরটি রিপোর্ট করুন',
  'report.intro':
    'কোনো উত্তর ক্ষতিকর বা আপত্তিকর হলে অনুগ্রহ করে আমাদের জানান। আপনার ইমেল অ্যাপে {email}-এ পাঠানোর জন্য একটি রিপোর্ট খুলবে, আর আপনি নিজে না পাঠানো পর্যন্ত কিছুই পাঠানো হবে না।',
  'report.contents':
    'রিপোর্টে থাকে উত্তরটি, মডেলের নাম ও অ্যাপের সংস্করণ। আপনার বার্তাটি এতে থাকে না; কাজে লাগলে সেটি যোগ করুন।',
  'report.prompt': 'এই উত্তরে কী সমস্যা ছিল?',
  'report.send': 'ইমেল খুলুন',
  'report.copy': 'রিপোর্ট কপি করুন',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'সংযুক্ত ফাইলগুলো প্রায় {count} টোকেন নেয়।',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'ফাইল সংযুক্ত করুন',
  'composer.dropFiles': 'সংযুক্ত করতে ফাইলগুলো এখানে ছেড়ে দিন',
  'composer.removeFile': '{name} সরান',
  'composer.readingFile': 'পড়া হচ্ছে…',
  'composer.dismissProblems': 'খারিজ করুন',
  'composer.imagesNotRead': 'এই মডেলটি ছবি পড়তে পারে না। বার্তাটি পাঠাতে ছবিগুলো সরান।',
  // {count} is short, such as "12k".
  'attachment.tokens': 'প্রায় {count} টোকেন',
  'attachment.viewImage': '{name} দেখুন',
  'attachment.viewText': '{name} থেকে পড়া টেক্সট দেখান',
  'attachment.textNote': 'এটিই সেই টেক্সট, যা মডেল ফাইলটি থেকে পড়ে।',
  'attachment.problem.unsupported':
    '{name} সংযুক্ত করা যাবে না। আপনি টেক্সট ও কোড ফাইল, PDF, Word, Excel, PowerPoint ও OpenDocument ফাইল এবং ছবি সংযুক্ত করতে পারেন।',
  'attachment.problem.convertFirst':
    '{name} পুরোনো বা Apple-এর ফরম্যাটে আছে। এটি সংযুক্ত করতে PDF হিসেবে, অথবা নতুন ফরম্যাটের Word, Excel বা PowerPoint ফাইল হিসেবে সংরক্ষণ করুন।',
  'attachment.problem.imageFormat':
    '{name} এমন একটি ছবির ফরম্যাটে আছে, যা এখানে পড়া যায় না। এর বদলে PNG, JPEG, WebP বা GIF সংযুক্ত করুন।',
  'attachment.problem.imagesUnsupported': '{name} একটি ছবি, আর এই মডেলটি ছবি পড়তে পারে না।',
  'attachment.problem.tooLarge': '{name} এত বড় যে সংযুক্ত করা যাবে না।',
  'attachment.problem.tooLong': '{name}-এ একটি মডেল একবারে যতটা পড়তে পারে, তার চেয়ে বেশি টেক্সট আছে।',
  'attachment.problem.noText':
    '{name}-এ পড়ার মতো কোনো টেক্সট নেই। স্ক্যান করা ডকুমেন্টে শুধু পৃষ্ঠাগুলোর ছবি থাকে।',
  'attachment.problem.locked':
    '{name} পাসওয়ার্ড দিয়ে সুরক্ষিত। এটি সংযুক্ত করতে পাসওয়ার্ড ছাড়া একটি কপি সংরক্ষণ করুন।',
  'attachment.problem.unreadable': '{name} পড়া যায়নি। এটি হয়তো নষ্ট হয়ে গেছে।',
  'attachment.problem.tooMany': 'একটি বার্তায় সর্বোচ্চ {count}টি ফাইল সংযুক্ত করা যায়।',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'সম্ভাষণ জানিয়ে একটি ছোট বাক্যে নিজের পরিচয় দিন।',

  // Choosing a model: picking a folder.
  'chooser.title': 'একটি মডেল বেছে নিন',
  'chooser.intro':
    'নিচের তালিকা থেকে একটি মডেল ডাউনলোড করুন, অথবা এই কম্পিউটারে থাকা কোনো MLX মডেলের ফোল্ডার খুলুন। লোড হওয়ার আগে একটি অ্যাডাপ্টার যোগ করতে পারেন।',
  'chooser.chooseFolder': 'মডেলের ফোল্ডার বেছে নিন',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'নিচের তালিকা থেকে একটি মডেল ডাউনলোড করুন, অথবা এই কম্পিউটারে থাকা কোনো GGUF মডেল ফাইল খুলুন। লোড হওয়ার আগে একটি অ্যাডাপ্টার যোগ করতে পারেন।',
  'chooser.chooseFile': 'GGUF ফাইল বেছে নিন',
  'chooser.loadedNow': 'এখন লোড করা আছে',
  'chooser.inMemory': 'মেমোরিতে {size}',
  'chooser.unload': 'আনলোড করুন',
  'chooser.connect': 'সার্ভারের সাথে সংযোগ করুন',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': '{host}-এ',
  'chooser.disconnect': 'সংযোগ বিচ্ছিন্ন করুন',

  // Connecting to a model on another computer.
  'connect.title': 'সার্ভারের সাথে সংযোগ করুন',
  'connect.intro':
    'অন্য কম্পিউটারে চলা কোনো মডেলের সাথে চ্যাট করুন: নিজের মডেল শেয়ার করছে এমন অন্য কোনো MonstarX Studio, LM Studio, Ollama, অথবা OpenAI-সামঞ্জস্যপূর্ণ API আছে এমন যেকোনো সার্ভার।',
  'connect.found': 'এই নেটওয়ার্কে',
  'connect.search': 'নেটওয়ার্কে খুঁজুন',
  'connect.searching': 'খোঁজা হচ্ছে…',
  'connect.looking': 'খুঁজে দেখা হচ্ছে…',
  'connect.nothingFound':
    'এখনো কিছু পাওয়া যায়নি। মডেল শেয়ার করছে এমন MonstarX Studio নিজে থেকেই এখানে দেখা যাবে। অন্য কম্পিউটারে থাকা LM Studio ও Ollama খুঁজে পেতে নেটওয়ার্কে খুঁজুন।',
  'connect.thisComputer': 'এই কম্পিউটার',
  'connect.address': 'ঠিকানা',
  'connect.addressPlaceholder': '192.168.1.20 বা studio.local:8090',
  'connect.key': 'অ্যাক্সেস কী',
  'connect.keyPlaceholder': 'সার্ভারের থাকলে',
  'connect.connect': 'সংযোগ করুন',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'সার্ভার',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{host}-এ {server}',
  'connect.use': 'ব্যবহার করুন',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-সামঞ্জস্যপূর্ণ সার্ভার',

  'connections.title': 'এই নেটওয়ার্কে শেয়ার করা হচ্ছে',
  'connections.none': 'কোনো কম্পিউটার যুক্ত নেই',
  'connections.one': '1টি কম্পিউটার যুক্ত আছে',
  'connections.many': '{count}টি কম্পিউটার যুক্ত আছে',
  'connections.replying': 'উত্তর লেখা হচ্ছে',
  'connections.present': 'যুক্ত আছে',
  'connections.activeNow': 'এখন সক্রিয়',
  'connections.lastSeen': 'শেষ অনুরোধ {time}',
  'connections.computerReplying': '{computer} (উত্তর লেখা হচ্ছে)',
  'connections.hint': 'অন্য কম্পিউটারগুলো এই ঠিকানা আর সেটিংসে থাকা অ্যাক্সেস কী দিয়ে যুক্ত হয়।',
  'connections.settings': 'শেয়ারিং সেটিংস',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'আপনার মডেল',
  'chooser.deleteModel': 'মডেল মুছুন',
  'chooser.confirmDelete': 'মুছুন',
  'chooser.removeFromList': 'তালিকা থেকে সরান',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'একটি মডেল ডাউনলোড করুন',
  'download.button': 'ডাউনলোড করুন',
  'download.open': 'খুলুন',
  'download.resume': 'চালিয়ে যান',
  'download.retry': 'আবার চেষ্টা করুন',
  'download.cancel': 'ডাউনলোড বাতিল করুন',
  // Shown while another download runs first.
  'download.waiting': 'অপেক্ষায়',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} বাকি',
  'download.paused': '{percent}-এ থেমে আছে',
  'download.showMore': 'এই কম্পিউটারের মেমোরির চেয়ে বেশি লাগে এমন আরও {count}টি মডেল দেখান',
  'download.showLess': 'বেশি মেমোরি লাগে এমন মডেলগুলো লুকান',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'ডাউনলোডগুলো {folder}-এ সংরক্ষিত হয়।',
  'download.changeFolder': 'বদলান',
  'download.changeFolderBusy': 'ডাউনলোড শেষ হলে ফোল্ডারটি বদলানো যাবে।',
  'download.sourceLink': 'Hugging Face-এ মূল মডেলটি খুলুন',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'বিস্তারিত দেখান',
  'download.hideDetails': 'বিস্তারিত লুকান',
  'download.madeBy': 'নির্মাতা',
  'download.released': 'প্রকাশিত',
  'download.parameters': 'প্যারামিটার',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} সক্রিয়',
  'download.license': 'লাইসেন্স',
  'download.original': 'মূল মডেল',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'ডাউনলোডের উৎস',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'দৈনন্দিন ব্যবহার',
  'download.strength.reasoning': 'যুক্তিবিচার',
  'download.strength.coding': 'কোডিং',
  'download.strength.lightweight': 'ছোট ও দ্রুত',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'সব মডেল',
  'modelReview.showInFolder': 'ফোল্ডারে দেখান',
  'modelReview.format': 'ফরম্যাট',
  'modelReview.architecture': 'আর্কিটেকচার',
  'modelReview.size': 'আকার',
  'modelReview.fits': 'মেমোরিতে ধরবে',
  'modelReview.tightFit': 'মেমোরিতে কোনোমতে ধরবে',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'আংশিকভাবে প্রসেসরে চলবে',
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
  'modelReview.engineSetup':
    'এই মডেলটি ইঞ্জিনের একটি নতুন সংস্করণে চলে। মডেলটি প্রথমবার লোড হওয়ার সময় সংস্করণটি ইনস্টল হয়। এতে কয়েক মিনিট লাগে, এবং এটি একবারই হয়।',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'মেমোরিতে {size} লোড হচ্ছে',
  'modelLoading.engineSetup': 'এই মডেলের প্রয়োজনীয় ইঞ্জিন সংস্করণ ইনস্টল হচ্ছে',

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
  'modelPanel.disconnect': 'সংযোগ বিচ্ছিন্ন করুন',
  'modelPanel.thinking': 'চিন্তা',
  'modelPanel.thinkingHint': 'উত্তর দেওয়ার আগে মডেলকে চিন্তা করতে দেয়। ধীর, তবে প্রায়ই ভালো।',
  'modelPanel.thinkingOn': 'চালু',
  'memorySaver.label': 'মেমরি সাশ্রয়',
  'memorySaver.compact': 'ছোট ব্যাচ',
  'memorySaver.compactHint':
    'ছোট ব্যাচে অস্থায়ী মেমরি কম লাগে। পুরো মডেলটি মেমরিতে থাকে এবং উত্তর পেতে বেশি সময় লাগতে পারে।',
  'memorySaver.hint':
    'SSD ব্যবহার করে মডেলের মেমরি এই সীমায় রাখে। মডেল একই থাকে, তবে উত্তর ধীরে আসে। মেমরি যত বেশি, উত্তর তত দ্রুত।',
  'memorySaver.imagesHint': 'ছবির জন্য ১০ GB প্রয়োজন।',
  'memorySaver.draftHint': 'প্রথমবার {size} ডাউনলোড হয়।',
  'memorySaver.dense':
    '৫, ১০ ও ১৫ জিবি বিকল্পের জন্য মিক্সচার-অব-এক্সপার্টস মডেল প্রয়োজন, যা প্রতিটি শব্দের জন্য তার ওয়েটের কেবল একটি অংশ ব্যবহার করে।',
  'memorySaver.incompatible':
    '৫, ১০ ও ১৫ জিবি বিকল্পের জন্য অ্যাডাপ্টার ছাড়া একটি সামঞ্জস্যপূর্ণ MLX মডেল প্রয়োজন।',
  'memorySaver.draft': 'খসড়া মডেল প্রস্তুত হচ্ছে…',
  'modelPanel.thinkingOff': 'বন্ধ',
  'modelPanel.context': 'কনটেক্সট',
  'modelPanel.contextHint': 'মডেল একবারে চ্যাটের কতটা দেখতে পায়। বেশি হলে মেমোরিও বেশি লাগে।',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'মডেলটি {loaded} টোকেন দিয়ে লোড করা হয়েছিল। আরও বড় কনটেক্সট ব্যবহার করতে এটি আবার লোড করুন।',
  'modelPanel.reload': 'আবার লোড করুন',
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
  'modelPanel.server': 'সার্ভার',
  'modelPanel.serverIntro':
    'এই মডেলটি অন্য একটি কম্পিউটারে চলে। আপনার বার্তা ও ফাইল নেটওয়ার্কের মাধ্যমে সেখানে যায়।',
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
  'engineSetup.installingIntroShipped': 'এতে একটু সময় লাগে, তবে শুধু প্রথমবার।',
  'engineSetup.stepTools': 'ইনস্টলার ডাউনলোড',
  'engineSetup.stepPython': 'Python ইনস্টল',
  'engineSetup.stepEngine': 'MLX ইঞ্জিন ইনস্টল',
  'engineSetup.stepVerify': 'ঠিকমতো চলছে কি না যাচাই',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio মডেল চালায় llama.cpp দিয়ে। সেটআপের সময় এই কম্পিউটারের গ্রাফিক্স কার্ডের উপযোগী সংস্করণটি অ্যাপের নিজের ফোল্ডারে ডাউনলোড হয়। এই কম্পিউটারের আর কিছুই বদলায় না।',
  'engineSetup.installingIntroLlama': 'এতে এক-দুই মিনিট লাগে এবং এটি একবারই করতে হয়।',
  'engineSetup.stepDownload': 'llama.cpp ডাউনলোড',
  'engineSetup.stepGraphics': 'গ্রাফিক্স কার্ড যাচাই',

  // Settings.
  'settings.title': 'সেটিংস',
  'settings.appearance': 'থিম',
  'settings.themeSystem': 'সিস্টেম',
  'settings.themeLight': 'লাইট',
  'settings.themeDark': 'ডার্ক',
  'settings.apiPort': 'লোকাল API পোর্ট',
  'settings.apiPortHint':
    'অন্য অ্যাপগুলো লোড করা মডেলে পৌঁছায় {url} ঠিকানায়। পরিবর্তনটি পরের বার মডেল লোড হলে কার্যকর হবে।',
  'settings.share': 'এই নেটওয়ার্কে শেয়ার করুন',
  'settings.shareHint':
    'এই নেটওয়ার্কের অন্য কম্পিউটারগুলোকে অ্যাক্সেস কী দিয়ে এখানে লোড করা মডেলের সাথে চ্যাট করতে দেয়। MonstarX Studio আগত সংযোগ গ্রহণ করতে পারবে কি না, macOS তা একবার জিজ্ঞাসা করতে পারে।',
  'settings.shareAddress': 'ঠিকানা',
  'settings.shareKey': 'অ্যাক্সেস কী',
  'settings.shareNewKey': 'নতুন কী তৈরি করুন',
  'settings.shareKeyHint':
    'অন্য কম্পিউটারের MonstarX Studio-তে, অথবা OpenAI API ব্যবহার করে এমন যেকোনো অ্যাপে ঠিকানা ও কী লিখুন। নতুন কী তৈরি করলে যেসব কম্পিউটারে পুরোনো কী ছিল, সেগুলো আর যুক্ত হতে পারবে না।',
  'settings.shareConnected': 'যুক্ত কম্পিউটার',
  'settings.engine': 'ইঞ্জিন',
  'settings.engineManaged': 'অ্যাপ নিজেই ইনস্টল ও পরিচালনা করে।',
  'settings.engineShipped': 'অ্যাপের সাথেই আসে।',
  'settings.engineCustom': 'আপনার এনভায়রনমেন্ট: {path}',
  'settings.engineInstalling': 'ইনস্টল হচ্ছে…',
  'settings.engineMissing': 'এখনো ইনস্টল করা হয়নি।',
  'settings.engineSetUp': 'ইঞ্জিন সেট আপ করুন',
  'settings.engineReinstall': 'আবার ইনস্টল করুন',
  'settings.engineUseBuiltIn': 'বিল্ট-ইন ইঞ্জিন ব্যবহার করুন',
  'settings.engineUseOwnPython': 'আমার নিজের Python ব্যবহার করুন',
  'settings.engineChooseAnotherPython': 'অন্য Python বেছে নিন',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'কোনো গ্রাফিক্স কার্ড পাওয়া যায়নি: মডেল প্রসেসরে চলে।',
  'settings.engineProcessorChosen': 'নিচের গ্রাফিক্স সেটিং অনুযায়ী মডেল প্রসেসরে চলে।',
  'settings.engineCheckAgain': 'আবার যাচাই করুন',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'গ্রাফিক্স',
  'settings.graphicsHint':
    'প্রতিটি ধরনের গ্রাফিক্স কার্ডের জন্য llama.cpp-এর আলাদা সংস্করণ আছে। “স্বয়ংক্রিয়” এই কম্পিউটারে ব্যবহারযোগ্য সবচেয়ে দ্রুতটি বেছে নেয়। পরিবর্তন করলে সেই সংস্করণটি ডাউনলোড হয়।',
  'settings.graphicsHintShipped':
    '“স্বয়ংক্রিয়” গ্রাফিক্স কার্ড থাকলে মডেল সেটিতে চালায়। “শুধু প্রসেসর” মডেলকে গ্রাফিক্স কার্ড থেকে দূরে রাখে।',
  'settings.graphicsAuto': 'স্বয়ংক্রিয়',
  'settings.graphicsCpu': 'শুধু প্রসেসর',
  'settings.modelsFolder': 'মডেল রাখার ফোল্ডার',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'ডাউনলোড করা মডেলগুলো {folder}-এ সংরক্ষিত হয়।',
  'settings.greeting': 'লোড হলে মডেল হ্যালো বলবে',
  'settings.greetingHint':
    'লোড হওয়া শেষ হতেই মডেল আপনাকে সম্ভাষণ জানায়। এতে মডেলটির ওয়ার্ম-আপও হয়ে যায়, তাই আপনার প্রথম বার্তার উত্তর দ্রুত আসে।',
  'settings.updates': 'আপডেট',
  'settings.updatesDisabled': 'অ্যাপ সোর্স থেকে চালানো হলে বন্ধ থাকে।',
  'settings.updatesAppStore': 'App Store MonstarX Studio-কে আপ টু ডেট রাখে।',
  'settings.updatesMicrosoftStore': 'Microsoft Store MonstarX Studio-কে আপ টু ডেট রাখে।',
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
  'settings.advanced': 'উন্নত',
  'settings.menuBar': 'মেনু বারে দেখান',
  'settings.menuBarHint':
    'মেনু বার থেকেই লোড করা মডেল, সেটি কত মেমোরি ব্যবহার করছে এবং কারা যুক্ত আছে তা দেখুন, আর মডেলটি আনলোড করুন। উইন্ডো বন্ধ করলেও MonstarX Studio সেখানে চলতে থাকে।',
  'settings.tray': 'সিস্টেম ট্রেতে দেখান',
  'settings.trayHint':
    'সিস্টেম ট্রে থেকেই লোড করা মডেল, সেটি কত মেমোরি ব্যবহার করছে এবং কারা যুক্ত আছে তা দেখুন, আর মডেলটি আনলোড করুন। উইন্ডো বন্ধ করলেও MonstarX Studio সেখানে চলতে থাকে।',
  'settings.openAtLogin': 'লগইন করলে খুলুন',
  'settings.openAtLoginHint': 'এই কম্পিউটারে লগইন করলে MonstarX Studio চালু হয়।',
  'settings.openAtLoginFromSource': 'ইনস্টল করা অ্যাপে উপলভ্য।',
  'settings.openAtLoginApproval':
    'আপনার অনুমতির অপেক্ষায়। সিস্টেম সেটিংসের জেনারেল › লগইন আইটেম অংশে MonstarX Studio চালু করুন।',
  'settings.openLoginItems': 'লগইন আইটেম খুলুন',
  'settings.openAtLoginInSystem':
    'সেটিংসের অ্যাপস › স্টার্টআপ অংশে চালু করলে, আপনি লগ ইন করার সময় Windows MonstarX Studio চালু করে।',
  'settings.openStartupApps': 'স্টার্টআপ সেটিংস খুলুন',
  'settings.startInMenuBar': 'মেনু বারে চালু করুন',
  'settings.startInMenuBarHint':
    'লগইন করলে MonstarX Studio কোনো উইন্ডো ছাড়াই চালু হয়। দরকার হলে মেনু বার থেকে উইন্ডোটি খুলুন।',
  'settings.startInTray': 'সিস্টেম ট্রেতে চালু করুন',
  'settings.startInTrayHint':
    'লগইন করলে MonstarX Studio কোনো উইন্ডো ছাড়াই চালু হয়। দরকার হলে সিস্টেম ট্রে থেকে উইন্ডোটি খুলুন।',
  'settings.startupModel': 'চালু হওয়ার সময় একটি মডেল লোড করুন',
  'settings.startupModelHint':
    'MonstarX Studio যতবার চালু হয়, ততবার সংরক্ষিত সেটিংস সহ এই মডেলটি লোড করে, যাতে এটি আপনার, অন্য অ্যাপের ও অন্য কম্পিউটারের জন্য প্রস্তুত থাকে।',
  'settings.startupModelNone': 'নেই',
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
  'about.privacy': 'গোপনীয়তা',
  'about.privacyValue': 'কোনো ডেটা সংগ্রহ করে না',
  'about.privacyPolicy': 'গোপনীয়তা নীতি',
  'about.responsibility':
    'শুধু পরীক্ষা-নিরীক্ষা ও গবেষণার জন্য তৈরি। আপনি যেসব মডেল চালান এবং সেগুলো দিয়ে যা করেন, তার দায় আপনার।',
  'about.readDisclaimer': 'দাবিত্যাগ পড়ুন',
  'about.responsibilityStore':
    'মডেলগুলো আপনার কম্পিউটারে চলে এবং ভুল করতে পারে। কোন মডেল চালাবেন তা আপনিই বেছে নেন, আর সেগুলোর উত্তর কীভাবে ব্যবহার করবেন, তার দায় আপনার।',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'শুধু পরীক্ষা-নিরীক্ষা ও গবেষণার জন্য। আপনি যেসব মডেল চালান, তার দায় আপনার।',
  'disclaimerNote.link': 'দাবিত্যাগ',
  'disclaimerNote.textStore': 'মডেল ভুল করতে পারে। গুরুত্বপূর্ণ তথ্য যাচাই করে নিন।',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'কোড কপি করুন',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'এই মডেলটি আর সেখানে নেই।',
  'model.issue.missing.hint': 'এটি সরানো বা মুছে ফেলা হয়েছে, অথবা এমন কোনো ড্রাইভে আছে যা সংযুক্ত নেই।',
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
  'model.issue.gguf.message': 'GGUF মডেল এখনো Mac-এ চলে না।',
  'model.issue.gguf.hint':
    'এগুলো Windows-এর জন্য MonstarX Studio-তে চলে। Mac-এ একটি MLX মডেল বেছে নিন।',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'এটি কোনো GGUF মডেল নয়।',
  'model.issue.notGguf.hint': '{reason} একটি .gguf ফাইল বেছে নিন।',
  'model.issue.chooseGguf.hint': 'মডেলের .gguf ফাইলটি বেছে নিন।',
  'model.issue.ggufFolder.message': 'এই ফোল্ডারে GGUF ফাইল আছে। এর বদলে সেগুলোর একটি খুলুন।',
  'model.issue.ggufIsAdapter.message': 'এই ফাইলটি একটি অ্যাডাপ্টার, মডেল নয়।',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'এটি যে মডেলের জন্য তৈরি সেটি বেছে নিন, তারপর “{button}” দিয়ে এই ফাইলটি যোগ করুন।',
  'model.issue.ggufIsProjector.message': 'এই ফাইলটি একটি মডেলের ছবির অংশ, মডেল নয়।',
  'model.issue.ggufIsProjector.hint':
    'মডেলের মূল .gguf ফাইলটি বেছে নিন। অ্যাপ এর পাশেই এই ফাইলটি খুঁজে নেয় এবং ছবির জন্য এটি ব্যবহার করে।',
  'model.issue.ggufNotFirstPart.message': 'এটি কয়েকটি ফাইলে ভাগ করা একটি মডেলের একটি অংশ।',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'প্রথম অংশটি বেছে নিন: {file}।',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'এই মডেলের একটি অংশ নেই: {file}।',
  'model.issue.ggufPartMissing.hint': 'এই মডেলটি {parts}টি ফাইলে ভাগ করা। সবগুলো একই ফোল্ডারে রাখুন।',
  'model.issue.mlxNeedsMac.message': 'এটি একটি MLX মডেল, যা শুধু Mac-এ চলে।',
  'model.issue.mlxNeedsMac.hint':
    'মডেলটির একটি GGUF সংস্করণ ডাউনলোড করুন, তারপর তার .gguf ফাইলটি বেছে নিন।',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'এই মডেলের জন্য এই কম্পিউটারের মেমোরির বেশির ভাগই লাগবে ({limit}-এর মধ্যে {size})।',
  'model.issue.memoryTooLargeSystem.message':
    'এই মডেলটি এই কম্পিউটারের মেমোরির চেয়ে বড় ({limit}-এর মধ্যে {size})।',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'এই মডেলটি গ্রাফিক্স কার্ডের মেমোরির চেয়ে বড় ({limit}-এর মধ্যে {size})।',
  'model.issue.memoryPartial.hint':
    'এর একটি অংশ প্রসেসরে চলবে, যা তুলনায় ধীর। আরও ছোট কোয়ান্টাইজেশন দ্রুত চলবে।',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'এটি একটি PyTorch (PEFT) অ্যাডাপ্টার, MLX অ্যাডাপ্টার নয়।',
  'adapter.issue.pytorch.hint': 'MLX মডেলের জন্য mlx-lm দিয়ে প্রশিক্ষিত বা রূপান্তরিত অ্যাডাপ্টার লাগে।',
  'adapter.issue.notAnAdapter.message': 'এই ফোল্ডারটি MLX অ্যাডাপ্টার নয়।',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'অ্যাডাপ্টার ফোল্ডারে {weights} ও {config} থাকে।',
  'adapter.issue.unreadable': 'অ্যাডাপ্টারটি পড়া যায়নি।',
  'adapter.issue.wrongModel.message': 'এই অ্যাডাপ্টারটি {model} নয়, অন্য একটি মডেলের জন্য তৈরি।',
  'adapter.issue.wrongModel.hint': 'এটি যে {total}টি লেয়ার বদলায়, তার মধ্যে {missing}টি এই মডেলে নেই।',
  'adapter.issue.notGgufAdapter.message': 'এই ফাইলটি GGUF অ্যাডাপ্টার নয়।',
  'adapter.issue.notGgufAdapter.hint':
    'GGUF মডেলের জন্য GGUF-এ রূপান্তর করা LoRA অ্যাডাপ্টার লাগে, যেমন convert_lora_to_gguf.py দিয়ে।',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'এটি {adapter} আর্কিটেকচারের জন্য তৈরি, কিন্তু এই মডেলের আর্কিটেকচার {model}।',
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'এই মডেলের পাশে থাকা ছবির ফাইলটি এর সাথে মেলে না।',
  'engine.error.projector.hint':
    'মডেলের ফোল্ডারে থাকা mmproj ফাইলটি এই মডেলের জন্য তৈরি ফাইল দিয়ে বদলে দিন, অথবা ছবি ছাড়া মডেলটি লোড করতে ফাইলটি সরিয়ে দিন।',
  'engine.error.adapter.message': 'অ্যাডাপ্টারটি এই মডেলের সাথে মেলে না।',
  'engine.error.adapter.hint': 'এই মডেলের জন্য তৈরি একটি অ্যাডাপ্টার বেছে নিন।',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'ডাউনলোড থেমে গেছে।',
  'library.error.network.hint':
    'ইন্টারনেট সংযোগ দেখে নিন, তারপর “আবার চেষ্টা করুন”-এ ক্লিক করুন। যেখানে থেমেছিল, সেখান থেকেই ডাউনলোড আবার চলবে।',
  'library.error.damaged.message': 'ডাউনলোড করা একটি ফাইল নষ্ট ছিল।',
  'library.error.damaged.hint': 'ফাইলটি আবার ডাউনলোড করতে “আবার চেষ্টা করুন”-এ ক্লিক করুন।',
  'library.error.unavailable.message': 'Hugging Face-এ এই মডেলটি আর পাওয়া যায় না।',
  'library.error.unavailable.hint':
    'হয়তো এটি সরিয়ে নেওয়া হয়েছে বা প্রাইভেট করা হয়েছে। অ্যাপের নতুন কোনো সংস্করণে এটি আবার তালিকায় আসতে পারে।',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'যথেষ্ট খালি জায়গা নেই।',
  'library.error.diskFull.hint':
    'এই ডাউনলোডের জন্য আরও {size} দরকার, কিন্তু খালি আছে {free}। জায়গা খালি করুন অথবা মডেল রাখার জন্য অন্য একটি ফোল্ডার বেছে নিন, তারপর “আবার চেষ্টা করুন”-এ ক্লিক করুন।',
  'library.error.diskFullNow.hint':
    'ডাউনলোডের সময় ডিস্ক ভরে গেছে। জায়গা খালি করুন, তারপর “আবার চেষ্টা করুন”-এ ক্লিক করুন।',
  'library.error.folder.message': 'মডেল রাখার ফোল্ডারে লেখা যাচ্ছে না।',
  'library.error.folder.hint':
    'মডেল রাখার জন্য অন্য একটি ফোল্ডার বেছে নিন, তারপর “আবার চেষ্টা করুন”-এ ক্লিক করুন।',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'মডেল রাখার ফোল্ডারে এই নামে আগে থেকেই একটি ফোল্ডার আছে।',
  'library.error.exists.hint': '{folder} সরিয়ে নিন বা এর নাম বদলান, তারপর “আবার চেষ্টা করুন”-এ ক্লিক করুন।',
  'library.error.notInFolder': 'এখান থেকে শুধু মডেল রাখার ফোল্ডারে থাকা মডেলই মোছা যায়।',
  'library.error.inUse': 'এই মডেলটি লোড করা আছে। মোছার আগে এটি আনলোড করুন।',
  'library.error.busy': 'মডেল রাখার ফোল্ডার বদলানোর আগে ডাউনলোড শেষ হওয়া পর্যন্ত অপেক্ষা করুন।',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'একটি ঠিকানা লিখুন, যেমন 192.168.1.20 বা studio.local:8090।',
  'network.error.unreachable':
    '{address} থেকে কোনো সাড়া পাওয়া যায়নি। ঠিকানাটি যাচাই করুন, আর দেখে নিন অন্য কম্পিউটারটি চালু আছে, এই নেটওয়ার্কে যুক্ত আছে এবং শেয়ার করছে কি না।',
  'network.error.keyNeeded': 'এই সার্ভারে একটি অ্যাক্সেস কী লাগে।',
  'network.error.keyRefused': 'সার্ভারটি অ্যাক্সেস কী গ্রহণ করেনি।',
  'network.error.notModelServer': '{address} থেকে সাড়া এসেছে, কিন্তু এটি কোনো মডেল সার্ভার নয়।',
  'network.error.noModels': 'এই সার্ভারে চ্যাট করার মতো কোনো মডেল নেই।',
  'network.error.modelGone': 'সার্ভারে ওই মডেলটি আর পাওয়া যায় না।',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} সাড়া দেওয়া বন্ধ করে দিয়েছে।',
  'network.error.lostHint':
    'অন্য কম্পিউটারটি চালু আছে ও এই নেটওয়ার্কে যুক্ত আছে কি না দেখে নিন, তারপর আবার চেষ্টা করুন।',
  'network.error.shareFailed': 'পোর্ট {port}-এ শেয়ারিং চালু করা যায়নি।',
  'network.error.shareFailedHint':
    'হয়তো অন্য কোনো অ্যাপ ওই পোর্টটি ব্যবহার করছে। সেটি বন্ধ করুন, তারপর শেয়ারিং বন্ধ করে আবার চালু করুন।',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'ওই ফোল্ডারটি এই অ্যাপে বেছে নেওয়া হয়নি।',

  // The system file dialogs.
  'dialog.choosePython.title': 'একটি Python ইন্টারপ্রেটার বেছে নিন',
  'dialog.choosePython.message': 'যে এনভায়রনমেন্টে mlx-lm ইনস্টল করা আছে তার python ফাইলটি বেছে নিন।',
  'dialog.choosePython.button': 'এই Python ব্যবহার করুন',
  'dialog.chooseModel.title': 'মডেলের ফোল্ডার বেছে নিন',
  'dialog.chooseModel.button': 'মডেল বেছে নিন',
  'dialog.chooseGguf.title': 'একটি GGUF মডেল ফাইল বেছে নিন',
  'dialog.chooseAdapter.title': 'অ্যাডাপ্টারের ফোল্ডার বেছে নিন',
  'dialog.chooseGgufAdapter.title': 'একটি GGUF অ্যাডাপ্টার ফাইল বেছে নিন',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF মডেল',
  'dialog.chooseAdapter.button': 'অ্যাডাপ্টার বেছে নিন',
  'dialog.chooseModelsFolder.title': 'ডাউনলোড করা মডেল কোথায় রাখা হবে তা বেছে নিন',
  'dialog.chooseModelsFolder.button': 'এই ফোল্ডার ব্যবহার করুন',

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

  'tray.unload': 'মডেল আনলোড করুন',
  'tray.stopLoading': 'লোড করা থামান',
  'tray.load': 'মডেল লোড করুন',
  'tray.noModels': 'এখনো কোনো মডেল নেই',
  'tray.allModels': 'সব মডেল…',
  'tray.share': 'এই নেটওয়ার্কে শেয়ার করুন',
  'tray.open': '{app} খুলুন',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'ন্যূনতম',
  'reasoning.effort.low': 'কম',
  'reasoning.effort.medium': 'মাঝারি',
  'reasoning.effort.high': 'বেশি',
  'reasoning.effort.xhigh': 'খুব বেশি',
  'reasoning.effort.max': 'সর্বোচ্চ',

  // Chats in which the model works as an agent.
  'agent.pill': 'এজেন্ট',
  'agent.menuTitle': 'কাজটি মডেলকে করতে দিন',
  'agent.menuBody':
    'আপনার বেছে নেওয়া ফোল্ডারে এটি ফাইল পড়ে, লেখে ও গুছিয়ে রাখে, কমান্ড চালায় এবং আপনার কানেক্টরগুলো ব্যবহার করে।',
  'agent.chooseFolder': 'ফোল্ডার বেছে নিন…',
  'agent.newFolder': 'খালি ফোল্ডার দিয়ে শুরু করুন',
  'agent.recentFolders': 'সাম্প্রতিক ফোল্ডার',
  'agent.connectors': 'কানেক্টর…',
  'agent.turnOff': 'এজেন্ট বন্ধ করুন',
  'agent.noTools':
    '{model} টুল ব্যবহার করতে পারে না, তাই এজেন্ট হিসেবে কাজ করতে পারে না। টুল ব্যবহার করতে পারে এমন একটি মডেল বেছে নিন।',
  'agent.mode.label': 'এজেন্ট কখন জিজ্ঞাসা করবে',
  'agent.mode.ask': 'আগে জিজ্ঞাসা করবে',
  'agent.mode.askHint': 'প্রতিটি পরিবর্তন ও কমান্ড কার্যকর হওয়ার আগে আপনি তা দেখেন ও অনুমতি দেন।',
  'agent.mode.auto': 'নিজে থেকে কাজ করবে',
  'agent.mode.autoHint':
    'জিজ্ঞাসা না করেই ফোল্ডারে ফাইল বদলায় ও কমান্ড চালায়। এর বাইরে যায় এমন যেকোনো কিছুর আগে জিজ্ঞাসা করে।',
  'agent.mode.autoHintCommands': 'জিজ্ঞাসা না করেই ফোল্ডারে ফাইল বদলায়। প্রতিটি কমান্ডের আগে জিজ্ঞাসা করে।',
  'agent.empty.title': 'কী কাজ করতে হবে?',
  'agent.empty.body':
    '{model} “{folder}”-এ কাজ করছে। আপনি প্রতিটি ধাপ দেখতে পান এবং এটি যা বদলায় তা আগের অবস্থায় ফেরাতে পারেন।',
  'agent.empty.context': 'এই মডেলে এখন {count} টোকেনের জায়গা আছে। জায়গা বেশি হলে এজেন্ট আরও ভালো কাজ করে।',
  'agent.empty.raise': '{count} ব্যবহার করুন',
  'agent.sentTo': 'ফোল্ডারে এটি যা পড়ে তা {place}-এ পাঠানো হয়, যেখানে এই মডেলটি চলে।',
  'agent.placeholder': 'কী করতে হবে লিখুন',
  'agent.contextHint':
    '{limit} টোকেনের মধ্যে {used} ব্যবহৃত হচ্ছে। চ্যাট কনটেক্সটের চেয়ে বড় হয়ে গেলে এর আগের অংশগুলো সংক্ষেপ করা হয়।',
  'agent.step.read': 'পড়া',
  'agent.step.list': 'তালিকা',
  'agent.step.search': 'খোঁজা',
  'agent.step.write': 'লেখা',
  'agent.step.edit': 'সম্পাদনা',
  'agent.step.move': 'সরানো',
  'agent.step.delete': 'মোছা',
  'agent.step.folder': 'নতুন ফোল্ডার',
  'agent.step.sum': 'হিসাব',
  'agent.step.command': 'চালানো',
  'agent.status.preparing': 'লেখা হচ্ছে',
  'agent.status.asking': 'আপনার অপেক্ষায়',
  'agent.status.running': 'চলছে',
  'agent.status.done': 'সম্পন্ন',
  'agent.status.failed': 'ব্যর্থ',
  'agent.status.refused': 'অনুমতি দেওয়া হয়নি',
  'agent.status.stopped': 'থামানো হয়েছে',
  'agent.step.noOutput': 'কোনো আউটপুট নেই',
  'agent.step.notShown': 'বিষয়বস্তু দেখানো হচ্ছে না: এটি টেক্সট নয়, অথবা খুব বড়।',
  'agent.writing': 'পরের ধাপ লেখা হচ্ছে, {count} টোকেন',
  'agent.compacted': 'জায়গা করতে এই চ্যাটের আগের অংশগুলো সংক্ষেপ করা হয়েছে।',
  'agent.ask.change': 'এই পরিবর্তনের অনুমতি দেবেন?',
  'agent.ask.command': 'এই কমান্ড চালানোর অনুমতি দেবেন?',
  'agent.ask.connector': '{connector} ব্যবহারের অনুমতি দেবেন?',
  'agent.ask.reachFolder': 'এটি শুধু এই ফোল্ডারের ফাইল বদলাতে পারে, আর ইন্টারনেট ব্যবহার করতে পারে না।',
  'agent.ask.reachInternet': 'এটি ইন্টারনেট ব্যবহার করে, আর শুধু এই ফোল্ডারের ফাইল বদলাতে পারে।',
  'agent.ask.reachAll': 'এই কম্পিউটারে আপনার নাগালে যা কিছু আছে, তার সবই এরও নাগালে।',
  'agent.ask.gitHook':
    'Git এই ফাইলটি নিজে থেকেই চালায়, যেমন আপনি commit করলে। এটি কী করে তা জানলে তবেই অনুমতি দিন।',
  'agent.ask.allow': 'অনুমতি দিন',
  'agent.ask.always': 'এই চ্যাটে সবসময়',
  'agent.ask.alwaysChanges': 'এই চ্যাটের বাকি সময় এই ফোল্ডারে ফাইলের সব পরিবর্তনের অনুমতি দেয়',
  'agent.ask.alwaysCommands':
    'এই চ্যাটের বাকি সময় এমন সব কমান্ডের অনুমতি দেয়, যেগুলোর নাগাল এটির চেয়ে বেশি নয়',
  'agent.ask.alwaysThis': 'এই চ্যাটের বাকি সময় শুধু ঠিক এই কাজটির অনুমতি দেয়',
  'agent.ask.alwaysTool': 'এই চ্যাটের বাকি সময় এই টুলটির অনুমতি দেয়, যা-ই করতে বলা হোক না কেন',
  'agent.ask.no': 'অনুমতি দেবেন না',
  'agent.changed': 'বদলানো ফাইল: {count}',
  'agent.undo': 'আগের অবস্থায় ফেরান',
  'agent.undone': 'ফাইলগুলো আগের অবস্থায় ফেরানো হয়েছে',
  'agent.undoSkipped': 'এগুলো যেমন আছে তেমনই রাখা হয়েছে, কারণ এরপর এগুলো আবার বদলেছে: {files}',
  'agent.replaced.trash': 'আগে যা ছিল তা এখন ট্র্যাশে আছে: {name}',
  'agent.replaced.recycleBin': 'আগে যা ছিল তা এখন রিসাইকল বিনে আছে: {name}',
  'agent.replaced.folder': 'আগে যা ছিল তা এখন {name} ফোল্ডারে আছে',
  'agent.undoPartial': 'কিছু ফাইলের কপি রাখা যায়নি, তাই সবকিছু আগের অবস্থায় ফেরানো যাবে না।',
  'agent.undoFirst': 'প্রথমে এই উত্তরে বদলানো ফাইলগুলো আগের অবস্থায় ফেরান, অথবা নতুন বার্তা লিখুন।',
  'agent.notify.asking': 'এজেন্টের আপনার অনুমতি দরকার',
  'agent.notify.done': 'এজেন্টের কাজ শেষ',
  'agent.error.folderTooWide':
    'এজেন্ট এই ফোল্ডারে কাজ করতে পারে না, কারণ এতে সিস্টেম ফাইল, গোপন কী অথবা আপনার সবকিছু আছে। এমন ফোল্ডার বেছে নিন যাতে শুধু এজেন্টের যা দরকার তা-ই আছে।',
  'agent.error.folderGone': 'এই ফোল্ডারটি আর নেই: {folder}',
  'agent.error.busy': 'এজেন্ট এখনো এই চ্যাটে কাজ করছে।',
  'agent.error.nothingToUndo': 'আগের অবস্থায় ফেরানোর মতো আর কিছু নেই।',
  'agent.undoneFolder': 'ফেরানো পরিবর্তন {time}',
  'agent.error.ended': 'এজেন্ট হঠাৎ থেমে গেছে। চালিয়ে যেতে একটি বার্তা পাঠান।',
  'dialog.chooseAgentFolder.title': 'এজেন্ট যে ফোল্ডারে কাজ করবে তা বেছে নিন',
  'dialog.startProgram.title': 'এজেন্টের জন্য এই প্রোগ্রামটি চালু করবেন?',
  'dialog.startProgram.body':
    'কোনো এজেন্ট কাজ করলেই এটি চালু হয়, আর এই কম্পিউটারে আপনি যা যা করতে পারেন তার সবই করতে পারে। এটি কী তা জানা থাকলেই কেবল এগিয়ে যান।',
  'dialog.startProgram.button': 'চালু করুন',
  'connectors.title': 'কানেক্টর',
  'connectors.hint':
    'যেসব সেবা ও প্রোগ্রাম এজেন্টকে আরও টুল দেয়, যেমন আপনার নোট, ক্যালেন্ডার বা কোড হোস্ট। MCP (Model Context Protocol) সমর্থন করে এমন যেকোনোটি চলবে।',
  'connectors.add': 'যোগ করুন…',
  'connectors.tools': 'টুল: {count}',
  'connectors.connecting': 'সংযোগ করা হচ্ছে…',
  'connectors.needsSignIn': 'আপনাকে সাইন ইন করতে হবে।',
  'connectors.signIn': 'সাইন ইন করুন…',
  'connectors.finishInBrowser': 'আপনার ব্রাউজারে সাইন ইন শেষ করুন।',
  'connectors.check': 'আবার যাচাই করুন',
  'connectors.edit': '{name} সম্পাদনা করুন',
  'connectors.remove': 'সরান',
  'connectors.addTitle': 'কানেক্টর যোগ করুন',
  'connectors.editTitle': 'কানেক্টর সম্পাদনা করুন',
  'connectors.name': 'নাম',
  'connectors.kind': 'ধরন',
  'connectors.web': 'ওয়েবের সেবা',
  'connectors.program': 'এই কম্পিউটারের প্রোগ্রাম',
  'connectors.address': 'ঠিকানা',
  'connectors.command': 'কমান্ড',
  'connectors.commandHint': 'টার্মিনালে যেভাবে লিখতেন, সেভাবেই লিখুন।',
  'connectors.keys': 'কীগুলো',
  'connectors.keysHintWeb':
    'শুধু সেবাটি চাইলে দিন: এগুলো হেডার হিসেবে পাঠানো হয়। যে সেবার নিজস্ব সাইন-ইন আছে, সেটি এর বদলে আপনার ব্রাউজারে খোলে। কীগুলো এনক্রিপ্ট করে রাখা হয়।',
  'connectors.keysHintProgram':
    'শুধু প্রোগ্রামটি চাইলে দিন: এগুলো এনভায়রনমেন্ট ভ্যারিয়েবল হিসেবে সেটিকে দেওয়া হয়। কীগুলো এনক্রিপ্ট করে রাখা হয়।',
  'connectors.addKey': 'কী যোগ করুন',
  'connectors.keyName': 'কী-এর নাম',
  'connectors.keyValue': 'মান',
  'connectors.keySaved': 'সংরক্ষিত',
  'connectors.removeKey': '{name} সরান',
  'connectors.trustWeb':
    'এজেন্ট যা পড়ে তা এই সেবায় পাঠাতে পারে। শুধু এমন সেবা যোগ করুন যেগুলোকে আপনি বিশ্বাস করেন।',
  'connectors.trustProgram':
    'এই কম্পিউটারে আপনি যা যা করতে পারেন, প্রোগ্রামটিও তার সবই করতে পারে। শুধু এমন প্রোগ্রাম যোগ করুন যেগুলোকে আপনি বিশ্বাস করেন।',
  'connectors.save': 'সংরক্ষণ করুন',
  'connectors.error.name': 'কানেক্টরটির একটি নাম দিন।',
  'connectors.error.address': 'https:// দিয়ে শুরু হওয়া সম্পূর্ণ ঠিকানা লিখুন।',
  'connectors.error.program': 'যে কমান্ড প্রোগ্রামটি চালু করে সেটি লিখুন।',
  'connectors.error.secret':
    '“{name}” ব্যবহার করা যাবে না। এর নাম বা মানের মধ্যে স্পেস বা লাইন ব্রেক আছে কি না দেখুন।',
  'connectors.error.timeout': 'সময়মতো সাড়া পাওয়া যায়নি।',
}
