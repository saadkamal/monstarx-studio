import type { Messages } from '..'

/** Italian. */
export const it: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Prima di iniziare',
  'welcome.intro':
    'MonstarX Studio esegue modelli di IA direttamente sul tuo computer. Per prima cosa, leggi quanto segue.',
  'welcome.pointResearch': 'È destinato esclusivamente alla sperimentazione e alla ricerca.',
  'welcome.pointResponsibility':
    'Non contiene alcun modello. Sei tu a scegliere cosa caricare, e sei responsabile dei modelli che esegui e di ciò che fai con i loro risultati.',
  'welcome.pointAbliterated':
    'Ad alcuni modelli, spesso chiamati “abliterated” o “senza censura”, è stato rimosso il comportamento di sicurezza. Se ne esegui uno, lo fai interamente a tuo rischio e pericolo.',
  'welcome.pointLiability':
    "Il software è fornito così com'è, senza alcuna garanzia. Non ci assumiamo alcuna responsabilità per l'uso che ne viene fatto.",
  'welcome.acceptance': 'Continuando, accetti il disclaimer completo.',
  'welcome.readDisclaimer': 'Leggi il disclaimer completo',
  'welcome.backToSummary': 'Torna al riepilogo',
  'welcome.englishOnly': 'Il disclaimer completo è in inglese.',
  'welcome.accept': 'Ho capito',
  'welcome.quit': 'Esci',

  // The language list.
  'language.label': 'Lingua',
  'language.choose': 'Scegli una lingua',
  'language.search': 'Cerca una lingua',
  'language.system': 'Lingua del dispositivo',
  'language.systemDetail': 'Attualmente: {language}',
  'language.noMatch': 'Nessuna lingua corrisponde a “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Chiudi',
  'common.cancel': 'Annulla',
  'common.copy': 'Copia',
  'common.copied': 'Copiato',
  'common.copyDetails': 'Copia dettagli',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Non ancora disponibile su questo computer',
  'unsupported.body':
    'MonstarX Studio esegue i modelli con MLX, che richiede un Mac con chip Apple. Il supporto per Windows, tramite llama.cpp, è in arrivo.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chat',
  'sidebar.show': 'Mostra barra laterale',
  'sidebar.hide': 'Nascondi barra laterale',
  'sidebar.newChat': 'Nuova chat',
  'sidebar.empty': 'Le tue chat appariranno qui.',
  'sidebar.groupToday': 'Oggi',
  'sidebar.groupYesterday': 'Ieri',
  'sidebar.groupPrevious7Days': 'Ultimi 7 giorni',
  'sidebar.groupPrevious30Days': 'Ultimi 30 giorni',
  'sidebar.groupOlder': 'Meno recenti',
  'sidebar.untitledChat': 'Nuova chat',
  'sidebar.deleteChat': 'Elimina chat',
  'sidebar.confirmDelete': 'Elimina',
  'sidebar.models': 'Modelli',
  'sidebar.settings': 'Impostazioni',
  'sidebar.updateAvailable': 'Aggiornamento disponibile',
  'sidebar.updateReady': 'Aggiornamento pronto',
  'sidebar.updateVersion': 'Versione {version}',
  'sidebar.updateDownload': 'Scarica',
  'sidebar.updateRestart': 'Riavvia',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Mostra impostazioni del modello',
  'topBar.hideModelSettings': 'Nascondi impostazioni del modello',
  'topBar.modelReady': '{model} · Pronto · {size}',
  'topBar.modelLoading': 'Caricamento di {model}',
  'topBar.modelFailed': '{model} non è stato caricato',
  'topBar.noModel': 'Nessun modello caricato',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Pronto quando vuoi',
  'conversation.emptyBody': '{model} è caricato e viene eseguito interamente su questo computer.',
  'conversation.emptyBodyWithAdapter':
    '{model} con {adapter} è caricato e viene eseguito interamente su questo computer.',
  'conversation.scrollToLatest': "Vai all'ultimo messaggio",
  'conversation.loadingModel': 'Caricamento di {model}…',
  'conversation.showLoading': 'Mostra',
  'conversation.noModel': 'Carica un modello per continuare questa chat.',
  'conversation.chooseModel': 'Scegli modello',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Modifica e invia di nuovo',
  'message.editField': 'Modifica messaggio',
  'message.sendEdit': 'Invia',
  'message.retry': 'Riprova',
  'message.waiting': 'In attesa del modello',
  'message.reading': 'Lettura della conversazione, {processed} su {total} token',
  'message.thinking': 'Sta ragionando',
  'message.thinkingFor': 'Sta ragionando da {duration}',
  'message.thoughts': 'Ragionamento',
  'message.thoughtFor': 'Ha ragionato per {duration}',
  'message.stopped': 'Risposta interrotta',
  'message.lengthLimit': 'Raggiunto il limite di lunghezza della risposta',
  'message.continue': 'Continua',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Aumenta “{setting}” nel pannello del modello per ottenere risposte più lunghe.',
  'message.speed': '{rate} token/s',
  'message.timeToFirstToken': '{duration} al primo token',
  'message.replyTokens': '{count} token',
  'message.promptTokens': 'Prompt: {prompt} token, {cached} riutilizzati dal turno precedente',

  // The composer: where messages are written.
  'composer.label': 'Messaggio',
  'composer.placeholder': 'Chiedi qualsiasi cosa',
  'composer.send': 'Invia',
  'composer.stop': 'Interrompi (Esc)',
  'composer.busyElsewhere': "Un'altra chat sta ancora ricevendo la risposta",
  'composer.modelHint': '{model}. Fai clic per le impostazioni del modello.',
  'composer.modelHintWithAdapter':
    "{model} con l'adattatore {adapter}. Fai clic per le impostazioni del modello.",
  'composer.thinking': 'Ragionamento',
  'composer.thinkingOff': 'Senza ragionamento',
  'composer.thinkingEffort': 'Ragionamento · {effort}',
  'composer.thinkingHint': 'Lascia che il modello ragioni prima di rispondere',
  'composer.thinkingChoiceOff': 'Disattivato',
  'composer.contextHint':
    '{used} su {limit} token in uso. Quando una chat supera il contesto, i messaggi più vecchi vengono esclusi.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Scegli un modello',
  'chooser.intro':
    'Scegli la cartella di un modello MLX su questo computer. Puoi aggiungere un adattatore prima di caricarlo.',
  'chooser.chooseFolder': 'Scegli cartella del modello',
  'chooser.loadedNow': 'Caricato ora',
  'chooser.inMemory': '{size} in memoria',
  'chooser.unload': 'Espelli',
  'chooser.recent': 'Recenti',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Tutti i modelli',
  'modelReview.showInFolder': 'Mostra nella cartella',
  'modelReview.format': 'Formato',
  'modelReview.architecture': 'Architettura',
  'modelReview.size': 'Dimensioni',
  'modelReview.fits': 'Rientra nella memoria',
  'modelReview.tightFit': 'Rientra a malapena nella memoria',
  'modelReview.tooLarge': 'Supera la memoria',
  'modelReview.context': 'Contesto',
  'modelReview.contextValue': 'Fino a {count} token',
  'modelReview.supports': 'Supporta',
  'modelReview.supportsThinking': 'Ragionamento',
  'modelReview.supportsImages': 'Immagini',
  'modelReview.supportsTools': 'Strumenti',
  'modelReview.adapter': 'Adattatore',
  'modelReview.noAdapter': 'Nessuno',
  'modelReview.addAdapter': 'Aggiungi adattatore',
  'modelReview.removeAdapter': 'Rimuovi',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} di rango {rank}',
  'modelReview.adapterRank': 'Adattatore di rango {rank}',
  'modelReview.adapterLayers': '{count} strati',
  'modelReview.load': 'Carica modello',
  'modelReview.tryAgain': 'Riprova',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Caricamento di {size} in memoria',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Sconosciuto',
  'modelFormat.fullPrecision': 'precisione completa',
  'modelFormat.bits': '{bits} bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} bit, alcuni strati a {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Impostazioni del modello',
  'modelPanel.empty': 'Le impostazioni compaiono qui dopo il caricamento di un modello.',
  'modelPanel.chooseModel': 'Scegli modello',
  'modelPanel.adapterOn': 'Adattatore attivo',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'caricato in {time}',
  'modelPanel.changeModel': 'Cambia modello',
  'modelPanel.unload': 'Espelli',
  'modelPanel.thinking': 'Ragionamento',
  'modelPanel.thinkingHint':
    'Permette al modello di ragionare prima di rispondere. Più lento, spesso migliore.',
  'modelPanel.thinkingOn': 'Attivo',
  'modelPanel.thinkingOff': 'Disattivato',
  'modelPanel.context': 'Contesto',
  'modelPanel.contextHint':
    'Quanta parte della chat il modello vede in una volta. Più contesto richiede più memoria.',
  'modelPanel.contextHintMemory':
    'Quanta parte della chat il modello vede in una volta. Ogni dimensione indica la memoria usata da una chat di quella lunghezza.',
  'modelPanel.contextHintOver':
    'Una chat di questa lunghezza richiede circa {needed}, e con il modello caricato a questo computer restano circa {spare}. Le chat lunghe rallenteranno o si interromperanno.',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size} (supera la memoria)',
  'modelPanel.replyLength': 'Lunghezza della risposta',
  'modelPanel.replyLengthHint': 'La lunghezza massima di una risposta, ragionamento incluso.',
  'modelPanel.thinkingLimit': 'Limite di ragionamento',
  'modelPanel.thinkingLimitNone': 'Nessun limite',
  'modelPanel.thinkingLimitHint':
    'Il ragionamento si ferma dopo {limit} token, lasciando almeno {answer} token per la risposta vera e propria.',
  'modelPanel.thinkingLimitHintNone':
    "Il ragionamento può occupare l'intera lunghezza della risposta. Imposta un limite per lasciare spazio alla risposta vera e propria.",
  'modelPanel.systemPrompt': 'Prompt di sistema',
  'modelPanel.systemPromptHint': 'Istruzioni che il modello segue in ogni chat.',
  'modelPanel.systemPromptPlaceholder': 'Nessuno',
  'modelPanel.more': 'Altro',
  'modelPanel.temperature': 'Temperatura',
  'modelPanel.temperatureHint': 'Più alta, risposte più varie. Più bassa, più prevedibili.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Limita la scelta delle parole a quelle più probabili. Con 1 è disattivato.',
  'modelPanel.reset': 'Ripristina i valori del modello',
  'modelPanel.localApi': 'API locale',
  'modelPanel.localApiIntro':
    "Le app compatibili con l'API OpenAI possono usare questo modello finché è caricato.",
  'modelPanel.apiAddress': 'Indirizzo',
  'modelPanel.copyApiAddress': 'Copia indirizzo',
  'modelPanel.apiModel': 'Modello',
  'modelPanel.copyApiModel': 'Copia modello',
  'modelPanel.fallbackPort':
    'La porta {preferred} era in uso, quindi questa volta il modello è sulla porta {port}.',
  'modelPanel.engineLog': 'Log del motore',
  'modelPanel.engineLogLoading': 'Caricamento…',
  'modelPanel.engineLogEmpty': 'Ancora niente.',
  'modelPanel.engineLogRefresh': 'Ricarica',
  'modelPanel.engineLogCopy': 'Copia log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Configura il motore',
  'engineSetup.intro':
    "MonstarX Studio esegue i modelli con MLX. La configurazione scarica Python e il motore nella cartella riservata all'app. Nient'altro viene modificato su questo computer.",
  'engineSetup.start': 'Configura motore',
  'engineSetup.tryAgain': 'Riprova',
  'engineSetup.useOwnPython': 'Usa il mio ambiente Python',
  'engineSetup.installingTitle': 'Configurazione del motore',
  'engineSetup.installingIntro': 'Richiede qualche minuto e avviene una sola volta.',
  'engineSetup.stepTools': 'Download del programma di installazione',
  'engineSetup.stepPython': 'Installazione di Python',
  'engineSetup.stepEngine': 'Installazione del motore MLX',
  'engineSetup.stepVerify': 'Verifica del funzionamento',

  // Settings.
  'settings.title': 'Impostazioni',
  'settings.appearance': 'Aspetto',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Chiaro',
  'settings.themeDark': 'Scuro',
  'settings.apiPort': "Porta dell'API locale",
  'settings.apiPortHint':
    "Le altre app raggiungono un modello caricato all'indirizzo {url}. La modifica si applica al prossimo caricamento di un modello.",
  'settings.engine': 'Motore',
  'settings.engineManaged': "Installato e gestito dall'app.",
  'settings.engineCustom': 'Il tuo ambiente: {path}',
  'settings.engineInstalling': 'Installazione…',
  'settings.engineMissing': 'Non ancora installato.',
  'settings.engineSetUp': 'Configura motore',
  'settings.engineReinstall': 'Reinstalla',
  'settings.engineUseBuiltIn': 'Usa il motore integrato',
  'settings.engineUseOwnPython': 'Usa il mio Python',
  'settings.engineChooseAnotherPython': 'Scegli un altro Python',
  'settings.updates': 'Aggiornamenti',
  'settings.updatesDisabled': "Disattivati finché l'app viene eseguita dal codice sorgente.",
  'settings.updatesLatest': 'Hai la versione più recente.',
  'settings.updatesNotChecked': 'Nessun controllo effettuato.',
  'settings.updatesChecking': 'Controllo in corso…',
  'settings.updatesAvailable': 'La versione {version} è disponibile per il download.',
  'settings.updatesDownloading': 'Download della versione {version}, {percent}%',
  'settings.updatesReady': "La versione {version} è pronta. Verrà installata al riavvio dell'app.",
  'settings.updatesCheckNow': 'Controlla ora',
  'settings.updatesDownload': 'Scarica',
  'settings.updatesRestart': 'Riavvia per aggiornare',
  'settings.updatesTryAgain': 'Riprova',
  'settings.updatesDownloadFromGitHub': 'Scarica da GitHub',
  'settings.autoUpdate': 'Controlla automaticamente gli aggiornamenti',
  'settings.autoUpdateHint':
    "Cerca una nuova versione su GitHub all'avvio dell'app e ogni poche ore.",
  'settings.about': 'Informazioni',
  'settings.aboutHint': 'Versione {version}. Gratuito e open source.',
  'settings.aboutOpen': 'Informazioni e disclaimer',

  // About the app and its makers.
  'about.title': 'Informazioni su MonstarX Studio',
  'about.pages': 'Pagina',
  'about.pageAbout': 'Informazioni',
  'about.pageDisclaimer': 'Disclaimer',
  'about.version': 'Versione {version}',
  'about.summary':
    "Esegui un modello locale da una cartella del tuo computer, con un adattatore facoltativo, dietro una finestra di chat essenziale e un'API locale.",
  'about.openSource':
    'MonstarX Studio è un progetto open source. Chiunque può usarlo, leggerne il codice, modificarlo e condividerlo sotto licenza {license}.',
  'about.author': 'Autore',
  'about.company': 'Azienda',
  'about.source': 'Codice',
  'about.sourceValue': 'Open source',
  'about.viewOnGitHub': 'Vedi su GitHub',
  'about.responsibility':
    'Destinato esclusivamente alla sperimentazione e alla ricerca. Sei responsabile dei modelli che esegui e di ciò che ne fai.',
  'about.readDisclaimer': 'Leggi il disclaimer',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Solo per sperimentazione e ricerca. Sei responsabile dei modelli che esegui.',
  'disclaimerNote.link': 'Disclaimer',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copia codice',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'Questa non è una cartella.',
  'model.issue.notAFolder.hint': 'Scegli la cartella che contiene i file del modello.',
  'model.issue.isAdapter.message': 'Questa cartella è un adattatore, non un modello.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Scegli il modello per cui è stato creato, poi aggiungi questa cartella con “{button}”.',
  'model.issue.noConfig.message': 'Questa cartella non contiene un file config.json leggibile.',
  'model.issue.noConfig.hint':
    'Una cartella di modello deve contenere config.json accanto ai file dei pesi.',
  'model.issue.unsupportedArchitecture.message':
    "Il motore installato non può ancora eseguire l'architettura “{architecture}”.",
  'model.issue.unsupportedArchitecture.hint':
    "Un motore più recente potrebbe supportarla. Controlla se c'è un aggiornamento in Impostazioni.",
  'model.issue.gguf.message': 'I modelli GGUF non sono ancora supportati.',
  'model.issue.gguf.hint':
    'Il supporto per GGUF tramite llama.cpp è previsto. Per ora, scegli un modello MLX.',
  'model.issue.noWeights.message': 'Questa cartella non contiene i pesi di un modello.',
  'model.issue.noWeights.hint':
    'Scegli una cartella che contenga file .safetensors e un file config.json.',
  'model.issue.pytorch.message': 'Questo è un modello PyTorch, non una conversione MLX.',
  'model.issue.pytorch.hint':
    'Convertilo con mlx_lm.convert oppure scarica una versione MLX del modello.',
  'model.issue.unreadableWeights.message': 'Impossibile leggere {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Il download potrebbe essere incompleto.',
  'model.issue.memoryTight.message':
    'Questo modello richiede la maggior parte della memoria GPU di questo computer ({size} su {limit}).',
  'model.issue.memoryTight.hint':
    'Chiudi le altre app prima di caricarlo e mantieni breve il contesto.',
  'model.issue.memoryTooLarge.message':
    'Questo modello supera la memoria GPU di questo computer ({size} su {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Sarà molto lento o non verrà caricato. Una quantizzazione più piccola funzionerà meglio.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Questo è un adattatore PyTorch (PEFT), non un adattatore MLX.',
  'adapter.issue.pytorch.hint':
    'I modelli MLX richiedono un adattatore addestrato o convertito con mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Questa cartella non è un adattatore MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Una cartella di adattatore contiene {weights} e {config}.',
  'adapter.issue.unreadable': "Impossibile leggere l'adattatore.",
  'adapter.issue.wrongModel.message':
    'Questo adattatore è stato creato per un modello diverso da {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} dei {total} strati che modifica non esistono in questo modello.',
  'adapter.issue.wrongSize.message': 'Questo adattatore non è compatibile con {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} dei {total} strati che modifica hanno dimensioni diverse in questo modello.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Impossibile installare il motore.',
  'environment.error.installFailed.hint': 'Controlla la connessione a internet, poi riprova.',
  'environment.error.customPython.message':
    "L'ambiente Python che hai scelto non può eseguire modelli MLX.",
  'environment.error.customPython.hint':
    'Installa mlx-lm al suo interno oppure torna al motore integrato in Impostazioni.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Il motore non è ancora configurato.',
  'engine.error.notSetUp.hint':
    'Completa la configurazione del motore, poi carica di nuovo il modello.',
  'engine.error.noFreePort': 'Non è stata trovata alcuna porta di rete libera su questo computer.',
  'engine.error.portTaken.message':
    "Un'altra app ha iniziato a usare la porta {port} durante il caricamento del modello.",
  'engine.error.portTaken.hint':
    "Carica di nuovo il modello oppure scegli un'altra porta in Impostazioni.",
  'engine.error.unsupportedArchitecture.message':
    "Il motore non può eseguire l'architettura “{architecture}”.",
  'engine.error.unsupportedArchitecture.hint':
    "Un motore più recente potrebbe supportarla. Controlla se c'è un aggiornamento in Impostazioni.",
  'engine.error.outOfMemory.message':
    'Questo computer ha esaurito la memoria durante il caricamento del modello.',
  'engine.error.outOfMemory.hint':
    'Chiudi le altre app e riprova, oppure usa un modello più piccolo.',
  'engine.error.missingFiles.message': 'Mancano dei file nella cartella del modello.',
  'engine.error.missingFiles.hint':
    'Controlla che il download sia terminato, poi scegli di nuovo la cartella.',
  'engine.error.unreadableModel.message': 'Il motore non è riuscito a leggere questo modello.',
  'engine.error.unreadableModel.hint':
    'È stato convertito con una struttura o per una versione del motore che questo motore non riconosce.',
  'engine.error.loadFailed.message': 'Impossibile caricare il modello.',
  'engine.error.loadFailed.hint': 'I dettagli mostrano ciò che ha segnalato il motore.',
  'engine.error.notAnswering.message':
    'Il motore ha caricato il modello, ma non ha iniziato a rispondere.',
  'engine.error.notAnswering.hint':
    "Carica di nuovo il modello. Se il problema persiste, prova un'altra porta in Impostazioni.",

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Il motore ha esaurito la memoria e si è arrestato.',
  'engine.error.crashedOutOfMemory.hint':
    'Carica di nuovo il modello con un contesto più breve oppure chiudi le altre app.',
  'engine.error.crashed.message': 'Il motore si è arrestato in modo imprevisto.',
  'engine.error.crashed.hint': 'Carica di nuovo il modello per continuare.',

  // Why a reply could not be written.
  'chat.error.noModel.message': "Non c'è nessun modello caricato.",
  'chat.error.noModel.hint': 'Carica prima un modello.',
  'chat.error.overContextLimit':
    'Questa conversazione richiede {needed} token, ma il limite di contesto è {limit}. Avvia una nuova chat, accorcia il messaggio o aumenta il limite di contesto.',
  'chat.error.noAnswer.message': 'Il motore non è riuscito a rispondere.',
  'chat.error.noAnswer.hint': 'I dettagli mostrano ciò che ha segnalato.',
  'chat.error.notResponding.message': 'Il motore ha smesso di rispondere.',
  'chat.error.notResponding.hint': 'Carica di nuovo il modello per continuare.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Impossibile controllare gli aggiornamenti.',
  'updates.error.checkFailed.hint': 'Controlla la connessione a internet e riprova.',
  'updates.error.installFailed.message': "Impossibile installare l'aggiornamento.",
  'updates.error.installFailed.hint': 'In alternativa, puoi scaricare la nuova versione da GitHub.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Quella cartella non è stata scelta in questa app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Scegli un interprete Python',
  'dialog.choosePython.message': 'Scegli il file python di un ambiente in cui è installato mlx-lm.',
  'dialog.choosePython.button': 'Usa questo Python',
  'dialog.chooseModel.title': 'Scegli la cartella di un modello',
  'dialog.chooseModel.button': 'Scegli modello',
  'dialog.chooseAdapter.title': 'Scegli la cartella di un adattatore',
  'dialog.chooseAdapter.button': 'Scegli adattatore',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Informazioni su {app}',
  'menu.app.settings': 'Impostazioni…',
  'menu.app.services': 'Servizi',
  'menu.app.hide': 'Nascondi {app}',
  'menu.app.hideOthers': 'Nascondi altre',
  'menu.app.showAll': 'Mostra tutte',
  'menu.app.quit': 'Esci da {app}',
  'menu.file.title': 'File',
  'menu.file.newChat': 'Nuova chat',
  'menu.file.openModel': 'Apri modello…',
  'menu.file.closeWindow': 'Chiudi finestra',
  'menu.edit.title': 'Modifica',
  'menu.edit.undo': 'Annulla',
  'menu.edit.redo': 'Ripristina',
  'menu.edit.cut': 'Taglia',
  'menu.edit.copy': 'Copia',
  'menu.edit.paste': 'Incolla',
  'menu.edit.selectAll': 'Seleziona tutto',
  'menu.view.title': 'Vista',
  'menu.view.toggleSidebar': 'Mostra/nascondi barra laterale',
  'menu.view.toggleModelPanel': 'Mostra/nascondi pannello del modello',
  'menu.view.actualSize': 'Dimensioni reali',
  'menu.view.zoomIn': 'Ingrandisci',
  'menu.view.zoomOut': 'Riduci',
  'menu.view.toggleFullScreen': 'Attiva/disattiva modalità a tutto schermo',
  'menu.window.title': 'Finestra',
  'menu.window.minimize': 'Contrai',
  'menu.window.zoom': 'Ridimensiona',
  'menu.window.bringAllToFront': 'Porta tutto in primo piano',
  'menu.help.title': 'Aiuto',
  'menu.help.disclaimer': 'Disclaimer',
  'menu.help.github': '{app} su GitHub',
  'menu.help.reportProblem': 'Segnala un problema',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimo',
  'reasoning.effort.low': 'Basso',
  'reasoning.effort.medium': 'Medio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Molto alto',
  'reasoning.effort.max': 'Massimo',
}
