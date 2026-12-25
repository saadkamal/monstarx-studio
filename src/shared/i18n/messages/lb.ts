import type { Messages } from '..'

/** Luxembourgish. */
export const lb: Messages = {
  'router.review': 'Vum anere Modell iwwerpréiwe loossen',
  'router.reviewPrompt': 'Iwwerpréif dës Äntwert. Nenn eventuell Feeler a schlo Verbesserunge vir.',
  'router.needKey': 'Däin OpenRouter-API-Schlëssel verbannen',
  'router.getKey': 'En API-Schlëssel kréien',
  'router.notice':
    'Deng Messagen an Unhäng ginn un OpenRouter an un de Modellubidder geschéckt. Deng OpenRouter-Tariffer gëllen.',
  'router.search': 'No Modell oder Ubidder sichen',
  'router.free': 'Gratis',
  'router.noMatches': 'Kee Modell entsprécht dëse Filteren.',
  'router.compare': 'Mat engem lokale Modell vergläichen',
  'router.chooseLocal': 'Lued e lokale Modell fir ze vergläichen.',
  'router.loadLocal': 'Lued {model} fir dëse Verglach weiderzeféieren.',
  'router.pairedHint':
    'Béid Modeller äntweren op all Message. Bei Nofroe gesäit all Modell nëmme seng eege viregt Äntwerten.',
  'router.follow': 'Mat dësem Modell weiderfueren',
  'router.context': '{count} Kontext-Token',
  'router.rates': '{input} Input · {output} Output pro Millioun Token',
  'router.catalogError': 'OpenRouter konnt deng Modeller net oplëschten.',
  'router.keyStorage': 'Sécher Schlëssellagerung ass op dësem Computer net disponibel.',
  'router.unavailable': 'Dëse Schlëssel huet keen Zougang méi zum Modell.',
  'router.interrupted': 'Den Ubidder huet d’Äntwert ënnerbrach.',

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
  'welcomeStore.title': 'Wëllkomm am MonstarX Studio',
  'welcomeStore.intro': 'Staark KI-Modeller, déi direkt op Ärem Computer lafen.',
  'welcomeStore.pointOffline':
    'Fonctionéiert offline. Am Fliger, am Zuch, iwwerall: soubal e Modell op Ärem Computer ass, braucht Dir keng Internetverbindung méi.',
  'welcomeStore.pointFree': 'De lokale Chat ass gratis, ouni Kont oder Käschte pro Token.',
  'welcomeStore.pointPrivate':
    'A lokale Chatte bleiwen deng Messagen an Dateien op dësem Computer.',
  'welcomeStore.pointCareful':
    'Wéi all KI kënnen och Modeller Feeler maachen, préift dofir alles, wat wichteg ass. Dir kënnt eng Äntwert direkt aus der App mellen.',
  'welcomeStore.start': 'Ufänken',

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
  'common.memoryInUse': 'Benotzt {size} Aarbechtsspäicher',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Nach net op dësem Computer',
  'unsupported.body':
    'MonstarX Studio féiert Modeller mat MLX op engem Mac mat Apple-Chip aus, a mat llama.cpp op Windows. Op dësem Computer geet dat net.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Prett · op {host}',
  'topBar.modelLoading': '{model} gëtt gelueden',
  'topBar.modelFailed': '{model} gouf net gelueden',
  'topBar.noModel': 'Kee Modell gelueden',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Prett, wann Dir et sidd',
  'conversation.emptyBody': '{model} ass gelueden a leeft komplett op dësem Computer.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    "{model} leeft op {host}. Är Noriichte ginn iwwer d'Netzwierk un dee Computer geschéckt.",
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
  'report.open': 'Dës Äntwert mellen',
  'report.title': 'Dës Äntwert mellen',
  'report.intro':
    'Wann eng Äntwert schiedlech oder beleidegend ass, sot eis et w.e.g. Är E-Mail-App geet mat enger Meldung un {email} op, an et gëtt näischt geschéckt, bis Dir se selwer schéckt.',
  'report.contents':
    "D'Meldung enthält d'Äntwert, den Numm vum Modell an d'Versioun vun der App. Är Noriicht gëtt fortgelooss; setzt se derbäi, wann et hëlleft.",
  'report.prompt': 'Wat war un dëser Äntwert net an der Rei?',
  'report.send': 'E-Mail opmaachen',
  'report.copy': 'Meldung kopéieren',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': "D'ugehaange Fichiere brauchen ongeféier {count} Tokens.",

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Fichieren unhänken',
  'composer.dropFiles': 'Fichieren hei ofleeën, fir se unzehänken',
  'composer.removeFile': '{name} ewechhuelen',
  'composer.readingFile': 'Gëtt gelies…',
  'composer.dismissProblems': 'Zoumaachen',
  'composer.imagesNotRead':
    "Dëse Modell ka keng Biller liesen. Huelt se ewech, fir d'Noriicht ze schécken.",
  // {count} is short, such as "12k".
  'attachment.tokens': 'Ongeféier {count} Tokens',
  'attachment.viewImage': '{name} ukucken',
  'attachment.viewText': 'Den Text weisen, deen aus {name} gelies gouf',
  'attachment.textNote': 'Dat ass den Text, deen de Modell aus dem Fichier liest.',
  'attachment.problem.unsupported':
    '{name} kann net ugehaange ginn. Dir kënnt Text- a Codefichieren, PDFen, Word-, Excel-, PowerPoint- an OpenDocument-Fichieren a Biller unhänken.',
  'attachment.problem.convertFirst':
    '{name} ass an engem eelere Format oder an engem Apple-Format. Späichert en als PDF oder als méi neie Word-, Excel- oder PowerPoint-Fichier, fir en unzehänken.',
  'attachment.problem.imageFormat':
    '{name} ass an engem Bildformat, dat hei net ka gelies ginn. Hänkt amplaz e PNG, JPEG, WebP oder GIF un.',
  'attachment.problem.imagesUnsupported':
    '{name} ass e Bild, an dëse Modell ka keng Biller liesen.',
  'attachment.problem.tooLarge': '{name} ass ze grouss, fir ugehaangen ze ginn.',
  'attachment.problem.tooLong': '{name} huet méi Text, wéi e Modell op eemol liese kann.',
  'attachment.problem.noText':
    '{name} huet kee liesbaren Text. E gescannt Dokument enthält nëmme Biller vu senge Säiten.',
  'attachment.problem.locked':
    '{name} ass mat engem Passwuert geschützt. Späichert eng Kopie ouni Passwuert, fir se unzehänken.',
  'attachment.problem.unreadable': '{name} konnt net gelies ginn. Vläicht ass e beschiedegt.',
  'attachment.problem.tooMany': 'Eng Noriicht ka bis zu {count} Fichieren enthalen.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Sot Moien a stellt Iech an engem kuerze Saz vir.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Modell auswielen',
  'chooser.intro':
    'Luet hei ënnen e Modell erof oder maacht den Dossier vun engem MLX-Modell op dësem Computer op. Dir kënnt en Adapter derbäisetzen, ier de Modell geluede gëtt.',
  'chooser.chooseFolder': 'Modelldossier auswielen',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Luet hei ënnen e Modell erof oder maacht e GGUF-Modellfichier op dësem Computer op. Dir kënnt en Adapter derbäisetzen, ier de Modell geluede gëtt.',
  'chooser.chooseFile': 'GGUF-Fichier auswielen',
  'chooser.loadedNow': 'Elo gelueden',
  'chooser.inMemory': '{size} am Aarbechtsspäicher',
  'chooser.unload': 'Entlueden',
  'chooser.connect': 'Mat engem Server verbannen',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Op {host}',
  'chooser.disconnect': 'Trennen',

  // Connecting to a model on another computer.
  'connect.title': 'Mat engem Server verbannen',
  'connect.intro':
    "Chatt mat engem Modell, deen op engem anere Computer leeft. Dee Computer deelt säi Modell iwwer MonstarX Studio, LM Studio, Ollama oder iergendee Server, deen d'OpenAI-API ënnerstëtzt.",
  'connect.found': 'An dësem Netzwierk',
  'connect.search': "D'Netzwierk duerchsichen",
  'connect.searching': 'Gëtt gesicht…',
  'connect.looking': 'Sich no Serveren…',
  'connect.nothingFound':
    "Nach näischt fonnt. Computere mat MonstarX Studio, déi e Modell deelen, erschéngen hei automatesch. Duerchsicht d'Netzwierk, fir LM Studio an Ollama op anere Computeren ze fannen.",
  'connect.thisComputer': 'Dëse Computer',
  'connect.address': 'Adress',
  'connect.addressPlaceholder': '192.168.1.20 oder studio.local:8090',
  'connect.key': 'Zougangsschlëssel',
  'connect.keyPlaceholder': 'Wann de Server een huet',
  'connect.connect': 'Verbannen',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Serveren',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} op {host}',
  'connect.use': 'Benotzen',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-kompatibele Server',

  'connections.title': 'An dësem Netzwierk gedeelt',
  'connections.none': 'Keng Computere verbonnen',
  'connections.one': '1 Computer verbonnen',
  'connections.many': '{count} Computere verbonnen',
  'connections.replying': 'Äntwert gëtt geschriwwen',
  'connections.present': 'Verbonnen',
  'connections.activeNow': 'Elo aktiv',
  'connections.lastSeen': 'Lescht Ufro {time}',
  'connections.computerReplying': '{computer} (Äntwert gëtt geschriwwen)',
  'connections.hint':
    'Aner Computere verbanne sech mat dëser Adress an dem Zougangsschlëssel aus den Astellungen.',
  'connections.settings': "Astellunge fir d'Deelen",
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Är Modeller',
  'chooser.deleteModel': 'Modell läschen',
  'chooser.confirmDelete': 'Läschen',
  'chooser.removeFromList': 'Aus der Lëscht ewechhuelen',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Modell eroflueden',
  'download.button': 'Eroflueden',
  'download.open': 'Opmaachen',
  'download.resume': 'Weidermaachen',
  'download.retry': 'Nei probéieren',
  'download.cancel': 'Download ofbriechen',
  // Shown while another download runs first.
  'download.waiting': 'Am Waarden',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'nach {time}',
  'download.paused': 'Pauséiert bei {percent}',
  'download.showMore':
    'Nach {count} weisen, déi méi Aarbechtsspäicher brauchen, wéi dëse Computer huet',
  'download.showLess': 'Modeller verstoppen, déi méi Aarbechtsspäicher brauchen',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Downloads ginn an {folder} gespäichert.',
  'download.changeFolder': 'Änneren',
  'download.changeFolderBusy': "Den Dossier kann geännert ginn, soubal d'Downloads fäerdeg sinn.",
  'download.sourceLink': 'Originalmodell op Hugging Face opmaachen',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Detailer weisen',
  'download.hideDetails': 'Detailer verstoppen',
  'download.madeBy': 'Gemaach vun',
  'download.released': 'Verëffentlecht',
  'download.parameters': 'Parameteren',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} aktiv',
  'download.license': 'Lizenz',
  'download.original': 'Originalmodell',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Download-Quell',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Fir den Alldag',
  'download.strength.reasoning': 'Logescht Denken',
  'download.strength.coding': 'Programméieren',
  'download.strength.lightweight': 'Kleng a séier',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'All Modeller',
  'modelReview.showInFolder': 'Am Dossier weisen',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architektur',
  'modelReview.size': 'Gréisst',
  'modelReview.fits': 'Passt an den Aarbechtsspäicher',
  'modelReview.tightFit': 'Passt knapp an den Aarbechtsspäicher',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Deelweis um Prozessor',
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
  'modelReview.engineSetup':
    "Dëse Modell leeft op enger méi neier Engine-Versioun. Si gëtt installéiert, wann de Modell fir d'éischt geluede gëtt. Dat dauert e puer Minutten a muss just eemol gemaach ginn.",

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} ginn an den Aarbechtsspäicher gelueden',
  'modelLoading.engineSetup': "D'Engine-Versioun, déi dëse Modell brauch, gëtt installéiert",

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
  'modelPanel.disconnect': 'Trennen',
  'modelPanel.thinking': 'Nodenken',
  'modelPanel.thinkingHint': 'Léisst de Modell nodenken, ier en äntwert. Méi lues, dacks besser.',
  'modelPanel.thinkingOn': 'Un',
  'memorySaver.label': 'Späicher spueren',
  'memorySaver.compact': 'Méi kleng Bléck',
  'memorySaver.compactHint':
    'Méi kleng Bléck brauche manner temporäre Späicher. De ganze Modell bleift gelueden an d’Äntwerte kënne méi laang daueren.',
  'memorySaver.hint':
    'Benotzt deng SSD, fir datt de Modell nëmmen esou vill Späicher brauch. Et ass deeselwechte Modell mat méi luesen Äntwerten. Mat méi Späicher geet et méi séier.',
  'memorySaver.imagesHint': 'Biller brauchen 10 GB.',
  'memorySaver.draftHint': 'Déi éischte Kéier ginn {size} erofgelueden.',
  'memorySaver.dense':
    'D’Optioune vu 5 GB, 10 GB an 15 GB brauchen e Mixture-of-Experts-Modell, deen fir all Wuert nëmmen en Deel vu senge Gewiichter benotzt.',
  'memorySaver.incompatible':
    'D’Optioune vu 5 GB, 10 GB an 15 GB brauchen e kompatibele MLX-Modell ouni Adapter.',
  'memorySaver.draft': 'Den Entworfmodell gëtt preparéiert…',
  'modelPanel.thinkingOff': 'Aus',
  'modelPanel.context': 'Kontext',
  'modelPanel.contextHint':
    'Wéi vill vum Chat de Modell op eemol gesäit. Méi Kontext brauch méi Aarbechtsspäicher.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'De Modell gouf mat {loaded} Tokens gelueden. Luet en nei, fir de méi laange Kontext ze benotzen.',
  'modelPanel.reload': 'Nei lueden',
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
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    "Dëse Modell leeft op engem anere Computer. Är Noriichten a Fichiere ginn iwwer d'Netzwierk un dee Computer geschéckt.",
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
  'engineSetup.installingIntroShipped': 'Dat dauert e Moment, mee just déi éischt Kéier.',
  'engineSetup.stepTools': 'Installatiounsprogramm eroflueden',
  'engineSetup.stepPython': 'Python installéieren',
  'engineSetup.stepEngine': 'MLX-Engine installéieren',
  'engineSetup.stepVerify': 'Préiwen, ob alles fonctionéiert',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    "MonstarX Studio féiert Modeller mat llama.cpp aus. Beim Ariichte gëtt déi passend Versioun fir d'Grafikkaart vun dësem Computer an den eegenen Dossier vun der App erofgelueden. Soss ännert sech näischt op dësem Computer.",
  'engineSetup.installingIntroLlama':
    'Dat dauert eng oder zwou Minutten a muss just eemol gemaach ginn.',
  'engineSetup.stepDownload': 'llama.cpp eroflueden',
  'engineSetup.stepGraphics': 'Grafikkaart préiwen',

  // Settings.
  'settings.title': 'Astellungen',
  'settings.appearance': 'Ausgesinn',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Hell',
  'settings.themeDark': 'Däischter',
  'settings.apiPort': 'Port vun der lokaler API',
  'settings.apiPortHint':
    'Aner Appen erreechen e geluedene Modell ënner {url}. Eng Ännerung gëllt, wann déi nächst Kéier e Modell geluede gëtt.',
  'settings.share': 'An dësem Netzwierk deelen',
  'settings.shareHint':
    'Léisst aner Computeren an dësem Netzwierk mam Modell chatten, deen hei gelueden ass, wa se den Zougangsschlëssel hunn. macOS freet eventuell eemol, ob MonstarX Studio erakommend Verbindungen akzeptéieren däerf.',
  'settings.shareAddress': 'Adress',
  'settings.shareKey': 'Zougangsschlëssel',
  'settings.shareNewKey': 'Neie Schlëssel',
  'settings.shareKeyHint':
    "Gitt d'Adress an de Schlëssel am MonstarX Studio um anere Computer an, oder an iergendenger App, déi d'OpenAI-API benotzt. En neie Schlëssel spaart all Computer aus, deen den ale Schlëssel hat.",
  'settings.shareConnected': 'Verbonnen',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Vun der App installéiert a geréiert.',
  'settings.engineShipped': 'Mat der App geliwwert.',
  'settings.engineCustom': 'Är Ëmgéigend: {path}',
  'settings.engineInstalling': 'Gëtt installéiert…',
  'settings.engineMissing': 'Nach net installéiert.',
  'settings.engineSetUp': 'Engine ariichten',
  'settings.engineReinstall': 'Nei installéieren',
  'settings.engineUseBuiltIn': 'Integréiert Engine benotzen',
  'settings.engineUseOwnPython': 'Mäin eegene Python benotzen',
  'settings.engineChooseAnotherPython': 'En anere Python auswielen',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': "Keng Grafikkaart fonnt: d'Modeller lafen um Prozessor.",
  'settings.engineProcessorChosen':
    "D'Modeller lafen um Prozessor, esou wéi ënnen ënner Grafik agestallt.",
  'settings.engineCheckAgain': 'Nach eng Kéier kontrolléieren',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafik',
  'settings.graphicsHint':
    'llama.cpp huet eng Versioun fir all Zort vu Grafikkaart. „Automatesch“ wielt déi séierst, déi dëse Computer benotze kann. Bei enger Ännerung gëtt déi Versioun erofgelueden.',
  'settings.graphicsHintShipped':
    "„Automatesch“ leeft d'Modeller op der Grafikkaart, wann et eng gëtt. „Just de Prozessor“ hält se dovun ewech.",
  'settings.graphicsAuto': 'Automatesch',
  'settings.graphicsCpu': 'Just de Prozessor',
  'settings.modelsFolder': "Dossier fir d'Modeller",
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Erofgeluede Modeller ginn an {folder} gespäichert.',
  'settings.greeting': 'Moien soen, wann e Modell geluede gëtt',
  'settings.greetingHint':
    'De Modell begréisst Iech, soubal e fäerdeg gelueden ass. Dat wiermt en och op, sou datt Är éischt Noriicht séier eng Äntwert kritt.',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': "Aus, soulaang d'App aus dem Quellcode leeft.",
  'settings.updatesAppStore': 'Den App Store hält MonstarX Studio um aktuelle Stand.',
  'settings.updatesMicrosoftStore': 'De Microsoft Store hält MonstarX Studio um aktuelle Stand.',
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
  'settings.advanced': 'Erweidert',
  'settings.menuBar': 'An der Menüleescht weisen',
  'settings.menuBarHint':
    "Gesitt an der Menüleescht, wéi ee Modell gelueden ass, wéi vill Aarbechtsspäicher e benotzt a wien verbonnen ass, an entluet en do. Wann Dir d'Fënster zoumaacht, leeft MonstarX Studio do weider.",
  'settings.tray': 'Am Infoberäich weisen',
  'settings.trayHint':
    "Gesitt am Infoberäich, wéi ee Modell gelueden ass, wéi vill Aarbechtsspäicher e benotzt a wien verbonnen ass, an entluet en do. Wann Dir d'Fënster zoumaacht, leeft MonstarX Studio do weider.",
  'settings.openAtLogin': 'Beim Umellen opmaachen',
  'settings.openAtLoginHint': 'Start MonstarX Studio, wann Dir Iech op dësem Computer umellt.',
  'settings.openAtLoginFromSource': 'Disponibel an der installéierter App.',
  'settings.openAtLoginApproval':
    'Waarden op Är Erlaabnes. Schalt MonstarX Studio an de Systemastellungen ënner Allgemeng › Umeldeobjeten un.',
  'settings.openLoginItems': 'Umeldeobjeten opmaachen',
  'settings.openAtLoginInSystem':
    'Windows start MonstarX Studio beim Umellen, soubal Dir et an den Astellungen ënner Apps › Autostart uschalt.',
  'settings.openStartupApps': 'Autostart-Astellungen opmaachen',
  'settings.startInMenuBar': 'An der Menüleescht starten',
  'settings.startInMenuBarHint':
    "Beim Umellen geet MonstarX Studio ouni Fënster op. Maacht d'Fënster iwwer d'Menüleescht op, wann Dir se braucht.",
  'settings.startInTray': 'Am Infoberäich starten',
  'settings.startInTrayHint':
    "Beim Umellen geet MonstarX Studio ouni Fënster op. Maacht d'Fënster iwwer den Infoberäich op, wann Dir se braucht.",
  'settings.startupModel': 'Beim Start e Modell lueden',
  'settings.startupModelHint':
    'All Kéier wa MonstarX Studio start, gëtt dëse Modell mat senge gespäicherten Astellunge gelueden, prett fir Iech, fir aner Appen an aner Computeren.',
  'settings.startupModelNone': 'Keen',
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
  'about.privacy': 'Dateschutz',
  'about.privacyValue': 'Sammelt keng Donnéeën',
  'about.privacyPolicy': 'Dateschutzerklärung',
  'about.responsibility':
    "Nëmme fir Experimenter a Fuerschung geduecht. Dir sidd verantwortlech fir d'Modeller, déi Dir ausféiert, a fir dat, wat Dir mat hinne maacht.",
  'about.readDisclaimer': 'Haftungsausschloss liesen',
  'about.responsibilityStore':
    "D'Modeller lafen op Ärem Computer a kënne Feeler maachen. Dir wielt d'Modeller, déi Dir ausféiert, an Dir sidd verantwortlech dofir, wéi Dir hir Äntwerte benotzt.",

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    "Nëmme fir Experimenter a Fuerschung. Dir sidd fir d'Modeller verantwortlech, déi Dir ausféiert.",
  'disclaimerNote.link': 'Haftungsausschloss',
  'disclaimerNote.textStore': 'Modeller kënne Feeler maachen. Préift alles, wat wichteg ass.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Code kopéieren',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Dëse Modell ass net méi do.',
  'model.issue.missing.hint':
    'E gouf geréckelt oder geläscht, oder en ass op engem Lafwierk, dat net ugeschloss ass.',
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
  'model.issue.gguf.message': 'GGUF-Modeller lafen nach net op engem Mac.',
  'model.issue.gguf.hint':
    'Si lafen am MonstarX Studio fir Windows. Wielt op engem Mac en MLX-Modell aus.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Dat ass kee GGUF-Modell.',
  'model.issue.notGguf.hint': '{reason} Wielt e .gguf-Fichier aus.',
  'model.issue.chooseGguf.hint': 'Wielt de .gguf-Fichier vum Modell aus.',
  'model.issue.ggufFolder.message':
    'An dësem Dossier si GGUF-Fichieren. Maacht amplaz een dovun op.',
  'model.issue.ggufIsAdapter.message': 'Dëse Fichier ass en Adapter, kee Modell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Wielt de Modell aus, fir deen e gemaach gouf, a setzt dëse Fichier da mat „{button}“ derbäi.',
  'model.issue.ggufIsProjector.message':
    "Dëse Fichier ass den Deel vun engem Modell fir d'Biller, net de Modell selwer.",
  'model.issue.ggufIsProjector.hint':
    "Wielt de .gguf-Haaptfichier vum Modell aus. D'App fënnt dëse Fichier dernieft a benotzt e fir d'Biller.",
  'model.issue.ggufNotFirstPart.message':
    'Dat ass een Deel vun engem Modell, deen a méi Fichieren opgedeelt ass.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Wielt den éischten Deel aus, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Een Deel vun dësem Modell feelt: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Dëse Modell besteet aus {parts} Fichieren. Haalt se all am selwechten Dossier.',
  'model.issue.mlxNeedsMac.message': 'Dat ass en MLX-Modell, dat just op engem Mac leeft.',
  'model.issue.mlxNeedsMac.hint':
    'Luet eng GGUF-Versioun vum Modell erof a wielt hire .gguf-Fichier aus.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Dëse Modell brauch de gréissten Deel vum Aarbechtsspäicher vun dësem Computer ({size} vun {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Dëse Modell ass méi grouss wéi den Aarbechtsspäicher vun dësem Computer ({size} vun {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Dëse Modell ass méi grouss wéi de Späicher vun der Grafikkaart ({size} vun {limit}).',
  'model.issue.memoryPartial.hint':
    'En Deel dovu leeft dann um Prozessor, dee méi lues ass. Eng méi kleng Quantiséierung leeft méi séier.',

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
  'adapter.issue.notGgufAdapter.message': 'Dëse Fichier ass kee GGUF-Adapter.',
  'adapter.issue.notGgufAdapter.hint':
    'E GGUF-Modell brauch e LoRA-Adapter am GGUF-Format, zum Beispill konvertéiert mat convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    "E gouf fir d'Architektur {adapter} gemaach, dëse Modell ass awer {model}.",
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'De Bildfichier nieft dësem Modell passt net dozou.',
  'engine.error.projector.hint':
    'Ersetzt den mmproj-Fichier a sengem Dossier duerch deen, dee fir dëse Modell gemaach gouf, oder huelt en ewech, fir de Modell ouni Biller ze lueden.',
  'engine.error.adapter.message': 'Den Adapter passt net zu dësem Modell.',
  'engine.error.adapter.hint': 'Wielt en Adapter aus, dee fir dëse Modell gemaach gouf.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Den Download gouf ënnerbrach.',
  'library.error.network.hint':
    'Préift Är Internetverbindung a klickt dann op „Nei probéieren“. Den Download geet do weider, wou en ënnerbrach gouf.',
  'library.error.damaged.message': 'En erofgeluedene Fichier war beschiedegt.',
  'library.error.damaged.hint': 'Klickt op „Nei probéieren“, fir en nach eng Kéier erofzelueden.',
  'library.error.unavailable.message': 'Hugging Face bitt dëse Modell net méi un.',
  'library.error.unavailable.hint':
    'E gouf vläicht verréckelt oder privat gemaach. An enger méi neier Versioun vun der App kéint en erëm an der Lëscht stoen.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Et ass net genuch fräi Plaz do.',
  'library.error.diskFull.hint':
    "Dësen Download brauch nach {size}, an et sinn {free} fräi. Maacht Plaz oder wielt en aneren Dossier fir d'Modeller a klickt dann op „Nei probéieren“.",
  'library.error.diskFullNow.hint':
    "D'Festplack ass wärend dem Download voll ginn. Maacht Plaz a klickt dann op „Nei probéieren“.",
  'library.error.folder.message': "Den Dossier fir d'Modeller ass net beschreifbar.",
  'library.error.folder.hint':
    "Wielt en aneren Dossier fir d'Modeller a klickt dann op „Nei probéieren“.",
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    "Am Dossier fir d'Modeller gëtt et schonn en Dossier mat dësem Numm.",
  'library.error.exists.hint':
    'Verréckelt {folder} oder benennt en ëm a klickt dann op „Nei probéieren“.',
  'library.error.notInFolder':
    "Hei kënnen nëmme Modeller aus dem Dossier fir d'Modeller geläscht ginn.",
  'library.error.inUse': 'Dëse Modell ass gelueden. Entluet en, ier Dir e läscht.',
  'library.error.busy':
    "Waart, bis d'Downloads fäerdeg sinn, ier Dir den Dossier fir d'Modeller ännert.",

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Gitt eng Adress an, z. B. 192.168.1.20 oder studio.local:8090.',
  'network.error.unreachable':
    "Ënner {address} huet näischt geäntwert. Préift d'Adress an ob deen anere Computer un ass, mat dësem Netzwierk verbonnen ass an d'Deelen aktivéiert huet.",
  'network.error.keyNeeded': 'Dëse Server brauch en Zougangsschlëssel.',
  'network.error.keyRefused': 'De Server huet den Zougangsschlëssel net akzeptéiert.',
  'network.error.notModelServer':
    'Ënner {address} huet eppes geäntwert, mee et ass kee Modellserver.',
  'network.error.noModels': 'Dëse Server huet keng Modeller fir ze chatten.',
  'network.error.modelGone': 'De Server bitt dee Modell net méi un.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} äntwert net méi.',
  'network.error.lostHint':
    'Préift, ob deen anere Computer un a mat dësem Netzwierk verbonnen ass, a probéiert et dann nach eng Kéier.',
  'network.error.shareFailed': "Um Port {port} konnt d'Deelen net gestart ginn.",
  'network.error.shareFailedHint':
    "Vläicht benotzt eng aner App dee Port. Maacht se zou a schalt d'Deelen dann aus an erëm un.",

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Dësen Dossier gouf net an dëser App ausgewielt.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python-Interpreter auswielen',
  'dialog.choosePython.message':
    'Wielt de python-Fichier vun enger Ëmgéigend aus, an där mlx-lm installéiert ass.',
  'dialog.choosePython.button': 'Dëse Python benotzen',
  'dialog.chooseModel.title': 'Modelldossier auswielen',
  'dialog.chooseModel.button': 'Modell auswielen',
  'dialog.chooseGguf.title': 'GGUF-Modellfichier auswielen',
  'dialog.chooseAdapter.title': 'Adapterdossier auswielen',
  'dialog.chooseGgufAdapter.title': 'GGUF-Adapterfichier auswielen',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF-Modeller',
  'dialog.chooseAdapter.button': 'Adapter auswielen',
  'dialog.chooseModelsFolder.title': 'Dossier fir erofgeluede Modeller auswielen',
  'dialog.chooseModelsFolder.button': 'Dësen Dossier benotzen',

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

  'tray.unload': 'Modell entlueden',
  'tray.stopLoading': 'Lueden stoppen',
  'tray.load': 'Modell lueden',
  'tray.noModels': 'Nach keng Modeller',
  'tray.allModels': 'All Modeller…',
  'tray.share': 'An dësem Netzwierk deelen',
  'tray.open': '{app} opmaachen',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Niddreg',
  'reasoning.effort.medium': 'Mëttel',
  'reasoning.effort.high': 'Héich',
  'reasoning.effort.xhigh': 'Ganz héich',
  'reasoning.effort.max': 'Maximal',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': "Loosst de Modell d'Aarbecht maachen",
  'agent.menuBody':
    'An engem Dossier, deen Dir auswielt, liest e Fichieren, schreift an organiséiert se, féiert Kommandoen aus a benotzt Är Connecteuren.',
  'agent.chooseFolder': 'Dossier auswielen…',
  'agent.newFolder': 'Mat engem eidelen Dossier ufänken',
  'agent.recentFolders': 'Rezent Dossieren',
  'agent.connectors': 'Connecteuren…',
  'agent.turnOff': 'Ausschalten',
  'agent.noTools':
    '{model} ka keng Tools benotzen an dofir net als Agent schaffen. Wielt e Modell aus, deen dat kann.',
  'agent.mode.label': 'Wéini den Agent freet',
  'agent.mode.ask': "Fir d'éischt froen",
  'agent.mode.askHint':
    'Dir gesitt all Ännerung an all Kommando am Viraus, an näischt geschitt ouni Är Erlaabnes.',
  'agent.mode.auto': 'Eleng schaffen',
  'agent.mode.autoHint':
    "Den Agent ännert Fichieren a féiert Kommandoen am Dossier aus, ouni ze froen. Bei allem, wat doriwwer erausgeet, freet e fir d'éischt.",
  'agent.mode.autoHintCommands':
    'Den Agent ännert Fichieren am Dossier, ouni ze froen. Virun all Kommando freet en.',
  'agent.empty.title': 'Wat ass ze maachen?',
  'agent.empty.body':
    "{model} schafft am Dossier „{folder}“. Dir gesitt all Schrëtt a kënnt d'Ännerunge réckgängeg maachen.",
  'agent.empty.context':
    'Dëse Modell huet elo Plaz fir {count} Tokens. Mat méi schafft en Agent besser.',
  'agent.empty.raise': '{count} benotzen',
  'agent.sentTo': 'Wat en am Dossier liest, gëtt un {place} geschéckt, wou dëse Modell leeft.',
  'agent.placeholder': 'Beschreift eng Aufgab',
  'agent.contextHint':
    '{used} vun {limit} Tokens benotzt. Wann en Chat méi laang gëtt wéi de Kontext, gi seng eeler Deeler zesummegefaasst.',
  'agent.step.read': 'Liesen',
  'agent.step.list': 'Oplëschten',
  'agent.step.search': 'Sichen',
  'agent.step.write': 'Schreiwen',
  'agent.step.edit': 'Beaarbechten',
  'agent.step.move': 'Verréckelen',
  'agent.step.delete': 'Läschen',
  'agent.step.folder': 'Neien Dossier',
  'agent.step.sum': 'Rechnen',
  'agent.step.command': 'Ausféieren',
  'agent.status.preparing': 'Gëtt geschriwwen',
  'agent.status.asking': 'Waart op Iech',
  'agent.status.running': 'Leeft',
  'agent.status.done': 'Fäerdeg',
  'agent.status.failed': 'Feelgeschloen',
  'agent.status.refused': 'Net erlaabt',
  'agent.status.stopped': 'Gestoppt',
  'agent.step.noOutput': 'Keen Output',
  'agent.step.notShown': 'Den Inhalt gëtt net gewisen: en ass keen Text oder ze grouss.',
  'agent.writing': 'Den nächste Schrëtt gëtt geschriwwen, {count} Tokens',
  'agent.compacted': 'Eeler Deeler vun dësem Chat goufen zesummegefaasst, fir Plaz ze maachen.',
  'agent.ask.change': 'Dës Ännerung erlaben?',
  'agent.ask.command': 'Dëse Kommando ausféieren?',
  'agent.ask.connector': '{connector} benotzen?',
  'agent.ask.reachFolder':
    'E kann nëmmen an dësem Dossier Fichieren änneren an huet keen Internetzougang.',
  'agent.ask.reachInternet':
    'E benotzt den Internet a kann nëmmen an dësem Dossier Fichieren änneren.',
  'agent.ask.reachAll': 'En huet op dësem Computer Zougang zu allem, wouzou Dir och Zougang hutt.',
  'agent.ask.gitHook':
    'Git féiert dëse Fichier vu selwer aus, zum Beispill bei engem Commit. Erlaabt dat nëmmen, wann Dir wësst, wat e mécht.',
  'agent.ask.allow': 'Erlaben',
  'agent.ask.always': 'Ëmmer an dësem Chat',
  'agent.ask.alwaysChanges':
    'Erlaabt fir de Rescht vun dësem Chat all Ännerung u Fichieren an dësem Dossier',
  'agent.ask.alwaysCommands':
    'Erlaabt fir de Rescht vun dësem Chat all Kommando, deen net méi wäit geet wéi dësen',
  'agent.ask.alwaysThis': 'Erlaabt fir de Rescht vun dësem Chat genee dat',
  'agent.ask.alwaysTool':
    'Erlaabt fir de Rescht vun dësem Chat dëst Tool, egal wat vun him gefrot gëtt',
  'agent.ask.no': 'Net erlaben',
  'agent.changed': 'Geännert Fichieren: {count}',
  'agent.undo': 'Réckgängeg maachen',
  'agent.undone': "D'Ännerunge goufe réckgängeg gemaach",
  'agent.undoSkipped': 'Net zréckgesat, well se an der Tëschenzäit geännert goufen: {files}',
  'agent.replaced.trash': 'Wat virdru do war, läit am Pabeierkuerf: {name}',
  'agent.replaced.recycleBin': 'Wat virdru do war, läit am Pabeierkuerf: {name}',
  'agent.replaced.folder': 'Wat virdru do war, läit elo am Dossier {name}',
  'agent.undoPartial':
    'Vun e puer Fichiere konnt keng Kopie gespäichert ginn, dofir kann net alles réckgängeg gemaach ginn.',
  'agent.undoFirst':
    "Maacht fir d'éischt d'Ännerunge vun dëser Äntwert réckgängeg oder schreift eng nei Noriicht.",
  'agent.notify.asking': 'Den Agent brauch Är Erlaabnes',
  'agent.notify.done': 'Den Agent ass fäerdeg',
  'agent.error.folderTooWide':
    'En Agent kann an dësem Dossier net schaffen, well Systemfichieren, Schlësselen oder all Är Fichieren dra sinn. Wielt en Dossier aus, an deem nëmmen dat ass, wat den Agent brauch.',
  'agent.error.folderGone': 'Dësen Dossier gëtt et net méi: {folder}',
  'agent.error.busy': 'Den Agent schafft nach an dësem Chat.',
  'agent.error.nothingToUndo': 'Et gëtt näischt méi réckgängeg ze maachen.',
  'agent.undoneFolder': 'Réckgängeg gemaachten Ännerungen {time}',
  'agent.error.ended':
    'Den Agent gouf onerwaart gestoppt. Schéckt eng Noriicht, fir weiderzemaachen.',
  'dialog.chooseAgentFolder.title': 'Dossier auswielen, an deem den Agent schaffe soll',
  'dialog.startProgram.title': 'Dëse Programm fir den Agent starten?',
  'dialog.startProgram.body':
    'E start all Kéier, wann en Agent schafft, a kann op dësem Computer alles maachen, wat Dir och kënnt. Fuert nëmme virun, wann Dir wësst, wat et ass.',
  'dialog.startProgram.button': 'Starten',
  'connectors.title': 'Connecteuren',
  'connectors.hint':
    'Déngschter a Programmer, déi dem Agent méi Tools ginn, z. B. fir Notizen, Kalenner oder Code-Hosting. Alles, wat MCP, de Model Context Protocol, schwätzt, fonctionéiert.',
  'connectors.add': 'Derbäisetzen…',
  'connectors.tools': 'Tools: {count}',
  'connectors.connecting': 'Verbindung gëtt opgebaut…',
  'connectors.needsSignIn': 'Dir musst Iech umellen.',
  'connectors.signIn': 'Umellen…',
  'connectors.finishInBrowser': "Schléisst d'Umeldung am Browser of.",
  'connectors.check': 'Nach eng Kéier kontrolléieren',
  'connectors.edit': '{name} beaarbechten',
  'connectors.remove': 'Ewechhuelen',
  'connectors.addTitle': 'Connecteur derbäisetzen',
  'connectors.editTitle': 'Connecteur beaarbechten',
  'connectors.name': 'Numm',
  'connectors.kind': 'Typ',
  'connectors.web': 'Déngscht um Internet',
  'connectors.program': 'Programm op dësem Computer',
  'connectors.address': 'Adress',
  'connectors.command': 'Kommando',
  'connectors.commandHint': 'Esou, wéi Dir en an engem Terminal géift aginn.',
  'connectors.keys': 'Schlësselen',
  'connectors.keysHintWeb':
    'Nëmme wann den Déngscht se verlaangt. Si ginn als Header geschéckt a verschlësselt gespäichert. En Déngscht mat eegener Umeldung geet amplaz am Browser op.',
  'connectors.keysHintProgram':
    'Nëmme wann de Programm se verlaangt. E kritt se als Ëmgéigendsvariabelen, a si gi verschlësselt gespäichert.',
  'connectors.addKey': 'Schlëssel derbäisetzen',
  'connectors.keyName': 'Numm vum Schlëssel',
  'connectors.keyValue': 'Wäert',
  'connectors.keySaved': 'Gespäichert',
  'connectors.removeKey': '{name} ewechhuelen',
  'connectors.trustWeb':
    'Den Agent kann dat, wat e liest, un dësen Déngscht schécken. Setzt nëmmen Déngschter derbäi, deenen Dir vertraut.',
  'connectors.trustProgram':
    'De Programm kann op dësem Computer alles maachen, wat Dir och kënnt. Setzt nëmme Programmer derbäi, deenen Dir vertraut.',
  'connectors.save': 'Späicheren',
  'connectors.error.name': 'Gitt dem Connecteur en Numm.',
  'connectors.error.address': 'Gitt déi komplett Adress an, ugefaange mat https://',
  'connectors.error.program': 'Gitt de Kommando an, deen de Programm start.',
  'connectors.error.secret':
    '„{name}“ kann net benotzt ginn. Préift, ob am Numm oder am Wäert Leerzeechen oder Zeilenëmbréch sinn.',
  'connectors.error.timeout': "D'Äntwert huet ze laang gedauert.",
}
