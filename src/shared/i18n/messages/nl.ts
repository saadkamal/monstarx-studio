import type { Messages } from '..'

/** Dutch. */
export const nl: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Nog niet beschikbaar op deze computer',
  'unsupported.body':
    'MonstarX Studio draait modellen met MLX, en daarvoor is een Mac met Apple silicon nodig. Ondersteuning voor Windows, via llama.cpp, komt eraan.',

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
  'topBar.modelLoading': '{model} wordt geladen',
  'topBar.modelFailed': '{model} is niet geladen',
  'topBar.noModel': 'Geen model geladen',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Klaar wanneer jij dat bent',
  'conversation.emptyBody': '{model} is geladen en draait volledig op deze computer.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Kies een model',
  'chooser.intro':
    'Kies de map van een MLX-model op deze computer. Je kunt een adapter toevoegen voordat het wordt geladen.',
  'chooser.chooseFolder': 'Kies modelmap',
  'chooser.loadedNow': 'Nu geladen',
  'chooser.inMemory': '{size} in het geheugen',
  'chooser.unload': 'Ontlaad',
  'chooser.recent': 'Recent',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alle modellen',
  'modelReview.showInFolder': 'Toon in map',
  'modelReview.format': 'Formaat',
  'modelReview.architecture': 'Architectuur',
  'modelReview.size': 'Grootte',
  'modelReview.fits': 'Past in het geheugen',
  'modelReview.tightFit': 'Past maar net in het geheugen',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} wordt in het geheugen geladen',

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
  'modelPanel.thinking': 'Nadenken',
  'modelPanel.thinkingHint': 'Laat het model nadenken voordat het antwoordt. Trager, vaak beter.',
  'modelPanel.thinkingOn': 'Aan',
  'modelPanel.thinkingOff': 'Uit',
  'modelPanel.context': 'Context',
  'modelPanel.contextHint':
    'Hoeveel van de chat het model in één keer ziet. Meer context kost meer geheugen.',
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
  'engineSetup.stepTools': 'Installatieprogramma downloaden',
  'engineSetup.stepPython': 'Python installeren',
  'engineSetup.stepEngine': 'MLX-engine installeren',
  'engineSetup.stepVerify': 'Controleren of het werkt',

  // Settings.
  'settings.title': 'Instellingen',
  'settings.appearance': 'Weergave',
  'settings.themeSystem': 'Systeem',
  'settings.themeLight': 'Licht',
  'settings.themeDark': 'Donker',
  'settings.apiPort': 'Poort van lokale API',
  'settings.apiPortHint':
    'Andere apps bereiken een geladen model via {url}. Een wijziging gaat in zodra er opnieuw een model wordt geladen.',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Geïnstalleerd en beheerd door de app.',
  'settings.engineCustom': 'Je eigen omgeving: {path}',
  'settings.engineInstalling': 'Installeren…',
  'settings.engineMissing': 'Nog niet geïnstalleerd.',
  'settings.engineSetUp': 'Configureer engine',
  'settings.engineReinstall': 'Installeer opnieuw',
  'settings.engineUseBuiltIn': 'Gebruik ingebouwde engine',
  'settings.engineUseOwnPython': 'Gebruik eigen Python',
  'settings.engineChooseAnotherPython': 'Kies een andere Python',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': 'Uit zolang de app vanuit de broncode draait.',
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
  'about.responsibility':
    'Uitsluitend bedoeld voor experimenten en onderzoek. Je bent zelf verantwoordelijk voor de modellen die je draait en voor wat je ermee doet.',
  'about.readDisclaimer': 'Lees de disclaimer',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Alleen voor experimenten en onderzoek. Je bent zelf verantwoordelijk voor de modellen die je draait.',
  'disclaimerNote.link': 'Disclaimer',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopieer code',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'GGUF-modellen worden nog niet ondersteund.',
  'model.issue.gguf.hint':
    'Ondersteuning voor GGUF via llama.cpp staat gepland. Kies voorlopig een MLX-model.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Die map is niet in deze app gekozen.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Kies een Python-interpreter',
  'dialog.choosePython.message':
    'Kies het python-bestand van een omgeving waarin mlx-lm is geïnstalleerd.',
  'dialog.choosePython.button': 'Gebruik deze Python',
  'dialog.chooseModel.title': 'Kies een modelmap',
  'dialog.chooseModel.button': 'Kies model',
  'dialog.chooseAdapter.title': 'Kies een adaptermap',
  'dialog.chooseAdapter.button': 'Kies adapter',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimaal',
  'reasoning.effort.low': 'Laag',
  'reasoning.effort.medium': 'Gemiddeld',
  'reasoning.effort.high': 'Hoog',
  'reasoning.effort.xhigh': 'Extra hoog',
  'reasoning.effort.max': 'Maximaal',
}
