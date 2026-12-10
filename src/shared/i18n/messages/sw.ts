import type { Messages } from '..'

/** Swahili. */
export const sw: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Bado haipatikani kwenye kompyuta hii',
  'unsupported.body':
    'MonstarX Studio huendesha modeli kwa kutumia MLX, inayohitaji Mac yenye Apple silicon. Uwezo wa kutumia Windows, kupitia llama.cpp, unakuja.',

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
  'topBar.modelLoading': 'Inapakia {model}',
  'topBar.modelFailed': '{model} haikupakiwa',
  'topBar.noModel': 'Hakuna modeli iliyopakiwa',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Tayari ukiwa tayari',
  'conversation.emptyBody': '{model} imepakiwa na inaendeshwa kwenye kompyuta hii pekee.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Chagua modeli',
  'chooser.intro':
    'Chagua folda ya modeli ya MLX kwenye kompyuta hii. Unaweza kuongeza adapta kabla haijapakiwa.',
  'chooser.chooseFolder': 'Chagua folda ya modeli',
  'chooser.loadedNow': 'Imepakiwa sasa',
  'chooser.inMemory': '{size} kwenye kumbukumbu',
  'chooser.unload': 'Ondoa',
  'chooser.recent': 'Za hivi karibuni',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Modeli zote',
  'modelReview.showInFolder': 'Onyesha kwenye folda',
  'modelReview.format': 'Muundo',
  'modelReview.architecture': 'Usanifu',
  'modelReview.size': 'Ukubwa',
  'modelReview.fits': 'Kumbukumbu inatosha',
  'modelReview.tightFit': 'Kumbukumbu inabana',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Inapakia {size} kwenye kumbukumbu',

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
  'modelPanel.thinking': 'Kufikiri',
  'modelPanel.thinkingHint':
    'Huruhusu modeli itafakari kabla ya kujibu. Ni polepole zaidi, lakini mara nyingi ni bora.',
  'modelPanel.thinkingOn': 'Washa',
  'modelPanel.thinkingOff': 'Zima',
  'modelPanel.context': 'Muktadha',
  'modelPanel.contextHint':
    'Kiasi cha gumzo ambacho modeli huona kwa wakati mmoja. Kikubwa hutumia kumbukumbu zaidi.',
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
  'engineSetup.stepTools': 'Pakua kisakinishi',
  'engineSetup.stepPython': 'Sakinisha Python',
  'engineSetup.stepEngine': 'Sakinisha injini ya MLX',
  'engineSetup.stepVerify': 'Hakikisha inafanya kazi',

  // Settings.
  'settings.title': 'Mipangilio',
  'settings.appearance': 'Mwonekano',
  'settings.themeSystem': 'Mfumo',
  'settings.themeLight': 'Mwanga',
  'settings.themeDark': 'Giza',
  'settings.apiPort': 'Poti ya API ya ndani',
  'settings.apiPortHint':
    'Programu nyingine hufikia modeli iliyopakiwa kupitia {url}. Mabadiliko huanza kutumika modeli itakapopakiwa tena.',
  'settings.engine': 'Injini',
  'settings.engineManaged': 'Imesakinishwa na inasimamiwa na programu.',
  'settings.engineCustom': 'Mazingira yako: {path}',
  'settings.engineInstalling': 'Inasakinisha…',
  'settings.engineMissing': 'Bado haijasakinishwa.',
  'settings.engineSetUp': 'Andaa injini',
  'settings.engineReinstall': 'Sakinisha upya',
  'settings.engineUseBuiltIn': 'Tumia injini iliyojengewa ndani',
  'settings.engineUseOwnPython': 'Tumia Python yangu',
  'settings.engineChooseAnotherPython': 'Chagua Python nyingine',
  'settings.updates': 'Masasisho',
  'settings.updatesDisabled':
    'Yamezimwa wakati programu inaendeshwa kutoka kwenye msimbo wa chanzo.',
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
  'about.responsibility':
    'Imetengenezwa kwa ajili ya majaribio na utafiti pekee. Unawajibika kwa modeli unazoendesha na kwa unachofanya nazo.',
  'about.readDisclaimer': 'Soma kanusho',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'Kwa majaribio na utafiti pekee. Unawajibika kwa modeli unazoendesha.',
  'disclaimerNote.link': 'Kanusho',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Nakili msimbo',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'Modeli za GGUF bado haziwezi kutumika.',
  'model.issue.gguf.hint':
    'Uwezo wa kutumia GGUF kupitia llama.cpp umepangwa. Kwa sasa, chagua modeli ya MLX.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Folda hiyo haikuchaguliwa katika programu hii.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Chagua kifasiri cha Python',
  'dialog.choosePython.message':
    'Chagua faili ya python ya mazingira ambayo mlx-lm imesakinishwa ndani yake.',
  'dialog.choosePython.button': 'Tumia Python hii',
  'dialog.chooseModel.title': 'Chagua folda ya modeli',
  'dialog.chooseModel.button': 'Chagua modeli',
  'dialog.chooseAdapter.title': 'Chagua folda ya adapta',
  'dialog.chooseAdapter.button': 'Chagua adapta',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Kidogo sana',
  'reasoning.effort.low': 'Chini',
  'reasoning.effort.medium': 'Wastani',
  'reasoning.effort.high': 'Juu',
  'reasoning.effort.xhigh': 'Juu zaidi',
  'reasoning.effort.max': 'Juu kabisa',
}
