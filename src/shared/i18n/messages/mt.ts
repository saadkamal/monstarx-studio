import type { Messages } from '..'

/** Maltese. */
export const mt: Messages = {
  'router.review': 'Itlob reviżjoni mill-mudell l-ieħor',
  'router.reviewPrompt':
    'Irrevedi din it-tweġiba. Identifika kwalunkwe żball u ssuġġerixxi titjib.',
  'router.needKey': 'Qabbad iċ-ċavetta tal-API ta’ OpenRouter',
  'router.getKey': 'Ikseb ċavetta tal-API',
  'router.notice':
    'Il-messaġġi u l-annessi tiegħek jintbagħtu lil OpenRouter u lill-fornitur tal-mudell. Japplikaw it-tariffi tiegħek ta’ OpenRouter.',
  'router.search': 'Fittex skont il-mudell jew il-fornitur',
  'router.free': 'Bla ħlas',
  'router.noMatches': 'Ebda mudell ma jaqbel ma’ dawn il-filtri.',
  'router.compare': 'Qabbel ma’ mudell lokali',
  'router.chooseLocal': 'Tella’ mudell lokali biex tqabbel.',
  'router.loadLocal': 'Tella’ {model} biex tkompli t-tqabbil.',
  'router.pairedHint':
    'Iż-żewġ mudelli jwieġbu kull messaġġ. Fil-mistoqsijiet ta’ wara, kull mudell jara biss it-tweġibiet preċedenti tiegħu.',
  'router.follow': 'Kompli b’dan il-mudell',
  'router.context': '{count} token ta’ kuntest',
  'router.rates': '{input} input · {output} output għal kull miljun token',
  'router.catalogError': 'OpenRouter ma setax jelenka l-mudelli tiegħek.',
  'router.keyStorage': 'Il-ħażna sigura taċ-ċwievet mhix disponibbli fuq dan il-kompjuter.',
  'router.unavailable': 'Din iċ-ċavetta m’għadx għandha aċċess għal dan il-mudell.',
  'router.interrupted': 'Il-fornitur waqqaf it-tweġiba.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Qabel tibda',
  'welcome.intro':
    'MonstarX Studio iħaddem mudelli tal-AI fuq il-kompjuter tiegħek stess. Jekk jogħġbok aqra dan l-ewwel.',
  'welcome.pointResearch': 'Huwa magħmul għall-esperimentazzjoni u għar-riċerka biss.',
  'welcome.pointResponsibility':
    "Ma fih l-ebda mudell. Int tagħżel x'tgħabbi, u int responsabbli għall-mudelli li tħaddem u għal dak li tagħmel bl-output tagħhom.",
  'welcome.pointAbliterated':
    'Xi mudelli, li spiss jissejħu abliterated jew uncensored (mhux iċċensurati), tneħħietilhom l-imġiba tas-sikurezza. Jekk tħaddem wieħed minnhom, tagħmel dan kompletament għar-riskju tiegħek.',
  'welcome.pointLiability':
    'Is-softwer jingħata kif inhu, mingħajr ebda garanzija. Ma naċċettaw l-ebda responsabbiltà għal kif jintuża.',
  'welcome.acceptance': "Billi tkompli, taċċetta ċ-ċaħda ta' responsabbiltà sħiħa.",
  'welcome.readDisclaimer': "Aqra ċ-ċaħda ta' responsabbiltà sħiħa",
  'welcome.backToSummary': 'Lura għas-sommarju',
  'welcome.englishOnly': "Iċ-ċaħda ta' responsabbiltà sħiħa hija bl-Ingliż.",
  'welcome.accept': 'Fhimt',
  'welcome.quit': 'Oħroġ',
  'welcomeStore.title': "Merħba f'MonstarX Studio",
  'welcomeStore.intro':
    "Mudelli tal-AI b'saħħithom, li jaħdmu direttament fuq il-kompjuter tiegħek.",
  'welcomeStore.pointOffline':
    "Jaħdem offline. Fl-ajruplan, fuq il-vapur, kullimkien: ladarba mudell ikun fuq il-kompjuter tiegħek, m'għandekx bżonn konnessjoni tal-internet.",
  'welcomeStore.pointFree': 'Iċ-chat lokali huwa bla ħlas, bla kont u bla ħlas għal kull token.',
  'welcomeStore.pointPrivate':
    'Fiċ-chat lokali l-messaġġi u l-fajls tiegħek jibqgħu fuq dan il-kompjuter.',
  'welcomeStore.pointCareful':
    "Bħal kull AI, il-mudelli jistgħu jagħmlu żbalji, għalhekk iċċekkja dak kollu li huwa importanti. Tista' tirrapporta tweġiba direttament mill-app.",
  'welcomeStore.start': 'Ibda',

  // The language list.
  'language.label': 'Lingwa',
  'language.choose': 'Agħżel lingwa',
  'language.search': 'Fittex lingwi',
  'language.system': 'L-istess bħal dan l-apparat',
  'language.systemDetail': 'Bħalissa {language}',
  'language.noMatch': "L-ebda lingwa ma taqbel ma' “{query}”.",

  // Small controls used everywhere.
  'common.close': 'Agħlaq',
  'common.cancel': 'Ikkanċella',
  'common.copy': 'Ikkopja',
  'common.copied': 'Ikkupjat',
  'common.copyDetails': 'Ikkopja d-dettalji',
  'common.memoryInUse': "Qed juża {size} ta' memorja",

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Għadu mhux għal dan il-kompjuter',
  'unsupported.body':
    "MonstarX Studio iħaddem il-mudelli b'MLX fuq Mac b'Apple silicon, u b'llama.cpp fuq Windows. Ma jistax iħaddimhom fuq dan il-kompjuter.",

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Uri l-pannell tal-ġenb',
  'sidebar.hide': 'Aħbi l-pannell tal-ġenb',
  'sidebar.newChat': 'Chat ġdida',
  'sidebar.empty': 'Iċ-chats tiegħek se jidhru hawn.',
  'sidebar.groupToday': 'Illum',
  'sidebar.groupYesterday': 'Ilbieraħ',
  'sidebar.groupPrevious7Days': 'L-aħħar 7 ijiem',
  'sidebar.groupPrevious30Days': 'L-aħħar 30 jum',
  'sidebar.groupOlder': 'Eqdem',
  'sidebar.untitledChat': 'Chat ġdida',
  'sidebar.deleteChat': 'Ħassar iċ-chat',
  'sidebar.confirmDelete': 'Ħassar',
  'sidebar.models': 'Mudelli',
  'sidebar.settings': 'Settings',
  'sidebar.updateAvailable': 'Aġġornament disponibbli',
  'sidebar.updateReady': 'Aġġornament lest',
  'sidebar.updateVersion': 'Verżjoni {version}',
  'sidebar.updateDownload': 'Niżżel',
  'sidebar.updateRestart': 'Ibda mill-ġdid',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Uri s-settings tal-mudell',
  'topBar.hideModelSettings': 'Aħbi s-settings tal-mudell',
  'topBar.modelReady': '{model} · Lest · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Lest · fuq {host}',
  'topBar.modelLoading': 'Qed jitgħabba {model}',
  'topBar.modelFailed': '{model} ma tgħabbiex',
  'topBar.noModel': 'L-ebda mudell mgħobbi',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Lest meta trid',
  'conversation.emptyBody': '{model} huwa mgħobbi u jaħdem għalkollox fuq dan il-kompjuter.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} jaħdem fuq {host}. Il-messaġġi tiegħek jintbagħtu hemmhekk permezz tan-netwerk.',
  'conversation.emptyBodyWithAdapter':
    "{model} flimkien ma' {adapter} huwa mgħobbi u jaħdem għalkollox fuq dan il-kompjuter.",
  'conversation.scrollToLatest': 'Mur għall-aħħar messaġġ',
  'conversation.loadingModel': 'Qed jitgħabba {model}…',
  'conversation.showLoading': 'Uri',
  'conversation.noModel': 'Għabbi mudell biex tkompli din iċ-chat.',
  'conversation.chooseModel': 'Agħżel mudell',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': "Editja u erġa' ibgħat",
  'message.editField': 'Editja l-messaġġ',
  'message.sendEdit': 'Ibgħat',
  'message.retry': "Erġa' pprova",
  'report.open': 'Irrapporta din it-tweġiba',
  'report.title': 'Irrapporta din it-tweġiba',
  'report.intro':
    "Jekk tweġiba tkun ta' ħsara jew offensiva, jekk jogħġbok għidilna. L-app tal-email tiegħek tiftaħ b'rapport indirizzat lil {email}, u ma jintbagħat xejn sakemm ma tibagħtux int.",
  'report.contents':
    'Ir-rapport fih it-tweġiba, l-isem tal-mudell u l-verżjoni tal-app. Il-messaġġ tiegħek jitħalla barra; żidu jekk jgħin.',
  'report.prompt': "X'kien hemm ħażin f'din it-tweġiba?",
  'report.send': 'Iftaħ l-email',
  'report.copy': 'Ikkopja r-rapport',
  'message.waiting': 'Qed nistennew il-mudell',
  'message.reading': 'Qed jaqra l-konverżazzjoni, {processed} minn {total} token',
  'message.thinking': 'Qed jaħseb',
  'message.thinkingFor': 'Ilu jaħseb {duration}',
  'message.thoughts': 'Ħsibijiet',
  'message.thoughtFor': 'Ħaseb għal {duration}',
  'message.stopped': 'Imwaqqaf',
  'message.lengthLimit': 'Intlaħaq il-limitu tat-tul tat-tweġiba',
  'message.continue': 'Kompli',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Għolli “{setting}” fil-pannell tal-mudell għal tweġibiet itwal.',
  'message.speed': '{rate} token/s',
  'message.timeToFirstToken': '{duration} sal-ewwel token',
  'message.replyTokens': '{count} token',
  'message.promptTokens': "Prompt: {prompt} token, {cached} użati mill-ġdid mid-dawra ta' qabel",

  // The composer: where messages are written.
  'composer.label': 'Messaġġ',
  'composer.placeholder': 'Staqsi li trid',
  'composer.send': 'Ibgħat',
  'composer.stop': 'Waqqaf (Esc)',
  'composer.busyElsewhere': 'Chat oħra għadha qed tirċievi t-tweġiba tagħha',
  'composer.modelHint': '{model}. Ikklikkja għas-settings tal-mudell.',
  'composer.modelHintWithAdapter':
    '{model} bl-adapter {adapter}. Ikklikkja għas-settings tal-mudell.',
  'composer.thinking': 'Ħsib',
  'composer.thinkingOff': 'Ħsib mitfi',
  'composer.thinkingEffort': 'Ħsib · {effort}',
  'composer.thinkingHint': 'Ħalli l-mudell jaħseb qabel iwieġeb',
  'composer.thinkingChoiceOff': 'Mitfi',
  'composer.contextHint':
    '{used} minn {limit} token qed jintużaw. Meta chat taqbeż il-kuntest, l-eqdem messaġġi tagħha jitħallew barra.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Il-fajls mehmużin jieħdu madwar {count} token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Ehmeż fajls',
  'composer.dropFiles': 'Itlaq il-fajls biex jiġu mehmużin',
  'composer.removeFile': 'Neħħi {name}',
  'composer.readingFile': 'Qed jinqara…',
  'composer.dismissProblems': 'Agħlaq',
  'composer.imagesNotRead':
    'Dan il-mudell ma jistax jaqra stampi. Neħħihom biex tibgħat il-messaġġ.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Madwar {count} token',
  'attachment.viewImage': 'Ara {name}',
  'attachment.viewText': 'Uri t-test li nqara minn {name}',
  'attachment.textNote': 'Dan huwa t-test li l-mudell jaqra mill-fajl.',
  'attachment.problem.unsupported':
    "{name} ma jistax jiġi mehmuż. Tista' tehmeż fajls ta' test u ta' kodiċi, PDFs, fajls Word, Excel, PowerPoint u OpenDocument, u stampi.",
  'attachment.problem.convertFirst':
    "{name} huwa f'format eqdem jew f'format ta' Apple. Biex tehmżu, aħżnu bħala PDF, jew bħala fajl Word, Excel jew PowerPoint aktar ġdid.",
  'attachment.problem.imageFormat':
    "{name} huwa f'format ta' stampa li ma jistax jinqara hawn. Minflok, ehmeż PNG, JPEG, WebP jew GIF.",
  'attachment.problem.imagesUnsupported':
    '{name} hija stampa, u dan il-mudell ma jistax jaqra stampi.',
  'attachment.problem.tooLarge': '{name} huwa kbir wisq biex jiġi mehmuż.',
  'attachment.problem.tooLong': "{name} fih aktar test milli mudell jista' jaqra f'daqqa.",
  'attachment.problem.noText':
    "{name} ma fih l-ebda test li jista' jinqara. Dokument skenjat fih biss stampi tal-paġni tiegħu.",
  'attachment.problem.locked':
    "{name} huwa protett b'password. Biex jiġi mehmuż, aħżen kopja tiegħu mingħajr il-password.",
  'attachment.problem.unreadable': "{name} ma setax jinqara. Jista' jkun bil-ħsara.",
  'attachment.problem.tooMany': "Messaġġ jista' jkollu sa {count} fajls.",

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': "Sellem u introduċi ruħek f'sentenza waħda qasira.",

  // Choosing a model: picking a folder.
  'chooser.title': 'Agħżel mudell',
  'chooser.intro':
    "Niżżel mudell minn hawn taħt, jew iftaħ il-folder ta' mudell MLX fuq dan il-kompjuter. Tista' żżid adapter qabel ma jitgħabba.",
  'chooser.chooseFolder': 'Agħżel il-folder tal-mudell',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    "Niżżel mudell minn hawn taħt, jew iftaħ fajl ta' mudell GGUF fuq dan il-kompjuter. Tista' żżid adapter qabel ma jitgħabba.",
  'chooser.chooseFile': 'Agħżel fajl GGUF',
  'chooser.loadedNow': 'Mgħobbi bħalissa',
  'chooser.inMemory': '{size} fil-memorja',
  'chooser.unload': 'Ħott',
  'chooser.connect': "Ikkonnettja ma' server",
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Fuq {host}',
  'chooser.disconnect': 'Skonnettja',

  // Connecting to a model on another computer.
  'connect.title': "Ikkonnettja ma' server",
  'connect.intro':
    "Agħmel chat ma' mudell li jaħdem fuq kompjuter ieħor: MonstarX Studio ieħor li jaqsam il-mudell tiegħu, LM Studio, Ollama jew kwalunkwe server b'API kompatibbli ma' OpenAI.",
  'connect.found': 'Fuq dan in-netwerk',
  'connect.search': 'Fittex fin-netwerk',
  'connect.searching': 'Qed ifittex…',
  'connect.looking': 'Qed infittxu…',
  'connect.nothingFound':
    "Għadu ma nstab xejn. Kopji ta' MonstarX Studio li jaqsmu mudell jidhru hawn awtomatikament. Fittex fin-netwerk biex issib LM Studio u Ollama fuq kompjuters oħra.",
  'connect.thisComputer': 'Dan il-kompjuter',
  'connect.address': 'Indirizz',
  'connect.addressPlaceholder': '192.168.1.20 jew studio.local:8090',
  'connect.key': 'Ċavetta tal-aċċess',
  'connect.keyPlaceholder': 'Jekk is-server għandu waħda',
  'connect.connect': 'Ikkonnettja',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servers',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} fuq {host}',
  'connect.use': 'Uża',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': "Server kompatibbli ma' OpenAI",

  'connections.title': 'Maqsum fuq dan in-netwerk',
  'connections.none': 'L-ebda kompjuter konness',
  'connections.one': 'Kompjuter wieħed konness',
  'connections.many': 'Kompjuters konnessi: {count}',
  'connections.replying': 'Qed tinkiteb tweġiba',
  'connections.present': 'Konness',
  'connections.activeNow': 'Attiv issa',
  'connections.lastSeen': 'L-aħħar talba {time}',
  'connections.computerReplying': '{computer} (qed tinkiteb tweġiba)',
  'connections.hint':
    "Kompjuters oħra jikkonnettjaw b'dan l-indirizz u biċ-ċavetta tal-aċċess fis-Settings.",
  'connections.settings': 'Settings tal-qsim',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Il-mudelli tiegħek',
  'chooser.deleteModel': 'Ħassar il-mudell',
  'chooser.confirmDelete': 'Ħassar',
  'chooser.removeFromList': 'Neħħi mil-lista',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Niżżel mudell',
  'download.button': 'Niżżel',
  'download.open': 'Iftaħ',
  'download.resume': 'Kompli',
  'download.retry': "Erġa' pprova",
  'download.cancel': 'Ikkanċella t-tniżżil',
  // Shown while another download runs first.
  'download.waiting': 'Qed jistenna',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'fadal {time}',
  'download.paused': "Ippawżat f'{percent}",
  'download.showMore': 'Uri {count} oħra li jeħtieġu aktar memorja milli għandu dan il-kompjuter',
  'download.showLess': 'Aħbi l-mudelli li jeħtieġu aktar memorja',
  // {folder} is a path such as ~/Models.
  'download.savedIn': "Il-mudelli jitniżżlu f'{folder}.",
  'download.changeFolder': 'Ibdel',
  'download.changeFolderBusy': "Il-folder jista' jinbidel ladarba jispiċċa t-tniżżil.",
  'download.sourceLink': 'Iftaħ il-mudell oriġinali fuq Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Uri d-dettalji',
  'download.hideDetails': 'Aħbi d-dettalji',
  'download.madeBy': 'Magħmul minn',
  'download.released': 'Ippubblikat',
  'download.parameters': 'Parametri',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} attivi',
  'download.license': 'Liċenzja',
  'download.original': 'Mudell oriġinali',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Jitniżżel minn',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Għal kuljum',
  'download.strength.reasoning': 'Raġunament',
  'download.strength.coding': 'Programmar',
  'download.strength.lightweight': 'Żgħir u veloċi',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Il-mudelli kollha',
  'modelReview.showInFolder': 'Uri fil-folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arkitettura',
  'modelReview.size': 'Daqs',
  'modelReview.fits': 'Joqgħod fil-memorja',
  'modelReview.tightFit': 'Bilkemm joqgħod fil-memorja',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Parzjalment fuq il-proċessur',
  'modelReview.tooLarge': 'Akbar mill-memorja',
  'modelReview.context': 'Kuntest',
  'modelReview.contextValue': 'Sa {count} token',
  'modelReview.supports': 'Jappoġġja',
  'modelReview.supportsThinking': 'Ħsib',
  'modelReview.supportsImages': 'Stampi',
  'modelReview.supportsTools': 'Għodod',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Xejn',
  'modelReview.addAdapter': 'Żid adapter',
  'modelReview.removeAdapter': 'Neħħi',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rank {rank}',
  'modelReview.adapterRank': "Adapter ta' rank {rank}",
  'modelReview.adapterLayers': 'saffi: {count}',
  'modelReview.load': 'Għabbi l-mudell',
  'modelReview.tryAgain': "Erġa' pprova",
  'modelReview.engineSetup':
    'Dan il-mudell jaħdem fuq verżjoni aktar ġdida tal-magna. Tiġi installata l-ewwel darba li jitgħabba l-mudell. Dan jieħu ftit minuti u jsir darba biss.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Qed jgħabbi {size} fil-memorja',
  'modelLoading.engineSetup': 'Qed tiġi installata l-verżjoni tal-magna li jeħtieġ dan il-mudell',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Mhux magħruf',
  'modelFormat.fullPrecision': 'preċiżjoni sħiħa',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, xi saffi {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Settings tal-mudell',
  'modelPanel.empty': 'Is-settings jidhru hawn ladarba jitgħabba mudell.',
  'modelPanel.chooseModel': 'Agħżel mudell',
  'modelPanel.adapterOn': 'Adapter mixgħul',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': "mgħobbi f'{time}",
  'modelPanel.changeModel': 'Ibdel il-mudell',
  'modelPanel.unload': 'Ħott',
  'modelPanel.disconnect': 'Skonnettja',
  'modelPanel.thinking': 'Ħsib',
  'modelPanel.thinkingHint':
    'Iħalli lill-mudell jirraġuna qabel iwieġeb. Aktar bil-mod, spiss aħjar.',
  'modelPanel.thinkingOn': 'Mixgħul',
  'memorySaver.label': 'Iffranka l-memorja',
  'memorySaver.compact': 'Gruppi iżgħar',
  'memorySaver.compactHint':
    'Gruppi iżgħar jużaw inqas memorja temporanja. Il-mudell kollu jibqa’ mgħobbi u t-tweġibiet jistgħu jieħdu aktar ħin.',
  'memorySaver.hint':
    'Juża l-SSD biex il-mudell jieħu din il-memorja biss. Huwa l-istess mudell b’tweġibiet aktar bil-mod. B’aktar memorja, it-tweġibiet ikunu aktar mgħaġġla.',
  'memorySaver.imagesHint': 'L-immaġnijiet jeħtieġu 10 GB.',
  'memorySaver.draftHint': 'L-ewwel użu jniżżel {size}.',
  'memorySaver.dense':
    'L-għażliet ta’ 5 GB, 10 GB u 15 GB jeħtieġu mudell mixture-of-experts, li juża parti biss mill-piżijiet tiegħu għal kull kelma.',
  'memorySaver.incompatible':
    'L-għażliet ta’ 5 GB, 10 GB u 15 GB jeħtieġu mudell MLX kompatibbli mingħajr adapter.',
  'memorySaver.draft': 'Qed jitħejja l-mudell tal-abbozz…',
  'modelPanel.thinkingOff': 'Mitfi',
  'modelPanel.context': 'Kuntest',
  'modelPanel.contextHint':
    "Kemm miċ-chat jara l-mudell f'daqqa. Aktar kuntest juża aktar memorja.",
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    "Il-mudell tgħabba b'kuntest ta' {loaded} token. Erġa' għabbih biex tuża kuntest itwal.",
  'modelPanel.reload': "Erġa' għabbi",
  'modelPanel.contextHintMemory':
    "Kemm miċ-chat jara l-mudell f'daqqa. Kull daqs juri l-memorja li tuża chat daqshekk twila.",
  'modelPanel.contextHintOver':
    'Chat daqshekk twila teħtieġ madwar {needed}, u dan il-kompjuter fadallu madwar {spare} bil-mudell mgħobbi. Chats twal se jmorru aktar bil-mod jew jieqfu.',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size} (aktar mill-memorja)',
  'modelPanel.replyLength': 'Tul tat-tweġiba',
  'modelPanel.replyLengthHint': "L-itwal li tista' tkun tweġiba waħda, inkluż il-ħsib.",
  'modelPanel.thinkingLimit': 'Limitu tal-ħsib',
  'modelPanel.thinkingLimitNone': 'Bla limitu',
  'modelPanel.thinkingLimitHint':
    'Il-ħsib jieqaf wara {limit} token, u jħalli mill-inqas {answer} token għat-tweġiba nfisha.',
  'modelPanel.thinkingLimitHintNone':
    "Il-ħsib jista' juża t-tul kollu tat-tweġiba. Agħżel limitu biex jibqa' spazju għat-tweġiba nfisha.",
  'modelPanel.systemPrompt': 'Prompt tas-sistema',
  'modelPanel.systemPromptHint': "Struzzjonijiet li l-mudell isegwi f'kull chat.",
  'modelPanel.systemPromptPlaceholder': 'Xejn',
  'modelPanel.more': 'Aktar',
  'modelPanel.temperature': 'Temperatura',
  'modelPanel.temperatureHint': 'Ogħla tagħti aktar varjetà. Aktar baxxa tkun aktar prevedibbli.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Jillimita l-għażla tal-kliem għal dak l-aktar probabbli. 1 jitfih.',
  'modelPanel.reset': 'Irrisettja għall-valuri predefiniti tal-mudell',
  'modelPanel.localApi': 'API lokali',
  'modelPanel.localApiIntro':
    "L-apps li jużaw l-API ta' OpenAI jistgħu jużaw dan il-mudell sakemm ikun mgħobbi.",
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Dan il-mudell jaħdem fuq kompjuter ieħor. Il-messaġġi u l-fajls tiegħek jintbagħtu hemmhekk permezz tan-netwerk.',
  'modelPanel.apiAddress': 'Indirizz',
  'modelPanel.copyApiAddress': 'Ikkopja l-indirizz',
  'modelPanel.apiModel': 'Mudell',
  'modelPanel.copyApiModel': 'Ikkopja l-mudell',
  'modelPanel.fallbackPort':
    'Il-port {preferred} kien qed jintuża, għalhekk din id-darba l-mudell qiegħed fuq il-port {port}.',
  'modelPanel.engineLog': 'Log tal-magna',
  'modelPanel.engineLogLoading': 'Qed jitgħabba…',
  'modelPanel.engineLogEmpty': "Għad m'hemm xejn.",
  'modelPanel.engineLogRefresh': 'Irrifreskja',
  'modelPanel.engineLogCopy': 'Ikkopja l-log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Issettja l-magna',
  'engineSetup.intro':
    "MonstarX Studio iħaddem il-mudelli b'MLX. Is-setup iniżżel Python u l-magna fil-folder tal-app stess. Xejn ieħor fuq dan il-kompjuter ma jinbidel.",
  'engineSetup.start': 'Issettja l-magna',
  'engineSetup.tryAgain': "Erġa' pprova",
  'engineSetup.useOwnPython': 'Uża l-ambjent Python tiegħi',
  'engineSetup.installingTitle': 'Il-magna qed tiġi ssettjata',
  'engineSetup.installingIntro': 'Dan jieħu ftit minuti u jsir darba biss.',
  'engineSetup.installingIntroShipped': 'Dan jieħu ftit ħin, l-ewwel darba biss.',
  'engineSetup.stepTools': 'Niżżel l-installatur',
  'engineSetup.stepPython': 'Installa Python',
  'engineSetup.stepEngine': 'Installa l-magna MLX',
  'engineSetup.stepVerify': 'Iċċekkja li taħdem',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    "MonstarX Studio iħaddem il-mudelli b'llama.cpp. Is-setup iniżżel il-verżjoni adattata għall-karta grafika ta' dan il-kompjuter fil-folder tal-app stess. Xejn ieħor fuq dan il-kompjuter ma jinbidel.",
  'engineSetup.installingIntroLlama': 'Dan jieħu minuta jew tnejn u jsir darba biss.',
  'engineSetup.stepDownload': 'Niżżel llama.cpp',
  'engineSetup.stepGraphics': 'Iċċekkja l-karta grafika',

  // Settings.
  'settings.title': 'Settings',
  'settings.appearance': 'Dehra',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Ċar',
  'settings.themeDark': 'Skur',
  'settings.apiPort': 'Port tal-API lokali',
  'settings.apiPortHint':
    'Apps oħra jaċċessaw mudell mgħobbi fuq {url}. Bidla tidħol fis-seħħ id-darba li jmiss li jitgħabba mudell.',
  'settings.share': 'Aqsam fuq dan in-netwerk',
  'settings.shareHint':
    "Iħalli lil kompjuters oħra fuq dan in-netwerk jagħmlu chat mal-mudell mgħobbi hawn, jekk ikollhom iċ-ċavetta tal-aċċess. macOS jista' jistaqsi darba jekk MonstarX Studio jistax jaċċetta konnessjonijiet deħlin.",
  'settings.shareAddress': 'Indirizz',
  'settings.shareKey': 'Ċavetta tal-aċċess',
  'settings.shareNewKey': 'Ċavetta ġdida',
  'settings.shareKeyHint':
    "Daħħal l-indirizz u ċ-ċavetta f'MonstarX Studio fuq il-kompjuter l-ieħor, jew f'kwalunkwe app li tuża l-API ta' OpenAI. Ċavetta ġdida tagħlaq barra kull kompjuter li kellu l-qadima.",
  'settings.shareConnected': 'Konnessi',
  'settings.engine': 'Magna',
  'settings.engineManaged': 'Installata u ġestita mill-app.',
  'settings.engineShipped': 'Tiġi mal-app.',
  'settings.engineCustom': 'L-ambjent tiegħek: {path}',
  'settings.engineInstalling': 'Qed tiġi installata…',
  'settings.engineMissing': 'Għadha mhix installata.',
  'settings.engineSetUp': 'Issettja l-magna',
  'settings.engineReinstall': "Erġa' installa",
  'settings.engineUseBuiltIn': 'Uża l-magna integrata',
  'settings.engineUseOwnPython': 'Uża l-Python tiegħi',
  'settings.engineChooseAnotherPython': 'Agħżel Python ieħor',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'Ma nstabet l-ebda karta grafika: il-mudelli jaħdmu fuq il-proċessur.',
  'settings.engineProcessorChosen':
    'Il-mudelli jaħdmu fuq il-proċessur, kif issettjat taħt Grafika hawn isfel.',
  'settings.engineCheckAgain': 'Iċċekkja mill-ġdid',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafika',
  'settings.graphicsHint':
    "llama.cpp għandu verżjoni għal kull tip ta' karta grafika. “Awtomatiku” jagħżel l-aktar waħda mgħaġġla li jista' juża dan il-kompjuter. Jekk tibdel l-għażla, dik il-verżjoni titniżżel.",
  'settings.graphicsHintShipped':
    "“Awtomatiku” jħaddem il-mudelli fuq il-karta grafika meta jkun hemm waħda. “Il-proċessur biss” iżommhom 'il bogħod minnha.",
  'settings.graphicsAuto': 'Awtomatiku',
  'settings.graphicsCpu': 'Il-proċessur biss',
  'settings.modelsFolder': 'Folder tal-mudelli',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': "Il-mudelli mniżżla jinħażnu f'{folder}.",
  'settings.greeting': 'Sellem meta jitgħabba mudell',
  'settings.greetingHint':
    'Il-mudell isellimlek hekk kif jispiċċa jitgħabba. Dan isaħħnu wkoll, biex l-ewwel messaġġ tiegħek jieħu tweġiba malajr.',
  'settings.updates': 'Aġġornamenti',
  'settings.updatesDisabled': 'Mitfija waqt li l-app qed taħdem mill-kodiċi sors.',
  'settings.updatesAppStore': 'L-App Store iżomm lil MonstarX Studio aġġornat.',
  'settings.updatesMicrosoftStore': 'Il-Microsoft Store iżomm lil MonstarX Studio aġġornat.',
  'settings.updatesLatest': 'Għandek l-aħħar verżjoni.',
  'settings.updatesNotChecked': 'Għadu ma sarx kontroll.',
  'settings.updatesChecking': 'Qed jiċċekkja…',
  'settings.updatesAvailable': 'Il-verżjoni {version} hija disponibbli biex titniżżel.',
  'settings.updatesDownloading': 'Qed titniżżel il-verżjoni {version}, {percent}%',
  'settings.updatesReady':
    "Il-verżjoni {version} hija lesta. Tiġi installata meta l-app terġa' tibda.",
  'settings.updatesCheckNow': 'Iċċekkja issa',
  'settings.updatesDownload': 'Niżżel',
  'settings.updatesRestart': 'Ibda mill-ġdid biex taġġorna',
  'settings.updatesTryAgain': "Erġa' pprova",
  'settings.updatesDownloadFromGitHub': 'Niżżel minn GitHub',
  'settings.autoUpdate': 'Iċċekkja għal aġġornamenti awtomatikament',
  'settings.autoUpdateHint':
    'Tfittex verżjoni ġdida fuq GitHub meta tibda l-app u kull ftit sigħat.',
  'settings.advanced': 'Avvanzat',
  'settings.menuBar': 'Uri fil-menu bar',
  'settings.menuBarHint':
    "Ara mill-menu bar liema mudell huwa mgħobbi, kemm qed juża memorja u min hu konness, u ħottu minn hemm. Jekk tagħlaq it-tieqa, MonstarX Studio jibqa' jaħdem hemmhekk.",
  'settings.tray': 'Uri fis-system tray',
  'settings.trayHint':
    "Ara mis-system tray liema mudell huwa mgħobbi, kemm qed juża memorja u min hu konness, u ħottu minn hemm. Jekk tagħlaq it-tieqa, MonstarX Studio jibqa' jaħdem hemmhekk.",
  'settings.openAtLogin': 'Iftaħ mal-login',
  'settings.openAtLoginHint': "MonstarX Studio jibda meta tidħol f'dan il-kompjuter.",
  'settings.openAtLoginFromSource': 'Disponibbli fl-app installata.',
  'settings.openAtLoginApproval':
    "Qed nistennew il-permess tiegħek. Ixgħel MonstarX Studio f'System Settings, taħt General › Login Items.",
  'settings.openLoginItems': 'Iftaħ Login Items',
  'settings.openAtLoginInSystem':
    "Windows jiftaħ MonstarX Studio meta tidħol, ladarba tixgħlu f'Settings, taħt Apps › Startup.",
  'settings.openStartupApps': 'Iftaħ Startup Settings',
  'settings.startInMenuBar': 'Ibda fil-menu bar',
  'settings.startInMenuBarHint':
    'Mal-login, MonstarX Studio jiftaħ mingħajr tieqa. Iftaħ it-tieqa mill-menu bar meta jkollok bżonnha.',
  'settings.startInTray': 'Ibda fis-system tray',
  'settings.startInTrayHint':
    'Mal-login, MonstarX Studio jiftaħ mingħajr tieqa. Iftaħ it-tieqa mis-system tray meta jkollok bżonnha.',
  'settings.startupModel': 'Għabbi mudell meta tibda l-app',
  'settings.startupModelHint':
    'Kull darba li jibda MonstarX Studio, jgħabbi dan il-mudell bis-settings maħżuna tiegħu, lest għalik, għal apps oħra u għal kompjuters oħra.',
  'settings.startupModelNone': 'Xejn',
  'settings.about': 'Dwar',
  'settings.aboutHint': "Verżjoni {version}. B'xejn u ta' sors miftuħ.",
  'settings.aboutOpen': "Dwar u ċaħda ta' responsabbiltà",

  // About the app and its makers.
  'about.title': 'Dwar MonstarX Studio',
  'about.pages': 'Paġna',
  'about.pageAbout': 'Dwar',
  'about.pageDisclaimer': 'Ċaħda',
  'about.version': 'Verżjoni {version}',
  'about.summary':
    "Ħaddem mudell lokali minn folder fuq il-kompjuter tiegħek, b'adapter fakultattiv, wara tieqa taċ-chat nadifa u API lokali.",
  'about.openSource':
    "MonstarX Studio huwa proġett ta' sors miftuħ. Kulħadd jista' jużah, jaqra l-kodiċi tiegħu, ibiddlu u jaqsmu taħt il-liċenzja {license}.",
  'about.author': 'Awtur',
  'about.company': 'Kumpanija',
  'about.source': 'Sors',
  'about.sourceValue': 'Sors miftuħ',
  'about.viewOnGitHub': 'Ara fuq GitHub',
  'about.privacy': 'Privatezza',
  'about.privacyValue': 'Ma jiġbor l-ebda data',
  'about.privacyPolicy': 'Politika tal-privatezza',
  'about.responsibility':
    'Magħmul għall-esperimentazzjoni u għar-riċerka biss. Int responsabbli għall-mudelli li tħaddem u għal dak li tagħmel bihom.',
  'about.readDisclaimer': "Aqra ċ-ċaħda ta' responsabbiltà",
  'about.responsibilityStore':
    'Il-mudelli jaħdmu fuq il-kompjuter tiegħek u jistgħu jagħmlu żbalji. Int tagħżel il-mudelli li tħaddem, u int responsabbli għal kif tuża t-tweġibiet tagħhom.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Għall-esperimentazzjoni u għar-riċerka biss. Int responsabbli għall-mudelli li tħaddem.',
  'disclaimerNote.link': "Ċaħda ta' responsabbiltà",
  'disclaimerNote.textStore':
    'Il-mudelli jistgħu jagħmlu żbalji. Iċċekkja dak kollu li huwa importanti.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Ikkopja l-kodiċi',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': "Dan il-mudell m'għadux hemm.",
  'model.issue.missing.hint': 'Ġie mċaqlaq jew imħassar, jew jinsab fuq drajv li mhux imqabbad.',
  'model.issue.notAFolder.message': 'Dan mhuwiex folder.',
  'model.issue.notAFolder.hint': 'Agħżel il-folder li fih il-fajls tal-mudell.',
  'model.issue.isAdapter.message': 'Dan il-folder huwa adapter, mhux mudell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Agħżel il-mudell li sar għalih, imbagħad żid dan il-folder bil-buttuna “{button}”.',
  'model.issue.noConfig.message': "Dan il-folder m'għandux config.json li jista' jinqara.",
  'model.issue.noConfig.hint':
    "Folder ta' mudell jeħtieġ config.json ħdejn il-fajls tal-piżijiet tiegħu.",
  'model.issue.unsupportedArchitecture.message':
    'Il-magna installata għadha ma tistax tħaddem l-arkitettura "{architecture}".',
  'model.issue.unsupportedArchitecture.hint':
    "Magna aktar ġdida tista' tappoġġjaha. Iċċekkja għal aġġornament fis-Settings.",
  'model.issue.gguf.message': 'Il-mudelli GGUF għadhom ma jaħdmux fuq Mac.',
  'model.issue.gguf.hint': "Jaħdmu f'MonstarX Studio għal Windows. Fuq Mac, agħżel mudell MLX.",
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Dan mhuwiex mudell GGUF.',
  'model.issue.notGguf.hint': '{reason} Agħżel fajl .gguf.',
  'model.issue.chooseGguf.hint': 'Agħżel il-fajl .gguf tal-mudell.',
  'model.issue.ggufFolder.message': 'Dan il-folder fih fajls GGUF. Minflok, iftaħ wieħed minnhom.',
  'model.issue.ggufIsAdapter.message': 'Dan il-fajl huwa adapter, mhux mudell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Agħżel il-mudell li sar għalih, imbagħad żid dan il-fajl bil-buttuna “{button}”.',
  'model.issue.ggufIsProjector.message':
    "Dan il-fajl huwa l-parti tal-istampi ta' mudell, mhux il-mudell innifsu.",
  'model.issue.ggufIsProjector.hint':
    'Agħżel il-fajl .gguf prinċipali tal-mudell. L-app issib dan il-fajl ħdejh u tużah għall-istampi.',
  'model.issue.ggufNotFirstPart.message':
    "Din hija parti waħda minn mudell maqsum f'diversi fajls.",
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Agħżel l-ewwel parti, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Parti minn dan il-mudell nieqsa: {file}.',
  'model.issue.ggufPartMissing.hint':
    "Dan il-mudell huwa maqsum f'diversi fajls, {parts} b'kollox. Żommhom kollha fl-istess folder.",
  'model.issue.mlxNeedsMac.message': 'Dan huwa mudell MLX, li jaħdem fuq Mac biss.',
  'model.issue.mlxNeedsMac.hint': 'Niżżel verżjoni GGUF tal-mudell, u agħżel il-fajl .gguf tagħha.',
  'model.issue.noWeights.message': "Dan il-folder ma fihx piżijiet ta' mudell.",
  'model.issue.noWeights.hint': 'Agħżel folder li fih fajls .safetensors u config.json.',
  'model.issue.pytorch.message': 'Dan huwa mudell PyTorch, mhux konverżjoni għal MLX.',
  'model.issue.pytorch.hint': "Ikkonvertih b'mlx_lm.convert, jew niżżel verżjoni MLX tal-mudell.",
  'model.issue.unreadableWeights.message': '{file} ma setax jinqara.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': "{reason} It-tniżżil jista' jkun mhux komplut.",
  'model.issue.memoryTight.message':
    "Dan il-mudell jeħtieġ il-biċċa l-kbira tal-memorja tal-GPU ta' dan il-kompjuter ({size} minn {limit}).",
  'model.issue.memoryTight.hint': 'Agħlaq apps oħra qabel ma tgħabbih, u żomm il-kuntest qasir.',
  'model.issue.memoryTooLarge.message':
    "Dan il-mudell huwa akbar mill-memorja tal-GPU ta' dan il-kompjuter ({size} minn {limit}).",
  'model.issue.memoryTooLarge.hint':
    'Se jaħdem bil-mod ħafna jew ma jitgħabbiex. Kwantizzazzjoni iżgħar taħdem aħjar.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    "Dan il-mudell jeħtieġ il-biċċa l-kbira tal-memorja ta' dan il-kompjuter ({size} minn {limit}).",
  'model.issue.memoryTooLargeSystem.message':
    "Dan il-mudell huwa akbar mill-memorja ta' dan il-kompjuter ({size} minn {limit}).",
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Dan il-mudell huwa akbar mill-memorja tal-karta grafika ({size} minn {limit}).',
  'model.issue.memoryPartial.hint':
    'Parti minnu se taħdem fuq il-proċessur, li huwa aktar bil-mod. Kwantizzazzjoni iżgħar taħdem aktar malajr.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Dan huwa adapter PyTorch (PEFT), mhux adapter MLX.',
  'adapter.issue.pytorch.hint':
    "Il-mudelli MLX jeħtieġu adapter imħarreġ jew ikkonvertit b'mlx-lm.",
  'adapter.issue.notAnAdapter.message': 'Dan il-folder mhuwiex adapter MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': "Folder ta' adapter fih {weights} u {config}.",
  'adapter.issue.unreadable': 'L-adapter ma setax jinqara.',
  'adapter.issue.wrongModel.message': 'Dan l-adapter sar għal mudell differenti minn {model}.',
  'adapter.issue.wrongModel.hint':
    "Mis-saffi li jbiddel, {missing} minn {total} ma jeżistux f'dan il-mudell.",
  'adapter.issue.notGgufAdapter.message': 'Dan il-fajl mhuwiex adapter GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    "Mudell GGUF jeħtieġ adapter LoRA kkonvertit għal GGUF, pereżempju b'convert_lora_to_gguf.py.",
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Sar għall-arkitettura {adapter}, iżda dan il-mudell huwa {model}.',
  'adapter.issue.wrongSize.message': "Dan l-adapter ma jaqbilx ma' {model}.",
  'adapter.issue.wrongSize.hint':
    "Mis-saffi li jbiddel, {different} minn {total} għandhom daqs differenti f'dan il-mudell.",

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Il-magna ma setgħetx tiġi installata.',
  'environment.error.installFailed.hint':
    "Iċċekkja l-konnessjoni tal-internet tiegħek, imbagħad erġa' pprova.",
  'environment.error.customPython.message':
    'L-ambjent Python li għażilt ma jistax iħaddem mudelli MLX.',
  'environment.error.customPython.hint':
    "Installa mlx-lm fih, jew erġa' lura għall-magna integrata fis-Settings.",

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Il-magna għadha mhix issettjata.',
  'engine.error.notSetUp.hint': "Lesti s-setup tal-magna, imbagħad erġa' għabbi l-mudell.",
  'engine.error.noFreePort': 'Ma nstab l-ebda port tan-netwerk liberu fuq dan il-kompjuter.',
  'engine.error.portTaken.message':
    'App oħra bdiet tuża l-port {port} waqt li l-mudell kien qed jitgħabba.',
  'engine.error.portTaken.hint': "Erġa' għabbi l-mudell, jew agħżel port ieħor fis-Settings.",
  'engine.error.unsupportedArchitecture.message':
    'Il-magna ma tistax tħaddem l-arkitettura "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    "Magna aktar ġdida tista' tappoġġjaha. Iċċekkja għal aġġornament fis-Settings.",
  'engine.error.outOfMemory.message':
    'Dan il-kompjuter spiċċatlu l-memorja waqt li kien qed jgħabbi l-mudell.',
  'engine.error.outOfMemory.hint': "Agħlaq apps oħra u erġa' pprova, jew uża mudell iżgħar.",
  'engine.error.missingFiles.message': 'Il-folder tal-mudell għandu fajls neqsin.',
  'engine.error.missingFiles.hint':
    "Iċċekkja li t-tniżżil spiċċa, imbagħad erġa' agħżel il-folder.",
  'engine.error.unreadableModel.message': 'Il-magna ma setgħetx taqra dan il-mudell.',
  'engine.error.unreadableModel.hint':
    'Ġie kkonvertit fi struttura jew għal verżjoni tal-magna li din ma tifhimx.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Il-fajl tal-istampi ħdejn dan il-mudell ma jaqbilx miegħu.',
  'engine.error.projector.hint':
    "Ibdel il-fajl mmproj fil-folder tiegħu b'dak li sar għal dan il-mudell, jew neħħih biex tgħabbi l-mudell mingħajr stampi.",
  'engine.error.adapter.message': "L-adapter ma jaqbilx ma' dan il-mudell.",
  'engine.error.adapter.hint': 'Agħżel adapter magħmul għal dan il-mudell.',
  'engine.error.loadFailed.message': 'Il-mudell ma setax jitgħabba.',
  'engine.error.loadFailed.hint': "Id-dettalji juru x'irrapportat il-magna.",
  'engine.error.notAnswering.message': 'Il-magna għabbiet il-mudell iżda ma bdietx twieġeb.',
  'engine.error.notAnswering.hint':
    "Erġa' għabbi l-mudell. Jekk dan jibqa' jiġri, ipprova port ieħor fis-Settings.",

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Il-magna spiċċatilha l-memorja u waqfet.',
  'engine.error.crashedOutOfMemory.hint':
    "Erġa' għabbi l-mudell b'kuntest iqsar, jew agħlaq apps oħra.",
  'engine.error.crashed.message': 'Il-magna waqfet għal għarrieda.',
  'engine.error.crashed.hint': "Erġa' għabbi l-mudell biex tkompli.",

  // Why a reply could not be written.
  'chat.error.noModel.message': "M'hemm l-ebda mudell mgħobbi.",
  'chat.error.noModel.hint': 'L-ewwel għabbi mudell.',
  'chat.error.overContextLimit':
    'Din il-konverżazzjoni teħtieġ {needed} token iżda l-limitu tal-kuntest huwa {limit}. Ibda chat ġdida, qassar il-messaġġ jew għolli l-limitu tal-kuntest.',
  'chat.error.noAnswer.message': 'Il-magna ma setgħetx twieġeb.',
  'chat.error.noAnswer.hint': "Id-dettalji juru x'irrapportat.",
  'chat.error.notResponding.message': 'Il-magna ma baqgħetx twieġeb.',
  'chat.error.notResponding.hint': "Erġa' għabbi l-mudell biex tkompli.",

  // Why an update failed.
  'updates.error.checkFailed.message': 'Ma setax isir kontroll għal aġġornamenti.',
  'updates.error.checkFailed.hint': "Iċċekkja l-konnessjoni tal-internet tiegħek u erġa' pprova.",
  'updates.error.installFailed.message': 'L-aġġornament ma setax jiġi installat.',
  'updates.error.installFailed.hint': "Minflok, tista' tniżżel il-verżjoni l-ġdida minn GitHub.",

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'It-tniżżil waqaf.',
  'library.error.network.hint':
    "Iċċekkja l-konnessjoni tal-internet tiegħek, imbagħad ikklikkja fuq “Erġa' pprova”. It-tniżżil ikompli minn fejn waqaf.",
  'library.error.damaged.message': 'Wieħed mill-fajls imniżżla kien bil-ħsara.',
  'library.error.damaged.hint': "Ikklikkja fuq “Erġa' pprova” biex terġa' tniżżlu.",
  'library.error.unavailable.message': "Hugging Face m'għadux joffri dan il-mudell.",
  'library.error.unavailable.hint':
    "Forsi ġie mċaqlaq jew sar privat. Verżjoni aktar ġdida tal-app tista' terġa' tinkludih fil-lista.",
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': "M'hemmx biżżejjed spazju liberu.",
  'library.error.diskFull.hint':
    "Dan it-tniżżil jeħtieġ {size} aktar, u hemm {free} spazju liberu. Agħmel spazju jew agħżel folder tal-mudelli ieħor, imbagħad ikklikkja fuq “Erġa' pprova”.",
  'library.error.diskFullNow.hint':
    "Id-disk imtela waqt it-tniżżil. Agħmel spazju, imbagħad ikklikkja fuq “Erġa' pprova”.",
  'library.error.folder.message': 'Ma jistax jinkiteb xejn fil-folder tal-mudelli.',
  'library.error.folder.hint':
    "Agħżel folder tal-mudelli ieħor, imbagħad ikklikkja fuq “Erġa' pprova”.",
  // {folder} is the full path of a folder.
  'library.error.exists.message': "Diġà hemm folder b'dan l-isem fil-folder tal-mudelli.",
  'library.error.exists.hint':
    "Ċaqlaq jew ibdel l-isem ta' {folder}, imbagħad ikklikkja fuq “Erġa' pprova”.",
  'library.error.notInFolder':
    "Hawn tista' tħassar biss mudelli li jinsabu fil-folder tal-mudelli.",
  'library.error.inUse': 'Dan il-mudell huwa mgħobbi. Ħottu qabel ma tħassru.',
  'library.error.busy': 'Stenna sakemm jispiċċa t-tniżżil qabel ma tibdel il-folder tal-mudelli.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Daħħal indirizz bħal 192.168.1.20 jew studio.local:8090.',
  'network.error.unreachable':
    'Xejn ma wieġeb fuq {address}. Iċċekkja l-indirizz, u li l-kompjuter l-ieħor huwa mixgħul, jinsab fuq dan in-netwerk u qed jaqsam.',
  'network.error.keyNeeded': 'Dan is-server jeħtieġ ċavetta tal-aċċess.',
  'network.error.keyRefused': 'Is-server ma aċċettax iċ-ċavetta tal-aċċess.',
  'network.error.notModelServer': 'Xi ħaġa wieġbet fuq {address}, iżda mhix server tal-mudelli.',
  'network.error.noModels': "Dan is-server m'għandux mudelli li tista' tagħmel chat magħhom.",
  'network.error.modelGone': "Is-server m'għadux joffri dak il-mudell.",
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} ma baqax iwieġeb.',
  'network.error.lostHint':
    "Iċċekkja li l-kompjuter l-ieħor huwa mixgħul u jinsab fuq dan in-netwerk, imbagħad erġa' pprova.",
  'network.error.shareFailed': 'Il-qsim ma setax jibda fuq il-port {port}.',
  'network.error.shareFailedHint':
    "Jista' jkun li app oħra qed tuża dak il-port. Agħlaqha, imbagħad itfi l-qsim u erġa' ixegħlu.",

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': "Dak il-folder ma ntgħażilx f'din l-app.",

  // The system file dialogs.
  'dialog.choosePython.title': "Agħżel interpretu ta' Python",
  'dialog.choosePython.message': "Agħżel il-fajl python ta' ambjent li għandu mlx-lm installat.",
  'dialog.choosePython.button': 'Uża dan il-Python',
  'dialog.chooseModel.title': "Agħżel folder ta' mudell",
  'dialog.chooseModel.button': 'Agħżel il-mudell',
  'dialog.chooseGguf.title': "Agħżel fajl ta' mudell GGUF",
  'dialog.chooseAdapter.title': "Agħżel folder ta' adapter",
  'dialog.chooseGgufAdapter.title': "Agħżel fajl ta' adapter GGUF",
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Mudelli GGUF',
  'dialog.chooseAdapter.button': 'Agħżel l-adapter',
  'dialog.chooseModelsFolder.title': 'Agħżel fejn jinħażnu l-mudelli mniżżla',
  'dialog.chooseModelsFolder.button': 'Uża dan il-folder',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Dwar {app}',
  'menu.app.settings': 'Settings…',
  'menu.app.services': 'Servizzi',
  'menu.app.hide': 'Aħbi {app}',
  'menu.app.hideOthers': 'Aħbi l-oħrajn',
  'menu.app.showAll': 'Uri kollox',
  'menu.app.quit': 'Oħroġ minn {app}',
  'menu.file.title': 'Fajl',
  'menu.file.newChat': 'Chat ġdida',
  'menu.file.openModel': 'Iftaħ mudell…',
  'menu.file.closeWindow': 'Agħlaq it-tieqa',
  'menu.edit.title': 'Editja',
  'menu.edit.undo': 'Annulla',
  'menu.edit.redo': "Erġa' agħmel",
  'menu.edit.cut': "Aqta'",
  'menu.edit.copy': 'Ikkopja',
  'menu.edit.paste': 'Waħħal',
  'menu.edit.selectAll': 'Agħżel kollox',
  'menu.view.title': 'Ara',
  'menu.view.toggleSidebar': 'Uri/aħbi l-pannell tal-ġenb',
  'menu.view.toggleModelPanel': 'Uri/aħbi l-pannell tal-mudell',
  'menu.view.actualSize': 'Daqs attwali',
  'menu.view.zoomIn': 'Kabbar',
  'menu.view.zoomOut': 'Ċekken',
  'menu.view.toggleFullScreen': 'Skrin sħiħ',
  'menu.window.title': 'Tieqa',
  'menu.window.minimize': 'Imminimizza',
  'menu.window.zoom': 'Żum',
  'menu.window.bringAllToFront': 'Ġib kollox fuq quddiem',
  'menu.help.title': 'Għajnuna',
  'menu.help.disclaimer': "Ċaħda ta' responsabbiltà",
  'menu.help.github': '{app} fuq GitHub',
  'menu.help.reportProblem': 'Irrapporta problema',

  'tray.unload': 'Ħott il-mudell',
  'tray.stopLoading': 'Waqqaf it-tagħbija',
  'tray.load': 'Għabbi mudell',
  'tray.noModels': "Għad m'hemmx mudelli",
  'tray.allModels': 'Il-mudelli kollha…',
  'tray.share': 'Aqsam fuq dan in-netwerk',
  'tray.open': 'Iftaħ {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimu',
  'reasoning.effort.low': 'Baxx',
  'reasoning.effort.medium': 'Medju',
  'reasoning.effort.high': 'Għoli',
  'reasoning.effort.xhigh': 'Għoli ħafna',
  'reasoning.effort.max': 'Massimu',

  // Chats in which the model works as an agent.
  'agent.pill': 'Aġent',
  'agent.menuTitle': 'Ħalli l-mudell jagħmel ix-xogħol',
  'agent.menuBody':
    "F'folder li tagħżel int, jaqra, jikteb u jorganizza l-fajls, iħaddem kmandi, u juża l-konnetturi tiegħek.",
  'agent.chooseFolder': 'Agħżel folder…',
  'agent.newFolder': "Ibda b'folder vojt",
  'agent.recentFolders': 'Folders riċenti',
  'agent.connectors': 'Konnetturi…',
  'agent.turnOff': 'Itfi',
  'agent.noTools':
    "{model} ma jistax juża għodod, għalhekk ma jistax jaħdem bħala aġent. Agħżel mudell li jista'.",
  'agent.mode.label': 'Meta jistaqsi l-aġent',
  'agent.mode.ask': 'Jistaqsi l-ewwel',
  'agent.mode.askHint': 'Tara kull bidla u kull kmand, u tagħti l-permess, qabel ma jsiru.',
  'agent.mode.auto': 'Jaħdem waħdu',
  'agent.mode.autoHint':
    'Ibiddel fajls u jħaddem kmandi fil-folder mingħajr ma jistaqsi. Jistaqsi qabel kull ħaġa li tmur lil hinn minn hekk.',
  'agent.mode.autoHintCommands':
    'Ibiddel fajls fil-folder mingħajr ma jistaqsi. Jistaqsi qabel kull kmand.',
  'agent.empty.title': "X'għandu jsir?",
  'agent.empty.body':
    "{model} jaħdem fil-folder “{folder}”. Tara kull pass, u tista' tannulla dak li jbiddel.",
  'agent.empty.context':
    "Dan il-mudell bħalissa għandu spazju għal {count} token. Aġent jaħdem aħjar b'aktar spazju.",
  'agent.empty.raise': 'Uża {count}',
  'agent.sentTo': 'Dak li jaqra fil-folder jintbagħat lil {place}, fejn jaħdem dan il-mudell.',
  'agent.placeholder': 'Iddeskrivi kompitu',
  'agent.contextHint':
    '{used} minn {limit} token qed jintużaw. Meta chat taqbeż il-kuntest, l-ewwel partijiet tagħha jinġabru fil-qosor.',
  'agent.step.read': 'Aqra',
  'agent.step.list': 'Elenka',
  'agent.step.search': 'Fittex',
  'agent.step.write': 'Ikteb',
  'agent.step.edit': 'Editja',
  'agent.step.move': 'Ċaqlaq',
  'agent.step.delete': 'Ħassar',
  'agent.step.folder': 'Folder ġdid',
  'agent.step.sum': 'Ikkalkula',
  'agent.step.command': 'Ħaddem',
  'agent.status.preparing': 'Qed jinkiteb',
  'agent.status.asking': 'Qed jistenniek',
  'agent.status.running': 'Għaddej',
  'agent.status.done': 'Lest',
  'agent.status.failed': 'Falla',
  'agent.status.refused': 'Mhux permess',
  'agent.status.stopped': 'Imwaqqaf',
  'agent.step.noOutput': 'L-ebda output',
  'agent.step.notShown': 'Il-kontenut ma jintweriex: mhuwiex test, jew huwa kbir wisq.',
  'agent.writing': 'Qed jikteb il-pass li jmiss, {count} token',
  'agent.compacted': "L-ewwel partijiet ta' din iċ-chat inġabru fil-qosor biex isir spazju.",
  'agent.ask.change': 'Tippermetti din il-bidla?',
  'agent.ask.command': 'Tħaddem dan il-kmand?',
  'agent.ask.connector': 'Tuża {connector}?',
  'agent.ask.reachFolder':
    "Jista' jbiddel fajls f'dan il-folder biss, u m'għandux aċċess għall-internet.",
  'agent.ask.reachInternet': "Juża l-internet, u jista' jbiddel fajls f'dan il-folder biss.",
  'agent.ask.reachAll': "Jista' jaċċessa dak kollu li tista' taċċessa int fuq dan il-kompjuter.",
  'agent.ask.gitHook':
    "Git iħaddem dan il-fajl waħdu, pereżempju meta tagħmel commit. Ippermettih biss jekk taf x'jagħmel.",
  'agent.ask.allow': 'Ippermetti',
  'agent.ask.always': "Dejjem f'din iċ-chat",
  'agent.ask.alwaysChanges':
    "Jippermetti kull bidla fil-fajls f'dan il-folder sa tmiem din iċ-chat",
  'agent.ask.alwaysCommands':
    'Jippermetti kull kmand li ma jmurx lil hinn minn dan sa tmiem din iċ-chat',
  'agent.ask.alwaysThis': 'Jippermetti eżattament dan biss sa tmiem din iċ-chat',
  'agent.ask.alwaysTool': "Jippermetti din l-għodda, tintalab x'tintalab, sa tmiem din iċ-chat",
  'agent.ask.no': 'Tippermettix',
  'agent.changed': 'Fajls mibdula: {count}',
  'agent.undo': 'Annulla',
  'agent.undone': 'Il-bidliet ġew annullati',
  'agent.undoSkipped': 'Tħallew kif inhuma, għax reġgħu nbidlu wara: {files}',
  'agent.replaced.trash': 'Dak li kien hemm qabel jinsab fil-Landa: {name}',
  'agent.replaced.recycleBin': 'Dak li kien hemm qabel jinsab fir-Recycle Bin: {name}',
  'agent.replaced.folder': 'Dak li kien hemm qabel issa jinsab fil-folder {name}',
  'agent.undoPartial':
    "Ma setgħetx tinżamm kopja ta' xi fajls, għalhekk mhux kollox jista' jiġi annullat.",
  'agent.undoFirst': 'L-ewwel annulla dak li biddlet din it-tweġiba, jew ikteb messaġġ ġdid.',
  'agent.notify.asking': 'L-aġent jeħtieġ il-permess tiegħek',
  'agent.notify.done': 'L-aġent lesta',
  'agent.error.folderTooWide':
    "Aġent ma jistax jaħdem f'dan il-folder, għax fih fajls tas-sistema, ċwievet jew dak kollu li għandek. Agħżel folder li fih biss dak li jeħtieġ l-aġent.",
  'agent.error.folderGone': "Dan il-folder m'għadux hemm: {folder}",
  'agent.error.busy': "L-aġent għadu qed jaħdem f'din iċ-chat.",
  'agent.error.nothingToUndo': "Ma fadal xejn x'tannulla.",
  'agent.undoneFolder': 'Bidliet annullati {time}',
  'agent.error.ended': 'L-aġent waqaf għal għarrieda. Ibgħat messaġġ biex tkompli.',
  'dialog.chooseAgentFolder.title': 'Agħżel folder fejn jaħdem l-aġent',
  'dialog.startProgram.title': 'Tibda dan il-programm għall-aġent?',
  'dialog.startProgram.body':
    "Jibda kull darba li jaħdem aġent, u jista' jagħmel dak kollu li tista' tagħmel int fuq dan il-kompjuter. Kompli biss jekk taf x'inhu.",
  'dialog.startProgram.button': 'Ibda',
  'connectors.title': 'Konnetturi',
  'connectors.hint':
    'Servizzi u programmi li jagħtu lill-aġent aktar għodod, bħan-noti, il-kalendarju jew is-servizz tal-kodiċi tiegħek. Jaħdem kull wieħed li juża MCP, il-Model Context Protocol.',
  'connectors.add': 'Żid…',
  'connectors.tools': 'Għodod: {count}',
  'connectors.connecting': 'Qed jikkonnettja…',
  'connectors.needsSignIn': 'Jeħtieġ li tidħol fil-kont tiegħek.',
  'connectors.signIn': 'Idħol…',
  'connectors.finishInBrowser': 'Lesti d-dħul fil-browser tiegħek.',
  'connectors.check': 'Iċċekkja mill-ġdid',
  'connectors.edit': 'Editja {name}',
  'connectors.remove': 'Neħħi',
  'connectors.addTitle': 'Żid konnettur',
  'connectors.editTitle': 'Editja l-konnettur',
  'connectors.name': 'Isem',
  'connectors.kind': 'Tip',
  'connectors.web': 'Servizz fuq il-web',
  'connectors.program': 'Programm fuq dan il-kompjuter',
  'connectors.address': 'Indirizz',
  'connectors.command': 'Kmand',
  'connectors.commandHint': "Kif tiktbu f'terminal.",
  'connectors.keys': 'Ċwievet',
  'connectors.keysHintWeb':
    'Biss jekk jitlobhom is-servizz: jintbagħtu bħala headers. Servizz bil-login tiegħu stess minflok jinfetaħ fil-browser tiegħek. Jinħażnu kriptati.',
  'connectors.keysHintProgram':
    'Biss jekk jitlobhom il-programm: jingħataw lilu bħala varjabbli tal-ambjent. Jinħażnu kriptati.',
  'connectors.addKey': 'Żid ċavetta',
  'connectors.keyName': 'Isem iċ-ċavetta',
  'connectors.keyValue': 'Valur',
  'connectors.keySaved': 'Maħżun',
  'connectors.removeKey': 'Neħħi {name}',
  'connectors.trustWeb':
    "L-aġent jista' jibgħat dak li jaqra lil dan is-servizz. Żid biss servizzi li tafda.",
  'connectors.trustProgram':
    "Il-programm jista' jagħmel dak kollu li tista' tagħmel int fuq dan il-kompjuter. Żid biss programmi li tafda.",
  'connectors.save': 'Aħżen',
  'connectors.error.name': 'Agħti isem lill-konnettur.',
  'connectors.error.address': "Daħħal l-indirizz sħiħ, li jibda b'https://",
  'connectors.error.program': 'Daħħal il-kmand li jibda l-programm.',
  'connectors.error.secret':
    "“{name}” ma jistax jintuża. Iċċekkja li m'hemmx spazji jew qasmiet tal-linja fl-isem u fil-valur tiegħu.",
  'connectors.error.timeout': 'Ma weġibx fil-ħin.',
}
