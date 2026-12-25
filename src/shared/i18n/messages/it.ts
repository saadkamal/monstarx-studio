import type { Messages } from '..'

/** Italian. */
export const it: Messages = {
  'router.review': 'Chiedi una revisione all’altro modello',
  'router.reviewPrompt':
    'Rivedi questa risposta. Individua eventuali errori e suggerisci miglioramenti.',
  'router.needKey': 'Collega la tua chiave API OpenRouter',
  'router.getKey': 'Ottieni una chiave API',
  'router.notice':
    'I tuoi messaggi e allegati vengono inviati a OpenRouter e al suo fornitore. Si applicano le tue tariffe OpenRouter.',
  'router.search': 'Cerca per modello o fornitore',
  'router.free': 'Gratis',
  'router.noMatches': 'Nessun modello corrisponde ai filtri.',
  'router.compare': 'Confronta con un modello locale',
  'router.chooseLocal': 'Carica un modello locale per il confronto.',
  'router.loadLocal': 'Carica {model} per riprendere il confronto.',
  'router.pairedHint':
    'Entrambi i modelli rispondono a ogni messaggio. Nei turni successivi ciascuno vede solo le proprie risposte precedenti.',
  'router.follow': 'Continua con questo modello',
  'router.context': '{count} token di contesto',
  'router.rates': '{input} in ingresso · {output} in uscita per milione di token',
  'router.catalogError': 'OpenRouter non è riuscito a elencare i tuoi modelli.',
  'router.keyStorage': 'L’archivio sicuro delle chiavi non è disponibile su questo computer.',
  'router.unavailable': 'Questa chiave non ha più accesso al modello.',
  'router.interrupted': 'Il fornitore ha interrotto la risposta.',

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
  'welcomeStore.title': 'Ti diamo il benvenuto in MonstarX Studio',
  'welcomeStore.intro': 'Potenti modelli di IA, direttamente sul tuo computer.',
  'welcomeStore.pointOffline':
    'Funziona offline. In aereo, in treno, ovunque: una volta che un modello è sul tuo computer, non ti serve più la connessione a internet.',
  'welcomeStore.pointFree': 'La chat locale è gratuita, senza account né costi per token.',
  'welcomeStore.pointPrivate':
    'Nelle chat locali i tuoi messaggi e file rimangono su questo computer.',
  'welcomeStore.pointCareful':
    "Come ogni IA, i modelli possono commettere errori, quindi verifica le informazioni importanti. Puoi segnalare una risposta direttamente dall'app.",
  'welcomeStore.start': 'Inizia',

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
  'common.memoryInUse': '{size} di memoria in uso',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Non ancora disponibile su questo computer',
  'unsupported.body':
    'MonstarX Studio esegue i modelli con MLX su un Mac con chip Apple e con llama.cpp su Windows. Su questo computer non può eseguirli.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Pronto · su {host}',
  'topBar.modelLoading': 'Caricamento di {model}',
  'topBar.modelFailed': '{model} non è stato caricato',
  'topBar.noModel': 'Nessun modello caricato',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Pronto quando vuoi',
  'conversation.emptyBody': '{model} è caricato e viene eseguito interamente su questo computer.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} viene eseguito su {host}. I tuoi messaggi gli arrivano tramite la rete.',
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
  'report.open': 'Segnala questa risposta',
  'report.title': 'Segnala questa risposta',
  'report.intro':
    'Se una risposta è dannosa o offensiva, faccelo sapere. Si apre la tua app di posta con una segnalazione per {email}, e non viene inviato nulla finché non la invii tu.',
  'report.contents':
    "La segnalazione contiene la risposta, il nome del modello e la versione dell'app. Il tuo messaggio non è incluso: aggiungilo se può essere utile.",
  'report.prompt': 'Cosa non andava in questa risposta?',
  'report.send': 'Apri email',
  'report.copy': 'Copia segnalazione',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'I file allegati occupano circa {count} token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Allega file',
  'composer.dropFiles': 'Rilascia i file per allegarli',
  'composer.removeFile': 'Rimuovi {name}',
  'composer.readingFile': 'Lettura…',
  'composer.dismissProblems': 'Chiudi',
  'composer.imagesNotRead':
    'Questo modello non può leggere le immagini. Rimuovile per inviare il messaggio.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Circa {count} token',
  'attachment.viewImage': 'Visualizza {name}',
  'attachment.viewText': 'Mostra il testo letto da {name}',
  'attachment.textNote': 'Questo è il testo che il modello legge dal file.',
  'attachment.problem.unsupported':
    'Impossibile allegare {name}. Puoi allegare file di testo e di codice, PDF, file Word, Excel, PowerPoint e OpenDocument, oltre alle immagini.',
  'attachment.problem.convertFirst':
    '{name} è in un formato meno recente o di Apple. Per allegarlo, salvalo come PDF o in un formato Word, Excel o PowerPoint più recente.',
  'attachment.problem.imageFormat':
    '{name} è in un formato immagine che qui non può essere letto. Allega invece un file PNG, JPEG, WebP o GIF.',
  'attachment.problem.imagesUnsupported':
    "{name} è un'immagine e questo modello non può leggere le immagini.",
  'attachment.problem.tooLarge': '{name} è troppo grande per essere allegato.',
  'attachment.problem.tooLong':
    '{name} contiene più testo di quanto un modello possa leggere in una volta.',
  'attachment.problem.noText':
    '{name} non ha testo da leggere. Un documento scansionato contiene solo immagini delle sue pagine.',
  'attachment.problem.locked':
    '{name} è protetto da password. Salvane una copia senza password per allegarla.',
  'attachment.problem.unreadable':
    'Impossibile leggere {name}. Il file potrebbe essere danneggiato.',
  'attachment.problem.tooMany': 'Un messaggio può includere fino a {count} file.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Saluta e presentati in una breve frase.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Scegli un modello',
  'chooser.intro':
    'Scaricane uno qui sotto o apri la cartella di un modello MLX su questo computer. Puoi aggiungere un adattatore prima di caricarlo.',
  'chooser.chooseFolder': 'Scegli cartella del modello',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Scaricane uno qui sotto o apri il file di un modello GGUF su questo computer. Puoi aggiungere un adattatore prima di caricarlo.',
  'chooser.chooseFile': 'Scegli file GGUF',
  'chooser.loadedNow': 'Caricato ora',
  'chooser.inMemory': '{size} in memoria',
  'chooser.unload': 'Espelli',
  'chooser.connect': 'Connettiti a un server',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Su {host}',
  'chooser.disconnect': 'Disconnetti',

  // Connecting to a model on another computer.
  'connect.title': 'Connettiti a un server',
  'connect.intro':
    "Chatta con un modello eseguito su un altro computer: un altro MonstarX Studio che condivide il suo modello, LM Studio, Ollama o qualsiasi server con un'API compatibile con OpenAI.",
  'connect.found': 'Su questa rete',
  'connect.search': 'Cerca nella rete',
  'connect.searching': 'Ricerca in corso…',
  'connect.looking': 'Ricerca in corso…',
  'connect.nothingFound':
    'Ancora nessun risultato. Le copie di MonstarX Studio che condividono un modello compaiono qui automaticamente. Cerca nella rete per trovare LM Studio e Ollama su altri computer.',
  'connect.thisComputer': 'Questo computer',
  'connect.address': 'Indirizzo',
  'connect.addressPlaceholder': '192.168.1.20 o studio.local:8090',
  'connect.key': 'Chiave di accesso',
  'connect.keyPlaceholder': 'Se il server ne ha una',
  'connect.connect': 'Connetti',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Server',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} su {host}',
  'connect.use': 'Usa',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Server compatibile con OpenAI',

  'connections.title': 'Condiviso su questa rete',
  'connections.none': 'Nessun computer connesso',
  'connections.one': '1 computer connesso',
  'connections.many': '{count} computer connessi',
  'connections.replying': 'Risposta in corso',
  'connections.present': 'Connesso',
  'connections.activeNow': 'Attivo ora',
  'connections.lastSeen': 'Ultima richiesta {time}',
  'connections.computerReplying': '{computer} (risposta in corso)',
  'connections.hint':
    'Gli altri computer si connettono con questo indirizzo e la chiave di accesso nelle Impostazioni.',
  'connections.settings': 'Impostazioni di condivisione',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'I tuoi modelli',
  'chooser.deleteModel': 'Elimina modello',
  'chooser.confirmDelete': 'Elimina',
  'chooser.removeFromList': "Rimuovi dall'elenco",

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Scarica un modello',
  'download.button': 'Scarica',
  'download.open': 'Apri',
  'download.resume': 'Riprendi',
  'download.retry': 'Riprova',
  'download.cancel': 'Annulla download',
  // Shown while another download runs first.
  'download.waiting': 'In attesa',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'mancano {time}',
  'download.paused': 'In pausa al {percent}',
  'download.showMore': 'Mostra i modelli che superano la memoria di questo computer ({count})',
  'download.showLess': 'Nascondi i modelli che superano la memoria',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'I download vengono salvati in {folder}.',
  'download.changeFolder': 'Cambia',
  'download.changeFolderBusy': 'La cartella si potrà cambiare al termine dei download.',
  'download.sourceLink': 'Apri il modello originale su Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Mostra dettagli',
  'download.hideDetails': 'Nascondi dettagli',
  'download.madeBy': 'Creato da',
  'download.released': 'Pubblicato',
  'download.parameters': 'Parametri',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, di cui {active} attivi',
  'download.license': 'Licenza',
  'download.original': 'Modello originale',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Scaricato da',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Uso quotidiano',
  'download.strength.reasoning': 'Ragionamento',
  'download.strength.coding': 'Programmazione',
  'download.strength.lightweight': 'Leggero e veloce',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Tutti i modelli',
  'modelReview.showInFolder': 'Mostra nella cartella',
  'modelReview.format': 'Formato',
  'modelReview.architecture': 'Architettura',
  'modelReview.size': 'Dimensioni',
  'modelReview.fits': 'Rientra nella memoria',
  'modelReview.tightFit': 'Rientra a malapena nella memoria',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'In parte sul processore',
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
  'modelReview.engineSetup':
    'Questo modello viene eseguito con una versione più recente del motore, che verrà installata al primo caricamento del modello. Richiede qualche minuto e avviene una sola volta.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Caricamento di {size} in memoria',
  'modelLoading.engineSetup': 'Installazione della versione del motore richiesta da questo modello',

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
  'modelPanel.disconnect': 'Disconnetti',
  'modelPanel.thinking': 'Ragionamento',
  'modelPanel.thinkingHint':
    'Permette al modello di ragionare prima di rispondere. Più lento, spesso migliore.',
  'modelPanel.thinkingOn': 'Attivo',
  'memorySaver.label': 'Risparmio memoria',
  'memorySaver.compact': 'Lotti più piccoli',
  'memorySaver.compactHint':
    'I lotti più piccoli usano meno memoria temporanea. Il modello resta caricato per intero e le risposte possono richiedere più tempo.',
  'memorySaver.hint':
    'Usa l’SSD perché il modello occupi solo questa memoria. Il modello è lo stesso, con risposte più lente. Con più memoria le risposte sono più veloci.',
  'memorySaver.imagesHint': 'Le immagini richiedono 10 GB.',
  'memorySaver.draftHint': 'Al primo utilizzo vengono scaricati {size}.',
  'memorySaver.dense':
    'Le opzioni da 5 GB, 10 GB e 15 GB richiedono un modello mixture-of-experts, che usa solo una parte dei suoi pesi per ogni parola.',
  'memorySaver.incompatible':
    'Le opzioni da 5 GB, 10 GB e 15 GB richiedono un modello MLX compatibile senza adattatore.',
  'memorySaver.draft': 'Preparazione del modello di bozza…',
  'modelPanel.thinkingOff': 'Disattivato',
  'modelPanel.context': 'Contesto',
  'modelPanel.contextHint':
    'Quanta parte della chat il modello vede in una volta. Più contesto richiede più memoria.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Il modello è stato caricato con {loaded} token. Ricaricalo per usare il contesto più lungo.',
  'modelPanel.reload': 'Ricarica',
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
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Questo modello viene eseguito su un altro computer. I tuoi messaggi e file gli arrivano tramite la rete.',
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
  'engineSetup.installingIntroShipped': 'Richiede qualche istante, solo la prima volta.',
  'engineSetup.stepTools': 'Download del programma di installazione',
  'engineSetup.stepPython': 'Installazione di Python',
  'engineSetup.stepEngine': 'Installazione del motore MLX',
  'engineSetup.stepVerify': 'Verifica del funzionamento',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    "MonstarX Studio esegue i modelli con llama.cpp. La configurazione scarica la versione adatta alla scheda grafica di questo computer nella cartella riservata all'app. Nient'altro viene modificato su questo computer.",
  'engineSetup.installingIntroLlama': 'Richiede un paio di minuti e avviene una sola volta.',
  'engineSetup.stepDownload': 'Download di llama.cpp',
  'engineSetup.stepGraphics': 'Verifica della scheda grafica',

  // Settings.
  'settings.title': 'Impostazioni',
  'settings.appearance': 'Aspetto',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Chiaro',
  'settings.themeDark': 'Scuro',
  'settings.apiPort': "Porta dell'API locale",
  'settings.apiPortHint':
    "Le altre app raggiungono un modello caricato all'indirizzo {url}. La modifica si applica al prossimo caricamento di un modello.",
  'settings.share': 'Condividi su questa rete',
  'settings.shareHint':
    'Permette agli altri computer di questa rete di chattare con il modello caricato qui, usando la chiave di accesso. macOS potrebbe chiedere una volta se MonstarX Studio può accettare connessioni in entrata.',
  'settings.shareAddress': 'Indirizzo',
  'settings.shareKey': 'Chiave di accesso',
  'settings.shareNewKey': 'Nuova chiave',
  'settings.shareKeyHint':
    "Inserisci l'indirizzo e la chiave in MonstarX Studio sull'altro computer, o in qualsiasi app che usi l'API OpenAI. Una nuova chiave esclude tutti i computer che avevano quella vecchia.",
  'settings.shareConnected': 'Connessi',
  'settings.engine': 'Motore',
  'settings.engineManaged': "Installato e gestito dall'app.",
  'settings.engineShipped': "Incluso nell'app.",
  'settings.engineCustom': 'Il tuo ambiente: {path}',
  'settings.engineInstalling': 'Installazione…',
  'settings.engineMissing': 'Non ancora installato.',
  'settings.engineSetUp': 'Configura motore',
  'settings.engineReinstall': 'Reinstalla',
  'settings.engineUseBuiltIn': 'Usa il motore integrato',
  'settings.engineUseOwnPython': 'Usa il mio Python',
  'settings.engineChooseAnotherPython': 'Scegli un altro Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'Nessuna scheda grafica trovata: i modelli vengono eseguiti sul processore.',
  'settings.engineProcessorChosen':
    'I modelli vengono eseguiti sul processore, come impostato in Grafica qui sotto.',
  'settings.engineCheckAgain': 'Controlla di nuovo',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafica',
  'settings.graphicsHint':
    'llama.cpp ha una versione per ogni tipo di scheda grafica. “Automatico” sceglie la più veloce che questo computer può usare. Se cambi impostazione, viene scaricata la versione scelta.',
  'settings.graphicsHintShipped':
    '“Automatico” esegue i modelli sulla scheda grafica, se presente. “Solo processore” li tiene lontani da essa.',
  'settings.graphicsAuto': 'Automatico',
  'settings.graphicsCpu': 'Solo processore',
  'settings.modelsFolder': 'Cartella dei modelli',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'I modelli scaricati vengono salvati in {folder}.',
  'settings.greeting': 'Saluta al caricamento di un modello',
  'settings.greetingHint':
    'Il modello ti saluta appena termina il caricamento. Questo serve anche a scaldarlo, così il tuo primo messaggio riceve subito una risposta.',
  'settings.updates': 'Aggiornamenti',
  'settings.updatesDisabled': "Disattivati finché l'app viene eseguita dal codice sorgente.",
  'settings.updatesAppStore': 'L’App Store mantiene aggiornato MonstarX Studio.',
  'settings.updatesMicrosoftStore': 'Il Microsoft Store mantiene aggiornato MonstarX Studio.',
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
  'settings.advanced': 'Avanzate',
  'settings.menuBar': 'Mostra nella barra dei menu',
  'settings.menuBarHint':
    'Dalla barra dei menu puoi vedere il modello caricato, la memoria che usa e chi è connesso, ed espellerlo. Se chiudi la finestra, MonstarX Studio continua a funzionare lì.',
  'settings.tray': "Mostra nell'area di notifica",
  'settings.trayHint':
    "Dall'area di notifica puoi vedere il modello caricato, la memoria che usa e chi è connesso, ed espellerlo. Se chiudi la finestra, MonstarX Studio continua a funzionare lì.",
  'settings.openAtLogin': 'Apri al login',
  'settings.openAtLoginHint': 'Avvia MonstarX Studio quando accedi a questo computer.',
  'settings.openAtLoginFromSource': "Disponibile nell'app installata.",
  'settings.openAtLoginApproval':
    'In attesa della tua autorizzazione. Attiva MonstarX Studio in Impostazioni di Sistema, sezione Generali › Elementi login.',
  'settings.openLoginItems': 'Apri Elementi login',
  'settings.openAtLoginInSystem':
    "Windows avvia MonstarX Studio all'accesso dopo che lo attivi in Impostazioni, sezione App › Avvio.",
  'settings.openStartupApps': 'Apri le impostazioni di Avvio',
  'settings.startInMenuBar': 'Avvia nella barra dei menu',
  'settings.startInMenuBarHint':
    'Al login, MonstarX Studio si apre senza finestra. Apri la finestra dalla barra dei menu quando ti serve.',
  'settings.startInTray': "Avvia nell'area di notifica",
  'settings.startInTrayHint':
    "Al login, MonstarX Studio si apre senza finestra. Apri la finestra dall'area di notifica quando ti serve.",
  'settings.startupModel': "Carica un modello all'avvio",
  'settings.startupModelHint':
    'A ogni avvio, MonstarX Studio carica questo modello con le sue impostazioni salvate, pronto per te, per altre app e per altri computer.',
  'settings.startupModelNone': 'Nessuno',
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
  'about.privacy': 'Privacy',
  'about.privacyValue': 'Non raccoglie dati',
  'about.privacyPolicy': 'Informativa sulla privacy',
  'about.responsibility':
    'Destinato esclusivamente alla sperimentazione e alla ricerca. Sei responsabile dei modelli che esegui e di ciò che ne fai.',
  'about.readDisclaimer': 'Leggi il disclaimer',
  'about.responsibilityStore':
    "I modelli vengono eseguiti sul tuo computer e possono commettere errori. Sei tu a scegliere i modelli da eseguire e sei responsabile dell'uso che fai delle loro risposte.",

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Solo per sperimentazione e ricerca. Sei responsabile dei modelli che esegui.',
  'disclaimerNote.link': 'Disclaimer',
  'disclaimerNote.textStore':
    'I modelli possono commettere errori. Verifica le informazioni importanti.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copia codice',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': "Questo modello non c'è più.",
  'model.issue.missing.hint':
    'È stato spostato o eliminato, oppure si trova su un disco non collegato.',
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
  'model.issue.gguf.message': 'I modelli GGUF non funzionano ancora su Mac.',
  'model.issue.gguf.hint':
    'Funzionano in MonstarX Studio per Windows. Su Mac, scegli un modello MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Questo non è un modello GGUF.',
  'model.issue.notGguf.hint': '{reason} Scegli un file .gguf.',
  'model.issue.chooseGguf.hint': 'Scegli il file .gguf del modello.',
  'model.issue.ggufFolder.message':
    'Questa cartella contiene file GGUF. Apri invece uno di questi file.',
  'model.issue.ggufIsAdapter.message': 'Questo file è un adattatore, non un modello.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Scegli il modello per cui è stato creato, poi aggiungi questo file con “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Questo file è la parte di un modello dedicata alle immagini, non il modello.',
  'model.issue.ggufIsProjector.hint':
    "Scegli il file .gguf principale del modello. L'app trova questo file lì accanto e lo usa per le immagini.",
  'model.issue.ggufNotFirstPart.message':
    'Questa è una delle parti di un modello diviso in più file.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Scegli la prima parte, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Manca una parte di questo modello: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Questo modello è diviso in {parts} file. Tienili tutti nella stessa cartella.',
  'model.issue.mlxNeedsMac.message': 'Questo è un modello MLX, che funziona solo su Mac.',
  'model.issue.mlxNeedsMac.hint':
    'Scarica una versione GGUF del modello e scegli il suo file .gguf.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Questo modello richiede la maggior parte della memoria di questo computer ({size} su {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Questo modello supera la memoria di questo computer ({size} su {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Questo modello supera la memoria della scheda grafica ({size} su {limit}).',
  'model.issue.memoryPartial.hint':
    'In parte verrà eseguito sul processore, che è più lento. Una quantizzazione più piccola è più veloce.',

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
  'adapter.issue.notGgufAdapter.message': 'Questo file non è un adattatore GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Un modello GGUF richiede un adattatore LoRA convertito in GGUF, ad esempio con convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    "È stato creato per l'architettura {adapter}, mentre questo modello è {model}.",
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'Il file per le immagini accanto a questo modello non è compatibile.',
  'engine.error.projector.hint':
    'Sostituisci il file mmproj nella sua cartella con quello creato per questo modello, oppure rimuovilo per caricare il modello senza immagini.',
  'engine.error.adapter.message': "L'adattatore non è compatibile con questo modello.",
  'engine.error.adapter.hint': 'Scegli un adattatore creato per questo modello.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Il download si è interrotto.',
  'library.error.network.hint':
    'Controlla la connessione a internet, poi fai clic su “Riprova”. Il download riprenderà da dove si era interrotto.',
  'library.error.damaged.message': 'Un file scaricato era danneggiato.',
  'library.error.damaged.hint': 'Fai clic su “Riprova” per scaricarlo di nuovo.',
  'library.error.unavailable.message': 'Hugging Face non offre più questo modello.',
  'library.error.unavailable.hint':
    "Forse è stato spostato o reso privato. Una versione più recente dell'app potrebbe includerlo di nuovo.",
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': "Non c'è abbastanza spazio libero.",
  'library.error.diskFull.hint':
    "Questo download richiede altri {size} e ci sono {free} liberi. Libera spazio o scegli un'altra cartella dei modelli, poi fai clic su “Riprova”.",
  'library.error.diskFullNow.hint':
    'Il disco si è riempito durante il download. Libera spazio, poi fai clic su “Riprova”.',
  'library.error.folder.message': 'Impossibile scrivere nella cartella dei modelli.',
  'library.error.folder.hint': "Scegli un'altra cartella dei modelli, poi fai clic su “Riprova”.",
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Nella cartella dei modelli esiste già una cartella con questo nome.',
  'library.error.exists.hint': 'Sposta o rinomina {folder}, poi fai clic su “Riprova”.',
  'library.error.notInFolder':
    'Qui si possono eliminare solo i modelli che si trovano nella cartella dei modelli.',
  'library.error.inUse': 'Questo modello è caricato. Espellilo prima di eliminarlo.',
  'library.error.busy': 'Attendi la fine dei download prima di cambiare la cartella dei modelli.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Inserisci un indirizzo come 192.168.1.20 o studio.local:8090.',
  'network.error.unreachable':
    "Nessuna risposta da {address}. Controlla l'indirizzo e verifica che l'altro computer sia acceso, connesso a questa rete e che condivida il suo modello.",
  'network.error.keyNeeded': 'Questo server richiede una chiave di accesso.',
  'network.error.keyRefused': 'Il server non ha accettato la chiave di accesso.',
  'network.error.notModelServer': '{address} ha risposto, ma non è un server di modelli.',
  'network.error.noModels': 'Questo server non ha modelli con cui chattare.',
  'network.error.modelGone': 'Il server non offre più quel modello.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} ha smesso di rispondere.',
  'network.error.lostHint':
    "Controlla che l'altro computer sia acceso e connesso a questa rete, poi riprova.",
  'network.error.shareFailed': 'Impossibile avviare la condivisione sulla porta {port}.',
  'network.error.shareFailedHint':
    "Forse un'altra app sta usando quella porta. Chiudila, poi disattiva e riattiva la condivisione.",

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Quella cartella non è stata scelta in questa app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Scegli un interprete Python',
  'dialog.choosePython.message': 'Scegli il file python di un ambiente in cui è installato mlx-lm.',
  'dialog.choosePython.button': 'Usa questo Python',
  'dialog.chooseModel.title': 'Scegli la cartella di un modello',
  'dialog.chooseModel.button': 'Scegli modello',
  'dialog.chooseGguf.title': 'Scegli il file di un modello GGUF',
  'dialog.chooseAdapter.title': 'Scegli la cartella di un adattatore',
  'dialog.chooseGgufAdapter.title': 'Scegli il file di un adattatore GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Modelli GGUF',
  'dialog.chooseAdapter.button': 'Scegli adattatore',
  'dialog.chooseModelsFolder.title': 'Scegli dove salvare i modelli scaricati',
  'dialog.chooseModelsFolder.button': 'Usa questa cartella',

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

  'tray.unload': 'Espelli modello',
  'tray.stopLoading': 'Interrompi caricamento',
  'tray.load': 'Carica modello',
  'tray.noModels': 'Ancora nessun modello',
  'tray.allModels': 'Tutti i modelli…',
  'tray.share': 'Condividi su questa rete',
  'tray.open': 'Apri {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimo',
  'reasoning.effort.low': 'Basso',
  'reasoning.effort.medium': 'Medio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Molto alto',
  'reasoning.effort.max': 'Massimo',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agente',
  'agent.menuTitle': 'Lascia fare il lavoro al modello',
  'agent.menuBody':
    'In una cartella scelta da te, legge, scrive e organizza file, esegue comandi e usa i tuoi connettori.',
  'agent.chooseFolder': 'Scegli cartella…',
  'agent.newFolder': 'Inizia con una cartella vuota',
  'agent.recentFolders': 'Cartelle recenti',
  'agent.connectors': 'Connettori…',
  'agent.turnOff': 'Disattiva',
  'agent.noTools':
    '{model} non può usare strumenti, quindi non può lavorare come agente. Scegli un modello che possa farlo.',
  'agent.mode.label': "Quando l'agente chiede l'autorizzazione",
  'agent.mode.ask': 'Chiedi prima',
  'agent.mode.askHint': 'Vedi e autorizzi ogni modifica e ogni comando prima che vengano eseguiti.',
  'agent.mode.auto': 'Lavora da solo',
  'agent.mode.autoHint':
    'Modifica file ed esegue comandi nella cartella senza chiedere. Chiede prima di qualsiasi azione che vada oltre.',
  'agent.mode.autoHintCommands':
    'Modifica file nella cartella senza chiedere. Chiede prima di ogni comando.',
  'agent.empty.title': "Cosa c'è da fare?",
  'agent.empty.body':
    '{model} lavora in “{folder}”. Vedi ogni passaggio e puoi annullare le sue modifiche.',
  'agent.empty.context':
    'Questo modello ora ha spazio per {count} token. Un agente lavora meglio con più spazio.',
  'agent.empty.raise': 'Usa {count}',
  'agent.sentTo':
    'Ciò che legge nella cartella viene inviato a {place}, dove viene eseguito questo modello.',
  'agent.placeholder': "Descrivi un'attività",
  'agent.contextHint':
    '{used} su {limit} token in uso. Quando una chat supera il contesto, le parti più vecchie vengono riassunte.',
  'agent.step.read': 'Leggi',
  'agent.step.list': 'Elenca',
  'agent.step.search': 'Cerca',
  'agent.step.write': 'Scrivi',
  'agent.step.edit': 'Modifica',
  'agent.step.move': 'Sposta',
  'agent.step.delete': 'Elimina',
  'agent.step.folder': 'Nuova cartella',
  'agent.step.sum': 'Calcola',
  'agent.step.command': 'Esegui',
  'agent.status.preparing': 'In preparazione',
  'agent.status.asking': 'In attesa della tua autorizzazione',
  'agent.status.running': 'In corso',
  'agent.status.done': 'Fatto',
  'agent.status.failed': 'Non riuscito',
  'agent.status.refused': 'Non consentito',
  'agent.status.stopped': 'Interrotto',
  'agent.step.noOutput': 'Nessun output',
  'agent.step.notShown': 'Il contenuto non viene mostrato: non è testo o è troppo grande.',
  'agent.writing': 'Scrittura del prossimo passaggio, {count} token',
  'agent.compacted': 'Le parti più vecchie di questa chat sono state riassunte per fare spazio.',
  'agent.ask.change': 'Consentire questa modifica?',
  'agent.ask.command': 'Eseguire questo comando?',
  'agent.ask.connector': 'Usare {connector}?',
  'agent.ask.reachFolder':
    'Può modificare file solo in questa cartella e non ha accesso a internet.',
  'agent.ask.reachInternet': 'Usa internet e può modificare file solo in questa cartella.',
  'agent.ask.reachAll': 'Può accedere a tutto ciò a cui puoi accedere tu su questo computer.',
  'agent.ask.gitHook':
    'Git esegue questo file da solo, per esempio quando fai un commit. Consentilo solo se sai che cosa fa.',
  'agent.ask.allow': 'Consenti',
  'agent.ask.always': 'Sempre in questa chat',
  'agent.ask.alwaysChanges':
    'Consente ogni modifica ai file in questa cartella per il resto di questa chat',
  'agent.ask.alwaysCommands':
    'Consente ogni comando che non vada oltre ciò che può fare questo per il resto di questa chat',
  'agent.ask.alwaysThis': 'Consente esattamente questo per il resto di questa chat',
  'agent.ask.alwaysTool':
    'Consente questo strumento, qualunque cosa gli venga chiesta, per il resto di questa chat',
  'agent.ask.no': 'Non consentire',
  'agent.changed': 'File modificati: {count}',
  'agent.undo': 'Annulla',
  'agent.undone': 'Le modifiche sono state annullate',
  'agent.undoSkipped': 'Lasciati così come sono, perché nel frattempo sono cambiati: {files}',
  'agent.replaced.trash': "Ciò che c'era prima è nel Cestino: {name}",
  'agent.replaced.recycleBin': "Ciò che c'era prima è nel Cestino: {name}",
  'agent.replaced.folder': "Ciò che c'era prima ora è nella cartella {name}",
  'agent.undoPartial':
    'Non è stato possibile conservare una copia di alcuni file, quindi non tutto può essere annullato.',
  'agent.undoFirst':
    'Annulla prima ciò che questa risposta ha modificato, oppure scrivi un nuovo messaggio.',
  'agent.notify.asking': "L'agente ha bisogno della tua autorizzazione",
  'agent.notify.done': "L'agente ha finito",
  'agent.error.folderTooWide':
    "Un agente non può lavorare in questa cartella, perché contiene file di sistema, chiavi o tutti i tuoi file. Scegli una cartella che contenga solo ciò che serve all'agente.",
  'agent.error.folderGone': "Questa cartella non c'è più: {folder}",
  'agent.error.busy': "L'agente sta ancora lavorando in questa chat.",
  'agent.error.nothingToUndo': "Non c'è più nulla da annullare.",
  'agent.undoneFolder': 'Modifiche annullate {time}',
  'agent.error.ended':
    "L'agente si è interrotto in modo imprevisto. Invia un messaggio per continuare.",
  'dialog.chooseAgentFolder.title': "Scegli la cartella in cui lavorerà l'agente",
  'dialog.startProgram.title': "Avviare questo programma per l'agente?",
  'dialog.startProgram.body':
    "Si avvia ogni volta che un agente lavora e può fare tutto ciò che puoi fare tu su questo computer. Continua solo se sai che cos'è.",
  'dialog.startProgram.button': 'Avvia',
  'connectors.title': 'Connettori',
  'connectors.hint':
    "Servizi e programmi che danno più strumenti all'agente, come le tue note, il tuo calendario o la tua piattaforma di codice. Va bene qualsiasi servizio o programma che usi MCP, il Model Context Protocol.",
  'connectors.add': 'Aggiungi…',
  'connectors.tools': 'Strumenti: {count}',
  'connectors.connecting': 'Connessione in corso…',
  'connectors.needsSignIn': "Devi effettuare l'accesso.",
  'connectors.signIn': 'Accedi…',
  'connectors.finishInBrowser': "Completa l'accesso nel browser.",
  'connectors.check': 'Controlla di nuovo',
  'connectors.edit': 'Modifica {name}',
  'connectors.remove': 'Rimuovi',
  'connectors.addTitle': 'Aggiungi un connettore',
  'connectors.editTitle': 'Modifica il connettore',
  'connectors.name': 'Nome',
  'connectors.kind': 'Tipo',
  'connectors.web': 'Servizio web',
  'connectors.program': 'Programma su questo computer',
  'connectors.address': 'Indirizzo',
  'connectors.command': 'Comando',
  'connectors.commandHint': 'Come lo scriveresti in un terminale.',
  'connectors.keys': 'Chiavi',
  'connectors.keysHintWeb':
    'Solo se il servizio le richiede: vengono inviate come intestazioni. Se il servizio ha una propria pagina di accesso, questa si apre nel browser. Le chiavi vengono conservate cifrate.',
  'connectors.keysHintProgram':
    "Solo se il programma le richiede: le riceve come variabili d'ambiente. Vengono conservate cifrate.",
  'connectors.addKey': 'Aggiungi una chiave',
  'connectors.keyName': 'Nome della chiave',
  'connectors.keyValue': 'Valore',
  'connectors.keySaved': 'Salvato',
  'connectors.removeKey': 'Rimuovi {name}',
  'connectors.trustWeb':
    "L'agente può inviare a questo servizio ciò che legge. Aggiungi solo servizi di cui ti fidi.",
  'connectors.trustProgram':
    'Il programma può fare tutto ciò che puoi fare tu su questo computer. Aggiungi solo programmi di cui ti fidi.',
  'connectors.save': 'Salva',
  'connectors.error.name': 'Dai un nome al connettore.',
  'connectors.error.address': "Inserisci l'indirizzo completo, che inizia con https://",
  'connectors.error.program': 'Inserisci il comando che avvia il programma.',
  'connectors.error.secret':
    'Impossibile usare “{name}”. Controlla se ci sono spazi o interruzioni di riga nel nome e nel valore.',
  'connectors.error.timeout': 'Non ha risposto in tempo.',
}
