import type { Messages } from '..'

/** Dutch. */
export const nl: Messages = {
  'router.review': 'Laten beoordelen door het andere model',
  'router.reviewPrompt':
    'Beoordeel dit antwoord. Benoem eventuele fouten en stel verbeteringen voor.',
  'router.needKey': 'Je OpenRouter-API-sleutel koppelen',
  'router.getKey': 'Een API-sleutel aanvragen',
  'router.notice':
    'Je berichten en bijlagen gaan naar OpenRouter en de aanbieder van het model. Je OpenRouter-tarieven gelden.',
  'router.search': 'Zoek op model of aanbieder',
  'router.free': 'Gratis',
  'router.noMatches': 'Geen modellen voldoen aan deze filters.',
  'router.compare': 'Vergelijken met een lokaal model',
  'router.chooseLocal': 'Laad een lokaal model om te vergelijken.',
  'router.loadLocal': 'Laad {model} om deze vergelijking te hervatten.',
  'router.pairedHint':
    'Beide modellen beantwoorden elk bericht. Bij vervolgvragen ziet elk model alleen zijn eigen eerdere antwoorden.',
  'router.follow': 'Doorgaan met dit model',
  'router.context': '{count} contexttokens',
  'router.rates': '{input} invoer · {output} uitvoer per miljoen tokens',
  'router.catalogError': 'OpenRouter kon je modellen niet ophalen.',
  'router.keyStorage': 'Veilige sleutelopslag is op deze computer niet beschikbaar.',
  'router.unavailable': 'Deze sleutel heeft geen toegang meer tot het model.',
  'router.interrupted': 'De aanbieder heeft het antwoord onderbroken.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Voordat je begint',
  'welcome.intro': 'MonstarX Studio draait AI-modellen op je eigen computer. Lees dit eerst.',
  'welcome.pointResearch': 'Het is uitsluitend bedoeld voor experimenten en onderzoek.',
  'welcome.pointResponsibility':
    'Het bevat geen model. Jij kiest wat je laadt, en je bent zelf verantwoordelijk voor de modellen die je draait en voor wat je met hun uitvoer doet.',
  'welcome.pointAbliterated':
    "Bij sommige modellen, vaak ‘abliterated’ of ‘ongecensureerd’ genoemd, is het veiligheidsgedrag verwijderd. Als je zo'n model draait, doe je dat volledig op eigen risico.",
  'welcome.pointLiability':
    'De software wordt geleverd zoals deze is, zonder enige garantie. Wij aanvaarden geen aansprakelijkheid voor de manier waarop deze wordt gebruikt.',
  'welcome.acceptance': 'Door verder te gaan, accepteer je de volledige disclaimer.',
  'welcome.readDisclaimer': 'Lees de volledige disclaimer',
  'welcome.backToSummary': 'Terug naar de samenvatting',
  'welcome.englishOnly': 'De volledige disclaimer is in het Engels.',
  'welcome.accept': 'Ik begrijp het',
  'welcome.quit': 'Stop',
  'welcomeStore.title': 'Welkom bij MonstarX Studio',
  'welcomeStore.intro': 'Krachtige AI-modellen, gewoon op je eigen computer.',
  'welcomeStore.pointOffline':
    'Werkt offline. In het vliegtuig, in de trein, overal: zodra een model op je computer staat, heb je geen internetverbinding nodig.',
  'welcomeStore.pointFree': 'Lokaal chatten is gratis, zonder account of kosten per token.',
  'welcomeStore.pointPrivate':
    'In lokale chats blijven je berichten en bestanden op deze computer.',
  'welcomeStore.pointCareful':
    'Zoals bij elke AI kunnen modellen fouten maken, dus controleer alles wat belangrijk is. Je kunt een antwoord melden vanuit de app.',
  'welcomeStore.start': 'Aan de slag',

  // The language list.
  'language.label': 'Taal',
  'language.choose': 'Kies een taal',
  'language.search': 'Zoek talen',
  'language.system': 'Taal van dit apparaat',
  'language.systemDetail': 'Momenteel {language}',
  'language.noMatch': 'Geen taal komt overeen met ‘{query}’.',

  // Small controls used everywhere.
  'common.close': 'Sluit',
  'common.cancel': 'Annuleer',
  'common.copy': 'Kopieer',
  'common.copied': 'Gekopieerd',
  'common.copyDetails': 'Kopieer details',
  'common.memoryInUse': 'Gebruikt {size} geheugen',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Nog niet beschikbaar op deze computer',
  'unsupported.body':
    'MonstarX Studio draait modellen met MLX op een Mac met Apple silicon en met llama.cpp op Windows. Op deze computer lukt dat niet.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Toon navigatiekolom',
  'sidebar.hide': 'Verberg navigatiekolom',
  'sidebar.newChat': 'Nieuwe chat',
  'sidebar.empty': 'Je chats verschijnen hier.',
  'sidebar.groupToday': 'Vandaag',
  'sidebar.groupYesterday': 'Gisteren',
  'sidebar.groupPrevious7Days': 'Afgelopen 7 dagen',
  'sidebar.groupPrevious30Days': 'Afgelopen 30 dagen',
  'sidebar.groupOlder': 'Ouder',
  'sidebar.untitledChat': 'Nieuwe chat',
  'sidebar.deleteChat': 'Verwijder chat',
  'sidebar.confirmDelete': 'Verwijder',
  'sidebar.models': 'Modellen',
  'sidebar.settings': 'Instellingen',
  'sidebar.updateAvailable': 'Update beschikbaar',
  'sidebar.updateReady': 'Update gereed',
  'sidebar.updateVersion': 'Versie {version}',
  'sidebar.updateDownload': 'Download',
  'sidebar.updateRestart': 'Herstart',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Toon modelinstellingen',
  'topBar.hideModelSettings': 'Verberg modelinstellingen',
  'topBar.modelReady': '{model} · Gereed · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Gereed · op {host}',
  'topBar.modelLoading': '{model} wordt geladen',
  'topBar.modelFailed': '{model} is niet geladen',
  'topBar.noModel': 'Geen model geladen',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Klaar wanneer jij dat bent',
  'conversation.emptyBody': '{model} is geladen en draait volledig op deze computer.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} draait op {host}. Je berichten gaan er via het netwerk naartoe.',
  'conversation.emptyBodyWithAdapter':
    '{model} met {adapter} is geladen en draait volledig op deze computer.',
  'conversation.scrollToLatest': 'Ga naar het laatste bericht',
  'conversation.loadingModel': '{model} wordt geladen…',
  'conversation.showLoading': 'Toon',
  'conversation.noModel': 'Laad een model om deze chat voort te zetten.',
  'conversation.chooseModel': 'Kies model',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Wijzig en verstuur opnieuw',
  'message.editField': 'Wijzig bericht',
  'message.sendEdit': 'Verstuur',
  'message.retry': 'Probeer opnieuw',
  'report.open': 'Meld dit antwoord',
  'report.title': 'Meld dit antwoord',
  'report.intro':
    'Als een antwoord schadelijk of beledigend is, laat het ons dan weten. Je e-mailapp wordt geopend met een melding aan {email}. Er wordt niets verstuurd voordat je die zelf verstuurt.',
  'report.contents':
    'De melding bevat het antwoord, de naam van het model en de versie van de app. Je bericht staat er niet in; voeg het toe als dat helpt.',
  'report.prompt': 'Wat was er mis met dit antwoord?',
  'report.send': 'Open e-mail',
  'report.copy': 'Kopieer melding',
  'message.waiting': 'Wachten op het model',
  'message.reading': 'Gesprek lezen, {processed} van {total} tokens',
  'message.thinking': 'Denkt na',
  'message.thinkingFor': 'Denkt al {duration} na',
  'message.thoughts': 'Gedachten',
  'message.thoughtFor': '{duration} nagedacht',
  'message.stopped': 'Gestopt',
  'message.lengthLimit': 'Maximale antwoordlengte bereikt',
  'message.continue': 'Doorgaan',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Verhoog ‘{setting}’ in het modelpaneel voor langere antwoorden.',
  'message.speed': '{rate} tokens/s',
  'message.timeToFirstToken': '{duration} tot eerste token',
  'message.replyTokens': '{count} tokens',
  'message.promptTokens':
    'Prompt: {prompt} tokens, waarvan {cached} hergebruikt uit de vorige beurt',

  // The composer: where messages are written.
  'composer.label': 'Bericht',
  'composer.placeholder': 'Vraag wat je wilt',
  'composer.send': 'Verstuur',
  'composer.stop': 'Stop (Esc)',
  'composer.busyElsewhere': 'Een andere chat krijgt nog antwoord',
  'composer.modelHint': '{model}. Klik voor de modelinstellingen.',
  'composer.modelHintWithAdapter':
    '{model} met de adapter {adapter}. Klik voor de modelinstellingen.',
  'composer.thinking': 'Nadenken',
  'composer.thinkingOff': 'Nadenken uit',
  'composer.thinkingEffort': 'Nadenken · {effort}',
  'composer.thinkingHint': 'Laat het model nadenken voordat het antwoordt',
  'composer.thinkingChoiceOff': 'Uit',
  'composer.contextHint':
    '{used} van {limit} tokens in gebruik. Als een chat niet meer in de context past, vallen de oudste berichten weg.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'De toegevoegde bestanden gebruiken ongeveer {count} tokens.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Voeg bestanden toe',
  'composer.dropFiles': 'Laat de bestanden los om ze toe te voegen',
  'composer.removeFile': 'Verwijder {name}',
  'composer.readingFile': 'Lezen…',
  'composer.dismissProblems': 'Sluit',
  'composer.imagesNotRead':
    'Dit model kan geen afbeeldingen lezen. Verwijder ze om het bericht te versturen.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Ongeveer {count} tokens',
  'attachment.viewImage': 'Bekijk {name}',
  'attachment.viewText': 'Toon de tekst die uit {name} is gelezen',
  'attachment.textNote': 'Dit is de tekst die het model uit het bestand leest.',
  'attachment.problem.unsupported':
    "{name} kan niet worden toegevoegd. Je kunt tekst- en codebestanden, PDF's, Word-, Excel-, PowerPoint- en OpenDocument-bestanden en afbeeldingen toevoegen.",
  'attachment.problem.convertFirst':
    '{name} heeft een oudere indeling of een Apple-indeling. Sla het op als PDF of als nieuwer Word-, Excel- of PowerPoint-bestand om het toe te voegen.',
  'attachment.problem.imageFormat':
    '{name} heeft een afbeeldingsindeling die hier niet kan worden gelezen. Voeg in plaats daarvan een PNG, JPEG, WebP of GIF toe.',
  'attachment.problem.imagesUnsupported':
    '{name} is een afbeelding en dit model kan geen afbeeldingen lezen.',
  'attachment.problem.tooLarge': '{name} is te groot om toe te voegen.',
  'attachment.problem.tooLong': '{name} bevat meer tekst dan een model in één keer kan lezen.',
  'attachment.problem.noText':
    "{name} bevat geen leesbare tekst. Een gescand document bestaat alleen uit afbeeldingen van de pagina's.",
  'attachment.problem.locked':
    '{name} is beveiligd met een wachtwoord. Sla een kopie zonder wachtwoord op om die toe te voegen.',
  'attachment.problem.unreadable':
    '{name} kon niet worden gelezen. Mogelijk is het bestand beschadigd.',
  'attachment.problem.tooMany': 'Een bericht kan maximaal {count} bestanden bevatten.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Zeg hallo en stel je in één korte zin voor.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Kies een model',
  'chooser.intro':
    'Download er hieronder een of open de map van een MLX-model op deze computer. Je kunt een adapter toevoegen voordat het wordt geladen.',
  'chooser.chooseFolder': 'Kies modelmap',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Download er hieronder een of open een GGUF-modelbestand op deze computer. Je kunt een adapter toevoegen voordat het wordt geladen.',
  'chooser.chooseFile': 'Kies GGUF-bestand',
  'chooser.loadedNow': 'Nu geladen',
  'chooser.inMemory': '{size} in het geheugen',
  'chooser.unload': 'Ontlaad',
  'chooser.connect': 'Verbind met een server',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Op {host}',
  'chooser.disconnect': 'Verbreek verbinding',

  // Connecting to a model on another computer.
  'connect.title': 'Verbind met een server',
  'connect.intro':
    'Chat met een model dat op een andere computer draait: een andere MonstarX Studio die een model deelt, LM Studio, Ollama of elke server met een OpenAI-compatibele API.',
  'connect.found': 'Op dit netwerk',
  'connect.search': 'Doorzoek het netwerk',
  'connect.searching': 'Zoeken…',
  'connect.looking': 'Zoeken…',
  'connect.nothingFound':
    'Nog niets gevonden. Kopieën van MonstarX Studio die een model delen, verschijnen hier vanzelf. Doorzoek het netwerk om LM Studio en Ollama op andere computers te vinden.',
  'connect.thisComputer': 'Deze computer',
  'connect.address': 'Adres',
  'connect.addressPlaceholder': '192.168.1.20 of studio.local:8090',
  'connect.key': 'Toegangssleutel',
  'connect.keyPlaceholder': 'Als de server er een heeft',
  'connect.connect': 'Verbind',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servers',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} op {host}',
  'connect.use': 'Gebruik',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-compatibele server',

  'connections.title': 'Gedeeld op dit netwerk',
  'connections.none': 'Geen computers verbonden',
  'connections.one': '1 computer verbonden',
  'connections.many': '{count} computers verbonden',
  'connections.replying': 'Antwoord wordt geschreven',
  'connections.present': 'Verbonden',
  'connections.activeNow': 'Nu actief',
  'connections.lastSeen': 'Laatste verzoek {time}',
  'connections.computerReplying': '{computer} (antwoord wordt geschreven)',
  'connections.hint':
    'Andere computers maken verbinding via dit adres, met de toegangssleutel uit Instellingen.',
  'connections.settings': 'Instellingen voor delen',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Je modellen',
  'chooser.deleteModel': 'Verwijder model',
  'chooser.confirmDelete': 'Verwijder',
  'chooser.removeFromList': 'Verwijder uit lijst',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Download een model',
  'download.button': 'Download',
  'download.open': 'Open',
  'download.resume': 'Hervat',
  'download.retry': 'Probeer opnieuw',
  'download.cancel': 'Annuleer download',
  // Shown while another download runs first.
  'download.waiting': 'Wachten',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'nog {time}',
  'download.paused': 'Gepauzeerd op {percent}',
  'download.showMore':
    'Toon de modellen die meer geheugen nodig hebben dan deze computer heeft ({count})',
  'download.showLess': 'Verberg de modellen die meer geheugen nodig hebben',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Downloads worden opgeslagen in {folder}.',
  'download.changeFolder': 'Wijzig',
  'download.changeFolderBusy': 'De map kan worden gewijzigd zodra de downloads klaar zijn.',
  'download.sourceLink': 'Open het oorspronkelijke model op Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Toon details',
  'download.hideDetails': 'Verberg details',
  'download.madeBy': 'Gemaakt door',
  'download.released': 'Uitgebracht',
  'download.parameters': 'Parameters',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, waarvan {active} actief',
  'download.license': 'Licentie',
  'download.original': 'Oorspronkelijk model',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Gedownload van',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Dagelijks gebruik',
  'download.strength.reasoning': 'Redeneren',
  'download.strength.coding': 'Programmeren',
  'download.strength.lightweight': 'Klein en snel',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alle modellen',
  'modelReview.showInFolder': 'Toon in map',
  'modelReview.format': 'Formaat',
  'modelReview.architecture': 'Architectuur',
  'modelReview.size': 'Grootte',
  'modelReview.fits': 'Past in het geheugen',
  'modelReview.tightFit': 'Past maar net in het geheugen',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Deels op de processor',
  'modelReview.tooLarge': 'Groter dan het geheugen',
  'modelReview.context': 'Context',
  'modelReview.contextValue': 'Maximaal {count} tokens',
  'modelReview.supports': 'Ondersteunt',
  'modelReview.supportsThinking': 'Nadenken',
  'modelReview.supportsImages': 'Afbeeldingen',
  'modelReview.supportsTools': 'Tools',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Geen',
  'modelReview.addAdapter': 'Voeg adapter toe',
  'modelReview.removeAdapter': 'Verwijder',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} met rang {rank}',
  'modelReview.adapterRank': 'Adapter met rang {rank}',
  'modelReview.adapterLayers': '{count} lagen',
  'modelReview.load': 'Laad model',
  'modelReview.tryAgain': 'Probeer opnieuw',
  'modelReview.engineSetup':
    'Dit model draait op een nieuwere engineversie. Die wordt geïnstalleerd wanneer het model voor het eerst wordt geladen. Dat duurt eenmalig een paar minuten.',

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} wordt in het geheugen geladen',
  'modelLoading.engineSetup': 'De engineversie die dit model nodig heeft, wordt geïnstalleerd',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Onbekend',
  'modelFormat.fullPrecision': 'volledige precisie',
  'modelFormat.bits': '{bits}-bits',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bits, sommige lagen {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Modelinstellingen',
  'modelPanel.empty': 'Instellingen verschijnen hier zodra er een model is geladen.',
  'modelPanel.chooseModel': 'Kies model',
  'modelPanel.adapterOn': 'Adapter actief',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'geladen in {time}',
  'modelPanel.changeModel': 'Wissel van model',
  'modelPanel.unload': 'Ontlaad',
  'modelPanel.disconnect': 'Verbreek verbinding',
  'modelPanel.thinking': 'Nadenken',
  'modelPanel.thinkingHint': 'Laat het model nadenken voordat het antwoordt. Trager, vaak beter.',
  'modelPanel.thinkingOn': 'Aan',
  'memorySaver.label': 'Geheugen besparen',
  'memorySaver.compact': 'Kleinere batches',
  'memorySaver.compactHint':
    'Kleinere batches gebruiken minder tijdelijk geheugen. Het hele model blijft geladen en antwoorden kunnen langer duren.',
  'memorySaver.hint':
    'Gebruikt je SSD zodat het model maar zoveel geheugen inneemt. Het is hetzelfde model met tragere antwoorden. Met meer geheugen gaat het sneller.',
  'memorySaver.imagesHint': 'Afbeeldingen hebben 10 GB nodig.',
  'memorySaver.draftHint': 'De eerste keer wordt {size} gedownload.',
  'memorySaver.dense':
    'De opties van 5 GB, 10 GB en 15 GB vereisen een mixture-of-experts-model, dat voor elk woord maar een deel van zijn gewichten gebruikt.',
  'memorySaver.incompatible':
    'De opties van 5 GB, 10 GB en 15 GB vereisen een compatibel MLX-model zonder adapter.',
  'memorySaver.draft': 'Conceptmodel voorbereiden…',
  'modelPanel.thinkingOff': 'Uit',
  'modelPanel.context': 'Context',
  'modelPanel.contextHint':
    'Hoeveel van de chat het model in één keer ziet. Meer context kost meer geheugen.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Het model is geladen met {loaded} tokens. Laad het opnieuw om de langere context te gebruiken.',
  'modelPanel.reload': 'Laad opnieuw',
  'modelPanel.contextHintMemory':
    'Hoeveel van de chat het model in één keer ziet. Bij elke grootte staat het geheugen dat een chat van die lengte gebruikt.',
  'modelPanel.contextHintOver':
    'Een chat van deze lengte heeft ongeveer {needed} nodig, en met het model geladen heeft deze computer nog ongeveer {spare} over. Lange chats worden traag of stoppen.',
  'modelPanel.tokens': '{count} tokens',
  'modelPanel.overMemory': '{size} (past niet in geheugen)',
  'modelPanel.replyLength': 'Antwoordlengte',
  'modelPanel.replyLengthHint': 'Hoe lang één antwoord maximaal kan zijn, inclusief nadenken.',
  'modelPanel.thinkingLimit': 'Limiet voor nadenken',
  'modelPanel.thinkingLimitNone': 'Geen limiet',
  'modelPanel.thinkingLimitHint':
    'Het nadenken stopt na {limit} tokens, zodat er van de antwoordlengte minstens {answer} tokens overblijven voor het eigenlijke antwoord.',
  'modelPanel.thinkingLimitHintNone':
    'Het nadenken kan de hele antwoordlengte gebruiken. Stel een limiet in, zodat er ruimte blijft voor het eigenlijke antwoord.',
  'modelPanel.systemPrompt': 'Systeemprompt',
  'modelPanel.systemPromptHint': 'Instructies die het model in elke chat volgt.',
  'modelPanel.systemPromptPlaceholder': 'Geen',
  'modelPanel.more': 'Meer',
  'modelPanel.temperature': 'Temperatuur',
  'modelPanel.temperatureHint': 'Hoger is gevarieerder. Lager is voorspelbaarder.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Beperkt de woordkeuze tot de meest waarschijnlijke woorden. Bij 1 staat dit uit.',
  'modelPanel.reset': 'Herstel standaardwaarden van model',
  'modelPanel.localApi': 'Lokale API',
  'modelPanel.localApiIntro':
    'Apps die de OpenAI-API ondersteunen, kunnen dit model gebruiken zolang het is geladen.',
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Dit model draait op een andere computer. Je berichten en bestanden gaan er via het netwerk naartoe.',
  'modelPanel.apiAddress': 'Adres',
  'modelPanel.copyApiAddress': 'Kopieer adres',
  'modelPanel.apiModel': 'Model',
  'modelPanel.copyApiModel': 'Kopieer model',
  'modelPanel.fallbackPort':
    'Poort {preferred} was in gebruik, dus het model gebruikt deze keer poort {port}.',
  'modelPanel.engineLog': 'Enginelog',
  'modelPanel.engineLogLoading': 'Laden…',
  'modelPanel.engineLogEmpty': 'Nog niets.',
  'modelPanel.engineLogRefresh': 'Vernieuw',
  'modelPanel.engineLogCopy': 'Kopieer log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Configureer de engine',
  'engineSetup.intro':
    'MonstarX Studio draait modellen met MLX. Tijdens de configuratie worden Python en de engine gedownload naar de eigen map van de app. Verder verandert er niets op deze computer.',
  'engineSetup.start': 'Configureer engine',
  'engineSetup.tryAgain': 'Probeer opnieuw',
  'engineSetup.useOwnPython': 'Gebruik mijn eigen Python-omgeving',
  'engineSetup.installingTitle': 'De engine wordt geconfigureerd',
  'engineSetup.installingIntro': 'Dit duurt een paar minuten en gebeurt maar één keer.',
  'engineSetup.installingIntroShipped': 'Dit duurt alleen de eerste keer even.',
  'engineSetup.stepTools': 'Installatieprogramma downloaden',
  'engineSetup.stepPython': 'Python installeren',
  'engineSetup.stepEngine': 'MLX-engine installeren',
  'engineSetup.stepVerify': 'Controleren of het werkt',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio draait modellen met llama.cpp. Tijdens de configuratie wordt de versie voor de videokaart van deze computer gedownload naar de eigen map van de app. Verder verandert er niets op deze computer.',
  'engineSetup.installingIntroLlama': 'Dit duurt een minuut of twee en gebeurt maar één keer.',
  'engineSetup.stepDownload': 'llama.cpp downloaden',
  'engineSetup.stepGraphics': 'Videokaart controleren',

  // Settings.
  'settings.title': 'Instellingen',
  'settings.appearance': 'Weergave',
  'settings.themeSystem': 'Systeem',
  'settings.themeLight': 'Licht',
  'settings.themeDark': 'Donker',
  'settings.apiPort': 'Poort van lokale API',
  'settings.apiPortHint':
    'Andere apps bereiken een geladen model via {url}. Een wijziging gaat in zodra er opnieuw een model wordt geladen.',
  'settings.share': 'Deel op dit netwerk',
  'settings.shareHint':
    'Hiermee kunnen andere computers op dit netwerk met het hier geladen model chatten, als ze de toegangssleutel hebben. macOS vraagt mogelijk één keer of MonstarX Studio inkomende verbindingen mag accepteren.',
  'settings.shareAddress': 'Adres',
  'settings.shareKey': 'Toegangssleutel',
  'settings.shareNewKey': 'Nieuwe sleutel',
  'settings.shareKeyHint':
    'Voer het adres en de sleutel in op de andere computer, in MonstarX Studio of in elke app die de OpenAI-API gebruikt. Met een nieuwe sleutel hebben computers met de oude sleutel geen toegang meer.',
  'settings.shareConnected': 'Verbonden',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Geïnstalleerd en beheerd door de app.',
  'settings.engineShipped': 'Meegeleverd met de app.',
  'settings.engineCustom': 'Je eigen omgeving: {path}',
  'settings.engineInstalling': 'Installeren…',
  'settings.engineMissing': 'Nog niet geïnstalleerd.',
  'settings.engineSetUp': 'Configureer engine',
  'settings.engineReinstall': 'Installeer opnieuw',
  'settings.engineUseBuiltIn': 'Gebruik ingebouwde engine',
  'settings.engineUseOwnPython': 'Gebruik eigen Python',
  'settings.engineChooseAnotherPython': 'Kies een andere Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Geen videokaart gevonden: modellen draaien op de processor.',
  'settings.engineProcessorChosen':
    'Modellen draaien op de processor, zoals hieronder bij Videokaart ingesteld.',
  'settings.engineCheckAgain': 'Controleer opnieuw',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Videokaart',
  'settings.graphicsHint':
    'llama.cpp heeft een aparte versie voor elk soort videokaart. ‘Automatisch’ kiest de snelste die deze computer kan gebruiken. Bij een wijziging wordt die versie gedownload.',
  'settings.graphicsHintShipped':
    '‘Automatisch’ laat modellen op de videokaart draaien als die er is. ‘Alleen processor’ houdt ze daarvan weg.',
  'settings.graphicsAuto': 'Automatisch',
  'settings.graphicsCpu': 'Alleen processor',
  'settings.modelsFolder': 'Modellenmap',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Gedownloade modellen worden opgeslagen in {folder}.',
  'settings.greeting': 'Zeg hallo als een model is geladen',
  'settings.greetingHint':
    'Het model begroet je zodra het klaar is met laden. Zo warmt het ook op, waardoor je eerste bericht snel een antwoord krijgt.',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': 'Uit zolang de app vanuit de broncode draait.',
  'settings.updatesAppStore': 'De App Store houdt MonstarX Studio up-to-date.',
  'settings.updatesMicrosoftStore': 'De Microsoft Store houdt MonstarX Studio up-to-date.',
  'settings.updatesLatest': 'Je hebt de nieuwste versie.',
  'settings.updatesNotChecked': 'Nog niet gezocht.',
  'settings.updatesChecking': 'Zoeken…',
  'settings.updatesAvailable': 'Versie {version} kan worden gedownload.',
  'settings.updatesDownloading': 'Versie {version} wordt gedownload, {percent}%',
  'settings.updatesReady':
    'Versie {version} staat klaar. De installatie volgt zodra de app herstart.',
  'settings.updatesCheckNow': 'Zoek nu',
  'settings.updatesDownload': 'Download',
  'settings.updatesRestart': 'Herstart om bij te werken',
  'settings.updatesTryAgain': 'Probeer opnieuw',
  'settings.updatesDownloadFromGitHub': 'Download van GitHub',
  'settings.autoUpdate': 'Zoek automatisch naar updates',
  'settings.autoUpdateHint':
    'Zoekt op GitHub naar een nieuwe versie bij het starten van de app en daarna om de paar uur.',
  'settings.advanced': 'Geavanceerd',
  'settings.menuBar': 'Toon in menubalk',
  'settings.menuBarHint':
    'Bekijk in de menubalk welk model is geladen, hoeveel geheugen het gebruikt en wie er verbonden is, en ontlaad het van daaruit. Als je het venster sluit, blijft MonstarX Studio daar draaien.',
  'settings.tray': 'Toon in systeemvak',
  'settings.trayHint':
    'Bekijk in het systeemvak welk model is geladen, hoeveel geheugen het gebruikt en wie er verbonden is, en ontlaad het van daaruit. Als je het venster sluit, blijft MonstarX Studio daar draaien.',
  'settings.openAtLogin': 'Open bij inloggen',
  'settings.openAtLoginHint': 'Opent MonstarX Studio wanneer je op deze computer inlogt.',
  'settings.openAtLoginFromSource': 'Beschikbaar in de geïnstalleerde app.',
  'settings.openAtLoginApproval':
    'Wachten op je toestemming. Zet MonstarX Studio aan in Systeeminstellingen, onder Algemeen › Inlogonderdelen.',
  'settings.openLoginItems': 'Open Inlogonderdelen',
  'settings.openAtLoginInSystem':
    'Windows start MonstarX Studio wanneer je inlogt, zodra je het aanzet in Instellingen, onder Apps › Opstarten.',
  'settings.openStartupApps': 'Open Opstartinstellingen',
  'settings.startInMenuBar': 'Start in menubalk',
  'settings.startInMenuBarHint':
    'Bij het inloggen opent MonstarX Studio zonder venster. Open het venster vanuit de menubalk wanneer je het nodig hebt.',
  'settings.startInTray': 'Start in systeemvak',
  'settings.startInTrayHint':
    'Bij het inloggen opent MonstarX Studio zonder venster. Open het venster vanuit het systeemvak wanneer je het nodig hebt.',
  'settings.startupModel': 'Laad een model bij het starten',
  'settings.startupModelHint':
    'Telkens als MonstarX Studio start, laadt het dit model met de opgeslagen instellingen, klaar voor jou, andere apps en andere computers.',
  'settings.startupModelNone': 'Geen',
  'settings.about': 'Info',
  'settings.aboutHint': 'Versie {version}. Gratis en open source.',
  'settings.aboutOpen': 'Info en disclaimer',

  // About the app and its makers.
  'about.title': 'Over MonstarX Studio',
  'about.pages': 'Pagina',
  'about.pageAbout': 'Info',
  'about.pageDisclaimer': 'Disclaimer',
  'about.version': 'Versie {version}',
  'about.summary':
    'Draai een lokaal model vanuit een map op je computer, eventueel met een adapter, achter een overzichtelijk chatvenster en een lokale API.',
  'about.openSource':
    'MonstarX Studio is een opensourceproject. Iedereen mag het gebruiken, de code lezen, het aanpassen en het delen onder de {license}-licentie.',
  'about.author': 'Auteur',
  'about.company': 'Bedrijf',
  'about.source': 'Broncode',
  'about.sourceValue': 'Open source',
  'about.viewOnGitHub': 'Bekijk op GitHub',
  'about.privacy': 'Privacy',
  'about.privacyValue': 'Verzamelt geen gegevens',
  'about.privacyPolicy': 'Privacybeleid',
  'about.responsibility':
    'Uitsluitend bedoeld voor experimenten en onderzoek. Je bent zelf verantwoordelijk voor de modellen die je draait en voor wat je ermee doet.',
  'about.readDisclaimer': 'Lees de disclaimer',
  'about.responsibilityStore':
    'Modellen draaien op je computer en kunnen fouten maken. Jij kiest welke modellen je draait, en je bent zelf verantwoordelijk voor hoe je hun antwoorden gebruikt.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Alleen voor experimenten en onderzoek. Je bent zelf verantwoordelijk voor de modellen die je draait.',
  'disclaimerNote.link': 'Disclaimer',
  'disclaimerNote.textStore': 'Modellen kunnen fouten maken. Controleer alles wat belangrijk is.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopieer code',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Dit model is er niet meer.',
  'model.issue.missing.hint':
    'Het is verplaatst of verwijderd, of het staat op een schijf die niet is aangesloten.',
  'model.issue.notAFolder.message': 'Dit is geen map.',
  'model.issue.notAFolder.hint': 'Kies de map met de modelbestanden.',
  'model.issue.isAdapter.message': 'Deze map is een adapter, geen model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Kies het model waarvoor de adapter is gemaakt en voeg deze map daarna toe met ‘{button}’.',
  'model.issue.noConfig.message': 'Deze map bevat geen leesbare config.json.',
  'model.issue.noConfig.hint': 'In een modelmap moet config.json naast de gewichtsbestanden staan.',
  'model.issue.unsupportedArchitecture.message':
    'De geïnstalleerde engine kan de architectuur ‘{architecture}’ nog niet draaien.',
  'model.issue.unsupportedArchitecture.hint':
    'Een nieuwere engine ondersteunt deze mogelijk wel. Zoek naar een update in Instellingen.',
  'model.issue.gguf.message': 'GGUF-modellen draaien nog niet op een Mac.',
  'model.issue.gguf.hint':
    'Ze draaien wel in MonstarX Studio voor Windows. Kies op een Mac een MLX-model.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Dit is geen GGUF-model.',
  'model.issue.notGguf.hint': '{reason} Kies een .gguf-bestand.',
  'model.issue.chooseGguf.hint': 'Kies het .gguf-bestand van het model.',
  'model.issue.ggufFolder.message':
    'Deze map bevat GGUF-bestanden. Open in plaats daarvan een van die bestanden.',
  'model.issue.ggufIsAdapter.message': 'Dit bestand is een adapter, geen model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Kies het model waarvoor de adapter is gemaakt en voeg dit bestand daarna toe met ‘{button}’.',
  'model.issue.ggufIsProjector.message':
    'Dit bestand is het deel van een model voor afbeeldingen, niet het model zelf.',
  'model.issue.ggufIsProjector.hint':
    'Kies het .gguf-hoofdbestand van het model. De app vindt dit bestand ernaast en gebruikt het voor afbeeldingen.',
  'model.issue.ggufNotFirstPart.message':
    'Dit is één deel van een model dat over meerdere bestanden is verdeeld.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Kies het eerste deel, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Er ontbreekt een deel van dit model: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Dit model is verdeeld over {parts} bestanden. Bewaar ze allemaal in dezelfde map.',
  'model.issue.mlxNeedsMac.message': 'Dit is een MLX-model, en dat draait alleen op een Mac.',
  'model.issue.mlxNeedsMac.hint':
    'Download een GGUF-versie van het model en kies het .gguf-bestand daarvan.',
  'model.issue.noWeights.message': 'Deze map bevat geen modelgewichten.',
  'model.issue.noWeights.hint': 'Kies een map met .safetensors-bestanden en een config.json.',
  'model.issue.pytorch.message': 'Dit is een PyTorch-model, geen MLX-conversie.',
  'model.issue.pytorch.hint':
    'Converteer het met mlx_lm.convert of download een MLX-versie van het model.',
  'model.issue.unreadableWeights.message': '{file} kon niet worden gelezen.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} De download is mogelijk onvolledig.',
  'model.issue.memoryTight.message':
    'Dit model heeft het grootste deel van het GPU-geheugen van deze computer nodig ({size} van {limit}).',
  'model.issue.memoryTight.hint': 'Sluit andere apps voordat je het laadt en houd de context kort.',
  'model.issue.memoryTooLarge.message':
    'Dit model is groter dan het GPU-geheugen van deze computer ({size} van {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Het zal erg traag draaien of niet laden. Een kleinere kwantisatie werkt beter.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Dit model heeft het grootste deel van het geheugen van deze computer nodig ({size} van {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Dit model is groter dan het geheugen van deze computer ({size} van {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Dit model is groter dan het geheugen van de videokaart ({size} van {limit}).',
  'model.issue.memoryPartial.hint':
    'Een deel ervan draait op de processor, wat trager is. Een kleinere kwantisatie draait sneller.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Dit is een PyTorch-adapter (PEFT), geen MLX-adapter.',
  'adapter.issue.pytorch.hint':
    'MLX-modellen hebben een adapter nodig die met mlx-lm is getraind of geconverteerd.',
  'adapter.issue.notAnAdapter.message': 'Deze map is geen MLX-adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Een adaptermap bevat {weights} en {config}.',
  'adapter.issue.unreadable': 'De adapter kon niet worden gelezen.',
  'adapter.issue.wrongModel.message': 'Deze adapter is gemaakt voor een ander model dan {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} van de {total} lagen die de adapter aanpast, bestaan niet in dit model.',
  'adapter.issue.notGgufAdapter.message': 'Dit bestand is geen GGUF-adapter.',
  'adapter.issue.notGgufAdapter.hint':
    'Een GGUF-model heeft een LoRA-adapter nodig die naar GGUF is geconverteerd, bijvoorbeeld met convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'De adapter is gemaakt voor de architectuur {adapter}, maar dit model gebruikt {model}.',
  'adapter.issue.wrongSize.message': 'Deze adapter past niet bij {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} van de {total} lagen die de adapter aanpast, hebben in dit model een andere grootte.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'De engine kon niet worden geïnstalleerd.',
  'environment.error.installFailed.hint':
    'Controleer je internetverbinding en probeer het opnieuw.',
  'environment.error.customPython.message':
    'De gekozen Python-omgeving kan geen MLX-modellen draaien.',
  'environment.error.customPython.hint':
    'Installeer mlx-lm in die omgeving of schakel in Instellingen terug naar de ingebouwde engine.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'De engine is nog niet geconfigureerd.',
  'engine.error.notSetUp.hint':
    'Rond de configuratie van de engine af en laad het model daarna opnieuw.',
  'engine.error.noFreePort': 'Er is geen vrije netwerkpoort gevonden op deze computer.',
  'engine.error.portTaken.message':
    'Een andere app is poort {port} gaan gebruiken terwijl het model werd geladen.',
  'engine.error.portTaken.hint': 'Laad het model opnieuw of kies een andere poort in Instellingen.',
  'engine.error.unsupportedArchitecture.message':
    'De engine kan de architectuur ‘{architecture}’ niet draaien.',
  'engine.error.unsupportedArchitecture.hint':
    'Een nieuwere engine ondersteunt deze mogelijk wel. Zoek naar een update in Instellingen.',
  'engine.error.outOfMemory.message':
    'Deze computer had te weinig geheugen bij het laden van het model.',
  'engine.error.outOfMemory.hint':
    'Sluit andere apps en probeer het opnieuw, of gebruik een kleiner model.',
  'engine.error.missingFiles.message': 'Er ontbreken bestanden in de modelmap.',
  'engine.error.missingFiles.hint':
    'Controleer of de download is voltooid en kies de map daarna opnieuw.',
  'engine.error.unreadableModel.message': 'De engine kon dit model niet lezen.',
  'engine.error.unreadableModel.hint':
    'Het is geconverteerd in een indeling of voor een engineversie die deze engine niet begrijpt.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'Het bestand voor afbeeldingen naast dit model past er niet bij.',
  'engine.error.projector.hint':
    'Vervang het mmproj-bestand in de map van het model door het bestand dat voor dit model is gemaakt, of verwijder het om het model zonder afbeeldingen te laden.',
  'engine.error.adapter.message': 'De adapter past niet bij dit model.',
  'engine.error.adapter.hint': 'Kies een adapter die voor dit model is gemaakt.',
  'engine.error.loadFailed.message': 'Het model kon niet worden geladen.',
  'engine.error.loadFailed.hint': 'In de details staat wat de engine heeft gemeld.',
  'engine.error.notAnswering.message':
    'De engine heeft het model geladen, maar is niet gaan antwoorden.',
  'engine.error.notAnswering.hint':
    'Laad het model opnieuw. Als dit blijft gebeuren, probeer dan een andere poort in Instellingen.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'De engine had te weinig geheugen en is gestopt.',
  'engine.error.crashedOutOfMemory.hint':
    'Laad het model opnieuw met een kortere context of sluit andere apps.',
  'engine.error.crashed.message': 'De engine is onverwacht gestopt.',
  'engine.error.crashed.hint': 'Laad het model opnieuw om verder te gaan.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Er is geen model geladen.',
  'chat.error.noModel.hint': 'Laad eerst een model.',
  'chat.error.overContextLimit':
    'Dit gesprek heeft {needed} tokens nodig, maar de contextlimiet is {limit}. Begin een nieuwe chat, kort het bericht in of verhoog de contextlimiet.',
  'chat.error.noAnswer.message': 'De engine kon niet antwoorden.',
  'chat.error.noAnswer.hint': 'In de details staat wat de engine heeft gemeld.',
  'chat.error.notResponding.message': 'De engine reageert niet meer.',
  'chat.error.notResponding.hint': 'Laad het model opnieuw om verder te gaan.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Er kon niet naar updates worden gezocht.',
  'updates.error.checkFailed.hint': 'Controleer je internetverbinding en probeer het opnieuw.',
  'updates.error.installFailed.message': 'De update kon niet worden geïnstalleerd.',
  'updates.error.installFailed.hint':
    'Je kunt de nieuwe versie in plaats daarvan downloaden van GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'De download is onderbroken.',
  'library.error.network.hint':
    'Controleer je internetverbinding en klik daarna op ‘Probeer opnieuw’. De download gaat verder waar hij was gebleven.',
  'library.error.damaged.message': 'Een gedownload bestand was beschadigd.',
  'library.error.damaged.hint': 'Klik op ‘Probeer opnieuw’ om het nog een keer te downloaden.',
  'library.error.unavailable.message': 'Hugging Face biedt dit model niet meer aan.',
  'library.error.unavailable.hint':
    'Het is mogelijk verplaatst of privé gemaakt. Een nieuwere versie van de app neemt het misschien weer op.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Er is niet genoeg vrije ruimte.',
  'library.error.diskFull.hint':
    'Deze download heeft nog {size} nodig en er is {free} vrij. Maak ruimte vrij of kies een andere modellenmap en klik daarna op ‘Probeer opnieuw’.',
  'library.error.diskFullNow.hint':
    'De schijf is tijdens de download volgelopen. Maak ruimte vrij en klik daarna op ‘Probeer opnieuw’.',
  'library.error.folder.message': 'Er kan niet naar de modellenmap worden geschreven.',
  'library.error.folder.hint': 'Kies een andere modellenmap en klik daarna op ‘Probeer opnieuw’.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Er staat al een map met deze naam in de modellenmap.',
  'library.error.exists.hint': 'Verplaats of hernoem {folder} en klik daarna op ‘Probeer opnieuw’.',
  'library.error.notInFolder': 'Alleen modellen in de modellenmap kunnen hier worden verwijderd.',
  'library.error.inUse': 'Dit model is geladen. Ontlaad het voordat je het verwijdert.',
  'library.error.busy': 'Wacht tot de downloads klaar zijn voordat je de modellenmap wijzigt.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Voer een adres in, zoals 192.168.1.20 of studio.local:8090.',
  'network.error.unreachable':
    'Er kwam geen antwoord van {address}. Controleer het adres en of de andere computer aanstaat, met dit netwerk is verbonden en zijn model deelt.',
  'network.error.keyNeeded': 'Deze server heeft een toegangssleutel nodig.',
  'network.error.keyRefused': 'De server heeft de toegangssleutel niet geaccepteerd.',
  'network.error.notModelServer': 'Er kwam antwoord van {address}, maar het is geen modelserver.',
  'network.error.noModels': 'Deze server heeft geen modellen om mee te chatten.',
  'network.error.modelGone': 'De server biedt dat model niet meer aan.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} reageert niet meer.',
  'network.error.lostHint':
    'Controleer of de andere computer aanstaat en met dit netwerk is verbonden, en probeer het opnieuw.',
  'network.error.shareFailed': 'Delen kon niet worden gestart op poort {port}.',
  'network.error.shareFailedHint':
    'Mogelijk gebruikt een andere app die poort. Stop die app en zet delen daarna uit en weer aan.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Die map is niet in deze app gekozen.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Kies een Python-interpreter',
  'dialog.choosePython.message':
    'Kies het python-bestand van een omgeving waarin mlx-lm is geïnstalleerd.',
  'dialog.choosePython.button': 'Gebruik deze Python',
  'dialog.chooseModel.title': 'Kies een modelmap',
  'dialog.chooseModel.button': 'Kies model',
  'dialog.chooseGguf.title': 'Kies een GGUF-modelbestand',
  'dialog.chooseAdapter.title': 'Kies een adaptermap',
  'dialog.chooseGgufAdapter.title': 'Kies een GGUF-adapterbestand',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF-modellen',
  'dialog.chooseAdapter.button': 'Kies adapter',
  'dialog.chooseModelsFolder.title': 'Kies waar gedownloade modellen worden opgeslagen',
  'dialog.chooseModelsFolder.button': 'Gebruik deze map',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Over {app}',
  'menu.app.settings': 'Instellingen…',
  'menu.app.services': 'Voorzieningen',
  'menu.app.hide': 'Verberg {app}',
  'menu.app.hideOthers': 'Verberg andere',
  'menu.app.showAll': 'Toon alles',
  'menu.app.quit': 'Stop {app}',
  'menu.file.title': 'Archief',
  'menu.file.newChat': 'Nieuwe chat',
  'menu.file.openModel': 'Open model…',
  'menu.file.closeWindow': 'Sluit venster',
  'menu.edit.title': 'Wijzig',
  'menu.edit.undo': 'Herstel',
  'menu.edit.redo': 'Opnieuw',
  'menu.edit.cut': 'Knip',
  'menu.edit.copy': 'Kopieer',
  'menu.edit.paste': 'Plak',
  'menu.edit.selectAll': 'Selecteer alles',
  'menu.view.title': 'Weergave',
  'menu.view.toggleSidebar': 'Toon/verberg navigatiekolom',
  'menu.view.toggleModelPanel': 'Toon/verberg modelpaneel',
  'menu.view.actualSize': 'Ware grootte',
  'menu.view.zoomIn': 'Zoom in',
  'menu.view.zoomOut': 'Zoom uit',
  'menu.view.toggleFullScreen': 'Schakel schermvullende weergave in/uit',
  'menu.window.title': 'Venster',
  'menu.window.minimize': 'Minimaliseer',
  'menu.window.zoom': 'Zoom',
  'menu.window.bringAllToFront': 'Alles op voorgrond',
  'menu.help.title': 'Help',
  'menu.help.disclaimer': 'Disclaimer',
  'menu.help.github': '{app} op GitHub',
  'menu.help.reportProblem': 'Meld een probleem',

  'tray.unload': 'Ontlaad model',
  'tray.stopLoading': 'Stop met laden',
  'tray.load': 'Laad model',
  'tray.noModels': 'Nog geen modellen',
  'tray.allModels': 'Alle modellen…',
  'tray.share': 'Deel op dit netwerk',
  'tray.open': 'Open {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimaal',
  'reasoning.effort.low': 'Laag',
  'reasoning.effort.medium': 'Gemiddeld',
  'reasoning.effort.high': 'Hoog',
  'reasoning.effort.xhigh': 'Extra hoog',
  'reasoning.effort.max': 'Maximaal',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Laat het model het werk doen',
  'agent.menuBody':
    "In een map die jij kiest, leest, schrijft en ordent het bestanden, voert het commando's uit en gebruikt het je koppelingen.",
  'agent.chooseFolder': 'Kies een map…',
  'agent.newFolder': 'Begin met een lege map',
  'agent.recentFolders': 'Recente mappen',
  'agent.connectors': 'Koppelingen…',
  'agent.turnOff': 'Zet uit',
  'agent.noTools':
    '{model} kan geen tools gebruiken en dus niet als agent werken. Kies een model dat dat wel kan.',
  'agent.mode.label': 'Wanneer de agent om toestemming vraagt',
  'agent.mode.ask': 'Vraag eerst',
  'agent.mode.askHint': 'Je ziet elke wijziging en elk commando, en geeft vooraf toestemming.',
  'agent.mode.auto': 'Werk zelfstandig',
  'agent.mode.autoHint':
    "De agent wijzigt bestanden en voert commando's uit in de map zonder iets te vragen. Voor alles wat verder gaat, vraagt de agent eerst toestemming.",
  'agent.mode.autoHintCommands':
    'De agent wijzigt bestanden in de map zonder iets te vragen. Voor elk commando vraagt de agent eerst toestemming.',
  'agent.empty.title': 'Wat moet er gebeuren?',
  'agent.empty.body':
    '{model} werkt in ‘{folder}’. Je ziet elke stap en kunt wijzigingen ongedaan maken.',
  'agent.empty.context':
    'Dit model heeft nu ruimte voor {count} tokens. Een agent werkt beter met meer.',
  'agent.empty.raise': 'Gebruik {count}',
  'agent.sentTo': 'Wat het in de map leest, wordt verstuurd naar {place}, waar dit model draait.',
  'agent.placeholder': 'Beschrijf een taak',
  'agent.contextHint':
    '{used} van {limit} tokens in gebruik. Als een chat niet meer in de context past, worden de oudste delen samengevat.',
  'agent.step.read': 'Lees',
  'agent.step.list': 'Bekijk',
  'agent.step.search': 'Zoek',
  'agent.step.write': 'Schrijf',
  'agent.step.edit': 'Wijzig',
  'agent.step.move': 'Verplaats',
  'agent.step.delete': 'Verwijder',
  'agent.step.folder': 'Nieuwe map',
  'agent.step.sum': 'Bereken',
  'agent.step.command': 'Voer uit',
  'agent.status.preparing': 'Wordt voorbereid',
  'agent.status.asking': 'Wacht op je toestemming',
  'agent.status.running': 'Bezig',
  'agent.status.done': 'Klaar',
  'agent.status.failed': 'Mislukt',
  'agent.status.refused': 'Niet toegestaan',
  'agent.status.stopped': 'Gestopt',
  'agent.step.noOutput': 'Geen uitvoer',
  'agent.step.notShown': 'De inhoud wordt niet getoond: het is geen tekst of het is te groot.',
  'agent.writing': 'Volgende stap schrijven, {count} tokens',
  'agent.compacted': 'De oudste delen van deze chat zijn samengevat om ruimte te maken.',
  'agent.ask.change': 'Deze wijziging toestaan?',
  'agent.ask.command': 'Dit commando uitvoeren?',
  'agent.ask.connector': '{connector} gebruiken?',
  'agent.ask.reachFolder':
    'Het kan alleen bestanden in deze map wijzigen en heeft geen toegang tot internet.',
  'agent.ask.reachInternet': 'Het gebruikt internet en kan alleen bestanden in deze map wijzigen.',
  'agent.ask.reachAll': 'Het kan overal bij waar jij op deze computer ook bij kunt.',
  'agent.ask.gitHook':
    'Git voert dit bestand uit zichzelf uit, bijvoorbeeld bij een commit. Sta het alleen toe als je weet wat het doet.',
  'agent.ask.allow': 'Sta toe',
  'agent.ask.always': 'Altijd in deze chat',
  'agent.ask.alwaysChanges':
    'Staat voor de rest van deze chat elke bestandswijziging in deze map toe',
  'agent.ask.alwaysCommands':
    'Staat voor de rest van deze chat elk commando toe dat niet verder gaat dan dit',
  'agent.ask.alwaysThis': 'Staat voor de rest van deze chat precies dit toe',
  'agent.ask.alwaysTool':
    'Staat voor de rest van deze chat dit hulpmiddel toe, wat er ook van wordt gevraagd',
  'agent.ask.no': 'Sta niet toe',
  'agent.changed': 'Gewijzigde bestanden: {count}',
  'agent.undo': 'Maak ongedaan',
  'agent.undone': 'De wijzigingen zijn ongedaan gemaakt',
  'agent.undoSkipped': 'Ongemoeid gelaten, omdat ze sindsdien zijn veranderd: {files}',
  'agent.replaced.trash': 'Wat er daarvoor stond, ligt in de prullenmand: {name}',
  'agent.replaced.recycleBin': 'Wat er daarvoor stond, ligt in de Prullenbak: {name}',
  'agent.replaced.folder': 'Wat er daarvoor stond, staat nu in de map {name}',
  'agent.undoPartial':
    'Van sommige bestanden kon geen kopie worden bewaard, dus niet alles kan ongedaan worden gemaakt.',
  'agent.undoFirst':
    'Maak eerst ongedaan wat dit antwoord heeft gewijzigd, of schrijf een nieuw bericht.',
  'agent.notify.asking': 'De agent heeft je toestemming nodig',
  'agent.notify.done': 'De agent is klaar',
  'agent.error.folderTooWide':
    'Een agent kan niet in deze map werken, omdat er systeembestanden, sleutels of al je bestanden in staan. Kies een map met alleen wat de agent nodig heeft.',
  'agent.error.folderGone': 'Deze map is er niet meer: {folder}',
  'agent.error.busy': 'De agent is nog bezig in deze chat.',
  'agent.error.nothingToUndo': 'Er is niets meer om ongedaan te maken.',
  'agent.undoneFolder': 'Ongedaan gemaakte wijzigingen {time}',
  'agent.error.ended': 'De agent is onverwacht gestopt. Verstuur een bericht om verder te gaan.',
  'dialog.chooseAgentFolder.title': 'Kies een map waarin de agent gaat werken',
  'dialog.startProgram.title': 'Dit programma starten voor de agent?',
  'dialog.startProgram.body':
    'Het start telkens als een agent aan het werk gaat en kan alles doen wat jij op deze computer kunt doen. Ga alleen verder als je weet wat het is.',
  'dialog.startProgram.button': 'Start',
  'connectors.title': 'Koppelingen',
  'connectors.hint':
    "Diensten en programma's die de agent meer tools geven, zoals je notities, agenda of codeplatform. Alles wat MCP gebruikt, het Model Context Protocol, werkt.",
  'connectors.add': 'Voeg toe…',
  'connectors.tools': 'Tools: {count}',
  'connectors.connecting': 'Verbinden…',
  'connectors.needsSignIn': 'Je moet inloggen.',
  'connectors.signIn': 'Log in…',
  'connectors.finishInBrowser': 'Rond het inloggen af in je browser.',
  'connectors.check': 'Controleer opnieuw',
  'connectors.edit': 'Wijzig {name}',
  'connectors.remove': 'Verwijder',
  'connectors.addTitle': 'Voeg een koppeling toe',
  'connectors.editTitle': 'Wijzig de koppeling',
  'connectors.name': 'Naam',
  'connectors.kind': 'Soort',
  'connectors.web': 'Dienst op het web',
  'connectors.program': 'Programma op deze computer',
  'connectors.address': 'Adres',
  'connectors.command': 'Commando',
  'connectors.commandHint': 'Zoals je het in een terminal zou typen.',
  'connectors.keys': 'Sleutels',
  'connectors.keysHintWeb':
    'Alleen als de dienst erom vraagt: ze worden verstuurd als headers. Heeft de dienst een eigen inlogpagina, dan wordt die in je browser geopend. Sleutels worden versleuteld bewaard.',
  'connectors.keysHintProgram':
    'Alleen als het programma erom vraagt: het krijgt ze als omgevingsvariabelen. Ze worden versleuteld bewaard.',
  'connectors.addKey': 'Voeg een sleutel toe',
  'connectors.keyName': 'Naam van de sleutel',
  'connectors.keyValue': 'Waarde',
  'connectors.keySaved': 'Opgeslagen',
  'connectors.removeKey': 'Verwijder {name}',
  'connectors.trustWeb':
    'De agent kan alles wat die leest naar deze dienst versturen. Voeg alleen diensten toe die je vertrouwt.',
  'connectors.trustProgram':
    "Het programma kan alles doen wat jij op deze computer kunt doen. Voeg alleen programma's toe die je vertrouwt.",
  'connectors.save': 'Sla op',
  'connectors.error.name': 'Geef de koppeling een naam.',
  'connectors.error.address': 'Voer het volledige adres in, beginnend met https://',
  'connectors.error.program': 'Voer het commando in waarmee het programma start.',
  'connectors.error.secret':
    '‘{name}’ kan niet worden gebruikt. Controleer of er spaties of regeleinden in de naam en de waarde staan.',
  'connectors.error.timeout': 'Er kwam niet op tijd antwoord.',
}
