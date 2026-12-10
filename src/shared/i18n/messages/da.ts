import type { Messages } from '..'

/** Danish. */
export const da: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Ikke på denne computer endnu',
  'unsupported.body':
    'MonstarX Studio kører modeller med MLX, som kræver en Mac med Apple Silicon. Understøttelse af Windows via llama.cpp er på vej.',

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
  'topBar.modelLoading': 'Indlæser {model}',
  'topBar.modelFailed': '{model} blev ikke indlæst',
  'topBar.noModel': 'Ingen model indlæst',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Klar, når du er',
  'conversation.emptyBody': '{model} er indlæst og kører udelukkende på denne computer.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Vælg en model',
  'chooser.intro':
    'Vælg mappen med en MLX-model på denne computer. Du kan tilføje en adapter, før modellen indlæses.',
  'chooser.chooseFolder': 'Vælg modelmappe',
  'chooser.loadedNow': 'Indlæst nu',
  'chooser.inMemory': '{size} i hukommelsen',
  'chooser.unload': 'Luk model',
  'chooser.recent': 'Seneste',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alle modeller',
  'modelReview.showInFolder': 'Vis i mappe',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arkitektur',
  'modelReview.size': 'Størrelse',
  'modelReview.fits': 'Kan være i hukommelsen',
  'modelReview.tightFit': 'Kan knap være i hukommelsen',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Indlæser {size} i hukommelsen',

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
  'modelPanel.thinking': 'Tænkning',
  'modelPanel.thinkingHint': 'Lader modellen ræsonnere, før den svarer. Langsommere, ofte bedre.',
  'modelPanel.thinkingOn': 'Til',
  'modelPanel.thinkingOff': 'Fra',
  'modelPanel.context': 'Kontekst',
  'modelPanel.contextHint':
    'Hvor meget af chatten modellen ser ad gangen. Mere kontekst bruger mere hukommelse.',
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
  'engineSetup.stepTools': 'Hent installationsprogrammet',
  'engineSetup.stepPython': 'Installer Python',
  'engineSetup.stepEngine': 'Installer MLX-motoren',
  'engineSetup.stepVerify': 'Kontroller, at det virker',

  // Settings.
  'settings.title': 'Indstillinger',
  'settings.appearance': 'Udseende',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Lyst',
  'settings.themeDark': 'Mørkt',
  'settings.apiPort': 'Port til lokalt API',
  'settings.apiPortHint':
    'Andre apps kan nå en indlæst model på {url}. En ændring gælder, næste gang en model indlæses.',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Installeres og administreres af appen.',
  'settings.engineCustom': 'Dit miljø: {path}',
  'settings.engineInstalling': 'Installerer…',
  'settings.engineMissing': 'Ikke installeret endnu.',
  'settings.engineSetUp': 'Sæt motoren op',
  'settings.engineReinstall': 'Geninstaller',
  'settings.engineUseBuiltIn': 'Brug den indbyggede motor',
  'settings.engineUseOwnPython': 'Brug min egen Python',
  'settings.engineChooseAnotherPython': 'Vælg en anden Python',
  'settings.updates': 'Opdateringer',
  'settings.updatesDisabled': 'Slået fra, mens appen kører fra kildekoden.',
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
  'about.responsibility':
    'Kun beregnet til eksperimenter og forskning. Du er ansvarlig for de modeller, du kører, og for, hvad du gør med dem.',
  'about.readDisclaimer': 'Læs ansvarsfraskrivelsen',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Kun til eksperimenter og forskning. Du er ansvarlig for de modeller, du kører.',
  'disclaimerNote.link': 'Ansvarsfraskrivelse',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopier kode',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'GGUF-modeller understøttes ikke endnu.',
  'model.issue.gguf.hint':
    'Understøttelse af GGUF via llama.cpp er planlagt. Vælg en MLX-model indtil videre.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Den mappe blev ikke valgt i denne app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Vælg en Python-fortolker',
  'dialog.choosePython.message': 'Vælg python-filen i et miljø, hvor mlx-lm er installeret.',
  'dialog.choosePython.button': 'Brug denne Python',
  'dialog.chooseModel.title': 'Vælg en modelmappe',
  'dialog.chooseModel.button': 'Vælg model',
  'dialog.chooseAdapter.title': 'Vælg en adaptermappe',
  'dialog.chooseAdapter.button': 'Vælg adapter',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Lav',
  'reasoning.effort.medium': 'Mellem',
  'reasoning.effort.high': 'Høj',
  'reasoning.effort.xhigh': 'Ekstra høj',
  'reasoning.effort.max': 'Maksimal',
}
