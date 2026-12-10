import type { Messages } from '..'

/** Tamil. */
export const ta: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'இந்தக் கணினியில் இன்னும் இயங்காது',
  'unsupported.body':
    'MonstarX Studio மாடல்களை MLX மூலம் இயக்குகிறது; அதற்கு Apple silicon கொண்ட Mac தேவை. llama.cpp வழியாக Windows ஆதரவு வரவிருக்கிறது.',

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
  'topBar.modelLoading': '{model} ஏற்றப்படுகிறது',
  'topBar.modelFailed': '{model} ஏற்றப்படவில்லை',
  'topBar.noModel': 'எந்த மாடலும் ஏற்றப்படவில்லை',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'நீங்கள் தயாரானதும் தொடங்கலாம்',
  'conversation.emptyBody': '{model} ஏற்றப்பட்டு, முழுவதும் இந்தக் கணினியிலேயே இயங்குகிறது.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'மாடலைத் தேர்ந்தெடுக்கவும்',
  'chooser.intro':
    'இந்தக் கணினியில் உள்ள ஒரு MLX மாடலின் கோப்புறையைத் தேர்ந்தெடுக்கவும். அது ஏற்றப்படும் முன் ஓர் அடாப்டரைச் சேர்க்கலாம்.',
  'chooser.chooseFolder': 'மாடல் கோப்புறையைத் தேர்ந்தெடு',
  'chooser.loadedNow': 'இப்போது ஏற்றப்பட்டுள்ளது',
  'chooser.inMemory': 'நினைவகத்தில் {size}',
  'chooser.unload': 'இறக்கு',
  'chooser.recent': 'சமீபத்தியவை',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'அனைத்து மாடல்களும்',
  'modelReview.showInFolder': 'கோப்புறையில் காட்டு',
  'modelReview.format': 'வடிவம்',
  'modelReview.architecture': 'கட்டமைப்பு',
  'modelReview.size': 'அளவு',
  'modelReview.fits': 'நினைவகத்தில் அடங்கும்',
  'modelReview.tightFit': 'நினைவகத்தில் இறுக்கமாக அடங்கும்',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} நினைவகத்தில் ஏற்றப்படுகிறது',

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
  'modelPanel.thinking': 'சிந்தனை',
  'modelPanel.thinkingHint': 'பதிலளிக்கும் முன் மாடலைச் சிந்திக்க விடும். மெதுவானது, ஆனால் பெரும்பாலும் சிறந்தது.',
  'modelPanel.thinkingOn': 'ஆன்',
  'modelPanel.thinkingOff': 'ஆஃப்',
  'modelPanel.context': 'சூழல்',
  'modelPanel.contextHint': 'மாடல் ஒரே நேரத்தில் பார்க்கும் அரட்டையின் அளவு. அதிகமானால் அதிக நினைவகம் தேவைப்படும்.',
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
  'engineSetup.stepTools': 'நிறுவியைப் பதிவிறக்குதல்',
  'engineSetup.stepPython': 'Python-ஐ நிறுவுதல்',
  'engineSetup.stepEngine': 'MLX இன்ஜினை நிறுவுதல்',
  'engineSetup.stepVerify': 'இயங்குகிறதா எனச் சரிபார்த்தல்',

  // Settings.
  'settings.title': 'அமைப்புகள்',
  'settings.appearance': 'தோற்றம்',
  'settings.themeSystem': 'சிஸ்டம்',
  'settings.themeLight': 'லைட்',
  'settings.themeDark': 'டார்க்',
  'settings.apiPort': 'லோக்கல் API போர்ட்',
  'settings.apiPortHint':
    'ஏற்றப்பட்ட மாடலை மற்ற செயலிகள் {url} என்ற முகவரியில் அணுகும். மாற்றம், அடுத்த முறை மாடல் ஏற்றப்படும்போது நடைமுறைக்கு வரும்.',
  'settings.engine': 'இன்ஜின்',
  'settings.engineManaged': 'செயலியால் நிறுவப்பட்டு நிர்வகிக்கப்படுகிறது.',
  'settings.engineCustom': 'உங்கள் என்விரான்மென்ட்: {path}',
  'settings.engineInstalling': 'நிறுவப்படுகிறது…',
  'settings.engineMissing': 'இன்னும் நிறுவப்படவில்லை.',
  'settings.engineSetUp': 'இன்ஜினை அமை',
  'settings.engineReinstall': 'மீண்டும் நிறுவு',
  'settings.engineUseBuiltIn': 'உள்ளமைந்த இன்ஜினைப் பயன்படுத்து',
  'settings.engineUseOwnPython': 'எனது சொந்த Python-ஐப் பயன்படுத்து',
  'settings.engineChooseAnotherPython': 'வேறு Python-ஐத் தேர்ந்தெடு',
  'settings.updates': 'புதுப்பிப்புகள்',
  'settings.updatesDisabled': 'செயலி மூலக் குறியீட்டிலிருந்து இயங்கும்போது ஆஃப் ஆக இருக்கும்.',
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
  'about.responsibility':
    'பரிசோதனைக்கும் ஆராய்ச்சிக்கும் மட்டுமே உருவாக்கப்பட்டது. நீங்கள் இயக்கும் மாடல்களுக்கும், அவற்றைக் கொண்டு நீங்கள் செய்பவற்றுக்கும் நீங்களே பொறுப்பு.',
  'about.readDisclaimer': 'பொறுப்புத் துறப்பைப் படி',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'பரிசோதனைக்கும் ஆராய்ச்சிக்கும் மட்டுமே. நீங்கள் இயக்கும் மாடல்களுக்கு நீங்களே பொறுப்பு.',
  'disclaimerNote.link': 'பொறுப்புத் துறப்பு',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'குறியீட்டை நகலெடு',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'GGUF மாடல்கள் இன்னும் ஆதரிக்கப்படவில்லை.',
  'model.issue.gguf.hint':
    'llama.cpp வழியாக GGUF ஆதரவு திட்டமிடப்பட்டுள்ளது. இப்போதைக்கு ஒரு MLX மாடலைத் தேர்ந்தெடுக்கவும்.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'அந்தக் கோப்புறை இந்தச் செயலியில் தேர்ந்தெடுக்கப்படவில்லை.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python இன்டர்ப்ரெட்டரைத் தேர்ந்தெடுக்கவும்',
  'dialog.choosePython.message': 'mlx-lm நிறுவப்பட்டுள்ள என்விரான்மென்ட்டின் python கோப்பைத் தேர்ந்தெடுக்கவும்.',
  'dialog.choosePython.button': 'இந்த Python-ஐப் பயன்படுத்து',
  'dialog.chooseModel.title': 'மாடல் கோப்புறையைத் தேர்ந்தெடுக்கவும்',
  'dialog.chooseModel.button': 'மாடலைத் தேர்ந்தெடு',
  'dialog.chooseAdapter.title': 'அடாப்டர் கோப்புறையைத் தேர்ந்தெடுக்கவும்',
  'dialog.chooseAdapter.button': 'அடாப்டரைத் தேர்ந்தெடு',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'குறைந்தபட்சம்',
  'reasoning.effort.low': 'குறைவு',
  'reasoning.effort.medium': 'மிதம்',
  'reasoning.effort.high': 'அதிகம்',
  'reasoning.effort.xhigh': 'மிக அதிகம்',
  'reasoning.effort.max': 'அதிகபட்சம்',
}
