import type { Messages } from '..'

/** Tamil. */
export const ta: Messages = {
  'router.review': 'மற்ற மாதிரியைக் கொண்டு சரிபார்க்கவும்',
  'router.reviewPrompt':
    'இந்தப் பதிலைச் சரிபார்க்கவும். பிழைகள் இருந்தால் சுட்டிக்காட்டி மேம்பாடுகளைப் பரிந்துரைக்கவும்.',
  'router.needKey': 'உங்கள் OpenRouter API விசையை இணைக்கவும்',
  'router.getKey': 'API விசையைப் பெறவும்',
  'router.notice':
    'உங்கள் செய்திகளும் இணைப்புகளும் OpenRouter மற்றும் மாதிரி வழங்குநருக்கு அனுப்பப்படும். உங்கள் OpenRouter கட்டணங்கள் பொருந்தும்.',
  'router.search': 'மாதிரி அல்லது வழங்குநரைத் தேடவும்',
  'router.free': 'இலவசம்',
  'router.noMatches': 'இந்த வடிகட்டிகளுக்குப் பொருந்தும் மாதிரிகள் இல்லை.',
  'router.compare': 'உள்ளூர் மாதிரியுடன் ஒப்பிடுக',
  'router.chooseLocal': 'ஒப்பிட உள்ளூர் மாதிரியை ஏற்றவும்.',
  'router.loadLocal': 'ஒப்பீட்டைத் தொடர {model} மாதிரியை ஏற்றவும்.',
  'router.pairedHint':
    'ஒவ்வொரு செய்திக்கும் இரண்டு மாதிரிகளும் பதிலளிக்கும். அடுத்த கேள்விகளில் ஒவ்வொரு மாதிரியும் தனது முந்தைய பதில்களை மட்டுமே பார்க்கும்.',
  'router.follow': 'இந்த மாதிரியுடன் தொடர்க',
  'router.context': '{count} சூழல் டோக்கன்கள்',
  'router.rates': 'பத்து லட்சம் டோக்கன்களுக்கு உள்ளீடு {input} · வெளியீடு {output}',
  'router.catalogError': 'உங்கள் மாதிரிகளை OpenRouter பட்டியலிட முடியவில்லை.',
  'router.keyStorage': 'இந்தக் கணினியில் பாதுகாப்பான விசைச் சேமிப்பகம் கிடைக்கவில்லை.',
  'router.unavailable': 'இந்த விசையால் இனி இந்த மாதிரியை அணுக முடியாது.',
  'router.interrupted': 'வழங்குநர் பதிலை இடையில் நிறுத்தினார்.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'தொடங்கும் முன்',
  'welcome.intro':
    'MonstarX Studio உங்கள் சொந்தக் கணினியிலேயே AI மாடல்களை இயக்குகிறது. தயவுசெய்து முதலில் இதைப் படிக்கவும்.',
  'welcome.pointResearch': 'இது பரிசோதனைக்கும் ஆராய்ச்சிக்கும் மட்டுமே உருவாக்கப்பட்டது.',
  'welcome.pointResponsibility':
    'இதில் எந்த மாடலும் இல்லை. எதை ஏற்றுவது என்பதை நீங்களே தேர்ந்தெடுக்கிறீர்கள்; நீங்கள் இயக்கும் மாடல்களுக்கும், அவற்றின் வெளியீட்டைக் கொண்டு நீங்கள் செய்பவற்றுக்கும் நீங்களே பொறுப்பு.',
  'welcome.pointAbliterated':
    'abliterated அல்லது uncensored என்று அடிக்கடி அழைக்கப்படும் சில மாடல்களில், அவற்றின் பாதுகாப்பு நடத்தை நீக்கப்பட்டுள்ளது. அத்தகைய மாடலை இயக்கினால், அதை முழுக்க முழுக்க உங்கள் சொந்தப் பொறுப்பிலேயே செய்கிறீர்கள்.',
  'welcome.pointLiability':
    'இந்த மென்பொருள் எந்த உத்தரவாதமும் இன்றி, உள்ளது உள்ளபடியே வழங்கப்படுகிறது. இது பயன்படுத்தப்படும் விதத்திற்கு நாங்கள் எந்தப் பொறுப்பையும் ஏற்பதில்லை.',
  'welcome.acceptance': 'தொடர்வதன் மூலம், முழுப் பொறுப்புத் துறப்பையும் ஏற்கிறீர்கள்.',
  'welcome.readDisclaimer': 'முழுப் பொறுப்புத் துறப்பைப் படி',
  'welcome.backToSummary': 'சுருக்கத்திற்குத் திரும்பு',
  'welcome.englishOnly': 'முழுப் பொறுப்புத் துறப்பு ஆங்கிலத்தில் உள்ளது.',
  'welcome.accept': 'புரிந்துகொண்டேன்',
  'welcome.quit': 'வெளியேறு',
  'welcomeStore.title': 'MonstarX Studio-க்கு வரவேற்கிறோம்',
  'welcomeStore.intro': 'உங்கள் கணினியிலேயே இயங்கும் சக்திவாய்ந்த AI மாடல்கள்.',
  'welcomeStore.pointOffline':
    'ஆஃப்லைனில் இயங்கும். விமானத்தில், ரயிலில், எங்கிருந்தாலும்: மாடல் உங்கள் கணினியில் வந்துவிட்டால், இணைய இணைப்பே தேவையில்லை.',
  'welcomeStore.pointFree': 'உள்ளூர் அரட்டை இலவசம். கணக்கோ டோக்கன் கட்டணமோ தேவையில்லை.',
  'welcomeStore.pointPrivate': 'உள்ளூர் அரட்டையில் உங்கள் செய்திகளும் கோப்புகளும் இந்தக் கணினியிலேயே இருக்கும்.',
  'welcomeStore.pointCareful':
    'எல்லா AI கருவிகளையும் போலவே, மாடல்களும் தவறு செய்யக்கூடும்; எனவே முக்கியமான எதையும் சரிபார்த்துக்கொள்ளுங்கள். செயலியிலிருந்தே ஒரு பதிலைப் புகாரளிக்கலாம்.',
  'welcomeStore.start': 'தொடங்கு',

  // The language list.
  'language.label': 'மொழி',
  'language.choose': 'மொழியைத் தேர்ந்தெடுக்கவும்',
  'language.search': 'மொழிகளைத் தேடு',
  'language.system': 'இந்தச் சாதனத்தைப் போலவே',
  'language.systemDetail': 'தற்போது {language}',
  'language.noMatch': '“{query}” என்பதற்குப் பொருந்தும் மொழி எதுவும் இல்லை.',

  // Small controls used everywhere.
  'common.close': 'மூடு',
  'common.cancel': 'ரத்துசெய்',
  'common.copy': 'நகலெடு',
  'common.copied': 'நகலெடுக்கப்பட்டது',
  'common.copyDetails': 'விவரங்களை நகலெடு',
  'common.memoryInUse': '{size} நினைவகத்தைப் பயன்படுத்துகிறது',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'இந்தக் கணினியில் இன்னும் இயங்காது',
  'unsupported.body':
    'MonstarX Studio, Apple silicon கொண்ட Mac-இல் MLX மூலமும், Windows-இல் llama.cpp மூலமும் மாடல்களை இயக்குகிறது. இந்தக் கணினியில் அவற்றை இயக்க முடியாது.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'அரட்டைகள்',
  'sidebar.show': 'பக்கப்பட்டியைக் காட்டு',
  'sidebar.hide': 'பக்கப்பட்டியை மறை',
  'sidebar.newChat': 'புதிய அரட்டை',
  'sidebar.empty': 'உங்கள் அரட்டைகள் இங்கே தோன்றும்.',
  'sidebar.groupToday': 'இன்று',
  'sidebar.groupYesterday': 'நேற்று',
  'sidebar.groupPrevious7Days': 'முந்தைய 7 நாட்கள்',
  'sidebar.groupPrevious30Days': 'முந்தைய 30 நாட்கள்',
  'sidebar.groupOlder': 'பழையவை',
  'sidebar.untitledChat': 'புதிய அரட்டை',
  'sidebar.deleteChat': 'அரட்டையை நீக்கு',
  'sidebar.confirmDelete': 'நீக்கு',
  'sidebar.models': 'மாடல்கள்',
  'sidebar.settings': 'அமைப்புகள்',
  'sidebar.updateAvailable': 'புதுப்பிப்பு உள்ளது',
  'sidebar.updateReady': 'புதுப்பிப்பு தயார்',
  'sidebar.updateVersion': 'பதிப்பு {version}',
  'sidebar.updateDownload': 'பதிவிறக்கு',
  'sidebar.updateRestart': 'மீண்டும் தொடங்கு',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'மாடல் அமைப்புகளைக் காட்டு',
  'topBar.hideModelSettings': 'மாடல் அமைப்புகளை மறை',
  'topBar.modelReady': '{model} · தயார் · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · தயார் · {host}-இல்',
  'topBar.modelLoading': '{model} ஏற்றப்படுகிறது',
  'topBar.modelFailed': '{model} ஏற்றப்படவில்லை',
  'topBar.noModel': 'எந்த மாடலும் ஏற்றப்படவில்லை',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'நீங்கள் தயாரானதும் தொடங்கலாம்',
  'conversation.emptyBody': '{model} ஏற்றப்பட்டு, முழுவதும் இந்தக் கணினியிலேயே இயங்குகிறது.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} {host}-இல் இயங்குகிறது. உங்கள் செய்திகள் நெட்வொர்க் வழியாக அங்கு செல்லும்.',
  'conversation.emptyBodyWithAdapter':
    '{adapter} உடன் {model} ஏற்றப்பட்டு, முழுவதும் இந்தக் கணினியிலேயே இயங்குகிறது.',
  'conversation.scrollToLatest': 'சமீபத்திய செய்திக்குச் செல்',
  'conversation.loadingModel': '{model} ஏற்றப்படுகிறது…',
  'conversation.showLoading': 'காட்டு',
  'conversation.noModel': 'இந்த அரட்டையைத் தொடர ஒரு மாடலை ஏற்றவும்.',
  'conversation.chooseModel': 'மாடலைத் தேர்ந்தெடு',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'திருத்தி மீண்டும் அனுப்பு',
  'message.editField': 'செய்தியைத் திருத்து',
  'message.sendEdit': 'அனுப்பு',
  'message.retry': 'மீண்டும் முயல்',
  'report.open': 'இந்தப் பதிலைப் புகாரளி',
  'report.title': 'இந்தப் பதிலைப் புகாரளிக்கவும்',
  'report.intro':
    'ஒரு பதில் தீங்கு விளைவிப்பதாகவோ புண்படுத்துவதாகவோ இருந்தால், தயவுசெய்து எங்களுக்குத் தெரியப்படுத்தவும். உங்கள் மின்னஞ்சல் செயலி, {email} முகவரிக்கான புகாருடன் திறக்கும்; நீங்களே அனுப்பும் வரை எதுவும் அனுப்பப்படாது.',
  'report.contents':
    'புகாரில் பதில், மாடலின் பெயர், செயலியின் பதிப்பு ஆகியவை இருக்கும். உங்கள் செய்தி சேர்க்கப்படாது; அது உதவும் என்றால் அதைச் சேர்க்கவும்.',
  'report.prompt': 'இந்தப் பதிலில் என்ன தவறு இருந்தது?',
  'report.send': 'மின்னஞ்சலைத் திற',
  'report.copy': 'புகாரை நகலெடு',
  'message.waiting': 'மாடலுக்காகக் காத்திருக்கிறது',
  'message.reading': 'அரட்டை படிக்கப்படுகிறது, {total} டோக்கன்களில் {processed}',
  'message.thinking': 'சிந்திக்கிறது',
  'message.thinkingFor': '{duration} ஆகச் சிந்திக்கிறது',
  'message.thoughts': 'சிந்தனைகள்',
  'message.thoughtFor': '{duration} சிந்தித்தது',
  'message.stopped': 'நிறுத்தப்பட்டது',
  'message.lengthLimit': 'பதில் நீள வரம்பை எட்டியது',
  'message.continue': 'தொடரவும்',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'நீளமான பதில்களுக்கு, மாடல் பேனலில் “{setting}” என்பதை அதிகரிக்கவும்.',
  'message.speed': '{rate} டோக்கன்/வினாடி',
  'message.timeToFirstToken': 'முதல் டோக்கனுக்கு {duration}',
  'message.replyTokens': '{count} டோக்கன்கள்',
  'message.promptTokens':
    'ப்ராம்ப்ட்: {prompt} டோக்கன்கள், அவற்றில் {cached} முந்தைய சுற்றிலிருந்து மீண்டும் பயன்படுத்தப்பட்டன',

  // The composer: where messages are written.
  'composer.label': 'செய்தி',
  'composer.placeholder': 'எதையும் கேளுங்கள்',
  'composer.send': 'அனுப்பு',
  'composer.stop': 'நிறுத்து (Esc)',
  'composer.busyElsewhere': 'மற்றொரு அரட்டைக்கு இன்னும் பதில் வந்துகொண்டிருக்கிறது',
  'composer.modelHint': '{model}. மாடல் அமைப்புகளுக்குக் கிளிக் செய்யவும்.',
  'composer.modelHintWithAdapter': '{adapter} அடாப்டருடன் {model}. மாடல் அமைப்புகளுக்குக் கிளிக் செய்யவும்.',
  'composer.thinking': 'சிந்தனை',
  'composer.thinkingOff': 'சிந்தனை ஆஃப்',
  'composer.thinkingEffort': 'சிந்தனை · {effort}',
  'composer.thinkingHint': 'பதிலளிக்கும் முன் மாடலைச் சிந்திக்க விடு',
  'composer.thinkingChoiceOff': 'ஆஃப்',
  'composer.contextHint':
    '{limit} டோக்கன்களில் {used} பயன்பாட்டில் உள்ளன. அரட்டை சூழலை விடப் பெரிதாகும்போது, அதன் மிகப் பழைய செய்திகள் விடுபடும்.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'இணைக்கப்பட்ட கோப்புகள் சுமார் {count} டோக்கன்களைப் பயன்படுத்துகின்றன.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'கோப்புகளை இணை',
  'composer.dropFiles': 'இணைக்க, கோப்புகளை இங்கே விடவும்',
  'composer.removeFile': '{name}-ஐ அகற்று',
  'composer.readingFile': 'படிக்கப்படுகிறது…',
  'composer.dismissProblems': 'நிராகரி',
  'composer.imagesNotRead': 'இந்த மாடலால் படங்களைப் படிக்க முடியாது. செய்தியை அனுப்ப, அவற்றை அகற்றவும்.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'சுமார் {count} டோக்கன்கள்',
  'attachment.viewImage': '{name}-ஐப் பார்',
  'attachment.viewText': '{name}-இலிருந்து படிக்கப்பட்ட உரையைக் காட்டு',
  'attachment.textNote': 'இதுதான் மாடல் கோப்பிலிருந்து படிக்கும் உரை.',
  'attachment.problem.unsupported':
    '{name}-ஐ இணைக்க முடியாது. உரை மற்றும் குறியீட்டுக் கோப்புகள், PDF-கள், Word, Excel, PowerPoint, OpenDocument கோப்புகள், படங்கள் ஆகியவற்றை இணைக்கலாம்.',
  'attachment.problem.convertFirst':
    '{name} பழைய அல்லது Apple வடிவத்தில் உள்ளது. இதை இணைக்க, PDF-ஆகவோ புதிய வடிவ Word, Excel அல்லது PowerPoint கோப்பாகவோ சேமிக்கவும்.',
  'attachment.problem.imageFormat':
    '{name} இங்கே படிக்க முடியாத பட வடிவத்தில் உள்ளது. அதற்குப் பதிலாக PNG, JPEG, WebP அல்லது GIF படத்தை இணைக்கவும்.',
  'attachment.problem.imagesUnsupported': '{name} ஒரு படம்; இந்த மாடலால் படங்களைப் படிக்க முடியாது.',
  'attachment.problem.tooLarge': '{name} இணைக்க முடியாத அளவுக்குப் பெரியது.',
  'attachment.problem.tooLong': '{name}-இல் ஒரு மாடல் ஒரே நேரத்தில் படிக்கக்கூடியதை விட அதிக உரை உள்ளது.',
  'attachment.problem.noText':
    '{name}-இல் படிக்க எந்த உரையும் இல்லை. ஸ்கேன் செய்யப்பட்ட ஆவணத்தில் அதன் பக்கங்களின் படங்கள் மட்டுமே இருக்கும்.',
  'attachment.problem.locked':
    '{name} கடவுச்சொல்லால் பாதுகாக்கப்பட்டுள்ளது. இதை இணைக்க, கடவுச்சொல் இல்லாத ஒரு நகலைச் சேமிக்கவும்.',
  'attachment.problem.unreadable': '{name}-ஐப் படிக்க முடியவில்லை. அது சேதமடைந்திருக்கலாம்.',
  'attachment.problem.tooMany': 'ஒரு செய்தியில் {count} கோப்புகள் வரை இணைக்கலாம்.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'வணக்கம் சொல்லி, ஒரு சிறிய வாக்கியத்தில் உங்களை அறிமுகப்படுத்திக்கொள்ளுங்கள்.',

  // Choosing a model: picking a folder.
  'chooser.title': 'மாடலைத் தேர்ந்தெடுக்கவும்',
  'chooser.intro':
    'கீழே உள்ள மாடல்களில் ஒன்றைப் பதிவிறக்கவும், அல்லது இந்தக் கணினியில் உள்ள ஒரு MLX மாடலின் கோப்புறையைத் திறக்கவும். அது ஏற்றப்படும் முன் ஓர் அடாப்டரைச் சேர்க்கலாம்.',
  'chooser.chooseFolder': 'மாடல் கோப்புறையைத் தேர்ந்தெடு',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'கீழே உள்ள மாடல்களில் ஒன்றைப் பதிவிறக்கவும், அல்லது இந்தக் கணினியில் உள்ள ஒரு GGUF மாடல் கோப்பைத் திறக்கவும். அது ஏற்றப்படும் முன் ஓர் அடாப்டரைச் சேர்க்கலாம்.',
  'chooser.chooseFile': 'GGUF கோப்பைத் தேர்ந்தெடு',
  'chooser.loadedNow': 'இப்போது ஏற்றப்பட்டுள்ளது',
  'chooser.inMemory': 'நினைவகத்தில் {size}',
  'chooser.unload': 'இறக்கு',
  'chooser.connect': 'சர்வருடன் இணை',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': '{host}-இல்',
  'chooser.disconnect': 'இணைப்பைத் துண்டி',

  // Connecting to a model on another computer.
  'connect.title': 'சர்வருடன் இணைக்கவும்',
  'connect.intro':
    'வேறொரு கணினியில் இயங்கும் மாடலுடன் அரட்டையடியுங்கள்: தன் மாடலைப் பகிரும் மற்றொரு MonstarX Studio, LM Studio, Ollama அல்லது OpenAI-இணக்கமான API கொண்ட எந்தச் சர்வரும்.',
  'connect.found': 'இந்த நெட்வொர்க்கில்',
  'connect.search': 'நெட்வொர்க்கில் தேடு',
  'connect.searching': 'தேடுகிறது…',
  'connect.looking': 'தேடிப் பார்க்கிறது…',
  'connect.nothingFound':
    'இதுவரை எதுவும் கிடைக்கவில்லை. மாடலைப் பகிரும் பிற MonstarX Studio செயலிகள் தாமாகவே இங்கே தோன்றும். பிற கணினிகளில் உள்ள LM Studio, Ollama ஆகியவற்றைக் கண்டறிய நெட்வொர்க்கில் தேடவும்.',
  'connect.thisComputer': 'இந்தக் கணினி',
  'connect.address': 'முகவரி',
  'connect.addressPlaceholder': '192.168.1.20 அல்லது studio.local:8090',
  'connect.key': 'அணுகல் விசை',
  'connect.keyPlaceholder': 'சர்வரில் இருந்தால்',
  'connect.connect': 'இணை',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'சர்வர்கள்',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{host}-இல் {server}',
  'connect.use': 'பயன்படுத்து',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-இணக்கமான சர்வர்',

  'connections.title': 'இந்த நெட்வொர்க்கில் பகிரப்படுகிறது',
  'connections.none': 'எந்தக் கணினியும் இணைக்கப்படவில்லை',
  'connections.one': '1 கணினி இணைக்கப்பட்டுள்ளது',
  'connections.many': '{count} கணினிகள் இணைக்கப்பட்டுள்ளன',
  'connections.replying': 'பதில் எழுதப்படுகிறது',
  'connections.present': 'இணைக்கப்பட்டுள்ளது',
  'connections.activeNow': 'இப்போது செயலில் உள்ளது',
  'connections.lastSeen': 'கடைசிக் கோரிக்கை {time}',
  'connections.computerReplying': '{computer} (பதில் எழுதப்படுகிறது)',
  'connections.hint': 'பிற கணினிகள் இந்த முகவரியையும் அமைப்புகளில் உள்ள அணுகல் விசையையும் கொண்டு இணைகின்றன.',
  'connections.settings': 'பகிர்வு அமைப்புகள்',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'உங்கள் மாடல்கள்',
  'chooser.deleteModel': 'மாடலை நீக்கு',
  'chooser.confirmDelete': 'நீக்கு',
  'chooser.removeFromList': 'பட்டியலிலிருந்து அகற்று',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'மாடலைப் பதிவிறக்கவும்',
  'download.button': 'பதிவிறக்கு',
  'download.open': 'திற',
  'download.resume': 'தொடர்',
  'download.retry': 'மீண்டும் முயல்',
  'download.cancel': 'பதிவிறக்கத்தை ரத்துசெய்',
  // Shown while another download runs first.
  'download.waiting': 'காத்திருக்கிறது',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} மீதமுள்ளது',
  'download.paused': '{percent}-இல் இடைநிறுத்தப்பட்டது',
  'download.showMore': 'இந்தக் கணினியில் உள்ளதை விட அதிக நினைவகம் தேவைப்படும் மேலும் {count} மாடல்களைக் காட்டு',
  'download.showLess': 'அதிக நினைவகம் தேவைப்படும் மாடல்களை மறை',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'பதிவிறக்கங்கள் {folder}-இல் சேமிக்கப்படும்.',
  'download.changeFolder': 'மாற்று',
  'download.changeFolderBusy': 'பதிவிறக்கங்கள் முடிந்ததும் கோப்புறையை மாற்றலாம்.',
  'download.sourceLink': 'அசல் மாடலை Hugging Face-இல் திற',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'விவரங்களைக் காட்டு',
  'download.hideDetails': 'விவரங்களை மறை',
  'download.madeBy': 'உருவாக்குநர்',
  'download.released': 'வெளியிடப்பட்டது',
  'download.parameters': 'அளவுருக்கள்',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} செயலில்',
  'download.license': 'உரிமம்',
  'download.original': 'அசல் மாடல்',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'பதிவிறக்க மூலம்',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'அன்றாடப் பயன்பாடு',
  'download.strength.reasoning': 'தர்க்கச் சிந்தனை',
  'download.strength.coding': 'நிரலாக்கம்',
  'download.strength.lightweight': 'சிறியதும் வேகமானதும்',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'அனைத்து மாடல்களும்',
  'modelReview.showInFolder': 'கோப்புறையில் காட்டு',
  'modelReview.format': 'வடிவம்',
  'modelReview.architecture': 'கட்டமைப்பு',
  'modelReview.size': 'அளவு',
  'modelReview.fits': 'நினைவகத்தில் அடங்கும்',
  'modelReview.tightFit': 'நினைவகத்தில் இறுக்கமாக அடங்கும்',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'ஒரு பகுதி பிராசஸரில்',
  'modelReview.tooLarge': 'நினைவகத்தை விடப் பெரியது',
  'modelReview.context': 'சூழல்',
  'modelReview.contextValue': '{count} டோக்கன்கள் வரை',
  'modelReview.supports': 'ஆதரிக்கிறது',
  'modelReview.supportsThinking': 'சிந்தனை',
  'modelReview.supportsImages': 'படங்கள்',
  'modelReview.supportsTools': 'கருவிகள்',
  'modelReview.adapter': 'அடாப்டர்',
  'modelReview.noAdapter': 'எதுவுமில்லை',
  'modelReview.addAdapter': 'அடாப்டரைச் சேர்',
  'modelReview.removeAdapter': 'அகற்று',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} ரேங்க் {rank}',
  'modelReview.adapterRank': 'அடாப்டர் ரேங்க் {rank}',
  'modelReview.adapterLayers': '{count} அடுக்குகள்',
  'modelReview.load': 'மாடலை ஏற்று',
  'modelReview.tryAgain': 'மீண்டும் முயல்',
  'modelReview.engineSetup':
    'இந்த மாடல் இன்ஜினின் புதிய பதிப்பில் இயங்குகிறது. மாடல் முதல் முறை ஏற்றப்படும்போது அந்தப் பதிப்பு நிறுவப்படும்; இதற்குச் சில நிமிடங்கள் ஆகும், அதுவும் ஒருமுறை மட்டுமே.',

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} நினைவகத்தில் ஏற்றப்படுகிறது',
  'modelLoading.engineSetup': 'இந்த மாடலுக்குத் தேவையான இன்ஜின் பதிப்பு நிறுவப்படுகிறது',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'அறியப்படாதது',
  'modelFormat.fullPrecision': 'முழுத் துல்லியம்',
  'modelFormat.bits': '{bits}-பிட்',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-பிட், சில அடுக்குகள் {others}',

  // The panel beside the chat.
  'modelPanel.label': 'மாடல் அமைப்புகள்',
  'modelPanel.empty': 'மாடல் ஏற்றப்பட்டதும் அமைப்புகள் இங்கே தோன்றும்.',
  'modelPanel.chooseModel': 'மாடலைத் தேர்ந்தெடு',
  'modelPanel.adapterOn': 'அடாப்டர் ஆன்',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'ஏற்ற {time} ஆனது',
  'modelPanel.changeModel': 'மாடலை மாற்று',
  'modelPanel.unload': 'இறக்கு',
  'modelPanel.disconnect': 'இணைப்பைத் துண்டி',
  'modelPanel.thinking': 'சிந்தனை',
  'modelPanel.thinkingHint': 'பதிலளிக்கும் முன் மாடலைச் சிந்திக்க விடும். மெதுவானது, ஆனால் பெரும்பாலும் சிறந்தது.',
  'modelPanel.thinkingOn': 'ஆன்',
  'memorySaver.label': 'நினைவகச் சேமிப்பு',
  'memorySaver.compact': 'சிறிய தொகுதிகள்',
  'memorySaver.compactHint':
    'சிறிய தொகுதிகளுக்குக் குறைந்த தற்காலிக நினைவகம் தேவை. முழு மாதிரியும் நினைவகத்தில் இருக்கும். பதிலளிக்க அதிக நேரம் ஆகலாம்.',
  'memorySaver.hint':
    'மாதிரி இந்த அளவு நினைவகத்தை மட்டும் எடுக்க SSD ஐப் பயன்படுத்துகிறது. மாதிரி அதேதான், பதில்கள் மெதுவாக வரும். நினைவகம் அதிகமானால் பதில்கள் வேகமாக வரும்.',
  'memorySaver.imagesHint': 'படங்களுக்கு 10 GB தேவை.',
  'memorySaver.draftHint': 'முதல் பயன்பாட்டில் {size} பதிவிறக்கப்படும்.',
  'memorySaver.dense':
    '5 GB, 10 GB மற்றும் 15 GB அமைப்புகளுக்கு, ஒவ்வொரு சொல்லுக்கும் தன் எடைகளில் ஒரு பகுதியை மட்டும் பயன்படுத்தும் mixture-of-experts மாதிரி தேவை.',
  'memorySaver.incompatible':
    '5 GB, 10 GB மற்றும் 15 GB அமைப்புகளுக்கு அடாப்டர் இல்லாத இணக்கமான MLX மாதிரி தேவை.',
  'memorySaver.draft': 'வரைவு மாதிரி தயாராகிறது…',
  'modelPanel.thinkingOff': 'ஆஃப்',
  'modelPanel.context': 'சூழல்',
  'modelPanel.contextHint': 'மாடல் ஒரே நேரத்தில் பார்க்கும் அரட்டையின் அளவு. அதிகமானால் அதிக நினைவகம் தேவைப்படும்.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'மாடல் {loaded} டோக்கன்களுடன் ஏற்றப்பட்டது. நீண்ட சூழலைப் பயன்படுத்த, அதை மீண்டும் ஏற்றவும்.',
  'modelPanel.reload': 'மீண்டும் ஏற்று',
  'modelPanel.contextHintMemory':
    'மாடல் ஒரே நேரத்தில் பார்க்கும் அரட்டையின் அளவு. அந்த நீள அரட்டைக்குத் தேவைப்படும் நினைவகம் ஒவ்வொரு அளவுடனும் காட்டப்படும்.',
  'modelPanel.contextHintOver':
    'இவ்வளவு நீளமான அரட்டைக்குச் சுமார் {needed} தேவை; மாடல் ஏற்றப்பட்ட நிலையில் இந்தக் கணினியில் சுமார் {spare} மீதமுள்ளது. நீண்ட அரட்டைகள் மெதுவாகும் அல்லது நின்றுவிடும்.',
  'modelPanel.tokens': '{count} டோக்கன்கள்',
  'modelPanel.overMemory': '{size} (நினைவகத்தை மீறுகிறது)',
  'modelPanel.replyLength': 'பதில் நீளம்',
  'modelPanel.replyLengthHint': 'சிந்தனை உட்பட, ஒரு பதிலின் அதிகபட்ச நீளம்.',
  'modelPanel.thinkingLimit': 'சிந்தனை வரம்பு',
  'modelPanel.thinkingLimitNone': 'வரம்பு இல்லை',
  'modelPanel.thinkingLimitHint':
    'சிந்தனை {limit} டோக்கன்களுக்குப் பிறகு நின்றுவிடும், அதனால் பதில் நீளத்தில் குறைந்தது {answer} டோக்கன்கள் உண்மையான பதிலுக்கு மீதமிருக்கும்.',
  'modelPanel.thinkingLimitHintNone':
    'சிந்தனை முழுப் பதில் நீளத்தையும் பயன்படுத்தலாம். உண்மையான பதிலுக்கு இடம் விட, ஒரு வரம்பை அமைக்கவும்.',
  'modelPanel.systemPrompt': 'சிஸ்டம் ப்ராம்ப்ட்',
  'modelPanel.systemPromptHint': 'ஒவ்வொரு அரட்டையிலும் மாடல் பின்பற்றும் வழிமுறைகள்.',
  'modelPanel.systemPromptPlaceholder': 'எதுவுமில்லை',
  'modelPanel.more': 'மேலும்',
  'modelPanel.temperature': 'வெப்பநிலை',
  'modelPanel.temperatureHint': 'அதிகமானால் பதில்கள் பலவிதமாக இருக்கும். குறைவானால் கணிக்கக்கூடியதாக இருக்கும்.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'சொல் தேர்வை அதிக சாத்தியமுள்ளவற்றுக்கு மட்டும் வரம்பிடுகிறது. 1 என்றால் இது ஆஃப் ஆகும்.',
  'modelPanel.reset': 'மாடலின் இயல்புநிலைக்கு மீட்டமை',
  'modelPanel.localApi': 'லோக்கல் API',
  'modelPanel.localApiIntro':
    'இந்த மாடல் ஏற்றப்பட்டிருக்கும்போது, OpenAI API-ஐப் பயன்படுத்தும் செயலிகள் இதைப் பயன்படுத்தலாம்.',
  'modelPanel.server': 'சர்வர்',
  'modelPanel.serverIntro':
    'இந்த மாடல் வேறொரு கணினியில் இயங்குகிறது. உங்கள் செய்திகளும் கோப்புகளும் நெட்வொர்க் வழியாக அங்கு செல்லும்.',
  'modelPanel.apiAddress': 'முகவரி',
  'modelPanel.copyApiAddress': 'முகவரியை நகலெடு',
  'modelPanel.apiModel': 'மாடல்',
  'modelPanel.copyApiModel': 'மாடலை நகலெடு',
  'modelPanel.fallbackPort':
    'போர்ட் {preferred} பயன்பாட்டில் இருந்ததால், இந்த முறை மாடல் போர்ட் {port}-இல் உள்ளது.',
  'modelPanel.engineLog': 'இன்ஜின் பதிவு',
  'modelPanel.engineLogLoading': 'ஏற்றப்படுகிறது…',
  'modelPanel.engineLogEmpty': 'இன்னும் எதுவும் இல்லை.',
  'modelPanel.engineLogRefresh': 'புதுப்பி',
  'modelPanel.engineLogCopy': 'பதிவை நகலெடு',

  // Installing the engine that runs models.
  'engineSetup.title': 'இன்ஜினை அமைக்கவும்',
  'engineSetup.intro':
    'MonstarX Studio மாடல்களை MLX மூலம் இயக்குகிறது. அமைவின்போது Python-உம் இன்ஜினும் செயலியின் சொந்தக் கோப்புறையில் பதிவிறக்கப்படும். இந்தக் கணினியில் வேறு எதுவும் மாறாது.',
  'engineSetup.start': 'இன்ஜினை அமை',
  'engineSetup.tryAgain': 'மீண்டும் முயல்',
  'engineSetup.useOwnPython': 'எனது சொந்த Python என்விரான்மென்ட்டைப் பயன்படுத்து',
  'engineSetup.installingTitle': 'இன்ஜின் அமைக்கப்படுகிறது',
  'engineSetup.installingIntro': 'இதற்குச் சில நிமிடங்கள் ஆகும்; ஒருமுறை மட்டுமே நடக்கும்.',
  'engineSetup.installingIntroShipped': 'இதற்குச் சிறிது நேரம் ஆகும்; முதல் முறை மட்டுமே.',
  'engineSetup.stepTools': 'நிறுவியைப் பதிவிறக்குதல்',
  'engineSetup.stepPython': 'Python-ஐ நிறுவுதல்',
  'engineSetup.stepEngine': 'MLX இன்ஜினை நிறுவுதல்',
  'engineSetup.stepVerify': 'இயங்குகிறதா எனச் சரிபார்த்தல்',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio மாடல்களை llama.cpp மூலம் இயக்குகிறது. அமைவின்போது, இந்தக் கணினியின் கிராஃபிக்ஸ் கார்டுக்கான பதிப்பு செயலியின் சொந்தக் கோப்புறையில் பதிவிறக்கப்படும். இந்தக் கணினியில் வேறு எதுவும் மாறாது.',
  'engineSetup.installingIntroLlama': 'இதற்கு ஓரிரு நிமிடங்கள் ஆகும்; ஒருமுறை மட்டுமே நடக்கும்.',
  'engineSetup.stepDownload': 'llama.cpp-ஐப் பதிவிறக்குதல்',
  'engineSetup.stepGraphics': 'கிராஃபிக்ஸ் கார்டைச் சரிபார்த்தல்',

  // Settings.
  'settings.title': 'அமைப்புகள்',
  'settings.appearance': 'தோற்றம்',
  'settings.themeSystem': 'சிஸ்டம்',
  'settings.themeLight': 'லைட்',
  'settings.themeDark': 'டார்க்',
  'settings.apiPort': 'லோக்கல் API போர்ட்',
  'settings.apiPortHint':
    'ஏற்றப்பட்ட மாடலை மற்ற செயலிகள் {url} என்ற முகவரியில் அணுகும். மாற்றம், அடுத்த முறை மாடல் ஏற்றப்படும்போது நடைமுறைக்கு வரும்.',
  'settings.share': 'இந்த நெட்வொர்க்கில் பகிர்',
  'settings.shareHint':
    'இந்த நெட்வொர்க்கில் உள்ள பிற கணினிகள், அணுகல் விசையைக் கொண்டு, இங்கே ஏற்றப்பட்டுள்ள மாடலுடன் அரட்டையடிக்கலாம். உள்வரும் இணைப்புகளை MonstarX Studio ஏற்கலாமா என macOS ஒருமுறை கேட்கக்கூடும்.',
  'settings.shareAddress': 'முகவரி',
  'settings.shareKey': 'அணுகல் விசை',
  'settings.shareNewKey': 'புதிய விசை',
  'settings.shareKeyHint':
    'மற்றொரு கணினியில் உள்ள MonstarX Studio-இல், அல்லது OpenAI API-ஐப் பயன்படுத்தும் எந்தச் செயலியிலும் முகவரியையும் விசையையும் உள்ளிடவும். புதிய விசையை உருவாக்கினால், பழைய விசையைப் பயன்படுத்திய எல்லாக் கணினிகளும் அணுகலை இழக்கும்.',
  'settings.shareConnected': 'இணைக்கப்பட்டவை',
  'settings.engine': 'இன்ஜின்',
  'settings.engineManaged': 'செயலியால் நிறுவப்பட்டு நிர்வகிக்கப்படுகிறது.',
  'settings.engineShipped': 'செயலியுடனே வருகிறது.',
  'settings.engineCustom': 'உங்கள் என்விரான்மென்ட்: {path}',
  'settings.engineInstalling': 'நிறுவப்படுகிறது…',
  'settings.engineMissing': 'இன்னும் நிறுவப்படவில்லை.',
  'settings.engineSetUp': 'இன்ஜினை அமை',
  'settings.engineReinstall': 'மீண்டும் நிறுவு',
  'settings.engineUseBuiltIn': 'உள்ளமைந்த இன்ஜினைப் பயன்படுத்து',
  'settings.engineUseOwnPython': 'எனது சொந்த Python-ஐப் பயன்படுத்து',
  'settings.engineChooseAnotherPython': 'வேறு Python-ஐத் தேர்ந்தெடு',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'கிராஃபிக்ஸ் கார்டு எதுவும் கிடைக்கவில்லை: மாடல்கள் பிராசஸரில் இயங்கும்.',
  'settings.engineProcessorChosen': 'கீழே உள்ள கிராஃபிக்ஸ் அமைப்பின்படி, மாடல்கள் பிராசஸரில் இயங்கும்.',
  'settings.engineCheckAgain': 'மீண்டும் சரிபார்',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'கிராஃபிக்ஸ்',
  'settings.graphicsHint':
    'llama.cpp-இல் ஒவ்வொரு கிராஃபிக்ஸ் கார்டு வகைக்கும் தனிப் பதிப்பு உள்ளது. “தானியங்கி” தேர்வு, இந்தக் கணினி பயன்படுத்தக்கூடியவற்றில் மிக வேகமானதைத் தேர்ந்தெடுக்கும். மாற்றினால், அந்தப் பதிப்பு பதிவிறக்கப்படும்.',
  'settings.graphicsHintShipped':
    '“தானியங்கி” தேர்வு, கிராஃபிக்ஸ் கார்டு இருந்தால் மாடல்களை அதில் இயக்கும். “பிராசஸர் மட்டும்” அவற்றை அதிலிருந்து விலக்கி வைக்கும்.',
  'settings.graphicsAuto': 'தானியங்கி',
  'settings.graphicsCpu': 'பிராசஸர் மட்டும்',
  'settings.modelsFolder': 'மாடல்கள் கோப்புறை',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'பதிவிறக்கிய மாடல்கள் {folder}-இல் சேமிக்கப்படும்.',
  'settings.greeting': 'மாடல் ஏற்றப்பட்டதும் வணக்கம் சொல்லும்',
  'settings.greetingHint':
    'மாடல் ஏற்றப்பட்டு முடிந்ததும் உங்களுக்கு வணக்கம் சொல்லும். இது மாடலை முன்கூட்டியே தயார்படுத்துவதால், உங்கள் முதல் செய்திக்கு விரைவாகப் பதில் கிடைக்கும்.',
  'settings.updates': 'புதுப்பிப்புகள்',
  'settings.updatesDisabled': 'செயலி மூலக் குறியீட்டிலிருந்து இயங்கும்போது ஆஃப் ஆக இருக்கும்.',
  'settings.updatesAppStore': 'App Store, MonstarX Studio-ஐப் புதுப்பித்த நிலையில் வைத்திருக்கும்.',
  'settings.updatesMicrosoftStore':
    'Microsoft Store, MonstarX Studio-ஐப் புதுப்பித்த நிலையில் வைத்திருக்கும்.',
  'settings.updatesLatest': 'உங்களிடம் சமீபத்திய பதிப்பு உள்ளது.',
  'settings.updatesNotChecked': 'இன்னும் சரிபார்க்கப்படவில்லை.',
  'settings.updatesChecking': 'சரிபார்க்கிறது…',
  'settings.updatesAvailable': 'பதிப்பு {version} பதிவிறக்கக் கிடைக்கிறது.',
  'settings.updatesDownloading': 'பதிப்பு {version} பதிவிறக்கப்படுகிறது, {percent}%',
  'settings.updatesReady': 'பதிப்பு {version} தயார். செயலி மீண்டும் தொடங்கும்போது அது நிறுவப்படும்.',
  'settings.updatesCheckNow': 'இப்போது சரிபார்',
  'settings.updatesDownload': 'பதிவிறக்கு',
  'settings.updatesRestart': 'புதுப்பிக்க மீண்டும் தொடங்கு',
  'settings.updatesTryAgain': 'மீண்டும் முயல்',
  'settings.updatesDownloadFromGitHub': 'GitHub-இலிருந்து பதிவிறக்கு',
  'settings.autoUpdate': 'புதுப்பிப்புகளைத் தானாகச் சரிபார்',
  'settings.autoUpdateHint':
    'செயலி தொடங்கும்போதும் சில மணிநேரங்களுக்கு ஒருமுறையும் GitHub-இல் புதிய பதிப்பைத் தேடும்.',
  'settings.advanced': 'மேம்பட்டவை',
  'settings.menuBar': 'மெனு பட்டியில் காட்டு',
  'settings.menuBarHint':
    'மெனு பட்டியிலேயே ஏற்றப்பட்ட மாடலையும், அது பயன்படுத்தும் நினைவகத்தையும், இணைக்கப்பட்டுள்ள கணினிகளையும் பார்க்கலாம்; அங்கிருந்தே மாடலை இறக்கலாம். சாளரத்தை மூடினாலும் MonstarX Studio அங்கே தொடர்ந்து இயங்கும்.',
  'settings.tray': 'சிஸ்டம் ட்ரேயில் காட்டு',
  'settings.trayHint':
    'சிஸ்டம் ட்ரேயிலேயே ஏற்றப்பட்ட மாடலையும், அது பயன்படுத்தும் நினைவகத்தையும், இணைக்கப்பட்டுள்ள கணினிகளையும் பார்க்கலாம்; அங்கிருந்தே மாடலை இறக்கலாம். சாளரத்தை மூடினாலும் MonstarX Studio அங்கே தொடர்ந்து இயங்கும்.',
  'settings.openAtLogin': 'உள்நுழையும்போது திற',
  'settings.openAtLoginHint': 'இந்தக் கணினியில் நீங்கள் உள்நுழையும்போது MonstarX Studio-ஐத் தொடங்கும்.',
  'settings.openAtLoginFromSource': 'நிறுவப்பட்ட செயலியில் கிடைக்கும்.',
  'settings.openAtLoginApproval':
    'உங்கள் அனுமதிக்காகக் காத்திருக்கிறது. System Settings-இல், General › Login Items என்பதன் கீழ் MonstarX Studio-ஐ ஆன் செய்யவும்.',
  'settings.openLoginItems': 'Login Items-ஐத் திற',
  'settings.openAtLoginInSystem':
    'Settings-இல், Apps › Startup என்பதன் கீழ் ஆன் செய்தவுடன், நீங்கள் உள்நுழையும்போது Windows MonstarX Studio-ஐத் தொடங்கும்.',
  'settings.openStartupApps': 'Startup Settings-ஐத் திற',
  'settings.startInMenuBar': 'மெனு பட்டியில் தொடங்கு',
  'settings.startInMenuBarHint':
    'உள்நுழையும்போது MonstarX Studio சாளரம் இல்லாமல் திறக்கும். தேவைப்படும்போது மெனு பட்டியிலிருந்து சாளரத்தைத் திறக்கவும்.',
  'settings.startInTray': 'சிஸ்டம் ட்ரேயில் தொடங்கு',
  'settings.startInTrayHint':
    'உள்நுழையும்போது MonstarX Studio சாளரம் இல்லாமல் திறக்கும். தேவைப்படும்போது சிஸ்டம் ட்ரேயிலிருந்து சாளரத்தைத் திறக்கவும்.',
  'settings.startupModel': 'தொடங்கும்போது ஒரு மாடலை ஏற்று',
  'settings.startupModelHint':
    'MonstarX Studio தொடங்கும் ஒவ்வொரு முறையும், இந்த மாடலை அதன் சேமிக்கப்பட்ட அமைப்புகளுடன் ஏற்றும்; அது உங்களுக்கும் பிற செயலிகளுக்கும் பிற கணினிகளுக்கும் தயாராக இருக்கும்.',
  'settings.startupModelNone': 'எதுவுமில்லை',
  'settings.about': 'செயலி பற்றி',
  'settings.aboutHint': 'பதிப்பு {version}. இலவச, திறந்த மூல மென்பொருள்.',
  'settings.aboutOpen': 'செயலி பற்றியும் பொறுப்புத் துறப்பும்',

  // About the app and its makers.
  'about.title': 'MonstarX Studio பற்றி',
  'about.pages': 'பக்கம்',
  'about.pageAbout': 'பற்றி',
  'about.pageDisclaimer': 'பொறுப்புத் துறப்பு',
  'about.version': 'பதிப்பு {version}',
  'about.summary':
    'உங்கள் கணினியில் உள்ள கோப்புறையிலிருந்து ஒரு லோக்கல் மாடலை, விரும்பினால் ஓர் அடாப்டருடன், எளிய அரட்டைச் சாளரம் மற்றும் லோக்கல் API வழியாக இயக்குங்கள்.',
  'about.openSource':
    'MonstarX Studio ஒரு திறந்த மூலத் திட்டம். {license} உரிமத்தின் கீழ் யார் வேண்டுமானாலும் இதைப் பயன்படுத்தலாம், இதன் குறியீட்டைப் படிக்கலாம், மாற்றலாம், பகிரலாம்.',
  'about.author': 'ஆக்கியோர்',
  'about.company': 'நிறுவனம்',
  'about.source': 'மூலம்',
  'about.sourceValue': 'திறந்த மூலம்',
  'about.viewOnGitHub': 'GitHub-இல் பார்',
  'about.privacy': 'தனியுரிமை',
  'about.privacyValue': 'எந்தத் தரவையும் சேகரிப்பதில்லை',
  'about.privacyPolicy': 'தனியுரிமைக் கொள்கை',
  'about.responsibility':
    'பரிசோதனைக்கும் ஆராய்ச்சிக்கும் மட்டுமே உருவாக்கப்பட்டது. நீங்கள் இயக்கும் மாடல்களுக்கும், அவற்றைக் கொண்டு நீங்கள் செய்பவற்றுக்கும் நீங்களே பொறுப்பு.',
  'about.readDisclaimer': 'பொறுப்புத் துறப்பைப் படி',
  'about.responsibilityStore':
    'மாடல்கள் உங்கள் கணினியில் இயங்குகின்றன; அவை தவறு செய்யக்கூடும். எந்த மாடல்களை இயக்குவது என்பதை நீங்களே தேர்ந்தெடுக்கிறீர்கள்; அவற்றின் பதில்களை நீங்கள் பயன்படுத்தும் விதத்திற்கு நீங்களே பொறுப்பு.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'பரிசோதனைக்கும் ஆராய்ச்சிக்கும் மட்டுமே. நீங்கள் இயக்கும் மாடல்களுக்கு நீங்களே பொறுப்பு.',
  'disclaimerNote.link': 'பொறுப்புத் துறப்பு',
  'disclaimerNote.textStore': 'மாடல்கள் தவறு செய்யக்கூடும். முக்கியமான எதையும் சரிபார்த்துக்கொள்ளுங்கள்.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'குறியீட்டை நகலெடு',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'இந்த மாடல் இப்போது அங்கே இல்லை.',
  'model.issue.missing.hint': 'இது நகர்த்தப்பட்டது அல்லது நீக்கப்பட்டது, அல்லது இணைக்கப்படாத டிரைவில் உள்ளது.',
  'model.issue.notAFolder.message': 'இது கோப்புறை அல்ல.',
  'model.issue.notAFolder.hint': 'மாடல் கோப்புகள் உள்ள கோப்புறையைத் தேர்ந்தெடுக்கவும்.',
  'model.issue.isAdapter.message': 'இந்தக் கோப்புறை ஓர் அடாப்டர், மாடல் அல்ல.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'இது எந்த மாடலுக்காக உருவாக்கப்பட்டதோ அதைத் தேர்ந்தெடுத்து, பின்னர் “{button}” மூலம் இந்தக் கோப்புறையைச் சேர்க்கவும்.',
  'model.issue.noConfig.message': 'இந்தக் கோப்புறையில் படிக்கக்கூடிய config.json இல்லை.',
  'model.issue.noConfig.hint': 'மாடல் கோப்புறையில் எடைக் கோப்புகளுடன் config.json இருக்க வேண்டும்.',
  'model.issue.unsupportedArchitecture.message':
    'நிறுவப்பட்டுள்ள இன்ஜினால் "{architecture}" கட்டமைப்பை இன்னும் இயக்க முடியாது.',
  'model.issue.unsupportedArchitecture.hint':
    'புதிய இன்ஜின் இதை ஆதரிக்கக்கூடும். அமைப்புகளில் புதுப்பிப்பு உள்ளதா எனப் பார்க்கவும்.',
  'model.issue.gguf.message': 'GGUF மாடல்கள் Mac-இல் இன்னும் இயங்காது.',
  'model.issue.gguf.hint':
    'அவை Windows-க்கான MonstarX Studio-இல் இயங்கும். Mac-இல் ஒரு MLX மாடலைத் தேர்ந்தெடுக்கவும்.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'இது GGUF மாடல் அல்ல.',
  'model.issue.notGguf.hint': '{reason} ஒரு .gguf கோப்பைத் தேர்ந்தெடுக்கவும்.',
  'model.issue.chooseGguf.hint': 'மாடலின் .gguf கோப்பைத் தேர்ந்தெடுக்கவும்.',
  'model.issue.ggufFolder.message':
    'இந்தக் கோப்புறையில் GGUF கோப்புகள் உள்ளன. கோப்புறைக்குப் பதிலாக அவற்றில் ஒன்றைத் திறக்கவும்.',
  'model.issue.ggufIsAdapter.message': 'இந்தக் கோப்பு ஓர் அடாப்டர், மாடல் அல்ல.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'இது எந்த மாடலுக்காக உருவாக்கப்பட்டதோ அதைத் தேர்ந்தெடுத்து, பின்னர் “{button}” மூலம் இந்தக் கோப்பைச் சேர்க்கவும்.',
  'model.issue.ggufIsProjector.message': 'இந்தக் கோப்பு ஒரு மாடலின் படங்களுக்கான பகுதி; மாடல் அல்ல.',
  'model.issue.ggufIsProjector.hint':
    'மாடலின் முதன்மை .gguf கோப்பைத் தேர்ந்தெடுக்கவும். அதன் அருகில் உள்ள இந்தக் கோப்பைச் செயலி கண்டறிந்து, படங்களுக்குப் பயன்படுத்தும்.',
  'model.issue.ggufNotFirstPart.message': 'இது பல கோப்புகளாகப் பிரிக்கப்பட்ட ஒரு மாடலின் ஒரு பகுதி.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'முதல் பகுதியான {file}-ஐத் தேர்ந்தெடுக்கவும்.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'இந்த மாடலின் ஒரு பகுதி இல்லை: {file}.',
  'model.issue.ggufPartMissing.hint':
    'இந்த மாடல் {parts} கோப்புகளாகப் பிரிக்கப்பட்டுள்ளது. அவை அனைத்தையும் ஒரே கோப்புறையில் வைத்திருக்கவும்.',
  'model.issue.mlxNeedsMac.message': 'இது MLX மாடல்; இது Mac-இல் மட்டுமே இயங்கும்.',
  'model.issue.mlxNeedsMac.hint':
    'இந்த மாடலின் GGUF பதிப்பைப் பதிவிறக்கி, அதன் .gguf கோப்பைத் தேர்ந்தெடுக்கவும்.',
  'model.issue.noWeights.message': 'இந்தக் கோப்புறையில் மாடல் எடைகள் இல்லை.',
  'model.issue.noWeights.hint':
    '.safetensors கோப்புகளும் config.json-உம் உள்ள கோப்புறையைத் தேர்ந்தெடுக்கவும்.',
  'model.issue.pytorch.message': 'இது PyTorch மாடல், MLX-க்கு மாற்றப்பட்டது அல்ல.',
  'model.issue.pytorch.hint':
    'mlx_lm.convert மூலம் இதை மாற்றவும், அல்லது மாடலின் MLX பதிப்பைப் பதிவிறக்கவும்.',
  'model.issue.unreadableWeights.message': '{file} கோப்பைப் படிக்க முடியவில்லை.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} பதிவிறக்கம் முழுமையடையாமல் இருக்கலாம்.',
  'model.issue.memoryTight.message':
    'இந்த மாடலுக்கு இந்தக் கணினியின் GPU நினைவகத்தின் பெரும்பகுதி தேவை ({limit}-இல் {size}).',
  'model.issue.memoryTight.hint': 'இதை ஏற்றும் முன் மற்ற செயலிகளை மூடி, சூழலைச் சிறியதாக வைத்திருக்கவும்.',
  'model.issue.memoryTooLarge.message':
    'இந்த மாடல் இந்தக் கணினியின் GPU நினைவகத்தை விடப் பெரியது ({limit}-இல் {size}).',
  'model.issue.memoryTooLarge.hint':
    'இது மிக மெதுவாக இயங்கும் அல்லது ஏற்றப்படாமல் போகும். சிறிய குவாண்டைசேஷன் சிறப்பாகச் செயல்படும்.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'இந்த மாடலுக்கு இந்தக் கணினியின் நினைவகத்தின் பெரும்பகுதி தேவை ({limit}-இல் {size}).',
  'model.issue.memoryTooLargeSystem.message':
    'இந்த மாடல் இந்தக் கணினியின் நினைவகத்தை விடப் பெரியது ({limit}-இல் {size}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'இந்த மாடல் கிராஃபிக்ஸ் கார்டின் நினைவகத்தை விடப் பெரியது ({limit}-இல் {size}).',
  'model.issue.memoryPartial.hint':
    'இதன் ஒரு பகுதி பிராசஸரில் இயங்கும்; அது மெதுவானது. சிறிய குவாண்டைசேஷன் வேகமாக இயங்கும்.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'இது PyTorch (PEFT) அடாப்டர், MLX அடாப்டர் அல்ல.',
  'adapter.issue.pytorch.hint':
    'MLX மாடல்களுக்கு mlx-lm மூலம் பயிற்றுவிக்கப்பட்ட அல்லது மாற்றப்பட்ட அடாப்டர் தேவை.',
  'adapter.issue.notAnAdapter.message': 'இந்தக் கோப்புறை MLX அடாப்டர் அல்ல.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'அடாப்டர் கோப்புறையில் {weights}, {config} ஆகியவை இருக்கும்.',
  'adapter.issue.unreadable': 'அடாப்டரைப் படிக்க முடியவில்லை.',
  'adapter.issue.wrongModel.message': 'இந்த அடாப்டர் {model}-க்காக அல்ல, வேறொரு மாடலுக்காக உருவாக்கப்பட்டது.',
  'adapter.issue.wrongModel.hint': 'இது மாற்றும் {total} அடுக்குகளில் {missing} இந்த மாடலில் இல்லை.',
  'adapter.issue.notGgufAdapter.message': 'இந்தக் கோப்பு GGUF அடாப்டர் அல்ல.',
  'adapter.issue.notGgufAdapter.hint':
    'GGUF மாடலுக்கு, GGUF-க்கு மாற்றப்பட்ட LoRA அடாப்டர் தேவை; எடுத்துக்காட்டாக, convert_lora_to_gguf.py மூலம் மாற்றலாம்.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'இது {adapter} கட்டமைப்புக்காக உருவாக்கப்பட்டது; ஆனால் இந்த மாடல் {model} கட்டமைப்பைக் கொண்டது.',
  'adapter.issue.wrongSize.message': 'இந்த அடாப்டர் {model}-க்குப் பொருந்தவில்லை.',
  'adapter.issue.wrongSize.hint':
    'இது மாற்றும் {total} அடுக்குகளில் {different} இந்த மாடலில் வேறு அளவில் உள்ளன.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'இன்ஜினை நிறுவ முடியவில்லை.',
  'environment.error.installFailed.hint': 'உங்கள் இணைய இணைப்பைச் சரிபார்த்து, மீண்டும் முயலவும்.',
  'environment.error.customPython.message':
    'நீங்கள் தேர்ந்தெடுத்த Python என்விரான்மென்ட்டால் MLX மாடல்களை இயக்க முடியாது.',
  'environment.error.customPython.hint':
    'அதில் mlx-lm-ஐ நிறுவவும், அல்லது அமைப்புகளில் உள்ளமைந்த இன்ஜினுக்குத் திரும்பவும்.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'இன்ஜின் இன்னும் அமைக்கப்படவில்லை.',
  'engine.error.notSetUp.hint': 'இன்ஜின் அமைப்பை முடித்து, பின்னர் மாடலை மீண்டும் ஏற்றவும்.',
  'engine.error.noFreePort': 'இந்தக் கணினியில் பயன்படுத்தப்படாத நெட்வொர்க் போர்ட் எதுவும் கிடைக்கவில்லை.',
  'engine.error.portTaken.message':
    'மாடல் ஏற்றப்படும்போது வேறொரு செயலி போர்ட் {port}-ஐப் பயன்படுத்தத் தொடங்கியது.',
  'engine.error.portTaken.hint': 'மாடலை மீண்டும் ஏற்றவும், அல்லது அமைப்புகளில் வேறு போர்ட்டைத் தேர்ந்தெடுக்கவும்.',
  'engine.error.unsupportedArchitecture.message': 'இன்ஜினால் "{architecture}" கட்டமைப்பை இயக்க முடியாது.',
  'engine.error.unsupportedArchitecture.hint':
    'புதிய இன்ஜின் இதை ஆதரிக்கக்கூடும். அமைப்புகளில் புதுப்பிப்பு உள்ளதா எனப் பார்க்கவும்.',
  'engine.error.outOfMemory.message': 'மாடலை ஏற்றும்போது இந்தக் கணினியில் நினைவகம் தீர்ந்துவிட்டது.',
  'engine.error.outOfMemory.hint':
    'மற்ற செயலிகளை மூடிவிட்டு மீண்டும் முயலவும், அல்லது சிறிய மாடலைப் பயன்படுத்தவும்.',
  'engine.error.missingFiles.message': 'மாடல் கோப்புறையில் சில கோப்புகள் இல்லை.',
  'engine.error.missingFiles.hint':
    'பதிவிறக்கம் முடிந்ததா எனச் சரிபார்த்து, கோப்புறையை மீண்டும் தேர்ந்தெடுக்கவும்.',
  'engine.error.unreadableModel.message': 'இன்ஜினால் இந்த மாடலைப் படிக்க முடியவில்லை.',
  'engine.error.unreadableModel.hint':
    'இந்த இன்ஜினுக்குப் புரியாத ஓர் அமைப்பிலோ இன்ஜின் பதிப்புக்காகவோ இது மாற்றப்பட்டுள்ளது.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'இந்த மாடலின் அருகில் உள்ள படக் கோப்பு இதற்குப் பொருந்தவில்லை.',
  'engine.error.projector.hint':
    'மாடலின் கோப்புறையில் உள்ள mmproj கோப்புக்குப் பதிலாக, இந்த மாடலுக்காக உருவாக்கப்பட்ட கோப்பை வைக்கவும்; அல்லது படங்கள் இல்லாமல் மாடலை ஏற்ற, அதை நீக்கவும்.',
  'engine.error.adapter.message': 'அடாப்டர் இந்த மாடலுக்குப் பொருந்தவில்லை.',
  'engine.error.adapter.hint': 'இந்த மாடலுக்காக உருவாக்கப்பட்ட அடாப்டரைத் தேர்ந்தெடுக்கவும்.',
  'engine.error.loadFailed.message': 'மாடலை ஏற்ற முடியவில்லை.',
  'engine.error.loadFailed.hint': 'இன்ஜின் தெரிவித்ததை விவரங்களில் காணலாம்.',
  'engine.error.notAnswering.message': 'இன்ஜின் மாடலை ஏற்றியது, ஆனால் பதிலளிக்கத் தொடங்கவில்லை.',
  'engine.error.notAnswering.hint':
    'மாடலை மீண்டும் ஏற்றவும். இது தொடர்ந்து நடந்தால், அமைப்புகளில் வேறு போர்ட்டை முயன்று பார்க்கவும்.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'இன்ஜினுக்கு நினைவகம் தீர்ந்து, அது நின்றுவிட்டது.',
  'engine.error.crashedOutOfMemory.hint':
    'சிறிய சூழலுடன் மாடலை மீண்டும் ஏற்றவும், அல்லது மற்ற செயலிகளை மூடவும்.',
  'engine.error.crashed.message': 'இன்ஜின் எதிர்பாராமல் நின்றுவிட்டது.',
  'engine.error.crashed.hint': 'தொடர, மாடலை மீண்டும் ஏற்றவும்.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'எந்த மாடலும் ஏற்றப்படவில்லை.',
  'chat.error.noModel.hint': 'முதலில் ஒரு மாடலை ஏற்றவும்.',
  'chat.error.overContextLimit':
    'இந்த அரட்டைக்கு {needed} டோக்கன்கள் தேவை, ஆனால் சூழல் வரம்பு {limit}. புதிய அரட்டையைத் தொடங்கவும், செய்தியைச் சுருக்கவும் அல்லது சூழல் வரம்பை அதிகரிக்கவும்.',
  'chat.error.noAnswer.message': 'இன்ஜினால் பதிலளிக்க முடியவில்லை.',
  'chat.error.noAnswer.hint': 'அது தெரிவித்ததை விவரங்களில் காணலாம்.',
  'chat.error.notResponding.message': 'இன்ஜின் பதிலளிப்பதை நிறுத்திவிட்டது.',
  'chat.error.notResponding.hint': 'தொடர, மாடலை மீண்டும் ஏற்றவும்.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'புதுப்பிப்புகளைச் சரிபார்க்க முடியவில்லை.',
  'updates.error.checkFailed.hint': 'உங்கள் இணைய இணைப்பைச் சரிபார்த்து, மீண்டும் முயலவும்.',
  'updates.error.installFailed.message': 'புதுப்பிப்பை நிறுவ முடியவில்லை.',
  'updates.error.installFailed.hint': 'அதற்குப் பதிலாக, புதிய பதிப்பை GitHub-இலிருந்து பதிவிறக்கலாம்.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'பதிவிறக்கம் நின்றுவிட்டது.',
  'library.error.network.hint':
    'உங்கள் இணைய இணைப்பைச் சரிபார்த்து, பின்னர் “மீண்டும் முயல்” என்பதைக் கிளிக் செய்யவும். நின்ற இடத்திலிருந்தே பதிவிறக்கம் தொடரும்.',
  'library.error.damaged.message': 'பதிவிறக்கிய கோப்புகளில் ஒன்று சேதமடைந்திருந்தது.',
  'library.error.damaged.hint': 'அதை மீண்டும் பதிவிறக்க, “மீண்டும் முயல்” என்பதைக் கிளிக் செய்யவும்.',
  'library.error.unavailable.message': 'Hugging Face இந்த மாடலை இனி வழங்குவதில்லை.',
  'library.error.unavailable.hint':
    'இது வேறு இடத்துக்கு நகர்த்தப்பட்டிருக்கலாம் அல்லது தனிப்பட்டதாக மாற்றப்பட்டிருக்கலாம். செயலியின் புதிய பதிப்பில் இது மீண்டும் பட்டியலில் இடம்பெறக்கூடும்.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'போதுமான காலி இடம் இல்லை.',
  'library.error.diskFull.hint':
    'இந்தப் பதிவிறக்கத்துக்கு இன்னும் {size} தேவை, ஆனால் {free} மட்டுமே காலியாக உள்ளது. இடத்தைக் காலிசெய்யவும் அல்லது வேறு மாடல்கள் கோப்புறையைத் தேர்ந்தெடுக்கவும், பின்னர் “மீண்டும் முயல்” என்பதைக் கிளிக் செய்யவும்.',
  'library.error.diskFullNow.hint':
    'பதிவிறக்கத்தின்போது வட்டு நிரம்பிவிட்டது. இடத்தைக் காலிசெய்து, பின்னர் “மீண்டும் முயல்” என்பதைக் கிளிக் செய்யவும்.',
  'library.error.folder.message': 'மாடல்கள் கோப்புறையில் எழுத முடியவில்லை.',
  'library.error.folder.hint':
    'வேறு மாடல்கள் கோப்புறையைத் தேர்ந்தெடுத்து, பின்னர் “மீண்டும் முயல்” என்பதைக் கிளிக் செய்யவும்.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'இதே பெயரில் ஒரு கோப்புறை மாடல்கள் கோப்புறையில் ஏற்கெனவே உள்ளது.',
  'library.error.exists.hint':
    '{folder} கோப்புறையை நகர்த்தவும் அல்லது மறுபெயரிடவும், பின்னர் “மீண்டும் முயல்” என்பதைக் கிளிக் செய்யவும்.',
  'library.error.notInFolder': 'மாடல்கள் கோப்புறையில் உள்ள மாடல்களை மட்டுமே இங்கே நீக்க முடியும்.',
  'library.error.inUse': 'இந்த மாடல் ஏற்றப்பட்டுள்ளது. நீக்கும் முன் அதை இறக்கவும்.',
  'library.error.busy': 'மாடல்கள் கோப்புறையை மாற்றும் முன், பதிவிறக்கங்கள் முடியும் வரை காத்திருக்கவும்.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': '192.168.1.20 அல்லது studio.local:8090 போன்ற முகவரியை உள்ளிடவும்.',
  'network.error.unreachable':
    '{address}-இலிருந்து பதில் எதுவும் வரவில்லை. முகவரியைச் சரிபார்க்கவும்; அந்தக் கணினி இயக்கத்தில் உள்ளதா, இந்த நெட்வொர்க்கில் உள்ளதா, பகிர்கிறதா என்றும் பார்க்கவும்.',
  'network.error.keyNeeded': 'இந்தச் சர்வருக்கு அணுகல் விசை தேவை.',
  'network.error.keyRefused': 'சர்வர் அணுகல் விசையை ஏற்கவில்லை.',
  'network.error.notModelServer': '{address}-இலிருந்து பதில் வந்தது, ஆனால் அது மாடல் சர்வர் அல்ல.',
  'network.error.noModels': 'இந்தச் சர்வரில் அரட்டையடிக்க எந்த மாடலும் இல்லை.',
  'network.error.modelGone': 'சர்வர் அந்த மாடலை இனி வழங்குவதில்லை.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} பதிலளிப்பதை நிறுத்திவிட்டது.',
  'network.error.lostHint':
    'அந்தக் கணினி இயக்கத்தில் உள்ளதா, இந்த நெட்வொர்க்கில் உள்ளதா எனச் சரிபார்த்து, மீண்டும் முயலவும்.',
  'network.error.shareFailed': 'போர்ட் {port}-இல் பகிர்வைத் தொடங்க முடியவில்லை.',
  'network.error.shareFailedHint':
    'வேறொரு செயலி அந்தப் போர்ட்டைப் பயன்படுத்திக்கொண்டிருக்கலாம். அதை மூடிவிட்டு, பகிர்வை ஆஃப் செய்து மீண்டும் ஆன் செய்யவும்.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'அந்தக் கோப்புறை இந்தச் செயலியில் தேர்ந்தெடுக்கப்படவில்லை.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python இன்டர்ப்ரெட்டரைத் தேர்ந்தெடுக்கவும்',
  'dialog.choosePython.message': 'mlx-lm நிறுவப்பட்டுள்ள என்விரான்மென்ட்டின் python கோப்பைத் தேர்ந்தெடுக்கவும்.',
  'dialog.choosePython.button': 'இந்த Python-ஐப் பயன்படுத்து',
  'dialog.chooseModel.title': 'மாடல் கோப்புறையைத் தேர்ந்தெடுக்கவும்',
  'dialog.chooseModel.button': 'மாடலைத் தேர்ந்தெடு',
  'dialog.chooseGguf.title': 'GGUF மாடல் கோப்பைத் தேர்ந்தெடுக்கவும்',
  'dialog.chooseAdapter.title': 'அடாப்டர் கோப்புறையைத் தேர்ந்தெடுக்கவும்',
  'dialog.chooseGgufAdapter.title': 'GGUF அடாப்டர் கோப்பைத் தேர்ந்தெடுக்கவும்',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF மாடல்கள்',
  'dialog.chooseAdapter.button': 'அடாப்டரைத் தேர்ந்தெடு',
  'dialog.chooseModelsFolder.title': 'பதிவிறக்கிய மாடல்களைச் சேமிக்கும் இடத்தைத் தேர்ந்தெடுக்கவும்',
  'dialog.chooseModelsFolder.button': 'இந்தக் கோப்புறையைப் பயன்படுத்து',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': '{app} பற்றி',
  'menu.app.settings': 'அமைப்புகள்…',
  'menu.app.services': 'சேவைகள்',
  'menu.app.hide': '{app}-ஐ மறை',
  'menu.app.hideOthers': 'மற்றவற்றை மறை',
  'menu.app.showAll': 'அனைத்தையும் காட்டு',
  'menu.app.quit': '{app}-இலிருந்து வெளியேறு',
  'menu.file.title': 'கோப்பு',
  'menu.file.newChat': 'புதிய அரட்டை',
  'menu.file.openModel': 'மாடலைத் திற…',
  'menu.file.closeWindow': 'சாளரத்தை மூடு',
  'menu.edit.title': 'திருத்து',
  'menu.edit.undo': 'செயல்தவிர்',
  'menu.edit.redo': 'மீண்டும் செய்',
  'menu.edit.cut': 'வெட்டு',
  'menu.edit.copy': 'நகலெடு',
  'menu.edit.paste': 'ஒட்டு',
  'menu.edit.selectAll': 'அனைத்தையும் தேர்ந்தெடு',
  'menu.view.title': 'காட்சி',
  'menu.view.toggleSidebar': 'பக்கப்பட்டியைக் காட்டு/மறை',
  'menu.view.toggleModelPanel': 'மாடல் பேனலைக் காட்டு/மறை',
  'menu.view.actualSize': 'அசல் அளவு',
  'menu.view.zoomIn': 'பெரிதாக்கு',
  'menu.view.zoomOut': 'சிறிதாக்கு',
  'menu.view.toggleFullScreen': 'முழுத்திரை',
  'menu.window.title': 'சாளரம்',
  'menu.window.minimize': 'சிறிதாக்கு',
  'menu.window.zoom': 'அளவை மாற்று',
  'menu.window.bringAllToFront': 'அனைத்தையும் முன்னால் கொண்டு வா',
  'menu.help.title': 'உதவி',
  'menu.help.disclaimer': 'பொறுப்புத் துறப்பு',
  'menu.help.github': 'GitHub-இல் {app}',
  'menu.help.reportProblem': 'சிக்கலைப் புகாரளி',

  'tray.unload': 'மாடலை இறக்கு',
  'tray.stopLoading': 'ஏற்றுவதை நிறுத்து',
  'tray.load': 'மாடலை ஏற்று',
  'tray.noModels': 'இன்னும் மாடல்கள் இல்லை',
  'tray.allModels': 'அனைத்து மாடல்களும்…',
  'tray.share': 'இந்த நெட்வொர்க்கில் பகிர்',
  'tray.open': '{app}-ஐத் திற',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'குறைந்தபட்சம்',
  'reasoning.effort.low': 'குறைவு',
  'reasoning.effort.medium': 'மிதம்',
  'reasoning.effort.high': 'அதிகம்',
  'reasoning.effort.xhigh': 'மிக அதிகம்',
  'reasoning.effort.max': 'அதிகபட்சம்',

  // Chats in which the model works as an agent.
  'agent.pill': 'ஏஜென்ட்',
  'agent.menuTitle': 'வேலையை மாடலிடம் விடுங்கள்',
  'agent.menuBody':
    'நீங்கள் தேர்ந்தெடுக்கும் கோப்புறையில் இது கோப்புகளைப் படிக்கும், எழுதும், ஒழுங்குபடுத்தும்; கட்டளைகளை இயக்கும்; உங்கள் கனெக்டர்களைப் பயன்படுத்தும்.',
  'agent.chooseFolder': 'கோப்புறையைத் தேர்ந்தெடு…',
  'agent.newFolder': 'காலியான கோப்புறையுடன் தொடங்கு',
  'agent.recentFolders': 'சமீபத்திய கோப்புறைகள்',
  'agent.connectors': 'கனெக்டர்கள்…',
  'agent.turnOff': 'ஆஃப் செய்',
  'agent.noTools':
    '{model} மாடலால் கருவிகளைப் பயன்படுத்த முடியாது, எனவே அது ஏஜென்ட்டாகச் செயல்படாது. கருவிகளைப் பயன்படுத்தக்கூடிய மாடலைத் தேர்ந்தெடுக்கவும்.',
  'agent.mode.label': 'ஏஜென்ட் எப்போது கேட்கும்',
  'agent.mode.ask': 'முதலில் கேள்',
  'agent.mode.askHint': 'ஒவ்வொரு மாற்றத்தையும் கட்டளையையும், அது நடக்கும் முன் நீங்கள் பார்த்து அனுமதிப்பீர்கள்.',
  'agent.mode.auto': 'தானாகச் செயல்படு',
  'agent.mode.autoHint':
    'கோப்புறையில் கேட்காமலேயே கோப்புகளை மாற்றும், கட்டளைகளை இயக்கும். அதற்கு அப்பால் செல்லும் எதற்கும் முன் கேட்கும்.',
  'agent.mode.autoHintCommands':
    'கோப்புறையில் கேட்காமலேயே கோப்புகளை மாற்றும். ஒவ்வொரு கட்டளைக்கும் முன் கேட்கும்.',
  'agent.empty.title': 'என்ன செய்ய வேண்டும்?',
  'agent.empty.body':
    '{model} “{folder}” கோப்புறையில் செயல்படுகிறது. ஒவ்வொரு படியையும் நீங்கள் பார்க்கலாம்; அது செய்யும் மாற்றங்களைச் செயல்தவிர்க்கலாம்.',
  'agent.empty.context':
    'இந்த மாடலில் இப்போது {count} டோக்கன்களுக்கு இடம் உள்ளது. கூடுதல் இடம் இருந்தால் ஏஜென்ட் சிறப்பாகச் செயல்படும்.',
  'agent.empty.raise': '{count} பயன்படுத்து',
  'agent.sentTo': 'கோப்புறையில் அது படிப்பவை, இந்த மாடல் இயங்கும் {place}-க்கு அனுப்பப்படும்.',
  'agent.placeholder': 'வேலையை விவரியுங்கள்',
  'agent.contextHint':
    '{limit} டோக்கன்களில் {used} பயன்பாட்டில் உள்ளன. அரட்டை சூழலை விடப் பெரிதாகும்போது, அதன் முந்தைய பகுதிகள் சுருக்கப்படும்.',
  'agent.step.read': 'படித்தல்',
  'agent.step.list': 'பட்டியல்',
  'agent.step.search': 'தேடல்',
  'agent.step.write': 'எழுதுதல்',
  'agent.step.edit': 'திருத்துதல்',
  'agent.step.move': 'நகர்த்துதல்',
  'agent.step.delete': 'நீக்குதல்',
  'agent.step.folder': 'புதிய கோப்புறை',
  'agent.step.sum': 'கணக்கீடு',
  'agent.step.command': 'இயக்குதல்',
  'agent.status.preparing': 'எழுதப்படுகிறது',
  'agent.status.asking': 'உங்களுக்காகக் காத்திருக்கிறது',
  'agent.status.running': 'இயங்குகிறது',
  'agent.status.done': 'முடிந்தது',
  'agent.status.failed': 'தோல்வியடைந்தது',
  'agent.status.refused': 'அனுமதிக்கப்படவில்லை',
  'agent.status.stopped': 'நிறுத்தப்பட்டது',
  'agent.step.noOutput': 'வெளியீடு எதுவும் இல்லை',
  'agent.step.notShown': 'உள்ளடக்கம் காட்டப்படவில்லை: அது உரை அல்ல, அல்லது மிகப் பெரியது.',
  'agent.writing': 'அடுத்த படி எழுதப்படுகிறது, {count} டோக்கன்கள்',
  'agent.compacted': 'இடம் ஏற்படுத்த, இந்த அரட்டையின் முந்தைய பகுதிகள் சுருக்கப்பட்டன.',
  'agent.ask.change': 'இந்த மாற்றத்தை அனுமதிக்கிறீர்களா?',
  'agent.ask.command': 'இந்தக் கட்டளையை இயக்க அனுமதிக்கிறீர்களா?',
  'agent.ask.connector': '{connector}-ஐப் பயன்படுத்த அனுமதிக்கிறீர்களா?',
  'agent.ask.reachFolder':
    'இதனால் இந்தக் கோப்புறையில் உள்ள கோப்புகளை மட்டுமே மாற்ற முடியும்; இதற்கு இணைய அணுகல் இல்லை.',
  'agent.ask.reachInternet':
    'இது இணையத்தைப் பயன்படுத்தும்; இதனால் இந்தக் கோப்புறையில் உள்ள கோப்புகளை மட்டுமே மாற்ற முடியும்.',
  'agent.ask.reachAll': 'இந்தக் கணினியில் நீங்கள் அணுகக்கூடிய அனைத்தையும் இதனாலும் அணுக முடியும்.',
  'agent.ask.gitHook':
    'நீங்கள் commit செய்யும்போது போன்ற நேரங்களில் Git இந்தக் கோப்பைத் தானாகவே இயக்கும். இது என்ன செய்யும் என்று தெரிந்தால் மட்டும் அனுமதியுங்கள்.',
  'agent.ask.allow': 'அனுமதி',
  'agent.ask.always': 'இந்த அரட்டையில் எப்போதும்',
  'agent.ask.alwaysChanges':
    'இந்த அரட்டை முடியும் வரை, இந்தக் கோப்புறையில் எல்லாக் கோப்பு மாற்றங்களையும் அனுமதிக்கும்',
  'agent.ask.alwaysCommands':
    'இந்த அரட்டை முடியும் வரை, இந்தக் கட்டளையை விட அதிக அணுகல் இல்லாத எல்லாக் கட்டளைகளையும் அனுமதிக்கும்',
  'agent.ask.alwaysThis': 'இந்த அரட்டை முடியும் வரை, இதை மட்டும் அனுமதிக்கும்',
  'agent.ask.alwaysTool': 'இந்த அரட்டை முடியும் வரை, என்ன கேட்கப்பட்டாலும் இந்தக் கருவியை அனுமதிக்கும்',
  'agent.ask.no': 'அனுமதிக்க வேண்டாம்',
  'agent.changed': 'மாற்றப்பட்ட கோப்புகள்: {count}',
  'agent.undo': 'செயல்தவிர்',
  'agent.undone': 'மாற்றங்கள் செயல்தவிர்க்கப்பட்டன',
  'agent.undoSkipped': 'அதன் பிறகு மாறியுள்ளதால் அப்படியே விடப்பட்டவை: {files}',
  'agent.replaced.trash': 'முன்பு இருந்தவை குப்பையில் உள்ளன: {name}',
  'agent.replaced.recycleBin': 'முன்பு இருந்தவை மறுசுழற்சித் தொட்டியில் உள்ளன: {name}',
  'agent.replaced.folder': 'முன்பு இருந்தவை இப்போது {name} கோப்புறையில் உள்ளன',
  'agent.undoPartial':
    'சில கோப்புகளின் நகலை வைத்திருக்க முடியவில்லை, எனவே எல்லாவற்றையும் செயல்தவிர்க்க முடியாது.',
  'agent.undoFirst':
    'முதலில் இந்தப் பதிலில் செய்யப்பட்ட மாற்றங்களைச் செயல்தவிர்க்கவும், அல்லது புதிய செய்தியை எழுதவும்.',
  'agent.notify.asking': 'ஏஜென்ட்டுக்கு உங்கள் அனுமதி தேவை',
  'agent.notify.done': 'ஏஜென்ட் வேலையை முடித்துவிட்டது',
  'agent.error.folderTooWide':
    'இந்தக் கோப்புறையில் ஏஜென்ட் செயல்பட முடியாது; இதில் சிஸ்டம் கோப்புகள், விசைகள் அல்லது உங்களிடம் உள்ள அனைத்தும் இருக்கின்றன. ஏஜென்ட்டுக்குத் தேவையானவை மட்டும் உள்ள கோப்புறையைத் தேர்ந்தெடுக்கவும்.',
  'agent.error.folderGone': 'இந்தக் கோப்புறை இப்போது இல்லை: {folder}',
  'agent.error.busy': 'இந்த அரட்டையில் ஏஜென்ட் இன்னும் வேலை செய்துகொண்டிருக்கிறது.',
  'agent.error.nothingToUndo': 'செயல்தவிர்க்க இனி எதுவும் இல்லை.',
  'agent.undoneFolder': 'செயல்தவிர்த்த மாற்றங்கள் {time}',
  'agent.error.ended': 'ஏஜென்ட் எதிர்பாராமல் நின்றுவிட்டது. தொடர, ஒரு செய்தியை அனுப்பவும்.',
  'dialog.chooseAgentFolder.title': 'ஏஜென்ட் செயல்படுவதற்கான கோப்புறையைத் தேர்ந்தெடுக்கவும்',
  'dialog.startProgram.title': 'ஏஜென்ட்டுக்காக இந்த நிரலைத் தொடங்கவா?',
  'dialog.startProgram.body':
    'ஏஜென்ட் செயல்படும் ஒவ்வொரு முறையும் இது தொடங்கும்; இந்தக் கணினியில் நீங்கள் செய்யக்கூடிய அனைத்தையும் இதனால் செய்ய முடியும். இது என்னவென்று தெரிந்தால் மட்டும் தொடரவும்.',
  'dialog.startProgram.button': 'தொடங்கு',
  'connectors.title': 'கனெக்டர்கள்',
  'connectors.hint':
    'உங்கள் குறிப்புகள், நாட்காட்டி, குறியீட்டுத் தளம் போன்று, ஏஜென்ட்டுக்குக் கூடுதல் கருவிகளைத் தரும் சேவைகளும் நிரல்களும். MCP (Model Context Protocol) ஆதரவுள்ள எதையும் பயன்படுத்தலாம்.',
  'connectors.add': 'சேர்…',
  'connectors.tools': 'கருவிகள்: {count}',
  'connectors.connecting': 'இணைக்கிறது…',
  'connectors.needsSignIn': 'நீங்கள் உள்நுழைய வேண்டும்.',
  'connectors.signIn': 'உள்நுழை…',
  'connectors.finishInBrowser': 'உங்கள் உலாவியில் உள்நுழைவை முடிக்கவும்.',
  'connectors.check': 'மீண்டும் சரிபார்',
  'connectors.edit': '{name}-ஐத் திருத்து',
  'connectors.remove': 'அகற்று',
  'connectors.addTitle': 'கனெக்டரைச் சேர்க்கவும்',
  'connectors.editTitle': 'கனெக்டரைத் திருத்தவும்',
  'connectors.name': 'பெயர்',
  'connectors.kind': 'வகை',
  'connectors.web': 'இணையச் சேவை',
  'connectors.program': 'இந்தக் கணினியில் உள்ள நிரல்',
  'connectors.address': 'முகவரி',
  'connectors.command': 'கட்டளை',
  'connectors.commandHint': 'டெர்மினலில் நீங்கள் தட்டச்சு செய்வது போலவே.',
  'connectors.keys': 'விசைகள்',
  'connectors.keysHintWeb':
    'சேவை கேட்டால் மட்டும்: இவை ஹெடர்களாக அனுப்பப்படும். தனக்கென உள்நுழைவு உள்ள சேவை, இதற்குப் பதிலாக உங்கள் உலாவியில் திறக்கும். விசைகள் குறியாக்கம் செய்யப்பட்டுச் சேமிக்கப்படும்.',
  'connectors.keysHintProgram':
    'நிரல் கேட்டால் மட்டும்: இவை என்விரான்மென்ட் மாறிகளாக அதற்குத் தரப்படும். விசைகள் குறியாக்கம் செய்யப்பட்டுச் சேமிக்கப்படும்.',
  'connectors.addKey': 'விசையைச் சேர்',
  'connectors.keyName': 'விசையின் பெயர்',
  'connectors.keyValue': 'மதிப்பு',
  'connectors.keySaved': 'சேமிக்கப்பட்டது',
  'connectors.removeKey': '{name}-ஐ அகற்று',
  'connectors.trustWeb':
    'ஏஜென்ட் தான் படிப்பவற்றை இந்தச் சேவைக்கு அனுப்பக்கூடும். நீங்கள் நம்பும் சேவைகளை மட்டும் சேர்க்கவும்.',
  'connectors.trustProgram':
    'இந்தக் கணினியில் நீங்கள் செய்யக்கூடிய அனைத்தையும் இந்த நிரலாலும் செய்ய முடியும். நீங்கள் நம்பும் நிரல்களை மட்டும் சேர்க்கவும்.',
  'connectors.save': 'சேமி',
  'connectors.error.name': 'கனெக்டருக்கு ஒரு பெயர் கொடுக்கவும்.',
  'connectors.error.address': 'https:// என்று தொடங்கும் முழு முகவரியை உள்ளிடவும்.',
  'connectors.error.program': 'நிரலைத் தொடங்கும் கட்டளையை உள்ளிடவும்.',
  'connectors.error.secret':
    '“{name}”-ஐப் பயன்படுத்த முடியாது. அதன் பெயரிலும் மதிப்பிலும் இடைவெளிகளோ வரி முறிவுகளோ உள்ளனவா எனச் சரிபார்க்கவும்.',
  'connectors.error.timeout': 'உரிய நேரத்தில் பதில் வரவில்லை.',
}
