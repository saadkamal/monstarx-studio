import type { Messages } from '..'

/** Swahili. */
export const sw: Messages = {
  'router.review': 'Kagua kwa modeli nyingine',
  'router.reviewPrompt': 'Kagua jibu hili. Tambua makosa yoyote na upendekeze maboresho.',
  'router.needKey': 'Unganisha ufunguo wako wa API wa OpenRouter',
  'router.getKey': 'Pata ufunguo wa API',
  'router.notice':
    'Ujumbe na viambatisho vyako hutumwa kwa OpenRouter na mtoa huduma wa modeli. Viwango vyako vya OpenRouter vinatumika.',
  'router.search': 'Tafuta kwa modeli au mtoa huduma',
  'router.free': 'Bila malipo',
  'router.noMatches': 'Hakuna modeli inayolingana na vichujio hivi.',
  'router.compare': 'Linganisha na modeli ya kwenye kompyuta',
  'router.chooseLocal': 'Pakia modeli ya kwenye kompyuta ili ulinganishe.',
  'router.loadLocal': 'Pakia {model} ili uendelee kulinganisha.',
  'router.pairedHint':
    'Modeli zote mbili hujibu kila ujumbe. Kwa maswali ya kufuatilia kila modeli huona majibu yake ya awali pekee.',
  'router.follow': 'Endelea na modeli hii',
  'router.context': 'Tokeni {count} za muktadha',
  'router.rates': 'Ingizo {input} · towe {output} kwa tokeni milioni moja',
  'router.catalogError': 'OpenRouter imeshindwa kuorodhesha modeli zako.',
  'router.keyStorage': 'Hifadhi salama ya funguo haipatikani kwenye kompyuta hii.',
  'router.unavailable': 'Ufunguo huu hauwezi tena kufikia modeli hii.',
  'router.interrupted': 'Mtoa huduma alikatiza jibu.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Kabla ya kuanza',
  'welcome.intro':
    'MonstarX Studio huendesha modeli za AI kwenye kompyuta yako mwenyewe. Tafadhali soma haya kwanza.',
  'welcome.pointResearch': 'Imetengenezwa kwa ajili ya majaribio na utafiti pekee.',
  'welcome.pointResponsibility':
    'Haina modeli yoyote. Wewe ndiwe unayechagua cha kupakia, na unawajibika kwa modeli unazoendesha na kwa unachofanya na matokeo yake.',
  'welcome.pointAbliterated':
    'Baadhi ya modeli, ambazo mara nyingi huitwa abliterated au uncensored (zisizodhibitiwa), zimeondolewa tabia zake za usalama. Ukiendesha modeli kama hiyo, unafanya hivyo kwa hatari yako mwenyewe kabisa.',
  'welcome.pointLiability':
    'Programu hii inatolewa kama ilivyo, bila dhamana yoyote. Hatukubali dhima yoyote kuhusu jinsi inavyotumiwa.',
  'welcome.acceptance': 'Kwa kuendelea, unakubali kanusho kamili.',
  'welcome.readDisclaimer': 'Soma kanusho kamili',
  'welcome.backToSummary': 'Rudi kwenye muhtasari',
  'welcome.englishOnly': 'Kanusho kamili limeandikwa kwa Kiingereza.',
  'welcome.accept': 'Nimeelewa',
  'welcome.quit': 'Ondoka',
  'welcomeStore.title': 'Karibu kwenye MonstarX Studio',
  'welcomeStore.intro':
    'Modeli za AI zenye nguvu, zinazoendeshwa moja kwa moja kwenye kompyuta yako.',
  'welcomeStore.pointOffline':
    'Hufanya kazi bila intaneti. Kwenye ndege, kwenye treni, popote pale: modeli ikishakuwa kwenye kompyuta yako, huhitaji muunganisho wa intaneti.',
  'welcomeStore.pointFree':
    'Gumzo la kwenye kompyuta ni bure, bila akaunti wala malipo kwa kila tokeni.',
  'welcomeStore.pointPrivate':
    'Katika gumzo la kwenye kompyuta, ujumbe na faili zako hubaki kwenye kompyuta hii.',
  'welcomeStore.pointCareful':
    'Kama ilivyo kwa AI yoyote, modeli zinaweza kufanya makosa, kwa hiyo kagua kila jambo muhimu. Unaweza kuripoti jibu kutoka ndani ya programu.',
  'welcomeStore.start': 'Anza',

  // The language list.
  'language.label': 'Lugha',
  'language.choose': 'Chagua lugha',
  'language.search': 'Tafuta lugha',
  'language.system': 'Sawa na kifaa hiki',
  'language.systemDetail': 'Kwa sasa ni {language}',
  'language.noMatch': 'Hakuna lugha inayolingana na “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Funga',
  'common.cancel': 'Ghairi',
  'common.copy': 'Nakili',
  'common.copied': 'Imenakiliwa',
  'common.copyDetails': 'Nakili maelezo',
  'common.memoryInUse': 'Inatumia kumbukumbu ya {size}',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Bado haipatikani kwenye kompyuta hii',
  'unsupported.body':
    'MonstarX Studio huendesha modeli kwa kutumia MLX kwenye Mac yenye Apple silicon, na kwa kutumia llama.cpp kwenye Windows. Haiwezi kuziendesha kwenye kompyuta hii.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Magumzo',
  'sidebar.show': 'Onyesha upau wa kando',
  'sidebar.hide': 'Ficha upau wa kando',
  'sidebar.newChat': 'Gumzo jipya',
  'sidebar.empty': 'Magumzo yako yataonekana hapa.',
  'sidebar.groupToday': 'Leo',
  'sidebar.groupYesterday': 'Jana',
  'sidebar.groupPrevious7Days': 'Siku 7 zilizopita',
  'sidebar.groupPrevious30Days': 'Siku 30 zilizopita',
  'sidebar.groupOlder': 'Ya zamani',
  'sidebar.untitledChat': 'Gumzo jipya',
  'sidebar.deleteChat': 'Futa gumzo',
  'sidebar.confirmDelete': 'Futa',
  'sidebar.models': 'Modeli',
  'sidebar.settings': 'Mipangilio',
  'sidebar.updateAvailable': 'Sasisho linapatikana',
  'sidebar.updateReady': 'Sasisho liko tayari',
  'sidebar.updateVersion': 'Toleo la {version}',
  'sidebar.updateDownload': 'Pakua',
  'sidebar.updateRestart': 'Anzisha upya',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Onyesha mipangilio ya modeli',
  'topBar.hideModelSettings': 'Ficha mipangilio ya modeli',
  'topBar.modelReady': '{model} · Tayari · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Tayari · kwenye {host}',
  'topBar.modelLoading': 'Inapakia {model}',
  'topBar.modelFailed': '{model} haikupakiwa',
  'topBar.noModel': 'Hakuna modeli iliyopakiwa',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Tayari ukiwa tayari',
  'conversation.emptyBody': '{model} imepakiwa na inaendeshwa kwenye kompyuta hii pekee.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} inaendeshwa kwenye {host}. Jumbe zako hutumwa huko kupitia mtandao.',
  'conversation.emptyBodyWithAdapter':
    '{model} pamoja na {adapter} imepakiwa na inaendeshwa kwenye kompyuta hii pekee.',
  'conversation.scrollToLatest': 'Nenda kwenye ujumbe wa hivi punde',
  'conversation.loadingModel': 'Inapakia {model}…',
  'conversation.showLoading': 'Onyesha',
  'conversation.noModel': 'Pakia modeli ili uendelee na gumzo hili.',
  'conversation.chooseModel': 'Chagua modeli',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Hariri na utume tena',
  'message.editField': 'Hariri ujumbe',
  'message.sendEdit': 'Tuma',
  'message.retry': 'Jaribu tena',
  'report.open': 'Ripoti jibu hili',
  'report.title': 'Ripoti jibu hili',
  'report.intro':
    'Ikiwa jibu lina madhara au linaudhi, tafadhali tujulishe. Programu yako ya barua pepe itafunguka ikiwa na ripoti kwa {email}, na hakuna kitakachotumwa hadi uitume mwenyewe.',
  'report.contents':
    'Ripoti ina jibu, jina la modeli na toleo la programu. Ujumbe wako haujajumuishwa; uongeze ikiwa itasaidia.',
  'report.prompt': 'Jibu hili lilikuwa na tatizo gani?',
  'report.send': 'Fungua barua pepe',
  'report.copy': 'Nakili ripoti',
  'message.waiting': 'Inasubiri modeli',
  'message.reading': 'Inasoma mazungumzo, tokeni {processed} kati ya {total}',
  'message.thinking': 'Inafikiri',
  'message.thinkingFor': 'Inafikiri kwa {duration}',
  'message.thoughts': 'Mawazo',
  'message.thoughtFor': 'Ilifikiri kwa {duration}',
  'message.stopped': 'Imesimamishwa',
  'message.lengthLimit': 'Imefikia kikomo cha urefu wa jibu',
  'message.continue': 'Endelea',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Ongeza “{setting}” kwenye paneli ya modeli ili upate majibu marefu zaidi.',
  'message.speed': '{rate} tokeni/s',
  'message.timeToFirstToken': '{duration} hadi tokeni ya kwanza',
  'message.replyTokens': 'tokeni {count}',
  'message.promptTokens':
    'Kidokezo: tokeni {prompt}, {cached} zimetumika tena kutoka zamu iliyotangulia',

  // The composer: where messages are written.
  'composer.label': 'Ujumbe',
  'composer.placeholder': 'Uliza chochote',
  'composer.send': 'Tuma',
  'composer.stop': 'Simamisha (Esc)',
  'composer.busyElsewhere': 'Gumzo lingine bado linapokea jibu lake',
  'composer.modelHint': '{model}. Bofya ili kufungua mipangilio ya modeli.',
  'composer.modelHintWithAdapter':
    '{model} pamoja na adapta ya {adapter}. Bofya ili kufungua mipangilio ya modeli.',
  'composer.thinking': 'Kufikiri',
  'composer.thinkingOff': 'Kufikiri kumezimwa',
  'composer.thinkingEffort': 'Kufikiri · {effort}',
  'composer.thinkingHint': 'Ruhusu modeli ifikiri kabla ya kujibu',
  'composer.thinkingChoiceOff': 'Zima',
  'composer.contextHint':
    'Tokeni {used} kati ya {limit} zinatumika. Gumzo likizidi muktadha, jumbe zake za zamani zaidi huachwa.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Faili zilizoambatishwa zinatumia takriban tokeni {count}.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Ambatisha faili',
  'composer.dropFiles': 'Dondosha faili hapa ili uziambatishe',
  'composer.removeFile': 'Ondoa {name}',
  'composer.readingFile': 'Inasoma…',
  'composer.dismissProblems': 'Ondoa',
  'composer.imagesNotRead': 'Modeli hii haiwezi kusoma picha. Ziondoe ili utume ujumbe.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Takriban tokeni {count}',
  'attachment.viewImage': 'Tazama {name}',
  'attachment.viewText': 'Onyesha maandishi yaliyosomwa kutoka {name}',
  'attachment.textNote': 'Haya ndiyo maandishi ambayo modeli husoma kutoka kwenye faili.',
  'attachment.problem.unsupported':
    '{name} haiwezi kuambatishwa. Unaweza kuambatisha faili za maandishi na msimbo, PDF, faili za Word, Excel, PowerPoint na OpenDocument, pamoja na picha.',
  'attachment.problem.convertFirst':
    '{name} iko katika muundo wa zamani au wa Apple. Ihifadhi kama PDF, au kama faili ya Word, Excel au PowerPoint ya muundo mpya zaidi, ili uiambatishe.',
  'attachment.problem.imageFormat':
    '{name} iko katika muundo wa picha usioweza kusomwa hapa. Badala yake, ambatisha PNG, JPEG, WebP au GIF.',
  'attachment.problem.imagesUnsupported': '{name} ni picha, na modeli hii haiwezi kusoma picha.',
  'attachment.problem.tooLarge': '{name} ni kubwa mno kuweza kuambatishwa.',
  'attachment.problem.tooLong':
    '{name} ina maandishi mengi zaidi ya yale ambayo modeli inaweza kusoma kwa wakati mmoja.',
  'attachment.problem.noText':
    '{name} haina maandishi ya kusoma. Hati iliyochanganuliwa huwa na picha za kurasa zake pekee.',
  'attachment.problem.locked':
    '{name} imelindwa kwa nenosiri. Hifadhi nakala isiyo na nenosiri ili uiambatishe.',
  'attachment.problem.unreadable': '{name} haikuweza kusomwa. Huenda imeharibika.',
  'attachment.problem.tooMany': 'Ujumbe mmoja unaweza kubeba hadi faili {count}.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Toa salamu na ujitambulishe kwa sentensi moja fupi.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Chagua modeli',
  'chooser.intro':
    'Pakua mojawapo ya modeli zilizo hapa chini, au fungua folda ya modeli ya MLX kwenye kompyuta hii. Unaweza kuongeza adapta kabla haijapakiwa.',
  'chooser.chooseFolder': 'Chagua folda ya modeli',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Pakua mojawapo ya modeli zilizo hapa chini, au fungua faili ya modeli ya GGUF kwenye kompyuta hii. Unaweza kuongeza adapta kabla haijapakiwa.',
  'chooser.chooseFile': 'Chagua faili ya GGUF',
  'chooser.loadedNow': 'Imepakiwa sasa',
  'chooser.inMemory': '{size} kwenye kumbukumbu',
  'chooser.unload': 'Ondoa',
  'chooser.connect': 'Unganisha kwenye seva',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Kwenye {host}',
  'chooser.disconnect': 'Tenganisha',

  // Connecting to a model on another computer.
  'connect.title': 'Unganisha kwenye seva',
  'connect.intro':
    'Piga gumzo na modeli inayoendeshwa kwenye kompyuta nyingine: MonstarX Studio nyingine inayoshiriki modeli yake, LM Studio, Ollama au seva yoyote yenye API inayooana na OpenAI.',
  'connect.found': 'Kwenye mtandao huu',
  'connect.search': 'Tafuta kwenye mtandao',
  'connect.searching': 'Inatafuta…',
  'connect.looking': 'Inaangalia…',
  'connect.nothingFound':
    'Bado hakuna kilichopatikana. MonstarX Studio nyingine zinazoshiriki modeli huonekana hapa zenyewe. Tafuta kwenye mtandao ili kupata LM Studio na Ollama kwenye kompyuta nyingine.',
  'connect.thisComputer': 'Kompyuta hii',
  'connect.address': 'Anwani',
  'connect.addressPlaceholder': '192.168.1.20 au studio.local:8090',
  'connect.key': 'Ufunguo wa ufikiaji',
  'connect.keyPlaceholder': 'Ikiwa seva ina ufunguo',
  'connect.connect': 'Unganisha',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Seva',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} kwenye {host}',
  'connect.use': 'Tumia',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Seva inayooana na OpenAI',

  'connections.title': 'Inashirikiwa kwenye mtandao huu',
  'connections.none': 'Hakuna kompyuta iliyounganishwa',
  'connections.one': 'Kompyuta 1 imeunganishwa',
  'connections.many': 'Kompyuta {count} zimeunganishwa',
  'connections.replying': 'Jibu linaandikwa',
  'connections.present': 'Imeunganishwa',
  'connections.activeNow': 'Amilifu sasa',
  'connections.lastSeen': 'Ombi la mwisho: {time}',
  'connections.computerReplying': '{computer} (jibu linaandikwa)',
  'connections.hint':
    'Kompyuta nyingine huunganishwa kwa kutumia anwani hii na ufunguo wa ufikiaji ulio kwenye Mipangilio.',
  'connections.settings': 'Mipangilio ya kushiriki',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Modeli zako',
  'chooser.deleteModel': 'Futa modeli',
  'chooser.confirmDelete': 'Futa',
  'chooser.removeFromList': 'Ondoa kwenye orodha',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Pakua modeli',
  'download.button': 'Pakua',
  'download.open': 'Fungua',
  'download.resume': 'Endelea',
  'download.retry': 'Jaribu tena',
  'download.cancel': 'Ghairi upakuaji',
  // Shown while another download runs first.
  'download.waiting': 'Inasubiri',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'zimesalia {time}',
  'download.paused': 'Imesitishwa kwenye {percent}',
  'download.showMore':
    'Onyesha modeli nyingine {count} zinazohitaji kumbukumbu kubwa kuliko iliyo kwenye kompyuta hii',
  'download.showLess': 'Ficha modeli zinazohitaji kumbukumbu kubwa zaidi',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Vipakuliwa huhifadhiwa kwenye {folder}.',
  'download.changeFolder': 'Badilisha',
  'download.changeFolderBusy': 'Folda inaweza kubadilishwa upakuaji ukishakamilika.',
  'download.sourceLink': 'Fungua modeli asili kwenye Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Onyesha maelezo',
  'download.hideDetails': 'Ficha maelezo',
  'download.madeBy': 'Imetengenezwa na',
  'download.released': 'Ilitolewa',
  'download.parameters': 'Vigezo',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} amilifu',
  'download.license': 'Leseni',
  'download.original': 'Modeli asili',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Hupakuliwa kutoka',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Matumizi ya kila siku',
  'download.strength.reasoning': 'Mantiki',
  'download.strength.coding': 'Kuandika msimbo',
  'download.strength.lightweight': 'Ndogo na ya haraka',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Modeli zote',
  'modelReview.showInFolder': 'Onyesha kwenye folda',
  'modelReview.format': 'Muundo',
  'modelReview.architecture': 'Usanifu',
  'modelReview.size': 'Ukubwa',
  'modelReview.fits': 'Kumbukumbu inatosha',
  'modelReview.tightFit': 'Kumbukumbu inabana',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Sehemu iko kwenye prosesa',
  'modelReview.tooLarge': 'Inazidi kumbukumbu',
  'modelReview.context': 'Muktadha',
  'modelReview.contextValue': 'Hadi tokeni {count}',
  'modelReview.supports': 'Uwezo',
  'modelReview.supportsThinking': 'Kufikiri',
  'modelReview.supportsImages': 'Picha',
  'modelReview.supportsTools': 'Zana',
  'modelReview.adapter': 'Adapta',
  'modelReview.noAdapter': 'Hakuna',
  'modelReview.addAdapter': 'Ongeza adapta',
  'modelReview.removeAdapter': 'Ondoa',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rank {rank}',
  'modelReview.adapterRank': 'Adapta ya rank {rank}',
  'modelReview.adapterLayers': 'matabaka {count}',
  'modelReview.load': 'Pakia modeli',
  'modelReview.tryAgain': 'Jaribu tena',
  'modelReview.engineSetup':
    'Modeli hii huendeshwa na toleo jipya zaidi la injini. Toleo hilo husakinishwa mara ya kwanza modeli inapopakiwa. Hii huchukua dakika chache na hufanyika mara moja tu.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Inapakia {size} kwenye kumbukumbu',
  'modelLoading.engineSetup': 'Inasakinisha toleo la injini ambalo modeli hii inahitaji',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Haijulikani',
  'modelFormat.fullPrecision': 'usahihi kamili',
  'modelFormat.bits': 'biti {bits}',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': 'biti {bits}, baadhi ya matabaka {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Mipangilio ya modeli',
  'modelPanel.empty': 'Mipangilio huonekana hapa modeli ikishapakiwa.',
  'modelPanel.chooseModel': 'Chagua modeli',
  'modelPanel.adapterOn': 'Adapta imewashwa',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'imepakiwa kwa {time}',
  'modelPanel.changeModel': 'Badilisha modeli',
  'modelPanel.unload': 'Ondoa',
  'modelPanel.disconnect': 'Tenganisha',
  'modelPanel.thinking': 'Kufikiri',
  'modelPanel.thinkingHint':
    'Huruhusu modeli itafakari kabla ya kujibu. Ni polepole zaidi, lakini mara nyingi ni bora.',
  'modelPanel.thinkingOn': 'Washa',
  'memorySaver.label': 'Kuokoa kumbukumbu',
  'memorySaver.compact': 'Makundi madogo',
  'memorySaver.compactHint':
    'Makundi madogo hutumia kumbukumbu ndogo ya muda. Modeli nzima hubaki kwenye kumbukumbu na majibu yanaweza kuchukua muda zaidi.',
  'memorySaver.hint':
    'Hutumia SSD ili modeli ichukue kumbukumbu hii tu. Ni modeli ileile yenye majibu ya polepole. Kumbukumbu zaidi hufanya majibu yawe ya haraka zaidi.',
  'memorySaver.imagesHint': 'Picha zinahitaji GB 10.',
  'memorySaver.draftHint': 'Matumizi ya kwanza hupakua {size}.',
  'memorySaver.dense':
    'Chaguo za GB 5, GB 10 na GB 15 zinahitaji modeli ya mixture-of-experts, ambayo hutumia sehemu tu ya uzito wake kwa kila neno.',
  'memorySaver.incompatible':
    'Chaguo za GB 5, GB 10 na GB 15 zinahitaji modeli ya MLX inayooana bila adapta.',
  'memorySaver.draft': 'Inatayarisha modeli ya rasimu…',
  'modelPanel.thinkingOff': 'Zima',
  'modelPanel.context': 'Muktadha',
  'modelPanel.contextHint':
    'Kiasi cha gumzo ambacho modeli huona kwa wakati mmoja. Kikubwa hutumia kumbukumbu zaidi.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Modeli ilipakiwa na tokeni {loaded}. Ipakie upya ili utumie muktadha mrefu zaidi.',
  'modelPanel.reload': 'Pakia upya',
  'modelPanel.contextHintMemory':
    'Kiasi cha gumzo ambacho modeli huona kwa wakati mmoja. Kila ukubwa unaonyesha kumbukumbu inayotumiwa na gumzo la urefu huo.',
  'modelPanel.contextHintOver':
    'Gumzo la urefu huu linahitaji takriban {needed}, na kompyuta hii imebakiwa na takriban {spare} modeli ikiwa imepakiwa. Magumzo marefu yatapungua kasi au kusimama.',
  'modelPanel.tokens': 'Tokeni {count}',
  'modelPanel.overMemory': '{size} (inazidi kumbukumbu)',
  'modelPanel.replyLength': 'Urefu wa jibu',
  'modelPanel.replyLengthHint': 'Urefu wa juu zaidi wa jibu moja, pamoja na kufikiri.',
  'modelPanel.thinkingLimit': 'Kikomo cha kufikiri',
  'modelPanel.thinkingLimitNone': 'Hakuna kikomo',
  'modelPanel.thinkingLimitHint':
    'Kufikiri husimama baada ya tokeni {limit}, hivyo angalau tokeni {answer} hubaki kwa ajili ya jibu lenyewe.',
  'modelPanel.thinkingLimitHintNone':
    'Kufikiri kunaweza kutumia urefu wote wa jibu. Weka kikomo ili nafasi ibaki kwa ajili ya jibu lenyewe.',
  'modelPanel.systemPrompt': 'Kidokezo cha mfumo',
  'modelPanel.systemPromptHint': 'Maagizo ambayo modeli hufuata katika kila gumzo.',
  'modelPanel.systemPromptPlaceholder': 'Hakuna',
  'modelPanel.more': 'Zaidi',
  'modelPanel.temperature': 'Halijoto',
  'modelPanel.temperatureHint': 'Ya juu huleta utofauti zaidi. Ya chini hutabirika zaidi.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Hubana chaguo za maneno kwenye yale yanayowezekana zaidi. 1 huizima.',
  'modelPanel.reset': 'Rejesha chaguomsingi za modeli',
  'modelPanel.localApi': 'API ya ndani',
  'modelPanel.localApiIntro':
    'Programu zinazotumia API ya OpenAI zinaweza kutumia modeli hii wakati imepakiwa.',
  'modelPanel.server': 'Seva',
  'modelPanel.serverIntro':
    'Modeli hii inaendeshwa kwenye kompyuta nyingine. Jumbe na faili zako hutumwa huko kupitia mtandao.',
  'modelPanel.apiAddress': 'Anwani',
  'modelPanel.copyApiAddress': 'Nakili anwani',
  'modelPanel.apiModel': 'Modeli',
  'modelPanel.copyApiModel': 'Nakili modeli',
  'modelPanel.fallbackPort':
    'Poti {preferred} ilikuwa inatumika, kwa hivyo mara hii modeli iko kwenye poti {port}.',
  'modelPanel.engineLog': 'Rekodi ya injini',
  'modelPanel.engineLogLoading': 'Inapakia…',
  'modelPanel.engineLogEmpty': 'Bado hakuna kitu.',
  'modelPanel.engineLogRefresh': 'Onyesha upya',
  'modelPanel.engineLogCopy': 'Nakili rekodi',

  // Installing the engine that runs models.
  'engineSetup.title': 'Andaa injini',
  'engineSetup.intro':
    'MonstarX Studio huendesha modeli kwa kutumia MLX. Maandalizi hupakua Python na injini kwenye folda ya programu yenyewe. Hakuna kitu kingine kinachobadilika kwenye kompyuta hii.',
  'engineSetup.start': 'Andaa injini',
  'engineSetup.tryAgain': 'Jaribu tena',
  'engineSetup.useOwnPython': 'Tumia mazingira yangu ya Python',
  'engineSetup.installingTitle': 'Inaandaa injini',
  'engineSetup.installingIntro': 'Hii huchukua dakika chache na hufanyika mara moja tu.',
  'engineSetup.installingIntroShipped': 'Hii huchukua muda mfupi, na hufanyika mara ya kwanza tu.',
  'engineSetup.stepTools': 'Pakua kisakinishi',
  'engineSetup.stepPython': 'Sakinisha Python',
  'engineSetup.stepEngine': 'Sakinisha injini ya MLX',
  'engineSetup.stepVerify': 'Hakikisha inafanya kazi',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio huendesha modeli kwa kutumia llama.cpp. Maandalizi hupakua toleo linalofaa kadi ya michoro ya kompyuta hii kwenye folda ya programu yenyewe. Hakuna kitu kingine kinachobadilika kwenye kompyuta hii.',
  'engineSetup.installingIntroLlama':
    'Hii huchukua dakika moja au mbili na hufanyika mara moja tu.',
  'engineSetup.stepDownload': 'Pakua llama.cpp',
  'engineSetup.stepGraphics': 'Kagua kadi ya michoro',

  // Settings.
  'settings.title': 'Mipangilio',
  'settings.appearance': 'Mwonekano',
  'settings.themeSystem': 'Mfumo',
  'settings.themeLight': 'Mwanga',
  'settings.themeDark': 'Giza',
  'settings.apiPort': 'Poti ya API ya ndani',
  'settings.apiPortHint':
    'Programu nyingine hufikia modeli iliyopakiwa kupitia {url}. Mabadiliko huanza kutumika modeli itakapopakiwa tena.',
  'settings.share': 'Shiriki kwenye mtandao huu',
  'settings.shareHint':
    'Huruhusu kompyuta nyingine kwenye mtandao huu zipige gumzo na modeli iliyopakiwa hapa, kwa kutumia ufunguo wa ufikiaji. macOS huenda ikauliza mara moja kama MonstarX Studio inaweza kukubali miunganisho inayoingia.',
  'settings.shareAddress': 'Anwani',
  'settings.shareKey': 'Ufunguo wa ufikiaji',
  'settings.shareNewKey': 'Ufunguo mpya',
  'settings.shareKeyHint':
    'Weka anwani na ufunguo katika MonstarX Studio kwenye kompyuta nyingine, au katika programu yoyote inayotumia API ya OpenAI. Ufunguo mpya huzuia kila kompyuta iliyokuwa na ule wa zamani.',
  'settings.shareConnected': 'Zilizounganishwa',
  'settings.engine': 'Injini',
  'settings.engineManaged': 'Imesakinishwa na inasimamiwa na programu.',
  'settings.engineShipped': 'Imejumuishwa kwenye programu.',
  'settings.engineCustom': 'Mazingira yako: {path}',
  'settings.engineInstalling': 'Inasakinisha…',
  'settings.engineMissing': 'Bado haijasakinishwa.',
  'settings.engineSetUp': 'Andaa injini',
  'settings.engineReinstall': 'Sakinisha upya',
  'settings.engineUseBuiltIn': 'Tumia injini iliyojengewa ndani',
  'settings.engineUseOwnPython': 'Tumia Python yangu',
  'settings.engineChooseAnotherPython': 'Chagua Python nyingine',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'Hakuna kadi ya michoro iliyopatikana: modeli huendeshwa kwenye prosesa.',
  'settings.engineProcessorChosen':
    'Modeli huendeshwa kwenye prosesa, kama ilivyowekwa kwenye Kadi ya michoro hapa chini.',
  'settings.engineCheckAgain': 'Angalia tena',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Kadi ya michoro',
  'settings.graphicsHint':
    'llama.cpp ina toleo kwa kila aina ya kadi ya michoro. “Kiotomatiki” huchagua toleo lenye kasi zaidi ambalo kompyuta hii inaweza kutumia. Ukibadilisha, toleo hilo hupakuliwa.',
  'settings.graphicsHintShipped':
    '“Kiotomatiki” huendesha modeli kwenye kadi ya michoro ikiwa ipo. “Prosesa pekee” huziweka mbali nayo.',
  'settings.graphicsAuto': 'Kiotomatiki',
  'settings.graphicsCpu': 'Prosesa pekee',
  'settings.modelsFolder': 'Folda ya kuhifadhi modeli',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Modeli zilizopakuliwa huhifadhiwa kwenye {folder}.',
  'settings.greeting': 'Modeli ikusalimie ikishapakiwa',
  'settings.greetingHint':
    'Modeli hukusalimia inapomaliza kupakiwa. Hii pia huiandaa mapema, hivyo ujumbe wako wa kwanza hupata jibu haraka.',
  'settings.updates': 'Masasisho',
  'settings.updatesDisabled':
    'Yamezimwa wakati programu inaendeshwa kutoka kwenye msimbo wa chanzo.',
  'settings.updatesAppStore': 'App Store huisasisha MonstarX Studio.',
  'settings.updatesMicrosoftStore': 'Microsoft Store huisasisha MonstarX Studio.',
  'settings.updatesLatest': 'Una toleo jipya zaidi.',
  'settings.updatesNotChecked': 'Bado hayajakaguliwa.',
  'settings.updatesChecking': 'Inakagua…',
  'settings.updatesAvailable': 'Toleo la {version} linapatikana kwa kupakuliwa.',
  'settings.updatesDownloading': 'Inapakua toleo la {version}, {percent}%',
  'settings.updatesReady':
    'Toleo la {version} liko tayari. Litasakinishwa programu itakapoanzishwa upya.',
  'settings.updatesCheckNow': 'Kagua sasa',
  'settings.updatesDownload': 'Pakua',
  'settings.updatesRestart': 'Anzisha upya ili kusasisha',
  'settings.updatesTryAgain': 'Jaribu tena',
  'settings.updatesDownloadFromGitHub': 'Pakua kutoka GitHub',
  'settings.autoUpdate': 'Kagua masasisho kiotomatiki',
  'settings.autoUpdateHint':
    'Hutafuta toleo jipya kwenye GitHub programu inapoanza na kila baada ya saa chache.',
  'settings.advanced': 'Mipangilio ya kina',
  'settings.menuBar': 'Onyesha kwenye upau wa menyu',
  'settings.menuBarHint':
    'Kwenye upau wa menyu unaweza kuona modeli iliyopakiwa, kiasi cha kumbukumbu inachotumia na kompyuta zilizounganishwa, na pia kuiondoa. Ukifunga dirisha, MonstarX Studio itaendelea kufanya kazi hapo.',
  'settings.tray': 'Onyesha kwenye trei ya mfumo',
  'settings.trayHint':
    'Kwenye trei ya mfumo unaweza kuona modeli iliyopakiwa, kiasi cha kumbukumbu inachotumia na kompyuta zilizounganishwa, na pia kuiondoa. Ukifunga dirisha, MonstarX Studio itaendelea kufanya kazi hapo.',
  'settings.openAtLogin': 'Fungua unapoingia',
  'settings.openAtLoginHint': 'Huanzisha MonstarX Studio unapoingia kwenye kompyuta hii.',
  'settings.openAtLoginFromSource': 'Inapatikana kwenye programu iliyosakinishwa.',
  'settings.openAtLoginApproval':
    'Inasubiri ruhusa yako. Washa MonstarX Studio katika System Settings, chini ya General › Login Items.',
  'settings.openLoginItems': 'Fungua Login Items',
  'settings.openAtLoginInSystem':
    'Windows hufungua MonstarX Studio unapoingia, mara tu unapoiwasha katika Settings, chini ya Apps › Startup.',
  'settings.openStartupApps': 'Fungua Startup Settings',
  'settings.startInMenuBar': 'Anza kwenye upau wa menyu',
  'settings.startInMenuBarHint':
    'Unapoingia, MonstarX Studio hufunguka bila dirisha. Fungua dirisha kutoka kwenye upau wa menyu unapolihitaji.',
  'settings.startInTray': 'Anza kwenye trei ya mfumo',
  'settings.startInTrayHint':
    'Unapoingia, MonstarX Studio hufunguka bila dirisha. Fungua dirisha kutoka kwenye trei ya mfumo unapolihitaji.',
  'settings.startupModel': 'Pakia modeli programu inapoanza',
  'settings.startupModelHint':
    'Kila mara MonstarX Studio inapoanza, hupakia modeli hii pamoja na mipangilio yake iliyohifadhiwa, ili iwe tayari kwa ajili yako, kwa programu nyingine na kwa kompyuta nyingine.',
  'settings.startupModelNone': 'Hakuna',
  'settings.about': 'Kuhusu',
  'settings.aboutHint': 'Toleo la {version}. Ni ya bure na ya chanzo huria.',
  'settings.aboutOpen': 'Kuhusu na kanusho',

  // About the app and its makers.
  'about.title': 'Kuhusu MonstarX Studio',
  'about.pages': 'Ukurasa',
  'about.pageAbout': 'Kuhusu',
  'about.pageDisclaimer': 'Kanusho',
  'about.version': 'Toleo la {version}',
  'about.summary':
    'Endesha modeli iliyo kwenye folda ya kompyuta yako, pamoja na adapta ukipenda, kupitia dirisha safi la gumzo na API ya ndani.',
  'about.openSource':
    'MonstarX Studio ni mradi wa chanzo huria. Mtu yeyote anaweza kuutumia, kusoma msimbo wake, kuubadilisha na kuushiriki chini ya leseni ya {license}.',
  'about.author': 'Mwandishi',
  'about.company': 'Kampuni',
  'about.source': 'Chanzo',
  'about.sourceValue': 'Chanzo huria',
  'about.viewOnGitHub': 'Tazama kwenye GitHub',
  'about.privacy': 'Faragha',
  'about.privacyValue': 'Haikusanyi data',
  'about.privacyPolicy': 'Sera ya faragha',
  'about.responsibility':
    'Imetengenezwa kwa ajili ya majaribio na utafiti pekee. Unawajibika kwa modeli unazoendesha na kwa unachofanya nazo.',
  'about.readDisclaimer': 'Soma kanusho',
  'about.responsibilityStore':
    'Modeli huendeshwa kwenye kompyuta yako na zinaweza kufanya makosa. Wewe ndiwe unayechagua modeli unazoendesha, na unawajibika kwa jinsi unavyotumia majibu yake.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'Kwa majaribio na utafiti pekee. Unawajibika kwa modeli unazoendesha.',
  'disclaimerNote.link': 'Kanusho',
  'disclaimerNote.textStore': 'Modeli zinaweza kufanya makosa. Kagua kila jambo muhimu.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Nakili msimbo',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Modeli hii haipo tena hapo.',
  'model.issue.missing.hint': 'Imehamishwa au kufutwa, au iko kwenye diski ambayo haijaunganishwa.',
  'model.issue.notAFolder.message': 'Hii si folda.',
  'model.issue.notAFolder.hint': 'Chagua folda yenye faili za modeli.',
  'model.issue.isAdapter.message': 'Folda hii ni adapta, si modeli.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Chagua modeli ambayo adapta hii ilitengenezewa, kisha uongeze folda hii kwa “{button}”.',
  'model.issue.noConfig.message': 'Folda hii haina config.json inayosomeka.',
  'model.issue.noConfig.hint':
    'Folda ya modeli inahitaji config.json pamoja na faili zake za uzani.',
  'model.issue.unsupportedArchitecture.message':
    'Injini iliyosakinishwa bado haiwezi kuendesha usanifu wa "{architecture}".',
  'model.issue.unsupportedArchitecture.hint':
    'Injini mpya zaidi huenda ikaweza kuuendesha. Kagua masasisho kwenye Mipangilio.',
  'model.issue.gguf.message': 'Modeli za GGUF bado haziwezi kuendeshwa kwenye Mac.',
  'model.issue.gguf.hint':
    'Zinafanya kazi kwenye MonstarX Studio ya Windows. Kwenye Mac, chagua modeli ya MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Hii si modeli ya GGUF.',
  'model.issue.notGguf.hint': '{reason} Chagua faili ya .gguf.',
  'model.issue.chooseGguf.hint': 'Chagua faili ya .gguf ya modeli.',
  'model.issue.ggufFolder.message':
    'Folda hii ina faili za GGUF. Badala yake, fungua mojawapo ya faili hizo.',
  'model.issue.ggufIsAdapter.message': 'Faili hii ni adapta, si modeli.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Chagua modeli ambayo adapta hii ilitengenezewa, kisha uongeze faili hii kwa “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Faili hii ni sehemu ya modeli inayoshughulikia picha, si modeli yenyewe.',
  'model.issue.ggufIsProjector.hint':
    'Chagua faili kuu ya .gguf ya modeli. Programu hupata faili hii iliyo kando yake na kuitumia kwa picha.',
  'model.issue.ggufNotFirstPart.message':
    'Hii ni sehemu moja ya modeli iliyogawanywa katika faili kadhaa.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Chagua sehemu ya kwanza, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Sehemu moja ya modeli hii haipo: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Modeli hii imegawanywa katika faili {parts}. Ziweke zote kwenye folda moja.',
  'model.issue.mlxNeedsMac.message': 'Hii ni modeli ya MLX, ambayo huendeshwa kwenye Mac pekee.',
  'model.issue.mlxNeedsMac.hint':
    'Pakua toleo la GGUF la modeli hii, kisha uchague faili yake ya .gguf.',
  'model.issue.noWeights.message': 'Folda hii haina uzani wa modeli.',
  'model.issue.noWeights.hint': 'Chagua folda yenye faili za .safetensors na config.json.',
  'model.issue.pytorch.message': 'Hii ni modeli ya PyTorch, si iliyobadilishwa kuwa MLX.',
  'model.issue.pytorch.hint': 'Ibadilishe kwa mlx_lm.convert, au pakua toleo la MLX la modeli hii.',
  'model.issue.unreadableWeights.message': '{file} haikuweza kusomwa.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Huenda upakuaji haujakamilika.',
  'model.issue.memoryTight.message':
    'Modeli hii inahitaji sehemu kubwa ya kumbukumbu ya GPU ya kompyuta hii ({size} kati ya {limit}).',
  'model.issue.memoryTight.hint':
    'Funga programu nyingine kabla ya kuipakia, na uweke muktadha mfupi.',
  'model.issue.memoryTooLarge.message':
    'Modeli hii ni kubwa kuliko kumbukumbu ya GPU ya kompyuta hii ({size} kati ya {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Itaendeshwa polepole sana au itashindwa kupakiwa. Toleo lenye quantization ndogo zaidi litafanya kazi vizuri zaidi.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Modeli hii inahitaji sehemu kubwa ya kumbukumbu ya kompyuta hii ({size} kati ya {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Modeli hii ni kubwa kuliko kumbukumbu ya kompyuta hii ({size} kati ya {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Modeli hii ni kubwa kuliko kumbukumbu ya kadi ya michoro ({size} kati ya {limit}).',
  'model.issue.memoryPartial.hint':
    'Sehemu yake itaendeshwa kwenye prosesa, ambayo ni ya polepole zaidi. Toleo lenye quantization ndogo zaidi huendeshwa kwa kasi zaidi.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Hii ni adapta ya PyTorch (PEFT), si adapta ya MLX.',
  'adapter.issue.pytorch.hint':
    'Modeli za MLX zinahitaji adapta iliyofunzwa au kubadilishwa kwa mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Folda hii si adapta ya MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Folda ya adapta huwa na {weights} na {config}.',
  'adapter.issue.unreadable': 'Adapta haikuweza kusomwa.',
  'adapter.issue.wrongModel.message':
    'Adapta hii ilitengenezwa kwa ajili ya modeli tofauti na {model}.',
  'adapter.issue.wrongModel.hint':
    'Matabaka {missing} kati ya {total} inayoyabadilisha hayapo kwenye modeli hii.',
  'adapter.issue.notGgufAdapter.message': 'Faili hii si adapta ya GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Modeli ya GGUF inahitaji adapta ya LoRA iliyobadilishwa kuwa GGUF, kwa mfano kwa convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Ilitengenezwa kwa ajili ya usanifu wa {adapter}, lakini modeli hii inatumia {model}.',
  'adapter.issue.wrongSize.message': 'Adapta hii haioani na {model}.',
  'adapter.issue.wrongSize.hint':
    'Matabaka {different} kati ya {total} inayoyabadilisha yana ukubwa tofauti kwenye modeli hii.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Injini haikuweza kusakinishwa.',
  'environment.error.installFailed.hint': 'Kagua muunganisho wako wa intaneti, kisha ujaribu tena.',
  'environment.error.customPython.message':
    'Mazingira ya Python uliyochagua hayawezi kuendesha modeli za MLX.',
  'environment.error.customPython.hint':
    'Sakinisha mlx-lm ndani yake, au rudi kwenye injini iliyojengewa ndani kwenye Mipangilio.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Injini bado haijaandaliwa.',
  'engine.error.notSetUp.hint': 'Maliza kuandaa injini, kisha upakie modeli tena.',
  'engine.error.noFreePort': 'Hakuna poti ya mtandao iliyo wazi iliyopatikana kwenye kompyuta hii.',
  'engine.error.portTaken.message':
    'Programu nyingine ilianza kutumia poti {port} modeli ilipokuwa ikipakiwa.',
  'engine.error.portTaken.hint': 'Pakia modeli tena, au chagua poti nyingine kwenye Mipangilio.',
  'engine.error.unsupportedArchitecture.message':
    'Injini haiwezi kuendesha usanifu wa "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'Injini mpya zaidi huenda ikaweza kuuendesha. Kagua masasisho kwenye Mipangilio.',
  'engine.error.outOfMemory.message':
    'Kompyuta hii iliishiwa na kumbukumbu ilipokuwa ikipakia modeli.',
  'engine.error.outOfMemory.hint':
    'Funga programu nyingine na ujaribu tena, au tumia modeli ndogo zaidi.',
  'engine.error.missingFiles.message': 'Folda ya modeli inakosa baadhi ya faili.',
  'engine.error.missingFiles.hint': 'Hakikisha upakuaji umekamilika, kisha uchague folda tena.',
  'engine.error.unreadableModel.message': 'Injini haikuweza kusoma modeli hii.',
  'engine.error.unreadableModel.hint':
    'Ilibadilishwa kwa mpangilio au kwa toleo la injini ambalo injini hii haielewi.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Faili ya picha iliyo kando ya modeli hii haioani nayo.',
  'engine.error.projector.hint':
    'Badilisha faili ya mmproj iliyo kwenye folda ya modeli kwa ile iliyotengenezwa kwa ajili ya modeli hii, au iondoe ili kupakia modeli bila picha.',
  'engine.error.adapter.message': 'Adapta haioani na modeli hii.',
  'engine.error.adapter.hint': 'Chagua adapta iliyotengenezwa kwa ajili ya modeli hii.',
  'engine.error.loadFailed.message': 'Modeli haikuweza kupakiwa.',
  'engine.error.loadFailed.hint': 'Maelezo yanaonyesha kile ambacho injini iliripoti.',
  'engine.error.notAnswering.message': 'Injini ilipakia modeli lakini haikuanza kujibu.',
  'engine.error.notAnswering.hint':
    'Pakia modeli tena. Hali hii ikiendelea, jaribu poti nyingine kwenye Mipangilio.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Injini iliishiwa na kumbukumbu ikasimama.',
  'engine.error.crashedOutOfMemory.hint':
    'Pakia modeli tena ukitumia muktadha mfupi zaidi, au funga programu nyingine.',
  'engine.error.crashed.message': 'Injini ilisimama ghafla.',
  'engine.error.crashed.hint': 'Pakia modeli tena ili kuendelea.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Hakuna modeli iliyopakiwa.',
  'chat.error.noModel.hint': 'Pakia modeli kwanza.',
  'chat.error.overContextLimit':
    'Mazungumzo haya yanahitaji tokeni {needed} lakini kikomo cha muktadha ni {limit}. Anzisha gumzo jipya, fupisha ujumbe au ongeza kikomo cha muktadha.',
  'chat.error.noAnswer.message': 'Injini haikuweza kujibu.',
  'chat.error.noAnswer.hint': 'Maelezo yanaonyesha kile ilichoripoti.',
  'chat.error.notResponding.message': 'Injini imeacha kujibu.',
  'chat.error.notResponding.hint': 'Pakia modeli tena ili kuendelea.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Imeshindwa kukagua masasisho.',
  'updates.error.checkFailed.hint': 'Kagua muunganisho wako wa intaneti kisha ujaribu tena.',
  'updates.error.installFailed.message': 'Sasisho halikuweza kusakinishwa.',
  'updates.error.installFailed.hint': 'Badala yake, unaweza kupakua toleo jipya kutoka GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Upakuaji umesimama.',
  'library.error.network.hint':
    'Kagua muunganisho wako wa intaneti, kisha ubofye “Jaribu tena”. Upakuaji utaendelea pale ulipoishia.',
  'library.error.damaged.message': 'Faili moja iliyopakuliwa imeharibika.',
  'library.error.damaged.hint': 'Bofya “Jaribu tena” ili kuipakua upya.',
  'library.error.unavailable.message': 'Hugging Face haitoi tena modeli hii.',
  'library.error.unavailable.hint':
    'Huenda imehamishwa au imefanywa kuwa ya faragha. Toleo jipya zaidi la programu huenda likaiorodhesha tena.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Hakuna nafasi ya kutosha.',
  'library.error.diskFull.hint':
    'Upakuaji huu unahitaji {size} zaidi, na nafasi iliyo wazi ni {free}. Ongeza nafasi iliyo wazi au chagua folda nyingine ya kuhifadhi modeli, kisha ubofye “Jaribu tena”.',
  'library.error.diskFullNow.hint':
    'Diski ilijaa wakati wa upakuaji. Ongeza nafasi iliyo wazi, kisha ubofye “Jaribu tena”.',
  'library.error.folder.message': 'Haiwezekani kuandika kwenye folda ya kuhifadhi modeli.',
  'library.error.folder.hint':
    'Chagua folda nyingine ya kuhifadhi modeli, kisha ubofye “Jaribu tena”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Tayari kuna folda yenye jina hili kwenye folda ya kuhifadhi modeli.',
  'library.error.exists.hint':
    'Hamisha {folder} au ubadilishe jina lake, kisha ubofye “Jaribu tena”.',
  'library.error.notInFolder':
    'Ni modeli zilizo kwenye folda ya kuhifadhi modeli pekee zinazoweza kufutwa hapa.',
  'library.error.inUse': 'Modeli hii imepakiwa. Iondoe kabla ya kuifuta.',
  'library.error.busy':
    'Subiri hadi upakuaji ukamilike kabla ya kubadilisha folda ya kuhifadhi modeli.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Weka anwani kama 192.168.1.20 au studio.local:8090.',
  'network.error.unreachable':
    'Hakuna kilichojibu kwenye {address}. Kagua anwani, na uhakikishe kompyuta hiyo nyingine imewashwa, iko kwenye mtandao huu na inashiriki.',
  'network.error.keyNeeded': 'Seva hii inahitaji ufunguo wa ufikiaji.',
  'network.error.keyRefused': 'Seva haikukubali ufunguo wa ufikiaji.',
  'network.error.notModelServer':
    'Kuna kitu kilichojibu kwenye {address}, lakini si seva ya modeli.',
  'network.error.noModels': 'Seva hii haina modeli za kupiga gumzo nazo.',
  'network.error.modelGone': 'Seva haitoi tena modeli hiyo.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} imeacha kujibu.',
  'network.error.lostHint':
    'Hakikisha kompyuta hiyo nyingine imewashwa na iko kwenye mtandao huu, kisha ujaribu tena.',
  'network.error.shareFailed': 'Imeshindwa kuanza kushiriki kwenye poti {port}.',
  'network.error.shareFailedHint':
    'Huenda programu nyingine inatumia poti hiyo. Ifunge, kisha uzime kushiriki na ukuwashe tena.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Folda hiyo haikuchaguliwa katika programu hii.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Chagua kifasiri cha Python',
  'dialog.choosePython.message':
    'Chagua faili ya python ya mazingira ambayo mlx-lm imesakinishwa ndani yake.',
  'dialog.choosePython.button': 'Tumia Python hii',
  'dialog.chooseModel.title': 'Chagua folda ya modeli',
  'dialog.chooseModel.button': 'Chagua modeli',
  'dialog.chooseGguf.title': 'Chagua faili ya modeli ya GGUF',
  'dialog.chooseAdapter.title': 'Chagua folda ya adapta',
  'dialog.chooseGgufAdapter.title': 'Chagua faili ya adapta ya GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Modeli za GGUF',
  'dialog.chooseAdapter.button': 'Chagua adapta',
  'dialog.chooseModelsFolder.title': 'Chagua mahali pa kuhifadhi modeli zilizopakuliwa',
  'dialog.chooseModelsFolder.button': 'Tumia folda hii',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Kuhusu {app}',
  'menu.app.settings': 'Mipangilio…',
  'menu.app.services': 'Huduma',
  'menu.app.hide': 'Ficha {app}',
  'menu.app.hideOthers': 'Ficha nyingine',
  'menu.app.showAll': 'Onyesha zote',
  'menu.app.quit': 'Ondoka kwenye {app}',
  'menu.file.title': 'Faili',
  'menu.file.newChat': 'Gumzo jipya',
  'menu.file.openModel': 'Fungua modeli…',
  'menu.file.closeWindow': 'Funga dirisha',
  'menu.edit.title': 'Hariri',
  'menu.edit.undo': 'Tendua',
  'menu.edit.redo': 'Rudia',
  'menu.edit.cut': 'Kata',
  'menu.edit.copy': 'Nakili',
  'menu.edit.paste': 'Bandika',
  'menu.edit.selectAll': 'Chagua zote',
  'menu.view.title': 'Tazama',
  'menu.view.toggleSidebar': 'Onyesha/ficha upau wa kando',
  'menu.view.toggleModelPanel': 'Onyesha/ficha paneli ya modeli',
  'menu.view.actualSize': 'Ukubwa halisi',
  'menu.view.zoomIn': 'Kuza',
  'menu.view.zoomOut': 'Fifiza',
  'menu.view.toggleFullScreen': 'Skrini nzima',
  'menu.window.title': 'Dirisha',
  'menu.window.minimize': 'Punguza',
  'menu.window.zoom': 'Panua',
  'menu.window.bringAllToFront': 'Leta yote mbele',
  'menu.help.title': 'Msaada',
  'menu.help.disclaimer': 'Kanusho',
  'menu.help.github': '{app} kwenye GitHub',
  'menu.help.reportProblem': 'Ripoti tatizo',

  'tray.unload': 'Ondoa modeli',
  'tray.stopLoading': 'Acha kupakia',
  'tray.load': 'Pakia modeli',
  'tray.noModels': 'Bado hakuna modeli',
  'tray.allModels': 'Modeli zote…',
  'tray.share': 'Shiriki kwenye mtandao huu',
  'tray.open': 'Fungua {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Kidogo sana',
  'reasoning.effort.low': 'Chini',
  'reasoning.effort.medium': 'Wastani',
  'reasoning.effort.high': 'Juu',
  'reasoning.effort.xhigh': 'Juu zaidi',
  'reasoning.effort.max': 'Juu kabisa',

  // Chats in which the model works as an agent.
  'agent.pill': 'Wakala',
  'agent.menuTitle': 'Acha modeli ifanye kazi',
  'agent.menuBody':
    'Kwenye folda unayochagua, modeli husoma, huandika na kupanga faili, huendesha amri, na hutumia viunganishi vyako.',
  'agent.chooseFolder': 'Chagua folda…',
  'agent.newFolder': 'Anza na folda tupu',
  'agent.recentFolders': 'Folda za hivi karibuni',
  'agent.connectors': 'Viunganishi…',
  'agent.turnOff': 'Zima',
  'agent.noTools':
    '{model} haiwezi kutumia zana, kwa hivyo haiwezi kufanya kazi kama wakala. Chagua modeli inayoweza.',
  'agent.mode.label': 'Wakala aulize lini',
  'agent.mode.ask': 'Aulize kwanza',
  'agent.mode.askHint': 'Unaona na kuruhusu kila badiliko na kila amri kabla ya kutekelezwa.',
  'agent.mode.auto': 'Afanye kazi peke yake',
  'agent.mode.autoHint':
    'Hubadilisha faili na kuendesha amri kwenye folda bila kuuliza. Huuliza kabla ya jambo lolote linalofikia mbali zaidi.',
  'agent.mode.autoHintCommands':
    'Hubadilisha faili kwenye folda bila kuuliza. Huuliza kabla ya kila amri.',
  'agent.empty.title': 'Nini kifanyike?',
  'agent.empty.body':
    '{model} inafanya kazi kwenye “{folder}”. Unaona kila hatua, na unaweza kutendua inachobadilisha.',
  'agent.empty.context':
    'Modeli hii sasa ina nafasi ya tokeni {count}. Wakala hufanya kazi vizuri zaidi akiwa na nafasi kubwa zaidi.',
  'agent.empty.raise': 'Tumia {count}',
  'agent.sentTo': 'Inachosoma kwenye folda hutumwa kwenye {place}, ambako modeli hii inaendeshwa.',
  'agent.placeholder': 'Eleza kazi',
  'agent.contextHint':
    'Tokeni {used} kati ya {limit} zinatumika. Gumzo likizidi muktadha, sehemu zake za awali hufupishwa.',
  'agent.step.read': 'Soma',
  'agent.step.list': 'Orodhesha',
  'agent.step.search': 'Tafuta',
  'agent.step.write': 'Andika',
  'agent.step.edit': 'Hariri',
  'agent.step.move': 'Hamisha',
  'agent.step.delete': 'Futa',
  'agent.step.folder': 'Folda mpya',
  'agent.step.sum': 'Kokotoa',
  'agent.step.command': 'Endesha',
  'agent.status.preparing': 'Inaandikwa',
  'agent.status.asking': 'Inakusubiri',
  'agent.status.running': 'Inaendelea',
  'agent.status.done': 'Imekamilika',
  'agent.status.failed': 'Imeshindikana',
  'agent.status.refused': 'Haikuruhusiwa',
  'agent.status.stopped': 'Imesimamishwa',
  'agent.step.noOutput': 'Hakuna towe',
  'agent.step.notShown': 'Maudhui hayaonyeshwi: si maandishi, au ni makubwa mno.',
  'agent.writing': 'Inaandika hatua inayofuata, tokeni {count}',
  'agent.compacted': 'Sehemu za awali za gumzo hili zilifupishwa ili kupata nafasi.',
  'agent.ask.change': 'Ruhusu badiliko hili?',
  'agent.ask.command': 'Endesha amri hii?',
  'agent.ask.connector': 'Tumia {connector}?',
  'agent.ask.reachFolder':
    'Inaweza kubadilisha faili kwenye folda hii pekee, na haina ufikiaji wa intaneti.',
  'agent.ask.reachInternet':
    'Inatumia intaneti, na inaweza kubadilisha faili kwenye folda hii pekee.',
  'agent.ask.reachAll': 'Inaweza kufikia kila kitu unachoweza kufikia kwenye kompyuta hii.',
  'agent.ask.gitHook':
    'Git huendesha faili hii yenyewe, kwa mfano unapofanya commit. Ruhusu tu ikiwa unajua inachofanya.',
  'agent.ask.allow': 'Ruhusu',
  'agent.ask.always': 'Kila mara katika gumzo hili',
  'agent.ask.alwaysChanges':
    'Huruhusu kila badiliko la faili kwenye folda hii hadi mwisho wa gumzo hili',
  'agent.ask.alwaysCommands':
    'Huruhusu kila amri isiyofikia mbali zaidi ya hii hadi mwisho wa gumzo hili',
  'agent.ask.alwaysThis': 'Huruhusu jambo hilihili pekee hadi mwisho wa gumzo hili',
  'agent.ask.alwaysTool': 'Huruhusu zana hii, iombwe lolote, hadi mwisho wa gumzo hili',
  'agent.ask.no': 'Usiruhusu',
  'agent.changed': 'Faili zilizobadilishwa: {count}',
  'agent.undo': 'Tendua',
  'agent.undone': 'Mabadiliko yametenduliwa',
  'agent.undoSkipped': 'Zimeachwa zilivyo, kwa sababu zimebadilika tena tangu wakati huo: {files}',
  'agent.replaced.trash': 'Kilichokuwepo kabla ya hapo kiko kwenye Tupio: {name}',
  'agent.replaced.recycleBin': 'Kilichokuwepo kabla ya hapo kiko kwenye Recycle Bin: {name}',
  'agent.replaced.folder': 'Kilichokuwepo kabla ya hapo sasa kiko kwenye folda {name}',
  'agent.undoPartial':
    'Nakala za baadhi ya faili hazikuweza kuhifadhiwa, kwa hivyo si kila kitu kinaweza kutenduliwa.',
  'agent.undoFirst': 'Kwanza tendua kilichobadilishwa na jibu hili, au andika ujumbe mpya.',
  'agent.notify.asking': 'Wakala anahitaji ruhusa yako',
  'agent.notify.done': 'Wakala amemaliza',
  'agent.error.folderTooWide':
    'Wakala hawezi kufanya kazi kwenye folda hii, kwa sababu ina faili za mfumo, funguo au kila kitu ulicho nacho. Chagua folda yenye vitu ambavyo wakala anahitaji pekee.',
  'agent.error.folderGone': 'Folda hii haipo tena hapo: {folder}',
  'agent.error.busy': 'Wakala bado anafanya kazi katika gumzo hili.',
  'agent.error.nothingToUndo': 'Hakuna kilichobaki cha kutendua.',
  'agent.undoneFolder': 'Mabadiliko yaliyotenduliwa {time}',
  'agent.error.ended': 'Wakala alisimama ghafla. Tuma ujumbe ili kuendelea.',
  'dialog.chooseAgentFolder.title': 'Chagua folda ambamo wakala atafanya kazi',
  'dialog.startProgram.title': 'Ungependa kuanzisha programu hii kwa ajili ya wakala?',
  'dialog.startProgram.body':
    'Huanza kila wakala anapofanya kazi, na inaweza kufanya kila kitu unachoweza kufanya kwenye kompyuta hii. Endelea tu ikiwa unajua ni nini.',
  'dialog.startProgram.button': 'Anzisha',
  'connectors.title': 'Viunganishi',
  'connectors.hint':
    'Huduma na programu zinazompa wakala zana zaidi, kama vile madokezo yako, kalenda au huduma ya kuhifadhi msimbo. Chochote kinachotumia MCP, yaani Model Context Protocol, hufanya kazi.',
  'connectors.add': 'Ongeza…',
  'connectors.tools': 'Zana: {count}',
  'connectors.connecting': 'Inaunganisha…',
  'connectors.needsSignIn': 'Kinahitaji uingie katika akaunti yako.',
  'connectors.signIn': 'Ingia…',
  'connectors.finishInBrowser': 'Maliza kuingia kwenye kivinjari chako.',
  'connectors.check': 'Angalia tena',
  'connectors.edit': 'Hariri {name}',
  'connectors.remove': 'Ondoa',
  'connectors.addTitle': 'Ongeza kiunganishi',
  'connectors.editTitle': 'Hariri kiunganishi',
  'connectors.name': 'Jina',
  'connectors.kind': 'Aina',
  'connectors.web': 'Huduma kwenye wavuti',
  'connectors.program': 'Programu kwenye kompyuta hii',
  'connectors.address': 'Anwani',
  'connectors.command': 'Amri',
  'connectors.commandHint': 'Kama ambavyo ungeiandika kwenye terminal.',
  'connectors.keys': 'Funguo',
  'connectors.keysHintWeb':
    'Weka tu ikiwa huduma inazihitaji: hutumwa kama vichwa vya HTTP. Huduma yenye njia yake ya kuingia hufunguka kwenye kivinjari chako badala yake. Huhifadhiwa kwa usimbaji fiche.',
  'connectors.keysHintProgram':
    'Weka tu ikiwa programu inazihitaji: hupewa kama vigeu vya mazingira. Huhifadhiwa kwa usimbaji fiche.',
  'connectors.addKey': 'Ongeza ufunguo',
  'connectors.keyName': 'Jina la ufunguo',
  'connectors.keyValue': 'Thamani',
  'connectors.keySaved': 'Imehifadhiwa',
  'connectors.removeKey': 'Ondoa {name}',
  'connectors.trustWeb':
    'Wakala anaweza kutuma kwa huduma hii kile anachosoma. Ongeza huduma unazoamini pekee.',
  'connectors.trustProgram':
    'Programu hii inaweza kufanya kila kitu unachoweza kufanya kwenye kompyuta hii. Ongeza programu unazoamini pekee.',
  'connectors.save': 'Hifadhi',
  'connectors.error.name': 'Kipe kiunganishi jina.',
  'connectors.error.address': 'Weka anwani kamili, inayoanza na https://',
  'connectors.error.program': 'Weka amri inayoanzisha programu.',
  'connectors.error.secret':
    '“{name}” haiwezi kutumika. Hakikisha jina na thamani yake havina nafasi wala mistari mipya.',
  'connectors.error.timeout': 'Hakikujibu kwa wakati.',
}
