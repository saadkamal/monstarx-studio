import type { Messages } from '..'

/** Hausa. */
export const ha: Messages = {
  'router.review': 'Bincika da ɗayan samfurin',
  'router.reviewPrompt': 'Duba wannan amsar. Gano kura-kurai kuma ka ba da shawarwarin ingantawa.',
  'router.needKey': 'Haɗa maɓallin API ɗinka na OpenRouter',
  'router.getKey': 'Sami maɓallin API',
  'router.notice':
    'Ana aika saƙonninka da fayilolin da ka haɗa zuwa OpenRouter da mai samar da samfurin. Ana amfani da farashin OpenRouter naka.',
  'router.search': 'Nemo samfur ko mai samarwa',
  'router.free': 'Kyauta',
  'router.noMatches': 'Babu samfurin da ya dace da waɗannan matatun.',
  'router.compare': 'Kwatanta da samfurin da ke kan kwamfuta',
  'router.chooseLocal': 'Loda samfurin da ke kan kwamfuta domin kwatantawa.',
  'router.loadLocal': 'Loda {model} domin ci gaba da kwatantawa.',
  'router.pairedHint':
    'Duk samfuran biyu suna amsa kowane saƙo. Idan an yi tambaya ta gaba, kowanne zai ga amsoshinsa na baya kawai.',
  'router.follow': 'Ci gaba da wannan samfurin',
  'router.context': 'Token {count} na mahalli',
  'router.rates': '{input} shigarwa · {output} fitarwa ga kowane token miliyan ɗaya',
  'router.catalogError': 'OpenRouter ya kasa jera samfuranka.',
  'router.keyStorage': 'Babu amintaccen wurin adana maɓalli a wannan kwamfutar.',
  'router.unavailable': 'Wannan maɓallin ba ya iya amfani da samfurin kuma.',
  'router.interrupted': 'Mai samarwa ya katse amsar.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Kafin a fara',
  'welcome.intro':
    'MonstarX Studio na gudanar da samfuran AI a kan kwamfutarka ta kanka. Da fatan za a fara karanta wannan.',
  'welcome.pointResearch': 'An ƙera wannan manhajar ne don gwaji da bincike kawai.',
  'welcome.pointResponsibility':
    'Ba ta ɗauke da wani samfuri. Kai ne ke zaɓar abin da za a loda, kuma alhakin samfuran da kake gudanarwa da abin da kake yi da sakamakonsu yana wuyanka.',
  'welcome.pointAbliterated':
    'Wasu samfura, waɗanda galibi ake kira abliterated ko uncensored (marasa tacewa), an cire musu halayen tsaro. Idan ka gudanar da irinsu, duk wani haɗari yana wuyanka kai kaɗai.',
  'welcome.pointLiability':
    'Ana ba da wannan manhajar yadda take, ba tare da wani garanti ba. Ba ma ɗaukar wani alhaki game da yadda ake amfani da ita.',
  'welcome.acceptance': 'Ta hanyar ci gaba, ka amince da cikakken bayanin ƙin ɗaukar alhaki.',
  'welcome.readDisclaimer': 'Karanta cikakken bayanin ƙin ɗaukar alhaki',
  'welcome.backToSummary': 'Koma zuwa taƙaitawa',
  'welcome.englishOnly': 'Cikakken bayanin ƙin ɗaukar alhaki da Turanci aka rubuta shi.',
  'welcome.accept': 'Na fahimta',
  'welcome.quit': 'Fita',
  'welcomeStore.title': 'Barka da zuwa MonstarX Studio',
  'welcomeStore.intro': 'Samfuran AI masu ƙarfi da ke aiki kai tsaye a kan kwamfutarka.',
  'welcomeStore.pointOffline':
    'Tana aiki ba tare da intanet ba. A jirgin sama, a jirgin ƙasa, koʼina: da zarar kana da samfuri a kwamfutarka, ba ka buƙatar haɗin intanet.',
  'welcomeStore.pointFree':
    'Tattaunawa a kan kwamfuta kyauta ce, ba sai da asusu ko kuɗin kowane token ba.',
  'welcomeStore.pointPrivate':
    'A tattaunawar cikin kwamfuta, saƙonninka da fayilolinka suna nan a wannan kwamfutar.',
  'welcomeStore.pointCareful':
    'Kamar kowace fasahar AI, samfura na iya yin kuskure, don haka ka tabbatar da duk wani abu mai muhimmanci. Za ka iya ba da rahoton amsa daga cikin manhajar.',
  'welcomeStore.start': 'Mu fara',

  // The language list.
  'language.label': 'Harshe',
  'language.choose': 'Zaɓi harshe',
  'language.search': 'Bincika harsuna',
  'language.system': 'Daidai da na wannan naʼurar',
  'language.systemDetail': 'A yanzu {language}',
  'language.noMatch': 'Babu harshen da ya dace da “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Rufe',
  'common.cancel': 'Soke',
  'common.copy': 'Kwafi',
  'common.copied': 'An kwafa',
  'common.copyDetails': 'Kwafi bayanai',
  'common.memoryInUse': 'Yana amfani da {size} na ƙwaƙwalwa',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Ba ta aiki a wannan kwamfutar tukuna',
  'unsupported.body':
    'MonstarX Studio na gudanar da samfura a kan Mac mai Apple silicon ta hanyar MLX, da kuma a kan Windows ta hanyar llama.cpp. Ba za ta iya gudanar da su a wannan kwamfutar ba.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Taɗi',
  'sidebar.show': 'Nuna ɓangaren gefe',
  'sidebar.hide': 'Ɓoye ɓangaren gefe',
  'sidebar.newChat': 'Sabon taɗi',
  'sidebar.empty': 'Taɗin da ka yi za su bayyana a nan.',
  'sidebar.groupToday': 'Yau',
  'sidebar.groupYesterday': 'Jiya',
  'sidebar.groupPrevious7Days': 'Kwanaki 7 da suka wuce',
  'sidebar.groupPrevious30Days': 'Kwanaki 30 da suka wuce',
  'sidebar.groupOlder': 'Tsofaffi',
  'sidebar.untitledChat': 'Sabon taɗi',
  'sidebar.deleteChat': 'Goge taɗi',
  'sidebar.confirmDelete': 'Goge',
  'sidebar.models': 'Samfura',
  'sidebar.settings': 'Saituna',
  'sidebar.updateAvailable': 'Akwai sabuntawa',
  'sidebar.updateReady': 'Sabuntawa ta shirya',
  'sidebar.updateVersion': 'Sigar {version}',
  'sidebar.updateDownload': 'Sauke',
  'sidebar.updateRestart': 'Sake kunnawa',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Nuna saitunan samfuri',
  'topBar.hideModelSettings': 'Ɓoye saitunan samfuri',
  'topBar.modelReady': '{model} · A shirye · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · A shirye · a kan {host}',
  'topBar.modelLoading': 'Ana loda {model}',
  'topBar.modelFailed': 'An kasa loda {model}',
  'topBar.noModel': 'Babu samfurin da aka loda',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'A shirye idan ka shirya',
  'conversation.emptyBody': 'An loda {model}, kuma yana aiki gaba ɗaya a kan wannan kwamfutar.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} yana aiki a kan {host}. Ana aika saƙonninka zuwa can ta hanyar sadarwa.',
  'conversation.emptyBodyWithAdapter':
    'An loda {model} tare da {adapter}, kuma yana aiki gaba ɗaya a kan wannan kwamfutar.',
  'conversation.scrollToLatest': 'Je zuwa saƙo na ƙarshe',
  'conversation.loadingModel': 'Ana loda {model}…',
  'conversation.showLoading': 'Nuna',
  'conversation.noModel': 'Loda samfuri don ci gaba da wannan taɗin.',
  'conversation.chooseModel': 'Zaɓi samfuri',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Gyara kuma sake aikawa',
  'message.editField': 'Gyara saƙo',
  'message.sendEdit': 'Aika',
  'message.retry': 'Sake gwadawa',
  'report.open': 'Ba da rahoton wannan amsar',
  'report.title': 'Ba da rahoton wannan amsar',
  'report.intro':
    'Idan wata amsa tana da cutarwa ko tana ɓata rai, da fatan za a sanar da mu. Manhajar imel ɗinka za ta buɗe da rahoto zuwa {email}, kuma ba za a aika komai ba sai ka aika shi da kanka.',
  'report.contents':
    'Rahoton yana ɗauke da amsar, sunan samfurin da kuma sigar manhajar. Ba a saka saƙonka ba; ƙara shi idan zai taimaka.',
  'report.prompt': 'Mene ne matsalar wannan amsar?',
  'report.send': 'Buɗe imel',
  'report.copy': 'Kwafi rahoto',
  'message.waiting': 'Ana jiran samfurin',
  'message.reading': 'Ana karanta tattaunawar, token {processed} cikin {total}',
  'message.thinking': 'Yana tunani',
  'message.thinkingFor': 'Yana tunani tsawon {duration}',
  'message.thoughts': 'Tunani',
  'message.thoughtFor': 'Ya yi tunani tsawon {duration}',
  'message.stopped': 'An dakatar',
  'message.lengthLimit': 'An kai iyakar tsawon amsa',
  'message.continue': 'Ci gaba',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Ƙara “{setting}” a ɓangaren samfuri don samun amsoshi masu tsawo.',
  'message.speed': '{rate} token/s',
  'message.timeToFirstToken': '{duration} kafin token na farko',
  'message.replyTokens': 'token {count}',
  'message.promptTokens':
    'Umarni: token {prompt}, an sake amfani da {cached} daga juyin da ya gabata',

  // The composer: where messages are written.
  'composer.label': 'Saƙo',
  'composer.placeholder': 'Tambayi komai',
  'composer.send': 'Aika',
  'composer.stop': 'Dakatar (Esc)',
  'composer.busyElsewhere': 'Wani taɗi yana karɓar amsarsa har yanzu',
  'composer.modelHint': '{model}. Danna don saitunan samfuri.',
  'composer.modelHintWithAdapter': '{model} tare da adaftar {adapter}. Danna don saitunan samfuri.',
  'composer.thinking': 'Tunani',
  'composer.thinkingOff': 'Tunani a kashe',
  'composer.thinkingEffort': 'Tunani · {effort}',
  'composer.thinkingHint': 'Bari samfurin ya yi tunani kafin ya amsa',
  'composer.thinkingChoiceOff': 'A kashe',
  'composer.contextHint':
    'Ana amfani da token {used} cikin {limit}. Idan taɗi ya zarce mahallin, ana barin tsofaffin saƙonninsa a baya.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Fayilolin da aka haɗa suna ɗaukar kusan token {count}.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Haɗa fayiloli',
  'composer.dropFiles': 'Saki fayiloli a nan don haɗa su',
  'composer.removeFile': 'Cire {name}',
  'composer.readingFile': 'Ana karantawa…',
  'composer.dismissProblems': 'Yi watsi',
  'composer.imagesNotRead': 'Wannan samfurin ba zai iya karanta hotuna ba. Cire su don aika saƙon.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Kusan token {count}',
  'attachment.viewImage': 'Duba {name}',
  'attachment.viewText': 'Nuna rubutun da aka karanta daga {name}',
  'attachment.textNote': 'Wannan shi ne rubutun da samfurin ke karantawa daga fayil ɗin.',
  'attachment.problem.unsupported':
    'Ba za a iya haɗa {name} ba. Za ka iya haɗa fayilolin rubutu da na lamba, PDF, fayilolin Word, Excel, PowerPoint da OpenDocument, da kuma hotuna.',
  'attachment.problem.convertFirst':
    '{name} yana cikin tsohon tsari ko tsarin Apple. Don ka haɗa shi, ajiye shi a matsayin PDF, ko fayil na Word, Excel ko PowerPoint mai sabon tsari.',
  'attachment.problem.imageFormat':
    '{name} yana cikin tsarin hoto da ba za a iya karantawa a nan ba. Maimakon haka, haɗa PNG, JPEG, WebP ko GIF.',
  'attachment.problem.imagesUnsupported':
    '{name} hoto ne, kuma wannan samfurin ba zai iya karanta hotuna ba.',
  'attachment.problem.tooLarge': '{name} ya yi girma da yawa, ba za a iya haɗa shi ba.',
  'attachment.problem.tooLong':
    '{name} yana da rubutu fiye da abin da samfuri zai iya karantawa a lokaci guda.',
  'attachment.problem.noText':
    '{name} ba shi da rubutun da za a karanta. Takardar da aka yi wa sikan tana ɗauke da hotunan shafukanta ne kawai.',
  'attachment.problem.locked':
    'An kare {name} da kalmar sirri. Don ka haɗa shi, ajiye kwafinsa ba tare da kalmar sirri ba.',
  'attachment.problem.unreadable': 'An kasa karanta {name}. Mai yiwuwa ya lalace.',
  'attachment.problem.tooMany': 'Saƙo ɗaya zai iya ɗaukar har zuwa fayiloli {count}.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Ka yi gaisuwa kuma ka gabatar da kanka cikin gajeriyar jumla ɗaya.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Zaɓi samfuri',
  'chooser.intro':
    'Sauke ɗaya daga cikin samfuran da ke ƙasa, ko buɗe babban fayil na samfurin MLX a wannan kwamfutar. Za ka iya ƙara adafta kafin a loda shi.',
  'chooser.chooseFolder': 'Zaɓi babban fayil na samfuri',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Sauke ɗaya daga cikin samfuran da ke ƙasa, ko buɗe fayil na samfurin GGUF a wannan kwamfutar. Za ka iya ƙara adafta kafin a loda shi.',
  'chooser.chooseFile': 'Zaɓi fayil na GGUF',
  'chooser.loadedNow': 'Wanda aka loda yanzu',
  'chooser.inMemory': '{size} a ƙwaƙwalwa',
  'chooser.unload': 'Cire',
  'chooser.connect': 'Haɗa da sabar',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'A kan {host}',
  'chooser.disconnect': 'Cire haɗi',

  // Connecting to a model on another computer.
  'connect.title': 'Haɗa da sabar',
  'connect.intro':
    'Yi taɗi da samfurin da ke aiki a kan wata kwamfuta: wani MonstarX Studio da ke raba samfurinsa, LM Studio, Ollama, ko duk sabar da ke da API mai dacewa da OpenAI.',
  'connect.found': 'A wannan hanyar sadarwa',
  'connect.search': 'Bincika hanyar sadarwa',
  'connect.searching': 'Ana bincike…',
  'connect.looking': 'Ana nema…',
  'connect.nothingFound':
    'Ba a sami komai ba tukuna. Wasu MonstarX Studio da ke raba samfuri za su bayyana a nan da kansu. Bincika hanyar sadarwa don nemo LM Studio da Ollama a kan wasu kwamfutoci.',
  'connect.thisComputer': 'Wannan kwamfutar',
  'connect.address': 'Adireshi',
  'connect.addressPlaceholder': '192.168.1.20 ko studio.local:8090',
  'connect.key': 'Mabuɗin shiga',
  'connect.keyPlaceholder': 'Idan sabar na da shi',
  'connect.connect': 'Haɗa',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Sabar',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} a kan {host}',
  'connect.use': 'Yi amfani da shi',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Sabar mai dacewa da OpenAI',

  'connections.title': 'Ana rabawa a wannan hanyar sadarwa',
  'connections.none': 'Babu kwamfutar da ke haɗe',
  'connections.one': 'Kwamfuta 1 tana haɗe',
  'connections.many': 'Kwamfutoci {count} suna haɗe',
  'connections.replying': 'Ana rubuta amsa',
  'connections.present': 'A haɗe',
  'connections.activeNow': 'Yana aiki yanzu',
  'connections.lastSeen': 'Buƙata ta ƙarshe {time}',
  'connections.computerReplying': '{computer} (ana rubuta amsa)',
  'connections.hint':
    'Sauran kwamfutoci suna haɗawa ta amfani da wannan adireshin da mabuɗin shiga da ke cikin Saituna.',
  'connections.settings': 'Saitunan rabawa',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Samfuranka',
  'chooser.deleteModel': 'Goge samfuri',
  'chooser.confirmDelete': 'Goge',
  'chooser.removeFromList': 'Cire daga jerin',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Sauke samfuri',
  'download.button': 'Sauke',
  'download.open': 'Buɗe',
  'download.resume': 'Ci gaba',
  'download.retry': 'Sake gwadawa',
  'download.cancel': 'Soke saukewa',
  // Shown while another download runs first.
  'download.waiting': 'Ana jira',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'saura {time}',
  'download.paused': 'An dakata a {percent}',
  'download.showMore':
    'Nuna ƙarin samfura {count} masu buƙatar ƙwaƙwalwa fiye da wadda wannan kwamfutar ke da ita',
  'download.showLess': 'Ɓoye samfuran da ke buƙatar ƙarin ƙwaƙwalwa',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Ana ajiye abubuwan da aka sauke a {folder}.',
  'download.changeFolder': 'Canza',
  'download.changeFolderBusy': 'Za a iya canza babban fayil ɗin da zarar saukewa ta kammala.',
  'download.sourceLink': 'Buɗe ainihin samfurin a Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Nuna bayanai',
  'download.hideDetails': 'Ɓoye bayanai',
  'download.madeBy': 'Wanda ya ƙera',
  'download.released': 'Ranar fitowa',
  'download.parameters': 'Maʼaunai',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} masu aiki',
  'download.license': 'Lasisi',
  'download.original': 'Ainihin samfuri',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Tushen saukewa',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Amfanin yau da kullum',
  'download.strength.reasoning': 'Nazari',
  'download.strength.coding': 'Rubuta lamba',
  'download.strength.lightweight': 'Ƙarami kuma mai sauri',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Duk samfura',
  'modelReview.showInFolder': 'Nuna a babban fayil',
  'modelReview.format': 'Tsari',
  'modelReview.architecture': 'Tsarin gini',
  'modelReview.size': 'Girma',
  'modelReview.fits': 'Zai shiga ƙwaƙwalwa',
  'modelReview.tightFit': 'Da ƙyar zai shiga ƙwaƙwalwa',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Wani sashe a kan naʼurar sarrafawa',
  'modelReview.tooLarge': 'Ya fi ƙwaƙwalwa girma',
  'modelReview.context': 'Mahalli',
  'modelReview.contextValue': 'Har zuwa token {count}',
  'modelReview.supports': 'Iyawa',
  'modelReview.supportsThinking': 'Tunani',
  'modelReview.supportsImages': 'Hotuna',
  'modelReview.supportsTools': 'Kayan aiki',
  'modelReview.adapter': 'Adafta',
  'modelReview.noAdapter': 'Babu',
  'modelReview.addAdapter': 'Ƙara adafta',
  'modelReview.removeAdapter': 'Cire',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rank {rank}',
  'modelReview.adapterRank': 'Adafta rank {rank}',
  'modelReview.adapterLayers': 'layer {count}',
  'modelReview.load': 'Loda samfuri',
  'modelReview.tryAgain': 'Sake gwadawa',
  'modelReview.engineSetup':
    'Wannan samfurin yana aiki da sabuwar sigar inji. Za a shigar da ita a karon farko da aka loda samfurin. Hakan zai ɗauki ʼyan mintuna, kuma sau ɗaya kawai ake yi.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Ana loda {size} zuwa ƙwaƙwalwa',
  'modelLoading.engineSetup': 'Ana shigar da sigar injin da wannan samfurin ke buƙata',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Ba a sani ba',
  'modelFormat.fullPrecision': 'cikakken daidaito',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, wasu layer {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Saitunan samfuri',
  'modelPanel.empty': 'Saituna za su bayyana a nan da zarar an loda samfuri.',
  'modelPanel.chooseModel': 'Zaɓi samfuri',
  'modelPanel.adapterOn': 'Adafta a kunne',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'an loda cikin {time}',
  'modelPanel.changeModel': 'Canza samfuri',
  'modelPanel.unload': 'Cire',
  'modelPanel.disconnect': 'Cire haɗi',
  'modelPanel.thinking': 'Tunani',
  'modelPanel.thinkingHint':
    'Yana ba samfurin damar yin nazari kafin ya amsa. Ya fi jinkiri, amma galibi ya fi kyau.',
  'modelPanel.thinkingOn': 'A kunne',
  'memorySaver.label': 'Tanadin ƙwaƙwalwa',
  'memorySaver.compact': 'Ƙananan rukuni',
  'memorySaver.compactHint':
    'Ƙananan rukuni suna amfani da ƙaramin sararin ƙwaƙwalwar wucin gadi. Duk samfurin yana nan a ƙwaƙwalwa kuma amsoshi na iya ɗaukar lokaci.',
  'memorySaver.hint':
    'Yana amfani da SSD domin samfurin ya ɗauki wannan adadin ƙwaƙwalwa kawai. Samfurin iri ɗaya ne amma amsoshi sun fi jinkiri. Ƙarin ƙwaƙwalwa yana sa amsoshi su fi sauri.',
  'memorySaver.imagesHint': 'Hotuna suna buƙatar 10 GB.',
  'memorySaver.draftHint': 'Amfani na farko yana sauke {size}.',
  'memorySaver.dense':
    'Zaɓuɓɓukan 5 GB, 10 GB da 15 GB suna buƙatar samfurin mixture-of-experts, wanda ke amfani da wani ɓangare na nauyinsa kawai ga kowace kalma.',
  'memorySaver.incompatible':
    'Zaɓuɓɓukan 5 GB, 10 GB da 15 GB suna buƙatar samfurin MLX mai jituwa ba tare da adafta ba.',
  'memorySaver.draft': 'Ana shirya samfurin daftari…',
  'modelPanel.thinkingOff': 'A kashe',
  'modelPanel.context': 'Mahalli',
  'modelPanel.contextHint':
    'Yawan taɗin da samfurin ke gani a lokaci guda. Idan ya ƙaru, yana cin ƙarin ƙwaƙwalwa.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'An loda samfurin da token {loaded}. Sake loda shi don amfani da mahallin da ya fi tsawo.',
  'modelPanel.reload': 'Sake lodawa',
  'modelPanel.contextHintMemory':
    'Yawan taɗin da samfurin ke gani a lokaci guda. Kowane girma yana nuna ƙwaƙwalwar da taɗi mai wannan tsawo ke ci.',
  'modelPanel.contextHintOver':
    'Taɗi mai wannan tsawo yana buƙatar kusan {needed}, kuma wannan kwamfutar tana da saura kusan {spare} bayan an loda samfurin. Dogayen taɗi za su yi jinkiri ko su tsaya.',
  'modelPanel.tokens': 'Token {count}',
  'modelPanel.overMemory': '{size} (ya zarce ƙwaƙwalwa)',
  'modelPanel.replyLength': 'Tsawon amsa',
  'modelPanel.replyLengthHint': 'Iyakar tsawon amsa ɗaya, har da tunani.',
  'modelPanel.thinkingLimit': 'Iyakar tunani',
  'modelPanel.thinkingLimitNone': 'Babu iyaka',
  'modelPanel.thinkingLimitHint':
    'Tunani zai tsaya bayan token {limit}, don a bar wa ainihin amsar aƙalla token {answer}.',
  'modelPanel.thinkingLimitHintNone':
    'Tunani zai iya amfani da duk tsawon amsa. Sanya iyaka don a bar wa ainihin amsar wuri.',
  'modelPanel.systemPrompt': 'Umarnin tsari',
  'modelPanel.systemPromptHint': 'Umarnin da samfurin ke bi a kowane taɗi.',
  'modelPanel.systemPromptPlaceholder': 'Babu',
  'modelPanel.more': 'Ƙari',
  'modelPanel.temperature': 'Zafi',
  'modelPanel.temperatureHint':
    'Idan ya ƙaru, amsoshi sun fi bambanta. Idan ya ragu, an fi iya hasashensu.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Yana taƙaita zaɓin kalmomi zuwa waɗanda suka fi yiwuwa. 1 yana kashe shi.',
  'modelPanel.reset': 'Mayar da saitunan asali na samfurin',
  'modelPanel.localApi': 'API na gida',
  'modelPanel.localApiIntro':
    'Manhajojin da ke amfani da API na OpenAI za su iya amfani da wannan samfurin muddin an loda shi.',
  'modelPanel.server': 'Sabar',
  'modelPanel.serverIntro':
    'Wannan samfurin yana aiki a kan wata kwamfuta. Ana aika saƙonninka da fayilolinka zuwa can ta hanyar sadarwa.',
  'modelPanel.apiAddress': 'Adireshi',
  'modelPanel.copyApiAddress': 'Kwafi adireshi',
  'modelPanel.apiModel': 'Samfuri',
  'modelPanel.copyApiModel': 'Kwafi samfuri',
  'modelPanel.fallbackPort':
    'Ana amfani da tashar {preferred}, don haka a wannan karon samfurin yana kan tashar {port}.',
  'modelPanel.engineLog': 'Rajistar inji',
  'modelPanel.engineLogLoading': 'Ana lodawa…',
  'modelPanel.engineLogEmpty': 'Babu komai tukuna.',
  'modelPanel.engineLogRefresh': 'Sake lodawa',
  'modelPanel.engineLogCopy': 'Kwafi rajista',

  // Installing the engine that runs models.
  'engineSetup.title': 'Saita inji',
  'engineSetup.intro':
    'MonstarX Studio na gudanar da samfura da MLX. Saitin zai sauke Python da injin zuwa cikin babban fayil na manhajar kanta. Babu wani abu dabam a wannan kwamfutar da zai canza.',
  'engineSetup.start': 'Saita inji',
  'engineSetup.tryAgain': 'Sake gwadawa',
  'engineSetup.useOwnPython': 'Yi amfani da muhallin Python nawa',
  'engineSetup.installingTitle': 'Ana saita inji',
  'engineSetup.installingIntro': 'Wannan zai ɗauki ʼyan mintuna, kuma sau ɗaya kawai ake yi.',
  'engineSetup.installingIntroShipped': 'Wannan zai ɗauki ɗan lokaci, a karon farko kawai.',
  'engineSetup.stepTools': 'Sauke manhajar shigarwa',
  'engineSetup.stepPython': 'Shigar da Python',
  'engineSetup.stepEngine': 'Shigar da injin MLX',
  'engineSetup.stepVerify': 'Tabbatar yana aiki',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio na gudanar da samfura da llama.cpp. Saitin zai sauke sigar da ta dace da katin zane na wannan kwamfutar zuwa cikin babban fayil na manhajar kanta. Babu wani abu dabam a wannan kwamfutar da zai canza.',
  'engineSetup.installingIntroLlama':
    'Wannan zai ɗauki minti ɗaya ko biyu, kuma sau ɗaya kawai ake yi.',
  'engineSetup.stepDownload': 'Sauke llama.cpp',
  'engineSetup.stepGraphics': 'Duba katin zane',

  // Settings.
  'settings.title': 'Saituna',
  'settings.appearance': 'Kamanni',
  'settings.themeSystem': 'Tsarin naʼura',
  'settings.themeLight': 'Haske',
  'settings.themeDark': 'Duhu',
  'settings.apiPort': 'Tashar API na gida',
  'settings.apiPortHint':
    'Sauran manhajoji suna samun samfurin da aka loda a {url}. Canji zai fara aiki idan aka sake loda samfuri.',
  'settings.share': 'Raba a wannan hanyar sadarwa',
  'settings.shareHint':
    'Yana ba sauran kwamfutoci a wannan hanyar sadarwa damar yin taɗi da samfurin da aka loda a nan, ta amfani da mabuɗin shiga. macOS na iya tambaya sau ɗaya ko MonstarX Studio zai iya karɓar haɗin da ke shigowa.',
  'settings.shareAddress': 'Adireshi',
  'settings.shareKey': 'Mabuɗin shiga',
  'settings.shareNewKey': 'Sabon mabuɗi',
  'settings.shareKeyHint':
    'Rubuta adireshin da mabuɗin a MonstarX Studio na wata kwamfuta, ko a duk manhajar da ke amfani da API na OpenAI. Sabon mabuɗi zai hana duk kwamfutar da ke da tsohon mabuɗin samun shiga.',
  'settings.shareConnected': 'Waɗanda ke haɗe',
  'settings.engine': 'Inji',
  'settings.engineManaged': 'Manhajar ce ta shigar da shi kuma take kula da shi.',
  'settings.engineShipped': 'Ya zo tare da manhajar.',
  'settings.engineCustom': 'Muhallinka: {path}',
  'settings.engineInstalling': 'Ana shigarwa…',
  'settings.engineMissing': 'Ba a shigar ba tukuna.',
  'settings.engineSetUp': 'Saita inji',
  'settings.engineReinstall': 'Sake shigarwa',
  'settings.engineUseBuiltIn': 'Koma ginannen inji',
  'settings.engineUseOwnPython': 'Yi amfani da Python nawa',
  'settings.engineChooseAnotherPython': 'Zaɓi wani Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'Ba a sami katin zane ba: samfura suna aiki a kan naʼurar sarrafawa.',
  'settings.engineProcessorChosen':
    'Samfura suna aiki a kan naʼurar sarrafawa, kamar yadda aka saita Katin zane a ƙasa.',
  'settings.engineCheckAgain': 'Sake dubawa',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Katin zane',
  'settings.graphicsHint':
    'llama.cpp na da siga ga kowane irin katin zane. “Atomatik” na zaɓar mafi sauri da wannan kwamfutar za ta iya amfani da ita. Idan aka canza, za a sauke sigar da aka zaɓa.',
  'settings.graphicsHintShipped':
    '“Atomatik” na gudanar da samfura a kan katin zane idan akwai shi. “Naʼurar sarrafawa kawai” na nisantar da su daga gare shi.',
  'settings.graphicsAuto': 'Atomatik',
  'settings.graphicsCpu': 'Naʼurar sarrafawa kawai',
  'settings.modelsFolder': 'Babban fayil na samfura',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Ana ajiye samfuran da aka sauke a {folder}.',
  'settings.greeting': 'Samfuri zai gaishe ka idan an loda shi',
  'settings.greetingHint':
    'Samfurin zai gaishe ka da zarar an gama loda shi. Hakan kuma yana shirya shi tun da wuri, don haka saƙonka na farko zai sami amsa cikin sauri.',
  'settings.updates': 'Sabuntawa',
  'settings.updatesDisabled': 'A kashe yayin da manhajar ke aiki daga lambar tushe.',
  'settings.updatesAppStore': 'App Store yana sabunta MonstarX Studio.',
  'settings.updatesMicrosoftStore': 'Microsoft Store yana sabunta MonstarX Studio.',
  'settings.updatesLatest': 'Kana da sigar baya-bayan nan.',
  'settings.updatesNotChecked': 'Ba a duba ba tukuna.',
  'settings.updatesChecking': 'Ana dubawa…',
  'settings.updatesAvailable': 'Akwai sigar {version} don saukewa.',
  'settings.updatesDownloading': 'Ana sauke sigar {version}, {percent}%',
  'settings.updatesReady':
    'Sigar {version} ta shirya. Za a shigar da ita idan aka sake kunna manhajar.',
  'settings.updatesCheckNow': 'Duba yanzu',
  'settings.updatesDownload': 'Sauke',
  'settings.updatesRestart': 'Sake kunnawa don sabuntawa',
  'settings.updatesTryAgain': 'Sake gwadawa',
  'settings.updatesDownloadFromGitHub': 'Sauke daga GitHub',
  'settings.autoUpdate': 'Duba sabuntawa ta atomatik',
  'settings.autoUpdateHint':
    'Tana duba GitHub don sabuwar siga idan manhajar ta fara aiki, da kuma bayan kowane ʼyan awanni.',
  'settings.advanced': 'Saitunan ci gaba',
  'settings.menuBar': 'Nuna a sandar menu',
  'settings.menuBarHint':
    'Daga sandar menu, za ka iya ganin samfurin da aka loda, yawan ƙwaƙwalwar da yake amfani da ita da kuma waɗanda ke haɗe, ka kuma cire shi. Idan ka rufe taga, MonstarX Studio za ta ci gaba da aiki a can.',
  'settings.tray': 'Nuna a wurin sanarwa',
  'settings.trayHint':
    'Daga wurin sanarwa (kusa da agogo), za ka iya ganin samfurin da aka loda, yawan ƙwaƙwalwar da yake amfani da ita da kuma waɗanda ke haɗe, ka kuma cire shi. Idan ka rufe taga, MonstarX Studio za ta ci gaba da aiki a can.',
  'settings.openAtLogin': 'Buɗe lokacin shiga kwamfuta',
  'settings.openAtLoginHint': 'Zai buɗe MonstarX Studio idan ka shiga wannan kwamfutar.',
  'settings.openAtLoginFromSource': 'Akwai shi a manhajar da aka shigar.',
  'settings.openAtLoginApproval':
    'Ana jiran izininka. Kunna MonstarX Studio a System Settings, ƙarƙashin General › Login Items.',
  'settings.openLoginItems': 'Buɗe Login Items',
  'settings.openAtLoginInSystem':
    'Windows na buɗe MonstarX Studio idan ka shiga, da zarar ka kunna shi a Settings, ƙarƙashin Apps › Startup.',
  'settings.openStartupApps': 'Buɗe Startup Settings',
  'settings.startInMenuBar': 'Fara a sandar menu',
  'settings.startInMenuBarHint':
    'Idan ka shiga kwamfuta, MonstarX Studio za ta buɗe ba tare da taga ba. Buɗe tagar daga sandar menu idan kana buƙatarta.',
  'settings.startInTray': 'Fara a wurin sanarwa',
  'settings.startInTrayHint':
    'Idan ka shiga kwamfuta, MonstarX Studio za ta buɗe ba tare da taga ba. Buɗe tagar daga wurin sanarwa idan kana buƙatarta.',
  'settings.startupModel': 'Loda samfuri lokacin farawa',
  'settings.startupModelHint':
    'Duk lokacin da MonstarX Studio ta fara aiki, za ta loda wannan samfurin tare da saitunansa da aka ajiye, don ya kasance a shirye gare ka, da sauran manhajoji da sauran kwamfutoci.',
  'settings.startupModelNone': 'Babu',
  'settings.about': 'Game da manhajar',
  'settings.aboutHint': 'Sigar {version}. Kyauta ce kuma buɗaɗɗen tushe ce.',
  'settings.aboutOpen': 'Bayani da ƙin ɗaukar alhaki',

  // About the app and its makers.
  'about.title': 'Game da MonstarX Studio',
  'about.pages': 'Shafi',
  'about.pageAbout': 'Bayani',
  'about.pageDisclaimer': 'Ƙin ɗaukar alhaki',
  'about.version': 'Sigar {version}',
  'about.summary':
    'Gudanar da samfuri daga babban fayil a kwamfutarka, tare da adafta idan ana so, ta hanyar taga mai tsafta ta taɗi da kuma API na gida.',
  'about.openSource':
    'MonstarX Studio aikin buɗaɗɗen tushe ne. Kowa na iya amfani da shi, karanta lambarsa, canza shi da kuma raba shi ƙarƙashin lasisin {license}.',
  'about.author': 'Mawallafi',
  'about.company': 'Kamfani',
  'about.source': 'Lambar tushe',
  'about.sourceValue': 'Buɗaɗɗen tushe',
  'about.viewOnGitHub': 'Duba a GitHub',
  'about.privacy': 'Sirri',
  'about.privacyValue': 'Ba ta tattara bayanai',
  'about.privacyPolicy': 'Manufar sirri',
  'about.responsibility':
    'An ƙera ta ne don gwaji da bincike kawai. Alhakin samfuran da kake gudanarwa da abin da kake yi da su yana wuyanka.',
  'about.readDisclaimer': 'Karanta bayanin ƙin ɗaukar alhaki',
  'about.responsibilityStore':
    'Samfura suna aiki a kan kwamfutarka kuma suna iya yin kuskure. Kai ne ke zaɓar samfuran da kake gudanarwa, kuma alhakin yadda kake amfani da amsoshinsu yana wuyanka.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Don gwaji da bincike kawai. Alhakin samfuran da kake gudanarwa yana wuyanka.',
  'disclaimerNote.link': 'Ƙin ɗaukar alhaki',
  'disclaimerNote.textStore':
    'Samfura na iya yin kuskure. Ka tabbatar da duk wani abu mai muhimmanci.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kwafi lamba',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Wannan samfuri ba ya wurin yanzu.',
  'model.issue.missing.hint':
    'An matsar da shi ko an goge shi, ko kuma yana kan faifan da ba a haɗa ba.',
  'model.issue.notAFolder.message': 'Wannan ba babban fayil ba ne.',
  'model.issue.notAFolder.hint': 'Zaɓi babban fayil ɗin da ke ɗauke da fayilolin samfurin.',
  'model.issue.isAdapter.message': 'Wannan babban fayil adafta ce, ba samfuri ba.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Zaɓi samfurin da aka yi ta dominsa, sannan a ƙara wannan babban fayil ta “{button}”.',
  'model.issue.noConfig.message':
    'Wannan babban fayil ba shi da config.json da za a iya karantawa.',
  'model.issue.noConfig.hint':
    'Babban fayil na samfuri yana buƙatar config.json tare da fayilolin nauyinsa.',
  'model.issue.unsupportedArchitecture.message':
    'Injin da aka shigar ba zai iya gudanar da tsarin gini na "{architecture}" ba tukuna.',
  'model.issue.unsupportedArchitecture.hint':
    'Mai yiwuwa sabon inji ya goyi bayansa. Duba sabuntawa a Saituna.',
  'model.issue.gguf.message': 'Samfuran GGUF ba sa aiki a kan Mac tukuna.',
  'model.issue.gguf.hint': 'Suna aiki a MonstarX Studio don Windows. A kan Mac, zaɓi samfurin MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Wannan ba samfurin GGUF ba ne.',
  'model.issue.notGguf.hint': '{reason} Zaɓi fayil na .gguf.',
  'model.issue.chooseGguf.hint': 'Zaɓi fayil ɗin .gguf na samfurin.',
  'model.issue.ggufFolder.message':
    'Wannan babban fayil yana ɗauke da fayilolin GGUF. Maimakon haka, buɗe ɗaya daga cikinsu.',
  'model.issue.ggufIsAdapter.message': 'Wannan fayil adafta ce, ba samfuri ba.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Zaɓi samfurin da aka yi ta dominsa, sannan a ƙara wannan fayil ta “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Wannan fayil sashen hotuna na samfuri ne, ba samfurin kansa ba.',
  'model.issue.ggufIsProjector.hint':
    'Zaɓi ainihin fayil ɗin .gguf na samfurin. Manhajar tana samun wannan fayil a gefensa, kuma tana amfani da shi don hotuna.',
  'model.issue.ggufNotFirstPart.message':
    'Wannan sashe ɗaya ne na samfurin da aka raba zuwa fayiloli da dama.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Zaɓi sashen farko, wato {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Wani sashe na wannan samfurin ya ɓace: {file}.',
  'model.issue.ggufPartMissing.hint':
    'An raba wannan samfurin zuwa fayiloli {parts}. Ajiye su duka a babban fayil ɗaya.',
  'model.issue.mlxNeedsMac.message': 'Wannan samfurin MLX ne, wanda ke aiki a kan Mac kawai.',
  'model.issue.mlxNeedsMac.hint': 'Sauke sigar GGUF ta samfurin, sannan zaɓi fayil ɗin .gguf nata.',
  'model.issue.noWeights.message': 'Wannan babban fayil ba shi da nauyin samfuri.',
  'model.issue.noWeights.hint':
    'Zaɓi babban fayil mai ɗauke da fayilolin .safetensors da config.json.',
  'model.issue.pytorch.message': 'Wannan samfurin PyTorch ne, ba wanda aka juya zuwa MLX ba.',
  'model.issue.pytorch.hint': 'Juya shi da mlx_lm.convert, ko a sauke sigar MLX ta samfurin.',
  'model.issue.unreadableWeights.message': 'An kasa karanta {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Mai yiwuwa saukewar ba ta kammala ba.',
  'model.issue.memoryTight.message':
    'Wannan samfurin yana buƙatar yawancin ƙwaƙwalwar GPU ta wannan kwamfutar ({size} cikin {limit}).',
  'model.issue.memoryTight.hint':
    'Rufe sauran manhajoji kafin a loda shi, kuma a taƙaita mahallin.',
  'model.issue.memoryTooLarge.message':
    'Wannan samfurin ya fi ƙwaƙwalwar GPU ta wannan kwamfutar girma ({size} cikin {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Zai yi aiki a hankali sosai ko a kasa loda shi. Ƙaramin quantization zai fi dacewa.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Wannan samfurin yana buƙatar yawancin ƙwaƙwalwar wannan kwamfutar ({size} cikin {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Wannan samfurin ya fi ƙwaƙwalwar wannan kwamfutar girma ({size} cikin {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Wannan samfurin ya fi ƙwaƙwalwar katin zane girma ({size} cikin {limit}).',
  'model.issue.memoryPartial.hint':
    'Wani sashe nasa zai yi aiki a kan naʼurar sarrafawa, wadda ta fi jinkiri. Ƙaramin quantization zai fi sauri.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Wannan adaftar PyTorch (PEFT) ce, ba adaftar MLX ba.',
  'adapter.issue.pytorch.hint':
    'Samfuran MLX suna buƙatar adaftar da aka horar ko aka juya da mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Wannan babban fayil ba adaftar MLX ba ne.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Babban fayil na adafta yana ɗauke da {weights} da {config}.',
  'adapter.issue.unreadable': 'An kasa karanta adaftar.',
  'adapter.issue.wrongModel.message':
    'An yi wannan adaftar don wani samfuri dabam ne, ba {model} ba.',
  'adapter.issue.wrongModel.hint':
    'Layer {missing} cikin {total} da take canzawa babu su a wannan samfurin.',
  'adapter.issue.notGgufAdapter.message': 'Wannan fayil ba adaftar GGUF ba ne.',
  'adapter.issue.notGgufAdapter.hint':
    'Samfurin GGUF yana buƙatar adaftar LoRA da aka juya zuwa GGUF, misali da convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'An yi ta ne don tsarin gini na {adapter}, amma tsarin ginin wannan samfurin {model} ne.',
  'adapter.issue.wrongSize.message': 'Wannan adaftar ba ta dace da {model} ba.',
  'adapter.issue.wrongSize.hint':
    'Layer {different} cikin {total} da take canzawa suna da girma dabam a wannan samfurin.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'An kasa shigar da injin.',
  'environment.error.installFailed.hint': 'Duba haɗin intanet ɗinka, sannan a sake gwadawa.',
  'environment.error.customPython.message':
    'Muhallin Python da ka zaɓa ba zai iya gudanar da samfuran MLX ba.',
  'environment.error.customPython.hint':
    'Shigar da mlx-lm a cikinsa, ko a koma ginannen inji a Saituna.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Ba a saita injin ba tukuna.',
  'engine.error.notSetUp.hint': 'Kammala saita injin, sannan a sake loda samfurin.',
  'engine.error.noFreePort':
    'Ba a sami tashar hanyar sadarwa da ba a amfani da ita a wannan kwamfutar ba.',
  'engine.error.portTaken.message':
    'Wata manhaja ta fara amfani da tashar {port} yayin da ake loda samfurin.',
  'engine.error.portTaken.hint': 'Sake loda samfurin, ko zaɓi wata tasha a Saituna.',
  'engine.error.unsupportedArchitecture.message':
    'Injin ba zai iya gudanar da tsarin gini na "{architecture}" ba.',
  'engine.error.unsupportedArchitecture.hint':
    'Mai yiwuwa sabon inji ya goyi bayansa. Duba sabuntawa a Saituna.',
  'engine.error.outOfMemory.message': 'Ƙwaƙwalwar wannan kwamfutar ta ƙare yayin loda samfurin.',
  'engine.error.outOfMemory.hint':
    'Rufe sauran manhajoji a sake gwadawa, ko a yi amfani da ƙaramin samfuri.',
  'engine.error.missingFiles.message': 'Akwai fayilolin da suka ɓace a babban fayil na samfurin.',
  'engine.error.missingFiles.hint':
    'Tabbatar saukewar ta kammala, sannan a sake zaɓar babban fayil ɗin.',
  'engine.error.unreadableModel.message': 'Injin ya kasa karanta wannan samfurin.',
  'engine.error.unreadableModel.hint':
    'An juya shi a wani tsari ko don wata sigar inji da wannan bai fahimta ba.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'Fayil ɗin hotuna da ke gefen wannan samfurin bai dace da shi ba.',
  'engine.error.projector.hint':
    'Maye gurbin fayil ɗin mmproj da ke babban fayil ɗinsa da wanda aka yi don wannan samfurin, ko cire shi don a loda samfurin ba tare da hotuna ba.',
  'engine.error.adapter.message': 'Adaftar ba ta dace da wannan samfurin ba.',
  'engine.error.adapter.hint': 'Zaɓi adafta da aka yi don wannan samfurin.',
  'engine.error.loadFailed.message': 'An kasa loda samfurin.',
  'engine.error.loadFailed.hint': 'Bayanan suna nuna abin da injin ya ruwaito.',
  'engine.error.notAnswering.message': 'Injin ya loda samfurin amma bai fara amsawa ba.',
  'engine.error.notAnswering.hint':
    'Sake loda samfurin. Idan hakan ya ci gaba, gwada wata tasha a Saituna.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Ƙwaƙwalwa ta ƙare wa injin, sai ya tsaya.',
  'engine.error.crashedOutOfMemory.hint':
    'Sake loda samfurin da gajeren mahalli, ko rufe sauran manhajoji.',
  'engine.error.crashed.message': 'Injin ya tsaya ba zato ba tsammani.',
  'engine.error.crashed.hint': 'Sake loda samfurin don ci gaba.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Babu samfurin da aka loda.',
  'chat.error.noModel.hint': 'Fara da loda samfuri.',
  'chat.error.overContextLimit':
    'Wannan tattaunawar tana buƙatar token {needed}, amma iyakar mahalli {limit} ce. Fara sabon taɗi, taƙaita saƙon ko ƙara iyakar mahalli.',
  'chat.error.noAnswer.message': 'Injin ya kasa amsawa.',
  'chat.error.noAnswer.hint': 'Bayanan suna nuna abin da ya ruwaito.',
  'chat.error.notResponding.message': 'Injin ya daina amsawa.',
  'chat.error.notResponding.hint': 'Sake loda samfurin don ci gaba.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'An kasa duba sabuntawa.',
  'updates.error.checkFailed.hint': 'Duba haɗin intanet ɗinka, sannan a sake gwadawa.',
  'updates.error.installFailed.message': 'An kasa shigar da sabuntawar.',
  'updates.error.installFailed.hint': 'Maimakon haka, za ka iya sauke sabuwar sigar daga GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Saukewar ta tsaya.',
  'library.error.network.hint':
    'Duba haɗin intanet ɗinka, sannan a danna “Sake gwadawa”. Saukewar za ta ci gaba daga inda ta tsaya.',
  'library.error.damaged.message': 'Wani fayil da aka sauke ya lalace.',
  'library.error.damaged.hint': 'Danna “Sake gwadawa” don sake sauke shi.',
  'library.error.unavailable.message': 'Wannan samfurin ba ya samuwa a Hugging Face kuma.',
  'library.error.unavailable.hint':
    'Mai yiwuwa an matsar da shi ko an mayar da shi na sirri. Sabuwar sigar manhajar na iya sake saka shi cikin jerin.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Babu isasshen sarari.',
  'library.error.diskFull.hint':
    'Wannan saukewar tana buƙatar ƙarin {size}, kuma sararin da ke akwai {free} ne. Samar da sarari ko zaɓi wani babban fayil na samfura, sannan a danna “Sake gwadawa”.',
  'library.error.diskFullNow.hint':
    'Faifan ya cika yayin saukewa. Samar da sarari, sannan a danna “Sake gwadawa”.',
  'library.error.folder.message': 'Ba za a iya rubutawa a babban fayil na samfura ba.',
  'library.error.folder.hint': 'Zaɓi wani babban fayil na samfura, sannan a danna “Sake gwadawa”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Tuni akwai babban fayil mai wannan suna a babban fayil na samfura.',
  'library.error.exists.hint':
    'Matsar da {folder} ko canza sunansa, sannan a danna “Sake gwadawa”.',
  'library.error.notInFolder':
    'Samfuran da ke cikin babban fayil na samfura kaɗai ake iya gogewa a nan.',
  'library.error.inUse': 'An loda wannan samfurin. Cire shi kafin ka goge shi.',
  'library.error.busy': 'Jira har saukewa ta kammala kafin ka canza babban fayil na samfura.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Rubuta adireshi kamar 192.168.1.20 ko studio.local:8090.',
  'network.error.unreachable':
    'Babu amsa daga {address}. Duba adireshin, kuma ka tabbatar ɗayan kwamfutar tana kunne, tana kan wannan hanyar sadarwa, kuma tana rabawa.',
  'network.error.keyNeeded': 'Wannan sabar na buƙatar mabuɗin shiga.',
  'network.error.keyRefused': 'Ba a karɓi mabuɗin shiga ba.',
  'network.error.notModelServer': 'Wani abu ya amsa a {address}, amma ba sabar samfura ba ne.',
  'network.error.noModels': 'Babu samfuran da za a yi taɗi da su a wannan sabar.',
  'network.error.modelGone': 'Wancan samfurin ba ya samuwa a sabar kuma.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} ya daina amsawa.',
  'network.error.lostHint':
    'Ka tabbatar ɗayan kwamfutar tana kunne kuma tana kan wannan hanyar sadarwa, sannan a sake gwadawa.',
  'network.error.shareFailed': 'An kasa fara rabawa a tashar {port}.',
  'network.error.shareFailedHint':
    'Mai yiwuwa wata manhaja tana amfani da wannan tashar. Rufe manhajar, sannan ka kashe rabawa ka sake kunna ta.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Ba a zaɓi wancan babban fayil a cikin wannan manhajar ba.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Zaɓi interpreter na Python',
  'dialog.choosePython.message':
    'Zaɓi fayil ɗin python na muhallin da aka shigar da mlx-lm a cikinsa.',
  'dialog.choosePython.button': 'Zaɓi wannan Python',
  'dialog.chooseModel.title': 'Zaɓi babban fayil na samfuri',
  'dialog.chooseModel.button': 'Zaɓi samfuri',
  'dialog.chooseGguf.title': 'Zaɓi fayil na samfurin GGUF',
  'dialog.chooseAdapter.title': 'Zaɓi babban fayil na adafta',
  'dialog.chooseGgufAdapter.title': 'Zaɓi fayil na adaftar GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Samfuran GGUF',
  'dialog.chooseAdapter.button': 'Zaɓi adafta',
  'dialog.chooseModelsFolder.title': 'Zaɓi inda za a ajiye samfuran da aka sauke',
  'dialog.chooseModelsFolder.button': 'Zaɓi wannan babban fayil',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Game da {app}',
  'menu.app.settings': 'Saituna…',
  'menu.app.services': 'Sabis',
  'menu.app.hide': 'Ɓoye {app}',
  'menu.app.hideOthers': 'Ɓoye sauran',
  'menu.app.showAll': 'Nuna duka',
  'menu.app.quit': 'Fita daga {app}',
  'menu.file.title': 'Fayil',
  'menu.file.newChat': 'Sabon taɗi',
  'menu.file.openModel': 'Buɗe samfuri…',
  'menu.file.closeWindow': 'Rufe taga',
  'menu.edit.title': 'Gyara',
  'menu.edit.undo': 'Warware',
  'menu.edit.redo': 'Sake yi',
  'menu.edit.cut': 'Yanke',
  'menu.edit.copy': 'Kwafi',
  'menu.edit.paste': 'Manna',
  'menu.edit.selectAll': 'Zaɓi duka',
  'menu.view.title': 'Duba',
  'menu.view.toggleSidebar': 'Nuna/ɓoye ɓangaren gefe',
  'menu.view.toggleModelPanel': 'Nuna/ɓoye ɓangaren samfuri',
  'menu.view.actualSize': 'Ainihin girma',
  'menu.view.zoomIn': 'Ƙara girma',
  'menu.view.zoomOut': 'Rage girma',
  'menu.view.toggleFullScreen': 'Cikakken allo',
  'menu.window.title': 'Taga',
  'menu.window.minimize': 'Rage taga',
  'menu.window.zoom': 'Faɗaɗa',
  'menu.window.bringAllToFront': 'Kawo duka gaba',
  'menu.help.title': 'Taimako',
  'menu.help.disclaimer': 'Ƙin ɗaukar alhaki',
  'menu.help.github': '{app} a GitHub',
  'menu.help.reportProblem': 'Ba da rahoton matsala',

  'tray.unload': 'Cire samfuri',
  'tray.stopLoading': 'Dakatar da lodawa',
  'tray.load': 'Loda samfuri',
  'tray.noModels': 'Babu samfura tukuna',
  'tray.allModels': 'Duk samfura…',
  'tray.share': 'Raba a wannan hanyar sadarwa',
  'tray.open': 'Buɗe {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Kaɗan',
  'reasoning.effort.low': 'Ƙarami',
  'reasoning.effort.medium': 'Matsakaici',
  'reasoning.effort.high': 'Babba',
  'reasoning.effort.xhigh': 'Babba sosai',
  'reasoning.effort.max': 'Mafi girma',

  // Chats in which the model works as an agent.
  'agent.pill': 'Wakili',
  'agent.menuTitle': 'Bari samfurin ya yi aikin',
  'agent.menuBody':
    'A babban fayil ɗin da ka zaɓa, yana karanta fayiloli, yana rubuta su yana kuma tsara su, yana gudanar da umarni, kuma yana amfani da mahaɗanka.',
  'agent.chooseFolder': 'Zaɓi babban fayil…',
  'agent.newFolder': 'Fara da babban fayil marar komai',
  'agent.recentFolders': 'Manyan fayiloli na baya-bayan nan',
  'agent.connectors': 'Mahaɗai…',
  'agent.turnOff': 'Kashe',
  'agent.noTools':
    '{model} ba zai iya amfani da kayan aiki ba, don haka ba zai iya aiki a matsayin wakili ba. Zaɓi samfurin da zai iya.',
  'agent.mode.label': 'Lokacin da wakilin ke tambaya',
  'agent.mode.ask': 'Tambaya kafin aiki',
  'agent.mode.askHint':
    'Kana ganin kowane canji da kowane umarni, kuma kana ba da izini, kafin a aiwatar da shi.',
  'agent.mode.auto': 'Aiki da kansa',
  'agent.mode.autoHint':
    'Yana canza fayiloli yana kuma gudanar da umarni a babban fayil ɗin ba tare da tambaya ba. Yana tambaya kafin ya yi duk wani abu da ya wuce nan.',
  'agent.mode.autoHintCommands':
    'Yana canza fayiloli a babban fayil ɗin ba tare da tambaya ba. Yana tambaya kafin kowane umarni.',
  'agent.empty.title': 'Me ake so a yi?',
  'agent.empty.body':
    '{model} yana aiki a “{folder}”. Kana ganin kowane mataki, kuma za ka iya warware abin da ya canza.',
  'agent.empty.context':
    'Yanzu wannan samfurin yana da wurin token {count}. Wakili ya fi yin aiki da kyau idan akwai ƙarin wuri.',
  'agent.empty.raise': 'Yi amfani da {count}',
  'agent.sentTo':
    'Ana aika abin da yake karantawa a babban fayil ɗin zuwa {place}, inda wannan samfurin ke aiki.',
  'agent.placeholder': 'Bayyana aikin da za a yi',
  'agent.contextHint':
    'Ana amfani da token {used} cikin {limit}. Idan taɗi ya zarce mahallin, ana taƙaita sassansa na farko.',
  'agent.step.read': 'Karanta',
  'agent.step.list': 'Jera',
  'agent.step.search': 'Nemo',
  'agent.step.write': 'Rubuta',
  'agent.step.edit': 'Gyara',
  'agent.step.move': 'Matsar da',
  'agent.step.delete': 'Goge',
  'agent.step.folder': 'Sabon babban fayil',
  'agent.step.sum': 'Lissafa',
  'agent.step.command': 'Gudanar da',
  'agent.status.preparing': 'Ana rubutawa',
  'agent.status.asking': 'Ana jiranka',
  'agent.status.running': 'Ana aiwatarwa',
  'agent.status.done': 'An gama',
  'agent.status.failed': 'An kasa',
  'agent.status.refused': 'Ba a ba da izini ba',
  'agent.status.stopped': 'An dakatar',
  'agent.step.noOutput': 'Babu fitarwa',
  'agent.step.notShown':
    'Ba a nuna abin da ke ciki ba: ba rubutu ba ne, ko kuma ya yi girma da yawa.',
  'agent.writing': 'Ana rubuta mataki na gaba, token {count}',
  'agent.compacted': 'An taƙaita sassan farko na wannan taɗin don samar da wuri.',
  'agent.ask.change': 'A ba da izinin wannan canjin?',
  'agent.ask.command': 'A gudanar da wannan umarnin?',
  'agent.ask.connector': 'A yi amfani da {connector}?',
  'agent.ask.reachFolder':
    'Zai iya canza fayiloli a wannan babban fayil kawai, kuma ba shi da damar shiga intanet.',
  'agent.ask.reachInternet':
    'Yana amfani da intanet, kuma zai iya canza fayiloli a wannan babban fayil kawai.',
  'agent.ask.reachAll': 'Zai iya isa ga duk abin da kake iya isa gare shi a wannan kwamfutar.',
  'agent.ask.gitHook':
    'Git yana gudanar da wannan fayil da kansa, misali idan ka yi commit. Ba da izini kawai idan ka san abin da yake yi.',
  'agent.ask.allow': 'Ba da izini',
  'agent.ask.always': 'Kullum a wannan taɗin',
  'agent.ask.alwaysChanges':
    'Yana ba da izinin kowane canjin fayil a wannan babban fayil har ƙarshen wannan taɗin',
  'agent.ask.alwaysCommands':
    'Yana ba da izinin duk umarnin da bai wuce iyakar wannan ba har ƙarshen wannan taɗin',
  'agent.ask.alwaysThis': 'Yana ba da izinin wannan kaɗai har ƙarshen wannan taɗin',
  'agent.ask.alwaysTool':
    'Yana ba da izinin wannan kayan aikin, ko me aka nemi ya yi, har ƙarshen wannan taɗin',
  'agent.ask.no': 'Kada a ba da izini',
  'agent.changed': 'Fayilolin da aka canza: {count}',
  'agent.undo': 'Warware',
  'agent.undone': 'An warware canje-canjen',
  'agent.undoSkipped': 'An bar su yadda suke, saboda sun sake canzawa daga baya: {files}',
  'agent.replaced.trash': 'Abin da yake wurin kafin yanzu yana cikin Shara: {name}',
  'agent.replaced.recycleBin': 'Abin da yake wurin kafin yanzu yana cikin Recycle Bin: {name}',
  'agent.replaced.folder': 'Abin da yake wurin kafin yanzu yana cikin babban fayil ɗin {name}',
  'agent.undoPartial':
    'Ba a iya ajiye kwafin wasu fayiloli ba, don haka ba komai ne za a iya warwarewa ba.',
  'agent.undoFirst': 'Fara da warware abin da wannan amsar ta canza, ko rubuta sabon saƙo.',
  'agent.notify.asking': 'Wakilin yana buƙatar izininka',
  'agent.notify.done': 'Wakilin ya gama',
  'agent.error.folderTooWide':
    'Wakili ba zai iya aiki a wannan babban fayil ba, domin yana ɗauke da fayilolin tsarin kwamfuta, maɓallai ko duk abin da kake da shi. Zaɓi babban fayil mai ɗauke da abin da wakilin ke buƙata kawai.',
  'agent.error.folderGone': 'Wannan babban fayil ba ya wurin yanzu: {folder}',
  'agent.error.busy': 'Wakilin yana kan aiki a wannan taɗin har yanzu.',
  'agent.error.nothingToUndo': 'Babu sauran abin da za a warware.',
  'agent.undoneFolder': 'Canje-canjen da aka warware {time}',
  'agent.error.ended': 'Wakilin ya tsaya ba zato ba tsammani. Aika saƙo don ci gaba.',
  'dialog.chooseAgentFolder.title': 'Zaɓi babban fayil da wakilin zai yi aiki a ciki',
  'dialog.startProgram.title': 'A fara wannan manhajar don wakilin?',
  'dialog.startProgram.body':
    'Tana farawa duk lokacin da wakili yake aiki, kuma za ta iya yin duk abin da kake iya yi a wannan kwamfutar. Ci gaba kawai idan ka san mece ce.',
  'dialog.startProgram.button': 'Fara',
  'connectors.title': 'Mahaɗai',
  'connectors.hint':
    'Sabis da manhajojin da ke ba wakilin ƙarin kayan aiki, kamar rubuce-rubucenka, kalanda ko wurin ajiyar lambarka. Duk wanda ke amfani da MCP, wato Model Context Protocol, zai yi aiki.',
  'connectors.add': 'Ƙara…',
  'connectors.tools': 'Kayan aiki: {count}',
  'connectors.connecting': 'Ana haɗawa…',
  'connectors.needsSignIn': 'Yana buƙatar ka shiga asusunka.',
  'connectors.signIn': 'Shiga…',
  'connectors.finishInBrowser': 'Kammala shiga a burauzarka.',
  'connectors.check': 'Sake dubawa',
  'connectors.edit': 'Gyara {name}',
  'connectors.remove': 'Cire',
  'connectors.addTitle': 'Ƙara mahaɗi',
  'connectors.editTitle': 'Gyara mahaɗin',
  'connectors.name': 'Suna',
  'connectors.kind': 'Nauʼi',
  'connectors.web': 'Sabis a yanar gizo',
  'connectors.program': 'Manhaja a wannan kwamfutar',
  'connectors.address': 'Adireshi',
  'connectors.command': 'Umarni',
  'connectors.commandHint': 'Kamar yadda za ka rubuta shi a terminal.',
  'connectors.keys': 'Maɓallai',
  'connectors.keysHintWeb':
    'Sai idan sabis ɗin ya buƙace su: ana aika su a matsayin header. Sabis mai hanyar shiga ta kansa zai buɗe a burauzarka maimakon haka. Ana ajiye su a rufaffen tsari.',
  'connectors.keysHintProgram':
    'Sai idan manhajar ta buƙace su: ana ba ta su a matsayin environment variables. Ana ajiye su a rufaffen tsari.',
  'connectors.addKey': 'Ƙara maɓalli',
  'connectors.keyName': 'Sunan maɓallin',
  'connectors.keyValue': 'Ƙima',
  'connectors.keySaved': 'An ajiye',
  'connectors.removeKey': 'Cire {name}',
  'connectors.trustWeb':
    'Wakilin zai iya aika abin da yake karantawa zuwa wannan sabis. Ƙara sabis ɗin da ka amince da su kawai.',
  'connectors.trustProgram':
    'Manhajar za ta iya yin duk abin da kake iya yi a wannan kwamfutar. Ƙara manhajojin da ka amince da su kawai.',
  'connectors.save': 'Ajiye',
  'connectors.error.name': 'Ba wa mahaɗin suna.',
  'connectors.error.address': 'Rubuta cikakken adireshin, wanda ya fara da https://',
  'connectors.error.program': 'Rubuta umarnin da ke buɗe manhajar.',
  'connectors.error.secret':
    'Ba za a iya amfani da “{name}” ba. Duba ko akwai sarari ko sabon layi a sunansa da ƙimarsa.',
  'connectors.error.timeout': 'Bai amsa a kan lokaci ba.',
}
