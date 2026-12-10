import type { Messages } from '..'

/** Luxembourgish. */
export const lb: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Ier Dir ufänkt',
  'welcome.intro':
    "MonstarX Studio féiert KI-Modeller op Ärem eegene Computer aus. Liest dëst w.e.g. fir d'éischt.",
  'welcome.pointResearch': "D'App ass nëmme fir Experimenter a Fuerschung geduecht.",
  'welcome.pointResponsibility':
    "Si enthält kee Modell. Dir wielt, wat geluede gëtt, an Dir sidd verantwortlech fir d'Modeller, déi Dir ausféiert, a fir dat, wat Dir mat hirem Output maacht.",
  'welcome.pointAbliterated':
    "Bei munche Modeller, déi dacks „abliterated“ oder onzenséiert genannt ginn, gouf d'Sécherheetsverhalen ewechgeholl. Wann Dir esou e Modell ausféiert, maacht Dir dat ganz op Ären eegene Risiko.",
  'welcome.pointLiability':
    "D'Software gëtt esou geliwwert, wéi se ass, ouni iergendeng Garantie. Mir iwwerhuele keng Haftung dofir, wéi se benotzt gëtt.",
  'welcome.acceptance': 'Wann Dir weidermaacht, akzeptéiert Dir de kompletten Haftungsausschloss.',
  'welcome.readDisclaimer': 'Kompletten Haftungsausschloss liesen',
  'welcome.backToSummary': 'Zréck zum Resumé',
  'welcome.englishOnly': 'De kompletten Haftungsausschloss ass op Englesch.',
  'welcome.accept': 'Ech hu verstanen',
  'welcome.quit': 'Beennegen',

  // The language list.
  'language.label': 'Sprooch',
  'language.choose': 'Sprooch auswielen',
  'language.search': 'Sprooche sichen',
  'language.system': 'Wéi op dësem Apparat',
  'language.systemDetail': 'Aktuell {language}',
  'language.noMatch': 'Keng Sprooch passt zu „{query}“.',

  // Small controls used everywhere.
  'common.close': 'Zoumaachen',
  'common.cancel': 'Ofbriechen',
  'common.copy': 'Kopéieren',
  'common.copied': 'Kopéiert',
  'common.copyDetails': 'Detailer kopéieren',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Nach net op dësem Computer',
  'unsupported.body':
    "MonstarX Studio féiert Modeller mat MLX aus, an dofir brauch een e Mac mat Apple-Chip. D'Ënnerstëtzung fir Windows iwwer llama.cpp ass an der Maach.",

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Säiteleescht weisen',
  'sidebar.hide': 'Säiteleescht verstoppen',
  'sidebar.newChat': 'Neien Chat',
  'sidebar.empty': 'Är Chats erschéngen hei.',
  'sidebar.groupToday': 'Haut',
  'sidebar.groupYesterday': 'Gëschter',
  'sidebar.groupPrevious7Days': 'Lescht 7 Deeg',
  'sidebar.groupPrevious30Days': 'Lescht 30 Deeg',
  'sidebar.groupOlder': 'Méi al',
  'sidebar.untitledChat': 'Neien Chat',
  'sidebar.deleteChat': 'Chat läschen',
  'sidebar.confirmDelete': 'Läschen',
  'sidebar.models': 'Modeller',
  'sidebar.settings': 'Astellungen',
  'sidebar.updateAvailable': 'Update disponibel',
  'sidebar.updateReady': 'Update prett',
  'sidebar.updateVersion': 'Versioun {version}',
  'sidebar.updateDownload': 'Eroflueden',
  'sidebar.updateRestart': 'Nei starten',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Modellastellunge weisen',
  'topBar.hideModelSettings': 'Modellastellunge verstoppen',
  'topBar.modelReady': '{model} · Prett · {size}',
  'topBar.modelLoading': '{model} gëtt gelueden',
  'topBar.modelFailed': '{model} gouf net gelueden',
  'topBar.noModel': 'Kee Modell gelueden',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Prett, wann Dir et sidd',
  'conversation.emptyBody': '{model} ass gelueden a leeft komplett op dësem Computer.',
  'conversation.emptyBodyWithAdapter':
    '{model} mat {adapter} ass gelueden a leeft komplett op dësem Computer.',
  'conversation.scrollToLatest': 'Bei déi neist Noriicht scrollen',
  'conversation.loadingModel': '{model} gëtt gelueden…',
  'conversation.showLoading': 'Weisen',
  'conversation.noModel': 'Luet e Modell, fir dësen Chat weiderzeféieren.',
  'conversation.chooseModel': 'Modell auswielen',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Beaarbechten an nei schécken',
  'message.editField': 'Noriicht beaarbechten',
  'message.sendEdit': 'Schécken',
  'message.retry': 'Nei probéieren',
  'message.waiting': 'Waarden op de Modell',
  'message.reading': 'Chat gëtt gelies, {processed} vun {total} Tokens',
  'message.thinking': 'Denkt no',
  'message.thinkingFor': 'Denkt zënter {duration} no',
  'message.thoughts': 'Gedanken',
  'message.thoughtFor': '{duration} nogeduecht',
  'message.stopped': 'Gestoppt',
  'message.lengthLimit': 'Maximal Äntwertlängt erreecht',
  'message.continue': 'Weidermaachen',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Erhéicht „{setting}“ an de Modellastellungen, fir méi laang Äntwerten ze kréien.',
  'message.speed': '{rate} Tokens/s',
  'message.timeToFirstToken': '{duration} bis zum éischten Token',
  'message.replyTokens': '{count} Tokens',
  'message.promptTokens':
    'Prompt: {prompt} Tokens, dovun {cached} aus der vireger Ronn nees benotzt',

  // The composer: where messages are written.
  'composer.label': 'Noriicht',
  'composer.placeholder': 'Frot, wat Dir wëllt',
  'composer.send': 'Schécken',
  'composer.stop': 'Stoppen (Esc)',
  'composer.busyElsewhere': 'An engem aneren Chat leeft nach eng Äntwert',
  'composer.modelHint': "{model}. Klickt fir d'Modellastellungen.",
  'composer.modelHintWithAdapter': "{model} mam Adapter {adapter}. Klickt fir d'Modellastellungen.",
  'composer.thinking': 'Nodenken',
  'composer.thinkingOff': 'Nodenken aus',
  'composer.thinkingEffort': 'Nodenken · {effort}',
  'composer.thinkingHint': 'De Modell nodenke loossen, ier en äntwert',
  'composer.thinkingChoiceOff': 'Aus',
  'composer.contextHint':
    '{used} vun {limit} Tokens benotzt. Wann en Chat méi laang gëtt wéi de Kontext, ginn déi eelst Noriichte fortgelooss.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Modell auswielen',
  'chooser.intro':
    'Wielt den Dossier vun engem MLX-Modell op dësem Computer aus. Dir kënnt en Adapter derbäisetzen, ier de Modell geluede gëtt.',
  'chooser.chooseFolder': 'Modelldossier auswielen',
  'chooser.loadedNow': 'Elo gelueden',
  'chooser.inMemory': '{size} am Aarbechtsspäicher',
  'chooser.unload': 'Entlueden',
  'chooser.recent': 'Rezent benotzt',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'All Modeller',
  'modelReview.showInFolder': 'Am Dossier weisen',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architektur',
  'modelReview.size': 'Gréisst',
  'modelReview.fits': 'Passt an den Aarbechtsspäicher',
  'modelReview.tightFit': 'Passt knapp an den Aarbechtsspäicher',
  'modelReview.tooLarge': 'Méi grouss wéi den Aarbechtsspäicher',
  'modelReview.context': 'Kontext',
  'modelReview.contextValue': 'Bis zu {count} Tokens',
  'modelReview.supports': 'Ënnerstëtzt',
  'modelReview.supportsThinking': 'Nodenken',
  'modelReview.supportsImages': 'Biller',
  'modelReview.supportsTools': 'Tools',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Keen',
  'modelReview.addAdapter': 'Adapter derbäisetzen',
  'modelReview.removeAdapter': 'Ewechhuelen',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind}-Rang {rank}',
  'modelReview.adapterRank': 'Adapter-Rang {rank}',
  'modelReview.adapterLayers': '{count} Schichten',
  'modelReview.load': 'Modell lueden',
  'modelReview.tryAgain': 'Nei probéieren',

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} ginn an den Aarbechtsspäicher gelueden',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Onbekannt',
  'modelFormat.fullPrecision': 'voll Prezisioun',
  'modelFormat.bits': '{bits}-Bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-Bit, e puer Schichten {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Modellastellungen',
  'modelPanel.empty': "D'Astellungen erschéngen hei, soubal e Modell gelueden ass.",
  'modelPanel.chooseModel': 'Modell auswielen',
  'modelPanel.adapterOn': 'Adapter aktiv',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'an {time} gelueden',
  'modelPanel.changeModel': 'Modell wiesselen',
  'modelPanel.unload': 'Entlueden',
  'modelPanel.thinking': 'Nodenken',
  'modelPanel.thinkingHint': 'Léisst de Modell nodenken, ier en äntwert. Méi lues, dacks besser.',
  'modelPanel.thinkingOn': 'Un',
  'modelPanel.thinkingOff': 'Aus',
  'modelPanel.context': 'Kontext',
  'modelPanel.contextHint':
    'Wéi vill vum Chat de Modell op eemol gesäit. Méi Kontext brauch méi Aarbechtsspäicher.',
  'modelPanel.contextHintMemory':
    'Wéi vill vum Chat de Modell op eemol gesäit. Jiddwer Gréisst weist, wéi vill Aarbechtsspäicher en Chat vun där Längt brauch.',
  'modelPanel.contextHintOver':
    'En Chat vun där Längt brauch ongeféier {needed}, an dëse Computer huet mam geluedene Modell nach ongeféier {spare} fräi. Laang Chats gi méi lues oder stoppen.',
  'modelPanel.tokens': '{count} Tokens',
  'modelPanel.overMemory': '{size} (passt net)',
  'modelPanel.replyLength': 'Äntwertlängt',
  'modelPanel.replyLengthHint': 'Déi maximal Längt vun enger Äntwert, Nodenken abegraff.',
  'modelPanel.thinkingLimit': "Limitt fir d'Nodenken",
  'modelPanel.thinkingLimitNone': 'Keng Limitt',
  'modelPanel.thinkingLimitHint':
    "D'Nodenken hält no {limit} Tokens op, sou datt vun der Äntwertlängt nach mindestens {answer} Tokens fir déi eigentlech Äntwert bleiwen.",
  'modelPanel.thinkingLimitHintNone':
    "D'Nodenken kann déi ganz Äntwertlängt notzen. Setzt eng Limitt, fir datt Plaz fir déi eigentlech Äntwert bleift.",
  'modelPanel.systemPrompt': 'Systemprompt',
  'modelPanel.systemPromptHint': 'Uweisungen, déi de Modell an all Chat befollegt.',
  'modelPanel.systemPromptPlaceholder': 'Keen',
  'modelPanel.more': 'Méi',
  'modelPanel.temperature': 'Temperatur',
  'modelPanel.temperatureHint': 'Méi héich bréngt méi Variatioun. Méi niddreg ass méi previsibel.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': "Limitéiert d'Auswiel op déi wahrscheinlechst Wierder. 1 schalt et aus.",
  'modelPanel.reset': 'Op Modellstandard zrécksetzen',
  'modelPanel.localApi': 'Lokal API',
  'modelPanel.localApiIntro':
    "Appen, déi d'OpenAI-API ënnerstëtzen, kënnen dëse Modell benotzen, soulaang e gelueden ass.",
  'modelPanel.apiAddress': 'Adress',
  'modelPanel.copyApiAddress': 'Adress kopéieren',
  'modelPanel.apiModel': 'Modell',
  'modelPanel.copyApiModel': 'Modell kopéieren',
  'modelPanel.fallbackPort':
    'De Port {preferred} war besat, dofir leeft de Modell dës Kéier um Port {port}.',
  'modelPanel.engineLog': 'Engine-Protokoll',
  'modelPanel.engineLogLoading': 'Gëtt gelueden…',
  'modelPanel.engineLogEmpty': 'Nach näischt.',
  'modelPanel.engineLogRefresh': 'Nei lueden',
  'modelPanel.engineLogCopy': 'Protokoll kopéieren',

  // Installing the engine that runs models.
  'engineSetup.title': 'Engine ariichten',
  'engineSetup.intro':
    "MonstarX Studio féiert Modeller mat MLX aus. Beim Ariichte gi Python an d'Engine an den eegenen Dossier vun der App erofgelueden. Soss ännert sech näischt op dësem Computer.",
  'engineSetup.start': 'Engine ariichten',
  'engineSetup.tryAgain': 'Nei probéieren',
  'engineSetup.useOwnPython': 'Meng eege Python-Ëmgéigend benotzen',
  'engineSetup.installingTitle': 'Engine gëtt ageriicht',
  'engineSetup.installingIntro': 'Dat dauert e puer Minutten a muss just eemol gemaach ginn.',
  'engineSetup.stepTools': 'Installatiounsprogramm eroflueden',
  'engineSetup.stepPython': 'Python installéieren',
  'engineSetup.stepEngine': 'MLX-Engine installéieren',
  'engineSetup.stepVerify': 'Préiwen, ob alles fonctionéiert',

  // Settings.
  'settings.title': 'Astellungen',
  'settings.appearance': 'Ausgesinn',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Hell',
  'settings.themeDark': 'Däischter',
  'settings.apiPort': 'Port vun der lokaler API',
  'settings.apiPortHint':
    'Aner Appen erreechen e geluedene Modell ënner {url}. Eng Ännerung gëllt, wann déi nächst Kéier e Modell geluede gëtt.',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Vun der App installéiert a geréiert.',
  'settings.engineCustom': 'Är Ëmgéigend: {path}',
  'settings.engineInstalling': 'Gëtt installéiert…',
  'settings.engineMissing': 'Nach net installéiert.',
  'settings.engineSetUp': 'Engine ariichten',
  'settings.engineReinstall': 'Nei installéieren',
  'settings.engineUseBuiltIn': 'Integréiert Engine benotzen',
  'settings.engineUseOwnPython': 'Mäin eegene Python benotzen',
  'settings.engineChooseAnotherPython': 'En anere Python auswielen',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': "Aus, soulaang d'App aus dem Quellcode leeft.",
  'settings.updatesLatest': 'Dir hutt déi neist Versioun.',
  'settings.updatesNotChecked': 'Nach net gesicht.',
  'settings.updatesChecking': 'Sich no Updates…',
  'settings.updatesAvailable': 'Versioun {version} kann erofgeluede ginn.',
  'settings.updatesDownloading': 'Versioun {version} gëtt erofgelueden, {percent} %',
  'settings.updatesReady':
    "Versioun {version} ass prett. Si gëtt installéiert, wann d'App nei gestart gëtt.",
  'settings.updatesCheckNow': 'Elo sichen',
  'settings.updatesDownload': 'Eroflueden',
  'settings.updatesRestart': 'Fir den Update nei starten',
  'settings.updatesTryAgain': 'Nei probéieren',
  'settings.updatesDownloadFromGitHub': 'Vu GitHub eroflueden',
  'settings.autoUpdate': 'Automatesch no Updates sichen',
  'settings.autoUpdateHint':
    "Sicht op GitHub no enger neier Versioun, wann d'App start an all puer Stonnen.",
  'settings.about': 'Info',
  'settings.aboutHint': 'Versioun {version}. Gratis an Open Source.',
  'settings.aboutOpen': 'Info an Haftungsausschloss',

  // About the app and its makers.
  'about.title': 'Iwwer MonstarX Studio',
  'about.pages': 'Säit',
  'about.pageAbout': 'Info',
  'about.pageDisclaimer': 'Haftungsausschloss',
  'about.version': 'Versioun {version}',
  'about.summary':
    'Féiert e lokale Modell aus engem Dossier op Ärem Computer aus, op Wonsch mat engem Adapter, hannert enger propperer Chatfënster an enger lokaler API.',
  'about.openSource':
    'MonstarX Studio ass en Open-Source-Projet. Jiddereen däerf en ënner der {license}-Lizenz benotzen, säi Code liesen, en änneren an deelen.',
  'about.author': 'Auteur',
  'about.company': 'Firma',
  'about.source': 'Quellcode',
  'about.sourceValue': 'Open Source',
  'about.viewOnGitHub': 'Op GitHub ukucken',
  'about.responsibility':
    "Nëmme fir Experimenter a Fuerschung geduecht. Dir sidd verantwortlech fir d'Modeller, déi Dir ausféiert, a fir dat, wat Dir mat hinne maacht.",
  'about.readDisclaimer': 'Haftungsausschloss liesen',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    "Nëmme fir Experimenter a Fuerschung. Dir sidd fir d'Modeller verantwortlech, déi Dir ausféiert.",
  'disclaimerNote.link': 'Haftungsausschloss',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Code kopéieren',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'Dat ass keen Dossier.',
  'model.issue.notAFolder.hint': "Wielt den Dossier aus, an deem d'Modellfichiere sinn.",
  'model.issue.isAdapter.message': 'Dësen Dossier ass en Adapter, kee Modell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Wielt de Modell aus, fir deen e gemaach gouf, a setzt dësen Dossier da mat „{button}“ derbäi.',
  'model.issue.noConfig.message': 'An dësem Dossier ass keng liesbar config.json.',
  'model.issue.noConfig.hint':
    'E Modelldossier brauch eng config.json nieft senge Gewiichtsfichieren.',
  'model.issue.unsupportedArchitecture.message':
    'Déi installéiert Engine kann d\'Architektur "{architecture}" nach net ausféieren.',
  'model.issue.unsupportedArchitecture.hint':
    'Eng méi nei Engine ënnerstëtzt se vläicht. Sicht an den Astellungen no engem Update.',
  'model.issue.gguf.message': 'GGUF-Modeller ginn nach net ënnerstëtzt.',
  'model.issue.gguf.hint':
    "D'Ënnerstëtzung fir GGUF iwwer llama.cpp ass geplangt. Wielt fir de Moment en MLX-Modell aus.",
  'model.issue.noWeights.message': 'An dësem Dossier si keng Modellgewiichter.',
  'model.issue.noWeights.hint':
    'Wielt en Dossier aus, an deem .safetensors-Fichieren an eng config.json sinn.',
  'model.issue.pytorch.message': 'Dat ass e PyTorch-Modell, keng MLX-Konvertéierung.',
  'model.issue.pytorch.hint':
    'Konvertéiert e mat mlx_lm.convert oder luet eng MLX-Versioun vum Modell erof.',
  'model.issue.unreadableWeights.message': '{file} konnt net gelies ginn.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Den Download ass vläicht net komplett.',
  'model.issue.memoryTight.message':
    'Dëse Modell brauch de gréissten Deel vum GPU-Späicher vun dësem Computer ({size} vun {limit}).',
  'model.issue.memoryTight.hint':
    'Maacht aner Appen zou, ier Dir e luet, an haalt de Kontext kuerz.',
  'model.issue.memoryTooLarge.message':
    'Dëse Modell ass méi grouss wéi de GPU-Späicher vun dësem Computer ({size} vun {limit}).',
  'model.issue.memoryTooLarge.hint':
    'E leeft ganz lues oder léisst sech net lueden. Eng méi kleng Quantiséierung fonctionéiert besser.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Dat ass e PyTorch-Adapter (PEFT), keen MLX-Adapter.',
  'adapter.issue.pytorch.hint':
    'MLX-Modeller brauchen en Adapter, dee mat mlx-lm trainéiert oder konvertéiert gouf.',
  'adapter.issue.notAnAdapter.message': 'Dësen Dossier ass keen MLX-Adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'An engem Adapterdossier sinn {weights} an {config}.',
  'adapter.issue.unreadable': 'Den Adapter konnt net gelies ginn.',
  'adapter.issue.wrongModel.message': 'Dësen Adapter gouf fir en anere Modell wéi {model} gemaach.',
  'adapter.issue.wrongModel.hint':
    '{missing} vun den {total} Schichten, déi en ännert, gëtt et an dësem Modell net.',
  'adapter.issue.wrongSize.message': 'Dësen Adapter passt net zu {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} vun den {total} Schichten, déi en ännert, hunn an dësem Modell eng aner Gréisst.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': "D'Engine konnt net installéiert ginn.",
  'environment.error.installFailed.hint':
    'Préift Är Internetverbindung a probéiert et dann nach eng Kéier.',
  'environment.error.customPython.message':
    'Déi gewielt Python-Ëmgéigend ka keng MLX-Modeller ausféieren.',
  'environment.error.customPython.hint':
    'Installéiert mlx-lm dodran oder wiesselt an den Astellungen zréck op déi integréiert Engine.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': "D'Engine ass nach net ageriicht.",
  'engine.error.notSetUp.hint':
    "Schléisst d'Ariichte vun der Engine of a luet de Modell dann nach eng Kéier.",
  'engine.error.noFreePort': 'Op dësem Computer gouf kee fräien Netzwierkport fonnt.',
  'engine.error.portTaken.message':
    'Eng aner App huet ugefaangen, de Port {port} ze benotzen, wärend de Modell geluede gouf.',
  'engine.error.portTaken.hint':
    'Luet de Modell nach eng Kéier oder wielt an den Astellungen en anere Port.',
  'engine.error.unsupportedArchitecture.message':
    'D\'Engine kann d\'Architektur "{architecture}" net ausféieren.',
  'engine.error.unsupportedArchitecture.hint':
    'Eng méi nei Engine ënnerstëtzt se vläicht. Sicht an den Astellungen no engem Update.',
  'engine.error.outOfMemory.message':
    'Beim Luede vum Modell hat dëse Computer keen Aarbechtsspäicher méi.',
  'engine.error.outOfMemory.hint':
    'Maacht aner Appen zou a probéiert nach eng Kéier, oder benotzt e méi klenge Modell.',
  'engine.error.missingFiles.message': 'Am Modelldossier feele Fichieren.',
  'engine.error.missingFiles.hint':
    'Préift, ob den Download fäerdeg ass, a wielt den Dossier dann nach eng Kéier aus.',
  'engine.error.unreadableModel.message': "D'Engine konnt dëse Modell net liesen.",
  'engine.error.unreadableModel.hint':
    'E gouf an engem Layout oder fir eng Engine-Versioun konvertéiert, déi dës Engine net versteet.',
  'engine.error.loadFailed.message': 'De Modell konnt net geluede ginn.',
  'engine.error.loadFailed.hint': "D'Detailer weisen, wat d'Engine gemellt huet.",
  'engine.error.notAnswering.message':
    "D'Engine huet de Modell gelueden, awer net ugefaangen ze äntweren.",
  'engine.error.notAnswering.hint':
    'Luet de Modell nach eng Kéier. Wann dat ëmmer erëm geschitt, probéiert an den Astellungen en anere Port.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message':
    "D'Engine hat keen Aarbechtsspäicher méi a gouf gestoppt.",
  'engine.error.crashedOutOfMemory.hint':
    'Luet de Modell nach eng Kéier mat engem méi kuerze Kontext oder maacht aner Appen zou.',
  'engine.error.crashed.message': "D'Engine gouf onerwaart gestoppt.",
  'engine.error.crashed.hint': 'Luet de Modell nach eng Kéier, fir weiderzemaachen.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Et ass kee Modell gelueden.',
  'chat.error.noModel.hint': "Luet fir d'éischt e Modell.",
  'chat.error.overContextLimit':
    "Dësen Chat brauch {needed} Tokens, mee d'Kontextlimitt läit bei {limit}. Fänkt en neien Chat un, kierzt d'Noriicht oder erhéicht d'Kontextlimitt.",
  'chat.error.noAnswer.message': "D'Engine konnt net äntweren.",
  'chat.error.noAnswer.hint': "D'Detailer weisen, wat se gemellt huet.",
  'chat.error.notResponding.message': "D'Engine reagéiert net méi.",
  'chat.error.notResponding.hint': 'Luet de Modell nach eng Kéier, fir weiderzemaachen.',

  // Why an update failed.
  'updates.error.checkFailed.message': "D'Sich no Updates huet net geklappt.",
  'updates.error.checkFailed.hint': 'Préift Är Internetverbindung a probéiert nach eng Kéier.',
  'updates.error.installFailed.message': 'Den Update konnt net installéiert ginn.',
  'updates.error.installFailed.hint': 'Dir kënnt déi nei Versioun amplaz vu GitHub eroflueden.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Dësen Dossier gouf net an dëser App ausgewielt.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python-Interpreter auswielen',
  'dialog.choosePython.message':
    'Wielt de python-Fichier vun enger Ëmgéigend aus, an där mlx-lm installéiert ass.',
  'dialog.choosePython.button': 'Dëse Python benotzen',
  'dialog.chooseModel.title': 'Modelldossier auswielen',
  'dialog.chooseModel.button': 'Modell auswielen',
  'dialog.chooseAdapter.title': 'Adapterdossier auswielen',
  'dialog.chooseAdapter.button': 'Adapter auswielen',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Iwwer {app}',
  'menu.app.settings': 'Astellungen…',
  'menu.app.services': 'Déngschter',
  'menu.app.hide': '{app} verstoppen',
  'menu.app.hideOthers': 'Déi aner verstoppen',
  'menu.app.showAll': 'All weisen',
  'menu.app.quit': '{app} beennegen',
  'menu.file.title': 'Fichier',
  'menu.file.newChat': 'Neien Chat',
  'menu.file.openModel': 'Modell opmaachen…',
  'menu.file.closeWindow': 'Fënster zoumaachen',
  'menu.edit.title': 'Beaarbechten',
  'menu.edit.undo': 'Réckgängeg maachen',
  'menu.edit.redo': 'Widderhuelen',
  'menu.edit.cut': 'Ausschneiden',
  'menu.edit.copy': 'Kopéieren',
  'menu.edit.paste': 'Afügen',
  'menu.edit.selectAll': 'Alles auswielen',
  'menu.view.title': 'Usiicht',
  'menu.view.toggleSidebar': 'Säiteleescht weisen/verstoppen',
  'menu.view.toggleModelPanel': 'Modellastellunge weisen/verstoppen',
  'menu.view.actualSize': 'Originalgréisst',
  'menu.view.zoomIn': 'Vergréisseren',
  'menu.view.zoomOut': 'Verklengeren',
  'menu.view.toggleFullScreen': 'Vollbildmodus un/aus',
  'menu.window.title': 'Fënster',
  'menu.window.minimize': 'Miniméieren',
  'menu.window.zoom': 'Zoomen',
  'menu.window.bringAllToFront': 'All no vir bréngen',
  'menu.help.title': 'Hëllef',
  'menu.help.disclaimer': 'Haftungsausschloss',
  'menu.help.github': '{app} op GitHub',
  'menu.help.reportProblem': 'Problem mellen',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Niddreg',
  'reasoning.effort.medium': 'Mëttel',
  'reasoning.effort.high': 'Héich',
  'reasoning.effort.xhigh': 'Ganz héich',
  'reasoning.effort.max': 'Maximal',
}
