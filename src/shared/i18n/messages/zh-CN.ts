import type { Messages } from '..'

/** Chinese (Simplified). */
export const zhCN: Messages = {
  'router.review': '请另一个模型审阅',
  'router.reviewPrompt': '请审阅这份回答，指出可能的错误并提出改进建议。',
  'router.needKey': '连接你的 OpenRouter API 密钥',
  'router.getKey': '获取 API 密钥',
  'router.notice': '你的消息和附件会发送给 OpenRouter 及模型提供方，按你的 OpenRouter 费率计费。',
  'router.search': '搜索模型或提供方',
  'router.free': '免费',
  'router.noMatches': '没有符合筛选条件的模型。',
  'router.compare': '与本地模型对比',
  'router.chooseLocal': '请加载本地模型以进行对比。',
  'router.loadLocal': '请加载 {model} 以继续对比。',
  'router.pairedHint': '两个模型分别回答每条消息。追问时，每个模型只能看到自己之前的回答。',
  'router.follow': '使用此模型继续',
  'router.context': '上下文 {count} 个词元',
  'router.rates': '每百万词元输入 {input} · 输出 {output}',
  'router.catalogError': 'OpenRouter 无法获取你的模型列表。',
  'router.keyStorage': '此电脑无法安全地存储密钥。',
  'router.unavailable': '此密钥已无法使用该模型。',
  'router.interrupted': '提供方中断了回复。',

  // The step every new user sees once, before anything else.
  'welcome.title': '开始之前',
  'welcome.intro': 'MonstarX Studio 在你自己的电脑上运行 AI 模型。请先阅读以下内容。',
  'welcome.pointResearch': '本软件仅供实验和研究使用。',
  'welcome.pointResponsibility':
    '本软件不含任何模型。加载哪个模型由你自行选取，你须对自己运行的模型以及对其输出内容的使用负责。',
  'welcome.pointAbliterated':
    '有些模型（常被称为“abliterated”或“uncensored”，即无审查模型）的安全防护行为已被移除。如果你运行此类模型，风险完全由你自行承担。',
  'welcome.pointLiability':
    '本软件按“原样”提供，不附带任何担保。对于本软件的使用方式，我们不承担任何责任。',
  'welcome.acceptance': '继续即表示你接受完整的免责声明。',
  'welcome.readDisclaimer': '阅读完整免责声明',
  'welcome.backToSummary': '返回摘要',
  'welcome.englishOnly': '完整免责声明为英文。',
  'welcome.accept': '我已了解',
  'welcome.quit': '退出',
  'welcomeStore.title': '欢迎使用 MonstarX Studio',
  'welcomeStore.intro': '强大的 AI 模型，就在你的电脑上运行。',
  'welcomeStore.pointOffline':
    '离线可用。无论在飞机上、火车上还是其他任何地方，只要模型已在你的电脑上，就无需联网。',
  'welcomeStore.pointFree': '本地聊天免费，无需账号，也不收取词元费用。',
  'welcomeStore.pointPrivate': '本地聊天中的消息和文件留在这台电脑上。',
  'welcomeStore.pointCareful':
    '和所有 AI 一样，模型也可能出错，因此请核实重要信息。你可以直接在 App 中举报回复。',
  'welcomeStore.start': '开始使用',

  // The language list.
  'language.label': '语言',
  'language.choose': '选取语言',
  'language.search': '搜索语言',
  'language.system': '跟随系统',
  'language.systemDetail': '当前：{language}',
  'language.noMatch': '没有与“{query}”匹配的语言。',

  // Small controls used everywhere.
  'common.close': '关闭',
  'common.cancel': '取消',
  'common.copy': '拷贝',
  'common.copied': '已拷贝',
  'common.copyDetails': '拷贝详细信息',
  'common.memoryInUse': '占用内存 {size}',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': '暂不支持这台电脑',
  'unsupported.body':
    'MonstarX Studio 在搭载 Apple 芯片的 Mac 上通过 MLX 运行模型，在 Windows 上则通过 llama.cpp 运行，但无法在这台电脑上运行。',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': '对话',
  'sidebar.show': '显示边栏',
  'sidebar.hide': '隐藏边栏',
  'sidebar.newChat': '新建对话',
  'sidebar.empty': '你的对话会显示在这里。',
  'sidebar.groupToday': '今天',
  'sidebar.groupYesterday': '昨天',
  'sidebar.groupPrevious7Days': '过去 7 天',
  'sidebar.groupPrevious30Days': '过去 30 天',
  'sidebar.groupOlder': '更早',
  'sidebar.untitledChat': '新对话',
  'sidebar.deleteChat': '删除对话',
  'sidebar.confirmDelete': '删除',
  'sidebar.models': '模型',
  'sidebar.settings': '设置',
  'sidebar.updateAvailable': '有可用更新',
  'sidebar.updateReady': '更新已就绪',
  'sidebar.updateVersion': '版本 {version}',
  'sidebar.updateDownload': '下载',
  'sidebar.updateRestart': '重新启动',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': '显示模型设置',
  'topBar.hideModelSettings': '隐藏模型设置',
  'topBar.modelReady': '{model} · 就绪 · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · 就绪 · 位于 {host}',
  'topBar.modelLoading': '正在加载 {model}',
  'topBar.modelFailed': '{model} 未能加载',
  'topBar.noModel': '未加载模型',

  // The open chat, around its messages.
  'conversation.emptyTitle': '随时可以开始',
  'conversation.emptyBody': '{model} 已加载，完全在这台电脑上运行。',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote': '{model} 在 {host} 上运行。你的消息会通过网络发送给它。',
  'conversation.emptyBodyWithAdapter': '{model} 已搭配 {adapter} 加载，完全在这台电脑上运行。',
  'conversation.scrollToLatest': '滚动到最新消息',
  'conversation.loadingModel': '正在加载 {model}…',
  'conversation.showLoading': '查看',
  'conversation.noModel': '加载模型以继续此对话。',
  'conversation.chooseModel': '选取模型',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': '编辑并重新发送',
  'message.editField': '编辑消息',
  'message.sendEdit': '发送',
  'message.retry': '重试',
  'report.open': '举报此回复',
  'report.title': '举报此回复',
  'report.intro':
    '如果某条回复有害或令人反感，请告诉我们。你的邮件 App 会打开一封发往 {email} 的举报邮件；在你发送之前，不会发出任何内容。',
  'report.contents':
    '举报内容包括此回复、模型名称和 App 版本。你的消息未包含在内；如有帮助，可自行添加。',
  'report.prompt': '这条回复有什么问题？',
  'report.send': '打开邮件',
  'report.copy': '拷贝举报内容',
  'message.waiting': '正在等待模型',
  'message.reading': '正在读取对话，{processed}/{total} 个 token',
  'message.thinking': '正在思考',
  'message.thinkingFor': '正在思考（{duration}）',
  'message.thoughts': '思考过程',
  'message.thoughtFor': '思考用时 {duration}',
  'message.stopped': '已停止',
  'message.lengthLimit': '已达到回复长度上限',
  'message.continue': '继续',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': '如需更长的回复，请在模型面板中调高“{setting}”。',
  'message.speed': '{rate} token/秒',
  'message.timeToFirstToken': '首个 token 用时 {duration}',
  'message.replyTokens': '{count} 个 token',
  'message.promptTokens': '提示词：{prompt} 个 token，其中 {cached} 个复用自上一轮',

  // The composer: where messages are written.
  'composer.label': '消息',
  'composer.placeholder': '有问题，尽管问',
  'composer.send': '发送',
  'composer.stop': '停止（Esc）',
  'composer.busyElsewhere': '另一个对话仍在接收回复',
  'composer.modelHint': '{model}。点按可查看模型设置。',
  'composer.modelHintWithAdapter': '{model}，使用 {adapter} 适配器。点按可查看模型设置。',
  'composer.thinking': '思考',
  'composer.thinkingOff': '思考已关闭',
  'composer.thinkingEffort': '思考 · {effort}',
  'composer.thinkingHint': '让模型在回答前先思考',
  'composer.thinkingChoiceOff': '关闭',
  'composer.contextHint': '已使用 {used}/{limit} 个 token。对话超出上下文时，最早的消息会被略去。',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': '附件约占用 {count} 个 token。',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': '添加附件',
  'composer.dropFiles': '拖放文件以添加附件',
  'composer.removeFile': '移除 {name}',
  'composer.readingFile': '正在读取…',
  'composer.dismissProblems': '关闭',
  'composer.imagesNotRead': '此模型无法读取图像。请移除图像后再发送消息。',
  // {count} is short, such as "12k".
  'attachment.tokens': '约 {count} 个 token',
  'attachment.viewImage': '查看 {name}',
  'attachment.viewText': '显示从 {name} 读取的文本',
  'attachment.textNote': '这是模型从此文件中读取的文本。',
  'attachment.problem.unsupported':
    '无法添加 {name}。你可以添加文本文件、代码文件、PDF、Word、Excel、PowerPoint 和 OpenDocument 文件，以及图像。',
  'attachment.problem.convertFirst':
    '{name} 是旧版格式或 Apple 格式。请将其存储为 PDF 或新版 Word、Excel、PowerPoint 文件，然后再添加。',
  'attachment.problem.imageFormat':
    '{name} 的图像格式在此无法读取。请改为添加 PNG、JPEG、WebP 或 GIF 图像。',
  'attachment.problem.imagesUnsupported': '{name} 是图像，而此模型无法读取图像。',
  'attachment.problem.tooLarge': '{name} 太大，无法添加。',
  'attachment.problem.tooLong': '{name} 中的文本超出了模型一次能读取的量。',
  'attachment.problem.noText': '{name} 中没有可读取的文本。扫描的文档只包含页面的图像。',
  'attachment.problem.locked': '{name} 受密码保护。请存储一份不带密码的副本，然后再添加。',
  'attachment.problem.unreadable': '无法读取 {name}。文件可能已损坏。',
  'attachment.problem.tooMany': '每条消息最多可附带 {count} 个文件。',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': '打个招呼，用一句简短的话介绍一下你自己。',

  // Choosing a model: picking a folder.
  'chooser.title': '选取模型',
  'chooser.intro':
    '从下方下载一个模型，或打开这台电脑上 MLX 模型所在的文件夹。加载前可以添加适配器。',
  'chooser.chooseFolder': '选取模型文件夹',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    '从下方下载一个模型，或打开这台电脑上的 GGUF 模型文件。加载前可以添加适配器。',
  'chooser.chooseFile': '选取 GGUF 文件',
  'chooser.loadedNow': '当前已加载',
  'chooser.inMemory': '占用内存 {size}',
  'chooser.unload': '卸载',
  'chooser.connect': '连接服务器',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': '位于 {host}',
  'chooser.disconnect': '断开连接',

  // Connecting to a model on another computer.
  'connect.title': '连接服务器',
  'connect.intro':
    '与在另一台电脑上运行的模型对话：可以是共享了模型的另一个 MonstarX Studio、LM Studio、Ollama，或任何提供 OpenAI 兼容 API 的服务器。',
  'connect.found': '此网络中的服务器',
  'connect.search': '搜索网络',
  'connect.searching': '正在搜索…',
  'connect.looking': '正在查找…',
  'connect.nothingFound':
    '暂未找到任何服务器。共享了模型的 MonstarX Studio 会自动显示在这里。搜索网络可找到其他电脑上的 LM Studio 和 Ollama。',
  'connect.thisComputer': '这台电脑',
  'connect.address': '地址',
  'connect.addressPlaceholder': '192.168.1.20 或 studio.local:8090',
  'connect.key': '访问密钥',
  'connect.keyPlaceholder': '如果服务器设有密钥',
  'connect.connect': '连接',
  // Goes back from a server's models to the list of servers.
  'connect.back': '服务器列表',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{host} 上的 {server}',
  'connect.use': '使用',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI 兼容服务器',

  'connections.title': '已在此网络中共享',
  'connections.none': '没有已连接的电脑',
  'connections.one': '已连接 1 台电脑',
  'connections.many': '已连接 {count} 台电脑',
  'connections.replying': '正在生成回复',
  'connections.present': '已连接',
  'connections.activeNow': '当前活跃',
  'connections.lastSeen': '上次请求：{time}',
  'connections.computerReplying': '{computer}（正在生成回复）',
  'connections.hint': '其他电脑通过此地址和“设置”中的访问密钥连接。',
  'connections.settings': '共享设置',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': '你的模型',
  'chooser.deleteModel': '删除模型',
  'chooser.confirmDelete': '删除',
  'chooser.removeFromList': '从列表中移除',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': '下载模型',
  'download.button': '下载',
  'download.open': '打开',
  'download.resume': '继续',
  'download.retry': '重试',
  'download.cancel': '取消下载',
  // Shown while another download runs first.
  'download.waiting': '等待中',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/秒',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '剩余 {time}',
  'download.paused': '已暂停（{percent}）',
  'download.showMore': '再显示 {count} 个超出这台电脑内存的模型',
  'download.showLess': '隐藏超出内存的模型',
  // {folder} is a path such as ~/Models.
  'download.savedIn': '下载内容会存储在 {folder} 中。',
  'download.changeFolder': '更改',
  'download.changeFolderBusy': '下载完成后才能更改存储位置。',
  'download.sourceLink': '在 Hugging Face 上打开原始模型',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': '显示详细信息',
  'download.hideDetails': '隐藏详细信息',
  'download.madeBy': '开发者',
  'download.released': '发布日期',
  'download.parameters': '参数量',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}，激活 {active}',
  'download.license': '许可证',
  'download.original': '原始模型',
  // The Hugging Face repository the app downloads the files from.
  'download.files': '下载来源',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': '通用',
  'download.strength.reasoning': '推理',
  'download.strength.coding': '编程',
  'download.strength.lightweight': '轻量快速',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': '所有模型',
  'modelReview.showInFolder': '在文件夹中显示',
  'modelReview.format': '格式',
  'modelReview.architecture': '架构',
  'modelReview.size': '大小',
  'modelReview.fits': '内存充足',
  'modelReview.tightFit': '内存紧张',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': '部分在 CPU 上运行',
  'modelReview.tooLarge': '超出内存',
  'modelReview.context': '上下文',
  'modelReview.contextValue': '最多 {count} token',
  'modelReview.supports': '支持',
  'modelReview.supportsThinking': '思考',
  'modelReview.supportsImages': '图像',
  'modelReview.supportsTools': '工具',
  'modelReview.adapter': '适配器',
  'modelReview.noAdapter': '无',
  'modelReview.addAdapter': '添加适配器',
  'modelReview.removeAdapter': '移除',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind}（秩 {rank}）',
  'modelReview.adapterRank': '适配器（秩 {rank}）',
  'modelReview.adapterLayers': '{count} 层',
  'modelReview.load': '加载模型',
  'modelReview.tryAgain': '重试',
  'modelReview.engineSetup':
    '此模型需在较新版本的引擎上运行。首次加载该模型时会安装这一版本，需要几分钟，且只需进行一次。',

  // Choosing a model: while it loads.
  'modelLoading.progress': '正在将 {size} 加载到内存',
  'modelLoading.engineSetup': '正在安装此模型所需的引擎版本',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': '未知',
  'modelFormat.fullPrecision': '全精度',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit，部分层为 {others}',

  // The panel beside the chat.
  'modelPanel.label': '模型设置',
  'modelPanel.empty': '加载模型后，设置会显示在这里。',
  'modelPanel.chooseModel': '选取模型',
  'modelPanel.adapterOn': '适配器已启用',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': '加载用时 {time}',
  'modelPanel.changeModel': '更换模型',
  'modelPanel.unload': '卸载',
  'modelPanel.disconnect': '断开连接',
  'modelPanel.thinking': '思考',
  'modelPanel.thinkingHint': '让模型在回答前先推理。速度较慢，但效果通常更好。',
  'modelPanel.thinkingOn': '开启',
  'memorySaver.label': '节省内存',
  'memorySaver.compact': '减小批次',
  'memorySaver.compactHint': '减小批次可以减少临时内存占用。模型仍会完整加载，回复可能会变慢。',
  'memorySaver.hint':
    '使用 SSD，让模型只占用这么多内存。模型不变，但回复较慢。内存越多，回复越快。',
  'memorySaver.imagesHint': '图片需要 10 GB。',
  'memorySaver.draftHint': '首次使用会下载 {size}。',
  'memorySaver.dense':
    '5 GB、10 GB 和 15 GB 预设需要混合专家（MoE）模型，这类模型处理每个词时只使用部分权重。',
  'memorySaver.incompatible': '5 GB、10 GB 和 15 GB 预设需要使用未连接适配器的兼容 MLX 模型。',
  'memorySaver.draft': '正在准备草稿模型…',
  'modelPanel.thinkingOff': '关闭',
  'modelPanel.context': '上下文',
  'modelPanel.contextHint': '模型一次能看到多少对话内容。数值越大，占用内存越多。',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    '模型加载时的上下文为 {loaded} token。请重新加载，以使用更长的上下文。',
  'modelPanel.reload': '重新加载',
  'modelPanel.contextHintMemory':
    '模型一次能看到多少对话内容。每个选项都标出了相应长度的对话所占用的内存。',
  'modelPanel.contextHintOver':
    '这么长的对话大约需要 {needed}，而加载模型后这台电脑大约只剩 {spare}。长对话会变慢或中断。',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size}（超出内存）',
  'modelPanel.replyLength': '回复长度',
  'modelPanel.replyLengthHint': '单次回复的最大长度，包含思考内容。',
  'modelPanel.thinkingLimit': '思考上限',
  'modelPanel.thinkingLimitNone': '无上限',
  'modelPanel.thinkingLimitHint':
    '思考达到 {limit} 个 token 后停止，回复中至少保留 {answer} 个 token 用于回答。',
  'modelPanel.thinkingLimitHintNone': '思考可以占用全部回复长度。设置上限，可为回答留出空间。',
  'modelPanel.systemPrompt': '系统提示词',
  'modelPanel.systemPromptHint': '模型在每个对话中都会遵循的指令。',
  'modelPanel.systemPromptPlaceholder': '无',
  'modelPanel.more': '更多',
  'modelPanel.temperature': '温度',
  'modelPanel.temperatureHint': '越高越多样，越低越可预测。',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': '将选词范围限制在可能性最高的词上。设为 1 即关闭。',
  'modelPanel.reset': '还原为模型默认值',
  'modelPanel.localApi': '本地 API',
  'modelPanel.localApiIntro': '模型处于加载状态时，支持 OpenAI API 的 App 可以使用它。',
  'modelPanel.server': '服务器',
  'modelPanel.serverIntro': '此模型在另一台电脑上运行。你的消息和文件会通过网络发送给它。',
  'modelPanel.apiAddress': '地址',
  'modelPanel.copyApiAddress': '拷贝地址',
  'modelPanel.apiModel': '模型',
  'modelPanel.copyApiModel': '拷贝模型名称',
  'modelPanel.fallbackPort': '端口 {preferred} 已被占用，因此模型这次使用端口 {port}。',
  'modelPanel.engineLog': '引擎日志',
  'modelPanel.engineLogLoading': '正在加载…',
  'modelPanel.engineLogEmpty': '暂无内容。',
  'modelPanel.engineLogRefresh': '刷新',
  'modelPanel.engineLogCopy': '拷贝日志',

  // Installing the engine that runs models.
  'engineSetup.title': '配置引擎',
  'engineSetup.intro':
    'MonstarX Studio 使用 MLX 运行模型。配置过程会将 Python 和引擎下载到 App 自己的文件夹中，不会改动这台电脑上的其他任何内容。',
  'engineSetup.start': '配置引擎',
  'engineSetup.tryAgain': '重试',
  'engineSetup.useOwnPython': '使用我自己的 Python 环境',
  'engineSetup.installingTitle': '正在配置引擎',
  'engineSetup.installingIntro': '这需要几分钟，且只需进行一次。',
  'engineSetup.installingIntroShipped': '这只需片刻，且仅在首次进行。',
  'engineSetup.stepTools': '下载安装器',
  'engineSetup.stepPython': '安装 Python',
  'engineSetup.stepEngine': '安装 MLX 引擎',
  'engineSetup.stepVerify': '检查能否正常运行',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio 使用 llama.cpp 运行模型。配置过程会将适用于这台电脑显卡的版本下载到 App 自己的文件夹中，不会改动这台电脑上的其他任何内容。',
  'engineSetup.installingIntroLlama': '这需要一两分钟，且只需进行一次。',
  'engineSetup.stepDownload': '下载 llama.cpp',
  'engineSetup.stepGraphics': '检查显卡',

  // Settings.
  'settings.title': '设置',
  'settings.appearance': '外观',
  'settings.themeSystem': '跟随系统',
  'settings.themeLight': '浅色',
  'settings.themeDark': '深色',
  'settings.apiPort': '本地 API 端口',
  'settings.apiPortHint': '其他 App 可通过 {url} 访问已加载的模型。更改会在下次加载模型时生效。',
  'settings.share': '在此网络中共享',
  'settings.shareHint':
    '让此网络中的其他电脑凭访问密钥与这台电脑上加载的模型对话。macOS 可能会询问一次是否允许 MonstarX Studio 接受传入连接。',
  'settings.shareAddress': '地址',
  'settings.shareKey': '访问密钥',
  'settings.shareNewKey': '生成新密钥',
  'settings.shareKeyHint':
    '在另一台电脑上的 MonstarX Studio 或任何使用 OpenAI API 的 App 中输入此地址和密钥。生成新密钥后，所有使用旧密钥的电脑都将无法再访问。',
  'settings.shareConnected': '已连接',
  'settings.engine': '引擎',
  'settings.engineManaged': '由 App 安装并管理。',
  'settings.engineShipped': '随 App 一起提供。',
  'settings.engineCustom': '你的环境：{path}',
  'settings.engineInstalling': '正在安装…',
  'settings.engineMissing': '尚未安装。',
  'settings.engineSetUp': '配置引擎',
  'settings.engineReinstall': '重新安装',
  'settings.engineUseBuiltIn': '使用内置引擎',
  'settings.engineUseOwnPython': '使用我自己的 Python',
  'settings.engineChooseAnotherPython': '选取其他 Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': '未找到显卡：模型在 CPU 上运行。',
  'settings.engineProcessorChosen': '根据下方“显卡”中的设置，模型在 CPU 上运行。',
  'settings.engineCheckAgain': '重新检查',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': '显卡',
  'settings.graphicsHint':
    'llama.cpp 为每种显卡都提供了对应的版本。“自动”会选取这台电脑可用的最快版本。更改后会下载相应版本。',
  'settings.graphicsHintShipped': '“自动”会在有显卡时用显卡运行模型。“仅 CPU”则不使用显卡。',
  'settings.graphicsAuto': '自动',
  'settings.graphicsCpu': '仅 CPU',
  'settings.modelsFolder': '模型存储位置',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': '下载的模型会存储在 {folder} 中。',
  'settings.greeting': '模型加载后打招呼',
  'settings.greetingHint':
    '模型加载完成时会向你打招呼。这也能为它预热，让你的第一条消息很快得到回复。',
  'settings.updates': '更新',
  'settings.updatesDisabled': '从源代码运行 App 时已停用。',
  'settings.updatesAppStore': 'App Store 会让 MonstarX Studio 保持最新。',
  'settings.updatesMicrosoftStore': 'Microsoft Store 会让 MonstarX Studio 保持最新。',
  'settings.updatesLatest': '已是最新版本。',
  'settings.updatesNotChecked': '尚未检查。',
  'settings.updatesChecking': '正在检查…',
  'settings.updatesAvailable': '版本 {version} 可供下载。',
  'settings.updatesDownloading': '正在下载版本 {version}，{percent}%',
  'settings.updatesReady': '版本 {version} 已就绪，将在 App 重新启动时安装。',
  'settings.updatesCheckNow': '立即检查',
  'settings.updatesDownload': '下载',
  'settings.updatesRestart': '重新启动以更新',
  'settings.updatesTryAgain': '重试',
  'settings.updatesDownloadFromGitHub': '从 GitHub 下载',
  'settings.autoUpdate': '自动检查更新',
  'settings.autoUpdateHint': 'App 启动时以及每隔几小时，会到 GitHub 上查看是否有新版本。',
  'settings.advanced': '高级',
  'settings.menuBar': '在菜单栏中显示',
  'settings.menuBarHint':
    '在菜单栏中查看已加载的模型、它占用的内存和已连接的电脑，并可在那里卸载模型。关闭窗口后，MonstarX Studio 仍会在菜单栏中运行。',
  'settings.tray': '在系统托盘中显示',
  'settings.trayHint':
    '在系统托盘中查看已加载的模型、它占用的内存和已连接的电脑，并可在那里卸载模型。关闭窗口后，MonstarX Studio 仍会在系统托盘中运行。',
  'settings.openAtLogin': '登录时打开',
  'settings.openAtLoginHint': '登录这台电脑时启动 MonstarX Studio。',
  'settings.openAtLoginFromSource': '在已安装的 App 中可用。',
  'settings.openAtLoginApproval':
    '正在等待你的许可。请在“系统设置”的“通用” › “登录项”中开启 MonstarX Studio。',
  'settings.openLoginItems': '打开“登录项”',
  'settings.openAtLoginInSystem':
    '在“设置”的“应用” › “启动”中开启后，Windows 会在你登录时启动 MonstarX Studio。',
  'settings.openStartupApps': '打开“启动”设置',
  'settings.startInMenuBar': '在菜单栏中启动',
  'settings.startInMenuBarHint':
    '登录时，MonstarX Studio 会打开，但不显示窗口。需要时，可从菜单栏打开窗口。',
  'settings.startInTray': '在系统托盘中启动',
  'settings.startInTrayHint':
    '登录时，MonstarX Studio 会打开，但不显示窗口。需要时，可从系统托盘打开窗口。',
  'settings.startupModel': '启动时加载模型',
  'settings.startupModelHint':
    'MonstarX Studio 每次启动时，都会按保存的设置加载此模型，随时可供你、其他 App 和其他电脑使用。',
  'settings.startupModelNone': '无',
  'settings.about': '关于',
  'settings.aboutHint': '版本 {version}。免费且开源。',
  'settings.aboutOpen': '关于与免责声明',

  // About the app and its makers.
  'about.title': '关于 MonstarX Studio',
  'about.pages': '页面',
  'about.pageAbout': '关于',
  'about.pageDisclaimer': '免责声明',
  'about.version': '版本 {version}',
  'about.summary': '从电脑上的文件夹运行本地模型，可选配适配器，并提供简洁的对话窗口和本地 API。',
  'about.openSource':
    'MonstarX Studio 是一个开源项目。任何人都可以依据 {license} 许可证使用它、阅读其代码、修改并分享它。',
  'about.author': '作者',
  'about.company': '公司',
  'about.source': '源代码',
  'about.sourceValue': '开源',
  'about.viewOnGitHub': '在 GitHub 上查看',
  'about.privacy': '隐私',
  'about.privacyValue': '不收集数据',
  'about.privacyPolicy': '隐私政策',
  'about.responsibility': '仅供实验和研究使用。你须对自己运行的模型以及用它们所做的事情负责。',
  'about.readDisclaimer': '阅读免责声明',
  'about.responsibilityStore':
    '模型在你的电脑上运行，可能会出错。运行哪些模型由你自行选取，你须对如何使用它们的回复负责。',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': '仅供实验和研究使用。你须对自己运行的模型负责。',
  'disclaimerNote.link': '免责声明',
  'disclaimerNote.textStore': '模型可能会出错。请核实重要信息。',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': '拷贝代码',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': '此模型已不在原来的位置。',
  'model.issue.missing.hint': '它已被移动或删除，或者位于未连接的磁盘上。',
  'model.issue.notAFolder.message': '这不是文件夹。',
  'model.issue.notAFolder.hint': '请选取存放模型文件的文件夹。',
  'model.issue.isAdapter.message': '此文件夹是适配器，不是模型。',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint': '请先选取它所适用的模型，再通过“{button}”添加此文件夹。',
  'model.issue.noConfig.message': '此文件夹中没有可读取的 config.json。',
  'model.issue.noConfig.hint': '模型文件夹中需要有 config.json，与权重文件放在一起。',
  'model.issue.unsupportedArchitecture.message': '已安装的引擎暂时无法运行“{architecture}”架构。',
  'model.issue.unsupportedArchitecture.hint': '较新的引擎可能支持。请在“设置”中检查更新。',
  'model.issue.gguf.message': 'GGUF 模型暂时无法在 Mac 上运行。',
  'model.issue.gguf.hint':
    '它们可以在 Windows 版 MonstarX Studio 中运行。在 Mac 上，请选取 MLX 模型。',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': '这不是 GGUF 模型。',
  'model.issue.notGguf.hint': '{reason} 请选取 .gguf 文件。',
  'model.issue.chooseGguf.hint': '请选取该模型的 .gguf 文件。',
  'model.issue.ggufFolder.message': '此文件夹中包含 GGUF 文件。请改为打开其中一个文件。',
  'model.issue.ggufIsAdapter.message': '此文件是适配器，不是模型。',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint': '请先选取它所适用的模型，再通过“{button}”添加此文件。',
  'model.issue.ggufIsProjector.message': '此文件是模型中处理图像的部分，不是模型本身。',
  'model.issue.ggufIsProjector.hint':
    '请选取该模型的主 .gguf 文件。App 会在它旁边找到此文件，并用它处理图像。',
  'model.issue.ggufNotFirstPart.message': '这是拆分为多个文件的模型中的一部分。',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': '请选取第一部分：{file}。',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': '此模型缺少一部分：{file}。',
  'model.issue.ggufPartMissing.hint':
    '此模型拆分为 {parts} 个文件。请将它们全部放在同一个文件夹中。',
  'model.issue.mlxNeedsMac.message': '这是 MLX 模型，只能在 Mac 上运行。',
  'model.issue.mlxNeedsMac.hint': '请下载该模型的 GGUF 版本，然后选取其 .gguf 文件。',
  'model.issue.noWeights.message': '此文件夹中没有模型权重。',
  'model.issue.noWeights.hint': '请选取包含 .safetensors 文件和 config.json 的文件夹。',
  'model.issue.pytorch.message': '这是 PyTorch 模型，不是转换后的 MLX 模型。',
  'model.issue.pytorch.hint': '请使用 mlx_lm.convert 转换，或下载该模型的 MLX 版本。',
  'model.issue.unreadableWeights.message': '无法读取 {file}。',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} 下载可能不完整。',
  'model.issue.memoryTight.message':
    '此模型需要占用这台电脑的大部分 GPU 内存（{size} / {limit}）。',
  'model.issue.memoryTight.hint': '加载前请关闭其他 App，并保持较短的上下文。',
  'model.issue.memoryTooLarge.message': '此模型超出了这台电脑的 GPU 内存（{size} / {limit}）。',
  'model.issue.memoryTooLarge.hint': '它会运行得非常慢，或者无法加载。改用更小的量化版本会更合适。',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    '此模型需要占用这台电脑的大部分内存（{size} / {limit}）。',
  'model.issue.memoryTooLargeSystem.message': '此模型超出了这台电脑的内存（{size} / {limit}）。',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message': '此模型超出了显卡的显存（{size} / {limit}）。',
  'model.issue.memoryPartial.hint':
    '其中一部分会在 CPU 上运行，速度较慢。更小的量化版本运行得更快。',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': '这是 PyTorch（PEFT）适配器，不是 MLX 适配器。',
  'adapter.issue.pytorch.hint': 'MLX 模型需要使用 mlx-lm 训练或转换的适配器。',
  'adapter.issue.notAnAdapter.message': '此文件夹不是 MLX 适配器。',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': '适配器文件夹中应包含 {weights} 和 {config}。',
  'adapter.issue.unreadable': '无法读取适配器。',
  'adapter.issue.wrongModel.message': '此适配器是为其他模型制作的，不适用于 {model}。',
  'adapter.issue.wrongModel.hint': '它修改的 {total} 个层中，有 {missing} 个在此模型中不存在。',
  'adapter.issue.notGgufAdapter.message': '此文件不是 GGUF 适配器。',
  'adapter.issue.notGgufAdapter.hint':
    'GGUF 模型需要已转换为 GGUF 格式的 LoRA 适配器，例如使用 convert_lora_to_gguf.py 转换的适配器。',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    '它是为 {adapter} 架构制作的，而此模型采用的是 {model} 架构。',
  'adapter.issue.wrongSize.message': '此适配器与 {model} 不匹配。',
  'adapter.issue.wrongSize.hint': '它修改的 {total} 个层中，有 {different} 个在此模型中大小不同。',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': '无法安装引擎。',
  'environment.error.installFailed.hint': '请检查互联网连接，然后重试。',
  'environment.error.customPython.message': '你选取的 Python 环境无法运行 MLX 模型。',
  'environment.error.customPython.hint': '请在其中安装 mlx-lm，或在“设置”中切换回内置引擎。',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': '引擎尚未配置。',
  'engine.error.notSetUp.hint': '请先完成引擎配置，然后重新加载模型。',
  'engine.error.noFreePort': '这台电脑上没有找到可用的网络端口。',
  'engine.error.portTaken.message': '加载模型期间，另一个 App 开始使用端口 {port}。',
  'engine.error.portTaken.hint': '请重新加载模型，或在“设置”中选取其他端口。',
  'engine.error.unsupportedArchitecture.message': '引擎无法运行“{architecture}”架构。',
  'engine.error.unsupportedArchitecture.hint': '较新的引擎可能支持。请在“设置”中检查更新。',
  'engine.error.outOfMemory.message': '加载模型时，这台电脑的内存已耗尽。',
  'engine.error.outOfMemory.hint': '请关闭其他 App 后重试，或使用更小的模型。',
  'engine.error.missingFiles.message': '模型文件夹缺少文件。',
  'engine.error.missingFiles.hint': '请确认下载已完成，然后重新选取该文件夹。',
  'engine.error.unreadableModel.message': '引擎无法读取此模型。',
  'engine.error.unreadableModel.hint': '它转换时采用的布局或针对的引擎版本，是此引擎无法识别的。',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': '此模型旁边用于图像的文件与它不匹配。',
  'engine.error.projector.hint':
    '请将模型文件夹中的 mmproj 文件替换为专为此模型制作的文件，或者删除它，以不带图像功能的方式加载模型。',
  'engine.error.adapter.message': '适配器与此模型不匹配。',
  'engine.error.adapter.hint': '请选取为此模型制作的适配器。',
  'engine.error.loadFailed.message': '无法加载模型。',
  'engine.error.loadFailed.hint': '详细信息中显示了引擎报告的内容。',
  'engine.error.notAnswering.message': '引擎已加载模型，但没有开始响应。',
  'engine.error.notAnswering.hint': '请重新加载模型。如果问题反复出现，请在“设置”中尝试其他端口。',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': '引擎因内存耗尽而停止。',
  'engine.error.crashedOutOfMemory.hint': '请缩短上下文后重新加载模型，或关闭其他 App。',
  'engine.error.crashed.message': '引擎意外停止。',
  'engine.error.crashed.hint': '请重新加载模型以继续。',

  // Why a reply could not be written.
  'chat.error.noModel.message': '未加载模型。',
  'chat.error.noModel.hint': '请先加载模型。',
  'chat.error.overContextLimit':
    '此对话需要 {needed} 个 token，但上下文上限为 {limit} 个。请开始新对话、缩短消息或调高上下文上限。',
  'chat.error.noAnswer.message': '引擎未能生成回复。',
  'chat.error.noAnswer.hint': '详细信息中显示了它报告的内容。',
  'chat.error.notResponding.message': '引擎已停止响应。',
  'chat.error.notResponding.hint': '请重新加载模型以继续。',

  // Why an update failed.
  'updates.error.checkFailed.message': '无法检查更新。',
  'updates.error.checkFailed.hint': '请检查互联网连接，然后重试。',
  'updates.error.installFailed.message': '无法安装更新。',
  'updates.error.installFailed.hint': '你可以改为从 GitHub 下载新版本。',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': '下载已中断。',
  'library.error.network.hint': '请检查互联网连接，然后点按“重试”。下载会从中断处继续。',
  'library.error.damaged.message': '有一个下载的文件已损坏。',
  'library.error.damaged.hint': '请点按“重试”重新下载。',
  'library.error.unavailable.message': 'Hugging Face 已不再提供此模型。',
  'library.error.unavailable.hint': '它可能已被移动或设为私有。较新版本的 App 可能会重新列出它。',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': '可用空间不足。',
  'library.error.diskFull.hint':
    '此下载还需要 {size}，而可用空间为 {free}。请腾出空间或选取其他模型存储位置，然后点按“重试”。',
  'library.error.diskFullNow.hint': '下载过程中磁盘已满。请腾出空间，然后点按“重试”。',
  'library.error.folder.message': '无法写入模型存储位置。',
  'library.error.folder.hint': '请选取其他模型存储位置，然后点按“重试”。',
  // {folder} is the full path of a folder.
  'library.error.exists.message': '模型存储位置中已有同名文件夹。',
  'library.error.exists.hint': '请移动 {folder} 或将其重命名，然后点按“重试”。',
  'library.error.notInFolder': '此处只能删除模型存储位置中的模型。',
  'library.error.inUse': '此模型已加载。请先将其卸载，然后再删除。',
  'library.error.busy': '请等待下载完成后，再更改模型存储位置。',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': '请输入地址，例如 192.168.1.20 或 studio.local:8090。',
  'network.error.unreachable':
    '{address} 没有响应。请检查地址，并确认另一台电脑已开机、已连接到此网络，并且正在共享模型。',
  'network.error.keyNeeded': '此服务器需要访问密钥。',
  'network.error.keyRefused': '服务器未接受该访问密钥。',
  'network.error.notModelServer': '{address} 有响应，但它不是模型服务器。',
  'network.error.noModels': '此服务器没有可用于对话的模型。',
  'network.error.modelGone': '服务器已不再提供该模型。',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} 已停止响应。',
  'network.error.lostHint': '请确认另一台电脑已开机并连接到此网络，然后重试。',
  'network.error.shareFailed': '无法在端口 {port} 上开始共享。',
  'network.error.shareFailedHint':
    '可能有其他 App 正在使用该端口。请退出该 App，然后关闭共享再重新打开。',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': '该文件夹不是在此 App 中选取的。',

  // The system file dialogs.
  'dialog.choosePython.title': '选取 Python 解释器',
  'dialog.choosePython.message': '请选取已安装 mlx-lm 的环境中的 python 文件。',
  'dialog.choosePython.button': '使用此 Python',
  'dialog.chooseModel.title': '选取模型文件夹',
  'dialog.chooseModel.button': '选取模型',
  'dialog.chooseGguf.title': '选取 GGUF 模型文件',
  'dialog.chooseAdapter.title': '选取适配器文件夹',
  'dialog.chooseGgufAdapter.title': '选取 GGUF 适配器文件',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF 模型',
  'dialog.chooseAdapter.button': '选取适配器',
  'dialog.chooseModelsFolder.title': '选取已下载模型的存储位置',
  'dialog.chooseModelsFolder.button': '使用此文件夹',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': '关于 {app}',
  'menu.app.settings': '设置…',
  'menu.app.services': '服务',
  'menu.app.hide': '隐藏 {app}',
  'menu.app.hideOthers': '隐藏其他',
  'menu.app.showAll': '全部显示',
  'menu.app.quit': '退出 {app}',
  'menu.file.title': '文件',
  'menu.file.newChat': '新建对话',
  'menu.file.openModel': '打开模型…',
  'menu.file.closeWindow': '关闭窗口',
  'menu.edit.title': '编辑',
  'menu.edit.undo': '撤销',
  'menu.edit.redo': '重做',
  'menu.edit.cut': '剪切',
  'menu.edit.copy': '拷贝',
  'menu.edit.paste': '粘贴',
  'menu.edit.selectAll': '全选',
  'menu.view.title': '显示',
  'menu.view.toggleSidebar': '显示/隐藏边栏',
  'menu.view.toggleModelPanel': '显示/隐藏模型面板',
  'menu.view.actualSize': '实际大小',
  'menu.view.zoomIn': '放大',
  'menu.view.zoomOut': '缩小',
  'menu.view.toggleFullScreen': '进入/退出全屏幕',
  'menu.window.title': '窗口',
  'menu.window.minimize': '最小化',
  'menu.window.zoom': '缩放',
  'menu.window.bringAllToFront': '前置全部窗口',
  'menu.help.title': '帮助',
  'menu.help.disclaimer': '免责声明',
  'menu.help.github': 'GitHub 上的 {app}',
  'menu.help.reportProblem': '报告问题',

  'tray.unload': '卸载模型',
  'tray.stopLoading': '停止加载',
  'tray.load': '加载模型',
  'tray.noModels': '还没有模型',
  'tray.allModels': '所有模型…',
  'tray.share': '在此网络中共享',
  'tray.open': '打开 {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': '最低',
  'reasoning.effort.low': '低',
  'reasoning.effort.medium': '中',
  'reasoning.effort.high': '高',
  'reasoning.effort.xhigh': '超高',
  'reasoning.effort.max': '最高',

  // Chats in which the model works as an agent.
  'agent.pill': '智能体',
  'agent.menuTitle': '把工作交给模型',
  'agent.menuBody':
    '在你选取的文件夹中，模型可以读取、写入和整理文件，运行命令，并使用你的连接器。',
  'agent.chooseFolder': '选取文件夹…',
  'agent.newFolder': '从空文件夹开始',
  'agent.recentFolders': '最近使用的文件夹',
  'agent.connectors': '连接器…',
  'agent.turnOff': '关闭',
  'agent.noTools': '{model} 无法使用工具，因此不能作为智能体工作。请选取支持工具的模型。',
  'agent.mode.label': '智能体何时询问',
  'agent.mode.ask': '先询问',
  'agent.mode.askHint': '每项更改和每条命令都会先显示给你，经你允许后才会执行。',
  'agent.mode.auto': '自主工作',
  'agent.mode.autoHint':
    '在此文件夹中更改文件和运行命令时不会询问。如果操作超出这个范围，则会先询问。',
  'agent.mode.autoHintCommands': '更改此文件夹中的文件时不会询问。每次运行命令前都会询问。',
  'agent.empty.title': '要做些什么？',
  'agent.empty.body': '{model} 在“{folder}”中工作。你可以看到每一步，并能撤销它所做的更改。',
  'agent.empty.context': '此模型目前的上下文为 {count} 个 token。上下文越大，智能体的效果越好。',
  'agent.empty.raise': '改为 {count}',
  'agent.sentTo': '它在文件夹中读取的内容会发送到 {place}，此模型就在那里运行。',
  'agent.placeholder': '描述你的任务',
  'agent.contextHint':
    '已使用 {used}/{limit} 个 token。对话超出上下文时，较早的部分会被压缩为摘要。',
  'agent.step.read': '读取',
  'agent.step.list': '列出',
  'agent.step.search': '搜索',
  'agent.step.write': '写入',
  'agent.step.edit': '编辑',
  'agent.step.move': '移动',
  'agent.step.delete': '删除',
  'agent.step.folder': '新建文件夹',
  'agent.step.sum': '计算',
  'agent.step.command': '运行',
  'agent.status.preparing': '正在编写',
  'agent.status.asking': '等待你确认',
  'agent.status.running': '正在运行',
  'agent.status.done': '已完成',
  'agent.status.failed': '失败',
  'agent.status.refused': '未获允许',
  'agent.status.stopped': '已停止',
  'agent.step.noOutput': '无输出',
  'agent.step.notShown': '内容未显示：它不是文本，或者太大。',
  'agent.writing': '正在编写下一步，{count} 个 token',
  'agent.compacted': '为腾出空间，此对话较早的部分已压缩为摘要。',
  'agent.ask.change': '允许这项更改吗？',
  'agent.ask.command': '运行这条命令吗？',
  'agent.ask.connector': '使用 {connector} 吗？',
  'agent.ask.reachFolder': '这条命令只能更改此文件夹中的文件，且无法访问互联网。',
  'agent.ask.reachInternet': '这条命令会使用互联网，且只能更改此文件夹中的文件。',
  'agent.ask.reachAll': '这条命令可以访问你在这台电脑上能访问的一切内容。',
  'agent.ask.gitHook': 'Git 会自行运行此文件，例如在你提交时。只有清楚它的作用时才允许。',
  'agent.ask.allow': '允许',
  'agent.ask.always': '在此对话中始终允许',
  'agent.ask.alwaysChanges': '在此对话接下来的过程中，允许对此文件夹中文件的所有更改',
  'agent.ask.alwaysCommands': '在此对话接下来的过程中，允许所有访问范围不超过这条命令的命令',
  'agent.ask.alwaysThis': '在此对话接下来的过程中，仅允许与此完全相同的操作',
  'agent.ask.alwaysTool': '在此对话接下来的过程中，无论要求它做什么，都允许使用此工具',
  'agent.ask.no': '不允许',
  'agent.changed': '已更改的文件：{count}',
  'agent.undo': '撤销',
  'agent.undone': '更改已撤销',
  'agent.undoSkipped': '以下文件后来又有改动，因此保持原样：{files}',
  'agent.replaced.trash': '之前的内容已移到废纸篓：{name}',
  'agent.replaced.recycleBin': '之前的内容已移到回收站：{name}',
  'agent.replaced.folder': '之前的内容现在位于文件夹 {name}',
  'agent.undoPartial': '部分文件无法保留副本，因此不能撤销所有更改。',
  'agent.undoFirst': '请先撤销这条回复所做的更改，或者写一条新消息。',
  'agent.notify.asking': '智能体需要你的许可',
  'agent.notify.done': '智能体已完成工作',
  'agent.error.folderTooWide':
    '智能体无法在此文件夹中工作，因为其中包含系统文件、密钥或你的全部文件。请选取一个只包含智能体所需内容的文件夹。',
  'agent.error.folderGone': '此文件夹已不存在：{folder}',
  'agent.error.busy': '智能体仍在此对话中工作。',
  'agent.error.nothingToUndo': '没有可撤销的内容了。',
  'agent.undoneFolder': '已撤销的更改 {time}',
  'agent.error.ended': '智能体意外停止。请发送消息以继续。',
  'dialog.chooseAgentFolder.title': '选取供智能体工作的文件夹',
  'dialog.startProgram.title': '要为智能体启动此程序吗？',
  'dialog.startProgram.body':
    '每当智能体工作时，它都会启动，并且可以在这台电脑上执行你能执行的任何操作。请仅在你知道它是什么时继续。',
  'dialog.startProgram.button': '启动',
  'connectors.title': '连接器',
  'connectors.hint':
    '为智能体提供更多工具的服务和程序，例如你的笔记、日历或代码托管平台。支持 MCP（Model Context Protocol）的服务和程序都可以使用。',
  'connectors.add': '添加…',
  'connectors.tools': '工具：{count}',
  'connectors.connecting': '正在连接…',
  'connectors.needsSignIn': '需要你登录。',
  'connectors.signIn': '登录…',
  'connectors.finishInBrowser': '请在浏览器中完成登录。',
  'connectors.check': '重新检查',
  'connectors.edit': '编辑 {name}',
  'connectors.remove': '移除',
  'connectors.addTitle': '添加连接器',
  'connectors.editTitle': '编辑连接器',
  'connectors.name': '名称',
  'connectors.kind': '类型',
  'connectors.web': '网络服务',
  'connectors.program': '这台电脑上的程序',
  'connectors.address': '地址',
  'connectors.command': '命令',
  'connectors.commandHint': '与你在终端中输入的内容相同。',
  'connectors.keys': '密钥',
  'connectors.keysHintWeb':
    '仅在服务要求时填写，会作为标头发送。如果服务有自己的登录方式，则会改为在浏览器中打开。密钥会加密存储。',
  'connectors.keysHintProgram': '仅在程序要求时填写，会作为环境变量传给程序。密钥会加密存储。',
  'connectors.addKey': '添加密钥',
  'connectors.keyName': '密钥名称',
  'connectors.keyValue': '值',
  'connectors.keySaved': '已存储',
  'connectors.removeKey': '移除 {name}',
  'connectors.trustWeb': '智能体可以将它读取的内容发送给此服务。请仅添加你信任的服务。',
  'connectors.trustProgram': '此程序可以在这台电脑上执行你能执行的任何操作。请仅添加你信任的程序。',
  'connectors.save': '存储',
  'connectors.error.name': '请输入连接器的名称。',
  'connectors.error.address': '请输入以 https:// 开头的完整地址。',
  'connectors.error.program': '请输入用于启动程序的命令。',
  'connectors.error.secret': '无法使用“{name}”。请检查其名称和值中是否有空格或换行符。',
  'connectors.error.timeout': '未能及时响应。',
}
