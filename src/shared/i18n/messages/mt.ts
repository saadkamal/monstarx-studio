import type { Messages } from '..'

/** Maltese. */
export const mt: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Għadu mhux għal dan il-kompjuter',
  'unsupported.body':
    "MonstarX Studio iħaddem il-mudelli b'MLX, li jeħtieġ Mac b'Apple silicon. L-appoġġ għal Windows, permezz ta' llama.cpp, ġej.",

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
  'topBar.modelLoading': 'Qed jitgħabba {model}',
  'topBar.modelFailed': '{model} ma tgħabbiex',
  'topBar.noModel': 'L-ebda mudell mgħobbi',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Lest meta trid',
  'conversation.emptyBody': '{model} huwa mgħobbi u jaħdem għalkollox fuq dan il-kompjuter.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Agħżel mudell',
  'chooser.intro':
    "Agħżel il-folder ta' mudell MLX fuq dan il-kompjuter. Tista' żżid adapter qabel ma jitgħabba.",
  'chooser.chooseFolder': 'Agħżel il-folder tal-mudell',
  'chooser.loadedNow': 'Mgħobbi bħalissa',
  'chooser.inMemory': '{size} fil-memorja',
  'chooser.unload': 'Ħott',
  'chooser.recent': 'Riċenti',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Il-mudelli kollha',
  'modelReview.showInFolder': 'Uri fil-folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arkitettura',
  'modelReview.size': 'Daqs',
  'modelReview.fits': 'Joqgħod fil-memorja',
  'modelReview.tightFit': 'Bilkemm joqgħod fil-memorja',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Qed jgħabbi {size} fil-memorja',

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
  'modelPanel.thinking': 'Ħsib',
  'modelPanel.thinkingHint':
    'Iħalli lill-mudell jirraġuna qabel iwieġeb. Aktar bil-mod, spiss aħjar.',
  'modelPanel.thinkingOn': 'Mixgħul',
  'modelPanel.thinkingOff': 'Mitfi',
  'modelPanel.context': 'Kuntest',
  'modelPanel.contextHint':
    "Kemm miċ-chat jara l-mudell f'daqqa. Aktar kuntest juża aktar memorja.",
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
  'engineSetup.stepTools': 'Niżżel l-installatur',
  'engineSetup.stepPython': 'Installa Python',
  'engineSetup.stepEngine': 'Installa l-magna MLX',
  'engineSetup.stepVerify': 'Iċċekkja li taħdem',

  // Settings.
  'settings.title': 'Settings',
  'settings.appearance': 'Dehra',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Ċar',
  'settings.themeDark': 'Skur',
  'settings.apiPort': 'Port tal-API lokali',
  'settings.apiPortHint':
    'Apps oħra jaċċessaw mudell mgħobbi fuq {url}. Bidla tidħol fis-seħħ id-darba li jmiss li jitgħabba mudell.',
  'settings.engine': 'Magna',
  'settings.engineManaged': 'Installata u ġestita mill-app.',
  'settings.engineCustom': 'L-ambjent tiegħek: {path}',
  'settings.engineInstalling': 'Qed tiġi installata…',
  'settings.engineMissing': 'Għadha mhix installata.',
  'settings.engineSetUp': 'Issettja l-magna',
  'settings.engineReinstall': "Erġa' installa",
  'settings.engineUseBuiltIn': 'Uża l-magna integrata',
  'settings.engineUseOwnPython': 'Uża l-Python tiegħi',
  'settings.engineChooseAnotherPython': 'Agħżel Python ieħor',
  'settings.updates': 'Aġġornamenti',
  'settings.updatesDisabled': 'Mitfija waqt li l-app qed taħdem mill-kodiċi sors.',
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
  'about.responsibility':
    'Magħmul għall-esperimentazzjoni u għar-riċerka biss. Int responsabbli għall-mudelli li tħaddem u għal dak li tagħmel bihom.',
  'about.readDisclaimer': "Aqra ċ-ċaħda ta' responsabbiltà",

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Għall-esperimentazzjoni u għar-riċerka biss. Int responsabbli għall-mudelli li tħaddem.',
  'disclaimerNote.link': "Ċaħda ta' responsabbiltà",

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Ikkopja l-kodiċi',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'Il-mudelli GGUF għadhom mhumiex appoġġjati.',
  'model.issue.gguf.hint':
    "L-appoġġ għal GGUF permezz ta' llama.cpp huwa ppjanat. Għalissa, agħżel mudell MLX.",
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': "Dak il-folder ma ntgħażilx f'din l-app.",

  // The system file dialogs.
  'dialog.choosePython.title': "Agħżel interpretu ta' Python",
  'dialog.choosePython.message': "Agħżel il-fajl python ta' ambjent li għandu mlx-lm installat.",
  'dialog.choosePython.button': 'Uża dan il-Python',
  'dialog.chooseModel.title': "Agħżel folder ta' mudell",
  'dialog.chooseModel.button': 'Agħżel il-mudell',
  'dialog.chooseAdapter.title': "Agħżel folder ta' adapter",
  'dialog.chooseAdapter.button': 'Agħżel l-adapter',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimu',
  'reasoning.effort.low': 'Baxx',
  'reasoning.effort.medium': 'Medju',
  'reasoning.effort.high': 'Għoli',
  'reasoning.effort.xhigh': 'Għoli ħafna',
  'reasoning.effort.max': 'Massimu',
}
