import type { Messages } from '..'

/** Portuguese (Brazil). */
export const ptBR: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Ainda não disponível neste computador',
  'unsupported.body':
    'O MonstarX Studio executa modelos com o MLX, que requer um Mac com chip Apple. O suporte ao Windows, por meio do llama.cpp, está a caminho.',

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
  'topBar.modelLoading': 'Carregando {model}',
  'topBar.modelFailed': '{model} não foi carregado',
  'topBar.noModel': 'Nenhum modelo carregado',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Pronto quando você quiser',
  'conversation.emptyBody': '{model} está carregado e é executado inteiramente neste computador.',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'Escolha um modelo',
  'chooser.intro':
    'Escolha a pasta de um modelo MLX neste computador. Você pode adicionar um adaptador antes de carregá-lo.',
  'chooser.chooseFolder': 'Escolher pasta do modelo',
  'chooser.loadedNow': 'Carregado agora',
  'chooser.inMemory': '{size} na memória',
  'chooser.unload': 'Descarregar',
  'chooser.recent': 'Recentes',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Todos os modelos',
  'modelReview.showInFolder': 'Mostrar na pasta',
  'modelReview.format': 'Formato',
  'modelReview.architecture': 'Arquitetura',
  'modelReview.size': 'Tamanho',
  'modelReview.fits': 'Cabe na memória',
  'modelReview.tightFit': 'Cabe por pouco na memória',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Carregando {size} na memória',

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
  'modelPanel.thinking': 'Raciocínio',
  'modelPanel.thinkingHint':
    'Permite que o modelo raciocine antes de responder. Mais lento, muitas vezes melhor.',
  'modelPanel.thinkingOn': 'Ativado',
  'modelPanel.thinkingOff': 'Desativado',
  'modelPanel.context': 'Contexto',
  'modelPanel.contextHint':
    'Quanto da conversa o modelo vê de uma vez. Mais contexto usa mais memória.',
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
  'engineSetup.stepTools': 'Baixar o instalador',
  'engineSetup.stepPython': 'Instalar o Python',
  'engineSetup.stepEngine': 'Instalar o motor MLX',
  'engineSetup.stepVerify': 'Verificar se funciona',

  // Settings.
  'settings.title': 'Ajustes',
  'settings.appearance': 'Aparência',
  'settings.themeSystem': 'Sistema',
  'settings.themeLight': 'Claro',
  'settings.themeDark': 'Escuro',
  'settings.apiPort': 'Porta da API local',
  'settings.apiPortHint':
    'Outros apps acessam um modelo carregado em {url}. A alteração vale a partir do próximo carregamento de um modelo.',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Instalado e gerenciado pelo app.',
  'settings.engineCustom': 'Seu ambiente: {path}',
  'settings.engineInstalling': 'Instalando…',
  'settings.engineMissing': 'Ainda não instalado.',
  'settings.engineSetUp': 'Configurar motor',
  'settings.engineReinstall': 'Reinstalar',
  'settings.engineUseBuiltIn': 'Usar o motor integrado',
  'settings.engineUseOwnPython': 'Usar meu próprio Python',
  'settings.engineChooseAnotherPython': 'Escolher outro Python',
  'settings.updates': 'Atualizações',
  'settings.updatesDisabled': 'Desativadas enquanto o app é executado a partir do código-fonte.',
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
  'about.responsibility':
    'Destinado exclusivamente à experimentação e à pesquisa. Você é responsável pelos modelos que executar e pelo que fizer com eles.',
  'about.readDisclaimer': 'Ler o aviso legal',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Apenas para experimentação e pesquisa. Você é responsável pelos modelos que executar.',
  'disclaimerNote.link': 'Aviso legal',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copiar código',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'Ainda não há suporte a modelos GGUF.',
  'model.issue.gguf.hint':
    'O suporte a GGUF por meio do llama.cpp está previsto. Por enquanto, escolha um modelo MLX.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Essa pasta não foi escolhida neste app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Escolha um interpretador Python',
  'dialog.choosePython.message':
    'Escolha o arquivo python de um ambiente que tenha o mlx-lm instalado.',
  'dialog.choosePython.button': 'Usar Este Python',
  'dialog.chooseModel.title': 'Escolha uma pasta de modelo',
  'dialog.chooseModel.button': 'Escolher Modelo',
  'dialog.chooseAdapter.title': 'Escolha uma pasta de adaptador',
  'dialog.chooseAdapter.button': 'Escolher Adaptador',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Mínimo',
  'reasoning.effort.low': 'Baixo',
  'reasoning.effort.medium': 'Médio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Muito alto',
  'reasoning.effort.max': 'Máximo',
}
