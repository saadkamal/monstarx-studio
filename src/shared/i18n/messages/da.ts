import type { Messages } from '..'

/** Danish. */
export const da: Messages = {
  'router.review': 'Gennemgå med den anden model',
  'router.reviewPrompt': 'Gennemgå dette svar. Find eventuelle fejl, og foreslå forbedringer.',
  'router.needKey': 'Tilknyt din OpenRouter-API-nøgle',
  'router.getKey': 'Få en API-nøgle',
  'router.notice':
    'Dine beskeder og bilag sendes til OpenRouter og modeludbyderen. Dine OpenRouter-priser gælder.',
  'router.search': 'Søg efter model eller udbyder',
  'router.free': 'Gratis',
  'router.noMatches': 'Ingen modeller passer til filtrene.',
  'router.compare': 'Sammenlign med en lokal model',
  'router.chooseLocal': 'Indlæs en lokal model for at sammenligne.',
  'router.loadLocal': 'Indlæs {model} for at genoptage sammenligningen.',
  'router.pairedHint':
    'Begge modeller svarer på hver besked. Ved opfølgning ser hver model kun sine egne tidligere svar.',
  'router.follow': 'Fortsæt med denne model',
  'router.context': '{count} konteksttokens',
  'router.rates': '{input} input · {output} output pr. million tokens',
  'router.catalogError': 'OpenRouter kunne ikke hente dine modeller.',
  'router.keyStorage': 'Sikker nøglelagring er ikke tilgængelig på denne computer.',
  'router.unavailable': 'Denne nøgle har ikke længere adgang til modellen.',
  'router.interrupted': 'Udbyderen afbrød svaret.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Før du går i gang',
  'welcome.intro': 'MonstarX Studio kører AI-modeller på din egen computer. Læs dette først.',
  'welcome.pointResearch': 'Appen er kun beregnet til eksperimenter og forskning.',
  'welcome.pointResponsibility':
    'Den indeholder ingen model. Du vælger, hvad der skal indlæses, og du er ansvarlig for de modeller, du kører, og for, hvad du gør med deres output.',
  'welcome.pointAbliterated':
    'Nogle modeller, ofte kaldet “abliterated” eller ucensurerede, har fået fjernet deres sikkerhedsadfærd. Hvis du kører en sådan model, gør du det helt på egen risiko.',
  'welcome.pointLiability':
    'Softwaren leveres, som den er og forefindes, uden nogen garanti. Vi påtager os intet ansvar for, hvordan den bruges.',
  'welcome.acceptance': 'Ved at fortsætte accepterer du den fulde ansvarsfraskrivelse.',
  'welcome.readDisclaimer': 'Læs den fulde ansvarsfraskrivelse',
  'welcome.backToSummary': 'Tilbage til opsummeringen',
  'welcome.englishOnly': 'Den fulde ansvarsfraskrivelse er på engelsk.',
  'welcome.accept': 'Jeg forstår',
  'welcome.quit': 'Slut',
  'welcomeStore.title': 'Velkommen til MonstarX Studio',
  'welcomeStore.intro': 'Kraftfulde AI-modeller, der kører direkte på din computer.',
  'welcomeStore.pointOffline':
    'Virker offline. I flyet, i toget, overalt: når en model først ligger på din computer, behøver du ingen internetforbindelse.',
  'welcomeStore.pointFree': 'Lokal chat er gratis, uden konto eller betaling pr. token.',
  'welcomeStore.pointPrivate': 'I lokale chats bliver dine beskeder og filer på denne computer.',
  'welcomeStore.pointCareful':
    'Som al anden AI kan modeller tage fejl, så tjek vigtige oplysninger. Du kan rapportere et svar direkte i appen.',
  'welcomeStore.start': 'Kom i gang',

  // The language list.
  'language.label': 'Sprog',
  'language.choose': 'Vælg sprog',
  'language.search': 'Søg efter sprog',
  'language.system': 'Samme som denne enhed',
  'language.systemDetail': 'I øjeblikket {language}',
  'language.noMatch': 'Intet sprog matcher “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Luk',
  'common.cancel': 'Annuller',
  'common.copy': 'Kopier',
  'common.copied': 'Kopieret',
  'common.copyDetails': 'Kopier detaljer',
  'common.memoryInUse': 'Bruger {size} hukommelse',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Ikke på denne computer endnu',
  'unsupported.body':
    'MonstarX Studio kører modeller på en Mac med Apple Silicon via MLX og på Windows via llama.cpp. Det kan ikke lade sig gøre på denne computer.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Vis indholdsoversigt',
  'sidebar.hide': 'Skjul indholdsoversigt',
  'sidebar.newChat': 'Ny chat',
  'sidebar.empty': 'Dine chats vises her.',
  'sidebar.groupToday': 'I dag',
  'sidebar.groupYesterday': 'I går',
  'sidebar.groupPrevious7Days': 'Seneste 7 dage',
  'sidebar.groupPrevious30Days': 'Seneste 30 dage',
  'sidebar.groupOlder': 'Ældre',
  'sidebar.untitledChat': 'Ny chat',
  'sidebar.deleteChat': 'Slet chat',
  'sidebar.confirmDelete': 'Slet',
  'sidebar.models': 'Modeller',
  'sidebar.settings': 'Indstillinger',
  'sidebar.updateAvailable': 'Opdatering tilgængelig',
  'sidebar.updateReady': 'Opdatering klar',
  'sidebar.updateVersion': 'Version {version}',
  'sidebar.updateDownload': 'Hent',
  'sidebar.updateRestart': 'Genstart',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Vis modelindstillinger',
  'topBar.hideModelSettings': 'Skjul modelindstillinger',
  'topBar.modelReady': '{model} · Klar · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Klar · på {host}',
  'topBar.modelLoading': 'Indlæser {model}',
  'topBar.modelFailed': '{model} blev ikke indlæst',
  'topBar.noModel': 'Ingen model indlæst',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Klar, når du er',
  'conversation.emptyBody': '{model} er indlæst og kører udelukkende på denne computer.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} kører på {host}. Dine beskeder sendes til den over netværket.',
  'conversation.emptyBodyWithAdapter':
    '{model} med {adapter} er indlæst og kører udelukkende på denne computer.',
  'conversation.scrollToLatest': 'Rul til den nyeste besked',
  'conversation.loadingModel': 'Indlæser {model}…',
  'conversation.showLoading': 'Vis',
  'conversation.noModel': 'Indlæs en model for at fortsætte denne chat.',
  'conversation.chooseModel': 'Vælg model',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Rediger og send igen',
  'message.editField': 'Rediger besked',
  'message.sendEdit': 'Send',
  'message.retry': 'Prøv igen',
  'report.open': 'Rapporter dette svar',
  'report.title': 'Rapporter dette svar',
  'report.intro':
    'Hvis et svar er skadeligt eller stødende, vil vi gerne høre om det. Din mailapp åbnes med en rapport til {email}, og der sendes ikke noget, før du selv sender den.',
  'report.contents':
    'Rapporten indeholder svaret, modellens navn og appens version. Din besked er ikke med; tilføj den, hvis det hjælper.',
  'report.prompt': 'Hvad var der galt med dette svar?',
  'report.send': 'Åbn mail',
  'report.copy': 'Kopier rapport',
  'message.waiting': 'Venter på modellen',
  'message.reading': 'Læser chatten, {processed} af {total} tokens',
  'message.thinking': 'Tænker',
  'message.thinkingFor': 'Har tænkt i {duration}',
  'message.thoughts': 'Tanker',
  'message.thoughtFor': 'Tænkte i {duration}',
  'message.stopped': 'Stoppet',
  'message.lengthLimit': 'Grænsen for svarlængde er nået',
  'message.continue': 'Fortsæt',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Hæv “{setting}” i modelpanelet for at få længere svar.',
  'message.speed': '{rate} tokens/s',
  'message.timeToFirstToken': '{duration} til første token',
  'message.replyTokens': '{count} tokens',
  'message.promptTokens': 'Prompt: {prompt} tokens, heraf {cached} genbrugt fra forrige runde',

  // The composer: where messages are written.
  'composer.label': 'Besked',
  'composer.placeholder': 'Spørg om hvad som helst',
  'composer.send': 'Send',
  'composer.stop': 'Stop (Esc)',
  'composer.busyElsewhere': 'En anden chat er stadig ved at få sit svar',
  'composer.modelHint': '{model}. Klik for modelindstillinger.',
  'composer.modelHintWithAdapter': '{model} med adapteren {adapter}. Klik for modelindstillinger.',
  'composer.thinking': 'Tænkning',
  'composer.thinkingOff': 'Tænkning fra',
  'composer.thinkingEffort': 'Tænkning · {effort}',
  'composer.thinkingHint': 'Lad modellen tænke, før den svarer',
  'composer.thinkingChoiceOff': 'Fra',
  'composer.contextHint':
    '{used} af {limit} tokens i brug. Når en chat vokser ud over konteksten, udelades dens ældste beskeder.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'De vedhæftede filer fylder omkring {count} tokens.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Vedhæft filer',
  'composer.dropFiles': 'Slip filerne for at vedhæfte dem',
  'composer.removeFile': 'Fjern {name}',
  'composer.readingFile': 'Læser…',
  'composer.dismissProblems': 'Luk',
  'composer.imagesNotRead': 'Denne model kan ikke læse billeder. Fjern dem for at sende beskeden.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Omkring {count} tokens',
  'attachment.viewImage': 'Vis {name}',
  'attachment.viewText': 'Vis den tekst, der er læst fra {name}',
  'attachment.textNote': 'Dette er den tekst, modellen læser fra filen.',
  'attachment.problem.unsupported':
    '{name} kan ikke vedhæftes. Du kan vedhæfte tekst- og kodefiler, PDF-filer, Word-, Excel-, PowerPoint- og OpenDocument-filer samt billeder.',
  'attachment.problem.convertFirst':
    '{name} har et ældre format eller et Apple-format. Gem den som PDF eller som en nyere Word-, Excel- eller PowerPoint-fil for at vedhæfte den.',
  'attachment.problem.imageFormat':
    '{name} har et billedformat, der ikke kan læses her. Vedhæft en PNG, JPEG, WebP eller GIF i stedet.',
  'attachment.problem.imagesUnsupported':
    '{name} er et billede, og denne model kan ikke læse billeder.',
  'attachment.problem.tooLarge': '{name} er for stor til at blive vedhæftet.',
  'attachment.problem.tooLong': '{name} indeholder mere tekst, end en model kan læse ad gangen.',
  'attachment.problem.noText':
    '{name} har ingen tekst, der kan læses. Et scannet dokument består kun af billeder af siderne.',
  'attachment.problem.locked':
    '{name} er beskyttet med en adgangskode. Gem en kopi uden adgangskode for at vedhæfte den.',
  'attachment.problem.unreadable': '{name} kunne ikke læses. Den er måske beskadiget.',
  'attachment.problem.tooMany': 'En besked kan indeholde op til {count} filer.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Sig hej, og præsenter dig selv i én kort sætning.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Vælg en model',
  'chooser.intro':
    'Hent en model nedenfor, eller åbn mappen med en MLX-model på denne computer. Du kan tilføje en adapter, før modellen indlæses.',
  'chooser.chooseFolder': 'Vælg modelmappe',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Hent en model nedenfor, eller åbn en GGUF-modelfil på denne computer. Du kan tilføje en adapter, før modellen indlæses.',
  'chooser.chooseFile': 'Vælg GGUF-fil',
  'chooser.loadedNow': 'Indlæst nu',
  'chooser.inMemory': '{size} i hukommelsen',
  'chooser.unload': 'Luk model',
  'chooser.connect': 'Opret forbindelse til en server',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'På {host}',
  'chooser.disconnect': 'Afbryd forbindelse',

  // Connecting to a model on another computer.
  'connect.title': 'Opret forbindelse til en server',
  'connect.intro':
    'Chat med en model, der kører på en anden computer: en anden MonstarX Studio, der deler sin model, LM Studio, Ollama eller en hvilken som helst server med et OpenAI-kompatibelt API.',
  'connect.found': 'På dette netværk',
  'connect.search': 'Søg på netværket',
  'connect.searching': 'Søger…',
  'connect.looking': 'Leder…',
  'connect.nothingFound':
    'Intet fundet endnu. Kopier af MonstarX Studio, der deler en model, vises automatisk her. Søg på netværket for at finde LM Studio og Ollama på andre computere.',
  'connect.thisComputer': 'Denne computer',
  'connect.address': 'Adresse',
  'connect.addressPlaceholder': '192.168.1.20 eller studio.local:8090',
  'connect.key': 'Adgangsnøgle',
  'connect.keyPlaceholder': 'Hvis serveren har en',
  'connect.connect': 'Opret forbindelse',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servere',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} på {host}',
  'connect.use': 'Brug',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-kompatibel server',

  'connections.title': 'Delt på dette netværk',
  'connections.none': 'Ingen computere forbundet',
  'connections.one': '1 computer forbundet',
  'connections.many': '{count} computere forbundet',
  'connections.replying': 'Skriver et svar',
  'connections.present': 'Forbundet',
  'connections.activeNow': 'Aktiv nu',
  'connections.lastSeen': 'Seneste forespørgsel {time}',
  'connections.computerReplying': '{computer} (skriver et svar)',
  'connections.hint':
    'Andre computere opretter forbindelse med denne adresse og adgangsnøglen i Indstillinger.',
  'connections.settings': 'Delingsindstillinger',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Dine modeller',
  'chooser.deleteModel': 'Slet model',
  'chooser.confirmDelete': 'Slet',
  'chooser.removeFromList': 'Fjern fra listen',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Hent en model',
  'download.button': 'Hent',
  'download.open': 'Åbn',
  'download.resume': 'Genoptag',
  'download.retry': 'Prøv igen',
  'download.cancel': 'Annuller overførslen',
  // Shown while another download runs first.
  'download.waiting': 'Venter',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} tilbage',
  'download.paused': 'Sat på pause ved {percent}',
  'download.showMore': 'Vis {count} til, der kræver mere hukommelse, end denne computer har',
  'download.showLess': 'Skjul modellerne, der kræver mere hukommelse',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Overførsler gemmes i {folder}.',
  'download.changeFolder': 'Skift',
  'download.changeFolderBusy': 'Mappen kan skiftes, når overførslerne er færdige.',
  'download.sourceLink': 'Åbn den oprindelige model på Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Vis detaljer',
  'download.hideDetails': 'Skjul detaljer',
  'download.madeBy': 'Lavet af',
  'download.released': 'Udgivet',
  'download.parameters': 'Parametre',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} aktive',
  'download.license': 'Licens',
  'download.original': 'Oprindelig model',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Hentes fra',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Hverdagsbrug',
  'download.strength.reasoning': 'Ræsonnering',
  'download.strength.coding': 'Kodning',
  'download.strength.lightweight': 'Lille og hurtig',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alle modeller',
  'modelReview.showInFolder': 'Vis i mappe',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arkitektur',
  'modelReview.size': 'Størrelse',
  'modelReview.fits': 'Kan være i hukommelsen',
  'modelReview.tightFit': 'Kan knap være i hukommelsen',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Delvist på processoren',
  'modelReview.tooLarge': 'Større end hukommelsen',
  'modelReview.context': 'Kontekst',
  'modelReview.contextValue': 'Op til {count} tokens',
  'modelReview.supports': 'Understøtter',
  'modelReview.supportsThinking': 'Tænkning',
  'modelReview.supportsImages': 'Billeder',
  'modelReview.supportsTools': 'Værktøjer',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Ingen',
  'modelReview.addAdapter': 'Tilføj adapter',
  'modelReview.removeAdapter': 'Fjern',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rang {rank}',
  'modelReview.adapterRank': 'Adapterrang {rank}',
  'modelReview.adapterLayers': '{count} lag',
  'modelReview.load': 'Indlæs model',
  'modelReview.tryAgain': 'Prøv igen',
  'modelReview.engineSetup':
    'Denne model kører på en nyere motorversion. Den installeres, første gang modellen indlæses. Det tager et par minutter og sker kun én gang.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Indlæser {size} i hukommelsen',
  'modelLoading.engineSetup': 'Installerer den motorversion, som denne model kræver',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Ukendt',
  'modelFormat.fullPrecision': 'fuld præcision',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, nogle lag {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Modelindstillinger',
  'modelPanel.empty': 'Indstillingerne vises her, når en model er indlæst.',
  'modelPanel.chooseModel': 'Vælg model',
  'modelPanel.adapterOn': 'Adapter aktiv',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'indlæst på {time}',
  'modelPanel.changeModel': 'Skift model',
  'modelPanel.unload': 'Luk model',
  'modelPanel.disconnect': 'Afbryd forbindelse',
  'modelPanel.thinking': 'Tænkning',
  'modelPanel.thinkingHint': 'Lader modellen ræsonnere, før den svarer. Langsommere, ofte bedre.',
  'modelPanel.thinkingOn': 'Til',
  'memorySaver.label': 'Spar hukommelse',
  'memorySaver.compact': 'Mindre portioner',
  'memorySaver.compactHint':
    'Mindre portioner kræver mindre midlertidig hukommelse. Hele modellen forbliver indlæst, og svar kan tage længere tid.',
  'memorySaver.hint':
    'Bruger din SSD, så modellen kun fylder så meget i hukommelsen. Det er den samme model med langsommere svar. Mere hukommelse giver hurtigere svar.',
  'memorySaver.imagesHint': 'Billeder kræver 10 GB.',
  'memorySaver.draftHint': 'Første gang hentes {size}.',
  'memorySaver.dense':
    'Valgene 5 GB, 10 GB og 15 GB kræver en mixture-of-experts-model, som kun bruger en del af sine vægte til hvert ord.',
  'memorySaver.incompatible':
    'Valgene 5 GB, 10 GB og 15 GB kræver en kompatibel MLX-model uden adapter.',
  'memorySaver.draft': 'Klargør kladdemodellen…',
  'modelPanel.thinkingOff': 'Fra',
  'modelPanel.context': 'Kontekst',
  'modelPanel.contextHint':
    'Hvor meget af chatten modellen ser ad gangen. Mere kontekst bruger mere hukommelse.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Modellen blev indlæst med {loaded} tokens. Genindlæs den for at bruge den længere kontekst.',
  'modelPanel.reload': 'Genindlæs',
  'modelPanel.contextHintMemory':
    'Hvor meget af chatten modellen ser ad gangen. Hver størrelse viser, hvor meget hukommelse en så lang chat bruger.',
  'modelPanel.contextHintOver':
    'En så lang chat kræver omkring {needed}, og denne computer har omkring {spare} tilbage, når modellen er indlæst. Lange chats bliver langsommere eller går i stå.',
  'modelPanel.tokens': '{count} tokens',
  'modelPanel.overMemory': '{size} (for stor)',
  'modelPanel.replyLength': 'Svarlængde',
  'modelPanel.replyLengthHint': 'Så langt et enkelt svar højst kan blive, inklusive tænkning.',
  'modelPanel.thinkingLimit': 'Grænse for tænkning',
  'modelPanel.thinkingLimitNone': 'Ingen grænse',
  'modelPanel.thinkingLimitHint':
    'Tænkningen stopper efter {limit} tokens, så der er mindst {answer} tokens af svarlængden tilbage til selve svaret.',
  'modelPanel.thinkingLimitHintNone':
    'Tænkningen kan bruge hele svarlængden. Sæt en grænse, så der er plads til selve svaret.',
  'modelPanel.systemPrompt': 'Systemprompt',
  'modelPanel.systemPromptHint': 'Instruktioner, som modellen følger i alle chats.',
  'modelPanel.systemPromptPlaceholder': 'Ingen',
  'modelPanel.more': 'Mere',
  'modelPanel.temperature': 'Temperatur',
  'modelPanel.temperatureHint': 'Højere giver mere variation. Lavere er mere forudsigeligt.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Begrænser ordvalget til de mest sandsynlige ord. 1 slår det fra.',
  'modelPanel.reset': 'Nulstil til modellens standardværdier',
  'modelPanel.localApi': 'Lokalt API',
  'modelPanel.localApiIntro':
    "Apps, der taler OpenAI's API, kan bruge denne model, mens den er indlæst.",
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Denne model kører på en anden computer. Dine beskeder og filer sendes til den over netværket.',
  'modelPanel.apiAddress': 'Adresse',
  'modelPanel.copyApiAddress': 'Kopier adresse',
  'modelPanel.apiModel': 'Model',
  'modelPanel.copyApiModel': 'Kopier model',
  'modelPanel.fallbackPort':
    'Port {preferred} var i brug, så modellen er på port {port} denne gang.',
  'modelPanel.engineLog': 'Motorlog',
  'modelPanel.engineLogLoading': 'Indlæser…',
  'modelPanel.engineLogEmpty': 'Intet endnu.',
  'modelPanel.engineLogRefresh': 'Genindlæs',
  'modelPanel.engineLogCopy': 'Kopier log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Sæt motoren op',
  'engineSetup.intro':
    'MonstarX Studio kører modeller med MLX. Opsætningen henter Python og motoren til appens egen mappe. Intet andet på denne computer ændres.',
  'engineSetup.start': 'Sæt motoren op',
  'engineSetup.tryAgain': 'Prøv igen',
  'engineSetup.useOwnPython': 'Brug mit eget Python-miljø',
  'engineSetup.installingTitle': 'Sætter motoren op',
  'engineSetup.installingIntro': 'Det tager et par minutter og sker kun én gang.',
  'engineSetup.installingIntroShipped': 'Det tager et øjeblik, men kun første gang.',
  'engineSetup.stepTools': 'Hent installationsprogrammet',
  'engineSetup.stepPython': 'Installer Python',
  'engineSetup.stepEngine': 'Installer MLX-motoren',
  'engineSetup.stepVerify': 'Kontroller, at det virker',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio kører modeller med llama.cpp. Opsætningen henter den udgave, der passer til computerens grafikkort, til appens egen mappe. Intet andet på denne computer ændres.',
  'engineSetup.installingIntroLlama': 'Det tager et minut eller to og sker kun én gang.',
  'engineSetup.stepDownload': 'Hent llama.cpp',
  'engineSetup.stepGraphics': 'Kontroller grafikkortet',

  // Settings.
  'settings.title': 'Indstillinger',
  'settings.appearance': 'Udseende',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Lyst',
  'settings.themeDark': 'Mørkt',
  'settings.apiPort': 'Port til lokalt API',
  'settings.apiPortHint':
    'Andre apps kan nå en indlæst model på {url}. En ændring gælder, næste gang en model indlæses.',
  'settings.share': 'Del på dette netværk',
  'settings.shareHint':
    'Lader andre computere på dette netværk chatte med den model, der er indlæst her, hvis de har adgangsnøglen. macOS spørger måske én gang, om MonstarX Studio må modtage indgående forbindelser.',
  'settings.shareAddress': 'Adresse',
  'settings.shareKey': 'Adgangsnøgle',
  'settings.shareNewKey': 'Ny nøgle',
  'settings.shareKeyHint':
    "Indtast adressen og nøglen i MonstarX Studio på den anden computer eller i en hvilken som helst app, der bruger OpenAI's API. En ny nøgle udelukker alle computere, der havde den gamle.",
  'settings.shareConnected': 'Forbundet',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Installeres og administreres af appen.',
  'settings.engineShipped': 'Følger med appen.',
  'settings.engineCustom': 'Dit miljø: {path}',
  'settings.engineInstalling': 'Installerer…',
  'settings.engineMissing': 'Ikke installeret endnu.',
  'settings.engineSetUp': 'Sæt motoren op',
  'settings.engineReinstall': 'Geninstaller',
  'settings.engineUseBuiltIn': 'Brug den indbyggede motor',
  'settings.engineUseOwnPython': 'Brug min egen Python',
  'settings.engineChooseAnotherPython': 'Vælg en anden Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Intet grafikkort fundet: modeller kører på processoren.',
  'settings.engineProcessorChosen':
    'Modeller kører på processoren, som Grafik er indstillet nedenfor.',
  'settings.engineCheckAgain': 'Tjek igen',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafik',
  'settings.graphicsHint':
    'llama.cpp findes i en udgave til hver type grafikkort. Automatisk vælger den hurtigste, som denne computer kan bruge. En ændring henter den valgte udgave.',
  'settings.graphicsHintShipped':
    'Automatisk kører modeller på grafikkortet, når der er et. Kun processor holder dem væk fra det.',
  'settings.graphicsAuto': 'Automatisk',
  'settings.graphicsCpu': 'Kun processor',
  'settings.modelsFolder': 'Mappe til modeller',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Hentede modeller gemmes i {folder}.',
  'settings.greeting': 'Sig hej, når en model indlæses',
  'settings.greetingHint':
    'Modellen siger hej, så snart den er indlæst. Det varmer den også op, så din første besked får et hurtigt svar.',
  'settings.updates': 'Opdateringer',
  'settings.updatesDisabled': 'Slået fra, mens appen kører fra kildekoden.',
  'settings.updatesAppStore': 'App Store holder MonstarX Studio opdateret.',
  'settings.updatesMicrosoftStore': 'Microsoft Store holder MonstarX Studio opdateret.',
  'settings.updatesLatest': 'Du har den nyeste version.',
  'settings.updatesNotChecked': 'Der er ikke søgt endnu.',
  'settings.updatesChecking': 'Søger…',
  'settings.updatesAvailable': 'Version {version} kan hentes.',
  'settings.updatesDownloading': 'Henter version {version}, {percent} %',
  'settings.updatesReady': 'Version {version} er klar. Den installeres, når appen genstartes.',
  'settings.updatesCheckNow': 'Søg nu',
  'settings.updatesDownload': 'Hent',
  'settings.updatesRestart': 'Genstart for at opdatere',
  'settings.updatesTryAgain': 'Prøv igen',
  'settings.updatesDownloadFromGitHub': 'Hent fra GitHub',
  'settings.autoUpdate': 'Søg automatisk efter opdateringer',
  'settings.autoUpdateHint':
    'Søger på GitHub efter en ny version, når appen starter, og med få timers mellemrum.',
  'settings.advanced': 'Avanceret',
  'settings.menuBar': 'Vis på menulinjen',
  'settings.menuBarHint':
    'Fra menulinjen kan du se den indlæste model, hvor meget hukommelse den bruger, og hvem der er forbundet, og lukke modellen. Når du lukker vinduet, kører MonstarX Studio videre der.',
  'settings.tray': 'Vis i systembakken',
  'settings.trayHint':
    'Fra systembakken kan du se den indlæste model, hvor meget hukommelse den bruger, og hvem der er forbundet, og lukke modellen. Når du lukker vinduet, kører MonstarX Studio videre der.',
  'settings.openAtLogin': 'Åbn ved login',
  'settings.openAtLoginHint': 'Starter MonstarX Studio, når du logger ind på denne computer.',
  'settings.openAtLoginFromSource': 'Tilgængelig i den installerede app.',
  'settings.openAtLoginApproval':
    'Venter på din tilladelse. Slå MonstarX Studio til i Systemindstillinger under Generelt › Loginemner.',
  'settings.openLoginItems': 'Åbn Loginemner',
  'settings.openAtLoginInSystem':
    'Windows starter MonstarX Studio, når du logger på, når du har slået det til i Indstillinger under Apps › Start.',
  'settings.openStartupApps': 'Åbn Start-indstillinger',
  'settings.startInMenuBar': 'Start på menulinjen',
  'settings.startInMenuBarHint':
    'Ved login starter MonstarX Studio uden et vindue. Åbn vinduet fra menulinjen, når du har brug for det.',
  'settings.startInTray': 'Start i systembakken',
  'settings.startInTrayHint':
    'Ved login starter MonstarX Studio uden et vindue. Åbn vinduet fra systembakken, når du har brug for det.',
  'settings.startupModel': 'Indlæs en model ved start',
  'settings.startupModelHint':
    'Hver gang MonstarX Studio starter, indlæses denne model med sine gemte indstillinger, klar til dig, andre apps og andre computere.',
  'settings.startupModelNone': 'Ingen',
  'settings.about': 'Om',
  'settings.aboutHint': 'Version {version}. Gratis og open source.',
  'settings.aboutOpen': 'Om og ansvarsfraskrivelse',

  // About the app and its makers.
  'about.title': 'Om MonstarX Studio',
  'about.pages': 'Side',
  'about.pageAbout': 'Om',
  'about.pageDisclaimer': 'Ansvarsfraskrivelse',
  'about.version': 'Version {version}',
  'about.summary':
    'Kør en lokal model fra en mappe på din computer, eventuelt med en adapter, bag et enkelt chatvindue og et lokalt API.',
  'about.openSource':
    'MonstarX Studio er et open source-projekt. Alle kan bruge det, læse koden, ændre det og dele det under {license}-licensen.',
  'about.author': 'Forfatter',
  'about.company': 'Virksomhed',
  'about.source': 'Kildekode',
  'about.sourceValue': 'Open source',
  'about.viewOnGitHub': 'Se på GitHub',
  'about.privacy': 'Privatliv',
  'about.privacyValue': 'Indsamler ingen data',
  'about.privacyPolicy': 'Privatlivspolitik',
  'about.responsibility':
    'Kun beregnet til eksperimenter og forskning. Du er ansvarlig for de modeller, du kører, og for, hvad du gør med dem.',
  'about.readDisclaimer': 'Læs ansvarsfraskrivelsen',
  'about.responsibilityStore':
    'Modeller kører på din computer og kan tage fejl. Du vælger de modeller, du kører, og du er ansvarlig for, hvordan du bruger deres svar.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Kun til eksperimenter og forskning. Du er ansvarlig for de modeller, du kører.',
  'disclaimerNote.link': 'Ansvarsfraskrivelse',
  'disclaimerNote.textStore': 'Modeller kan tage fejl. Tjek vigtige oplysninger.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopier kode',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Denne model er der ikke længere.',
  'model.issue.missing.hint':
    'Den er flyttet eller slettet, eller også ligger den på et drev, der ikke er tilsluttet.',
  'model.issue.notAFolder.message': 'Dette er ikke en mappe.',
  'model.issue.notAFolder.hint': 'Vælg den mappe, der indeholder modelfilerne.',
  'model.issue.isAdapter.message': 'Denne mappe er en adapter, ikke en model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Vælg den model, den er lavet til, og tilføj derefter denne mappe med “{button}”.',
  'model.issue.noConfig.message': 'Denne mappe har ingen læsbar config.json.',
  'model.issue.noConfig.hint': 'En modelmappe skal have config.json ved siden af sine vægtfiler.',
  'model.issue.unsupportedArchitecture.message':
    'Den installerede motor kan endnu ikke køre arkitekturen "{architecture}".',
  'model.issue.unsupportedArchitecture.hint':
    'En nyere motor understøtter den måske. Søg efter en opdatering i Indstillinger.',
  'model.issue.gguf.message': 'GGUF-modeller kører ikke på Mac endnu.',
  'model.issue.gguf.hint':
    'De kører i MonstarX Studio til Windows. På en Mac skal du vælge en MLX-model.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Dette er ikke en GGUF-model.',
  'model.issue.notGguf.hint': '{reason} Vælg en .gguf-fil.',
  'model.issue.chooseGguf.hint': 'Vælg modellens .gguf-fil.',
  'model.issue.ggufFolder.message': 'Denne mappe indeholder GGUF-filer. Åbn en af dem i stedet.',
  'model.issue.ggufIsAdapter.message': 'Denne fil er en adapter, ikke en model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Vælg den model, den er lavet til, og tilføj derefter denne fil med “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Denne fil er billeddelen af en model, ikke selve modellen.',
  'model.issue.ggufIsProjector.hint':
    'Vælg modellens primære .gguf-fil. Appen finder denne fil ved siden af og bruger den til billeder.',
  'model.issue.ggufNotFirstPart.message':
    'Dette er en del af en model, der er delt op i flere filer.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Vælg den første del, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'En del af denne model mangler: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Denne model er delt op i {parts} filer. Sørg for, at de alle ligger i samme mappe.',
  'model.issue.mlxNeedsMac.message': 'Dette er en MLX-model, som kun kører på Mac.',
  'model.issue.mlxNeedsMac.hint': 'Hent en GGUF-version af modellen, og vælg dens .gguf-fil.',
  'model.issue.noWeights.message': 'Denne mappe indeholder ingen modelvægte.',
  'model.issue.noWeights.hint':
    'Vælg en mappe, der indeholder .safetensors-filer og en config.json.',
  'model.issue.pytorch.message': 'Dette er en PyTorch-model, ikke en MLX-konvertering.',
  'model.issue.pytorch.hint':
    'Konverter den med mlx_lm.convert, eller hent en MLX-version af modellen.',
  'model.issue.unreadableWeights.message': '{file} kunne ikke læses.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Overførslen er måske ikke fuldført.',
  'model.issue.memoryTight.message':
    'Denne model bruger det meste af computerens GPU-hukommelse ({size} af {limit}).',
  'model.issue.memoryTight.hint': 'Luk andre apps, før du indlæser den, og hold konteksten kort.',
  'model.issue.memoryTooLarge.message':
    'Denne model er større end computerens GPU-hukommelse ({size} af {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Den vil køre meget langsomt eller ikke kunne indlæses. En mindre kvantisering vil fungere bedre.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Denne model bruger det meste af computerens hukommelse ({size} af {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Denne model er større end computerens hukommelse ({size} af {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Denne model er større end grafikkortets hukommelse ({size} af {limit}).',
  'model.issue.memoryPartial.hint':
    'En del af den kører på processoren, hvilket er langsommere. En mindre kvantisering kører hurtigere.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Dette er en PyTorch-adapter (PEFT), ikke en MLX-adapter.',
  'adapter.issue.pytorch.hint':
    'MLX-modeller kræver en adapter, der er trænet eller konverteret med mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Denne mappe er ikke en MLX-adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'En adaptermappe indeholder {weights} og {config}.',
  'adapter.issue.unreadable': 'Adapteren kunne ikke læses.',
  'adapter.issue.wrongModel.message': 'Denne adapter er lavet til en anden model end {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} af de {total} lag, den ændrer, findes ikke i denne model.',
  'adapter.issue.notGgufAdapter.message': 'Denne fil er ikke en GGUF-adapter.',
  'adapter.issue.notGgufAdapter.hint':
    'En GGUF-model kræver en LoRA-adapter, der er konverteret til GGUF, for eksempel med convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Den er lavet til arkitekturen {adapter}, men denne model bruger {model}.',
  'adapter.issue.wrongSize.message': 'Denne adapter passer ikke til {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} af de {total} lag, den ændrer, har en anden størrelse i denne model.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Motoren kunne ikke installeres.',
  'environment.error.installFailed.hint':
    'Kontroller din internetforbindelse, og prøv derefter igen.',
  'environment.error.customPython.message': 'Det valgte Python-miljø kan ikke køre MLX-modeller.',
  'environment.error.customPython.hint':
    'Installer mlx-lm i det, eller skift tilbage til den indbyggede motor i Indstillinger.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Motoren er ikke sat op endnu.',
  'engine.error.notSetUp.hint':
    'Gør opsætningen af motoren færdig, og indlæs derefter modellen igen.',
  'engine.error.noFreePort': 'Der blev ikke fundet en ledig netværksport på denne computer.',
  'engine.error.portTaken.message':
    'En anden app begyndte at bruge port {port}, mens modellen blev indlæst.',
  'engine.error.portTaken.hint': 'Indlæs modellen igen, eller vælg en anden port i Indstillinger.',
  'engine.error.unsupportedArchitecture.message':
    'Motoren kan ikke køre arkitekturen "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'En nyere motor understøtter den måske. Søg efter en opdatering i Indstillinger.',
  'engine.error.outOfMemory.message':
    'Computeren løb tør for hukommelse, mens modellen blev indlæst.',
  'engine.error.outOfMemory.hint': 'Luk andre apps, og prøv igen, eller brug en mindre model.',
  'engine.error.missingFiles.message': 'Der mangler filer i modelmappen.',
  'engine.error.missingFiles.hint':
    'Kontroller, at overførslen er fuldført, og vælg derefter mappen igen.',
  'engine.error.unreadableModel.message': 'Motoren kunne ikke læse denne model.',
  'engine.error.unreadableModel.hint':
    'Den er konverteret i et layout eller til en motorversion, som denne motor ikke forstår.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Billedfilen ved siden af denne model passer ikke til den.',
  'engine.error.projector.hint':
    'Erstat mmproj-filen i mappen med den, der er lavet til denne model, eller fjern den for at indlæse modellen uden billeder.',
  'engine.error.adapter.message': 'Adapteren passer ikke til denne model.',
  'engine.error.adapter.hint': 'Vælg en adapter, der er lavet til denne model.',
  'engine.error.loadFailed.message': 'Modellen kunne ikke indlæses.',
  'engine.error.loadFailed.hint': 'Detaljerne viser, hvad motoren rapporterede.',
  'engine.error.notAnswering.message': 'Motoren indlæste modellen, men begyndte ikke at svare.',
  'engine.error.notAnswering.hint':
    'Indlæs modellen igen. Hvis det bliver ved, kan du prøve en anden port i Indstillinger.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Motoren løb tør for hukommelse og stoppede.',
  'engine.error.crashedOutOfMemory.hint':
    'Indlæs modellen igen med en kortere kontekst, eller luk andre apps.',
  'engine.error.crashed.message': 'Motoren stoppede uventet.',
  'engine.error.crashed.hint': 'Indlæs modellen igen for at fortsætte.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Der er ikke indlæst nogen model.',
  'chat.error.noModel.hint': 'Indlæs en model først.',
  'chat.error.overContextLimit':
    'Denne chat kræver {needed} tokens, men kontekstgrænsen er {limit}. Start en ny chat, forkort beskeden, eller hæv kontekstgrænsen.',
  'chat.error.noAnswer.message': 'Motoren kunne ikke svare.',
  'chat.error.noAnswer.hint': 'Detaljerne viser, hvad den rapporterede.',
  'chat.error.notResponding.message': 'Motoren holdt op med at svare.',
  'chat.error.notResponding.hint': 'Indlæs modellen igen for at fortsætte.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Der kunne ikke søges efter opdateringer.',
  'updates.error.checkFailed.hint': 'Kontroller din internetforbindelse, og prøv igen.',
  'updates.error.installFailed.message': 'Opdateringen kunne ikke installeres.',
  'updates.error.installFailed.hint': 'Du kan hente den nye version fra GitHub i stedet.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Overførslen blev afbrudt.',
  'library.error.network.hint':
    'Kontroller din internetforbindelse, og klik derefter på Prøv igen. Overførslen fortsætter, hvor den blev afbrudt.',
  'library.error.damaged.message': 'En hentet fil var beskadiget.',
  'library.error.damaged.hint': 'Klik på Prøv igen for at hente den på ny.',
  'library.error.unavailable.message': 'Hugging Face tilbyder ikke længere denne model.',
  'library.error.unavailable.hint':
    'Den er måske blevet flyttet eller gjort privat. En nyere version af appen viser den måske igen.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Der er ikke nok ledig plads.',
  'library.error.diskFull.hint':
    'Overførslen kræver {size} mere, og der er {free} ledig plads. Frigør plads, eller vælg en anden mappe til modeller, og klik derefter på Prøv igen.',
  'library.error.diskFullNow.hint':
    'Disken blev fyldt op under overførslen. Frigør plads, og klik derefter på Prøv igen.',
  'library.error.folder.message': 'Der kan ikke gemmes i mappen til modeller.',
  'library.error.folder.hint': 'Vælg en anden mappe til modeller, og klik derefter på Prøv igen.',
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Der findes allerede en mappe med dette navn i mappen til modeller.',
  'library.error.exists.hint': 'Flyt eller omdøb {folder}, og klik derefter på Prøv igen.',
  'library.error.notInFolder': 'Kun modeller i mappen til modeller kan slettes her.',
  'library.error.inUse': 'Denne model er indlæst. Luk den, før du sletter den.',
  'library.error.busy':
    'Vent, til overførslerne er færdige, før du vælger en anden mappe til modeller.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Indtast en adresse som 192.168.1.20 eller studio.local:8090.',
  'network.error.unreachable':
    'Intet svar fra {address}. Kontroller adressen, og at den anden computer er tændt, er på dette netværk og har deling slået til.',
  'network.error.keyNeeded': 'Denne server kræver en adgangsnøgle.',
  'network.error.keyRefused': 'Serveren accepterede ikke adgangsnøglen.',
  'network.error.notModelServer': 'Noget svarede på {address}, men det er ikke en modelserver.',
  'network.error.noModels': 'Denne server har ingen modeller at chatte med.',
  'network.error.modelGone': 'Serveren tilbyder ikke længere den model.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} holdt op med at svare.',
  'network.error.lostHint':
    'Kontroller, at den anden computer er tændt og på dette netværk, og prøv derefter igen.',
  'network.error.shareFailed': 'Delingen kunne ikke starte på port {port}.',
  'network.error.shareFailedHint':
    'En anden app bruger måske den port. Luk den, og slå derefter deling fra og til igen.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Den mappe blev ikke valgt i denne app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Vælg en Python-fortolker',
  'dialog.choosePython.message': 'Vælg python-filen i et miljø, hvor mlx-lm er installeret.',
  'dialog.choosePython.button': 'Brug denne Python',
  'dialog.chooseModel.title': 'Vælg en modelmappe',
  'dialog.chooseModel.button': 'Vælg model',
  'dialog.chooseGguf.title': 'Vælg en GGUF-modelfil',
  'dialog.chooseAdapter.title': 'Vælg en adaptermappe',
  'dialog.chooseGgufAdapter.title': 'Vælg en GGUF-adapterfil',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF-modeller',
  'dialog.chooseAdapter.button': 'Vælg adapter',
  'dialog.chooseModelsFolder.title': 'Vælg, hvor hentede modeller skal gemmes',
  'dialog.chooseModelsFolder.button': 'Brug denne mappe',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Om {app}',
  'menu.app.settings': 'Indstillinger…',
  'menu.app.services': 'Tjenester',
  'menu.app.hide': 'Skjul {app}',
  'menu.app.hideOthers': 'Skjul andre',
  'menu.app.showAll': 'Vis alle',
  'menu.app.quit': 'Slut {app}',
  'menu.file.title': 'Arkiv',
  'menu.file.newChat': 'Ny chat',
  'menu.file.openModel': 'Åbn model…',
  'menu.file.closeWindow': 'Luk vindue',
  'menu.edit.title': 'Rediger',
  'menu.edit.undo': 'Fortryd',
  'menu.edit.redo': 'Gentag',
  'menu.edit.cut': 'Klip',
  'menu.edit.copy': 'Kopier',
  'menu.edit.paste': 'Indsæt',
  'menu.edit.selectAll': 'Vælg alt',
  'menu.view.title': 'Oversigt',
  'menu.view.toggleSidebar': 'Vis/skjul indholdsoversigt',
  'menu.view.toggleModelPanel': 'Vis/skjul modelpanel',
  'menu.view.actualSize': 'Faktisk størrelse',
  'menu.view.zoomIn': 'Zoom ind',
  'menu.view.zoomOut': 'Zoom ud',
  'menu.view.toggleFullScreen': 'Slå fuld skærm til/fra',
  'menu.window.title': 'Vindue',
  'menu.window.minimize': 'Minimer',
  'menu.window.zoom': 'Zoom',
  'menu.window.bringAllToFront': 'Anbring alle forrest',
  'menu.help.title': 'Hjælp',
  'menu.help.disclaimer': 'Ansvarsfraskrivelse',
  'menu.help.github': '{app} på GitHub',
  'menu.help.reportProblem': 'Rapporter et problem',

  'tray.unload': 'Luk model',
  'tray.stopLoading': 'Stop indlæsning',
  'tray.load': 'Indlæs model',
  'tray.noModels': 'Ingen modeller endnu',
  'tray.allModels': 'Alle modeller…',
  'tray.share': 'Del på dette netværk',
  'tray.open': 'Åbn {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Lav',
  'reasoning.effort.medium': 'Mellem',
  'reasoning.effort.high': 'Høj',
  'reasoning.effort.xhigh': 'Ekstra høj',
  'reasoning.effort.max': 'Maksimal',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Lad modellen gøre arbejdet',
  'agent.menuBody':
    'I en mappe, du vælger, læser, skriver og organiserer den filer, kører kommandoer og bruger dine integrationer.',
  'agent.chooseFolder': 'Vælg en mappe…',
  'agent.newFolder': 'Start med en tom mappe',
  'agent.recentFolders': 'Seneste mapper',
  'agent.connectors': 'Integrationer…',
  'agent.turnOff': 'Slå fra',
  'agent.noTools':
    '{model} kan ikke bruge værktøjer og kan derfor ikke arbejde som agent. Vælg en model, der kan.',
  'agent.mode.label': 'Hvornår agenten spørger',
  'agent.mode.ask': 'Spørg først',
  'agent.mode.askHint': 'Du ser og godkender hver ændring og kommando, før den udføres.',
  'agent.mode.auto': 'Arbejd selvstændigt',
  'agent.mode.autoHint':
    'Agenten ændrer filer og kører kommandoer i mappen uden at spørge. Den spørger før alt, der rækker ud over mappen.',
  'agent.mode.autoHintCommands':
    'Agenten ændrer filer i mappen uden at spørge. Den spørger før hver kommando.',
  'agent.empty.title': 'Hvad skal der gøres?',
  'agent.empty.body':
    '{model} arbejder i “{folder}”. Du ser hvert trin og kan fortryde ændringerne.',
  'agent.empty.context':
    'Denne model har nu plads til {count} tokens. En agent arbejder bedre med flere.',
  'agent.empty.raise': 'Brug {count}',
  'agent.sentTo': 'Det, den læser i mappen, sendes til {place}, hvor denne model kører.',
  'agent.placeholder': 'Beskriv en opgave',
  'agent.contextHint':
    '{used} af {limit} tokens i brug. Når en chat vokser ud over konteksten, opsummeres dens ældre dele.',
  'agent.step.read': 'Læs',
  'agent.step.list': 'Gennemse',
  'agent.step.search': 'Søg',
  'agent.step.write': 'Skriv',
  'agent.step.edit': 'Rediger',
  'agent.step.move': 'Flyt',
  'agent.step.delete': 'Slet',
  'agent.step.folder': 'Ny mappe',
  'agent.step.sum': 'Beregn',
  'agent.step.command': 'Kør',
  'agent.status.preparing': 'Bliver skrevet',
  'agent.status.asking': 'Venter på dig',
  'agent.status.running': 'Kører',
  'agent.status.done': 'Færdig',
  'agent.status.failed': 'Mislykkedes',
  'agent.status.refused': 'Ikke tilladt',
  'agent.status.stopped': 'Stoppet',
  'agent.step.noOutput': 'Intet output',
  'agent.step.notShown': 'Indholdet vises ikke: det er ikke tekst, eller det er for stort.',
  'agent.writing': 'Skriver næste trin, {count} tokens',
  'agent.compacted': 'Ældre dele af denne chat blev opsummeret for at skabe plads.',
  'agent.ask.change': 'Vil du tillade denne ændring?',
  'agent.ask.command': 'Vil du køre denne kommando?',
  'agent.ask.connector': 'Vil du bruge {connector}?',
  'agent.ask.reachFolder': 'Den kan kun ændre filer i denne mappe og har ingen internetadgang.',
  'agent.ask.reachInternet': 'Den bruger internettet og kan kun ændre filer i denne mappe.',
  'agent.ask.reachAll': 'Den har adgang til alt det på denne computer, som du selv har adgang til.',
  'agent.ask.gitHook':
    'Git kører selv denne fil, for eksempel når du laver et commit. Tillad det kun, hvis du ved, hvad den gør.',
  'agent.ask.allow': 'Tillad',
  'agent.ask.always': 'Altid i denne chat',
  'agent.ask.alwaysChanges': 'Tillader alle filændringer i denne mappe i resten af denne chat',
  'agent.ask.alwaysCommands':
    'Tillader alle kommandoer, der ikke rækker længere end denne, i resten af denne chat',
  'agent.ask.alwaysThis': 'Tillader præcis dette i resten af denne chat',
  'agent.ask.alwaysTool':
    'Tillader dette værktøj i resten af denne chat, uanset hvad det bliver bedt om',
  'agent.ask.no': 'Tillad ikke',
  'agent.changed': 'Ændrede filer: {count}',
  'agent.undo': 'Fortryd',
  'agent.undone': 'Ændringerne er fortrudt',
  'agent.undoSkipped': 'Ikke gendannet, fordi de er blevet ændret siden: {files}',
  'agent.replaced.trash': 'Det, der var der før, ligger i papirkurven: {name}',
  'agent.replaced.recycleBin': 'Det, der var der før, ligger i papirkurven: {name}',
  'agent.replaced.folder': 'Det, der var der før, ligger nu i mappen {name}',
  'agent.undoPartial':
    'Der kunne ikke gemmes en kopi af nogle af filerne, så ikke alt kan fortrydes.',
  'agent.undoFirst': 'Fortryd først de ændringer, dette svar har lavet, eller skriv en ny besked.',
  'agent.notify.asking': 'Agenten har brug for din tilladelse',
  'agent.notify.done': 'Agenten er færdig',
  'agent.error.folderTooWide':
    'En agent kan ikke arbejde i denne mappe, fordi den indeholder systemfiler, nøgler eller alle dine filer. Vælg en mappe, der kun indeholder det, agenten skal bruge.',
  'agent.error.folderGone': 'Denne mappe findes ikke længere: {folder}',
  'agent.error.busy': 'Agenten arbejder stadig i denne chat.',
  'agent.error.nothingToUndo': 'Der er ikke mere at fortryde.',
  'agent.undoneFolder': 'Fortrudte ændringer {time}',
  'agent.error.ended': 'Agenten stoppede uventet. Send en besked for at fortsætte.',
  'dialog.chooseAgentFolder.title': 'Vælg en mappe, som agenten skal arbejde i',
  'dialog.startProgram.title': 'Vil du starte dette program for agenten?',
  'dialog.startProgram.body':
    'Det starter, hver gang en agent arbejder, og kan gøre alt det på denne computer, som du selv kan. Fortsæt kun, hvis du ved, hvad det er.',
  'dialog.startProgram.button': 'Start',
  'connectors.title': 'Integrationer',
  'connectors.hint':
    'Tjenester og programmer, der giver agenten flere værktøjer, for eksempel til noter, kalender eller kodehosting. Alt, der taler MCP, Model Context Protocol, fungerer.',
  'connectors.add': 'Tilføj…',
  'connectors.tools': 'Værktøjer: {count}',
  'connectors.connecting': 'Opretter forbindelse…',
  'connectors.needsSignIn': 'Du skal logge ind.',
  'connectors.signIn': 'Log ind…',
  'connectors.finishInBrowser': 'Gør login færdigt i din browser.',
  'connectors.check': 'Tjek igen',
  'connectors.edit': 'Rediger {name}',
  'connectors.remove': 'Fjern',
  'connectors.addTitle': 'Tilføj en integration',
  'connectors.editTitle': 'Rediger integrationen',
  'connectors.name': 'Navn',
  'connectors.kind': 'Type',
  'connectors.web': 'Tjeneste på nettet',
  'connectors.program': 'Program på denne computer',
  'connectors.address': 'Adresse',
  'connectors.command': 'Kommando',
  'connectors.commandHint': 'Som du ville skrive den i en terminal.',
  'connectors.keys': 'Nøgler',
  'connectors.keysHintWeb':
    'Kun hvis tjenesten beder om dem. De sendes som headere og gemmes krypteret. En tjeneste med eget login åbnes i stedet i din browser.',
  'connectors.keysHintProgram':
    'Kun hvis programmet beder om dem. Det får dem som miljøvariabler, og de gemmes krypteret.',
  'connectors.addKey': 'Tilføj en nøgle',
  'connectors.keyName': 'Nøglens navn',
  'connectors.keyValue': 'Værdi',
  'connectors.keySaved': 'Gemt',
  'connectors.removeKey': 'Fjern {name}',
  'connectors.trustWeb':
    'Agenten kan sende det, den læser, til denne tjeneste. Tilføj kun tjenester, du har tillid til.',
  'connectors.trustProgram':
    'Programmet kan gøre alt det på denne computer, som du selv kan. Tilføj kun programmer, du har tillid til.',
  'connectors.save': 'Gem',
  'connectors.error.name': 'Giv integrationen et navn.',
  'connectors.error.address': 'Indtast den fulde adresse, som starter med https://',
  'connectors.error.program': 'Indtast den kommando, der starter programmet.',
  'connectors.error.secret':
    '“{name}” kan ikke bruges. Kontroller navnet og værdien for mellemrum og linjeskift.',
  'connectors.error.timeout': 'Der kom ikke svar i tide.',
}
