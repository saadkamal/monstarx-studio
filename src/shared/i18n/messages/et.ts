import type { Messages } from '..'

/** Estonian. */
export const et: Messages = {
  'router.review': 'Lase teisel mudelil hinnata',
  'router.reviewPrompt': 'Vaata see vastus üle. Too välja võimalikud vead ja soovita parandusi.',
  'router.needKey': 'Ühenda oma OpenRouteri API-võti',
  'router.getKey': 'Hangi API-võti',
  'router.notice':
    'Sinu sõnumid ja manused saadetakse OpenRouterile ja mudeli pakkujale. Kehtivad sinu OpenRouteri hinnad.',
  'router.search': 'Otsi mudeli või pakkuja järgi',
  'router.free': 'Tasuta',
  'router.noMatches': 'Ükski mudel ei vasta filtritele.',
  'router.compare': 'Võrdle kohaliku mudeliga',
  'router.chooseLocal': 'Võrdlemiseks laadi kohalik mudel.',
  'router.loadLocal': 'Võrdluse jätkamiseks laadi {model}.',
  'router.pairedHint':
    'Mõlemad mudelid vastavad igale sõnumile. Jätkuküsimuste puhul näeb kumbki ainult oma varasemaid vastuseid.',
  'router.follow': 'Jätka selle mudeliga',
  'router.context': '{count} kontekstitokenit',
  'router.rates': '{input} sisend · {output} väljund miljoni tokeni kohta',
  'router.catalogError': 'OpenRouter ei saanud sinu mudeleid loetleda.',
  'router.keyStorage': 'Turvaline võtmehoidla pole selles arvutis saadaval.',
  'router.unavailable': 'Sellel võtmel pole enam mudelile juurdepääsu.',
  'router.interrupted': 'Pakkuja katkestas vastuse.',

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
  'welcomeStore.title': 'Tere tulemast rakendusse MonstarX Studio',
  'welcomeStore.intro': 'Võimsad tehisintellekti mudelid otse sinu arvutis.',
  'welcomeStore.pointOffline':
    'Töötab võrguühenduseta. Lennukis, rongis, kõikjal: kui mudel on sinu arvutis, pole internetiühendust enam vaja.',
  'welcomeStore.pointFree': 'Kohalik vestlus on tasuta, kontot ega tokenitasu pole vaja.',
  'welcomeStore.pointPrivate':
    'Kohalikus vestluses jäävad sinu sõnumid ja failid sellesse arvutisse.',
  'welcomeStore.pointCareful':
    'Nagu igasugune tehisintellekt, võivad ka mudelid eksida, seega kontrolli kõike olulist. Vastusest saad teatada otse rakenduses.',
  'welcomeStore.start': 'Alusta',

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
  'common.memoryInUse': 'Kasutab {size} mälu',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Selles arvutis veel mitte',
  'unsupported.body':
    "MonstarX Studio käitab mudeleid Apple'i kiibiga Macis MLX-i abil ja Windowsis llama.cpp abil. Selles arvutis ei saa see mudeleid käitada.",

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Valmis · arvutis {host}',
  'topBar.modelLoading': 'Laaditakse mudelit {model}',
  'topBar.modelFailed': 'Mudeli {model} laadimine nurjus',
  'topBar.noModel': 'Mudelit pole laaditud',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Valmis, kui sina oled',
  'conversation.emptyBody': 'Mudel {model} on laaditud ja töötab täielikult selles arvutis.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    'Mudel {model} töötab arvutis {host}. Sinu sõnumid saadetakse sinna võrgu kaudu.',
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
  'report.open': 'Teata sellest vastusest',
  'report.title': 'Teata sellest vastusest',
  'report.intro':
    'Kui mõni vastus on kahjulik või solvav, anna meile palun teada. Sinu e-posti rakenduses avaneb raport aadressile {email} ja midagi ei saadeta enne, kui sa selle ise saadad.',
  'report.contents':
    'Raport sisaldab vastust, mudeli nime ja rakenduse versiooni. Sinu sõnum jäetakse välja; lisa see, kui sellest on abi.',
  'report.prompt': 'Mis selle vastusega valesti oli?',
  'report.send': 'Ava e-kiri',
  'report.copy': 'Kopeeri raport',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Manustatud failid võtavad umbes {count} tokenit.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Manusta failid',
  'composer.dropFiles': 'Lase failid lahti, et need manustada',
  'composer.removeFile': 'Eemalda {name}',
  'composer.readingFile': 'Lugemine…',
  'composer.dismissProblems': 'Sulge',
  'composer.imagesNotRead': 'See mudel ei suuda pilte lugeda. Sõnumi saatmiseks eemalda need.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Umbes {count} tokenit',
  'attachment.viewImage': 'Vaata pilti {name}',
  'attachment.viewText': 'Kuva failist {name} loetud tekst',
  'attachment.textNote': 'See on tekst, mille mudel failist loeb.',
  'attachment.problem.unsupported':
    'Faili {name} ei saa manustada. Saad manustada teksti- ja koodifaile, PDF-e, Wordi, Exceli, PowerPointi ja OpenDocumenti faile ning pilte.',
  'attachment.problem.convertFirst':
    "Fail {name} on vanemas või Apple'i vormingus. Selle manustamiseks salvesta see PDF-ina või uuema Wordi, Exceli või PowerPointi failina.",
  'attachment.problem.imageFormat':
    'Fail {name} on pildivormingus, mida siin lugeda ei saa. Manusta selle asemel PNG-, JPEG-, WebP- või GIF-fail.',
  'attachment.problem.imagesUnsupported':
    'Fail {name} on pilt, kuid see mudel ei suuda pilte lugeda.',
  'attachment.problem.tooLarge': 'Fail {name} on manustamiseks liiga suur.',
  'attachment.problem.tooLong': 'Failis {name} on rohkem teksti, kui mudel suudab korraga lugeda.',
  'attachment.problem.noText':
    'Failis {name} pole loetavat teksti. Skannitud dokument koosneb ainult lehekülgede piltidest.',
  'attachment.problem.locked':
    'Fail {name} on parooliga kaitstud. Selle manustamiseks salvesta koopia ilma paroolita.',
  'attachment.problem.unreadable': 'Faili {name} ei õnnestunud lugeda. See võib olla vigane.',
  'attachment.problem.tooMany': 'Ühele sõnumile saab manustada kuni {count} faili.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Ütle tere ja tutvusta end ühe lühikese lausega.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Vali mudel',
  'chooser.intro':
    'Laadi allolevast loendist mudel alla või ava selles arvutis oleva MLX-mudeli kaust. Enne laadimist saad lisada adapteri.',
  'chooser.chooseFolder': 'Vali mudeli kaust',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Laadi allolevast loendist mudel alla või ava selles arvutis olev GGUF-mudeli fail. Enne laadimist saad lisada adapteri.',
  'chooser.chooseFile': 'Vali GGUF-fail',
  'chooser.loadedNow': 'Praegu laaditud',
  'chooser.inMemory': '{size} mälus',
  'chooser.unload': 'Eemalda mälust',
  'chooser.connect': 'Ühenda serveriga',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Arvutis {host}',
  'chooser.disconnect': 'Katkesta ühendus',

  // Connecting to a model on another computer.
  'connect.title': 'Ühenda serveriga',
  'connect.intro':
    'Vestle mudeliga, mis töötab teises arvutis. Sobib teine MonstarX Studio, mis jagab oma mudelit, LM Studio, Ollama või mis tahes server, millel on OpenAI-ga ühilduv API.',
  'connect.found': 'Selles võrgus',
  'connect.search': 'Otsi võrgust',
  'connect.searching': 'Otsimine…',
  'connect.looking': 'Otsitakse…',
  'connect.nothingFound':
    'Veel pole midagi leitud. Mudelit jagavad MonstarX Studio rakendused ilmuvad siia automaatselt. LM Studio ja Ollama leidmiseks teistes arvutites otsi võrgust.',
  'connect.thisComputer': 'See arvuti',
  'connect.address': 'Aadress',
  'connect.addressPlaceholder': '192.168.1.20 või studio.local:8090',
  'connect.key': 'Juurdepääsuvõti',
  'connect.keyPlaceholder': 'Kui serveril on võti',
  'connect.connect': 'Ühenda',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Serverid',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} arvutis {host}',
  'connect.use': 'Kasuta',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-ga ühilduv server',

  'connections.title': 'Jagatud selles võrgus',
  'connections.none': 'Ühtegi arvutit pole ühendatud',
  'connections.one': '1 arvuti on ühendatud',
  'connections.many': '{count} arvutit on ühendatud',
  'connections.replying': 'Koostatakse vastust',
  'connections.present': 'Ühendatud',
  'connections.activeNow': 'Praegu aktiivne',
  'connections.lastSeen': 'Viimane päring {time}',
  'connections.computerReplying': '{computer} (koostatakse vastust)',
  'connections.hint':
    'Teised arvutid ühenduvad selle aadressi ja sätetes oleva juurdepääsuvõtmega.',
  'connections.settings': 'Jagamise sätted',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Sinu mudelid',
  'chooser.deleteModel': 'Kustuta mudel',
  'chooser.confirmDelete': 'Kustuta',
  'chooser.removeFromList': 'Eemalda loendist',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Laadi mudel alla',
  'download.button': 'Laadi alla',
  'download.open': 'Ava',
  'download.resume': 'Jätka',
  'download.retry': 'Proovi uuesti',
  'download.cancel': 'Loobu allalaadimisest',
  // Shown while another download runs first.
  'download.waiting': 'Ootel',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'jäänud {time}',
  'download.paused': 'Peatatud {percent} juures',
  'download.showMore': 'Kuva veel {count}, mis vajavad rohkem mälu, kui selles arvutis on',
  'download.showLess': 'Peida mudelid, mis vajavad rohkem mälu',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Allalaadimised salvestatakse kausta {folder}.',
  'download.changeFolder': 'Muuda',
  'download.changeFolderBusy': 'Kausta saab muuta, kui allalaadimised on lõppenud.',
  'download.sourceLink': "Ava algne mudel Hugging Face'is",
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Kuva üksikasjad',
  'download.hideDetails': 'Peida üksikasjad',
  'download.madeBy': 'Arendaja',
  'download.released': 'Avaldatud',
  'download.parameters': 'Parameetrid',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} aktiivset',
  'download.license': 'Litsents',
  'download.original': 'Algne mudel',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Allalaadimise allikas',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Igapäevane',
  'download.strength.reasoning': 'Arutlemine',
  'download.strength.coding': 'Programmeerimine',
  'download.strength.lightweight': 'Väike ja kiire',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Kõik mudelid',
  'modelReview.showInFolder': 'Kuva kaustas',
  'modelReview.format': 'Vorming',
  'modelReview.architecture': 'Arhitektuur',
  'modelReview.size': 'Suurus',
  'modelReview.fits': 'Mahub mällu',
  'modelReview.tightFit': 'Mahub napilt mällu',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Osaliselt protsessoril',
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
  'modelReview.engineSetup':
    'See mudel töötab uuema mootoriversiooniga, mis installitakse mudeli esimesel laadimisel. Installimine võtab mõne minuti ja toimub ainult üks kord.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Mällu laaditakse {size}',
  'modelLoading.engineSetup': 'Installitakse mootoriversioon, mida see mudel vajab',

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
  'modelPanel.disconnect': 'Katkesta ühendus',
  'modelPanel.thinking': 'Mõtlemine',
  'modelPanel.thinkingHint': 'Laseb mudelil enne vastamist arutleda. Aeglasem, sageli parem.',
  'modelPanel.thinkingOn': 'Sees',
  'memorySaver.label': 'Mälusääst',
  'memorySaver.compact': 'Väiksemad partiid',
  'memorySaver.compactHint':
    'Väiksemad partiid vajavad vähem ajutist mälu. Kogu mudel jääb mällu ja vastamine võib võtta kauem aega.',
  'memorySaver.hint':
    'Kasutab SSD-d, et mudel võtaks mälust vaid nii palju. Mudel on sama, kuid vastused on aeglasemad. Rohkema mäluga on vastused kiiremad.',
  'memorySaver.imagesHint': 'Pildid vajavad 10 GB.',
  'memorySaver.draftHint': 'Esimesel korral laaditakse alla {size}.',
  'memorySaver.dense':
    '5 GB, 10 GB ja 15 GB valikud vajavad ekspertide segu (mixture-of-experts) mudelit, mis kasutab iga sõna jaoks vaid osa oma kaaludest.',
  'memorySaver.incompatible':
    '5 GB, 10 GB ja 15 GB valikud nõuavad ühilduvat MLX-mudelit ilma adapterita.',
  'memorySaver.draft': 'Mustandmudeli ettevalmistamine…',
  'modelPanel.thinkingOff': 'Väljas',
  'modelPanel.context': 'Kontekst',
  'modelPanel.contextHint':
    'Kui suurt osa vestlusest mudel korraga näeb. Suurem kontekst kasutab rohkem mälu.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Mudel laaditi {loaded} tokeniga. Pikema konteksti kasutamiseks laadi see uuesti.',
  'modelPanel.reload': 'Laadi uuesti',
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
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'See mudel töötab teises arvutis. Sinu sõnumid ja failid saadetakse sinna võrgu kaudu.',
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
  'engineSetup.installingIntroShipped': 'See võtab hetke, kuid ainult esimesel korral.',
  'engineSetup.stepTools': 'Installiprogrammi allalaadimine',
  'engineSetup.stepPython': 'Pythoni installimine',
  'engineSetup.stepEngine': 'MLX-mootori installimine',
  'engineSetup.stepVerify': 'Toimimise kontrollimine',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio käitab mudeleid llama.cpp abil. Seadistamise käigus laaditakse selle arvuti graafikakaardile sobiv variant alla rakenduse enda kausta. Midagi muud selles arvutis ei muutu.',
  'engineSetup.installingIntroLlama': 'See võtab minuti või kaks ja seda tehakse ainult üks kord.',
  'engineSetup.stepDownload': 'llama.cpp allalaadimine',
  'engineSetup.stepGraphics': 'Graafikakaardi kontrollimine',

  // Settings.
  'settings.title': 'Sätted',
  'settings.appearance': 'Välimus',
  'settings.themeSystem': 'Süsteem',
  'settings.themeLight': 'Hele',
  'settings.themeDark': 'Tume',
  'settings.apiPort': 'Kohaliku API port',
  'settings.apiPortHint':
    'Teised rakendused pääsevad laaditud mudelile ligi aadressil {url}. Muudatus rakendub järgmisel mudeli laadimisel.',
  'settings.share': 'Jaga selles võrgus',
  'settings.shareHint':
    'Laseb selle võrgu teistel arvutitel siin laaditud mudeliga vestelda, kui neil on juurdepääsuvõti. macOS võib ühe korra küsida, kas MonstarX Studio tohib sissetulevaid ühendusi vastu võtta.',
  'settings.shareAddress': 'Aadress',
  'settings.shareKey': 'Juurdepääsuvõti',
  'settings.shareNewKey': 'Uus võti',
  'settings.shareKeyHint':
    'Sisesta aadress ja võti teise arvuti MonstarX Studio rakendusse või mis tahes rakendusse, mis kasutab OpenAI API-t. Uue võtme loomisel kaotavad kõik vana võtmega arvutid juurdepääsu.',
  'settings.shareConnected': 'Ühendatud',
  'settings.engine': 'Mootor',
  'settings.engineManaged': 'Rakendus on selle installinud ja haldab seda.',
  'settings.engineShipped': 'Sisaldub rakenduses.',
  'settings.engineCustom': 'Sinu keskkond: {path}',
  'settings.engineInstalling': 'Installimine…',
  'settings.engineMissing': 'Pole veel installitud.',
  'settings.engineSetUp': 'Seadista mootor',
  'settings.engineReinstall': 'Installi uuesti',
  'settings.engineUseBuiltIn': 'Kasuta sisseehitatud mootorit',
  'settings.engineUseOwnPython': 'Kasuta oma Pythonit',
  'settings.engineChooseAnotherPython': 'Vali teine Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Graafikakaarti ei leitud: mudelid töötavad protsessoril.',
  'settings.engineProcessorChosen':
    'Mudelid töötavad protsessoril, nagu allpool jaotises Graafika määratud.',
  'settings.engineCheckAgain': 'Kontrolli uuesti',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Graafika',
  'settings.graphicsHint':
    'llama.cpp on olemas eri variantides, iga graafikakaardi tüübi jaoks oma. „Automaatne“ valib kiireima, mida see arvuti kasutada saab. Muutmisel laaditakse valitud variant alla.',
  'settings.graphicsHintShipped':
    '„Automaatne“ käitab mudeleid graafikakaardil, kui see on olemas. „Ainult protsessor“ hoiab need sellest eemal.',
  'settings.graphicsAuto': 'Automaatne',
  'settings.graphicsCpu': 'Ainult protsessor',
  'settings.modelsFolder': 'Mudelite kaust',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Allalaaditud mudelid salvestatakse kausta {folder}.',
  'settings.greeting': 'Ütle tere, kui mudel on laaditud',
  'settings.greetingHint':
    'Mudel tervitab sind laadimise lõppedes. See soojendab ühtlasi mudelit, nii et sinu esimene sõnum saab kiire vastuse.',
  'settings.updates': 'Värskendused',
  'settings.updatesDisabled': 'Väljas, kui rakendus töötab lähtekoodist.',
  'settings.updatesAppStore': 'App Store hoiab MonstarX Studio ajakohasena.',
  'settings.updatesMicrosoftStore': 'Microsoft Store hoiab MonstarX Studio ajakohasena.',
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
  'settings.advanced': 'Täpsemad sätted',
  'settings.menuBar': 'Kuva menüüribal',
  'settings.menuBarHint':
    'Menüüribal näed laaditud mudelit, kui palju mälu see kasutab ja kes on ühendatud, ning saad mudeli sealt mälust eemaldada. Kui akna sulged, jääb MonstarX Studio sinna tööle.',
  'settings.tray': 'Kuva süsteemisalves',
  'settings.trayHint':
    'Süsteemisalves näed laaditud mudelit, kui palju mälu see kasutab ja kes on ühendatud, ning saad mudeli sealt mälust eemaldada. Kui akna sulged, jääb MonstarX Studio sinna tööle.',
  'settings.openAtLogin': 'Ava sisselogimisel',
  'settings.openAtLoginHint': 'Käivitab MonstarX Studio, kui logid selles arvutis sisse.',
  'settings.openAtLoginFromSource': 'Saadaval installitud rakenduses.',
  'settings.openAtLoginApproval':
    'Oodatakse sinu luba. Lülita MonstarX Studio sisse jaotises Süsteemisätted › Üldine › Sisselogimisüksused.',
  'settings.openLoginItems': 'Ava sisselogimisüksused',
  'settings.openAtLoginInSystem':
    'Windows käivitab MonstarX Studio sisselogimisel, kui oled selle sisse lülitanud jaotises Sätted › Rakendused › Käivitus.',
  'settings.openStartupApps': 'Ava käivitussätted',
  'settings.startInMenuBar': 'Käivita menüüribal',
  'settings.startInMenuBarHint':
    'Sisselogimisel käivitub MonstarX Studio ilma aknata. Ava aken menüüribalt, kui seda vajad.',
  'settings.startInTray': 'Käivita süsteemisalves',
  'settings.startInTrayHint':
    'Sisselogimisel käivitub MonstarX Studio ilma aknata. Ava aken süsteemisalvest, kui seda vajad.',
  'settings.startupModel': 'Laadi mudel käivitamisel',
  'settings.startupModelHint':
    'MonstarX Studio laadib igal käivitamisel selle mudeli koos salvestatud sätetega, et see oleks valmis sinu, teiste rakenduste ja teiste arvutite jaoks.',
  'settings.startupModelNone': 'Puudub',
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
  'about.privacy': 'Privaatsus',
  'about.privacyValue': 'Andmeid ei koguta',
  'about.privacyPolicy': 'Privaatsuspoliitika',
  'about.responsibility':
    'Mõeldud ainult katsetamiseks ja teadustööks. Sina vastutad mudelite eest, mida käitad, ja selle eest, mida nendega teed.',
  'about.readDisclaimer': 'Loe lahtiütlust',
  'about.responsibilityStore':
    'Mudelid töötavad sinu arvutis ja võivad eksida. Sina valid, milliseid mudeleid käitad, ning sina vastutad selle eest, kuidas nende vastuseid kasutad.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Ainult katsetamiseks ja teadustööks. Sina vastutad mudelite eest, mida käitad.',
  'disclaimerNote.link': 'Lahtiütlus',
  'disclaimerNote.textStore': 'Mudelid võivad eksida. Kontrolli kõike olulist.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopeeri kood',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Seda mudelit pole enam seal.',
  'model.issue.missing.hint':
    'See on teisaldatud või kustutatud või asub kettal, mis pole ühendatud.',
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
  'model.issue.gguf.message': 'GGUF-mudelid ei tööta Macis veel.',
  'model.issue.gguf.hint':
    'Need töötavad MonstarX Studio Windowsi versioonis. Macis vali MLX-mudel.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'See ei ole GGUF-mudel.',
  'model.issue.notGguf.hint': '{reason} Vali .gguf-fail.',
  'model.issue.chooseGguf.hint': 'Vali mudeli .gguf-fail.',
  'model.issue.ggufFolder.message': 'Selles kaustas on GGUF-failid. Ava selle asemel üks neist.',
  'model.issue.ggufIsAdapter.message': 'See fail on adapter, mitte mudel.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Vali mudel, mille jaoks see tehti, ja lisa siis see fail nupuga „{button}“.',
  'model.issue.ggufIsProjector.message': 'See fail on mudeli pildiosa, mitte mudel ise.',
  'model.issue.ggufIsProjector.hint':
    'Vali mudeli peamine .gguf-fail. Rakendus leiab selle faili sealt kõrvalt ja kasutab seda piltide jaoks.',
  'model.issue.ggufNotFirstPart.message': 'See on üks osa mitmeks failiks jagatud mudelist.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Vali esimene osa, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Selle mudeli üks osa on puudu: {file}.',
  'model.issue.ggufPartMissing.hint':
    'See mudel koosneb {parts} failist. Hoia need kõik samas kaustas.',
  'model.issue.mlxNeedsMac.message': 'See on MLX-mudel, mis töötab ainult Macis.',
  'model.issue.mlxNeedsMac.hint': 'Laadi alla mudeli GGUF-versioon ja vali selle .gguf-fail.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'See mudel vajab suuremat osa selle arvuti mälust ({size} / {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'See mudel on suurem kui selle arvuti mälu ({size} / {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'See mudel on suurem kui graafikakaardi mälu ({size} / {limit}).',
  'model.issue.memoryPartial.hint':
    'Osa sellest töötab protsessoril, mis on aeglasem. Väiksem kvantimine töötab kiiremini.',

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
  'adapter.issue.notGgufAdapter.message': 'See fail ei ole GGUF-adapter.',
  'adapter.issue.notGgufAdapter.hint':
    'GGUF-mudel vajab GGUF-vormingusse teisendatud LoRA-adapterit, näiteks tööriistaga convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'See on tehtud arhitektuuri {adapter} jaoks, aga selle mudeli arhitektuur on {model}.',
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Selle mudeli kõrval olev pildifail ei sobi sellega.',
  'engine.error.projector.hint':
    'Asenda mudeli kaustas olev mmproj-fail selle mudeli jaoks tehtud failiga või eemalda see, et laadida mudel ilma piltideta.',
  'engine.error.adapter.message': 'Adapter ei sobi selle mudeliga.',
  'engine.error.adapter.hint': 'Vali adapter, mis on tehtud selle mudeli jaoks.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Allalaadimine katkes.',
  'library.error.network.hint':
    'Kontrolli internetiühendust ja klõpsa siis nuppu „Proovi uuesti“. Allalaadimine jätkub sealt, kus see katkes.',
  'library.error.damaged.message': 'Üks allalaaditud fail oli vigane.',
  'library.error.damaged.hint': 'Klõpsa nuppu „Proovi uuesti“, et fail veel kord alla laadida.',
  'library.error.unavailable.message': 'Hugging Face ei paku seda mudelit enam.',
  'library.error.unavailable.hint':
    'See võib olla teisaldatud või privaatseks muudetud. Rakenduse uuemas versioonis võib see taas loendis olla.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Vaba ruumi pole piisavalt.',
  'library.error.diskFull.hint':
    'Allalaadimiseks on vaja veel {size} ja vaba on {free}. Vabasta ruumi või vali teine mudelite kaust ja klõpsa siis nuppu „Proovi uuesti“.',
  'library.error.diskFullNow.hint':
    'Ketas sai allalaadimise ajal täis. Vabasta ruumi ja klõpsa siis nuppu „Proovi uuesti“.',
  'library.error.folder.message': 'Mudelite kausta ei saa faile kirjutada.',
  'library.error.folder.hint': 'Vali teine mudelite kaust ja klõpsa siis nuppu „Proovi uuesti“.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Mudelite kaustas on juba sama nimega kaust.',
  'library.error.exists.hint':
    'Teisalda kaust {folder} või nimeta see ümber ja klõpsa siis nuppu „Proovi uuesti“.',
  'library.error.notInFolder': 'Siin saab kustutada ainult mudelite kaustas olevaid mudeleid.',
  'library.error.inUse': 'See mudel on laaditud. Eemalda see mälust, enne kui selle kustutad.',
  'library.error.busy': 'Enne mudelite kausta muutmist oota, kuni allalaadimised on lõppenud.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Sisesta aadress, näiteks 192.168.1.20 või studio.local:8090.',
  'network.error.unreachable':
    'Aadressilt {address} vastust ei tulnud. Kontrolli aadressi ja veendu, et teine arvuti on sisse lülitatud, selles võrgus ja jagab mudelit.',
  'network.error.keyNeeded': 'See server nõuab juurdepääsuvõtit.',
  'network.error.keyRefused': 'Server ei aktsepteerinud juurdepääsuvõtit.',
  'network.error.notModelServer': 'Aadressil {address} vastas miski, kuid see ei ole mudeliserver.',
  'network.error.noModels': 'Selles serveris pole mudeleid, millega vestelda.',
  'network.error.modelGone': 'Server ei paku seda mudelit enam.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': 'Arvuti {host} lakkas vastamast.',
  'network.error.lostHint':
    'Kontrolli, kas teine arvuti on sisse lülitatud ja selles võrgus, ning proovi siis uuesti.',
  'network.error.shareFailed': 'Jagamist ei õnnestunud pordis {port} käivitada.',
  'network.error.shareFailedHint':
    'Võib-olla kasutab seda porti mõni teine rakendus. Sulge see ning lülita siis jagamine välja ja uuesti sisse.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Seda kausta ei valitud selles rakenduses.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Vali Pythoni interpretaator',
  'dialog.choosePython.message': 'Vali sellise keskkonna python-fail, kuhu on installitud mlx-lm.',
  'dialog.choosePython.button': 'Kasuta seda Pythonit',
  'dialog.chooseModel.title': 'Vali mudeli kaust',
  'dialog.chooseModel.button': 'Vali mudel',
  'dialog.chooseGguf.title': 'Vali GGUF-mudeli fail',
  'dialog.chooseAdapter.title': 'Vali adapteri kaust',
  'dialog.chooseGgufAdapter.title': 'Vali GGUF-adapteri fail',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF-mudelid',
  'dialog.chooseAdapter.button': 'Vali adapter',
  'dialog.chooseModelsFolder.title': 'Vali, kuhu allalaaditud mudelid salvestada',
  'dialog.chooseModelsFolder.button': 'Kasuta seda kausta',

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

  'tray.unload': 'Eemalda mudel mälust',
  'tray.stopLoading': 'Katkesta laadimine',
  'tray.load': 'Laadi mudel',
  'tray.noModels': 'Mudeleid pole veel',
  'tray.allModels': 'Kõik mudelid…',
  'tray.share': 'Jaga selles võrgus',
  'tray.open': 'Ava {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimaalne',
  'reasoning.effort.low': 'Madal',
  'reasoning.effort.medium': 'Keskmine',
  'reasoning.effort.high': 'Kõrge',
  'reasoning.effort.xhigh': 'Väga kõrge',
  'reasoning.effort.max': 'Maksimaalne',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Lase mudelil töö ära teha',
  'agent.menuBody':
    'Sinu valitud kaustas loeb, kirjutab ja korrastab see faile, käivitab käske ning kasutab sinu liidestusi.',
  'agent.chooseFolder': 'Vali kaust…',
  'agent.newFolder': 'Alusta tühja kaustaga',
  'agent.recentFolders': 'Hiljutised kaustad',
  'agent.connectors': 'Liidestused…',
  'agent.turnOff': 'Lülita välja',
  'agent.noTools':
    'Mudel {model} ei saa tööriistu kasutada ega seega agendina töötada. Vali mudel, mis seda suudab.',
  'agent.mode.label': 'Millal agent küsib',
  'agent.mode.ask': 'Küsi enne',
  'agent.mode.askHint': 'Näed iga muudatust ja käsku ette ning midagi ei juhtu ilma sinu loata.',
  'agent.mode.auto': 'Tööta iseseisvalt',
  'agent.mode.autoHint':
    'Agent muudab kaustas faile ja käivitab käske küsimata. Kõige jaoks, mis ulatub kaustast kaugemale, küsib see luba.',
  'agent.mode.autoHintCommands':
    'Agent muudab kaustas faile küsimata. Enne iga käsku küsib see luba.',
  'agent.empty.title': 'Mida on vaja teha?',
  'agent.empty.body':
    'Mudel {model} töötab kaustas „{folder}“. Näed iga sammu ja saad muudatused tagasi võtta.',
  'agent.empty.context':
    'Sellel mudelil on praegu ruumi {count} tokeni jaoks. Agent töötab paremini, kui ruumi on rohkem.',
  'agent.empty.raise': 'Kasuta {count}',
  'agent.sentTo': 'Kaustast loetu saadetakse serverisse {place}, kus see mudel töötab.',
  'agent.placeholder': 'Kirjelda ülesannet',
  'agent.contextHint':
    'Kasutusel on {used}/{limit} tokenit. Kui vestlus kasvab kontekstist suuremaks, tehakse selle vanematest osadest kokkuvõte.',
  'agent.step.read': 'Lugemine',
  'agent.step.list': 'Kausta sisu',
  'agent.step.search': 'Otsing',
  'agent.step.write': 'Kirjutamine',
  'agent.step.edit': 'Muutmine',
  'agent.step.move': 'Teisaldamine',
  'agent.step.delete': 'Kustutamine',
  'agent.step.folder': 'Uus kaust',
  'agent.step.sum': 'Arvutus',
  'agent.step.command': 'Käivitamine',
  'agent.status.preparing': 'Kirjutamisel',
  'agent.status.asking': 'Ootab sind',
  'agent.status.running': 'Töötab',
  'agent.status.done': 'Valmis',
  'agent.status.failed': 'Nurjus',
  'agent.status.refused': 'Pole lubatud',
  'agent.status.stopped': 'Peatatud',
  'agent.step.noOutput': 'Väljund puudub',
  'agent.step.notShown': 'Sisu ei kuvata: see pole tekst või on liiga suur.',
  'agent.writing': 'Kirjutatakse järgmist sammu, {count} tokenit',
  'agent.compacted': 'Ruumi vabastamiseks tehti selle vestluse vanematest osadest kokkuvõte.',
  'agent.ask.change': 'Kas lubada see muudatus?',
  'agent.ask.command': 'Kas käivitada see käsk?',
  'agent.ask.connector': 'Kas kasutada liidestust {connector}?',
  'agent.ask.reachFolder':
    'See saab muuta faile ainult selles kaustas ja sellel pole juurdepääsu internetile.',
  'agent.ask.reachInternet': 'See kasutab internetti ja saab muuta faile ainult selles kaustas.',
  'agent.ask.reachAll': 'See pääseb selles arvutis ligi kõigele, millele sinagi.',
  'agent.ask.gitHook':
    'Git käivitab selle faili ise, näiteks kui teed commit’i. Luba see ainult siis, kui tead, mida see teeb.',
  'agent.ask.allow': 'Luba',
  'agent.ask.always': 'Alati selles vestluses',
  'agent.ask.alwaysChanges': 'Lubab selle vestluse lõpuni kõik failimuudatused selles kaustas',
  'agent.ask.alwaysCommands':
    'Lubab selle vestluse lõpuni kõik käsud, mis ei ulatu sellest käsust kaugemale',
  'agent.ask.alwaysThis': 'Lubab selle vestluse lõpuni täpselt sama toimingu',
  'agent.ask.alwaysTool':
    'Lubab selle vestluse lõpuni seda tööriista, mida iganes sellelt ka ei palutaks',
  'agent.ask.no': 'Ära luba',
  'agent.changed': 'Muudetud faile: {count}',
  'agent.undo': 'Võta tagasi',
  'agent.undone': 'Muudatused on tagasi võetud',
  'agent.undoSkipped': 'Jäeti taastamata, sest neid on vahepeal muudetud: {files}',
  'agent.replaced.trash': 'Varasem seis on prügikastis: {name}',
  'agent.replaced.recycleBin': 'Varasem seis on prügikastis: {name}',
  'agent.replaced.folder': 'Varasem seis on nüüd kaustas {name}',
  'agent.undoPartial':
    'Mõnest failist ei saanud koopiat säilitada, seega ei saa kõike tagasi võtta.',
  'agent.undoFirst': 'Võta enne tagasi selle vastusega tehtud muudatused või kirjuta uus sõnum.',
  'agent.notify.asking': 'Agent vajab sinu luba',
  'agent.notify.done': 'Agent on töö lõpetanud',
  'agent.error.folderTooWide':
    'Agent ei saa selles kaustas töötada, sest seal on süsteemifailid, võtmed või kõik sinu failid. Vali kaust, kus on ainult see, mida agent vajab.',
  'agent.error.folderGone': 'Seda kausta enam pole: {folder}',
  'agent.error.busy': 'Agent töötab selles vestluses veel.',
  'agent.error.nothingToUndo': 'Pole enam midagi tagasi võtta.',
  'agent.undoneFolder': 'Tagasi võetud muudatused {time}',
  'agent.error.ended': 'Agent seiskus ootamatult. Jätkamiseks saada sõnum.',
  'dialog.chooseAgentFolder.title': 'Vali kaust, kus agent töötab',
  'dialog.startProgram.title': 'Kas käivitada see programm agendi jaoks?',
  'dialog.startProgram.body':
    'See käivitub iga kord, kui agent töötab, ja saab selles arvutis teha kõike, mida sinagi. Jätka ainult siis, kui tead, mis see on.',
  'dialog.startProgram.button': 'Käivita',
  'connectors.title': 'Liidestused',
  'connectors.hint':
    'Teenused ja programmid, mis annavad agendile rohkem tööriistu, näiteks märkmete, kalendri või koodihoidla jaoks. Sobib kõik, mis toetab MCP-d (Model Context Protocol).',
  'connectors.add': 'Lisa…',
  'connectors.tools': 'Tööriistu: {count}',
  'connectors.connecting': 'Ühendamine…',
  'connectors.needsSignIn': 'Pead sisse logima.',
  'connectors.signIn': 'Logi sisse…',
  'connectors.finishInBrowser': 'Vii sisselogimine brauseris lõpule.',
  'connectors.check': 'Kontrolli uuesti',
  'connectors.edit': 'Muuda liidestust {name}',
  'connectors.remove': 'Eemalda',
  'connectors.addTitle': 'Lisa liidestus',
  'connectors.editTitle': 'Muuda liidestust',
  'connectors.name': 'Nimi',
  'connectors.kind': 'Tüüp',
  'connectors.web': 'Veebiteenus',
  'connectors.program': 'Programm selles arvutis',
  'connectors.address': 'Aadress',
  'connectors.command': 'Käsk',
  'connectors.commandHint': 'Nii, nagu sisestaksid selle terminalis.',
  'connectors.keys': 'Võtmed',
  'connectors.keysHintWeb':
    'Ainult siis, kui teenus neid nõuab. Need saadetakse päistena ja salvestatakse krüptitult. Oma sisselogimisega teenus avaneb selle asemel brauseris.',
  'connectors.keysHintProgram':
    'Ainult siis, kui programm neid nõuab. Need antakse programmile keskkonnamuutujatena ja salvestatakse krüptitult.',
  'connectors.addKey': 'Lisa võti',
  'connectors.keyName': 'Võtme nimi',
  'connectors.keyValue': 'Väärtus',
  'connectors.keySaved': 'Salvestatud',
  'connectors.removeKey': 'Eemalda {name}',
  'connectors.trustWeb':
    'Agent saab kõike, mida see loeb, sellele teenusele saata. Lisa ainult teenuseid, mida usaldad.',
  'connectors.trustProgram':
    'Programm saab selles arvutis teha kõike, mida sinagi. Lisa ainult programme, mida usaldad.',
  'connectors.save': 'Salvesta',
  'connectors.error.name': 'Anna liidestusele nimi.',
  'connectors.error.address': 'Sisesta täielik aadress, mille alguses on https://',
  'connectors.error.program': 'Sisesta käsk, mis programmi käivitab.',
  'connectors.error.secret':
    'Võtit „{name}“ ei saa kasutada. Kontrolli, kas nimes või väärtuses on tühikuid või reavahetusi.',
  'connectors.error.timeout': 'Vastust ei tulnud õigeks ajaks.',
}
