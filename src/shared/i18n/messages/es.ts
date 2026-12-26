import type { Messages } from '..'

/** Spanish. */
export const es: Messages = {
  'router.review': 'Revisar con el otro modelo',
  'router.reviewPrompt': 'Revisa esta respuesta. Identifica los errores y sugiere mejoras.',
  'router.needKey': 'Conectar tu clave API de OpenRouter',
  'router.getKey': 'Obtener una clave API',
  'router.notice':
    'Tus mensajes y archivos adjuntos se envían a OpenRouter y a su proveedor. Se aplican tus tarifas de OpenRouter.',
  'router.search': 'Buscar por modelo o proveedor',
  'router.free': 'Gratis',
  'router.noMatches': 'Ningún modelo coincide con estos filtros.',
  'router.compare': 'Comparar con un modelo local',
  'router.chooseLocal': 'Carga un modelo local para comparar.',
  'router.loadLocal': 'Carga {model} para reanudar esta comparación.',
  'router.pairedHint':
    'Ambos modelos responden a cada mensaje. En los turnos siguientes, cada uno solo ve sus propias respuestas anteriores.',
  'router.follow': 'Continuar con este modelo',
  'router.context': '{count} tokens de contexto',
  'router.rates': '{input} de entrada · {output} de salida por millón de tokens',
  'router.catalogError': 'OpenRouter no pudo mostrar tus modelos.',
  'router.keyStorage': 'El almacenamiento seguro de claves no está disponible en este equipo.',
  'router.unavailable': 'Esta clave ya no tiene acceso al modelo.',
  'router.interrupted': 'El proveedor interrumpió la respuesta.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Antes de empezar',
  'welcome.intro':
    'MonstarX Studio ejecuta modelos de IA en tu propio equipo. Por favor, lee esto primero.',
  'welcome.pointResearch': 'Está destinado exclusivamente a la experimentación y la investigación.',
  'welcome.pointResponsibility':
    'No contiene ningún modelo. Tú eliges qué cargar, y eres responsable de los modelos que ejecutes y de lo que hagas con sus resultados.',
  'welcome.pointAbliterated':
    'A algunos modelos, a menudo llamados “abliterated” o “sin censura”, se les ha eliminado el comportamiento de seguridad. Si ejecutas uno, lo haces enteramente por tu cuenta y riesgo.',
  'welcome.pointLiability':
    'El software se proporciona tal cual, sin garantía alguna. No asumimos ninguna responsabilidad por el uso que se haga de él.',
  'welcome.acceptance': 'Al continuar, aceptas el aviso legal completo.',
  'welcome.readDisclaimer': 'Leer el aviso legal completo',
  'welcome.backToSummary': 'Volver al resumen',
  'welcome.englishOnly': 'El aviso legal completo está en inglés.',
  'welcome.accept': 'Lo entiendo',
  'welcome.quit': 'Salir',
  'welcomeStore.title': 'Te damos la bienvenida a MonstarX Studio',
  'welcomeStore.intro': 'Potentes modelos de IA, directamente en tu equipo.',
  'welcomeStore.pointOffline':
    'Funciona sin conexión. En el avión, en el tren, en cualquier parte: una vez que tienes un modelo en tu equipo, ya no necesitas internet.',
  'welcomeStore.pointFree': 'El chat local es gratis, sin cuenta ni cargos por token.',
  'welcomeStore.pointPrivate':
    'En los chats locales, tus mensajes y archivos se quedan en este equipo.',
  'welcomeStore.pointCareful':
    'Como cualquier IA, los modelos pueden equivocarse, así que verifica la información importante. Puedes denunciar una respuesta desde la app.',
  'welcomeStore.start': 'Empezar',

  // The language list.
  'language.label': 'Idioma',
  'language.choose': 'Elegir un idioma',
  'language.search': 'Buscar idiomas',
  'language.system': 'Idioma del dispositivo',
  'language.systemDetail': 'Actualmente: {language}',
  'language.noMatch': 'Ningún idioma coincide con “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Cerrar',
  'common.cancel': 'Cancelar',
  'common.copy': 'Copiar',
  'common.copied': 'Copiado',
  'common.copyDetails': 'Copiar detalles',
  'common.memoryInUse': '{size} de memoria en uso',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Aún no disponible en este equipo',
  'unsupported.body':
    'MonstarX Studio ejecuta modelos mediante MLX en un Mac con chip de Apple, y mediante llama.cpp en Windows. No puede ejecutarlos en este equipo.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Mostrar barra lateral',
  'sidebar.hide': 'Ocultar barra lateral',
  'sidebar.newChat': 'Nuevo chat',
  'sidebar.empty': 'Tus chats aparecerán aquí.',
  'sidebar.groupToday': 'Hoy',
  'sidebar.groupYesterday': 'Ayer',
  'sidebar.groupPrevious7Days': '7 días anteriores',
  'sidebar.groupPrevious30Days': '30 días anteriores',
  'sidebar.groupOlder': 'Más antiguos',
  'sidebar.untitledChat': 'Nuevo chat',
  'sidebar.deleteChat': 'Eliminar chat',
  'sidebar.confirmDelete': 'Eliminar',
  'sidebar.models': 'Modelos',
  'sidebar.settings': 'Ajustes',
  'sidebar.updateAvailable': 'Actualización disponible',
  'sidebar.updateReady': 'Actualización lista',
  'sidebar.updateVersion': 'Versión {version}',
  'sidebar.updateDownload': 'Descargar',
  'sidebar.updateRestart': 'Reiniciar',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Mostrar ajustes del modelo',
  'topBar.hideModelSettings': 'Ocultar ajustes del modelo',
  'topBar.modelReady': '{model} · Listo · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Listo · en {host}',
  'topBar.modelLoading': 'Cargando {model}',
  'topBar.modelFailed': '{model} no se cargó',
  'topBar.noModel': 'Ningún modelo cargado',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Listo cuando quieras',
  'conversation.emptyBody': '{model} está cargado y se ejecuta por completo en este equipo.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} se ejecuta en {host}. Tus mensajes le llegan a través de la red.',
  'conversation.emptyBodyWithAdapter':
    '{model} con {adapter} está cargado y se ejecuta por completo en este equipo.',
  'conversation.scrollToLatest': 'Ir al último mensaje',
  'conversation.loadingModel': 'Cargando {model}…',
  'conversation.showLoading': 'Mostrar',
  'conversation.noModel': 'Carga un modelo para continuar este chat.',
  'conversation.chooseModel': 'Elegir modelo',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Editar y reenviar',
  'message.editField': 'Editar mensaje',
  'message.sendEdit': 'Enviar',
  'message.retry': 'Reintentar',
  'report.open': 'Denunciar esta respuesta',
  'report.title': 'Denunciar esta respuesta',
  'report.intro':
    'Si una respuesta es dañina u ofensiva, avísanos. Tu app de correo se abre con un informe dirigido a {email}, y no se envía nada hasta que lo envíes tú.',
  'report.contents':
    'El informe contiene la respuesta, el nombre del modelo y la versión de la app. Tu mensaje no se incluye; añádelo si puede ayudar.',
  'report.prompt': '¿Qué tenía de malo esta respuesta?',
  'report.send': 'Abrir correo',
  'report.copy': 'Copiar informe',
  'message.waiting': 'Esperando al modelo',
  'message.reading': 'Leyendo la conversación, {processed} de {total} tokens',
  'message.thinking': 'Razonando',
  'message.thinkingFor': 'Razonando desde hace {duration}',
  'message.thoughts': 'Razonamiento',
  'message.thoughtFor': 'Razonó durante {duration}',
  'message.stopped': 'Respuesta detenida',
  'message.lengthLimit': 'Límite de longitud de respuesta alcanzado',
  'message.continue': 'Continuar',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Aumenta “{setting}” en el panel del modelo para obtener respuestas más largas.',
  'message.speed': '{rate} tokens/s',
  'message.timeToFirstToken': '{duration} hasta el primer token',
  'message.replyTokens': '{count} tokens',
  'message.promptTokens': 'Prompt: {prompt} tokens, {cached} reutilizados del turno anterior',

  // The composer: where messages are written.
  'composer.label': 'Mensaje',
  'composer.placeholder': 'Pregunta lo que quieras',
  'composer.send': 'Enviar',
  'composer.stop': 'Detener (Esc)',
  'composer.busyElsewhere': 'Otro chat aún está recibiendo su respuesta',
  'composer.modelHint': '{model}. Haz clic para ver los ajustes del modelo.',
  'composer.modelHintWithAdapter':
    '{model} con el adaptador {adapter}. Haz clic para ver los ajustes del modelo.',
  'composer.thinking': 'Razonamiento',
  'composer.thinkingOff': 'Sin razonamiento',
  'composer.thinkingEffort': 'Razonamiento · {effort}',
  'composer.thinkingHint': 'Deja que el modelo razone antes de responder',
  'composer.thinkingChoiceOff': 'Desactivado',
  'composer.contextHint':
    '{used} de {limit} tokens en uso. Cuando un chat supera el contexto, se omiten sus mensajes más antiguos.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Los archivos adjuntos ocupan unos {count} tokens.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Adjuntar archivos',
  'composer.dropFiles': 'Suelta los archivos para adjuntarlos',
  'composer.removeFile': 'Quitar {name}',
  'composer.readingFile': 'Leyendo…',
  'composer.dismissProblems': 'Cerrar',
  'composer.imagesNotRead': 'Este modelo no puede leer imágenes. Quítalas para enviar el mensaje.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Unos {count} tokens',
  'attachment.viewImage': 'Ver {name}',
  'attachment.viewText': 'Mostrar el texto leído de {name}',
  'attachment.textNote': 'Este es el texto que el modelo lee del archivo.',
  'attachment.problem.unsupported':
    'No se puede adjuntar {name}. Puedes adjuntar archivos de texto y de código, PDF, archivos de Word, Excel, PowerPoint y OpenDocument, e imágenes.',
  'attachment.problem.convertFirst':
    '{name} está en un formato antiguo o de Apple. Guárdalo como PDF, o en un formato más reciente de Word, Excel o PowerPoint, para adjuntarlo.',
  'attachment.problem.imageFormat':
    '{name} está en un formato de imagen que no se puede leer aquí. Adjunta en su lugar una imagen PNG, JPEG, WebP o GIF.',
  'attachment.problem.imagesUnsupported':
    '{name} es una imagen y este modelo no puede leer imágenes.',
  'attachment.problem.tooLarge': '{name} es demasiado grande para adjuntarlo.',
  'attachment.problem.tooLong': '{name} tiene más texto del que un modelo puede leer a la vez.',
  'attachment.problem.noText':
    '{name} no tiene texto que leer. Un documento escaneado solo contiene imágenes de sus páginas.',
  'attachment.problem.locked':
    '{name} está protegido con contraseña. Guarda una copia sin contraseña para adjuntarla.',
  'attachment.problem.unreadable': 'No se pudo leer {name}. Puede que el archivo esté dañado.',
  'attachment.problem.tooMany': 'Un mensaje puede incluir hasta {count} archivos.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Saluda y preséntate en una frase corta.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Elige un modelo',
  'chooser.intro':
    'Descarga uno de la lista de abajo o abre la carpeta de un modelo MLX en este equipo. Puedes añadir un adaptador antes de cargarlo.',
  'chooser.chooseFolder': 'Elegir carpeta del modelo',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Descarga uno de la lista de abajo o abre un archivo de modelo GGUF en este equipo. Puedes añadir un adaptador antes de cargarlo.',
  'chooser.chooseFile': 'Elegir archivo GGUF',
  'chooser.loadedNow': 'Cargado ahora',
  'chooser.inMemory': '{size} en memoria',
  'chooser.unload': 'Expulsar',
  'chooser.connect': 'Conectarse a un servidor',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'En {host}',
  'chooser.disconnect': 'Desconectar',

  // Connecting to a model on another computer.
  'connect.title': 'Conectarse a un servidor',
  'connect.intro':
    'Chatea con un modelo que se ejecuta en otro equipo: otro MonstarX Studio que comparta su modelo, LM Studio, Ollama o cualquier servidor con una API compatible con OpenAI.',
  'connect.found': 'En esta red',
  'connect.search': 'Buscar en la red',
  'connect.searching': 'Buscando…',
  'connect.looking': 'Buscando…',
  'connect.nothingFound':
    'Aún no se ha encontrado nada. Las copias de MonstarX Studio que comparten un modelo aparecen aquí automáticamente. Busca en la red para encontrar LM Studio y Ollama en otros equipos.',
  'connect.thisComputer': 'Este equipo',
  'connect.address': 'Dirección',
  'connect.addressPlaceholder': '192.168.1.20 o studio.local:8090',
  'connect.key': 'Clave de acceso',
  'connect.keyPlaceholder': 'Si el servidor tiene una',
  'connect.connect': 'Conectar',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servidores',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} en {host}',
  'connect.use': 'Usar',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Servidor compatible con OpenAI',

  'connections.title': 'Compartido en esta red',
  'connections.none': 'Ningún equipo conectado',
  'connections.one': '1 equipo conectado',
  'connections.many': '{count} equipos conectados',
  'connections.replying': 'Escribiendo una respuesta',
  'connections.present': 'Conectado',
  'connections.activeNow': 'Activo ahora',
  'connections.lastSeen': 'Última solicitud {time}',
  'connections.computerReplying': '{computer} (escribiendo una respuesta)',
  'connections.hint':
    'Otros equipos se conectan con esta dirección y la clave de acceso que aparece en Ajustes.',
  'connections.settings': 'Ajustes para compartir',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Tus modelos',
  'chooser.deleteModel': 'Eliminar modelo',
  'chooser.confirmDelete': 'Eliminar',
  'chooser.removeFromList': 'Quitar de la lista',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Descarga un modelo',
  'download.button': 'Descargar',
  'download.open': 'Abrir',
  'download.resume': 'Reanudar',
  'download.retry': 'Reintentar',
  'download.cancel': 'Cancelar descarga',
  // Shown while another download runs first.
  'download.waiting': 'En espera',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'quedan {time}',
  'download.paused': 'En pausa al {percent}',
  'download.showMore': 'Mostrar los modelos que superan la memoria de este equipo ({count})',
  'download.showLess': 'Ocultar los modelos que superan la memoria',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Las descargas se guardan en {folder}.',
  'download.changeFolder': 'Cambiar',
  'download.changeFolderBusy': 'La carpeta se podrá cambiar cuando terminen las descargas.',
  'download.sourceLink': 'Abrir el modelo original en Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Mostrar detalles',
  'download.hideDetails': 'Ocultar detalles',
  'download.madeBy': 'Creado por',
  'download.released': 'Publicado',
  'download.parameters': 'Parámetros',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} activos',
  'download.license': 'Licencia',
  'download.original': 'Modelo original',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Se descarga de',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Uso diario',
  'download.strength.reasoning': 'Razonamiento',
  'download.strength.coding': 'Programación',
  'download.strength.lightweight': 'Ligero y rápido',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Todos los modelos',
  'modelReview.showInFolder': 'Mostrar en carpeta',
  'modelReview.format': 'Formato',
  'modelReview.architecture': 'Arquitectura',
  'modelReview.size': 'Tamaño',
  'modelReview.fits': 'Cabe en la memoria',
  'modelReview.tightFit': 'Cabe justo en la memoria',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Parcialmente en el procesador',
  'modelReview.tooLarge': 'Mayor que la memoria',
  'modelReview.context': 'Contexto',
  'modelReview.contextValue': 'Hasta {count} tokens',
  'modelReview.supports': 'Admite',
  'modelReview.supportsThinking': 'Razonamiento',
  'modelReview.supportsImages': 'Imágenes',
  'modelReview.supportsTools': 'Herramientas',
  'modelReview.adapter': 'Adaptador',
  'modelReview.noAdapter': 'Ninguno',
  'modelReview.addAdapter': 'Añadir adaptador',
  'modelReview.removeAdapter': 'Quitar',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} de rango {rank}',
  'modelReview.adapterRank': 'Adaptador de rango {rank}',
  'modelReview.adapterLayers': '{count} capas',
  'modelReview.load': 'Cargar modelo',
  'modelReview.tryAgain': 'Reintentar',
  'modelReview.engineSetup':
    'Este modelo se ejecuta con una versión más reciente del motor, que se instala la primera vez que se carga el modelo. Tarda unos minutos y solo se hace una vez.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Cargando {size} en memoria',
  'modelLoading.engineSetup': 'Instalando la versión del motor que necesita este modelo',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Desconocido',
  'modelFormat.fullPrecision': 'precisión completa',
  'modelFormat.bits': '{bits} bits',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} bits, algunas capas de {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Ajustes del modelo',
  'modelPanel.empty': 'Los ajustes aparecerán aquí cuando se cargue un modelo.',
  'modelPanel.chooseModel': 'Elegir modelo',
  'modelPanel.adapterOn': 'Adaptador activo',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'cargado en {time}',
  'modelPanel.changeModel': 'Cambiar modelo',
  'modelPanel.unload': 'Expulsar',
  'modelPanel.disconnect': 'Desconectar',
  'modelPanel.thinking': 'Razonamiento',
  'modelPanel.thinkingHint':
    'Permite que el modelo razone antes de responder. Más lento, a menudo mejor.',
  'modelPanel.thinkingOn': 'Activado',
  'memorySaver.label': 'Ahorro de memoria',
  'memorySaver.compact': 'Lotes más pequeños',
  'memorySaver.compactHint':
    'Los lotes más pequeños usan menos memoria temporal. El modelo completo sigue cargado y las respuestas pueden tardar más.',
  'memorySaver.hint':
    'Usa tu SSD para que el modelo ocupe solo esta memoria. Es el mismo modelo con respuestas más lentas. Con más memoria responde más rápido.',
  'memorySaver.imagesHint': 'Las imágenes necesitan 10 GB.',
  'memorySaver.draftHint': 'La primera vez se descargan {size}.',
  'memorySaver.dense':
    'Las opciones de 5 GB, 10 GB y 15 GB necesitan un modelo de mezcla de expertos, que usa solo parte de sus pesos para cada palabra.',
  'memorySaver.incompatible':
    'Las opciones de 5 GB, 10 GB y 15 GB requieren un modelo MLX compatible sin adaptador.',
  'memorySaver.draft': 'Preparando el modelo de borrador…',
  'modelPanel.thinkingOff': 'Desactivado',
  'modelPanel.context': 'Contexto',
  'modelPanel.contextHint':
    'Cuánta parte del chat ve el modelo a la vez. Más contexto usa más memoria.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'El modelo se cargó con {loaded} tokens. Recárgalo para usar el contexto más largo.',
  'modelPanel.reload': 'Recargar',
  'modelPanel.contextHintMemory':
    'Cuánta parte del chat ve el modelo a la vez. Cada tamaño indica la memoria que usa un chat de esa longitud.',
  'modelPanel.contextHintOver':
    'Un chat de esta longitud necesita unos {needed}, y a este equipo le quedan unos {spare} con el modelo cargado. Los chats largos se ralentizarán o se detendrán.',
  'modelPanel.tokens': '{count} tokens',
  'modelPanel.overMemory': '{size} (supera la memoria)',
  'modelPanel.replyLength': 'Longitud de la respuesta',
  'modelPanel.replyLengthHint': 'La longitud máxima de una respuesta, incluido el razonamiento.',
  'modelPanel.thinkingLimit': 'Límite de razonamiento',
  'modelPanel.thinkingLimitNone': 'Sin límite',
  'modelPanel.thinkingLimitHint':
    'El razonamiento se detiene tras {limit} tokens, lo que deja al menos {answer} tokens para la respuesta en sí.',
  'modelPanel.thinkingLimitHintNone':
    'El razonamiento puede ocupar toda la longitud de la respuesta. Establece un límite para dejar espacio a la respuesta en sí.',
  'modelPanel.systemPrompt': 'Prompt del sistema',
  'modelPanel.systemPromptHint': 'Instrucciones que el modelo sigue en todos los chats.',
  'modelPanel.systemPromptPlaceholder': 'Ninguno',
  'modelPanel.more': 'Más',
  'modelPanel.temperature': 'Temperatura',
  'modelPanel.temperatureHint': 'Más alta, respuestas más variadas. Más baja, más predecibles.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Limita la elección de palabras a las más probables. Con 1 se desactiva.',
  'modelPanel.reset': 'Restablecer valores del modelo',
  'modelPanel.localApi': 'API local',
  'modelPanel.localApiIntro':
    'Las apps compatibles con la API de OpenAI pueden usar este modelo mientras esté cargado.',
  'modelPanel.server': 'Servidor',
  'modelPanel.serverIntro':
    'Este modelo se ejecuta en otro equipo. Tus mensajes y archivos le llegan a través de la red.',
  'modelPanel.apiAddress': 'Dirección',
  'modelPanel.copyApiAddress': 'Copiar dirección',
  'modelPanel.apiModel': 'Modelo',
  'modelPanel.copyApiModel': 'Copiar modelo',
  'modelPanel.fallbackPort':
    'El puerto {preferred} estaba en uso, así que esta vez el modelo está en el puerto {port}.',
  'modelPanel.engineLog': 'Registro del motor',
  'modelPanel.engineLogLoading': 'Cargando…',
  'modelPanel.engineLogEmpty': 'Aún no hay nada.',
  'modelPanel.engineLogRefresh': 'Recargar',
  'modelPanel.engineLogCopy': 'Copiar registro',

  // Installing the engine that runs models.
  'engineSetup.title': 'Configura el motor',
  'engineSetup.intro':
    'MonstarX Studio ejecuta modelos con MLX. La configuración descarga Python y el motor en la carpeta propia de la app. No cambia nada más en este equipo.',
  'engineSetup.start': 'Configurar motor',
  'engineSetup.tryAgain': 'Reintentar',
  'engineSetup.useOwnPython': 'Usar mi propio entorno de Python',
  'engineSetup.installingTitle': 'Configurando el motor',
  'engineSetup.installingIntro': 'Tarda unos minutos y solo se hace una vez.',
  'engineSetup.installingIntroShipped': 'Tarda un momento, solo la primera vez.',
  'engineSetup.stepTools': 'Descargar el instalador',
  'engineSetup.stepPython': 'Instalar Python',
  'engineSetup.stepEngine': 'Instalar el motor MLX',
  'engineSetup.stepVerify': 'Verificar que funciona',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio ejecuta modelos con llama.cpp. La configuración descarga la variante para la tarjeta gráfica de este equipo en la carpeta propia de la app. No cambia nada más en este equipo.',
  'engineSetup.installingIntroLlama': 'Tarda uno o dos minutos y solo se hace una vez.',
  'engineSetup.stepDownload': 'Descargar llama.cpp',
  'engineSetup.stepGraphics': 'Verificar la tarjeta gráfica',

  // Settings.
  'settings.title': 'Ajustes',
  'settings.appearance': 'Aspecto',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Claro',
  'settings.themeDark': 'Oscuro',
  'settings.apiPort': 'Puerto de la API local',
  'settings.apiPortHint':
    'Otras apps acceden a un modelo cargado en {url}. Los cambios se aplican la próxima vez que se cargue un modelo.',
  'settings.share': 'Compartir en esta red',
  'settings.shareHint':
    'Permite que otros equipos de esta red chateen con el modelo cargado aquí, usando la clave de acceso. Puede que macOS pregunte una vez si MonstarX Studio puede aceptar conexiones entrantes.',
  'settings.shareAddress': 'Dirección',
  'settings.shareKey': 'Clave de acceso',
  'settings.shareNewKey': 'Nueva clave',
  'settings.shareKeyHint':
    'En el otro equipo, escribe la dirección y la clave en MonstarX Studio o en cualquier app que use la API de OpenAI. Una nueva clave deja sin acceso a todos los equipos que tenían la anterior.',
  'settings.shareConnected': 'Conectados',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Instalado y administrado por la app.',
  'settings.engineShipped': 'Incluido en la app.',
  'settings.engineCustom': 'Tu entorno: {path}',
  'settings.engineInstalling': 'Instalando…',
  'settings.engineMissing': 'Aún no está instalado.',
  'settings.engineSetUp': 'Configurar motor',
  'settings.engineReinstall': 'Reinstalar',
  'settings.engineUseBuiltIn': 'Usar el motor integrado',
  'settings.engineUseOwnPython': 'Usar mi propio Python',
  'settings.engineChooseAnotherPython': 'Elegir otro Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'No se encontró ninguna tarjeta gráfica: los modelos se ejecutan en el procesador.',
  'settings.engineProcessorChosen':
    'Los modelos se ejecutan en el procesador, según el ajuste de Gráficos de abajo.',
  'settings.engineCheckAgain': 'Volver a comprobar',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Gráficos',
  'settings.graphicsHint':
    'llama.cpp tiene una variante para cada tipo de tarjeta gráfica. “Automático” elige la más rápida que puede usar este equipo. Un cambio descarga la variante elegida.',
  'settings.graphicsHintShipped':
    '“Automático” ejecuta los modelos en la tarjeta gráfica cuando hay una. “Solo procesador” los mantiene fuera de ella.',
  'settings.graphicsAuto': 'Automático',
  'settings.graphicsCpu': 'Solo procesador',
  'settings.modelsFolder': 'Carpeta de modelos',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Los modelos descargados se guardan en {folder}.',
  'settings.greeting': 'Saludar al cargar un modelo',
  'settings.greetingHint':
    'El modelo te saluda cuando termina de cargarse. Eso también le sirve de calentamiento, así que tu primer mensaje recibe una respuesta rápida.',
  'settings.updates': 'Actualizaciones',
  'settings.updatesDisabled': 'Desactivadas mientras la app se ejecuta desde el código fuente.',
  'settings.updatesAppStore': 'La App Store mantiene MonstarX Studio actualizado.',
  'settings.updatesMicrosoftStore': 'Microsoft Store mantiene MonstarX Studio actualizado.',
  'settings.updatesLatest': 'Tienes la última versión.',
  'settings.updatesNotChecked': 'Aún no se han buscado.',
  'settings.updatesChecking': 'Buscando…',
  'settings.updatesAvailable': 'La versión {version} está disponible para descargar.',
  'settings.updatesDownloading': 'Descargando la versión {version}, {percent} %',
  'settings.updatesReady': 'La versión {version} está lista. Se instalará al reiniciar la app.',
  'settings.updatesCheckNow': 'Buscar ahora',
  'settings.updatesDownload': 'Descargar',
  'settings.updatesRestart': 'Reiniciar para actualizar',
  'settings.updatesTryAgain': 'Reintentar',
  'settings.updatesDownloadFromGitHub': 'Descargar de GitHub',
  'settings.autoUpdate': 'Buscar actualizaciones automáticamente',
  'settings.autoUpdateHint':
    'Busca una nueva versión en GitHub al iniciar la app y cada pocas horas.',
  'settings.advanced': 'Avanzado',
  'settings.menuBar': 'Mostrar en la barra de menús',
  'settings.menuBarHint':
    'Desde la barra de menús, consulta el modelo cargado, la memoria que usa y quién está conectado, y expúlsalo. Si cierras la ventana, MonstarX Studio sigue ejecutándose allí.',
  'settings.tray': 'Mostrar en la bandeja del sistema',
  'settings.trayHint':
    'Desde la bandeja del sistema, consulta el modelo cargado, la memoria que usa y quién está conectado, y expúlsalo. Si cierras la ventana, MonstarX Studio sigue ejecutándose allí.',
  'settings.openAtLogin': 'Abrir al iniciar sesión',
  'settings.openAtLoginHint': 'Abre MonstarX Studio al iniciar sesión en este equipo.',
  'settings.openAtLoginFromSource': 'Disponible en la app instalada.',
  'settings.openAtLoginApproval':
    'Esperando tu permiso. Activa MonstarX Studio en Ajustes del Sistema, dentro de General › Ítems de inicio.',
  'settings.openLoginItems': 'Abrir Ítems de inicio',
  'settings.openAtLoginInSystem':
    'Windows abre MonstarX Studio al iniciar sesión una vez que lo activas en Configuración, en Aplicaciones › Inicio.',
  'settings.openStartupApps': 'Abrir la configuración de Inicio',
  'settings.startInMenuBar': 'Iniciar en la barra de menús',
  'settings.startInMenuBarHint':
    'Al iniciar sesión, MonstarX Studio se abre sin ventana. Abre la ventana desde la barra de menús cuando la necesites.',
  'settings.startInTray': 'Iniciar en la bandeja del sistema',
  'settings.startInTrayHint':
    'Al iniciar sesión, MonstarX Studio se abre sin ventana. Abre la ventana desde la bandeja del sistema cuando la necesites.',
  'settings.startupModel': 'Cargar un modelo al iniciar',
  'settings.startupModelHint':
    'Cada vez que MonstarX Studio se inicia, carga este modelo con sus ajustes guardados, listo para ti, para otras apps y para otros equipos.',
  'settings.startupModelNone': 'Ninguno',
  'settings.about': 'Información',
  'settings.aboutHint': 'Versión {version}. Gratis y de código abierto.',
  'settings.aboutOpen': 'Información y aviso legal',

  // About the app and its makers.
  'about.title': 'Acerca de MonstarX Studio',
  'about.pages': 'Página',
  'about.pageAbout': 'Información',
  'about.pageDisclaimer': 'Aviso legal',
  'about.version': 'Versión {version}',
  'about.summary':
    'Ejecuta un modelo local desde una carpeta de tu equipo, con un adaptador opcional, tras una ventana de chat limpia y una API local.',
  'about.openSource':
    'MonstarX Studio es un proyecto de código abierto. Cualquiera puede usarlo, leer su código, modificarlo y compartirlo bajo la licencia {license}.',
  'about.author': 'Autor',
  'about.company': 'Empresa',
  'about.source': 'Código',
  'about.sourceValue': 'Código abierto',
  'about.viewOnGitHub': 'Ver en GitHub',
  'about.privacy': 'Privacidad',
  'about.privacyValue': 'No recopila datos',
  'about.privacyPolicy': 'Política de privacidad',
  'about.responsibility':
    'Destinado exclusivamente a la experimentación y la investigación. Eres responsable de los modelos que ejecutes y de lo que hagas con ellos.',
  'about.readDisclaimer': 'Leer el aviso legal',
  'about.responsibilityStore':
    'Los modelos se ejecutan en tu equipo y pueden equivocarse. Tú eliges los modelos que ejecutas, y eres responsable del uso que hagas de sus respuestas.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Solo para experimentación e investigación. Eres responsable de los modelos que ejecutes.',
  'disclaimerNote.link': 'Aviso legal',
  'disclaimerNote.textStore': 'Los modelos pueden equivocarse. Verifica la información importante.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copiar código',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Este modelo ya no está ahí.',
  'model.issue.missing.hint':
    'Se ha movido o eliminado, o está en una unidad que no está conectada.',
  'model.issue.notAFolder.message': 'Esto no es una carpeta.',
  'model.issue.notAFolder.hint': 'Elige la carpeta que contiene los archivos del modelo.',
  'model.issue.isAdapter.message': 'Esta carpeta es un adaptador, no un modelo.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Elige el modelo para el que se creó y luego añade esta carpeta con “{button}”.',
  'model.issue.noConfig.message': 'Esta carpeta no tiene un config.json legible.',
  'model.issue.noConfig.hint':
    'La carpeta de un modelo necesita config.json junto a sus archivos de pesos.',
  'model.issue.unsupportedArchitecture.message':
    'El motor instalado aún no puede ejecutar la arquitectura “{architecture}”.',
  'model.issue.unsupportedArchitecture.hint':
    'Puede que un motor más reciente la admita. Busca una actualización en Ajustes.',
  'model.issue.gguf.message': 'Los modelos GGUF aún no funcionan en Mac.',
  'model.issue.gguf.hint':
    'Funcionan en MonstarX Studio para Windows. En Mac, elige un modelo MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Esto no es un modelo GGUF.',
  'model.issue.notGguf.hint': '{reason} Elige un archivo .gguf.',
  'model.issue.chooseGguf.hint': 'Elige el archivo .gguf del modelo.',
  'model.issue.ggufFolder.message':
    'Esta carpeta contiene archivos GGUF. Abre uno de ellos en su lugar.',
  'model.issue.ggufIsAdapter.message': 'Este archivo es un adaptador, no un modelo.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Elige el modelo para el que se creó y luego añade este archivo con “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Este archivo es la parte de imágenes de un modelo, no el modelo en sí.',
  'model.issue.ggufIsProjector.hint':
    'Elige el archivo .gguf principal del modelo. La app encuentra este archivo a su lado y lo usa para las imágenes.',
  'model.issue.ggufNotFirstPart.message':
    'Esta es una parte de un modelo dividido en varios archivos.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Elige la primera parte, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Falta una parte de este modelo: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Este modelo está dividido en {parts} archivos. Mantenlos todos en la misma carpeta.',
  'model.issue.mlxNeedsMac.message': 'Este es un modelo MLX, que solo funciona en Mac.',
  'model.issue.mlxNeedsMac.hint': 'Descarga una versión GGUF del modelo y elige su archivo .gguf.',
  'model.issue.noWeights.message': 'Esta carpeta no contiene pesos de modelo.',
  'model.issue.noWeights.hint':
    'Elige una carpeta que contenga archivos .safetensors y un config.json.',
  'model.issue.pytorch.message': 'Este es un modelo de PyTorch, no una conversión a MLX.',
  'model.issue.pytorch.hint':
    'Conviértelo con mlx_lm.convert o descarga una versión MLX del modelo.',
  'model.issue.unreadableWeights.message': 'No se pudo leer {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Es posible que la descarga esté incompleta.',
  'model.issue.memoryTight.message':
    'Este modelo necesita la mayor parte de la memoria de GPU de este equipo ({size} de {limit}).',
  'model.issue.memoryTight.hint': 'Cierra otras apps antes de cargarlo y mantén el contexto corto.',
  'model.issue.memoryTooLarge.message':
    'Este modelo es mayor que la memoria de GPU de este equipo ({size} de {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Se ejecutará muy lentamente o no se cargará. Una cuantización más pequeña funcionará mejor.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Este modelo necesita la mayor parte de la memoria de este equipo ({size} de {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Este modelo es mayor que la memoria de este equipo ({size} de {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Este modelo es mayor que la memoria de la tarjeta gráfica ({size} de {limit}).',
  'model.issue.memoryPartial.hint':
    'Una parte se ejecutará en el procesador, que es más lento. Una cuantización más pequeña será más rápida.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Este es un adaptador de PyTorch (PEFT), no un adaptador MLX.',
  'adapter.issue.pytorch.hint':
    'Los modelos MLX necesitan un adaptador entrenado o convertido con mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Esta carpeta no es un adaptador MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'La carpeta de un adaptador contiene {weights} y {config}.',
  'adapter.issue.unreadable': 'No se pudo leer el adaptador.',
  'adapter.issue.wrongModel.message': 'Este adaptador se creó para un modelo distinto de {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} de las {total} capas que modifica no existen en este modelo.',
  'adapter.issue.notGgufAdapter.message': 'Este archivo no es un adaptador GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Un modelo GGUF necesita un adaptador LoRA convertido a GGUF, por ejemplo con convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Se creó para la arquitectura {adapter}, pero este modelo usa {model}.',
  'adapter.issue.wrongSize.message': 'Este adaptador no encaja con {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} de las {total} capas que modifica tienen un tamaño distinto en este modelo.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'No se pudo instalar el motor.',
  'environment.error.installFailed.hint': 'Verifica tu conexión a internet y vuelve a intentarlo.',
  'environment.error.customPython.message':
    'El entorno de Python elegido no puede ejecutar modelos MLX.',
  'environment.error.customPython.hint':
    'Instala mlx-lm en él o vuelve al motor integrado en Ajustes.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'El motor aún no está configurado.',
  'engine.error.notSetUp.hint': 'Termina de configurar el motor y vuelve a cargar el modelo.',
  'engine.error.noFreePort': 'No se encontró ningún puerto de red libre en este equipo.',
  'engine.error.portTaken.message':
    'Otra app empezó a usar el puerto {port} mientras se cargaba el modelo.',
  'engine.error.portTaken.hint': 'Vuelve a cargar el modelo o elige otro puerto en Ajustes.',
  'engine.error.unsupportedArchitecture.message':
    'El motor no puede ejecutar la arquitectura “{architecture}”.',
  'engine.error.unsupportedArchitecture.hint':
    'Puede que un motor más reciente la admita. Busca una actualización en Ajustes.',
  'engine.error.outOfMemory.message': 'Este equipo se quedó sin memoria al cargar el modelo.',
  'engine.error.outOfMemory.hint':
    'Cierra otras apps y vuelve a intentarlo, o usa un modelo más pequeño.',
  'engine.error.missingFiles.message': 'Faltan archivos en la carpeta del modelo.',
  'engine.error.missingFiles.hint':
    'Verifica que la descarga haya terminado y vuelve a elegir la carpeta.',
  'engine.error.unreadableModel.message': 'El motor no pudo leer este modelo.',
  'engine.error.unreadableModel.hint':
    'Se convirtió con una estructura o para una versión del motor que este motor no entiende.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'El archivo de imágenes que está junto a este modelo no encaja con él.',
  'engine.error.projector.hint':
    'Sustituye el archivo mmproj de su carpeta por el creado para este modelo, o quítalo para cargar el modelo sin imágenes.',
  'engine.error.adapter.message': 'El adaptador no encaja con este modelo.',
  'engine.error.adapter.hint': 'Elige un adaptador creado para este modelo.',
  'engine.error.loadFailed.message': 'No se pudo cargar el modelo.',
  'engine.error.loadFailed.hint': 'Los detalles muestran lo que informó el motor.',
  'engine.error.notAnswering.message': 'El motor cargó el modelo, pero no empezó a responder.',
  'engine.error.notAnswering.hint':
    'Vuelve a cargar el modelo. Si sigue ocurriendo, prueba otro puerto en Ajustes.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'El motor se quedó sin memoria y se detuvo.',
  'engine.error.crashedOutOfMemory.hint':
    'Vuelve a cargar el modelo con un contexto más corto o cierra otras apps.',
  'engine.error.crashed.message': 'El motor se detuvo inesperadamente.',
  'engine.error.crashed.hint': 'Vuelve a cargar el modelo para continuar.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'No hay ningún modelo cargado.',
  'chat.error.noModel.hint': 'Carga primero un modelo.',
  'chat.error.overContextLimit':
    'Esta conversación necesita {needed} tokens, pero el límite de contexto es de {limit}. Inicia un chat nuevo, acorta el mensaje o aumenta el límite de contexto.',
  'chat.error.noAnswer.message': 'El motor no pudo responder.',
  'chat.error.noAnswer.hint': 'Los detalles muestran lo que informó.',
  'chat.error.notResponding.message': 'El motor dejó de responder.',
  'chat.error.notResponding.hint': 'Vuelve a cargar el modelo para continuar.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'No se pudieron buscar actualizaciones.',
  'updates.error.checkFailed.hint': 'Verifica tu conexión a internet y vuelve a intentarlo.',
  'updates.error.installFailed.message': 'No se pudo instalar la actualización.',
  'updates.error.installFailed.hint':
    'Como alternativa, puedes descargar la nueva versión desde GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'La descarga se interrumpió.',
  'library.error.network.hint':
    'Verifica tu conexión a internet y luego haz clic en “Reintentar”. La descarga continuará donde se quedó.',
  'library.error.damaged.message': 'Un archivo descargado estaba dañado.',
  'library.error.damaged.hint': 'Haz clic en “Reintentar” para descargarlo de nuevo.',
  'library.error.unavailable.message': 'Hugging Face ya no ofrece este modelo.',
  'library.error.unavailable.hint':
    'Puede que se haya movido o que ahora sea privado. Una versión más reciente de la app podría volver a incluirlo.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'No hay suficiente espacio libre.',
  'library.error.diskFull.hint':
    'Esta descarga necesita {size} más y hay {free} libres. Libera espacio o elige otra carpeta de modelos y luego haz clic en “Reintentar”.',
  'library.error.diskFullNow.hint':
    'El disco se llenó durante la descarga. Libera espacio y luego haz clic en “Reintentar”.',
  'library.error.folder.message': 'No se puede escribir en la carpeta de modelos.',
  'library.error.folder.hint': 'Elige otra carpeta de modelos y luego haz clic en “Reintentar”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Ya hay una carpeta con este nombre en la carpeta de modelos.',
  'library.error.exists.hint':
    'Mueve {folder} o cámbiale el nombre y luego haz clic en “Reintentar”.',
  'library.error.notInFolder':
    'Aquí solo se pueden eliminar los modelos que están en la carpeta de modelos.',
  'library.error.inUse': 'Este modelo está cargado. Expúlsalo antes de eliminarlo.',
  'library.error.busy':
    'Espera a que terminen las descargas antes de cambiar la carpeta de modelos.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Escribe una dirección, por ejemplo 192.168.1.20 o studio.local:8090.',
  'network.error.unreachable':
    'No hubo respuesta de {address}. Verifica la dirección y que el otro equipo esté encendido, conectado a esta red y compartiendo su modelo.',
  'network.error.keyNeeded': 'Este servidor necesita una clave de acceso.',
  'network.error.keyRefused': 'El servidor no aceptó la clave de acceso.',
  'network.error.notModelServer': '{address} respondió, pero no es un servidor de modelos.',
  'network.error.noModels': 'Este servidor no tiene modelos con los que chatear.',
  'network.error.modelGone': 'El servidor ya no ofrece ese modelo.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} dejó de responder.',
  'network.error.lostHint':
    'Verifica que el otro equipo esté encendido y conectado a esta red, y vuelve a intentarlo.',
  'network.error.shareFailed': 'No se pudo empezar a compartir en el puerto {port}.',
  'network.error.shareFailedHint':
    'Puede que otra app esté usando ese puerto. Ciérrala y luego desactiva y vuelve a activar la opción de compartir.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Esa carpeta no se eligió en esta app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Elige un intérprete de Python',
  'dialog.choosePython.message':
    'Elige el archivo python de un entorno que tenga mlx-lm instalado.',
  'dialog.choosePython.button': 'Usar este Python',
  'dialog.chooseModel.title': 'Elige la carpeta de un modelo',
  'dialog.chooseModel.button': 'Elegir modelo',
  'dialog.chooseGguf.title': 'Elige un archivo de modelo GGUF',
  'dialog.chooseAdapter.title': 'Elige la carpeta de un adaptador',
  'dialog.chooseGgufAdapter.title': 'Elige un archivo de adaptador GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Modelos GGUF',
  'dialog.chooseAdapter.button': 'Elegir adaptador',
  'dialog.chooseModelsFolder.title': 'Elige dónde guardar los modelos descargados',
  'dialog.chooseModelsFolder.button': 'Usar esta carpeta',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Acerca de {app}',
  'menu.app.settings': 'Ajustes…',
  'menu.app.services': 'Servicios',
  'menu.app.hide': 'Ocultar {app}',
  'menu.app.hideOthers': 'Ocultar otros',
  'menu.app.showAll': 'Mostrar todo',
  'menu.app.quit': 'Salir de {app}',
  'menu.file.title': 'Archivo',
  'menu.file.newChat': 'Nuevo chat',
  'menu.file.openModel': 'Abrir modelo…',
  'menu.file.closeWindow': 'Cerrar ventana',
  'menu.edit.title': 'Edición',
  'menu.edit.undo': 'Deshacer',
  'menu.edit.redo': 'Rehacer',
  'menu.edit.cut': 'Cortar',
  'menu.edit.copy': 'Copiar',
  'menu.edit.paste': 'Pegar',
  'menu.edit.selectAll': 'Seleccionar todo',
  'menu.view.title': 'Visualización',
  'menu.view.toggleSidebar': 'Mostrar/ocultar barra lateral',
  'menu.view.toggleModelPanel': 'Mostrar/ocultar panel del modelo',
  'menu.view.actualSize': 'Tamaño real',
  'menu.view.zoomIn': 'Ampliar',
  'menu.view.zoomOut': 'Reducir',
  'menu.view.toggleFullScreen': 'Activar/desactivar pantalla completa',
  'menu.window.title': 'Ventana',
  'menu.window.minimize': 'Minimizar',
  'menu.window.zoom': 'Zoom',
  'menu.window.bringAllToFront': 'Traer todo al frente',
  'menu.help.title': 'Ayuda',
  'menu.help.disclaimer': 'Aviso legal',
  'menu.help.github': '{app} en GitHub',
  'menu.help.reportProblem': 'Informar de un problema',

  'tray.unload': 'Expulsar modelo',
  'tray.stopLoading': 'Detener carga',
  'tray.load': 'Cargar modelo',
  'tray.noModels': 'Aún no hay modelos',
  'tray.allModels': 'Todos los modelos…',
  'tray.share': 'Compartir en esta red',
  'tray.open': 'Abrir {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Mínimo',
  'reasoning.effort.low': 'Bajo',
  'reasoning.effort.medium': 'Medio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Muy alto',
  'reasoning.effort.max': 'Máximo',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agente',
  'agent.menuTitle': 'Deja que el modelo haga el trabajo',
  'agent.menuBody':
    'En la carpeta que elijas, lee, escribe y organiza archivos, ejecuta comandos y usa tus conectores.',
  'agent.chooseFolder': 'Elegir carpeta…',
  'agent.newFolder': 'Empezar con una carpeta vacía',
  'agent.recentFolders': 'Carpetas recientes',
  'agent.connectors': 'Conectores…',
  'agent.turnOff': 'Desactivar',
  'agent.noTools':
    '{model} no puede usar herramientas, así que no puede trabajar como agente. Elige un modelo que pueda.',
  'agent.mode.label': 'Cuándo pide permiso el agente',
  'agent.mode.ask': 'Preguntar antes',
  'agent.mode.askHint': 'Ves y autorizas cada cambio y cada comando antes de que se hagan.',
  'agent.mode.auto': 'Trabajar por su cuenta',
  'agent.mode.autoHint':
    'Cambia archivos y ejecuta comandos en la carpeta sin preguntar. Pregunta antes de cualquier acción que vaya más allá.',
  'agent.mode.autoHintCommands':
    'Cambia archivos en la carpeta sin preguntar. Pregunta antes de cada comando.',
  'agent.empty.title': '¿Qué hay que hacer?',
  'agent.empty.body':
    '{model} trabaja en “{folder}”. Ves cada paso y puedes deshacer lo que cambie.',
  'agent.empty.context':
    'Este modelo tiene ahora espacio para {count} tokens. Un agente trabaja mejor con más.',
  'agent.empty.raise': 'Usar {count}',
  'agent.sentTo': 'Lo que lee en la carpeta se envía a {place}, donde se ejecuta este modelo.',
  'agent.placeholder': 'Describe una tarea',
  'agent.contextHint':
    '{used} de {limit} tokens en uso. Cuando un chat supera el contexto, se resumen sus partes más antiguas.',
  'agent.step.read': 'Leer',
  'agent.step.list': 'Listar',
  'agent.step.search': 'Buscar',
  'agent.step.write': 'Escribir',
  'agent.step.edit': 'Editar',
  'agent.step.move': 'Mover',
  'agent.step.delete': 'Eliminar',
  'agent.step.folder': 'Nueva carpeta',
  'agent.step.sum': 'Calcular',
  'agent.step.command': 'Ejecutar',
  'agent.status.preparing': 'En preparación',
  'agent.status.asking': 'Esperando tu permiso',
  'agent.status.running': 'En curso',
  'agent.status.done': 'Hecho',
  'agent.status.failed': 'Error',
  'agent.status.refused': 'No permitido',
  'agent.status.stopped': 'Detenido',
  'agent.step.noOutput': 'Nada que mostrar',
  'agent.step.notShown': 'El contenido no se muestra: no es texto o es demasiado grande.',
  'agent.writing': 'Escribiendo el siguiente paso, {count} tokens',
  'agent.compacted': 'Se han resumido las partes más antiguas de este chat para liberar espacio.',
  'agent.ask.change': '¿Permitir este cambio?',
  'agent.ask.command': '¿Ejecutar este comando?',
  'agent.ask.connector': '¿Usar {connector}?',
  'agent.ask.reachFolder':
    'Solo puede cambiar archivos de esta carpeta y no tiene acceso a internet.',
  'agent.ask.reachInternet': 'Usa internet y solo puede cambiar archivos de esta carpeta.',
  'agent.ask.reachAll': 'Puede acceder a todo lo que está a tu alcance en este equipo.',
  'agent.ask.gitHook':
    'Git ejecuta este archivo por su cuenta, por ejemplo al hacer un commit. Permítelo solo si sabes lo que hace.',
  'agent.ask.allow': 'Permitir',
  'agent.ask.always': 'Siempre en este chat',
  'agent.ask.alwaysChanges':
    'Permite todos los cambios de archivos en esta carpeta durante el resto de este chat',
  'agent.ask.alwaysCommands':
    'Permite todos los comandos que no vayan más allá que este durante el resto de este chat',
  'agent.ask.alwaysThis': 'Permite exactamente esto durante el resto de este chat',
  'agent.ask.alwaysTool':
    'Permite esta herramienta, se le pida lo que se le pida, durante el resto de este chat',
  'agent.ask.no': 'No permitir',
  'agent.changed': 'Archivos modificados: {count}',
  'agent.undo': 'Deshacer',
  'agent.undone': 'Se han deshecho los cambios',
  'agent.undoSkipped': 'Se han dejado como están, porque han cambiado desde entonces: {files}',
  'agent.replaced.trash': 'Lo que había antes está en la Papelera: {name}',
  'agent.replaced.recycleBin': 'Lo que había antes está en la Papelera de reciclaje: {name}',
  'agent.replaced.folder': 'Lo que había antes está ahora en la carpeta {name}',
  'agent.undoPartial':
    'No se pudo guardar una copia de algunos archivos, así que no todo se puede deshacer.',
  'agent.undoFirst': 'Deshaz primero lo que cambió esta respuesta o escribe un mensaje nuevo.',
  'agent.notify.asking': 'El agente necesita tu permiso',
  'agent.notify.done': 'El agente ha terminado',
  'agent.error.folderTooWide':
    'Un agente no puede trabajar en esta carpeta, porque contiene archivos del sistema, claves o todos tus archivos. Elige una carpeta que tenga solo lo que el agente necesita.',
  'agent.error.folderGone': 'Esta carpeta ya no está ahí: {folder}',
  'agent.error.busy': 'El agente sigue trabajando en este chat.',
  'agent.error.nothingToUndo': 'No queda nada por deshacer.',
  'agent.undoneFolder': 'Cambios deshechos {time}',
  'agent.error.ended': 'El agente se detuvo inesperadamente. Envía un mensaje para continuar.',
  'dialog.chooseAgentFolder.title': 'Elige la carpeta en la que trabajará el agente',
  'dialog.startProgram.title': '¿Iniciar este programa para el agente?',
  'dialog.startProgram.body':
    'Se inicia cada vez que trabaja un agente y puede hacer todo lo que tú puedes hacer en este equipo. Continúa solo si sabes qué es.',
  'dialog.startProgram.button': 'Iniciar',
  'connectors.title': 'Conectores',
  'connectors.hint':
    'Servicios y programas que dan más herramientas al agente, como tus notas, tu calendario o tu plataforma de código. Sirve cualquiera que use MCP, el Model Context Protocol.',
  'connectors.add': 'Añadir…',
  'connectors.tools': 'Herramientas: {count}',
  'connectors.connecting': 'Conectando…',
  'connectors.needsSignIn': 'Tienes que iniciar sesión.',
  'connectors.signIn': 'Iniciar sesión…',
  'connectors.finishInBrowser': 'Termina de iniciar sesión en tu navegador.',
  'connectors.check': 'Volver a verificar',
  'connectors.edit': 'Editar {name}',
  'connectors.remove': 'Quitar',
  'connectors.addTitle': 'Añadir un conector',
  'connectors.editTitle': 'Editar el conector',
  'connectors.name': 'Nombre',
  'connectors.kind': 'Tipo',
  'connectors.web': 'Servicio web',
  'connectors.program': 'Programa en este equipo',
  'connectors.address': 'Dirección',
  'connectors.command': 'Comando',
  'connectors.commandHint': 'Tal como lo escribirías en una terminal.',
  'connectors.keys': 'Claves',
  'connectors.keysHintWeb':
    'Solo si el servicio las pide: se envían como encabezados. Si el servicio tiene su propio inicio de sesión, este se abre en tu navegador. Las claves se guardan cifradas.',
  'connectors.keysHintProgram':
    'Solo si el programa las pide: las recibe como variables de entorno. Se guardan cifradas.',
  'connectors.addKey': 'Añadir una clave',
  'connectors.keyName': 'Nombre de la clave',
  'connectors.keyValue': 'Valor',
  'connectors.keySaved': 'Guardado',
  'connectors.removeKey': 'Quitar {name}',
  'connectors.trustWeb':
    'El agente puede enviar a este servicio lo que lee. Añade solo servicios en los que confíes.',
  'connectors.trustProgram':
    'El programa puede hacer todo lo que tú puedes hacer en este equipo. Añade solo programas en los que confíes.',
  'connectors.save': 'Guardar',
  'connectors.error.name': 'Ponle un nombre al conector.',
  'connectors.error.address': 'Escribe la dirección completa, empezando por https://',
  'connectors.error.program': 'Escribe el comando que inicia el programa.',
  'connectors.error.secret':
    'No se puede usar “{name}”. Verifica si hay espacios o saltos de línea en su nombre y su valor.',
  'connectors.error.timeout': 'No respondió a tiempo.',
}
