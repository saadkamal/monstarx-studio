import type { Messages } from '..'

/** French. */
export const fr: Messages = {
  'router.review': 'Faire relire par l’autre modèle',
  'router.reviewPrompt':
    'Relis cette réponse. Repère les éventuelles erreurs et propose des améliorations.',
  'router.needKey': 'Connecter votre clé API OpenRouter',
  'router.getKey': 'Obtenir une clé API',
  'router.notice':
    'Vos messages et pièces jointes sont envoyés à OpenRouter et à son fournisseur. Vos tarifs OpenRouter s’appliquent.',
  'router.search': 'Rechercher un modèle ou un fournisseur',
  'router.free': 'Gratuit',
  'router.noMatches': 'Aucun modèle ne correspond à ces filtres.',
  'router.compare': 'Comparer avec un modèle local',
  'router.chooseLocal': 'Chargez un modèle local pour comparer.',
  'router.loadLocal': 'Chargez {model} pour reprendre cette comparaison.',
  'router.pairedHint':
    'Les deux modèles répondent à chaque message. Pour la suite, chacun ne voit que ses propres réponses précédentes.',
  'router.follow': 'Continuer avec ce modèle',
  'router.context': '{count} jetons de contexte',
  'router.rates': '{input} en entrée · {output} en sortie par million de jetons',
  'router.catalogError': 'OpenRouter n’a pas pu lister vos modèles.',
  'router.keyStorage': 'Le stockage sécurisé des clés est indisponible sur cet ordinateur.',
  'router.unavailable': 'Cette clé ne donne plus accès à ce modèle.',
  'router.interrupted': 'Le fournisseur a interrompu la réponse.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Avant de commencer',
  'welcome.intro':
    "MonstarX Studio exécute des modèles d'IA sur votre propre ordinateur. Veuillez d'abord lire ce qui suit.",
  'welcome.pointResearch': "Il est conçu uniquement à des fins d'expérimentation et de recherche.",
  'welcome.pointResponsibility':
    "Il ne contient aucun modèle. C'est vous qui choisissez ce que vous chargez, et vous êtes responsable des modèles que vous exécutez et de ce que vous faites de leurs résultats.",
  'welcome.pointAbliterated':
    "Le comportement de sécurité de certains modèles, souvent qualifiés d'« abliterated » ou de « non censurés », a été supprimé. Si vous en exécutez un, vous le faites entièrement à vos risques et périls.",
  'welcome.pointLiability':
    "Le logiciel est fourni tel quel, sans aucune garantie. Nous déclinons toute responsabilité quant à l'usage qui en est fait.",
  'welcome.acceptance': "En continuant, vous acceptez l'avertissement dans son intégralité.",
  'welcome.readDisclaimer': "Lire l'avertissement complet",
  'welcome.backToSummary': 'Retour au résumé',
  'welcome.englishOnly': "L'avertissement complet est en anglais.",
  'welcome.accept': "J'ai compris",
  'welcome.quit': 'Quitter',
  'welcomeStore.title': 'Bienvenue dans MonstarX Studio',
  'welcomeStore.intro': "Des modèles d'IA puissants, directement sur votre ordinateur.",
  'welcomeStore.pointOffline':
    "Fonctionne hors ligne. En avion, en train, partout : dès qu'un modèle est sur votre ordinateur, plus besoin de connexion Internet.",
  'welcomeStore.pointFree':
    'Les discussions locales sont gratuites, sans compte ni frais par jeton.',
  'welcomeStore.pointPrivate':
    'Dans une discussion locale, vos messages et fichiers restent sur cet ordinateur.',
  'welcomeStore.pointCareful':
    "Comme toute IA, les modèles peuvent se tromper : vérifiez les informations importantes. Vous pouvez signaler une réponse depuis l'app.",
  'welcomeStore.start': 'Commencer',

  // The language list.
  'language.label': 'Langue',
  'language.choose': 'Choisir une langue',
  'language.search': 'Rechercher une langue',
  'language.system': "Langue de l'appareil",
  'language.systemDetail': 'Actuellement : {language}',
  'language.noMatch': 'Aucune langue ne correspond à « {query} ».',

  // Small controls used everywhere.
  'common.close': 'Fermer',
  'common.cancel': 'Annuler',
  'common.copy': 'Copier',
  'common.copied': 'Copié',
  'common.copyDetails': 'Copier les détails',
  'common.memoryInUse': 'Utilise {size} de mémoire',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Pas encore disponible sur cet ordinateur',
  'unsupported.body':
    'MonstarX Studio exécute les modèles via MLX sur un Mac avec puce Apple, et via llama.cpp sous Windows. Il ne peut pas les exécuter sur cet ordinateur.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Conversations',
  'sidebar.show': 'Afficher la barre latérale',
  'sidebar.hide': 'Masquer la barre latérale',
  'sidebar.newChat': 'Nouvelle conversation',
  'sidebar.empty': 'Vos conversations apparaîtront ici.',
  'sidebar.groupToday': "Aujourd'hui",
  'sidebar.groupYesterday': 'Hier',
  'sidebar.groupPrevious7Days': '7 jours précédents',
  'sidebar.groupPrevious30Days': '30 jours précédents',
  'sidebar.groupOlder': 'Plus anciennes',
  'sidebar.untitledChat': 'Nouvelle conversation',
  'sidebar.deleteChat': 'Supprimer la conversation',
  'sidebar.confirmDelete': 'Supprimer',
  'sidebar.models': 'Modèles',
  'sidebar.settings': 'Réglages',
  'sidebar.updateAvailable': 'Mise à jour disponible',
  'sidebar.updateReady': 'Mise à jour prête',
  'sidebar.updateVersion': 'Version {version}',
  'sidebar.updateDownload': 'Télécharger',
  'sidebar.updateRestart': 'Redémarrer',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Afficher les réglages du modèle',
  'topBar.hideModelSettings': 'Masquer les réglages du modèle',
  'topBar.modelReady': '{model} · Prêt · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Prêt · sur {host}',
  'topBar.modelLoading': 'Chargement de {model}',
  'topBar.modelFailed': 'Échec du chargement de {model}',
  'topBar.noModel': 'Aucun modèle chargé',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Prêt quand vous voulez',
  'conversation.emptyBody': "{model} est chargé et s'exécute entièrement sur cet ordinateur.",
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    "{model} s'exécute sur {host}. Vos messages lui sont envoyés via le réseau.",
  'conversation.emptyBodyWithAdapter':
    "{model} avec {adapter} est chargé et s'exécute entièrement sur cet ordinateur.",
  'conversation.scrollToLatest': 'Aller au dernier message',
  'conversation.loadingModel': 'Chargement de {model}…',
  'conversation.showLoading': 'Afficher',
  'conversation.noModel': 'Chargez un modèle pour poursuivre cette conversation.',
  'conversation.chooseModel': 'Choisir un modèle',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Modifier et renvoyer',
  'message.editField': 'Modifier le message',
  'message.sendEdit': 'Envoyer',
  'message.retry': 'Réessayer',
  'report.open': 'Signaler cette réponse',
  'report.title': 'Signaler cette réponse',
  'report.intro':
    "Si une réponse est nuisible ou offensante, merci de nous le faire savoir. Votre app de messagerie s'ouvre avec un signalement adressé à {email}, et rien n'est envoyé tant que vous ne l'envoyez pas vous-même.",
  'report.contents':
    "Le signalement contient la réponse, le nom du modèle et la version de l'app. Votre message n'y figure pas. Ajoutez-le si cela peut aider.",
  'report.prompt': "Qu'est-ce qui n'allait pas dans cette réponse ?",
  'report.send': "Ouvrir l'e-mail",
  'report.copy': 'Copier le signalement',
  'message.waiting': 'En attente du modèle',
  'message.reading': 'Lecture de la conversation, {processed} tokens sur {total}',
  'message.thinking': 'Réflexion en cours',
  'message.thinkingFor': 'Réflexion depuis {duration}',
  'message.thoughts': 'Réflexion',
  'message.thoughtFor': 'A réfléchi pendant {duration}',
  'message.stopped': 'Réponse interrompue',
  'message.lengthLimit': 'Limite de longueur de réponse atteinte',
  'message.continue': 'Continuer',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Augmentez « {setting} » dans le panneau du modèle pour obtenir des réponses plus longues.',
  'message.speed': '{rate} tokens/s',
  'message.timeToFirstToken': '{duration} avant le premier token',
  'message.replyTokens': '{count} tokens',
  'message.promptTokens': 'Prompt : {prompt} tokens, dont {cached} réutilisés du tour précédent',

  // The composer: where messages are written.
  'composer.label': 'Message',
  'composer.placeholder': 'Posez votre question',
  'composer.send': 'Envoyer',
  'composer.stop': 'Arrêter (Esc)',
  'composer.busyElsewhere': 'Une autre conversation reçoit encore sa réponse',
  'composer.modelHint': '{model}. Cliquez pour afficher les réglages du modèle.',
  'composer.modelHintWithAdapter':
    "{model} avec l'adaptateur {adapter}. Cliquez pour afficher les réglages du modèle.",
  'composer.thinking': 'Réflexion',
  'composer.thinkingOff': 'Réflexion désactivée',
  'composer.thinkingEffort': 'Réflexion · {effort}',
  'composer.thinkingHint': 'Laisser le modèle réfléchir avant de répondre',
  'composer.thinkingChoiceOff': 'Désactivée',
  'composer.contextHint':
    "{used} tokens utilisés sur {limit}. Lorsqu'une conversation dépasse le contexte, ses messages les plus anciens sont laissés de côté.",
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Les fichiers joints utilisent environ {count} tokens.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Joindre des fichiers',
  'composer.dropFiles': 'Déposez les fichiers pour les joindre',
  'composer.removeFile': 'Retirer {name}',
  'composer.readingFile': 'Lecture…',
  'composer.dismissProblems': 'Fermer',
  'composer.imagesNotRead':
    'Ce modèle ne peut pas lire les images. Retirez-les pour envoyer le message.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Environ {count} tokens',
  'attachment.viewImage': 'Voir {name}',
  'attachment.viewText': 'Afficher le texte lu dans {name}',
  'attachment.textNote': 'Voici le texte que le modèle lit dans le fichier.',
  'attachment.problem.unsupported':
    'Impossible de joindre {name}. Vous pouvez joindre des fichiers texte et de code, des PDF, des fichiers Word, Excel, PowerPoint et OpenDocument, ainsi que des images.',
  'attachment.problem.convertFirst':
    '{name} utilise un ancien format ou un format Apple. Enregistrez-le au format PDF, ou dans un format Word, Excel ou PowerPoint plus récent, pour le joindre.',
  'attachment.problem.imageFormat':
    "{name} utilise un format d'image illisible ici. Joignez plutôt un fichier PNG, JPEG, WebP ou GIF.",
  'attachment.problem.imagesUnsupported':
    '{name} est une image et ce modèle ne peut pas lire les images.',
  'attachment.problem.tooLarge': '{name} est trop volumineux pour être joint.',
  'attachment.problem.tooLong':
    "{name} contient plus de texte qu'un modèle ne peut en lire en une fois.",
  'attachment.problem.noText':
    '{name} ne contient aucun texte à lire. Un document numérisé ne comporte que des images de ses pages.',
  'attachment.problem.locked':
    '{name} est protégé par un mot de passe. Enregistrez une copie sans mot de passe pour la joindre.',
  'attachment.problem.unreadable': 'Impossible de lire {name}. Le fichier est peut-être endommagé.',
  'attachment.problem.tooMany': "Un message peut contenir jusqu'à {count} fichiers.",

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Dites bonjour et présentez-vous en une courte phrase.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Choisissez un modèle',
  'chooser.intro':
    "Téléchargez-en un ci-dessous ou ouvrez le dossier d'un modèle MLX sur cet ordinateur. Vous pouvez ajouter un adaptateur avant son chargement.",
  'chooser.chooseFolder': 'Choisir le dossier du modèle',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Téléchargez-en un ci-dessous ou ouvrez un fichier de modèle GGUF sur cet ordinateur. Vous pouvez ajouter un adaptateur avant son chargement.',
  'chooser.chooseFile': 'Choisir un fichier GGUF',
  'chooser.loadedNow': 'Chargé actuellement',
  'chooser.inMemory': '{size} en mémoire',
  'chooser.unload': 'Décharger',
  'chooser.connect': 'Se connecter à un serveur',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Sur {host}',
  'chooser.disconnect': 'Déconnecter',

  // Connecting to a model on another computer.
  'connect.title': 'Se connecter à un serveur',
  'connect.intro':
    "Discutez avec un modèle qui s'exécute sur un autre ordinateur : un autre MonstarX Studio qui partage son modèle, LM Studio, Ollama ou tout serveur doté d'une API compatible avec OpenAI.",
  'connect.found': 'Sur ce réseau',
  'connect.search': 'Rechercher sur le réseau',
  'connect.searching': 'Recherche…',
  'connect.looking': 'Recherche en cours…',
  'connect.nothingFound':
    "Rien n'a été trouvé pour l'instant. Les copies de MonstarX Studio qui partagent un modèle apparaissent ici automatiquement. Lancez une recherche sur le réseau pour trouver LM Studio et Ollama sur d'autres ordinateurs.",
  'connect.thisComputer': 'Cet ordinateur',
  'connect.address': 'Adresse',
  'connect.addressPlaceholder': '192.168.1.20 ou studio.local:8090',
  'connect.key': "Clé d'accès",
  'connect.keyPlaceholder': 'Si le serveur en a une',
  'connect.connect': 'Se connecter',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Serveurs',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} sur {host}',
  'connect.use': 'Utiliser',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Serveur compatible avec OpenAI',

  'connections.title': 'Partagé sur ce réseau',
  'connections.none': 'Aucun ordinateur connecté',
  'connections.one': '1 ordinateur connecté',
  'connections.many': '{count} ordinateurs connectés',
  'connections.replying': 'Réponse en cours',
  'connections.present': 'Connecté',
  'connections.activeNow': 'Actif maintenant',
  'connections.lastSeen': 'Dernière requête {time}',
  'connections.computerReplying': '{computer} (réponse en cours)',
  'connections.hint':
    "Les autres ordinateurs se connectent avec cette adresse et la clé d'accès indiquée dans Réglages.",
  'connections.settings': 'Réglages de partage',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Vos modèles',
  'chooser.deleteModel': 'Supprimer le modèle',
  'chooser.confirmDelete': 'Supprimer',
  'chooser.removeFromList': 'Retirer de la liste',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Téléchargez un modèle',
  'download.button': 'Télécharger',
  'download.open': 'Ouvrir',
  'download.resume': 'Reprendre',
  'download.retry': 'Réessayer',
  'download.cancel': 'Annuler le téléchargement',
  // Shown while another download runs first.
  'download.waiting': 'En attente',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'il reste {time}',
  'download.paused': 'En pause à {percent}',
  'download.showMore': 'Afficher les modèles qui dépassent la mémoire de cet ordinateur ({count})',
  'download.showLess': 'Masquer les modèles qui dépassent la mémoire',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Les téléchargements sont enregistrés dans {folder}.',
  'download.changeFolder': 'Modifier',
  'download.changeFolderBusy':
    'Le dossier pourra être modifié une fois les téléchargements terminés.',
  'download.sourceLink': "Ouvrir le modèle d'origine sur Hugging Face",
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Afficher les détails',
  'download.hideDetails': 'Masquer les détails',
  'download.madeBy': 'Créé par',
  'download.released': 'Publié',
  'download.parameters': 'Paramètres',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, dont {active} actifs',
  'download.license': 'Licence',
  'download.original': "Modèle d'origine",
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Téléchargé depuis',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Usage quotidien',
  'download.strength.reasoning': 'Raisonnement',
  'download.strength.coding': 'Programmation',
  'download.strength.lightweight': 'Léger et rapide',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Tous les modèles',
  'modelReview.showInFolder': 'Afficher dans le dossier',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architecture',
  'modelReview.size': 'Taille',
  'modelReview.fits': 'Tient en mémoire',
  'modelReview.tightFit': 'Tient tout juste en mémoire',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'En partie sur le processeur',
  'modelReview.tooLarge': 'Dépasse la mémoire',
  'modelReview.context': 'Contexte',
  'modelReview.contextValue': "Jusqu'à {count} tokens",
  'modelReview.supports': 'Prend en charge',
  'modelReview.supportsThinking': 'Réflexion',
  'modelReview.supportsImages': 'Images',
  'modelReview.supportsTools': 'Outils',
  'modelReview.adapter': 'Adaptateur',
  'modelReview.noAdapter': 'Aucun',
  'modelReview.addAdapter': 'Ajouter un adaptateur',
  'modelReview.removeAdapter': 'Retirer',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} de rang {rank}',
  'modelReview.adapterRank': 'Adaptateur de rang {rank}',
  'modelReview.adapterLayers': '{count} couches',
  'modelReview.load': 'Charger le modèle',
  'modelReview.tryAgain': 'Réessayer',
  'modelReview.engineSetup':
    "Ce modèle s'exécute avec une version plus récente du moteur. Elle s'installe au premier chargement du modèle, ce qui prend quelques minutes et n'a lieu qu'une seule fois.",

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Chargement de {size} en mémoire',
  'modelLoading.engineSetup': 'Installation de la version du moteur requise par ce modèle',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Inconnu',
  'modelFormat.fullPrecision': 'pleine précision',
  'modelFormat.bits': '{bits} bits',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} bits, certaines couches en {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Réglages du modèle',
  'modelPanel.empty': "Les réglages apparaissent ici dès qu'un modèle est chargé.",
  'modelPanel.chooseModel': 'Choisir un modèle',
  'modelPanel.adapterOn': 'Adaptateur actif',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'chargé en {time}',
  'modelPanel.changeModel': 'Changer de modèle',
  'modelPanel.unload': 'Décharger',
  'modelPanel.disconnect': 'Déconnecter',
  'modelPanel.thinking': 'Réflexion',
  'modelPanel.thinkingHint':
    'Permet au modèle de réfléchir avant de répondre. Plus lent, souvent meilleur.',
  'modelPanel.thinkingOn': 'Activée',
  'memorySaver.label': 'Économiseur de mémoire',
  'memorySaver.compact': 'Lots plus petits',
  'memorySaver.compactHint':
    'Les petits lots utilisent moins de mémoire temporaire. Le modèle reste chargé en entier et les réponses peuvent prendre plus de temps.',
  'memorySaver.hint':
    'Utilise votre SSD pour que le modèle ne prenne que cette quantité de mémoire. C’est le même modèle, avec des réponses plus lentes. Avec plus de mémoire, il répond plus vite.',
  'memorySaver.imagesHint': 'Les images nécessitent 10 Go.',
  'memorySaver.draftHint': 'La première utilisation télécharge {size}.',
  'memorySaver.dense':
    'Les options 5 Go, 10 Go et 15 Go nécessitent un modèle à mélange d’experts, qui n’utilise qu’une partie de ses poids pour chaque mot.',
  'memorySaver.incompatible':
    'Les options 5 Go, 10 Go et 15 Go nécessitent un modèle MLX compatible sans adaptateur.',
  'memorySaver.draft': 'Préparation du modèle de brouillon…',
  'modelPanel.thinkingOff': 'Désactivée',
  'modelPanel.context': 'Contexte',
  'modelPanel.contextHint':
    'La part de la conversation que le modèle voit en une fois. Plus de contexte utilise plus de mémoire.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Le modèle a été chargé avec {loaded} tokens. Rechargez-le pour utiliser le contexte plus long.',
  'modelPanel.reload': 'Recharger',
  'modelPanel.contextHintMemory':
    "La part de la conversation que le modèle voit en une fois. Chaque taille indique la mémoire qu'utilise une conversation de cette longueur.",
  'modelPanel.contextHintOver':
    "Une conversation de cette longueur nécessite environ {needed}, et il reste environ {spare} sur cet ordinateur une fois le modèle chargé. Les longues conversations ralentiront ou s'arrêteront.",
  'modelPanel.tokens': '{count} tokens',
  'modelPanel.overMemory': '{size} (dépasse la mémoire)',
  'modelPanel.replyLength': 'Longueur de réponse',
  'modelPanel.replyLengthHint': "La longueur maximale d'une réponse, réflexion comprise.",
  'modelPanel.thinkingLimit': 'Limite de réflexion',
  'modelPanel.thinkingLimitNone': 'Aucune limite',
  'modelPanel.thinkingLimitHint':
    "La réflexion s'arrête après {limit} tokens, ce qui laisse au moins {answer} tokens pour la réponse proprement dite.",
  'modelPanel.thinkingLimitHintNone':
    'La réflexion peut occuper toute la longueur de la réponse. Définissez une limite pour laisser de la place à la réponse proprement dite.',
  'modelPanel.systemPrompt': 'Prompt système',
  'modelPanel.systemPromptHint': 'Instructions que le modèle suit dans chaque conversation.',
  'modelPanel.systemPromptPlaceholder': 'Aucun',
  'modelPanel.more': 'Plus',
  'modelPanel.temperature': 'Température',
  'modelPanel.temperatureHint': 'Plus élevée, réponses plus variées. Plus basse, plus prévisibles.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Limite le choix des mots aux plus probables. La valeur 1 le désactive.',
  'modelPanel.reset': 'Rétablir les valeurs du modèle',
  'modelPanel.localApi': 'API locale',
  'modelPanel.localApiIntro':
    "Les apps compatibles avec l'API OpenAI peuvent utiliser ce modèle tant qu'il est chargé.",
  'modelPanel.server': 'Serveur',
  'modelPanel.serverIntro':
    "Ce modèle s'exécute sur un autre ordinateur. Vos messages et vos fichiers lui sont envoyés via le réseau.",
  'modelPanel.apiAddress': 'Adresse',
  'modelPanel.copyApiAddress': "Copier l'adresse",
  'modelPanel.apiModel': 'Modèle',
  'modelPanel.copyApiModel': 'Copier le modèle',
  'modelPanel.fallbackPort':
    'Le port {preferred} était déjà utilisé, le modèle est donc sur le port {port} cette fois-ci.',
  'modelPanel.engineLog': 'Journal du moteur',
  'modelPanel.engineLogLoading': 'Chargement…',
  'modelPanel.engineLogEmpty': "Rien pour l'instant.",
  'modelPanel.engineLogRefresh': 'Actualiser',
  'modelPanel.engineLogCopy': 'Copier le journal',

  // Installing the engine that runs models.
  'engineSetup.title': 'Configurez le moteur',
  'engineSetup.intro':
    "MonstarX Studio exécute les modèles avec MLX. La configuration télécharge Python et le moteur dans le dossier propre à l'app. Rien d'autre n'est modifié sur cet ordinateur.",
  'engineSetup.start': 'Configurer le moteur',
  'engineSetup.tryAgain': 'Réessayer',
  'engineSetup.useOwnPython': 'Utiliser mon propre environnement Python',
  'engineSetup.installingTitle': 'Configuration du moteur',
  'engineSetup.installingIntro':
    "Cette opération prend quelques minutes et n'a lieu qu'une seule fois.",
  'engineSetup.installingIntroShipped':
    "Cette opération ne prend qu'un instant et n'a lieu que la première fois.",
  'engineSetup.stepTools': "Téléchargement du programme d'installation",
  'engineSetup.stepPython': 'Installation de Python',
  'engineSetup.stepEngine': 'Installation du moteur MLX',
  'engineSetup.stepVerify': 'Vérification du fonctionnement',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    "MonstarX Studio exécute les modèles avec llama.cpp. La configuration télécharge la variante adaptée à la carte graphique de cet ordinateur dans le dossier propre à l'app. Rien d'autre n'est modifié sur cet ordinateur.",
  'engineSetup.installingIntroLlama':
    "Cette opération prend une minute ou deux et n'a lieu qu'une seule fois.",
  'engineSetup.stepDownload': 'Téléchargement de llama.cpp',
  'engineSetup.stepGraphics': 'Vérification de la carte graphique',

  // Settings.
  'settings.title': 'Réglages',
  'settings.appearance': 'Apparence',
  'settings.themeSystem': 'Système',
  'settings.themeLight': 'Clair',
  'settings.themeDark': 'Sombre',
  'settings.apiPort': "Port de l'API locale",
  'settings.apiPortHint':
    "Les autres apps accèdent à un modèle chargé à l'adresse {url}. Tout changement s'applique au prochain chargement d'un modèle.",
  'settings.share': 'Partager sur ce réseau',
  'settings.shareHint':
    "Permet aux autres ordinateurs de ce réseau de discuter avec le modèle chargé ici, à l'aide de la clé d'accès. macOS vous demandera peut-être une fois d'autoriser MonstarX Studio à accepter les connexions entrantes.",
  'settings.shareAddress': 'Adresse',
  'settings.shareKey': "Clé d'accès",
  'settings.shareNewKey': 'Nouvelle clé',
  'settings.shareKeyHint':
    "Saisissez l'adresse et la clé dans MonstarX Studio sur l'autre ordinateur, ou dans toute app qui utilise l'API OpenAI. Une nouvelle clé coupe l'accès à tous les ordinateurs qui avaient l'ancienne.",
  'settings.shareConnected': 'Connectés',
  'settings.engine': 'Moteur',
  'settings.engineManaged': "Installé et géré par l'app.",
  'settings.engineShipped': "Fourni avec l'app.",
  'settings.engineCustom': 'Votre environnement : {path}',
  'settings.engineInstalling': 'Installation…',
  'settings.engineMissing': 'Pas encore installé.',
  'settings.engineSetUp': 'Configurer le moteur',
  'settings.engineReinstall': 'Réinstaller',
  'settings.engineUseBuiltIn': 'Utiliser le moteur intégré',
  'settings.engineUseOwnPython': 'Utiliser mon propre Python',
  'settings.engineChooseAnotherPython': 'Choisir un autre Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    "Aucune carte graphique détectée : les modèles s'exécutent sur le processeur.",
  'settings.engineProcessorChosen':
    "Les modèles s'exécutent sur le processeur, comme réglé dans Graphiques ci-dessous.",
  'settings.engineCheckAgain': 'Vérifier à nouveau',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Graphiques',
  'settings.graphicsHint':
    'llama.cpp existe en plusieurs variantes, une par type de carte graphique. « Automatique » choisit la plus rapide que cet ordinateur puisse utiliser. Tout changement télécharge la variante choisie.',
  'settings.graphicsHintShipped':
    "« Automatique » exécute les modèles sur la carte graphique s'il y en a une. « Processeur uniquement » les en tient à l'écart.",
  'settings.graphicsAuto': 'Automatique',
  'settings.graphicsCpu': 'Processeur uniquement',
  'settings.modelsFolder': 'Dossier des modèles',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Les modèles téléchargés sont enregistrés dans {folder}.',
  'settings.greeting': "Dire bonjour au chargement d'un modèle",
  'settings.greetingHint':
    "Le modèle vous salue dès qu'il a fini de se charger. Cela lui sert aussi d'échauffement, et votre premier message obtient ainsi une réponse rapide.",
  'settings.updates': 'Mises à jour',
  'settings.updatesDisabled': "Désactivées tant que l'app s'exécute depuis le code source.",
  'settings.updatesAppStore': 'L’App Store tient MonstarX Studio à jour.',
  'settings.updatesMicrosoftStore': 'Le Microsoft Store tient MonstarX Studio à jour.',
  'settings.updatesLatest': 'Vous disposez de la dernière version.',
  'settings.updatesNotChecked': 'Aucune recherche effectuée.',
  'settings.updatesChecking': 'Recherche…',
  'settings.updatesAvailable': 'La version {version} est disponible au téléchargement.',
  'settings.updatesDownloading': 'Téléchargement de la version {version}, {percent} %',
  'settings.updatesReady':
    "La version {version} est prête. Elle s'installera au redémarrage de l'app.",
  'settings.updatesCheckNow': 'Rechercher maintenant',
  'settings.updatesDownload': 'Télécharger',
  'settings.updatesRestart': 'Redémarrer pour mettre à jour',
  'settings.updatesTryAgain': 'Réessayer',
  'settings.updatesDownloadFromGitHub': 'Télécharger depuis GitHub',
  'settings.autoUpdate': 'Rechercher automatiquement les mises à jour',
  'settings.autoUpdateHint':
    "Recherche une nouvelle version sur GitHub au lancement de l'app, puis à quelques heures d'intervalle.",
  'settings.advanced': 'Avancé',
  'settings.menuBar': 'Afficher dans la barre des menus',
  'settings.menuBarHint':
    "Depuis la barre des menus, consultez le modèle chargé, la mémoire qu'il utilise et qui est connecté, et déchargez-le. Si vous fermez la fenêtre, MonstarX Studio continue de s'exécuter dans la barre des menus.",
  'settings.tray': "Afficher dans la barre d'état système",
  'settings.trayHint':
    "Depuis la barre d'état système, consultez le modèle chargé, la mémoire qu'il utilise et qui est connecté, et déchargez-le. Si vous fermez la fenêtre, MonstarX Studio continue de s'exécuter dans la barre d'état système.",
  'settings.openAtLogin': 'Ouvrir avec la session',
  'settings.openAtLoginHint':
    'Lance MonstarX Studio lorsque vous ouvrez une session sur cet ordinateur.',
  'settings.openAtLoginFromSource': "Disponible dans l'app installée.",
  'settings.openAtLoginApproval':
    'En attente de votre autorisation. Activez MonstarX Studio dans Réglages Système, sous Général › Ouverture.',
  'settings.openLoginItems': 'Ouvrir les réglages « Ouverture »',
  'settings.openAtLoginInSystem':
    "Windows ouvre MonstarX Studio à l'ouverture de session une fois que vous l'activez dans Paramètres, sous Applications › Démarrage.",
  'settings.openStartupApps': 'Ouvrir les paramètres de démarrage',
  'settings.startInMenuBar': 'Démarrer dans la barre des menus',
  'settings.startInMenuBarHint':
    "À l'ouverture de session, MonstarX Studio démarre sans fenêtre. Ouvrez la fenêtre depuis la barre des menus quand vous en avez besoin.",
  'settings.startInTray': "Démarrer dans la barre d'état système",
  'settings.startInTrayHint':
    "À l'ouverture de session, MonstarX Studio démarre sans fenêtre. Ouvrez la fenêtre depuis la barre d'état système quand vous en avez besoin.",
  'settings.startupModel': 'Charger un modèle au démarrage',
  'settings.startupModelHint':
    'À chaque démarrage, MonstarX Studio charge ce modèle avec ses réglages enregistrés, prêt pour vous, pour les autres apps et pour les autres ordinateurs.',
  'settings.startupModelNone': 'Aucun',
  'settings.about': 'À propos',
  'settings.aboutHint': 'Version {version}. Gratuit et open source.',
  'settings.aboutOpen': 'À propos et avertissement',

  // About the app and its makers.
  'about.title': 'À propos de MonstarX Studio',
  'about.pages': 'Page',
  'about.pageAbout': 'À propos',
  'about.pageDisclaimer': 'Avertissement',
  'about.version': 'Version {version}',
  'about.summary':
    'Exécutez un modèle local depuis un dossier de votre ordinateur, avec un adaptateur facultatif, derrière une fenêtre de conversation épurée et une API locale.',
  'about.openSource':
    "MonstarX Studio est un projet open source. Chacun peut l'utiliser, lire son code, le modifier et le partager sous licence {license}.",
  'about.author': 'Auteur',
  'about.company': 'Société',
  'about.source': 'Code source',
  'about.sourceValue': 'Open source',
  'about.viewOnGitHub': 'Voir sur GitHub',
  'about.privacy': 'Confidentialité',
  'about.privacyValue': 'Ne collecte aucune donnée',
  'about.privacyPolicy': 'Politique de confidentialité',
  'about.responsibility':
    "Conçu uniquement à des fins d'expérimentation et de recherche. Vous êtes responsable des modèles que vous exécutez et de ce que vous en faites.",
  'about.readDisclaimer': "Lire l'avertissement",
  'about.responsibilityStore':
    "Les modèles s'exécutent sur votre ordinateur et peuvent se tromper. C'est vous qui choisissez les modèles que vous exécutez, et vous êtes responsable de l'usage que vous faites de leurs réponses.",

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    "Réservé à l'expérimentation et à la recherche. Vous êtes responsable des modèles que vous exécutez.",
  'disclaimerNote.link': 'Avertissement',
  'disclaimerNote.textStore':
    'Les modèles peuvent se tromper. Vérifiez les informations importantes.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copier le code',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': "Ce modèle n'est plus là.",
  'model.issue.missing.hint':
    "Il a été déplacé ou supprimé, ou il se trouve sur un disque qui n'est pas connecté.",
  'model.issue.notAFolder.message': "Ceci n'est pas un dossier.",
  'model.issue.notAFolder.hint': 'Choisissez le dossier qui contient les fichiers du modèle.',
  'model.issue.isAdapter.message': 'Ce dossier est un adaptateur, pas un modèle.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Choisissez le modèle pour lequel il a été créé, puis ajoutez ce dossier avec « {button} ».',
  'model.issue.noConfig.message': 'Ce dossier ne contient pas de fichier config.json lisible.',
  'model.issue.noConfig.hint':
    'Un dossier de modèle doit contenir config.json à côté de ses fichiers de poids.',
  'model.issue.unsupportedArchitecture.message':
    "Le moteur installé ne peut pas encore exécuter l'architecture « {architecture} ».",
  'model.issue.unsupportedArchitecture.hint':
    'Un moteur plus récent la prend peut-être en charge. Recherchez une mise à jour dans Réglages.',
  'model.issue.gguf.message': 'Les modèles GGUF ne fonctionnent pas encore sur Mac.',
  'model.issue.gguf.hint':
    'Ils fonctionnent dans MonstarX Studio pour Windows. Sur Mac, choisissez un modèle MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': "Ceci n'est pas un modèle GGUF.",
  'model.issue.notGguf.hint': '{reason} Choisissez un fichier .gguf.',
  'model.issue.chooseGguf.hint': 'Choisissez le fichier .gguf du modèle.',
  'model.issue.ggufFolder.message':
    "Ce dossier contient des fichiers GGUF. Ouvrez plutôt l'un d'eux.",
  'model.issue.ggufIsAdapter.message': 'Ce fichier est un adaptateur, pas un modèle.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Choisissez le modèle pour lequel il a été créé, puis ajoutez ce fichier avec « {button} ».',
  'model.issue.ggufIsProjector.message':
    "Ce fichier est la partie image d'un modèle, pas le modèle lui-même.",
  'model.issue.ggufIsProjector.hint':
    "Choisissez le fichier .gguf principal du modèle. L'app trouve celui-ci à côté et s'en sert pour les images.",
  'model.issue.ggufNotFirstPart.message':
    "Ceci est une partie d'un modèle découpé en plusieurs fichiers.",
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Choisissez la première partie, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Il manque une partie de ce modèle : {file}.',
  'model.issue.ggufPartMissing.hint':
    'Ce modèle est découpé en {parts} fichiers. Gardez-les tous dans le même dossier.',
  'model.issue.mlxNeedsMac.message': "Il s'agit d'un modèle MLX, qui ne fonctionne que sur Mac.",
  'model.issue.mlxNeedsMac.hint':
    'Téléchargez une version GGUF du modèle, puis choisissez son fichier .gguf.',
  'model.issue.noWeights.message': 'Ce dossier ne contient aucun poids de modèle.',
  'model.issue.noWeights.hint':
    'Choisissez un dossier contenant des fichiers .safetensors et un fichier config.json.',
  'model.issue.pytorch.message': "Il s'agit d'un modèle PyTorch, et non d'une conversion MLX.",
  'model.issue.pytorch.hint':
    'Convertissez-le avec mlx_lm.convert ou téléchargez une version MLX du modèle.',
  'model.issue.unreadableWeights.message': 'Impossible de lire {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Le téléchargement est peut-être incomplet.',
  'model.issue.memoryTight.message':
    'Ce modèle nécessite la majeure partie de la mémoire GPU de cet ordinateur ({size} sur {limit}).',
  'model.issue.memoryTight.hint':
    'Fermez les autres apps avant de le charger et gardez un contexte court.',
  'model.issue.memoryTooLarge.message':
    'Ce modèle dépasse la mémoire GPU de cet ordinateur ({size} sur {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Il fonctionnera très lentement ou ne se chargera pas. Une quantification plus petite conviendra mieux.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Ce modèle nécessite la majeure partie de la mémoire de cet ordinateur ({size} sur {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Ce modèle dépasse la mémoire de cet ordinateur ({size} sur {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Ce modèle dépasse la mémoire de la carte graphique ({size} sur {limit}).',
  'model.issue.memoryPartial.hint':
    "Une partie s'exécutera sur le processeur, ce qui est plus lent. Une quantification plus petite sera plus rapide.",

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message':
    "Il s'agit d'un adaptateur PyTorch (PEFT), et non d'un adaptateur MLX.",
  'adapter.issue.pytorch.hint':
    'Les modèles MLX nécessitent un adaptateur entraîné ou converti avec mlx-lm.',
  'adapter.issue.notAnAdapter.message': "Ce dossier n'est pas un adaptateur MLX.",
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': "Un dossier d'adaptateur contient {weights} et {config}.",
  'adapter.issue.unreadable': "Impossible de lire l'adaptateur.",
  'adapter.issue.wrongModel.message': 'Cet adaptateur a été créé pour un autre modèle que {model}.',
  'adapter.issue.wrongModel.hint':
    "{missing} des {total} couches qu'il modifie n'existent pas dans ce modèle.",
  'adapter.issue.notGgufAdapter.message': "Ce fichier n'est pas un adaptateur GGUF.",
  'adapter.issue.notGgufAdapter.hint':
    'Un modèle GGUF nécessite un adaptateur LoRA converti en GGUF, par exemple avec convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    "Il a été créé pour l'architecture {adapter}, alors que ce modèle utilise {model}.",
  'adapter.issue.wrongSize.message': 'Cet adaptateur ne correspond pas à {model}.',
  'adapter.issue.wrongSize.hint':
    "{different} des {total} couches qu'il modifie ont une taille différente dans ce modèle.",

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': "Impossible d'installer le moteur.",
  'environment.error.installFailed.hint': 'Vérifiez votre connexion Internet, puis réessayez.',
  'environment.error.customPython.message':
    "L'environnement Python que vous avez choisi ne peut pas exécuter de modèles MLX.",
  'environment.error.customPython.hint':
    'Installez-y mlx-lm ou revenez au moteur intégré dans Réglages.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': "Le moteur n'est pas encore configuré.",
  'engine.error.notSetUp.hint':
    'Terminez la configuration du moteur, puis chargez à nouveau le modèle.',
  'engine.error.noFreePort': "Aucun port réseau libre n'a été trouvé sur cet ordinateur.",
  'engine.error.portTaken.message':
    'Une autre app a commencé à utiliser le port {port} pendant le chargement du modèle.',
  'engine.error.portTaken.hint':
    'Chargez à nouveau le modèle ou choisissez un autre port dans Réglages.',
  'engine.error.unsupportedArchitecture.message':
    "Le moteur ne peut pas exécuter l'architecture « {architecture} ».",
  'engine.error.unsupportedArchitecture.hint':
    'Un moteur plus récent la prend peut-être en charge. Recherchez une mise à jour dans Réglages.',
  'engine.error.outOfMemory.message':
    'Cet ordinateur a manqué de mémoire pendant le chargement du modèle.',
  'engine.error.outOfMemory.hint':
    'Fermez les autres apps et réessayez, ou utilisez un modèle plus petit.',
  'engine.error.missingFiles.message': 'Il manque des fichiers dans le dossier du modèle.',
  'engine.error.missingFiles.hint':
    'Vérifiez que le téléchargement est terminé, puis choisissez à nouveau le dossier.',
  'engine.error.unreadableModel.message': "Le moteur n'a pas pu lire ce modèle.",
  'engine.error.unreadableModel.hint':
    'Il a été converti dans une structure ou pour une version du moteur que ce moteur ne comprend pas.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'Le fichier image placé à côté de ce modèle ne lui correspond pas.',
  'engine.error.projector.hint':
    'Remplacez le fichier mmproj de son dossier par celui créé pour ce modèle, ou retirez-le pour charger le modèle sans images.',
  'engine.error.adapter.message': "L'adaptateur ne correspond pas à ce modèle.",
  'engine.error.adapter.hint': 'Choisissez un adaptateur créé pour ce modèle.',
  'engine.error.loadFailed.message': 'Impossible de charger le modèle.',
  'engine.error.loadFailed.hint': 'Les détails indiquent ce que le moteur a signalé.',
  'engine.error.notAnswering.message':
    "Le moteur a chargé le modèle, mais n'a pas commencé à répondre.",
  'engine.error.notAnswering.hint':
    'Chargez à nouveau le modèle. Si le problème persiste, essayez un autre port dans Réglages.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': "Le moteur a manqué de mémoire et s'est arrêté.",
  'engine.error.crashedOutOfMemory.hint':
    'Chargez à nouveau le modèle avec un contexte plus court ou fermez les autres apps.',
  'engine.error.crashed.message': "Le moteur s'est arrêté de façon inattendue.",
  'engine.error.crashed.hint': 'Chargez à nouveau le modèle pour continuer.',

  // Why a reply could not be written.
  'chat.error.noModel.message': "Aucun modèle n'est chargé.",
  'chat.error.noModel.hint': "Chargez d'abord un modèle.",
  'chat.error.overContextLimit':
    'Cette conversation nécessite {needed} tokens, mais la limite de contexte est de {limit}. Démarrez une nouvelle conversation, raccourcissez le message ou augmentez la limite de contexte.',
  'chat.error.noAnswer.message': "Le moteur n'a pas pu répondre.",
  'chat.error.noAnswer.hint': "Les détails indiquent ce qu'il a signalé.",
  'chat.error.notResponding.message': 'Le moteur ne répond plus.',
  'chat.error.notResponding.hint': 'Chargez à nouveau le modèle pour continuer.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Impossible de rechercher les mises à jour.',
  'updates.error.checkFailed.hint': 'Vérifiez votre connexion Internet et réessayez.',
  'updates.error.installFailed.message': "Impossible d'installer la mise à jour.",
  'updates.error.installFailed.hint':
    'Vous pouvez télécharger la nouvelle version depuis GitHub à la place.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': "Le téléchargement s'est interrompu.",
  'library.error.network.hint':
    "Vérifiez votre connexion Internet, puis cliquez sur « Réessayer ». Le téléchargement reprendra là où il s'était arrêté.",
  'library.error.damaged.message': 'Un fichier téléchargé était endommagé.',
  'library.error.damaged.hint': 'Cliquez sur « Réessayer » pour le télécharger à nouveau.',
  'library.error.unavailable.message': 'Hugging Face ne propose plus ce modèle.',
  'library.error.unavailable.hint':
    "Il a peut-être été déplacé ou rendu privé. Il pourrait réapparaître dans une version plus récente de l'app.",
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': "Il n'y a pas assez d'espace libre.",
  'library.error.diskFull.hint':
    "Ce téléchargement nécessite encore {size} et il reste {free} d'espace libre. Libérez de l'espace ou choisissez un autre dossier pour les modèles, puis cliquez sur « Réessayer ».",
  'library.error.diskFullNow.hint':
    "Le disque s'est rempli pendant le téléchargement. Libérez de l'espace, puis cliquez sur « Réessayer ».",
  'library.error.folder.message': "Impossible d'écrire dans le dossier des modèles.",
  'library.error.folder.hint':
    'Choisissez un autre dossier pour les modèles, puis cliquez sur « Réessayer ».',
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Un dossier portant ce nom existe déjà dans le dossier des modèles.',
  'library.error.exists.hint': 'Déplacez ou renommez {folder}, puis cliquez sur « Réessayer ».',
  'library.error.notInFolder':
    'Seuls les modèles situés dans le dossier des modèles peuvent être supprimés ici.',
  'library.error.inUse': 'Ce modèle est chargé. Déchargez-le avant de le supprimer.',
  'library.error.busy':
    'Attendez la fin des téléchargements avant de modifier le dossier des modèles.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Saisissez une adresse, par exemple 192.168.1.20 ou studio.local:8090.',
  'network.error.unreachable':
    "{address} n'a pas répondu. Vérifiez l'adresse et assurez-vous que l'autre ordinateur est allumé, connecté à ce réseau et qu'il partage son modèle.",
  'network.error.keyNeeded': "Ce serveur nécessite une clé d'accès.",
  'network.error.keyRefused': "Le serveur n'a pas accepté la clé d'accès.",
  'network.error.notModelServer': "{address} a répondu, mais ce n'est pas un serveur de modèles.",
  'network.error.noModels': 'Ce serveur ne propose aucun modèle avec lequel discuter.',
  'network.error.modelGone': 'Le serveur ne propose plus ce modèle.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} ne répond plus.',
  'network.error.lostHint':
    "Vérifiez que l'autre ordinateur est allumé et connecté à ce réseau, puis réessayez.",
  'network.error.shareFailed': 'Impossible de lancer le partage sur le port {port}.',
  'network.error.shareFailedHint':
    'Une autre app utilise peut-être ce port. Quittez-la, puis désactivez et réactivez le partage.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': "Ce dossier n'a pas été choisi dans cette app.",

  // The system file dialogs.
  'dialog.choosePython.title': 'Choisissez un interpréteur Python',
  'dialog.choosePython.message':
    "Choisissez le fichier python d'un environnement où mlx-lm est installé.",
  'dialog.choosePython.button': 'Utiliser ce Python',
  'dialog.chooseModel.title': 'Choisissez un dossier de modèle',
  'dialog.chooseModel.button': 'Choisir le modèle',
  'dialog.chooseGguf.title': 'Choisissez un fichier de modèle GGUF',
  'dialog.chooseAdapter.title': "Choisissez un dossier d'adaptateur",
  'dialog.chooseGgufAdapter.title': "Choisissez un fichier d'adaptateur GGUF",
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Modèles GGUF',
  'dialog.chooseAdapter.button': "Choisir l'adaptateur",
  'dialog.chooseModelsFolder.title': 'Choisissez où enregistrer les modèles téléchargés',
  'dialog.chooseModelsFolder.button': 'Utiliser ce dossier',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'À propos de {app}',
  'menu.app.settings': 'Réglages…',
  'menu.app.services': 'Services',
  'menu.app.hide': 'Masquer {app}',
  'menu.app.hideOthers': 'Masquer les autres',
  'menu.app.showAll': 'Tout afficher',
  'menu.app.quit': 'Quitter {app}',
  'menu.file.title': 'Fichier',
  'menu.file.newChat': 'Nouvelle conversation',
  'menu.file.openModel': 'Ouvrir un modèle…',
  'menu.file.closeWindow': 'Fermer la fenêtre',
  'menu.edit.title': 'Édition',
  'menu.edit.undo': 'Annuler',
  'menu.edit.redo': 'Rétablir',
  'menu.edit.cut': 'Couper',
  'menu.edit.copy': 'Copier',
  'menu.edit.paste': 'Coller',
  'menu.edit.selectAll': 'Tout sélectionner',
  'menu.view.title': 'Présentation',
  'menu.view.toggleSidebar': 'Afficher/masquer la barre latérale',
  'menu.view.toggleModelPanel': 'Afficher/masquer le panneau du modèle',
  'menu.view.actualSize': 'Taille réelle',
  'menu.view.zoomIn': 'Zoom avant',
  'menu.view.zoomOut': 'Zoom arrière',
  'menu.view.toggleFullScreen': 'Activer/quitter le mode plein écran',
  'menu.window.title': 'Fenêtre',
  'menu.window.minimize': 'Placer dans le Dock',
  'menu.window.zoom': 'Réduire/agrandir',
  'menu.window.bringAllToFront': 'Tout ramener au premier plan',
  'menu.help.title': 'Aide',
  'menu.help.disclaimer': 'Avertissement',
  'menu.help.github': '{app} sur GitHub',
  'menu.help.reportProblem': 'Signaler un problème',

  'tray.unload': 'Décharger le modèle',
  'tray.stopLoading': 'Arrêter le chargement',
  'tray.load': 'Charger un modèle',
  'tray.noModels': "Aucun modèle pour l'instant",
  'tray.allModels': 'Tous les modèles…',
  'tray.share': 'Partager sur ce réseau',
  'tray.open': 'Ouvrir {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimale',
  'reasoning.effort.low': 'Faible',
  'reasoning.effort.medium': 'Moyenne',
  'reasoning.effort.high': 'Élevée',
  'reasoning.effort.xhigh': 'Très élevée',
  'reasoning.effort.max': 'Maximale',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Laissez le modèle faire le travail',
  'agent.menuBody':
    'Dans le dossier de votre choix, il lit, écrit et organise des fichiers, exécute des commandes et utilise vos connecteurs.',
  'agent.chooseFolder': 'Choisir un dossier…',
  'agent.newFolder': 'Commencer avec un dossier vide',
  'agent.recentFolders': 'Dossiers récents',
  'agent.connectors': 'Connecteurs…',
  'agent.turnOff': 'Désactiver',
  'agent.noTools':
    "{model} ne peut pas utiliser d'outils et ne peut donc pas travailler comme agent. Choisissez un modèle qui le peut.",
  'agent.mode.label': "Quand l'agent demande votre autorisation",
  'agent.mode.ask': "Demander d'abord",
  'agent.mode.askHint':
    'Vous voyez et autorisez chaque modification et chaque commande avant leur exécution.',
  'agent.mode.auto': 'Travailler seul',
  'agent.mode.autoHint':
    'Il modifie des fichiers et exécute des commandes dans le dossier sans demander. Il demande avant toute action qui va plus loin.',
  'agent.mode.autoHintCommands':
    'Il modifie des fichiers dans le dossier sans demander. Il demande avant chaque commande.',
  'agent.empty.title': 'Que faut-il faire ?',
  'agent.empty.body':
    '{model} travaille dans « {folder} ». Vous voyez chaque étape et pouvez annuler ses modifications.',
  'agent.empty.context':
    'Ce modèle a actuellement de la place pour {count} tokens. Un agent travaille mieux avec davantage.',
  'agent.empty.raise': 'Passer à {count}',
  'agent.sentTo': "Ce qu'il lit dans le dossier est envoyé à {place}, où ce modèle s'exécute.",
  'agent.placeholder': 'Décrivez une tâche',
  'agent.contextHint':
    "{used} tokens utilisés sur {limit}. Lorsqu'une conversation dépasse le contexte, ses parties les plus anciennes sont résumées.",
  'agent.step.read': 'Lire',
  'agent.step.list': 'Lister',
  'agent.step.search': 'Rechercher',
  'agent.step.write': 'Écrire',
  'agent.step.edit': 'Modifier',
  'agent.step.move': 'Déplacer',
  'agent.step.delete': 'Supprimer',
  'agent.step.folder': 'Nouveau dossier',
  'agent.step.sum': 'Calculer',
  'agent.step.command': 'Exécuter',
  'agent.status.preparing': 'En préparation',
  'agent.status.asking': 'En attente de votre autorisation',
  'agent.status.running': 'En cours',
  'agent.status.done': 'Terminé',
  'agent.status.failed': 'Échec',
  'agent.status.refused': 'Non autorisé',
  'agent.status.stopped': 'Interrompu',
  'agent.step.noOutput': 'Rien à afficher',
  'agent.step.notShown':
    "Le contenu n'est pas affiché : ce n'est pas du texte, ou il est trop volumineux.",
  'agent.writing': "Rédaction de l'étape suivante, {count} tokens",
  'agent.compacted':
    'Les parties les plus anciennes de cette conversation ont été résumées pour libérer de la place.',
  'agent.ask.change': 'Autoriser cette modification ?',
  'agent.ask.command': 'Exécuter cette commande ?',
  'agent.ask.connector': 'Utiliser {connector} ?',
  'agent.ask.reachFolder':
    "Elle ne peut modifier des fichiers que dans ce dossier et n'a pas accès à Internet.",
  'agent.ask.reachInternet':
    'Elle utilise Internet et ne peut modifier des fichiers que dans ce dossier.',
  'agent.ask.reachAll': 'Elle a accès à tout ce à quoi vous avez accès sur cet ordinateur.',
  'agent.ask.gitHook':
    'Git exécute ce fichier de lui-même, par exemple lors d’un commit. Autorisez-le seulement si vous savez ce qu’il fait.',
  'agent.ask.allow': 'Autoriser',
  'agent.ask.always': 'Toujours dans cette conversation',
  'agent.ask.alwaysChanges':
    'Autorise toutes les modifications de fichiers dans ce dossier pour la suite de cette conversation',
  'agent.ask.alwaysCommands':
    'Autorise toutes les commandes qui ne vont pas plus loin que celle-ci pour la suite de cette conversation',
  'agent.ask.alwaysThis': 'Autorise exactement ceci pour la suite de cette conversation',
  'agent.ask.alwaysTool':
    "Autorise cet outil, quoi qu'on lui demande, pour la suite de cette conversation",
  'agent.ask.no': 'Ne pas autoriser',
  'agent.changed': 'Fichiers modifiés : {count}',
  'agent.undo': 'Annuler',
  'agent.undone': 'Les modifications ont été annulées',
  'agent.undoSkipped': 'Laissés tels quels, car ils ont changé depuis : {files}',
  'agent.replaced.trash': 'Ce qui se trouvait là avant est dans la corbeille : {name}',
  'agent.replaced.recycleBin': 'Ce qui se trouvait là avant est dans la Corbeille : {name}',
  'agent.replaced.folder': 'Ce qui se trouvait là avant est maintenant dans le dossier {name}',
  'agent.undoPartial':
    'Impossible de conserver une copie de certains fichiers : tout ne peut donc pas être annulé.',
  'agent.undoFirst':
    "Annulez d'abord ce que cette réponse a modifié ou écrivez un nouveau message.",
  'agent.notify.asking': "L'agent a besoin de votre autorisation",
  'agent.notify.done': "L'agent a terminé",
  'agent.error.folderTooWide':
    "Un agent ne peut pas travailler dans ce dossier, car il contient des fichiers système, des clés ou tous vos fichiers. Choisissez un dossier qui ne contient que ce dont l'agent a besoin.",
  'agent.error.folderGone': "Ce dossier n'est plus là : {folder}",
  'agent.error.busy': "L'agent travaille encore dans cette conversation.",
  'agent.error.nothingToUndo': "Il n'y a plus rien à annuler.",
  'agent.undoneFolder': 'Modifications annulées {time}',
  'agent.error.ended':
    "L'agent s'est arrêté de façon inattendue. Envoyez un message pour continuer.",
  'dialog.chooseAgentFolder.title': "Choisissez le dossier dans lequel l'agent travaillera",
  'dialog.startProgram.title': "Lancer ce programme pour l'agent ?",
  'dialog.startProgram.body':
    "Il se lance chaque fois qu'un agent travaille et peut faire tout ce que vous pouvez faire sur cet ordinateur. Continuez seulement si vous savez ce que c'est.",
  'dialog.startProgram.button': 'Lancer',
  'connectors.title': 'Connecteurs',
  'connectors.hint':
    "Services et programmes qui donnent plus d'outils à l'agent, comme vos notes, votre calendrier ou votre plateforme de code. Tous ceux qui utilisent MCP, le Model Context Protocol, conviennent.",
  'connectors.add': 'Ajouter…',
  'connectors.tools': 'Outils : {count}',
  'connectors.connecting': 'Connexion…',
  'connectors.needsSignIn': 'Vous devez vous identifier.',
  'connectors.signIn': "S'identifier…",
  'connectors.finishInBrowser': "Terminez l'identification dans votre navigateur.",
  'connectors.check': 'Vérifier à nouveau',
  'connectors.edit': 'Modifier {name}',
  'connectors.remove': 'Retirer',
  'connectors.addTitle': 'Ajouter un connecteur',
  'connectors.editTitle': 'Modifier le connecteur',
  'connectors.name': 'Nom',
  'connectors.kind': 'Type',
  'connectors.web': 'Service web',
  'connectors.program': 'Programme sur cet ordinateur',
  'connectors.address': 'Adresse',
  'connectors.command': 'Commande',
  'connectors.commandHint': 'Telle que vous la saisiriez dans un terminal.',
  'connectors.keys': 'Clés',
  'connectors.keysHintWeb':
    "Seulement si le service les demande : elles sont envoyées comme en-têtes. Si le service a sa propre page d'identification, elle s'ouvre dans votre navigateur. Les clés sont conservées chiffrées.",
  'connectors.keysHintProgram':
    "Seulement si le programme les demande : il les reçoit comme variables d'environnement. Elles sont conservées chiffrées.",
  'connectors.addKey': 'Ajouter une clé',
  'connectors.keyName': 'Nom de la clé',
  'connectors.keyValue': 'Valeur',
  'connectors.keySaved': 'Enregistrée',
  'connectors.removeKey': 'Retirer {name}',
  'connectors.trustWeb':
    "L'agent peut envoyer ce qu'il lit à ce service. N'ajoutez que des services auxquels vous faites confiance.",
  'connectors.trustProgram':
    "Le programme peut faire tout ce que vous pouvez faire sur cet ordinateur. N'ajoutez que des programmes auxquels vous faites confiance.",
  'connectors.save': 'Enregistrer',
  'connectors.error.name': 'Donnez un nom au connecteur.',
  'connectors.error.address': "Saisissez l'adresse complète, en commençant par https://",
  'connectors.error.program': 'Saisissez la commande qui lance le programme.',
  'connectors.error.secret':
    "Impossible d'utiliser « {name} ». Vérifiez si son nom et sa valeur contiennent des espaces ou des sauts de ligne.",
  'connectors.error.timeout': "Il n'a pas répondu à temps.",
}
