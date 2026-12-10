import type { Messages } from '..'

/** German. */
export const de: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Noch nicht auf diesem Computer',
  'unsupported.body':
    'MonstarX Studio führt Modelle mit MLX aus, und dafür ist ein Mac mit Apple Chip nötig. Windows-Unterstützung über llama.cpp ist in Arbeit.',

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
  'topBar.modelLoading': '{model} wird geladen',
  'topBar.modelFailed': '{model} wurde nicht geladen',
  'topBar.noModel': 'Kein Modell geladen',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Bereit, wenn du es bist',
  'conversation.emptyBody': '{model} ist geladen und läuft vollständig auf diesem Computer.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Modell auswählen',
  'chooser.intro':
    'Wähle den Ordner eines MLX-Modells auf diesem Computer aus. Vor dem Laden kannst du einen Adapter hinzufügen.',
  'chooser.chooseFolder': 'Modellordner auswählen',
  'chooser.loadedNow': 'Aktuell geladen',
  'chooser.inMemory': '{size} im Arbeitsspeicher',
  'chooser.unload': 'Entladen',
  'chooser.recent': 'Zuletzt verwendet',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alle Modelle',
  'modelReview.showInFolder': 'Im Ordner anzeigen',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architektur',
  'modelReview.size': 'Größe',
  'modelReview.fits': 'Passt in den Arbeitsspeicher',
  'modelReview.tightFit': 'Passt knapp in den Arbeitsspeicher',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} werden in den Arbeitsspeicher geladen',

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
  'modelPanel.thinking': 'Nachdenken',
  'modelPanel.thinkingHint': 'Lässt das Modell vor der Antwort nachdenken. Langsamer, oft besser.',
  'modelPanel.thinkingOn': 'Ein',
  'modelPanel.thinkingOff': 'Aus',
  'modelPanel.context': 'Kontext',
  'modelPanel.contextHint':
    'Wie viel vom Chat das Modell auf einmal sieht. Mehr Kontext braucht mehr Arbeitsspeicher.',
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
  'engineSetup.stepTools': 'Installationsprogramm herunterladen',
  'engineSetup.stepPython': 'Python installieren',
  'engineSetup.stepEngine': 'MLX-Engine installieren',
  'engineSetup.stepVerify': 'Prüfen, ob alles funktioniert',

  // Settings.
  'settings.title': 'Einstellungen',
  'settings.appearance': 'Erscheinungsbild',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Hell',
  'settings.themeDark': 'Dunkel',
  'settings.apiPort': 'Port der lokalen API',
  'settings.apiPortHint':
    'Andere Apps erreichen ein geladenes Modell unter {url}. Eine Änderung gilt ab dem nächsten Laden eines Modells.',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Von der App installiert und verwaltet.',
  'settings.engineCustom': 'Deine Umgebung: {path}',
  'settings.engineInstalling': 'Wird installiert …',
  'settings.engineMissing': 'Noch nicht installiert.',
  'settings.engineSetUp': 'Engine einrichten',
  'settings.engineReinstall': 'Neu installieren',
  'settings.engineUseBuiltIn': 'Integrierte Engine verwenden',
  'settings.engineUseOwnPython': 'Eigenes Python verwenden',
  'settings.engineChooseAnotherPython': 'Anderes Python auswählen',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': 'Aus, solange die App aus dem Quellcode läuft.',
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
  'about.responsibility':
    'Ausschließlich für Experimente und Forschung bestimmt. Du bist verantwortlich für die Modelle, die du ausführst, und dafür, was du mit ihnen machst.',
  'about.readDisclaimer': 'Haftungsausschluss lesen',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Nur für Experimente und Forschung. Du bist für die Modelle verantwortlich, die du ausführst.',
  'disclaimerNote.link': 'Haftungsausschluss',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Code kopieren',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'GGUF-Modelle werden noch nicht unterstützt.',
  'model.issue.gguf.hint':
    'GGUF-Unterstützung über llama.cpp ist geplant. Wähle vorerst ein MLX-Modell aus.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Dieser Ordner wurde nicht in dieser App ausgewählt.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python-Interpreter auswählen',
  'dialog.choosePython.message':
    'Wähle die python-Datei einer Umgebung aus, in der mlx-lm installiert ist.',
  'dialog.choosePython.button': 'Dieses Python verwenden',
  'dialog.chooseModel.title': 'Modellordner auswählen',
  'dialog.chooseModel.button': 'Modell auswählen',
  'dialog.chooseAdapter.title': 'Adapterordner auswählen',
  'dialog.chooseAdapter.button': 'Adapter auswählen',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Niedrig',
  'reasoning.effort.medium': 'Mittel',
  'reasoning.effort.high': 'Hoch',
  'reasoning.effort.xhigh': 'Sehr hoch',
  'reasoning.effort.max': 'Maximal',
}
