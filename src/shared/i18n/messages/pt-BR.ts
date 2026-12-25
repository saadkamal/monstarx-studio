import type { Messages } from '..'

/** Portuguese (Brazil). */
export const ptBR: Messages = {
  'router.review': 'Revisar com o outro modelo',
  'router.reviewPrompt': 'Revise esta resposta. Identifique possíveis erros e sugira melhorias.',
  'router.needKey': 'Conectar sua chave de API do OpenRouter',
  'router.getKey': 'Obter uma chave de API',
  'router.notice':
    'Suas mensagens e anexos são enviados ao OpenRouter e ao provedor do modelo. Aplicam-se as tarifas do seu plano no OpenRouter.',
  'router.search': 'Buscar por modelo ou provedor',
  'router.free': 'Grátis',
  'router.noMatches': 'Nenhum modelo corresponde aos filtros.',
  'router.compare': 'Comparar com um modelo local',
  'router.chooseLocal': 'Carregue um modelo local para comparar.',
  'router.loadLocal': 'Carregue {model} para retomar esta comparação.',
  'router.pairedHint':
    'Os dois modelos respondem a cada mensagem. Nas próximas perguntas, cada um vê apenas as próprias respostas anteriores.',
  'router.follow': 'Continuar com este modelo',
  'router.context': '{count} tokens de contexto',
  'router.rates': '{input} na entrada · {output} na saída por milhão de tokens',
  'router.catalogError': 'O OpenRouter não conseguiu listar seus modelos.',
  'router.keyStorage': 'O armazenamento seguro de chaves está indisponível neste computador.',
  'router.unavailable': 'Esta chave perdeu o acesso ao modelo.',
  'router.interrupted': 'O provedor interrompeu a resposta.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Antes de começar',
  'welcome.intro':
    'O MonstarX Studio executa modelos de IA no seu próprio computador. Por favor, leia isto primeiro.',
  'welcome.pointResearch': 'Ele se destina exclusivamente à experimentação e à pesquisa.',
  'welcome.pointResponsibility':
    'Ele não contém nenhum modelo. Você escolhe o que carregar e é responsável pelos modelos que executar e pelo que fizer com os resultados deles.',
  'welcome.pointAbliterated':
    'Alguns modelos, muitas vezes chamados de “abliterated” ou “sem censura”, tiveram o comportamento de segurança removido. Se você executar um deles, fará isso inteiramente por sua conta e risco.',
  'welcome.pointLiability':
    'O software é fornecido no estado em que se encontra, sem nenhuma garantia. Não assumimos nenhuma responsabilidade pela forma como ele é usado.',
  'welcome.acceptance': 'Ao continuar, você aceita o aviso legal completo.',
  'welcome.readDisclaimer': 'Ler o aviso legal completo',
  'welcome.backToSummary': 'Voltar ao resumo',
  'welcome.englishOnly': 'O aviso legal completo está em inglês.',
  'welcome.accept': 'Entendi',
  'welcome.quit': 'Encerrar',
  'welcomeStore.title': 'Boas-vindas ao MonstarX Studio',
  'welcomeStore.intro': 'Modelos de IA poderosos, direto no seu computador.',
  'welcomeStore.pointOffline':
    'Funciona offline. No avião, no trem, em qualquer lugar: com o modelo no seu computador, você não precisa de conexão com a internet.',
  'welcomeStore.pointFree': 'O chat local é gratuito, sem conta nem cobrança por token.',
  'welcomeStore.pointPrivate':
    'Nos chats locais, suas mensagens e arquivos ficam neste computador.',
  'welcomeStore.pointCareful':
    'Como qualquer IA, os modelos podem cometer erros, então verifique tudo o que for importante. Você pode denunciar uma resposta pelo próprio app.',
  'welcomeStore.start': 'Começar',

  // The language list.
  'language.label': 'Idioma',
  'language.choose': 'Escolher um idioma',
  'language.search': 'Buscar idiomas',
  'language.system': 'Idioma do dispositivo',
  'language.systemDetail': 'Atualmente: {language}',
  'language.noMatch': 'Nenhum idioma corresponde a “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Fechar',
  'common.cancel': 'Cancelar',
  'common.copy': 'Copiar',
  'common.copied': 'Copiado',
  'common.copyDetails': 'Copiar detalhes',
  'common.memoryInUse': 'Usando {size} de memória',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Ainda não disponível neste computador',
  'unsupported.body':
    'O MonstarX Studio executa modelos com o MLX em Macs com chip Apple e com o llama.cpp no Windows. Neste computador, não é possível executá-los.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Conversas',
  'sidebar.show': 'Mostrar barra lateral',
  'sidebar.hide': 'Ocultar barra lateral',
  'sidebar.newChat': 'Nova conversa',
  'sidebar.empty': 'Suas conversas aparecerão aqui.',
  'sidebar.groupToday': 'Hoje',
  'sidebar.groupYesterday': 'Ontem',
  'sidebar.groupPrevious7Days': '7 dias anteriores',
  'sidebar.groupPrevious30Days': '30 dias anteriores',
  'sidebar.groupOlder': 'Mais antigas',
  'sidebar.untitledChat': 'Nova conversa',
  'sidebar.deleteChat': 'Apagar conversa',
  'sidebar.confirmDelete': 'Apagar',
  'sidebar.models': 'Modelos',
  'sidebar.settings': 'Ajustes',
  'sidebar.updateAvailable': 'Atualização disponível',
  'sidebar.updateReady': 'Atualização pronta',
  'sidebar.updateVersion': 'Versão {version}',
  'sidebar.updateDownload': 'Baixar',
  'sidebar.updateRestart': 'Reiniciar',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Mostrar ajustes do modelo',
  'topBar.hideModelSettings': 'Ocultar ajustes do modelo',
  'topBar.modelReady': '{model} · Pronto · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Pronto · em {host}',
  'topBar.modelLoading': 'Carregando {model}',
  'topBar.modelFailed': '{model} não foi carregado',
  'topBar.noModel': 'Nenhum modelo carregado',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Pronto quando você quiser',
  'conversation.emptyBody': '{model} está carregado e é executado inteiramente neste computador.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} é executado em {host}. Suas mensagens chegam a ele pela rede.',
  'conversation.emptyBodyWithAdapter':
    '{model} com {adapter} está carregado e é executado inteiramente neste computador.',
  'conversation.scrollToLatest': 'Ir para a mensagem mais recente',
  'conversation.loadingModel': 'Carregando {model}…',
  'conversation.showLoading': 'Mostrar',
  'conversation.noModel': 'Carregue um modelo para continuar esta conversa.',
  'conversation.chooseModel': 'Escolher modelo',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Editar e reenviar',
  'message.editField': 'Editar mensagem',
  'message.sendEdit': 'Enviar',
  'message.retry': 'Tentar novamente',
  'report.open': 'Denunciar esta resposta',
  'report.title': 'Denunciar esta resposta',
  'report.intro':
    'Se uma resposta for nociva ou ofensiva, por favor, avise-nos. Seu app de e-mail será aberto com uma denúncia para {email}, e nada será enviado até que você a envie.',
  'report.contents':
    'A denúncia inclui a resposta, o nome do modelo e a versão do app. Sua mensagem fica de fora; adicione-a se ajudar.',
  'report.prompt': 'O que havia de errado com esta resposta?',
  'report.send': 'Abrir E-mail',
  'report.copy': 'Copiar Denúncia',
  'message.waiting': 'Aguardando o modelo',
  'message.reading': 'Lendo a conversa, {processed} de {total} tokens',
  'message.thinking': 'Raciocinando',
  'message.thinkingFor': 'Raciocinando há {duration}',
  'message.thoughts': 'Raciocínio',
  'message.thoughtFor': 'Raciocinou por {duration}',
  'message.stopped': 'Resposta interrompida',
  'message.lengthLimit': 'Limite de tamanho da resposta atingido',
  'message.continue': 'Continuar',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Aumente “{setting}” no painel do modelo para ter respostas mais longas.',
  'message.speed': '{rate} tokens/s',
  'message.timeToFirstToken': '{duration} até o primeiro token',
  'message.replyTokens': '{count} tokens',
  'message.promptTokens': 'Prompt: {prompt} tokens, {cached} reaproveitados do turno anterior',

  // The composer: where messages are written.
  'composer.label': 'Mensagem',
  'composer.placeholder': 'Pergunte qualquer coisa',
  'composer.send': 'Enviar',
  'composer.stop': 'Parar (Esc)',
  'composer.busyElsewhere': 'Outra conversa ainda está recebendo a resposta',
  'composer.modelHint': '{model}. Clique para ver os ajustes do modelo.',
  'composer.modelHintWithAdapter':
    '{model} com o adaptador {adapter}. Clique para ver os ajustes do modelo.',
  'composer.thinking': 'Raciocínio',
  'composer.thinkingOff': 'Sem raciocínio',
  'composer.thinkingEffort': 'Raciocínio · {effort}',
  'composer.thinkingHint': 'Deixe o modelo raciocinar antes de responder',
  'composer.thinkingChoiceOff': 'Desativado',
  'composer.contextHint':
    '{used} de {limit} tokens em uso. Quando uma conversa ultrapassa o contexto, as mensagens mais antigas ficam de fora.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Os arquivos anexados ocupam cerca de {count} tokens.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Anexar arquivos',
  'composer.dropFiles': 'Solte os arquivos para anexá-los',
  'composer.removeFile': 'Remover {name}',
  'composer.readingFile': 'Lendo…',
  'composer.dismissProblems': 'Fechar',
  'composer.imagesNotRead':
    'Este modelo não consegue ler imagens. Remova-as para enviar a mensagem.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Cerca de {count} tokens',
  'attachment.viewImage': 'Ver {name}',
  'attachment.viewText': 'Mostrar o texto lido de {name}',
  'attachment.textNote': 'Este é o texto que o modelo lê do arquivo.',
  'attachment.problem.unsupported':
    'Não é possível anexar {name}. Você pode anexar arquivos de texto e de código, PDFs, arquivos do Word, Excel, PowerPoint e OpenDocument, além de imagens.',
  'attachment.problem.convertFirst':
    '{name} está em um formato antigo ou da Apple. Salve-o como PDF, ou em um formato mais recente do Word, Excel ou PowerPoint, para anexá-lo.',
  'attachment.problem.imageFormat':
    '{name} está em um formato de imagem que não pode ser lido aqui. Em vez disso, anexe uma imagem PNG, JPEG, WebP ou GIF.',
  'attachment.problem.imagesUnsupported':
    '{name} é uma imagem, e este modelo não consegue ler imagens.',
  'attachment.problem.tooLarge': '{name} é grande demais para ser anexado.',
  'attachment.problem.tooLong': '{name} tem mais texto do que um modelo consegue ler de uma vez.',
  'attachment.problem.noText':
    '{name} não tem texto para ler. Um documento digitalizado contém apenas imagens das páginas.',
  'attachment.problem.locked':
    '{name} está protegido por senha. Salve uma cópia sem senha para anexá-la.',
  'attachment.problem.unreadable':
    'Não foi possível ler {name}. Talvez o arquivo esteja corrompido.',
  'attachment.problem.tooMany': 'Uma mensagem pode incluir até {count} arquivos.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Diga olá e se apresente em uma frase curta.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Escolha um modelo',
  'chooser.intro':
    'Baixe um da lista abaixo ou abra a pasta de um modelo MLX neste computador. Você pode adicionar um adaptador antes de carregá-lo.',
  'chooser.chooseFolder': 'Escolher pasta do modelo',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Baixe um da lista abaixo ou abra um arquivo de modelo GGUF neste computador. Você pode adicionar um adaptador antes de carregá-lo.',
  'chooser.chooseFile': 'Escolher arquivo GGUF',
  'chooser.loadedNow': 'Carregado agora',
  'chooser.inMemory': '{size} na memória',
  'chooser.unload': 'Descarregar',
  'chooser.connect': 'Conectar a um servidor',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Em {host}',
  'chooser.disconnect': 'Desconectar',

  // Connecting to a model on another computer.
  'connect.title': 'Conectar a um servidor',
  'connect.intro':
    'Converse com um modelo executado em outro computador: outro MonstarX Studio que compartilha um modelo, o LM Studio, o Ollama ou qualquer servidor com uma API compatível com a OpenAI.',
  'connect.found': 'Nesta rede',
  'connect.search': 'Buscar na rede',
  'connect.searching': 'Buscando…',
  'connect.looking': 'Procurando…',
  'connect.nothingFound':
    'Nada encontrado ainda. Cópias do MonstarX Studio que compartilham um modelo aparecem aqui automaticamente. Busque na rede para encontrar o LM Studio e o Ollama em outros computadores.',
  'connect.thisComputer': 'Este computador',
  'connect.address': 'Endereço',
  'connect.addressPlaceholder': '192.168.1.20 ou studio.local:8090',
  'connect.key': 'Chave de acesso',
  'connect.keyPlaceholder': 'Se o servidor tiver uma',
  'connect.connect': 'Conectar',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servidores',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} em {host}',
  'connect.use': 'Usar',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Servidor compatível com a OpenAI',

  'connections.title': 'Compartilhado nesta rede',
  'connections.none': 'Nenhum computador conectado',
  'connections.one': '1 computador conectado',
  'connections.many': '{count} computadores conectados',
  'connections.replying': 'Escrevendo uma resposta',
  'connections.present': 'Conectado',
  'connections.activeNow': 'Ativo agora',
  'connections.lastSeen': 'Última solicitação {time}',
  'connections.computerReplying': '{computer} (escrevendo uma resposta)',
  'connections.hint':
    'Outros computadores se conectam com este endereço e a chave de acesso, que fica em Ajustes.',
  'connections.settings': 'Ajustes de compartilhamento',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Seus modelos',
  'chooser.deleteModel': 'Apagar modelo',
  'chooser.confirmDelete': 'Apagar',
  'chooser.removeFromList': 'Remover da lista',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Baixe um modelo',
  'download.button': 'Baixar',
  'download.open': 'Abrir',
  'download.resume': 'Retomar',
  'download.retry': 'Tentar novamente',
  'download.cancel': 'Cancelar download',
  // Shown while another download runs first.
  'download.waiting': 'Aguardando',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'faltam {time}',
  'download.paused': 'Pausado em {percent}',
  'download.showMore': 'Mostrar os modelos que excedem a memória deste computador ({count})',
  'download.showLess': 'Ocultar os modelos que excedem a memória',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Os downloads são salvos em {folder}.',
  'download.changeFolder': 'Alterar',
  'download.changeFolderBusy': 'A pasta poderá ser alterada quando os downloads terminarem.',
  'download.sourceLink': 'Abrir o modelo original no Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Mostrar detalhes',
  'download.hideDetails': 'Ocultar detalhes',
  'download.madeBy': 'Criado por',
  'download.released': 'Lançado',
  'download.parameters': 'Parâmetros',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} ativos',
  'download.license': 'Licença',
  'download.original': 'Modelo original',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Baixado de',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Uso diário',
  'download.strength.reasoning': 'Raciocínio',
  'download.strength.coding': 'Programação',
  'download.strength.lightweight': 'Leve e rápido',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Todos os modelos',
  'modelReview.showInFolder': 'Mostrar na pasta',
  'modelReview.format': 'Formato',
  'modelReview.architecture': 'Arquitetura',
  'modelReview.size': 'Tamanho',
  'modelReview.fits': 'Cabe na memória',
  'modelReview.tightFit': 'Cabe por pouco na memória',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Em parte no processador',
  'modelReview.tooLarge': 'Maior que a memória',
  'modelReview.context': 'Contexto',
  'modelReview.contextValue': 'Até {count} tokens',
  'modelReview.supports': 'Suporta',
  'modelReview.supportsThinking': 'Raciocínio',
  'modelReview.supportsImages': 'Imagens',
  'modelReview.supportsTools': 'Ferramentas',
  'modelReview.adapter': 'Adaptador',
  'modelReview.noAdapter': 'Nenhum',
  'modelReview.addAdapter': 'Adicionar adaptador',
  'modelReview.removeAdapter': 'Remover',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} de posto {rank}',
  'modelReview.adapterRank': 'Adaptador de posto {rank}',
  'modelReview.adapterLayers': '{count} camadas',
  'modelReview.load': 'Carregar modelo',
  'modelReview.tryAgain': 'Tentar novamente',
  'modelReview.engineSetup':
    'Este modelo é executado com uma versão mais recente do motor. Essa versão é instalada na primeira vez que o modelo é carregado, o que leva alguns minutos e só acontece uma vez.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Carregando {size} na memória',
  'modelLoading.engineSetup': 'Instalando a versão do motor necessária para este modelo',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Desconhecido',
  'modelFormat.fullPrecision': 'precisão total',
  'modelFormat.bits': '{bits} bits',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} bits, algumas camadas em {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Ajustes do modelo',
  'modelPanel.empty': 'Os ajustes aparecem aqui depois que um modelo é carregado.',
  'modelPanel.chooseModel': 'Escolher modelo',
  'modelPanel.adapterOn': 'Adaptador ativo',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'carregado em {time}',
  'modelPanel.changeModel': 'Trocar modelo',
  'modelPanel.unload': 'Descarregar',
  'modelPanel.disconnect': 'Desconectar',
  'modelPanel.thinking': 'Raciocínio',
  'modelPanel.thinkingHint':
    'Permite que o modelo raciocine antes de responder. Mais lento, muitas vezes melhor.',
  'modelPanel.thinkingOn': 'Ativado',
  'memorySaver.label': 'Economia de memória',
  'memorySaver.compact': 'Lotes menores',
  'memorySaver.compactHint':
    'Lotes menores usam menos memória temporária. O modelo inteiro continua carregado e as respostas podem demorar mais.',
  'memorySaver.hint':
    'Usa o SSD para que o modelo ocupe só esta memória. É o mesmo modelo, com respostas mais lentas. Com mais memória, as respostas são mais rápidas.',
  'memorySaver.imagesHint': 'Imagens precisam de 10 GB.',
  'memorySaver.draftHint': 'O primeiro uso baixa {size}.',
  'memorySaver.dense':
    'As opções de 5 GB, 10 GB e 15 GB exigem um modelo de mistura de especialistas, que usa só parte dos pesos para cada palavra.',
  'memorySaver.incompatible':
    'As opções de 5 GB, 10 GB e 15 GB exigem um modelo MLX compatível sem adaptador.',
  'memorySaver.draft': 'Preparando o modelo de rascunho…',
  'modelPanel.thinkingOff': 'Desativado',
  'modelPanel.context': 'Contexto',
  'modelPanel.contextHint':
    'Quanto da conversa o modelo vê de uma vez. Mais contexto usa mais memória.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'O modelo foi carregado com {loaded} tokens. Recarregue-o para usar o contexto mais longo.',
  'modelPanel.reload': 'Recarregar',
  'modelPanel.contextHintMemory':
    'Quanto da conversa o modelo vê de uma vez. Cada tamanho mostra a memória que uma conversa dessa extensão usa.',
  'modelPanel.contextHintOver':
    'Uma conversa dessa extensão precisa de cerca de {needed}, e este computador tem cerca de {spare} livres com o modelo carregado. Conversas longas vão ficar lentas ou parar.',
  'modelPanel.tokens': '{count} tokens',
  'modelPanel.overMemory': '{size} (excede a memória)',
  'modelPanel.replyLength': 'Tamanho da resposta',
  'modelPanel.replyLengthHint': 'O tamanho máximo de uma resposta, incluindo o raciocínio.',
  'modelPanel.thinkingLimit': 'Limite de raciocínio',
  'modelPanel.thinkingLimitNone': 'Sem limite',
  'modelPanel.thinkingLimitHint':
    'O raciocínio é interrompido após {limit} tokens, deixando pelo menos {answer} tokens para a resposta em si.',
  'modelPanel.thinkingLimitHintNone':
    'O raciocínio pode ocupar todo o tamanho da resposta. Defina um limite para garantir espaço para a resposta em si.',
  'modelPanel.systemPrompt': 'Prompt do sistema',
  'modelPanel.systemPromptHint': 'Instruções que o modelo segue em todas as conversas.',
  'modelPanel.systemPromptPlaceholder': 'Nenhum',
  'modelPanel.more': 'Mais',
  'modelPanel.temperature': 'Temperatura',
  'modelPanel.temperatureHint': 'Mais alta, respostas mais variadas. Mais baixa, mais previsíveis.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Limita a escolha de palavras às mais prováveis. Em 1, fica desativado.',
  'modelPanel.reset': 'Restaurar padrões do modelo',
  'modelPanel.localApi': 'API local',
  'modelPanel.localApiIntro':
    'Apps compatíveis com a API da OpenAI podem usar este modelo enquanto ele estiver carregado.',
  'modelPanel.server': 'Servidor',
  'modelPanel.serverIntro':
    'Este modelo é executado em outro computador. Suas mensagens e arquivos chegam a ele pela rede.',
  'modelPanel.apiAddress': 'Endereço',
  'modelPanel.copyApiAddress': 'Copiar endereço',
  'modelPanel.apiModel': 'Modelo',
  'modelPanel.copyApiModel': 'Copiar modelo',
  'modelPanel.fallbackPort':
    'A porta {preferred} estava em uso, então desta vez o modelo está na porta {port}.',
  'modelPanel.engineLog': 'Registro do motor',
  'modelPanel.engineLogLoading': 'Carregando…',
  'modelPanel.engineLogEmpty': 'Nada ainda.',
  'modelPanel.engineLogRefresh': 'Recarregar',
  'modelPanel.engineLogCopy': 'Copiar registro',

  // Installing the engine that runs models.
  'engineSetup.title': 'Configure o motor',
  'engineSetup.intro':
    'O MonstarX Studio executa modelos com o MLX. A configuração baixa o Python e o motor para a pasta do próprio app. Nada mais muda neste computador.',
  'engineSetup.start': 'Configurar motor',
  'engineSetup.tryAgain': 'Tentar novamente',
  'engineSetup.useOwnPython': 'Usar meu próprio ambiente Python',
  'engineSetup.installingTitle': 'Configurando o motor',
  'engineSetup.installingIntro': 'Isso leva alguns minutos e só acontece uma vez.',
  'engineSetup.installingIntroShipped': 'Isso leva um instante e só acontece na primeira vez.',
  'engineSetup.stepTools': 'Baixar o instalador',
  'engineSetup.stepPython': 'Instalar o Python',
  'engineSetup.stepEngine': 'Instalar o motor MLX',
  'engineSetup.stepVerify': 'Verificar se funciona',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'O MonstarX Studio executa modelos com o llama.cpp. A configuração baixa a versão adequada à placa de vídeo deste computador para a pasta do próprio app. Nada mais muda neste computador.',
  'engineSetup.installingIntroLlama': 'Isso leva um ou dois minutos e só acontece uma vez.',
  'engineSetup.stepDownload': 'Baixar o llama.cpp',
  'engineSetup.stepGraphics': 'Verificar a placa de vídeo',

  // Settings.
  'settings.title': 'Ajustes',
  'settings.appearance': 'Aparência',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Claro',
  'settings.themeDark': 'Escuro',
  'settings.apiPort': 'Porta da API local',
  'settings.apiPortHint':
    'Outros apps acessam um modelo carregado em {url}. A alteração vale a partir do próximo carregamento de um modelo.',
  'settings.share': 'Compartilhar nesta rede',
  'settings.shareHint':
    'Permite que outros computadores desta rede conversem com o modelo carregado aqui, usando a chave de acesso. Talvez o macOS pergunte uma vez se o MonstarX Studio pode aceitar conexões de entrada.',
  'settings.shareAddress': 'Endereço',
  'settings.shareKey': 'Chave de acesso',
  'settings.shareNewKey': 'Nova chave',
  'settings.shareKeyHint':
    'Digite o endereço e a chave no MonstarX Studio do outro computador ou em qualquer app que use a API da OpenAI. Uma nova chave bloqueia todos os computadores que tinham a antiga.',
  'settings.shareConnected': 'Conectados',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Instalado e gerenciado pelo app.',
  'settings.engineShipped': 'Incluído no app.',
  'settings.engineCustom': 'Seu ambiente: {path}',
  'settings.engineInstalling': 'Instalando…',
  'settings.engineMissing': 'Ainda não instalado.',
  'settings.engineSetUp': 'Configurar motor',
  'settings.engineReinstall': 'Reinstalar',
  'settings.engineUseBuiltIn': 'Usar o motor integrado',
  'settings.engineUseOwnPython': 'Usar meu próprio Python',
  'settings.engineChooseAnotherPython': 'Escolher outro Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'Nenhuma placa de vídeo encontrada: os modelos são executados no processador.',
  'settings.engineProcessorChosen':
    'Os modelos são executados no processador, conforme o ajuste de Placa de vídeo abaixo.',
  'settings.engineCheckAgain': 'Verificar de novo',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Placa de vídeo',
  'settings.graphicsHint':
    'O llama.cpp tem uma versão para cada tipo de placa de vídeo. “Automático” escolhe a mais rápida que este computador consegue usar. Ao trocar, a versão escolhida é baixada.',
  'settings.graphicsHintShipped':
    '“Automático” executa os modelos na placa de vídeo quando há uma. “Somente processador” os mantém fora dela.',
  'settings.graphicsAuto': 'Automático',
  'settings.graphicsCpu': 'Somente processador',
  'settings.modelsFolder': 'Pasta de modelos',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Os modelos baixados são salvos em {folder}.',
  'settings.greeting': 'Dizer olá ao carregar um modelo',
  'settings.greetingHint':
    'O modelo cumprimenta você quando termina de carregar. Isso também serve de aquecimento, então sua primeira mensagem recebe uma resposta rápida.',
  'settings.updates': 'Atualizações',
  'settings.updatesDisabled': 'Desativadas enquanto o app é executado a partir do código-fonte.',
  'settings.updatesAppStore': 'A App Store mantém o MonstarX Studio atualizado.',
  'settings.updatesMicrosoftStore': 'A Microsoft Store mantém o MonstarX Studio atualizado.',
  'settings.updatesLatest': 'Você tem a versão mais recente.',
  'settings.updatesNotChecked': 'Ainda não verificado.',
  'settings.updatesChecking': 'Verificando…',
  'settings.updatesAvailable': 'A versão {version} está disponível para download.',
  'settings.updatesDownloading': 'Baixando a versão {version}, {percent}%',
  'settings.updatesReady':
    'A versão {version} está pronta. Ela será instalada quando o app for reiniciado.',
  'settings.updatesCheckNow': 'Verificar agora',
  'settings.updatesDownload': 'Baixar',
  'settings.updatesRestart': 'Reiniciar para atualizar',
  'settings.updatesTryAgain': 'Tentar novamente',
  'settings.updatesDownloadFromGitHub': 'Baixar do GitHub',
  'settings.autoUpdate': 'Verificar atualizações automaticamente',
  'settings.autoUpdateHint':
    'Procura uma nova versão no GitHub quando o app é aberto e a cada algumas horas.',
  'settings.advanced': 'Avançado',
  'settings.menuBar': 'Mostrar na barra de menus',
  'settings.menuBarHint':
    'Mostra na barra de menus o modelo carregado, a memória que ele usa e quem está conectado, e permite descarregá-lo dali. Ao fechar a janela, o MonstarX Studio continua em execução na barra de menus.',
  'settings.tray': 'Mostrar na bandeja do sistema',
  'settings.trayHint':
    'Mostra na bandeja do sistema o modelo carregado, a memória que ele usa e quem está conectado, e permite descarregá-lo dali. Ao fechar a janela, o MonstarX Studio continua em execução na bandeja do sistema.',
  'settings.openAtLogin': 'Abrir ao iniciar a sessão',
  'settings.openAtLoginHint':
    'Abre o MonstarX Studio quando você inicia uma sessão neste computador.',
  'settings.openAtLoginFromSource': 'Disponível no app instalado.',
  'settings.openAtLoginApproval':
    'Aguardando sua permissão. Ative o MonstarX Studio nos Ajustes do Sistema, em Geral › Itens de Início de Sessão.',
  'settings.openLoginItems': 'Abrir Itens de Início de Sessão',
  'settings.openAtLoginInSystem':
    'O Windows abre o MonstarX Studio quando você entra, depois que você o ativa em Configurações, em Aplicativos › Inicialização.',
  'settings.openStartupApps': 'Abrir configurações de Inicialização',
  'settings.startInMenuBar': 'Iniciar na barra de menus',
  'settings.startInMenuBarHint':
    'Ao iniciar a sessão, o MonstarX Studio abre sem janela. Abra a janela pela barra de menus quando precisar.',
  'settings.startInTray': 'Iniciar na bandeja do sistema',
  'settings.startInTrayHint':
    'Ao iniciar a sessão, o MonstarX Studio abre sem janela. Abra a janela pela bandeja do sistema quando precisar.',
  'settings.startupModel': 'Carregar um modelo na inicialização',
  'settings.startupModelHint':
    'Sempre que o MonstarX Studio é aberto, ele carrega este modelo com os ajustes salvos, deixando-o pronto para você, para outros apps e para outros computadores.',
  'settings.startupModelNone': 'Nenhum',
  'settings.about': 'Sobre',
  'settings.aboutHint': 'Versão {version}. Gratuito e de código aberto.',
  'settings.aboutOpen': 'Sobre o app e aviso legal',

  // About the app and its makers.
  'about.title': 'Sobre o MonstarX Studio',
  'about.pages': 'Página',
  'about.pageAbout': 'Sobre',
  'about.pageDisclaimer': 'Aviso legal',
  'about.version': 'Versão {version}',
  'about.summary':
    'Execute um modelo local a partir de uma pasta no seu computador, com um adaptador opcional, por trás de uma janela de conversa limpa e de uma API local.',
  'about.openSource':
    'O MonstarX Studio é um projeto de código aberto. Qualquer pessoa pode usá-lo, ler o código, modificá-lo e compartilhá-lo sob a licença {license}.',
  'about.author': 'Autor',
  'about.company': 'Empresa',
  'about.source': 'Código',
  'about.sourceValue': 'Código aberto',
  'about.viewOnGitHub': 'Ver no GitHub',
  'about.privacy': 'Privacidade',
  'about.privacyValue': 'Não coleta dados',
  'about.privacyPolicy': 'Política de privacidade',
  'about.responsibility':
    'Destinado exclusivamente à experimentação e à pesquisa. Você é responsável pelos modelos que executar e pelo que fizer com eles.',
  'about.readDisclaimer': 'Ler o aviso legal',
  'about.responsibilityStore':
    'Os modelos são executados no seu computador e podem cometer erros. Você escolhe os modelos que executa e é responsável pela forma como usa as respostas deles.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Apenas para experimentação e pesquisa. Você é responsável pelos modelos que executar.',
  'disclaimerNote.link': 'Aviso legal',
  'disclaimerNote.textStore': 'Os modelos podem cometer erros. Verifique o que for importante.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copiar código',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Este modelo não está mais lá.',
  'model.issue.missing.hint':
    'Ele foi movido ou apagado, ou está em uma unidade que não está conectada.',
  'model.issue.notAFolder.message': 'Isto não é uma pasta.',
  'model.issue.notAFolder.hint': 'Escolha a pasta que contém os arquivos do modelo.',
  'model.issue.isAdapter.message': 'Esta pasta é um adaptador, não um modelo.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Escolha o modelo para o qual ele foi feito e depois adicione esta pasta com “{button}”.',
  'model.issue.noConfig.message': 'Esta pasta não tem um config.json legível.',
  'model.issue.noConfig.hint':
    'Uma pasta de modelo precisa do config.json junto aos arquivos de pesos.',
  'model.issue.unsupportedArchitecture.message':
    'O motor instalado ainda não consegue executar a arquitetura “{architecture}”.',
  'model.issue.unsupportedArchitecture.hint':
    'Um motor mais recente talvez ofereça suporte a ela. Verifique se há uma atualização em Ajustes.',
  'model.issue.gguf.message': 'Modelos GGUF ainda não funcionam no Mac.',
  'model.issue.gguf.hint':
    'Eles funcionam no MonstarX Studio para Windows. No Mac, escolha um modelo MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Este não é um modelo GGUF.',
  'model.issue.notGguf.hint': '{reason} Escolha um arquivo .gguf.',
  'model.issue.chooseGguf.hint': 'Escolha o arquivo .gguf do modelo.',
  'model.issue.ggufFolder.message':
    'Esta pasta contém arquivos GGUF. Em vez dela, abra um desses arquivos.',
  'model.issue.ggufIsAdapter.message': 'Este arquivo é um adaptador, não um modelo.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Escolha o modelo para o qual ele foi feito e depois adicione este arquivo com “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Este arquivo é a parte de imagens de um modelo, não o modelo em si.',
  'model.issue.ggufIsProjector.hint':
    'Escolha o arquivo .gguf principal do modelo. O app encontra este arquivo ao lado dele e o usa para imagens.',
  'model.issue.ggufNotFirstPart.message':
    'Esta é uma parte de um modelo dividido em vários arquivos.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Escolha a primeira parte, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Falta uma parte deste modelo: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Este modelo está dividido em {parts} arquivos. Mantenha todos na mesma pasta.',
  'model.issue.mlxNeedsMac.message': 'Este é um modelo MLX, que só funciona no Mac.',
  'model.issue.mlxNeedsMac.hint': 'Baixe uma versão GGUF do modelo e escolha o arquivo .gguf dela.',
  'model.issue.noWeights.message': 'Esta pasta não contém pesos de modelo.',
  'model.issue.noWeights.hint':
    'Escolha uma pasta que contenha arquivos .safetensors e um config.json.',
  'model.issue.pytorch.message': 'Este é um modelo PyTorch, não uma conversão para MLX.',
  'model.issue.pytorch.hint': 'Converta-o com mlx_lm.convert ou baixe uma versão MLX do modelo.',
  'model.issue.unreadableWeights.message': 'Não foi possível ler {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} O download pode estar incompleto.',
  'model.issue.memoryTight.message':
    'Este modelo precisa da maior parte da memória de GPU deste computador ({size} de {limit}).',
  'model.issue.memoryTight.hint':
    'Feche outros apps antes de carregá-lo e mantenha o contexto curto.',
  'model.issue.memoryTooLarge.message':
    'Este modelo é maior que a memória de GPU deste computador ({size} de {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Ele será executado muito lentamente ou não será carregado. Uma quantização menor funcionará melhor.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Este modelo precisa da maior parte da memória deste computador ({size} de {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Este modelo é maior que a memória deste computador ({size} de {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Este modelo é maior que a memória da placa de vídeo ({size} de {limit}).',
  'model.issue.memoryPartial.hint':
    'Parte dele será executada no processador, que é mais lento. Uma quantização menor é mais rápida.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Este é um adaptador PyTorch (PEFT), não um adaptador MLX.',
  'adapter.issue.pytorch.hint':
    'Modelos MLX precisam de um adaptador treinado ou convertido com o mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Esta pasta não é um adaptador MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Uma pasta de adaptador contém {weights} e {config}.',
  'adapter.issue.unreadable': 'Não foi possível ler o adaptador.',
  'adapter.issue.wrongModel.message':
    'Este adaptador foi feito para um modelo diferente de {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} das {total} camadas que ele altera não existem neste modelo.',
  'adapter.issue.notGgufAdapter.message': 'Este arquivo não é um adaptador GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Um modelo GGUF precisa de um adaptador LoRA convertido para GGUF, por exemplo com o convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Ele foi feito para a arquitetura {adapter}, mas este modelo usa {model}.',
  'adapter.issue.wrongSize.message': 'Este adaptador não serve para {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} das {total} camadas que ele altera têm um tamanho diferente neste modelo.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Não foi possível instalar o motor.',
  'environment.error.installFailed.hint': 'Verifique sua conexão com a internet e tente novamente.',
  'environment.error.customPython.message':
    'O ambiente Python que você escolheu não consegue executar modelos MLX.',
  'environment.error.customPython.hint':
    'Instale o mlx-lm nele ou volte para o motor integrado em Ajustes.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'O motor ainda não está configurado.',
  'engine.error.notSetUp.hint': 'Conclua a configuração do motor e carregue o modelo novamente.',
  'engine.error.noFreePort': 'Nenhuma porta de rede livre foi encontrada neste computador.',
  'engine.error.portTaken.message':
    'Outro app começou a usar a porta {port} enquanto o modelo era carregado.',
  'engine.error.portTaken.hint': 'Carregue o modelo novamente ou escolha outra porta em Ajustes.',
  'engine.error.unsupportedArchitecture.message':
    'O motor não consegue executar a arquitetura “{architecture}”.',
  'engine.error.unsupportedArchitecture.hint':
    'Um motor mais recente talvez ofereça suporte a ela. Verifique se há uma atualização em Ajustes.',
  'engine.error.outOfMemory.message': 'Este computador ficou sem memória ao carregar o modelo.',
  'engine.error.outOfMemory.hint': 'Feche outros apps e tente novamente, ou use um modelo menor.',
  'engine.error.missingFiles.message': 'Faltam arquivos na pasta do modelo.',
  'engine.error.missingFiles.hint':
    'Verifique se o download foi concluído e escolha a pasta novamente.',
  'engine.error.unreadableModel.message': 'O motor não conseguiu ler este modelo.',
  'engine.error.unreadableModel.hint':
    'Ele foi convertido em uma estrutura ou para uma versão do motor que este motor não entende.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'O arquivo de imagens ao lado deste modelo não serve para ele.',
  'engine.error.projector.hint':
    'Substitua o arquivo mmproj na pasta do modelo pelo que foi feito para este modelo, ou remova-o para carregar o modelo sem imagens.',
  'engine.error.adapter.message': 'O adaptador não serve para este modelo.',
  'engine.error.adapter.hint': 'Escolha um adaptador feito para este modelo.',
  'engine.error.loadFailed.message': 'Não foi possível carregar o modelo.',
  'engine.error.loadFailed.hint': 'Os detalhes mostram o que o motor informou.',
  'engine.error.notAnswering.message': 'O motor carregou o modelo, mas não começou a responder.',
  'engine.error.notAnswering.hint':
    'Carregue o modelo novamente. Se isso continuar acontecendo, tente outra porta em Ajustes.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'O motor ficou sem memória e parou.',
  'engine.error.crashedOutOfMemory.hint':
    'Carregue o modelo novamente com um contexto menor ou feche outros apps.',
  'engine.error.crashed.message': 'O motor parou inesperadamente.',
  'engine.error.crashed.hint': 'Carregue o modelo novamente para continuar.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Nenhum modelo está carregado.',
  'chat.error.noModel.hint': 'Carregue um modelo primeiro.',
  'chat.error.overContextLimit':
    'Esta conversa precisa de {needed} tokens, mas o limite de contexto é {limit}. Inicie uma nova conversa, encurte a mensagem ou aumente o limite de contexto.',
  'chat.error.noAnswer.message': 'O motor não conseguiu responder.',
  'chat.error.noAnswer.hint': 'Os detalhes mostram o que ele informou.',
  'chat.error.notResponding.message': 'O motor parou de responder.',
  'chat.error.notResponding.hint': 'Carregue o modelo novamente para continuar.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Não foi possível verificar se há atualizações.',
  'updates.error.checkFailed.hint': 'Verifique sua conexão com a internet e tente novamente.',
  'updates.error.installFailed.message': 'Não foi possível instalar a atualização.',
  'updates.error.installFailed.hint': 'Como alternativa, você pode baixar a nova versão no GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'O download foi interrompido.',
  'library.error.network.hint':
    'Verifique sua conexão com a internet e depois clique em “Tentar novamente”. O download continua de onde parou.',
  'library.error.damaged.message': 'Um arquivo baixado estava corrompido.',
  'library.error.damaged.hint': 'Clique em “Tentar novamente” para baixá-lo outra vez.',
  'library.error.unavailable.message': 'O Hugging Face não oferece mais este modelo.',
  'library.error.unavailable.hint':
    'Ele pode ter sido movido ou ter se tornado privado. Uma versão mais recente do app pode voltar a listá-lo.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Não há espaço livre suficiente.',
  'library.error.diskFull.hint':
    'Este download precisa de mais {size}, e há {free} livres. Libere espaço ou escolha outra pasta de modelos e depois clique em “Tentar novamente”.',
  'library.error.diskFullNow.hint':
    'O disco ficou cheio durante o download. Libere espaço e depois clique em “Tentar novamente”.',
  'library.error.folder.message': 'Não é possível gravar na pasta de modelos.',
  'library.error.folder.hint':
    'Escolha outra pasta de modelos e depois clique em “Tentar novamente”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Já existe uma pasta com este nome na pasta de modelos.',
  'library.error.exists.hint': 'Mova ou renomeie {folder} e depois clique em “Tentar novamente”.',
  'library.error.notInFolder': 'Aqui só é possível apagar modelos que estão na pasta de modelos.',
  'library.error.inUse': 'Este modelo está carregado. Descarregue-o antes de apagá-lo.',
  'library.error.busy': 'Espere os downloads terminarem antes de alterar a pasta de modelos.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Digite um endereço como 192.168.1.20 ou studio.local:8090.',
  'network.error.unreachable':
    '{address} não respondeu. Verifique o endereço e se o outro computador está ligado, conectado a esta rede e compartilhando o modelo.',
  'network.error.keyNeeded': 'Este servidor precisa de uma chave de acesso.',
  'network.error.keyRefused': 'O servidor não aceitou a chave de acesso.',
  'network.error.notModelServer': '{address} respondeu, mas não é um servidor de modelos.',
  'network.error.noModels': 'Este servidor não tem modelos para conversar.',
  'network.error.modelGone': 'O servidor não oferece mais esse modelo.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} parou de responder.',
  'network.error.lostHint':
    'Verifique se o outro computador está ligado e conectado a esta rede e tente novamente.',
  'network.error.shareFailed': 'Não foi possível iniciar o compartilhamento na porta {port}.',
  'network.error.shareFailedHint':
    'Outro app pode estar usando essa porta. Encerre-o e depois desative e reative o compartilhamento.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Essa pasta não foi escolhida neste app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Escolha um interpretador Python',
  'dialog.choosePython.message':
    'Escolha o arquivo python de um ambiente que tenha o mlx-lm instalado.',
  'dialog.choosePython.button': 'Usar Este Python',
  'dialog.chooseModel.title': 'Escolha uma pasta de modelo',
  'dialog.chooseModel.button': 'Escolher Modelo',
  'dialog.chooseGguf.title': 'Escolha um arquivo de modelo GGUF',
  'dialog.chooseAdapter.title': 'Escolha uma pasta de adaptador',
  'dialog.chooseGgufAdapter.title': 'Escolha um arquivo de adaptador GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Modelos GGUF',
  'dialog.chooseAdapter.button': 'Escolher Adaptador',
  'dialog.chooseModelsFolder.title': 'Escolha onde salvar os modelos baixados',
  'dialog.chooseModelsFolder.button': 'Usar Esta Pasta',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Sobre o {app}',
  'menu.app.settings': 'Ajustes…',
  'menu.app.services': 'Serviços',
  'menu.app.hide': 'Ocultar {app}',
  'menu.app.hideOthers': 'Ocultar Outros',
  'menu.app.showAll': 'Mostrar Tudo',
  'menu.app.quit': 'Encerrar {app}',
  'menu.file.title': 'Arquivo',
  'menu.file.newChat': 'Nova Conversa',
  'menu.file.openModel': 'Abrir Modelo…',
  'menu.file.closeWindow': 'Fechar Janela',
  'menu.edit.title': 'Editar',
  'menu.edit.undo': 'Desfazer',
  'menu.edit.redo': 'Refazer',
  'menu.edit.cut': 'Cortar',
  'menu.edit.copy': 'Copiar',
  'menu.edit.paste': 'Colar',
  'menu.edit.selectAll': 'Selecionar Tudo',
  'menu.view.title': 'Visualizar',
  'menu.view.toggleSidebar': 'Mostrar/Ocultar Barra Lateral',
  'menu.view.toggleModelPanel': 'Mostrar/Ocultar Painel do Modelo',
  'menu.view.actualSize': 'Tamanho Real',
  'menu.view.zoomIn': 'Ampliar',
  'menu.view.zoomOut': 'Reduzir',
  'menu.view.toggleFullScreen': 'Ativar/Desativar Tela Cheia',
  'menu.window.title': 'Janela',
  'menu.window.minimize': 'Minimizar',
  'menu.window.zoom': 'Zoom',
  'menu.window.bringAllToFront': 'Trazer Todas para a Frente',
  'menu.help.title': 'Ajuda',
  'menu.help.disclaimer': 'Aviso Legal',
  'menu.help.github': '{app} no GitHub',
  'menu.help.reportProblem': 'Relatar um Problema',

  'tray.unload': 'Descarregar Modelo',
  'tray.stopLoading': 'Parar de Carregar',
  'tray.load': 'Carregar Modelo',
  'tray.noModels': 'Nenhum modelo ainda',
  'tray.allModels': 'Todos os Modelos…',
  'tray.share': 'Compartilhar Nesta Rede',
  'tray.open': 'Abrir {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Mínimo',
  'reasoning.effort.low': 'Baixo',
  'reasoning.effort.medium': 'Médio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Muito alto',
  'reasoning.effort.max': 'Máximo',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agente',
  'agent.menuTitle': 'Deixe o modelo fazer o trabalho',
  'agent.menuBody':
    'Em uma pasta que você escolhe, ele lê, escreve e organiza arquivos, executa comandos e usa seus conectores.',
  'agent.chooseFolder': 'Escolher pasta…',
  'agent.newFolder': 'Começar com uma pasta vazia',
  'agent.recentFolders': 'Pastas recentes',
  'agent.connectors': 'Conectores…',
  'agent.turnOff': 'Desativar',
  'agent.noTools':
    '{model} não consegue usar ferramentas, então não pode trabalhar como agente. Escolha um modelo que consiga.',
  'agent.mode.label': 'Quando o agente pede permissão',
  'agent.mode.ask': 'Perguntar antes',
  'agent.mode.askHint': 'Você vê e autoriza cada alteração e cada comando antes que aconteçam.',
  'agent.mode.auto': 'Trabalhar sozinho',
  'agent.mode.autoHint':
    'Ele altera arquivos e executa comandos na pasta sem perguntar. Pergunta antes de qualquer ação que vá além disso.',
  'agent.mode.autoHintCommands':
    'Ele altera arquivos na pasta sem perguntar. Pergunta antes de cada comando.',
  'agent.empty.title': 'O que precisa ser feito?',
  'agent.empty.body':
    '{model} trabalha em “{folder}”. Você vê cada etapa e pode desfazer o que ele alterar.',
  'agent.empty.context':
    'Este modelo tem espaço para {count} tokens agora. Um agente trabalha melhor com mais.',
  'agent.empty.raise': 'Usar {count}',
  'agent.sentTo': 'O que ele lê na pasta é enviado para {place}, onde este modelo é executado.',
  'agent.placeholder': 'Descreva uma tarefa',
  'agent.contextHint':
    '{used} de {limit} tokens em uso. Quando uma conversa ultrapassa o contexto, as partes mais antigas são resumidas.',
  'agent.step.read': 'Ler',
  'agent.step.list': 'Listar',
  'agent.step.search': 'Buscar',
  'agent.step.write': 'Escrever',
  'agent.step.edit': 'Editar',
  'agent.step.move': 'Mover',
  'agent.step.delete': 'Apagar',
  'agent.step.folder': 'Nova pasta',
  'agent.step.sum': 'Calcular',
  'agent.step.command': 'Executar',
  'agent.status.preparing': 'Em preparação',
  'agent.status.asking': 'Aguardando sua permissão',
  'agent.status.running': 'Em andamento',
  'agent.status.done': 'Concluído',
  'agent.status.failed': 'Falhou',
  'agent.status.refused': 'Não permitido',
  'agent.status.stopped': 'Interrompido',
  'agent.step.noOutput': 'Nada a mostrar',
  'agent.step.notShown': 'O conteúdo não é mostrado: não é texto ou é grande demais.',
  'agent.writing': 'Escrevendo a próxima etapa, {count} tokens',
  'agent.compacted': 'As partes mais antigas desta conversa foram resumidas para liberar espaço.',
  'agent.ask.change': 'Permitir esta alteração?',
  'agent.ask.command': 'Executar este comando?',
  'agent.ask.connector': 'Usar {connector}?',
  'agent.ask.reachFolder': 'Ele só pode alterar arquivos nesta pasta e não tem acesso à internet.',
  'agent.ask.reachInternet': 'Ele usa a internet e só pode alterar arquivos nesta pasta.',
  'agent.ask.reachAll': 'Ele pode acessar tudo o que você pode acessar neste computador.',
  'agent.ask.gitHook':
    'O Git executa este arquivo por conta própria, por exemplo quando você faz um commit. Permita só se souber o que ele faz.',
  'agent.ask.allow': 'Permitir',
  'agent.ask.always': 'Sempre nesta conversa',
  'agent.ask.alwaysChanges':
    'Permite todas as alterações de arquivos nesta pasta pelo resto desta conversa',
  'agent.ask.alwaysCommands':
    'Permite todos os comandos que não vão além do que este pode fazer pelo resto desta conversa',
  'agent.ask.alwaysThis': 'Permite exatamente isto pelo resto desta conversa',
  'agent.ask.alwaysTool':
    'Permite esta ferramenta, seja o que for pedido a ela, pelo resto desta conversa',
  'agent.ask.no': 'Não permitir',
  'agent.changed': 'Arquivos alterados: {count}',
  'agent.undo': 'Desfazer',
  'agent.undone': 'As alterações foram desfeitas',
  'agent.undoSkipped': 'Mantidos como estão, porque mudaram desde então: {files}',
  'agent.replaced.trash': 'O que estava lá antes está no Lixo: {name}',
  'agent.replaced.recycleBin': 'O que estava lá antes está na Lixeira: {name}',
  'agent.replaced.folder': 'O que estava lá antes agora está na pasta {name}',
  'agent.undoPartial':
    'Não foi possível guardar uma cópia de alguns arquivos, então nem tudo pode ser desfeito.',
  'agent.undoFirst': 'Desfaça primeiro o que esta resposta alterou ou escreva uma nova mensagem.',
  'agent.notify.asking': 'O agente precisa da sua permissão',
  'agent.notify.done': 'O agente terminou',
  'agent.error.folderTooWide':
    'Um agente não pode trabalhar nesta pasta, porque ela contém arquivos do sistema, chaves ou todos os seus arquivos. Escolha uma pasta só com o que o agente precisa.',
  'agent.error.folderGone': 'Esta pasta não está mais lá: {folder}',
  'agent.error.busy': 'O agente ainda está trabalhando nesta conversa.',
  'agent.error.nothingToUndo': 'Não há mais nada para desfazer.',
  'agent.undoneFolder': 'Alterações desfeitas {time}',
  'agent.error.ended': 'O agente parou inesperadamente. Envie uma mensagem para continuar.',
  'dialog.chooseAgentFolder.title': 'Escolha a pasta em que o agente vai trabalhar',
  'dialog.startProgram.title': 'Iniciar este programa para o agente?',
  'dialog.startProgram.body':
    'Ele é iniciado sempre que um agente trabalha e pode fazer tudo o que você pode fazer neste computador. Continue apenas se souber o que é.',
  'dialog.startProgram.button': 'Iniciar',
  'connectors.title': 'Conectores',
  'connectors.hint':
    'Serviços e programas que dão mais ferramentas ao agente, como suas notas, seu calendário ou sua plataforma de código. Funciona com qualquer um que use MCP, o Model Context Protocol.',
  'connectors.add': 'Adicionar…',
  'connectors.tools': 'Ferramentas: {count}',
  'connectors.connecting': 'Conectando…',
  'connectors.needsSignIn': 'Você precisa fazer login.',
  'connectors.signIn': 'Fazer Login…',
  'connectors.finishInBrowser': 'Conclua o login no navegador.',
  'connectors.check': 'Verificar novamente',
  'connectors.edit': 'Editar {name}',
  'connectors.remove': 'Remover',
  'connectors.addTitle': 'Adicionar um conector',
  'connectors.editTitle': 'Editar o conector',
  'connectors.name': 'Nome',
  'connectors.kind': 'Tipo',
  'connectors.web': 'Serviço na web',
  'connectors.program': 'Programa neste computador',
  'connectors.address': 'Endereço',
  'connectors.command': 'Comando',
  'connectors.commandHint': 'Como você o digitaria em um terminal.',
  'connectors.keys': 'Chaves',
  'connectors.keysHintWeb':
    'Só se o serviço pedir: elas são enviadas como cabeçalhos. Se o serviço tiver login próprio, ele será aberto no navegador. As chaves são guardadas com criptografia.',
  'connectors.keysHintProgram':
    'Só se o programa pedir: ele as recebe como variáveis de ambiente. Elas são guardadas com criptografia.',
  'connectors.addKey': 'Adicionar uma chave',
  'connectors.keyName': 'Nome da chave',
  'connectors.keyValue': 'Valor',
  'connectors.keySaved': 'Salvo',
  'connectors.removeKey': 'Remover {name}',
  'connectors.trustWeb':
    'O agente pode enviar o que lê para este serviço. Adicione apenas serviços em que você confia.',
  'connectors.trustProgram':
    'O programa pode fazer tudo o que você pode fazer neste computador. Adicione apenas programas em que você confia.',
  'connectors.save': 'Salvar',
  'connectors.error.name': 'Dê um nome ao conector.',
  'connectors.error.address': 'Digite o endereço completo, começando com https://',
  'connectors.error.program': 'Digite o comando que inicia o programa.',
  'connectors.error.secret':
    'Não é possível usar “{name}”. Verifique se há espaços ou quebras de linha no nome e no valor.',
  'connectors.error.timeout': 'Não respondeu a tempo.',
}
