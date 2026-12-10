import type { Messages } from '..'

/** Estonian. */
export const et: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Enne alustamist',
  'welcome.intro':
    'MonstarX Studio käitab tehisintellekti mudeleid sinu enda arvutis. Palun loe see kõigepealt läbi.',
  'welcome.pointResearch': 'See on mõeldud ainult katsetamiseks ja teadustööks.',
  'welcome.pointResponsibility':
    'See ei sisalda ühtegi mudelit. Sina valid, mida laadida, ning sina vastutad mudelite eest, mida käitad, ja selle eest, mida nende väljundiga teed.',
  'welcome.pointAbliterated':
    'Mõnelt mudelilt, mida sageli nimetatakse „abliterated“ või tsenseerimata mudeliteks, on ohutuskäitumine eemaldatud. Kui sa sellist mudelit käitad, teed seda täielikult omal vastutusel.',
  'welcome.pointLiability':
    'Tarkvara pakutakse sellisena, nagu see on, ilma igasuguse garantiita. Me ei võta vastutust selle eest, kuidas seda kasutatakse.',
  'welcome.acceptance': 'Jätkates nõustud täieliku lahtiütlusega.',
  'welcome.readDisclaimer': 'Loe täielikku lahtiütlust',
  'welcome.backToSummary': 'Tagasi kokkuvõtte juurde',
  'welcome.englishOnly': 'Täielik lahtiütlus on inglise keeles.',
  'welcome.accept': 'Saan aru',
  'welcome.quit': 'Välju',

  // The language list.
  'language.label': 'Keel',
  'language.choose': 'Vali keel',
  'language.search': 'Otsi keeli',
  'language.system': 'Sama mis selles seadmes',
  'language.systemDetail': 'Praegu {language}',
  'language.noMatch': 'Otsingule „{query}“ ei vasta ükski keel.',

  // Small controls used everywhere.
  'common.close': 'Sulge',
  'common.cancel': 'Loobu',
  'common.copy': 'Kopeeri',
  'common.copied': 'Kopeeritud',
  'common.copyDetails': 'Kopeeri üksikasjad',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Selles arvutis veel mitte',
  'unsupported.body':
    "MonstarX Studio käitab mudeleid MLX-iga, mis vajab Apple'i kiibiga Maci. Windowsi tugi llama.cpp kaudu on tulekul.",

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Vestlused',
  'sidebar.show': 'Kuva külgriba',
  'sidebar.hide': 'Peida külgriba',
  'sidebar.newChat': 'Uus vestlus',
  'sidebar.empty': 'Sinu vestlused ilmuvad siia.',
  'sidebar.groupToday': 'Täna',
  'sidebar.groupYesterday': 'Eile',
  'sidebar.groupPrevious7Days': 'Viimased 7 päeva',
  'sidebar.groupPrevious30Days': 'Viimased 30 päeva',
  'sidebar.groupOlder': 'Vanemad',
  'sidebar.untitledChat': 'Uus vestlus',
  'sidebar.deleteChat': 'Kustuta vestlus',
  'sidebar.confirmDelete': 'Kustuta',
  'sidebar.models': 'Mudelid',
  'sidebar.settings': 'Sätted',
  'sidebar.updateAvailable': 'Värskendus on saadaval',
  'sidebar.updateReady': 'Värskendus on valmis',
  'sidebar.updateVersion': 'Versioon {version}',
  'sidebar.updateDownload': 'Laadi alla',
  'sidebar.updateRestart': 'Taaskäivita',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Kuva mudeli sätted',
  'topBar.hideModelSettings': 'Peida mudeli sätted',
  'topBar.modelReady': '{model} · Valmis · {size}',
  'topBar.modelLoading': 'Laaditakse mudelit {model}',
  'topBar.modelFailed': 'Mudeli {model} laadimine nurjus',
  'topBar.noModel': 'Mudelit pole laaditud',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Valmis, kui sina oled',
  'conversation.emptyBody': 'Mudel {model} on laaditud ja töötab täielikult selles arvutis.',
  'conversation.emptyBodyWithAdapter':
    'Mudel {model} koos adapteriga {adapter} on laaditud ja töötab täielikult selles arvutis.',
  'conversation.scrollToLatest': 'Keri viimase sõnumini',
  'conversation.loadingModel': 'Laaditakse mudelit {model}…',
  'conversation.showLoading': 'Kuva',
  'conversation.noModel': 'Vestluse jätkamiseks laadi mudel.',
  'conversation.chooseModel': 'Vali mudel',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Muuda ja saada uuesti',
  'message.editField': 'Muuda sõnumit',
  'message.sendEdit': 'Saada',
  'message.retry': 'Proovi uuesti',
  'message.waiting': 'Oodatakse mudelit',
  'message.reading': 'Loetakse vestlust, {processed}/{total} tokenit',
  'message.thinking': 'Mõtleb',
  'message.thinkingFor': 'Mõtleb juba {duration}',
  'message.thoughts': 'Mõtted',
  'message.thoughtFor': 'Mõtles {duration}',
  'message.stopped': 'Peatatud',
  'message.lengthLimit': 'Vastus jõudis pikkuse piirini',
  'message.continue': 'Jätka',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Pikemate vastuste jaoks suurenda mudelipaneelil sätet „{setting}“.',
  'message.speed': '{rate} tokenit/s',
  'message.timeToFirstToken': '{duration} esimese tokenini',
  'message.replyTokens': '{count} tokenit',
  'message.promptTokens': 'Viip: {prompt} tokenit, neist {cached} taaskasutati eelmisest voorust',

  // The composer: where messages are written.
  'composer.label': 'Sõnum',
  'composer.placeholder': 'Küsi mida iganes',
  'composer.send': 'Saada',
  'composer.stop': 'Peata (Esc)',
  'composer.busyElsewhere': 'Teises vestluses koostatakse veel vastust',
  'composer.modelHint': '{model}. Klõpsa mudeli sätete avamiseks.',
  'composer.modelHintWithAdapter':
    '{model} koos adapteriga {adapter}. Klõpsa mudeli sätete avamiseks.',
  'composer.thinking': 'Mõtlemine',
  'composer.thinkingOff': 'Mõtlemine väljas',
  'composer.thinkingEffort': 'Mõtlemine · {effort}',
  'composer.thinkingHint': 'Lase mudelil enne vastamist mõelda',
  'composer.thinkingChoiceOff': 'Väljas',
  'composer.contextHint':
    'Kasutusel on {used}/{limit} tokenit. Kui vestlus kasvab kontekstist suuremaks, jäetakse selle vanimad sõnumid välja.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Vali mudel',
  'chooser.intro':
    'Vali selles arvutis oleva MLX-mudeli kaust. Enne laadimist saad lisada adapteri.',
  'chooser.chooseFolder': 'Vali mudeli kaust',
  'chooser.loadedNow': 'Praegu laaditud',
  'chooser.inMemory': '{size} mälus',
  'chooser.unload': 'Eemalda mälust',
  'chooser.recent': 'Hiljutised',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Kõik mudelid',
  'modelReview.showInFolder': 'Kuva kaustas',
  'modelReview.format': 'Vorming',
  'modelReview.architecture': 'Arhitektuur',
  'modelReview.size': 'Suurus',
  'modelReview.fits': 'Mahub mällu',
  'modelReview.tightFit': 'Mahub napilt mällu',
  'modelReview.tooLarge': 'Mälust suurem',
  'modelReview.context': 'Kontekst',
  'modelReview.contextValue': 'Kuni {count} tokenit',
  'modelReview.supports': 'Toetatud',
  'modelReview.supportsThinking': 'Mõtlemine',
  'modelReview.supportsImages': 'Pildid',
  'modelReview.supportsTools': 'Tööriistad',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Puudub',
  'modelReview.addAdapter': 'Lisa adapter',
  'modelReview.removeAdapter': 'Eemalda',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} astak {rank}',
  'modelReview.adapterRank': 'Adapteri astak {rank}',
  'modelReview.adapterLayers': '{count} kihti',
  'modelReview.load': 'Laadi mudel',
  'modelReview.tryAgain': 'Proovi uuesti',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Mällu laaditakse {size}',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Tundmatu',
  'modelFormat.fullPrecision': 'täistäpsus',
  'modelFormat.bits': '{bits}-bitine',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bitine, mõni kiht {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Mudeli sätted',
  'modelPanel.empty': 'Sätted ilmuvad siia, kui mudel on laaditud.',
  'modelPanel.chooseModel': 'Vali mudel',
  'modelPanel.adapterOn': 'Adapter sees',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'laadimisaeg {time}',
  'modelPanel.changeModel': 'Vaheta mudelit',
  'modelPanel.unload': 'Eemalda mälust',
  'modelPanel.thinking': 'Mõtlemine',
  'modelPanel.thinkingHint': 'Laseb mudelil enne vastamist arutleda. Aeglasem, sageli parem.',
  'modelPanel.thinkingOn': 'Sees',
  'modelPanel.thinkingOff': 'Väljas',
  'modelPanel.context': 'Kontekst',
  'modelPanel.contextHint':
    'Kui suurt osa vestlusest mudel korraga näeb. Suurem kontekst kasutab rohkem mälu.',
  'modelPanel.contextHintMemory':
    'Kui suurt osa vestlusest mudel korraga näeb. Iga suuruse juures on näha, kui palju mälu nii pikk vestlus kasutab.',
  'modelPanel.contextHintOver':
    'Nii pikk vestlus vajab umbes {needed} ja laaditud mudeliga on selles arvutis vaba umbes {spare}. Pikad vestlused aeglustuvad või peatuvad.',
  'modelPanel.tokens': '{count} tokenit',
  'modelPanel.overMemory': '{size} (ei mahu mällu)',
  'modelPanel.replyLength': 'Vastuse pikkus',
  'modelPanel.replyLengthHint': 'Ühe vastuse suurim pikkus, mõtlemine kaasa arvatud.',
  'modelPanel.thinkingLimit': 'Mõtlemise piirang',
  'modelPanel.thinkingLimitNone': 'Piiranguta',
  'modelPanel.thinkingLimitHint':
    'Mõtlemine lõpeb pärast {limit} tokenit, nii et vastuse pikkusest jääb tegelikule vastusele alles vähemalt {answer} tokenit.',
  'modelPanel.thinkingLimitHintNone':
    'Mõtlemine võib kasutada kogu vastuse pikkust. Määra piirang, et tegelikule vastusele jääks ruumi.',
  'modelPanel.systemPrompt': 'Süsteemiviip',
  'modelPanel.systemPromptHint': 'Juhised, mida mudel igas vestluses järgib.',
  'modelPanel.systemPromptPlaceholder': 'Puudub',
  'modelPanel.more': 'Veel',
  'modelPanel.temperature': 'Temperatuur',
  'modelPanel.temperatureHint': 'Kõrgem on vaheldusrikkam. Madalam on etteaimatavam.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Piirab sõnavaliku kõige tõenäolisemate sõnadega. 1 lülitab selle välja.',
  'modelPanel.reset': 'Taasta mudeli vaikesätted',
  'modelPanel.localApi': 'Kohalik API',
  'modelPanel.localApiIntro':
    'OpenAI API-t toetavad rakendused saavad seda mudelit kasutada, kuni see on laaditud.',
  'modelPanel.apiAddress': 'Aadress',
  'modelPanel.copyApiAddress': 'Kopeeri aadress',
  'modelPanel.apiModel': 'Mudel',
  'modelPanel.copyApiModel': 'Kopeeri mudel',
  'modelPanel.fallbackPort':
    'Port {preferred} oli kasutusel, seega on mudel seekord pordis {port}.',
  'modelPanel.engineLog': 'Mootori logi',
  'modelPanel.engineLogLoading': 'Laadimine…',
  'modelPanel.engineLogEmpty': 'Veel pole midagi.',
  'modelPanel.engineLogRefresh': 'Laadi uuesti',
  'modelPanel.engineLogCopy': 'Kopeeri logi',

  // Installing the engine that runs models.
  'engineSetup.title': 'Seadista mootor',
  'engineSetup.intro':
    'MonstarX Studio käitab mudeleid MLX-iga. Seadistamise käigus laaditakse Python ja mootor alla rakenduse enda kausta. Midagi muud selles arvutis ei muutu.',
  'engineSetup.start': 'Seadista mootor',
  'engineSetup.tryAgain': 'Proovi uuesti',
  'engineSetup.useOwnPython': 'Kasuta oma Pythoni keskkonda',
  'engineSetup.installingTitle': 'Mootori seadistamine',
  'engineSetup.installingIntro': 'See võtab mõne minuti ja seda tehakse ainult üks kord.',
  'engineSetup.stepTools': 'Installiprogrammi allalaadimine',
  'engineSetup.stepPython': 'Pythoni installimine',
  'engineSetup.stepEngine': 'MLX-mootori installimine',
  'engineSetup.stepVerify': 'Toimimise kontrollimine',

  // Settings.
  'settings.title': 'Sätted',
  'settings.appearance': 'Välimus',
  'settings.themeSystem': 'Süsteem',
  'settings.themeLight': 'Hele',
  'settings.themeDark': 'Tume',
  'settings.apiPort': 'Kohaliku API port',
  'settings.apiPortHint':
    'Teised rakendused pääsevad laaditud mudelile ligi aadressil {url}. Muudatus rakendub järgmisel mudeli laadimisel.',
  'settings.engine': 'Mootor',
  'settings.engineManaged': 'Rakendus on selle installinud ja haldab seda.',
  'settings.engineCustom': 'Sinu keskkond: {path}',
  'settings.engineInstalling': 'Installimine…',
  'settings.engineMissing': 'Pole veel installitud.',
  'settings.engineSetUp': 'Seadista mootor',
  'settings.engineReinstall': 'Installi uuesti',
  'settings.engineUseBuiltIn': 'Kasuta sisseehitatud mootorit',
  'settings.engineUseOwnPython': 'Kasuta oma Pythonit',
  'settings.engineChooseAnotherPython': 'Vali teine Python',
  'settings.updates': 'Värskendused',
  'settings.updatesDisabled': 'Väljas, kui rakendus töötab lähtekoodist.',
  'settings.updatesLatest': 'Sul on uusim versioon.',
  'settings.updatesNotChecked': 'Pole veel kontrollitud.',
  'settings.updatesChecking': 'Kontrollimine…',
  'settings.updatesAvailable': 'Versioon {version} on allalaadimiseks saadaval.',
  'settings.updatesDownloading': 'Versiooni {version} allalaadimine, {percent}%',
  'settings.updatesReady':
    'Versioon {version} on valmis. See installitakse rakenduse taaskäivitamisel.',
  'settings.updatesCheckNow': 'Kontrolli kohe',
  'settings.updatesDownload': 'Laadi alla',
  'settings.updatesRestart': 'Taaskäivita värskendamiseks',
  'settings.updatesTryAgain': 'Proovi uuesti',
  'settings.updatesDownloadFromGitHub': 'Laadi alla GitHubist',
  'settings.autoUpdate': 'Kontrolli värskendusi automaatselt',
  'settings.autoUpdateHint':
    'Otsib GitHubist uut versiooni rakenduse käivitamisel ja iga paari tunni järel.',
  'settings.about': 'Teave',
  'settings.aboutHint': 'Versioon {version}. Tasuta ja avatud lähtekoodiga.',
  'settings.aboutOpen': 'Teave ja lahtiütlus',

  // About the app and its makers.
  'about.title': 'Teave MonstarX Studio kohta',
  'about.pages': 'Leht',
  'about.pageAbout': 'Teave',
  'about.pageDisclaimer': 'Lahtiütlus',
  'about.version': 'Versioon {version}',
  'about.summary':
    'Käita kohalikku mudelit oma arvuti kaustast, soovi korral koos adapteriga, selge vestlusakna ja kohaliku API kaudu.',
  'about.openSource':
    'MonstarX Studio on avatud lähtekoodiga projekt. Igaüks võib seda litsentsi {license} alusel kasutada, selle koodi lugeda, seda muuta ja jagada.',
  'about.author': 'Autor',
  'about.company': 'Ettevõte',
  'about.source': 'Lähtekood',
  'about.sourceValue': 'Avatud lähtekood',
  'about.viewOnGitHub': 'Vaata GitHubis',
  'about.responsibility':
    'Mõeldud ainult katsetamiseks ja teadustööks. Sina vastutad mudelite eest, mida käitad, ja selle eest, mida nendega teed.',
  'about.readDisclaimer': 'Loe lahtiütlust',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Ainult katsetamiseks ja teadustööks. Sina vastutad mudelite eest, mida käitad.',
  'disclaimerNote.link': 'Lahtiütlus',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopeeri kood',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'See ei ole kaust.',
  'model.issue.notAFolder.hint': 'Vali kaust, mis sisaldab mudeli faile.',
  'model.issue.isAdapter.message': 'See kaust on adapter, mitte mudel.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Vali mudel, mille jaoks see tehti, ja lisa siis see kaust nupuga „{button}“.',
  'model.issue.noConfig.message': 'Selles kaustas pole loetavat faili config.json.',
  'model.issue.noConfig.hint': 'Mudeli kaustas peab kaalufailide kõrval olema config.json.',
  'model.issue.unsupportedArchitecture.message':
    'Installitud mootor ei suuda veel käitada arhitektuuri "{architecture}".',
  'model.issue.unsupportedArchitecture.hint':
    'Uuem mootor võib seda toetada. Kontrolli sätetes, kas värskendus on saadaval.',
  'model.issue.gguf.message': 'GGUF-mudeleid veel ei toetata.',
  'model.issue.gguf.hint': 'GGUF-i tugi llama.cpp kaudu on plaanis. Praegu vali MLX-mudel.',
  'model.issue.noWeights.message': 'Selles kaustas pole mudeli kaale.',
  'model.issue.noWeights.hint': 'Vali kaust, mis sisaldab .safetensors-faile ja faili config.json.',
  'model.issue.pytorch.message': 'See on PyTorchi mudel, mitte MLX-i teisendus.',
  'model.issue.pytorch.hint':
    'Teisenda see tööriistaga mlx_lm.convert või laadi alla mudeli MLX-versioon.',
  'model.issue.unreadableWeights.message': 'Faili {file} ei õnnestunud lugeda.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Allalaadimine võib olla poolik.',
  'model.issue.memoryTight.message':
    'See mudel vajab suuremat osa selle arvuti GPU-mälust ({size} / {limit}).',
  'model.issue.memoryTight.hint': 'Enne laadimist sulge teised rakendused ja hoia kontekst lühike.',
  'model.issue.memoryTooLarge.message':
    'See mudel on suurem kui selle arvuti GPU-mälu ({size} / {limit}).',
  'model.issue.memoryTooLarge.hint':
    'See töötab väga aeglaselt või selle laadimine nurjub. Väiksem kvantimine töötab paremini.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'See on PyTorchi (PEFT) adapter, mitte MLX-adapter.',
  'adapter.issue.pytorch.hint':
    'MLX-mudelid vajavad adapterit, mis on treenitud või teisendatud tööriistaga mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'See kaust ei ole MLX-adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Adapteri kaust sisaldab faile {weights} ja {config}.',
  'adapter.issue.unreadable': 'Adapterit ei õnnestunud lugeda.',
  'adapter.issue.wrongModel.message':
    'See adapter on tehtud teise mudeli jaoks, mitte mudeli {model} jaoks.',
  'adapter.issue.wrongModel.hint':
    'Adapteri muudetavast {total} kihist {missing} puudub selles mudelis.',
  'adapter.issue.wrongSize.message': 'See adapter ei sobi mudeliga {model}.',
  'adapter.issue.wrongSize.hint':
    'Adapteri muudetavast {total} kihist {different} on selles mudelis teise suurusega.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Mootorit ei õnnestunud installida.',
  'environment.error.installFailed.hint': 'Kontrolli internetiühendust ja proovi siis uuesti.',
  'environment.error.customPython.message':
    'Sinu valitud Pythoni keskkond ei saa MLX-mudeleid käitada.',
  'environment.error.customPython.hint':
    'Installi sinna mlx-lm või lülitu sätetes tagasi sisseehitatud mootorile.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Mootor pole veel seadistatud.',
  'engine.error.notSetUp.hint': 'Vii mootori seadistamine lõpule ja laadi mudel siis uuesti.',
  'engine.error.noFreePort': 'Sellest arvutist ei leitud vaba võrguporti.',
  'engine.error.portTaken.message':
    'Teine rakendus hakkas mudeli laadimise ajal kasutama porti {port}.',
  'engine.error.portTaken.hint': 'Laadi mudel uuesti või vali sätetes teine port.',
  'engine.error.unsupportedArchitecture.message':
    'Mootor ei suuda käitada arhitektuuri "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'Uuem mootor võib seda toetada. Kontrolli sätetes, kas värskendus on saadaval.',
  'engine.error.outOfMemory.message': 'Selle arvuti mälu sai mudeli laadimise ajal otsa.',
  'engine.error.outOfMemory.hint':
    'Sulge teised rakendused ja proovi uuesti või kasuta väiksemat mudelit.',
  'engine.error.missingFiles.message': 'Mudeli kaustast on faile puudu.',
  'engine.error.missingFiles.hint':
    'Kontrolli, kas allalaadimine jõudis lõpule, ja vali kaust siis uuesti.',
  'engine.error.unreadableModel.message': 'Mootor ei suutnud seda mudelit lugeda.',
  'engine.error.unreadableModel.hint':
    'See on teisendatud sellise ülesehitusega või sellise mootoriversiooni jaoks, millest see mootor aru ei saa.',
  'engine.error.loadFailed.message': 'Mudelit ei õnnestunud laadida.',
  'engine.error.loadFailed.hint': 'Üksikasjad näitavad, mida mootor teatas.',
  'engine.error.notAnswering.message': 'Mootor laadis mudeli, kuid ei hakanud vastama.',
  'engine.error.notAnswering.hint':
    'Laadi mudel uuesti. Kui see kordub, proovi sätetes teist porti.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Mootoril sai mälu otsa ja see seiskus.',
  'engine.error.crashedOutOfMemory.hint':
    'Laadi mudel uuesti lühema kontekstiga või sulge teised rakendused.',
  'engine.error.crashed.message': 'Mootor seiskus ootamatult.',
  'engine.error.crashed.hint': 'Jätkamiseks laadi mudel uuesti.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Ühtegi mudelit pole laaditud.',
  'chat.error.noModel.hint': 'Laadi kõigepealt mudel.',
  'chat.error.overContextLimit':
    'See vestlus vajab {needed} tokenit, kuid kontekstipiirang on {limit}. Alusta uut vestlust, lühenda sõnumit või suurenda kontekstipiirangut.',
  'chat.error.noAnswer.message': 'Mootor ei suutnud vastata.',
  'chat.error.noAnswer.hint': 'Üksikasjad näitavad, mida see teatas.',
  'chat.error.notResponding.message': 'Mootor lakkas reageerimast.',
  'chat.error.notResponding.hint': 'Jätkamiseks laadi mudel uuesti.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Värskenduste kontrollimine nurjus.',
  'updates.error.checkFailed.hint': 'Kontrolli internetiühendust ja proovi uuesti.',
  'updates.error.installFailed.message': 'Värskendust ei õnnestunud installida.',
  'updates.error.installFailed.hint': 'Selle asemel võid uue versiooni alla laadida GitHubist.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Seda kausta ei valitud selles rakenduses.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Vali Pythoni interpretaator',
  'dialog.choosePython.message': 'Vali sellise keskkonna python-fail, kuhu on installitud mlx-lm.',
  'dialog.choosePython.button': 'Kasuta seda Pythonit',
  'dialog.chooseModel.title': 'Vali mudeli kaust',
  'dialog.chooseModel.button': 'Vali mudel',
  'dialog.chooseAdapter.title': 'Vali adapteri kaust',
  'dialog.chooseAdapter.button': 'Vali adapter',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Teave rakenduse {app} kohta',
  'menu.app.settings': 'Sätted…',
  'menu.app.services': 'Teenused',
  'menu.app.hide': 'Peida {app}',
  'menu.app.hideOthers': 'Peida teised',
  'menu.app.showAll': 'Kuva kõik',
  'menu.app.quit': 'Välju rakendusest {app}',
  'menu.file.title': 'Fail',
  'menu.file.newChat': 'Uus vestlus',
  'menu.file.openModel': 'Ava mudel…',
  'menu.file.closeWindow': 'Sulge aken',
  'menu.edit.title': 'Redigeerimine',
  'menu.edit.undo': 'Võta tagasi',
  'menu.edit.redo': 'Tee uuesti',
  'menu.edit.cut': 'Lõika',
  'menu.edit.copy': 'Kopeeri',
  'menu.edit.paste': 'Kleebi',
  'menu.edit.selectAll': 'Vali kõik',
  'menu.view.title': 'Vaade',
  'menu.view.toggleSidebar': 'Kuva/peida külgriba',
  'menu.view.toggleModelPanel': 'Kuva/peida mudelipaneel',
  'menu.view.actualSize': 'Tegelik suurus',
  'menu.view.zoomIn': 'Suurenda',
  'menu.view.zoomOut': 'Vähenda',
  'menu.view.toggleFullScreen': 'Täisekraan sisse/välja',
  'menu.window.title': 'Aken',
  'menu.window.minimize': 'Minimeeri',
  'menu.window.zoom': 'Suumi',
  'menu.window.bringAllToFront': 'Too kõik ette',
  'menu.help.title': 'Abi',
  'menu.help.disclaimer': 'Lahtiütlus',
  'menu.help.github': '{app} GitHubis',
  'menu.help.reportProblem': 'Teata probleemist',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimaalne',
  'reasoning.effort.low': 'Madal',
  'reasoning.effort.medium': 'Keskmine',
  'reasoning.effort.high': 'Kõrge',
  'reasoning.effort.xhigh': 'Väga kõrge',
  'reasoning.effort.max': 'Maksimaalne',
}
