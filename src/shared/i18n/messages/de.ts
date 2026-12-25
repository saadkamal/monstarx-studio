import type { Messages } from '..'

/** German. */
export const de: Messages = {
  'router.review': 'Vom anderen Modell prüfen lassen',
  'router.reviewPrompt':
    'Prüfe diese Antwort. Nenne mögliche Fehler und schlage Verbesserungen vor.',
  'router.needKey': 'OpenRouter-API-Schlüssel verbinden',
  'router.getKey': 'API-Schlüssel anfordern',
  'router.notice':
    'Deine Anfragen und Anhänge gehen an OpenRouter und den jeweiligen Anbieter. Es gelten deine OpenRouter-Tarife.',
  'router.search': 'Nach Modell oder Anbieter suchen',
  'router.free': 'Kostenlos',
  'router.noMatches': 'Keine Modelle entsprechen diesen Filtern.',
  'router.compare': 'Mit lokalem Modell vergleichen',
  'router.chooseLocal': 'Lade ein lokales Modell zum Vergleich.',
  'router.loadLocal': 'Lade {model}, um diesen Vergleich fortzusetzen.',
  'router.pairedHint':
    'Beide Modelle beantworten jede Anfrage. Bei Rückfragen sieht jedes nur seine eigenen bisherigen Antworten.',
  'router.follow': 'Mit diesem Modell fortfahren',
  'router.context': '{count} Kontext-Token',
  'router.rates': '{input} Eingabe · {output} Ausgabe pro 1 Mio. Token',
  'router.catalogError': 'OpenRouter konnte deine Modelle nicht auflisten.',
  'router.keyStorage': 'Auf diesem Computer ist kein sicherer Schlüsselspeicher verfügbar.',
  'router.unavailable': 'Dieser Schlüssel hat keinen Zugriff mehr auf das Modell.',
  'router.interrupted': 'Der Anbieter hat die Antwort unterbrochen.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Bevor du beginnst',
  'welcome.intro':
    'MonstarX Studio führt KI-Modelle auf deinem eigenen Computer aus. Bitte lies zuerst Folgendes.',
  'welcome.pointResearch': 'Die App ist ausschließlich für Experimente und Forschung bestimmt.',
  'welcome.pointResponsibility':
    'Sie enthält kein Modell. Du wählst, was geladen wird, und du bist verantwortlich für die Modelle, die du ausführst, und dafür, was du mit ihren Ausgaben machst.',
  'welcome.pointAbliterated':
    'Bei manchen Modellen, oft als „abliterated“ oder unzensiert bezeichnet, wurde das Sicherheitsverhalten entfernt. Wenn du ein solches Modell ausführst, tust du das vollständig auf eigenes Risiko.',
  'welcome.pointLiability':
    'Die Software wird so bereitgestellt, wie sie ist, ohne jede Gewährleistung. Wir übernehmen keine Haftung dafür, wie sie verwendet wird.',
  'welcome.acceptance': 'Wenn du fortfährst, akzeptierst du den vollständigen Haftungsausschluss.',
  'welcome.readDisclaimer': 'Vollständigen Haftungsausschluss lesen',
  'welcome.backToSummary': 'Zurück zur Zusammenfassung',
  'welcome.englishOnly': 'Der vollständige Haftungsausschluss ist auf Englisch.',
  'welcome.accept': 'Ich habe verstanden',
  'welcome.quit': 'Beenden',
  'welcomeStore.title': 'Willkommen bei MonstarX Studio',
  'welcomeStore.intro': 'Leistungsstarke KI-Modelle, direkt auf deinem Computer.',
  'welcomeStore.pointOffline':
    'Funktioniert offline. Im Flugzeug, im Zug, überall: Sobald ein Modell auf deinem Computer ist, brauchst du keine Internetverbindung mehr.',
  'welcomeStore.pointFree': 'Lokale Chats sind kostenlos, ohne Konto oder Tokengebühren.',
  'welcomeStore.pointPrivate':
    'In lokalen Chats bleiben deine Anfragen und Dateien auf diesem Computer.',
  'welcomeStore.pointCareful':
    'Wie jede KI können Modelle Fehler machen, überprüfe also alles Wichtige. Du kannst Antworten direkt in der App melden.',
  'welcomeStore.start': 'Loslegen',

  // The language list.
  'language.label': 'Sprache',
  'language.choose': 'Sprache auswählen',
  'language.search': 'Sprachen durchsuchen',
  'language.system': 'Wie auf diesem Gerät',
  'language.systemDetail': 'Derzeit {language}',
  'language.noMatch': 'Keine Sprache passt zu „{query}“.',

  // Small controls used everywhere.
  'common.close': 'Schließen',
  'common.cancel': 'Abbrechen',
  'common.copy': 'Kopieren',
  'common.copied': 'Kopiert',
  'common.copyDetails': 'Details kopieren',
  'common.memoryInUse': '{size} Arbeitsspeicher belegt',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Noch nicht auf diesem Computer',
  'unsupported.body':
    'MonstarX Studio führt Modelle auf einem Mac mit Apple Chip über MLX aus und unter Windows über llama.cpp. Auf diesem Computer ist das nicht möglich.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Seitenleiste einblenden',
  'sidebar.hide': 'Seitenleiste ausblenden',
  'sidebar.newChat': 'Neuer Chat',
  'sidebar.empty': 'Deine Chats erscheinen hier.',
  'sidebar.groupToday': 'Heute',
  'sidebar.groupYesterday': 'Gestern',
  'sidebar.groupPrevious7Days': 'Letzte 7 Tage',
  'sidebar.groupPrevious30Days': 'Letzte 30 Tage',
  'sidebar.groupOlder': 'Älter',
  'sidebar.untitledChat': 'Neuer Chat',
  'sidebar.deleteChat': 'Chat löschen',
  'sidebar.confirmDelete': 'Löschen',
  'sidebar.models': 'Modelle',
  'sidebar.settings': 'Einstellungen',
  'sidebar.updateAvailable': 'Update verfügbar',
  'sidebar.updateReady': 'Update bereit',
  'sidebar.updateVersion': 'Version {version}',
  'sidebar.updateDownload': 'Herunterladen',
  'sidebar.updateRestart': 'Neu starten',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Modelleinstellungen einblenden',
  'topBar.hideModelSettings': 'Modelleinstellungen ausblenden',
  'topBar.modelReady': '{model} · Bereit · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Bereit · auf {host}',
  'topBar.modelLoading': '{model} wird geladen',
  'topBar.modelFailed': '{model} wurde nicht geladen',
  'topBar.noModel': 'Kein Modell geladen',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Bereit, wenn du es bist',
  'conversation.emptyBody': '{model} ist geladen und läuft vollständig auf diesem Computer.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} läuft auf {host}. Deine Nachrichten werden über das Netzwerk dorthin gesendet.',
  'conversation.emptyBodyWithAdapter':
    '{model} mit {adapter} ist geladen und läuft vollständig auf diesem Computer.',
  'conversation.scrollToLatest': 'Zur neuesten Nachricht scrollen',
  'conversation.loadingModel': '{model} wird geladen …',
  'conversation.showLoading': 'Anzeigen',
  'conversation.noModel': 'Lade ein Modell, um diesen Chat fortzusetzen.',
  'conversation.chooseModel': 'Modell auswählen',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Bearbeiten und erneut senden',
  'message.editField': 'Nachricht bearbeiten',
  'message.sendEdit': 'Senden',
  'message.retry': 'Erneut versuchen',
  'report.open': 'Diese Antwort melden',
  'report.title': 'Diese Antwort melden',
  'report.intro':
    'Wenn eine Antwort schädlich oder anstößig ist, sag uns bitte Bescheid. Deine E-Mail-App öffnet sich mit einer Meldung an {email}, und es wird nichts gesendet, bevor du sie abschickst.',
  'report.contents':
    'Die Meldung enthält die Antwort, den Namen des Modells und die Version der App. Deine Nachricht ist nicht dabei; füge sie hinzu, wenn es hilft.',
  'report.prompt': 'Was war an dieser Antwort falsch?',
  'report.send': 'E-Mail öffnen',
  'report.copy': 'Meldung kopieren',
  'message.waiting': 'Warten auf das Modell',
  'message.reading': 'Chat wird gelesen, {processed} von {total} Token',
  'message.thinking': 'Denkt nach',
  'message.thinkingFor': 'Denkt seit {duration} nach',
  'message.thoughts': 'Gedanken',
  'message.thoughtFor': '{duration} nachgedacht',
  'message.stopped': 'Gestoppt',
  'message.lengthLimit': 'Maximale Antwortlänge erreicht',
  'message.continue': 'Fortsetzen',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Erhöhe „{setting}“ in den Modelleinstellungen, um längere Antworten zu erhalten.',
  'message.speed': '{rate} Token/s',
  'message.timeToFirstToken': '{duration} bis zum ersten Token',
  'message.replyTokens': '{count} Token',
  'message.promptTokens':
    'Prompt: {prompt} Token, davon {cached} aus der vorherigen Runde wiederverwendet',

  // The composer: where messages are written.
  'composer.label': 'Nachricht',
  'composer.placeholder': 'Stelle irgendeine Frage',
  'composer.send': 'Senden',
  'composer.stop': 'Stoppen (Esc)',
  'composer.busyElsewhere': 'In einem anderen Chat läuft noch eine Antwort',
  'composer.modelHint': '{model}. Klicken für Modelleinstellungen.',
  'composer.modelHintWithAdapter':
    '{model} mit dem Adapter {adapter}. Klicken für Modelleinstellungen.',
  'composer.thinking': 'Nachdenken',
  'composer.thinkingOff': 'Nachdenken aus',
  'composer.thinkingEffort': 'Nachdenken · {effort}',
  'composer.thinkingHint': 'Das Modell vor der Antwort nachdenken lassen',
  'composer.thinkingChoiceOff': 'Aus',
  'composer.contextHint':
    '{used} von {limit} Token belegt. Wird ein Chat länger als der Kontext, werden seine ältesten Nachrichten weggelassen.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Die angehängten Dateien belegen etwa {count} Token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Dateien anhängen',
  'composer.dropFiles': 'Dateien zum Anhängen hier ablegen',
  'composer.removeFile': '{name} entfernen',
  'composer.readingFile': 'Wird gelesen …',
  'composer.dismissProblems': 'Schließen',
  'composer.imagesNotRead':
    'Dieses Modell kann keine Bilder lesen. Entferne sie, um die Nachricht zu senden.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Etwa {count} Token',
  'attachment.viewImage': '{name} ansehen',
  'attachment.viewText': 'Aus {name} gelesenen Text anzeigen',
  'attachment.textNote': 'Das ist der Text, den das Modell aus der Datei liest.',
  'attachment.problem.unsupported':
    '{name} kann nicht angehängt werden. Du kannst Text- und Codedateien, PDFs, Word-, Excel-, PowerPoint- und OpenDocument-Dateien sowie Bilder anhängen.',
  'attachment.problem.convertFirst':
    '{name} liegt in einem älteren Format oder einem Apple-Format vor. Speichere die Datei als PDF oder als neuere Word-, Excel- oder PowerPoint-Datei, um sie anzuhängen.',
  'attachment.problem.imageFormat':
    '{name} liegt in einem Bildformat vor, das hier nicht gelesen werden kann. Hänge stattdessen ein PNG, JPEG, WebP oder GIF an.',
  'attachment.problem.imagesUnsupported':
    '{name} ist ein Bild, und dieses Modell kann keine Bilder lesen.',
  'attachment.problem.tooLarge': '{name} ist zu groß zum Anhängen.',
  'attachment.problem.tooLong': '{name} enthält mehr Text, als ein Modell auf einmal lesen kann.',
  'attachment.problem.noText':
    '{name} enthält keinen lesbaren Text. Ein gescanntes Dokument besteht nur aus Bildern seiner Seiten.',
  'attachment.problem.locked':
    '{name} ist passwortgeschützt. Speichere eine Kopie ohne Passwort, um sie anzuhängen.',
  'attachment.problem.unreadable':
    '{name} konnte nicht gelesen werden. Möglicherweise ist die Datei beschädigt.',
  'attachment.problem.tooMany': 'Eine Nachricht kann bis zu {count} Dateien enthalten.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Sag Hallo und stell dich in einem kurzen Satz vor.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Modell auswählen',
  'chooser.intro':
    'Lade unten ein Modell herunter oder öffne den Ordner eines MLX-Modells auf diesem Computer. Vor dem Laden kannst du einen Adapter hinzufügen.',
  'chooser.chooseFolder': 'Modellordner auswählen',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Lade unten ein Modell herunter oder öffne eine GGUF-Modelldatei auf diesem Computer. Vor dem Laden kannst du einen Adapter hinzufügen.',
  'chooser.chooseFile': 'GGUF-Datei auswählen',
  'chooser.loadedNow': 'Aktuell geladen',
  'chooser.inMemory': '{size} im Arbeitsspeicher',
  'chooser.unload': 'Entladen',
  'chooser.connect': 'Mit einem Server verbinden',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Auf {host}',
  'chooser.disconnect': 'Trennen',

  // Connecting to a model on another computer.
  'connect.title': 'Mit einem Server verbinden',
  'connect.intro':
    'Chatte mit einem Modell, das auf einem anderen Computer läuft: in einem anderen MonstarX Studio, das sein Modell freigibt, in LM Studio, in Ollama oder auf einem beliebigen Server mit OpenAI-kompatibler API.',
  'connect.found': 'In diesem Netzwerk',
  'connect.search': 'Netzwerk durchsuchen',
  'connect.searching': 'Suche läuft …',
  'connect.looking': 'Wird gesucht …',
  'connect.nothingFound':
    'Noch nichts gefunden. Kopien von MonstarX Studio, die ein Modell freigeben, erscheinen hier automatisch. Durchsuche das Netzwerk, um LM Studio und Ollama auf anderen Computern zu finden.',
  'connect.thisComputer': 'Dieser Computer',
  'connect.address': 'Adresse',
  'connect.addressPlaceholder': '192.168.1.20 oder studio.local:8090',
  'connect.key': 'Zugriffsschlüssel',
  'connect.keyPlaceholder': 'Falls der Server einen hat',
  'connect.connect': 'Verbinden',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Server',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} auf {host}',
  'connect.use': 'Verwenden',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-kompatibler Server',

  'connections.title': 'In diesem Netzwerk freigegeben',
  'connections.none': 'Keine Computer verbunden',
  'connections.one': '1 Computer verbunden',
  'connections.many': '{count} Computer verbunden',
  'connections.replying': 'Antwort wird geschrieben',
  'connections.present': 'Verbunden',
  'connections.activeNow': 'Gerade aktiv',
  'connections.lastSeen': 'Letzte Anfrage {time}',
  'connections.computerReplying': '{computer} (Antwort wird geschrieben)',
  'connections.hint':
    'Andere Computer verbinden sich mit dieser Adresse und dem Zugriffsschlüssel aus den Einstellungen.',
  'connections.settings': 'Freigabeeinstellungen',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Deine Modelle',
  'chooser.deleteModel': 'Modell löschen',
  'chooser.confirmDelete': 'Löschen',
  'chooser.removeFromList': 'Aus der Liste entfernen',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Modell herunterladen',
  'download.button': 'Herunterladen',
  'download.open': 'Öffnen',
  'download.resume': 'Fortsetzen',
  'download.retry': 'Erneut versuchen',
  'download.cancel': 'Download abbrechen',
  // Shown while another download runs first.
  'download.waiting': 'Wartet',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'noch {time}',
  'download.paused': 'Pausiert bei {percent}',
  'download.showMore':
    'Modelle anzeigen, die mehr Arbeitsspeicher brauchen, als dieser Computer hat ({count})',
  'download.showLess': 'Modelle ausblenden, die mehr Arbeitsspeicher brauchen',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Downloads werden in {folder} gespeichert.',
  'download.changeFolder': 'Ändern',
  'download.changeFolderBusy':
    'Der Speicherort kann geändert werden, sobald die Downloads abgeschlossen sind.',
  'download.sourceLink': 'Originalmodell auf Hugging Face öffnen',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Details einblenden',
  'download.hideDetails': 'Details ausblenden',
  'download.madeBy': 'Entwickelt von',
  'download.released': 'Veröffentlicht',
  'download.parameters': 'Parameter',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, davon {active} aktiv',
  'download.license': 'Lizenz',
  'download.original': 'Originalmodell',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Download von',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Alltag',
  'download.strength.reasoning': 'Logisches Denken',
  'download.strength.coding': 'Programmieren',
  'download.strength.lightweight': 'Klein und schnell',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alle Modelle',
  'modelReview.showInFolder': 'Im Ordner anzeigen',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architektur',
  'modelReview.size': 'Größe',
  'modelReview.fits': 'Passt in den Arbeitsspeicher',
  'modelReview.tightFit': 'Passt knapp in den Arbeitsspeicher',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Teilweise auf dem Prozessor',
  'modelReview.tooLarge': 'Größer als der Arbeitsspeicher',
  'modelReview.context': 'Kontext',
  'modelReview.contextValue': 'Bis zu {count} Token',
  'modelReview.supports': 'Unterstützt',
  'modelReview.supportsThinking': 'Nachdenken',
  'modelReview.supportsImages': 'Bilder',
  'modelReview.supportsTools': 'Tools',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Keiner',
  'modelReview.addAdapter': 'Adapter hinzufügen',
  'modelReview.removeAdapter': 'Entfernen',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind}-Rang {rank}',
  'modelReview.adapterRank': 'Adapter-Rang {rank}',
  'modelReview.adapterLayers': '{count} Schichten',
  'modelReview.load': 'Modell laden',
  'modelReview.tryAgain': 'Erneut versuchen',
  'modelReview.engineSetup':
    'Dieses Modell läuft mit einer neueren Engine-Version. Sie wird beim ersten Laden des Modells installiert, was einmalig ein paar Minuten dauert.',

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} werden in den Arbeitsspeicher geladen',
  'modelLoading.engineSetup': 'Die für dieses Modell nötige Engine-Version wird installiert',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Unbekannt',
  'modelFormat.fullPrecision': 'volle Präzision',
  'modelFormat.bits': '{bits}-Bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-Bit, einige Schichten {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Modelleinstellungen',
  'modelPanel.empty': 'Die Einstellungen erscheinen hier, sobald ein Modell geladen ist.',
  'modelPanel.chooseModel': 'Modell auswählen',
  'modelPanel.adapterOn': 'Adapter aktiv',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'in {time} geladen',
  'modelPanel.changeModel': 'Modell wechseln',
  'modelPanel.unload': 'Entladen',
  'modelPanel.disconnect': 'Trennen',
  'modelPanel.thinking': 'Nachdenken',
  'modelPanel.thinkingHint': 'Lässt das Modell vor der Antwort nachdenken. Langsamer, oft besser.',
  'modelPanel.thinkingOn': 'Ein',
  'memorySaver.label': 'Arbeitsspeicher sparen',
  'memorySaver.compact': 'Kleinere Blöcke',
  'memorySaver.compactHint':
    'Kleinere Blöcke brauchen weniger Zwischenspeicher. Das ganze Modell bleibt geladen. Antworten können länger dauern.',
  'memorySaver.hint':
    'Nutzt deine SSD, damit das Modell nur so viel Arbeitsspeicher belegt. Es ist dasselbe Modell mit langsameren Antworten. Mit mehr Arbeitsspeicher geht es schneller.',
  'memorySaver.imagesHint': 'Bilder brauchen 10 GB.',
  'memorySaver.draftHint': 'Beim ersten Laden werden {size} heruntergeladen.',
  'memorySaver.dense':
    'Für 5 GB, 10 GB und 15 GB ist ein Mixture-of-Experts-Modell nötig, das für jedes Wort nur einen Teil seiner Gewichte nutzt.',
  'memorySaver.incompatible':
    'Für 5 GB, 10 GB und 15 GB ist ein kompatibles MLX-Modell ohne Adapter erforderlich.',
  'memorySaver.draft': 'Entwurfsmodell wird vorbereitet…',
  'modelPanel.thinkingOff': 'Aus',
  'modelPanel.context': 'Kontext',
  'modelPanel.contextHint':
    'Wie viel vom Chat das Modell auf einmal sieht. Mehr Kontext braucht mehr Arbeitsspeicher.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Das Modell wurde mit {loaded} Token geladen. Lade es neu, um den längeren Kontext zu nutzen.',
  'modelPanel.reload': 'Neu laden',
  'modelPanel.contextHintMemory':
    'Wie viel vom Chat das Modell auf einmal sieht. Jede Größe zeigt, wie viel Arbeitsspeicher ein so langer Chat belegt.',
  'modelPanel.contextHintOver':
    'Ein so langer Chat braucht etwa {needed}, und dieser Computer hat mit geladenem Modell noch etwa {spare} frei. Lange Chats werden langsamer oder brechen ab.',
  'modelPanel.tokens': '{count} Token',
  'modelPanel.overMemory': '{size} (passt nicht)',
  'modelPanel.replyLength': 'Antwortlänge',
  'modelPanel.replyLengthHint': 'Die maximale Länge einer Antwort, einschließlich Nachdenken.',
  'modelPanel.thinkingLimit': 'Nachdenklimit',
  'modelPanel.thinkingLimitNone': 'Kein Limit',
  'modelPanel.thinkingLimitHint':
    'Das Nachdenken endet nach {limit} Token, sodass von der Antwortlänge mindestens {answer} Token für die eigentliche Antwort bleiben.',
  'modelPanel.thinkingLimitHintNone':
    'Das Nachdenken kann die gesamte Antwortlänge aufbrauchen. Setze ein Limit, damit Platz für die eigentliche Antwort bleibt.',
  'modelPanel.systemPrompt': 'Systemprompt',
  'modelPanel.systemPromptHint': 'Anweisungen, die das Modell in jedem Chat befolgt.',
  'modelPanel.systemPromptPlaceholder': 'Keiner',
  'modelPanel.more': 'Mehr',
  'modelPanel.temperature': 'Temperatur',
  'modelPanel.temperatureHint': 'Höher ist abwechslungsreicher, niedriger vorhersehbarer.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Beschränkt die Wortwahl auf die wahrscheinlichsten Wörter. 1 schaltet es aus.',
  'modelPanel.reset': 'Auf Modellstandard zurücksetzen',
  'modelPanel.localApi': 'Lokale API',
  'modelPanel.localApiIntro':
    'Apps, die die OpenAI-API unterstützen, können dieses Modell nutzen, solange es geladen ist.',
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Dieses Modell läuft auf einem anderen Computer. Deine Nachrichten und Dateien werden über das Netzwerk dorthin gesendet.',
  'modelPanel.apiAddress': 'Adresse',
  'modelPanel.copyApiAddress': 'Adresse kopieren',
  'modelPanel.apiModel': 'Modell',
  'modelPanel.copyApiModel': 'Modell kopieren',
  'modelPanel.fallbackPort':
    'Port {preferred} war belegt, daher läuft das Modell diesmal auf Port {port}.',
  'modelPanel.engineLog': 'Engine-Protokoll',
  'modelPanel.engineLogLoading': 'Wird geladen …',
  'modelPanel.engineLogEmpty': 'Noch nichts.',
  'modelPanel.engineLogRefresh': 'Neu laden',
  'modelPanel.engineLogCopy': 'Protokoll kopieren',

  // Installing the engine that runs models.
  'engineSetup.title': 'Engine einrichten',
  'engineSetup.intro':
    'MonstarX Studio führt Modelle mit MLX aus. Bei der Einrichtung werden Python und die Engine in den eigenen Ordner der App heruntergeladen. Sonst ändert sich auf diesem Computer nichts.',
  'engineSetup.start': 'Engine einrichten',
  'engineSetup.tryAgain': 'Erneut versuchen',
  'engineSetup.useOwnPython': 'Eigene Python-Umgebung verwenden',
  'engineSetup.installingTitle': 'Engine wird eingerichtet',
  'engineSetup.installingIntro': 'Das dauert ein paar Minuten und ist nur einmal nötig.',
  'engineSetup.installingIntroShipped': 'Das dauert einen Moment, aber nur beim ersten Mal.',
  'engineSetup.stepTools': 'Installationsprogramm herunterladen',
  'engineSetup.stepPython': 'Python installieren',
  'engineSetup.stepEngine': 'MLX-Engine installieren',
  'engineSetup.stepVerify': 'Prüfen, ob alles funktioniert',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio führt Modelle mit llama.cpp aus. Bei der Einrichtung wird die Variante für die Grafikkarte dieses Computers in den eigenen Ordner der App heruntergeladen. Sonst ändert sich auf diesem Computer nichts.',
  'engineSetup.installingIntroLlama': 'Das dauert ein, zwei Minuten und ist nur einmal nötig.',
  'engineSetup.stepDownload': 'llama.cpp herunterladen',
  'engineSetup.stepGraphics': 'Grafikkarte prüfen',

  // Settings.
  'settings.title': 'Einstellungen',
  'settings.appearance': 'Erscheinungsbild',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Hell',
  'settings.themeDark': 'Dunkel',
  'settings.apiPort': 'Port der lokalen API',
  'settings.apiPortHint':
    'Andere Apps erreichen ein geladenes Modell unter {url}. Eine Änderung gilt ab dem nächsten Laden eines Modells.',
  'settings.share': 'In diesem Netzwerk freigeben',
  'settings.shareHint':
    'Lässt andere Computer in diesem Netzwerk mit dem hier geladenen Modell chatten, wenn sie den Zugriffsschlüssel haben. macOS fragt eventuell einmal, ob MonstarX Studio eingehende Verbindungen akzeptieren darf.',
  'settings.shareAddress': 'Adresse',
  'settings.shareKey': 'Zugriffsschlüssel',
  'settings.shareNewKey': 'Neuer Schlüssel',
  'settings.shareKeyHint':
    'Gib die Adresse und den Schlüssel auf dem anderen Computer ein: in MonstarX Studio oder in einer beliebigen App, die die OpenAI-API nutzt. Ein neuer Schlüssel sperrt alle Computer aus, die den alten hatten.',
  'settings.shareConnected': 'Verbunden',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Von der App installiert und verwaltet.',
  'settings.engineShipped': 'In der App enthalten.',
  'settings.engineCustom': 'Deine Umgebung: {path}',
  'settings.engineInstalling': 'Wird installiert …',
  'settings.engineMissing': 'Noch nicht installiert.',
  'settings.engineSetUp': 'Engine einrichten',
  'settings.engineReinstall': 'Neu installieren',
  'settings.engineUseBuiltIn': 'Integrierte Engine verwenden',
  'settings.engineUseOwnPython': 'Eigenes Python verwenden',
  'settings.engineChooseAnotherPython': 'Anderes Python auswählen',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Keine Grafikkarte gefunden: Modelle laufen auf dem Prozessor.',
  'settings.engineProcessorChosen':
    'Modelle laufen auf dem Prozessor, wie unten unter Grafik eingestellt.',
  'settings.engineCheckAgain': 'Erneut prüfen',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafik',
  'settings.graphicsHint':
    'llama.cpp gibt es für jede Art von Grafikkarte in einer eigenen Variante. „Automatisch“ wählt die schnellste, die dieser Computer nutzen kann. Bei einer Änderung wird diese Variante heruntergeladen.',
  'settings.graphicsHintShipped':
    '„Automatisch“ führt Modelle auf der Grafikkarte aus, wenn es eine gibt. „Nur Prozessor“ hält sie davon fern.',
  'settings.graphicsAuto': 'Automatisch',
  'settings.graphicsCpu': 'Nur Prozessor',
  'settings.modelsFolder': 'Speicherort für Modelle',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Heruntergeladene Modelle werden in {folder} gespeichert.',
  'settings.greeting': 'Beim Laden eines Modells Hallo sagen',
  'settings.greetingHint':
    'Das Modell begrüßt dich, sobald es geladen ist. Dabei wärmt es sich auch auf, sodass deine erste Nachricht schnell beantwortet wird.',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': 'Aus, solange die App aus dem Quellcode läuft.',
  'settings.updatesAppStore': 'Der App Store hält MonstarX Studio auf dem neuesten Stand.',
  'settings.updatesMicrosoftStore':
    'Der Microsoft Store hält MonstarX Studio auf dem neuesten Stand.',
  'settings.updatesLatest': 'Du hast die neueste Version.',
  'settings.updatesNotChecked': 'Noch nicht gesucht.',
  'settings.updatesChecking': 'Suche nach Updates …',
  'settings.updatesAvailable': 'Version {version} steht zum Download bereit.',
  'settings.updatesDownloading': 'Version {version} wird heruntergeladen, {percent} %',
  'settings.updatesReady':
    'Version {version} ist bereit. Sie wird beim Neustart der App installiert.',
  'settings.updatesCheckNow': 'Jetzt suchen',
  'settings.updatesDownload': 'Herunterladen',
  'settings.updatesRestart': 'Zum Aktualisieren neu starten',
  'settings.updatesTryAgain': 'Erneut versuchen',
  'settings.updatesDownloadFromGitHub': 'Von GitHub herunterladen',
  'settings.autoUpdate': 'Automatisch nach Updates suchen',
  'settings.autoUpdateHint':
    'Sucht beim Start der App und alle paar Stunden auf GitHub nach einer neuen Version.',
  'settings.advanced': 'Erweitert',
  'settings.menuBar': 'In der Menüleiste anzeigen',
  'settings.menuBarHint':
    'In der Menüleiste siehst du das geladene Modell, wie viel Arbeitsspeicher es belegt und wer verbunden ist, und kannst es dort entladen. Wenn du das Fenster schließt, läuft MonstarX Studio dort weiter.',
  'settings.tray': 'Im Infobereich anzeigen',
  'settings.trayHint':
    'Im Infobereich der Taskleiste siehst du das geladene Modell, wie viel Arbeitsspeicher es belegt und wer verbunden ist, und kannst es dort entladen. Wenn du das Fenster schließt, läuft MonstarX Studio dort weiter.',
  'settings.openAtLogin': 'Bei der Anmeldung öffnen',
  'settings.openAtLoginHint': 'Startet MonstarX Studio, wenn du dich an diesem Computer anmeldest.',
  'settings.openAtLoginFromSource': 'In der installierten App verfügbar.',
  'settings.openAtLoginApproval':
    'Warten auf deine Erlaubnis. Aktiviere MonstarX Studio in den Systemeinstellungen unter Allgemein › Anmeldeobjekte.',
  'settings.openLoginItems': 'Anmeldeobjekte öffnen',
  'settings.openAtLoginInSystem':
    'Windows startet MonstarX Studio bei der Anmeldung, sobald du es in den Einstellungen unter Apps › Autostart aktivierst.',
  'settings.openStartupApps': 'Autostart-Einstellungen öffnen',
  'settings.startInMenuBar': 'In der Menüleiste starten',
  'settings.startInMenuBarHint':
    'Bei der Anmeldung startet MonstarX Studio ohne Fenster. Öffne das Fenster über die Menüleiste, wenn du es brauchst.',
  'settings.startInTray': 'Im Infobereich starten',
  'settings.startInTrayHint':
    'Bei der Anmeldung startet MonstarX Studio ohne Fenster. Öffne das Fenster über den Infobereich, wenn du es brauchst.',
  'settings.startupModel': 'Beim Start ein Modell laden',
  'settings.startupModelHint':
    'Bei jedem Start lädt MonstarX Studio dieses Modell mit seinen gespeicherten Einstellungen, sodass es für dich, andere Apps und andere Computer bereitsteht.',
  'settings.startupModelNone': 'Keines',
  'settings.about': 'Info',
  'settings.aboutHint': 'Version {version}. Kostenlos und Open Source.',
  'settings.aboutOpen': 'Info und Haftungsausschluss',

  // About the app and its makers.
  'about.title': 'Über MonstarX Studio',
  'about.pages': 'Seite',
  'about.pageAbout': 'Info',
  'about.pageDisclaimer': 'Haftungsausschluss',
  'about.version': 'Version {version}',
  'about.summary':
    'Führe ein lokales Modell aus einem Ordner auf deinem Computer aus, optional mit einem Adapter, hinter einem aufgeräumten Chatfenster und einer lokalen API.',
  'about.openSource':
    'MonstarX Studio ist ein Open-Source-Projekt. Unter der {license}-Lizenz darf es jeder nutzen, den Code lesen, ändern und weitergeben.',
  'about.author': 'Autor',
  'about.company': 'Unternehmen',
  'about.source': 'Quellcode',
  'about.sourceValue': 'Open Source',
  'about.viewOnGitHub': 'Auf GitHub ansehen',
  'about.privacy': 'Datenschutz',
  'about.privacyValue': 'Erfasst keine Daten',
  'about.privacyPolicy': 'Datenschutzerklärung',
  'about.responsibility':
    'Ausschließlich für Experimente und Forschung bestimmt. Du bist verantwortlich für die Modelle, die du ausführst, und dafür, was du mit ihnen machst.',
  'about.readDisclaimer': 'Haftungsausschluss lesen',
  'about.responsibilityStore':
    'Modelle laufen auf deinem Computer und können Fehler machen. Du wählst, welche Modelle du ausführst, und bist dafür verantwortlich, wie du ihre Antworten nutzt.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Nur für Experimente und Forschung. Du bist für die Modelle verantwortlich, die du ausführst.',
  'disclaimerNote.link': 'Haftungsausschluss',
  'disclaimerNote.textStore': 'Modelle können Fehler machen. Überprüfe alles Wichtige.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Code kopieren',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Dieses Modell ist nicht mehr da.',
  'model.issue.missing.hint':
    'Es wurde verschoben oder gelöscht, oder es liegt auf einem Laufwerk, das nicht angeschlossen ist.',
  'model.issue.notAFolder.message': 'Das ist kein Ordner.',
  'model.issue.notAFolder.hint': 'Wähle den Ordner aus, der die Modelldateien enthält.',
  'model.issue.isAdapter.message': 'Dieser Ordner ist ein Adapter, kein Modell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Wähle das Modell aus, für das er erstellt wurde, und füge diesen Ordner dann mit „{button}“ hinzu.',
  'model.issue.noConfig.message': 'Dieser Ordner enthält keine lesbare config.json.',
  'model.issue.noConfig.hint':
    'Ein Modellordner braucht eine config.json neben seinen Gewichtsdateien.',
  'model.issue.unsupportedArchitecture.message':
    'Die installierte Engine kann die Architektur "{architecture}" noch nicht ausführen.',
  'model.issue.unsupportedArchitecture.hint':
    'Eine neuere Engine unterstützt sie möglicherweise. Suche in den Einstellungen nach einem Update.',
  'model.issue.gguf.message': 'GGUF-Modelle laufen auf dem Mac noch nicht.',
  'model.issue.gguf.hint':
    'Sie laufen in MonstarX Studio für Windows. Wähle auf dem Mac ein MLX-Modell aus.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Das ist kein GGUF-Modell.',
  'model.issue.notGguf.hint': '{reason} Wähle eine .gguf-Datei aus.',
  'model.issue.chooseGguf.hint': 'Wähle die .gguf-Datei des Modells aus.',
  'model.issue.ggufFolder.message':
    'Dieser Ordner enthält GGUF-Dateien. Öffne stattdessen eine davon.',
  'model.issue.ggufIsAdapter.message': 'Diese Datei ist ein Adapter, kein Modell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Wähle das Modell aus, für das sie erstellt wurde, und füge diese Datei dann mit „{button}“ hinzu.',
  'model.issue.ggufIsProjector.message':
    'Diese Datei ist der Bildteil eines Modells, nicht das Modell selbst.',
  'model.issue.ggufIsProjector.hint':
    'Wähle die .gguf-Hauptdatei des Modells aus. Die App findet diese Datei daneben und nutzt sie für Bilder.',
  'model.issue.ggufNotFirstPart.message':
    'Das ist ein Teil eines Modells, das auf mehrere Dateien aufgeteilt ist.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Wähle den ersten Teil aus: {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Ein Teil dieses Modells fehlt: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Dieses Modell ist auf {parts} Dateien aufgeteilt. Lege sie alle in denselben Ordner.',
  'model.issue.mlxNeedsMac.message': 'Das ist ein MLX-Modell, das nur auf dem Mac läuft.',
  'model.issue.mlxNeedsMac.hint':
    'Lade eine GGUF-Version des Modells herunter und wähle ihre .gguf-Datei aus.',
  'model.issue.noWeights.message': 'Dieser Ordner enthält keine Modellgewichte.',
  'model.issue.noWeights.hint':
    'Wähle einen Ordner aus, der .safetensors-Dateien und eine config.json enthält.',
  'model.issue.pytorch.message': 'Das ist ein PyTorch-Modell, keine MLX-Konvertierung.',
  'model.issue.pytorch.hint':
    'Konvertiere es mit mlx_lm.convert oder lade eine MLX-Version des Modells herunter.',
  'model.issue.unreadableWeights.message': '{file} konnte nicht gelesen werden.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Möglicherweise ist der Download unvollständig.',
  'model.issue.memoryTight.message':
    'Dieses Modell braucht den Großteil des GPU-Speichers dieses Computers ({size} von {limit}).',
  'model.issue.memoryTight.hint': 'Beende vor dem Laden andere Apps und halte den Kontext kurz.',
  'model.issue.memoryTooLarge.message':
    'Dieses Modell ist größer als der GPU-Speicher dieses Computers ({size} von {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Es läuft sehr langsam oder lässt sich nicht laden. Eine kleinere Quantisierung funktioniert besser.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Dieses Modell braucht den Großteil des Arbeitsspeichers dieses Computers ({size} von {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Dieses Modell ist größer als der Arbeitsspeicher dieses Computers ({size} von {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Dieses Modell ist größer als der Speicher der Grafikkarte ({size} von {limit}).',
  'model.issue.memoryPartial.hint':
    'Ein Teil davon läuft auf dem Prozessor, was langsamer ist. Eine kleinere Quantisierung läuft schneller.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Das ist ein PyTorch-Adapter (PEFT), kein MLX-Adapter.',
  'adapter.issue.pytorch.hint':
    'MLX-Modelle brauchen einen Adapter, der mit mlx-lm trainiert oder konvertiert wurde.',
  'adapter.issue.notAnAdapter.message': 'Dieser Ordner ist kein MLX-Adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Ein Adapterordner enthält {weights} und {config}.',
  'adapter.issue.unreadable': 'Der Adapter konnte nicht gelesen werden.',
  'adapter.issue.wrongModel.message':
    'Dieser Adapter wurde für ein anderes Modell als {model} erstellt.',
  'adapter.issue.wrongModel.hint':
    '{missing} der {total} Schichten, die er ändert, gibt es in diesem Modell nicht.',
  'adapter.issue.notGgufAdapter.message': 'Diese Datei ist kein GGUF-Adapter.',
  'adapter.issue.notGgufAdapter.hint':
    'Ein GGUF-Modell braucht einen LoRA-Adapter, der in GGUF konvertiert wurde, etwa mit convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Er wurde für die Architektur {adapter} erstellt, dieses Modell basiert aber auf {model}.',
  'adapter.issue.wrongSize.message': 'Dieser Adapter passt nicht zu {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} der {total} Schichten, die er ändert, haben in diesem Modell eine andere Größe.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Die Engine konnte nicht installiert werden.',
  'environment.error.installFailed.hint':
    'Prüfe deine Internetverbindung und versuche es dann erneut.',
  'environment.error.customPython.message':
    'Die gewählte Python-Umgebung kann keine MLX-Modelle ausführen.',
  'environment.error.customPython.hint':
    'Installiere mlx-lm darin oder wechsle in den Einstellungen zurück zur integrierten Engine.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Die Engine ist noch nicht eingerichtet.',
  'engine.error.notSetUp.hint':
    'Schließe die Einrichtung der Engine ab und lade das Modell dann erneut.',
  'engine.error.noFreePort': 'Auf diesem Computer wurde kein freier Netzwerkport gefunden.',
  'engine.error.portTaken.message':
    'Eine andere App hat Port {port} belegt, während das Modell geladen wurde.',
  'engine.error.portTaken.hint':
    'Lade das Modell erneut oder wähle in den Einstellungen einen anderen Port.',
  'engine.error.unsupportedArchitecture.message':
    'Die Engine kann die Architektur "{architecture}" nicht ausführen.',
  'engine.error.unsupportedArchitecture.hint':
    'Eine neuere Engine unterstützt sie möglicherweise. Suche in den Einstellungen nach einem Update.',
  'engine.error.outOfMemory.message':
    'Beim Laden des Modells ging diesem Computer der Arbeitsspeicher aus.',
  'engine.error.outOfMemory.hint':
    'Beende andere Apps und versuche es erneut, oder verwende ein kleineres Modell.',
  'engine.error.missingFiles.message': 'Im Modellordner fehlen Dateien.',
  'engine.error.missingFiles.hint':
    'Prüfe, ob der Download abgeschlossen ist, und wähle den Ordner dann erneut aus.',
  'engine.error.unreadableModel.message': 'Die Engine konnte dieses Modell nicht lesen.',
  'engine.error.unreadableModel.hint':
    'Es wurde in einem Layout oder für eine Engine-Version konvertiert, die diese Engine nicht versteht.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Die Bilddatei neben diesem Modell passt nicht dazu.',
  'engine.error.projector.hint':
    'Ersetze die mmproj-Datei im Modellordner durch die für dieses Modell erstellte, oder entferne sie, um das Modell ohne Bilder zu laden.',
  'engine.error.adapter.message': 'Der Adapter passt nicht zu diesem Modell.',
  'engine.error.adapter.hint': 'Wähle einen Adapter aus, der für dieses Modell erstellt wurde.',
  'engine.error.loadFailed.message': 'Das Modell konnte nicht geladen werden.',
  'engine.error.loadFailed.hint': 'Die Details zeigen, was die Engine gemeldet hat.',
  'engine.error.notAnswering.message':
    'Die Engine hat das Modell geladen, aber nicht zu antworten begonnen.',
  'engine.error.notAnswering.hint':
    'Lade das Modell erneut. Wenn das wiederholt passiert, probiere in den Einstellungen einen anderen Port.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message':
    'Die Engine hatte keinen Arbeitsspeicher mehr und wurde beendet.',
  'engine.error.crashedOutOfMemory.hint':
    'Lade das Modell erneut mit kürzerem Kontext oder beende andere Apps.',
  'engine.error.crashed.message': 'Die Engine wurde unerwartet beendet.',
  'engine.error.crashed.hint': 'Lade das Modell erneut, um fortzufahren.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Es ist kein Modell geladen.',
  'chat.error.noModel.hint': 'Lade zuerst ein Modell.',
  'chat.error.overContextLimit':
    'Dieser Chat benötigt {needed} Token, das Kontextlimit liegt aber bei {limit}. Starte einen neuen Chat, kürze die Nachricht oder erhöhe das Kontextlimit.',
  'chat.error.noAnswer.message': 'Die Engine konnte nicht antworten.',
  'chat.error.noAnswer.hint': 'Die Details zeigen, was sie gemeldet hat.',
  'chat.error.notResponding.message': 'Die Engine reagiert nicht mehr.',
  'chat.error.notResponding.hint': 'Lade das Modell erneut, um fortzufahren.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Die Suche nach Updates ist fehlgeschlagen.',
  'updates.error.checkFailed.hint': 'Prüfe deine Internetverbindung und versuche es erneut.',
  'updates.error.installFailed.message': 'Das Update konnte nicht installiert werden.',
  'updates.error.installFailed.hint':
    'Du kannst die neue Version stattdessen von GitHub herunterladen.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Der Download wurde unterbrochen.',
  'library.error.network.hint':
    'Prüfe deine Internetverbindung und klicke dann auf „Erneut versuchen“. Der Download macht dort weiter, wo er aufgehört hat.',
  'library.error.damaged.message': 'Eine heruntergeladene Datei war beschädigt.',
  'library.error.damaged.hint':
    'Klicke auf „Erneut versuchen“, um sie noch einmal herunterzuladen.',
  'library.error.unavailable.message': 'Hugging Face bietet dieses Modell nicht mehr an.',
  'library.error.unavailable.hint':
    'Möglicherweise wurde es verschoben oder auf privat gestellt. Eine neuere Version der App führt es vielleicht wieder auf.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Es ist nicht genug Speicherplatz frei.',
  'library.error.diskFull.hint':
    'Dieser Download braucht noch {size}, frei sind {free}. Gib Speicherplatz frei oder wähle einen anderen Speicherort für Modelle und klicke dann auf „Erneut versuchen“.',
  'library.error.diskFullNow.hint':
    'Während des Downloads ist die Festplatte voll geworden. Gib Speicherplatz frei und klicke dann auf „Erneut versuchen“.',
  'library.error.folder.message':
    'Am Speicherort für Modelle können keine Dateien gespeichert werden.',
  'library.error.folder.hint':
    'Wähle einen anderen Speicherort für Modelle und klicke dann auf „Erneut versuchen“.',
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Am Speicherort für Modelle gibt es bereits einen Ordner mit diesem Namen.',
  'library.error.exists.hint':
    'Verschiebe oder benenne {folder} um und klicke dann auf „Erneut versuchen“.',
  'library.error.notInFolder':
    'Hier kannst du nur Modelle löschen, die am Speicherort für Modelle liegen.',
  'library.error.inUse': 'Dieses Modell ist geladen. Entlade es, bevor du es löschst.',
  'library.error.busy':
    'Warte, bis die Downloads abgeschlossen sind, bevor du den Speicherort für Modelle änderst.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Gib eine Adresse wie 192.168.1.20 oder studio.local:8090 ein.',
  'network.error.unreachable':
    '{address} hat nicht geantwortet. Prüfe die Adresse und ob der andere Computer eingeschaltet ist, sich in diesem Netzwerk befindet und sein Modell freigibt.',
  'network.error.keyNeeded': 'Dieser Server braucht einen Zugriffsschlüssel.',
  'network.error.keyRefused': 'Der Server hat den Zugriffsschlüssel nicht akzeptiert.',
  'network.error.notModelServer': '{address} hat geantwortet, ist aber kein Modellserver.',
  'network.error.noModels': 'Dieser Server bietet keine Modelle zum Chatten an.',
  'network.error.modelGone': 'Der Server bietet dieses Modell nicht mehr an.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} antwortet nicht mehr.',
  'network.error.lostHint':
    'Prüfe, ob der andere Computer eingeschaltet ist und sich in diesem Netzwerk befindet, und versuche es dann erneut.',
  'network.error.shareFailed': 'Die Freigabe konnte auf Port {port} nicht gestartet werden.',
  'network.error.shareFailedHint':
    'Möglicherweise verwendet eine andere App diesen Port. Beende sie und schalte die Freigabe dann aus und wieder ein.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Dieser Ordner wurde nicht in dieser App ausgewählt.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python-Interpreter auswählen',
  'dialog.choosePython.message':
    'Wähle die python-Datei einer Umgebung aus, in der mlx-lm installiert ist.',
  'dialog.choosePython.button': 'Dieses Python verwenden',
  'dialog.chooseModel.title': 'Modellordner auswählen',
  'dialog.chooseModel.button': 'Modell auswählen',
  'dialog.chooseGguf.title': 'GGUF-Modelldatei auswählen',
  'dialog.chooseAdapter.title': 'Adapterordner auswählen',
  'dialog.chooseGgufAdapter.title': 'GGUF-Adapterdatei auswählen',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF-Modelle',
  'dialog.chooseAdapter.button': 'Adapter auswählen',
  'dialog.chooseModelsFolder.title': 'Speicherort für heruntergeladene Modelle auswählen',
  'dialog.chooseModelsFolder.button': 'Diesen Ordner verwenden',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Über {app}',
  'menu.app.settings': 'Einstellungen …',
  'menu.app.services': 'Dienste',
  'menu.app.hide': '{app} ausblenden',
  'menu.app.hideOthers': 'Andere ausblenden',
  'menu.app.showAll': 'Alle einblenden',
  'menu.app.quit': '{app} beenden',
  'menu.file.title': 'Ablage',
  'menu.file.newChat': 'Neuer Chat',
  'menu.file.openModel': 'Modell öffnen …',
  'menu.file.closeWindow': 'Fenster schließen',
  'menu.edit.title': 'Bearbeiten',
  'menu.edit.undo': 'Widerrufen',
  'menu.edit.redo': 'Wiederholen',
  'menu.edit.cut': 'Ausschneiden',
  'menu.edit.copy': 'Kopieren',
  'menu.edit.paste': 'Einsetzen',
  'menu.edit.selectAll': 'Alles auswählen',
  'menu.view.title': 'Darstellung',
  'menu.view.toggleSidebar': 'Seitenleiste ein-/ausblenden',
  'menu.view.toggleModelPanel': 'Modelleinstellungen ein-/ausblenden',
  'menu.view.actualSize': 'Originalgröße',
  'menu.view.zoomIn': 'Vergrößern',
  'menu.view.zoomOut': 'Verkleinern',
  'menu.view.toggleFullScreen': 'Vollbildmodus ein/aus',
  'menu.window.title': 'Fenster',
  'menu.window.minimize': 'Im Dock ablegen',
  'menu.window.zoom': 'Zoomen',
  'menu.window.bringAllToFront': 'Alle nach vorne bringen',
  'menu.help.title': 'Hilfe',
  'menu.help.disclaimer': 'Haftungsausschluss',
  'menu.help.github': '{app} auf GitHub',
  'menu.help.reportProblem': 'Problem melden',

  'tray.unload': 'Modell entladen',
  'tray.stopLoading': 'Laden abbrechen',
  'tray.load': 'Modell laden',
  'tray.noModels': 'Noch keine Modelle',
  'tray.allModels': 'Alle Modelle …',
  'tray.share': 'In diesem Netzwerk freigeben',
  'tray.open': '{app} öffnen',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Niedrig',
  'reasoning.effort.medium': 'Mittel',
  'reasoning.effort.high': 'Hoch',
  'reasoning.effort.xhigh': 'Sehr hoch',
  'reasoning.effort.max': 'Maximal',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Lass das Modell die Arbeit machen',
  'agent.menuBody':
    'In einem Ordner deiner Wahl liest, schreibt und ordnet es Dateien, führt Befehle aus und nutzt deine Konnektoren.',
  'agent.chooseFolder': 'Ordner auswählen …',
  'agent.newFolder': 'Mit leerem Ordner beginnen',
  'agent.recentFolders': 'Zuletzt verwendete Ordner',
  'agent.connectors': 'Konnektoren …',
  'agent.turnOff': 'Ausschalten',
  'agent.noTools':
    '{model} kann keine Tools verwenden und daher nicht als Agent arbeiten. Wähle ein Modell, das es kann.',
  'agent.mode.label': 'Wann der Agent fragt',
  'agent.mode.ask': 'Erst fragen',
  'agent.mode.askHint':
    'Du siehst jede Änderung und jeden Befehl vorher, und nichts geschieht ohne deine Erlaubnis.',
  'agent.mode.auto': 'Selbstständig arbeiten',
  'agent.mode.autoHint':
    'Der Agent ändert im Ordner Dateien und führt Befehle aus, ohne zu fragen. Bei allem, was darüber hinausgeht, fragt er zuerst.',
  'agent.mode.autoHintCommands':
    'Der Agent ändert Dateien im Ordner, ohne zu fragen. Vor jedem Befehl fragt er.',
  'agent.empty.title': 'Was gibt es zu tun?',
  'agent.empty.body':
    '{model} arbeitet in „{folder}“. Du siehst jeden Schritt und kannst die Änderungen rückgängig machen.',
  'agent.empty.context':
    'Dieses Modell hat derzeit Platz für {count} Token. Mit mehr arbeitet ein Agent besser.',
  'agent.empty.raise': '{count} verwenden',
  'agent.sentTo': 'Was es im Ordner liest, wird an {place} gesendet, wo dieses Modell läuft.',
  'agent.placeholder': 'Beschreibe eine Aufgabe',
  'agent.contextHint':
    '{used} von {limit} Token belegt. Wird ein Chat länger als der Kontext, werden seine älteren Teile zusammengefasst.',
  'agent.step.read': 'Lesen',
  'agent.step.list': 'Auflisten',
  'agent.step.search': 'Suchen',
  'agent.step.write': 'Schreiben',
  'agent.step.edit': 'Bearbeiten',
  'agent.step.move': 'Verschieben',
  'agent.step.delete': 'Löschen',
  'agent.step.folder': 'Neuer Ordner',
  'agent.step.sum': 'Berechnen',
  'agent.step.command': 'Ausführen',
  'agent.status.preparing': 'Wird geschrieben',
  'agent.status.asking': 'Wartet auf dich',
  'agent.status.running': 'Läuft',
  'agent.status.done': 'Fertig',
  'agent.status.failed': 'Fehlgeschlagen',
  'agent.status.refused': 'Nicht erlaubt',
  'agent.status.stopped': 'Gestoppt',
  'agent.step.noOutput': 'Keine Ausgabe',
  'agent.step.notShown': 'Der Inhalt wird nicht angezeigt: Er ist kein Text oder zu groß.',
  'agent.writing': 'Nächster Schritt wird geschrieben, {count} Token',
  'agent.compacted': 'Ältere Teile dieses Chats wurden zusammengefasst, um Platz zu schaffen.',
  'agent.ask.change': 'Diese Änderung erlauben?',
  'agent.ask.command': 'Diesen Befehl ausführen?',
  'agent.ask.connector': '{connector} verwenden?',
  'agent.ask.reachFolder':
    'Er kann nur in diesem Ordner Dateien ändern und hat keinen Internetzugriff.',
  'agent.ask.reachInternet': 'Er nutzt das Internet und kann nur in diesem Ordner Dateien ändern.',
  'agent.ask.reachAll': 'Er hat Zugriff auf alles, worauf du auf diesem Computer zugreifen kannst.',
  'agent.ask.gitHook':
    'Git führt diese Datei von selbst aus, zum Beispiel bei einem Commit. Erlaube das nur, wenn du weißt, was sie tut.',
  'agent.ask.allow': 'Erlauben',
  'agent.ask.always': 'Immer in diesem Chat',
  'agent.ask.alwaysChanges':
    'Erlaubt für den Rest dieses Chats alle Dateiänderungen in diesem Ordner',
  'agent.ask.alwaysCommands':
    'Erlaubt für den Rest dieses Chats alle Befehle, die nicht weiter reichen als dieser',
  'agent.ask.alwaysThis': 'Erlaubt für den Rest dieses Chats genau das',
  'agent.ask.alwaysTool':
    'Erlaubt für den Rest dieses Chats dieses Werkzeug, egal womit es beauftragt wird',
  'agent.ask.no': 'Nicht erlauben',
  'agent.changed': 'Geänderte Dateien: {count}',
  'agent.undo': 'Rückgängig machen',
  'agent.undone': 'Die Änderungen wurden rückgängig gemacht',
  'agent.undoSkipped': 'Nicht zurückgesetzt, weil sie seitdem geändert wurden: {files}',
  'agent.replaced.trash': 'Der vorherige Stand liegt im Papierkorb: {name}',
  'agent.replaced.recycleBin': 'Der vorherige Stand liegt im Papierkorb: {name}',
  'agent.replaced.folder': 'Der vorherige Stand liegt jetzt im Ordner {name}',
  'agent.undoPartial':
    'Von einigen Dateien konnte keine Kopie aufbewahrt werden, daher lässt sich nicht alles rückgängig machen.',
  'agent.undoFirst':
    'Mache zuerst die Änderungen dieser Antwort rückgängig oder schreibe eine neue Nachricht.',
  'agent.notify.asking': 'Der Agent braucht deine Erlaubnis',
  'agent.notify.done': 'Der Agent ist fertig',
  'agent.error.folderTooWide':
    'Ein Agent kann in diesem Ordner nicht arbeiten, weil darin Systemdateien, Schlüssel oder alle deine Dateien liegen. Wähle einen Ordner aus, der nur enthält, was der Agent braucht.',
  'agent.error.folderGone': 'Diesen Ordner gibt es nicht mehr: {folder}',
  'agent.error.busy': 'Der Agent arbeitet noch in diesem Chat.',
  'agent.error.nothingToUndo': 'Es gibt nichts mehr rückgängig zu machen.',
  'agent.undoneFolder': 'Rückgängig gemachte Änderungen {time}',
  'agent.error.ended': 'Der Agent wurde unerwartet beendet. Sende eine Nachricht, um fortzufahren.',
  'dialog.chooseAgentFolder.title': 'Arbeitsordner für den Agenten auswählen',
  'dialog.startProgram.title': 'Dieses Programm für den Agenten starten?',
  'dialog.startProgram.body':
    'Es startet immer, wenn ein Agent arbeitet, und kann auf diesem Computer alles tun, was du auch tun kannst. Fahre nur fort, wenn du weißt, was es ist.',
  'dialog.startProgram.button': 'Starten',
  'connectors.title': 'Konnektoren',
  'connectors.hint':
    'Dienste und Programme, die dem Agenten weitere Tools geben, etwa für Notizen, Kalender oder Code-Hosting. Alles, was MCP spricht, das Model Context Protocol, funktioniert.',
  'connectors.add': 'Hinzufügen …',
  'connectors.tools': 'Tools: {count}',
  'connectors.connecting': 'Verbindung wird hergestellt …',
  'connectors.needsSignIn': 'Du musst dich anmelden.',
  'connectors.signIn': 'Anmelden …',
  'connectors.finishInBrowser': 'Schließe die Anmeldung im Browser ab.',
  'connectors.check': 'Erneut prüfen',
  'connectors.edit': '{name} bearbeiten',
  'connectors.remove': 'Entfernen',
  'connectors.addTitle': 'Konnektor hinzufügen',
  'connectors.editTitle': 'Konnektor bearbeiten',
  'connectors.name': 'Name',
  'connectors.kind': 'Art',
  'connectors.web': 'Dienst im Web',
  'connectors.program': 'Programm auf diesem Computer',
  'connectors.address': 'Adresse',
  'connectors.command': 'Befehl',
  'connectors.commandHint': 'So, wie du ihn in einem Terminal eingeben würdest.',
  'connectors.keys': 'Schlüssel',
  'connectors.keysHintWeb':
    'Nur nötig, wenn der Dienst sie verlangt. Sie werden als Header gesendet und verschlüsselt gespeichert. Ein Dienst mit eigener Anmeldung öffnet sich stattdessen im Browser.',
  'connectors.keysHintProgram':
    'Nur nötig, wenn das Programm sie verlangt. Sie werden ihm als Umgebungsvariablen übergeben und verschlüsselt gespeichert.',
  'connectors.addKey': 'Schlüssel hinzufügen',
  'connectors.keyName': 'Name des Schlüssels',
  'connectors.keyValue': 'Wert',
  'connectors.keySaved': 'Gespeichert',
  'connectors.removeKey': '{name} entfernen',
  'connectors.trustWeb':
    'Der Agent kann an diesen Dienst senden, was er liest. Füge nur Dienste hinzu, denen du vertraust.',
  'connectors.trustProgram':
    'Das Programm kann auf diesem Computer alles tun, was du auch tun kannst. Füge nur Programme hinzu, denen du vertraust.',
  'connectors.save': 'Speichern',
  'connectors.error.name': 'Gib dem Konnektor einen Namen.',
  'connectors.error.address': 'Gib die vollständige Adresse ein, beginnend mit https://',
  'connectors.error.program': 'Gib den Befehl ein, der das Programm startet.',
  'connectors.error.secret':
    '„{name}“ kann nicht verwendet werden. Prüfe Name und Wert auf Leerzeichen und Zeilenumbrüche.',
  'connectors.error.timeout': 'Die Antwort hat zu lange gedauert.',
}
