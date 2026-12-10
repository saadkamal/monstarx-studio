import type { Messages } from '..'

/** Spanish. */
export const es: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Aún no disponible en este equipo',
  'unsupported.body':
    'MonstarX Studio ejecuta modelos con MLX, que requiere un Mac con chip de Apple. La compatibilidad con Windows, mediante llama.cpp, está en camino.',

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
  'topBar.modelLoading': 'Cargando {model}',
  'topBar.modelFailed': '{model} no se cargó',
  'topBar.noModel': 'Ningún modelo cargado',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Listo cuando quieras',
  'conversation.emptyBody': '{model} está cargado y se ejecuta por completo en este equipo.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Elige un modelo',
  'chooser.intro':
    'Elige la carpeta de un modelo MLX en este equipo. Puedes añadir un adaptador antes de cargarlo.',
  'chooser.chooseFolder': 'Elegir carpeta del modelo',
  'chooser.loadedNow': 'Cargado ahora',
  'chooser.inMemory': '{size} en memoria',
  'chooser.unload': 'Expulsar',
  'chooser.recent': 'Recientes',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Todos los modelos',
  'modelReview.showInFolder': 'Mostrar en carpeta',
  'modelReview.format': 'Formato',
  'modelReview.architecture': 'Arquitectura',
  'modelReview.size': 'Tamaño',
  'modelReview.fits': 'Cabe en la memoria',
  'modelReview.tightFit': 'Cabe justo en la memoria',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Cargando {size} en memoria',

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
  'modelPanel.thinking': 'Razonamiento',
  'modelPanel.thinkingHint':
    'Permite que el modelo razone antes de responder. Más lento, a menudo mejor.',
  'modelPanel.thinkingOn': 'Activado',
  'modelPanel.thinkingOff': 'Desactivado',
  'modelPanel.context': 'Contexto',
  'modelPanel.contextHint':
    'Cuánta parte del chat ve el modelo a la vez. Más contexto usa más memoria.',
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
  'engineSetup.stepTools': 'Descargar el instalador',
  'engineSetup.stepPython': 'Instalar Python',
  'engineSetup.stepEngine': 'Instalar el motor MLX',
  'engineSetup.stepVerify': 'Verificar que funciona',

  // Settings.
  'settings.title': 'Ajustes',
  'settings.appearance': 'Aspecto',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Claro',
  'settings.themeDark': 'Oscuro',
  'settings.apiPort': 'Puerto de la API local',
  'settings.apiPortHint':
    'Otras apps acceden a un modelo cargado en {url}. Los cambios se aplican la próxima vez que se cargue un modelo.',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Instalado y administrado por la app.',
  'settings.engineCustom': 'Tu entorno: {path}',
  'settings.engineInstalling': 'Instalando…',
  'settings.engineMissing': 'Aún no está instalado.',
  'settings.engineSetUp': 'Configurar motor',
  'settings.engineReinstall': 'Reinstalar',
  'settings.engineUseBuiltIn': 'Usar el motor integrado',
  'settings.engineUseOwnPython': 'Usar mi propio Python',
  'settings.engineChooseAnotherPython': 'Elegir otro Python',
  'settings.updates': 'Actualizaciones',
  'settings.updatesDisabled': 'Desactivadas mientras la app se ejecuta desde el código fuente.',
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
  'about.responsibility':
    'Destinado exclusivamente a la experimentación y la investigación. Eres responsable de los modelos que ejecutes y de lo que hagas con ellos.',
  'about.readDisclaimer': 'Leer el aviso legal',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Solo para experimentación e investigación. Eres responsable de los modelos que ejecutes.',
  'disclaimerNote.link': 'Aviso legal',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copiar código',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'Aún no se admiten los modelos GGUF.',
  'model.issue.gguf.hint':
    'Está prevista la compatibilidad con GGUF mediante llama.cpp. Por ahora, elige un modelo MLX.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Esa carpeta no se eligió en esta app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Elige un intérprete de Python',
  'dialog.choosePython.message':
    'Elige el archivo python de un entorno que tenga mlx-lm instalado.',
  'dialog.choosePython.button': 'Usar este Python',
  'dialog.chooseModel.title': 'Elige la carpeta de un modelo',
  'dialog.chooseModel.button': 'Elegir modelo',
  'dialog.chooseAdapter.title': 'Elige la carpeta de un adaptador',
  'dialog.chooseAdapter.button': 'Elegir adaptador',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Mínimo',
  'reasoning.effort.low': 'Bajo',
  'reasoning.effort.medium': 'Medio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Muy alto',
  'reasoning.effort.max': 'Máximo',
}
