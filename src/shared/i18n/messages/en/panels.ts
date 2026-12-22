/**
 * Text for the screens around the chat: choosing a model, the model panel,
 * engine setup, Settings and About.
 */

export const panels = {
  'router.review': 'Review with other model',
  'router.reviewPrompt': 'Review this answer. Identify any errors and suggest improvements.',
  'router.needKey': 'Connect your OpenRouter API key',
  'router.getKey': 'Get an API key',
  'router.notice':
    'Your prompts and attachments go to OpenRouter and its provider. Your OpenRouter rates apply.',
  'router.search': 'Search by model or provider',
  'router.free': 'Free',
  'router.noMatches': 'No models match these filters.',
  'router.compare': 'Compare with local model',
  'router.chooseLocal': 'Load a local model to compare.',
  'router.loadLocal': 'Load {model} to resume this comparison.',
  'router.pairedHint':
    'Both models answer each prompt. On follow-ups, each sees only its own previous answers.',
  'router.follow': 'Continue with this model',
  'router.context': '{count} context tokens',
  'router.rates': '{input} input · {output} output per 1M tokens',
  'router.catalogError': 'OpenRouter could not list your models.',
  'router.keyStorage': 'Secure key storage is unavailable on this computer.',
  'router.unavailable': 'This model is no longer available to this key.',
  'router.interrupted': 'The provider interrupted the reply.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Choose a model',
  'chooser.intro':
    'Download one below, or open the folder of an MLX model on this computer. You can add an adapter before it loads.',
  'chooser.chooseFolder': 'Choose model folder',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Download one below, or open a GGUF model file on this computer. You can add an adapter before it loads.',
  'chooser.chooseFile': 'Choose GGUF file',
  'chooser.loadedNow': 'Loaded now',
  'chooser.inMemory': '{size} in memory',
  'chooser.unload': 'Unload',
  'chooser.connect': 'Connect to a server',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'On {host}',
  'chooser.disconnect': 'Disconnect',

  // Connecting to a model on another computer.
  'connect.title': 'Connect to a server',
  'connect.intro':
    'Chat with a model that runs on another computer: another MonstarX Studio that shares its model, LM Studio, Ollama or any server with an OpenAI-compatible API.',
  'connect.found': 'On this network',
  'connect.search': 'Search the network',
  'connect.searching': 'Searching…',
  'connect.looking': 'Looking…',
  'connect.nothingFound':
    'Nothing found yet. Copies of MonstarX Studio that share a model appear here by themselves. Search the network to find LM Studio and Ollama on other computers.',
  'connect.thisComputer': 'This computer',
  'connect.address': 'Address',
  'connect.addressPlaceholder': '192.168.1.20 or studio.local:8090',
  'connect.key': 'Access key',
  'connect.keyPlaceholder': 'If the server has one',
  'connect.connect': 'Connect',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servers',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} on {host}',
  'connect.use': 'Use',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-compatible server',

  // Who uses the model this computer shares, in the title bar, Settings and
  // the menu bar. Another MonstarX Studio gives its computer's name; other
  // apps are shown by their computer's address.
  'connections.title': 'Shared on this network',
  'connections.none': 'No computers connected',
  'connections.one': '1 computer connected',
  // {count} is 2 or more. Where a plural would need agreement, word it to suit
  // any number, for example as "Computers connected: {count}".
  'connections.many': '{count} computers connected',
  'connections.replying': 'Writing a reply',
  'connections.present': 'Connected',
  'connections.activeNow': 'Active now',
  // {time} is a time in the app's language, such as "3 minutes ago".
  'connections.lastSeen': 'Last request {time}',
  // In the menu bar's list of computers; {computer} is a name or an address.
  'connections.computerReplying': '{computer} (writing a reply)',
  'connections.hint': 'Other computers connect with this address and the access key in Settings.',
  'connections.settings': 'Sharing settings',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Your models',
  'chooser.deleteModel': 'Delete model',
  'chooser.confirmDelete': 'Delete',
  'chooser.removeFromList': 'Remove from list',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Download a model',
  'download.button': 'Download',
  'download.open': 'Open',
  'download.resume': 'Resume',
  'download.retry': 'Retry',
  'download.cancel': 'Cancel download',
  // Shown while another download runs first.
  'download.waiting': 'Waiting',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} left',
  'download.paused': 'Paused at {percent}',
  // {count} is how many models are hidden.
  'download.showMore': 'Show the models that need more memory than this computer has ({count})',
  'download.showLess': 'Hide the models that need more memory',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Downloads are saved in {folder}.',
  'download.changeFolder': 'Change',
  'download.changeFolderBusy': 'The folder can change once downloads finish.',
  'download.sourceLink': 'Open the original model on Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Show details',
  'download.hideDetails': 'Hide details',
  'download.madeBy': 'Made by',
  'download.released': 'Released',
  'download.parameters': 'Parameters',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} active',
  'download.license': 'License',
  'download.original': 'Original model',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Downloads from',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Everyday',
  'download.strength.reasoning': 'Reasoning',
  'download.strength.coding': 'Coding',
  'download.strength.lightweight': 'Small and fast',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'All models',
  'modelReview.showInFolder': 'Show in folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architecture',
  'modelReview.size': 'Size',
  'modelReview.fits': 'Fits in memory',
  'modelReview.tightFit': 'Tight fit in memory',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Partly on the processor',
  'modelReview.tooLarge': 'Larger than memory',
  'modelReview.context': 'Context',
  'modelReview.contextValue': 'Up to {count} tokens',
  'modelReview.supports': 'Supports',
  'modelReview.supportsThinking': 'Thinking',
  'modelReview.supportsImages': 'Images',
  'modelReview.supportsTools': 'Tools',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'None',
  'modelReview.addAdapter': 'Add adapter',
  'modelReview.removeAdapter': 'Remove',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rank {rank}',
  'modelReview.adapterRank': 'Adapter rank {rank}',
  'modelReview.adapterLayers': '{count} layers',
  'modelReview.load': 'Load model',
  'modelReview.tryAgain': 'Try again',
  'modelReview.engineSetup':
    'This model runs on a newer engine version. It is installed the first time the model loads, which takes a few minutes once.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Loading {size} into memory',
  'modelLoading.engineSetup': 'Installing the engine version this model needs',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Unknown',
  'modelFormat.fullPrecision': 'full precision',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, some layers {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Model settings',
  'modelPanel.empty': 'Settings appear here once a model is loaded.',
  'modelPanel.chooseModel': 'Choose model',
  'modelPanel.adapterOn': 'Adapter on',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'loaded in {time}',
  'modelPanel.changeModel': 'Change model',
  'modelPanel.unload': 'Unload',
  'modelPanel.disconnect': 'Disconnect',
  'modelPanel.thinking': 'Thinking',
  'modelPanel.thinkingHint': 'Lets the model reason before it answers. Slower, often better.',
  'modelPanel.thinkingOn': 'On',
  'memorySaver.label': 'Memory Saver',
  'memorySaver.compact': 'Smaller batches',
  'memorySaver.compactHint':
    'Smaller batches use less temporary memory. The full model stays loaded and replies may take longer.',
  'memorySaver.hint':
    'Uses your SSD so the model takes this much memory. It is the same model with slower replies. More memory makes it faster.',
  'memorySaver.imagesHint': 'Images need 10 GB.',
  'memorySaver.draftHint': 'First use downloads {size}.',
  'memorySaver.dense':
    'The 5 GB, 10 GB and 15 GB presets need a mixture-of-experts model, which uses only part of its weights for each word.',
  'memorySaver.incompatible':
    'The 5 GB, 10 GB and 15 GB presets require a compatible MLX model without an adapter.',
  'memorySaver.draft': 'Preparing the draft model…',
  'modelPanel.thinkingOff': 'Off',
  'modelPanel.context': 'Context',
  'modelPanel.contextHint': 'How much of the chat the model sees at once. More uses more memory.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'The model was loaded with {loaded} tokens. Reload it to use the longer context.',
  'modelPanel.reload': 'Reload',
  'modelPanel.contextHintMemory':
    'How much of the chat the model sees at once. Each size shows the memory a chat that long uses.',
  'modelPanel.contextHintOver':
    'A chat this long needs about {needed}, and this computer has about {spare} left with the model loaded. Long chats will slow down or stop.',
  'modelPanel.tokens': '{count} tokens',
  'modelPanel.overMemory': '{size} (over memory)',
  'modelPanel.replyLength': 'Reply length',
  'modelPanel.replyLengthHint': 'The longest one reply can be, thinking included.',
  // A cap on thinking, taken out of the reply length so the answer keeps room.
  'modelPanel.thinkingLimit': 'Thinking limit',
  'modelPanel.thinkingLimitNone': 'No limit',
  // {limit} and {answer} are token counts such as "2k" and "6k".
  'modelPanel.thinkingLimitHint':
    'Thinking stops after {limit} tokens, leaving at least {answer} tokens of the reply for the answer.',
  'modelPanel.thinkingLimitHintNone':
    'Thinking can use the whole reply. Set a limit to keep room for the answer.',
  'modelPanel.systemPrompt': 'System prompt',
  'modelPanel.systemPromptHint': 'Instructions the model follows in every chat.',
  'modelPanel.systemPromptPlaceholder': 'None',
  'modelPanel.more': 'More',
  'modelPanel.temperature': 'Temperature',
  'modelPanel.temperatureHint': 'Higher is more varied. Lower is more predictable.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Limits word choices to the most likely ones. 1 turns it off.',
  'modelPanel.reset': "Reset to the model's defaults",
  'modelPanel.localApi': 'Local API',
  'modelPanel.localApiIntro':
    'Apps that speak the OpenAI API can use this model while it is loaded.',
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'This model runs on another computer. Your messages and files go to it over the network.',
  'modelPanel.apiAddress': 'Address',
  'modelPanel.copyApiAddress': 'Copy address',
  'modelPanel.apiModel': 'Model',
  'modelPanel.copyApiModel': 'Copy model',
  'modelPanel.fallbackPort':
    'Port {preferred} was in use, so the model is on port {port} this time.',
  'modelPanel.engineLog': 'Engine log',
  'modelPanel.engineLogLoading': 'Loading…',
  'modelPanel.engineLogEmpty': 'Nothing yet.',
  'modelPanel.engineLogRefresh': 'Refresh',
  'modelPanel.engineLogCopy': 'Copy log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Set up the engine',
  'engineSetup.intro':
    "MonstarX Studio runs models with MLX. Setup downloads Python and the engine into the app's own folder. Nothing else on this computer changes.",
  'engineSetup.start': 'Set up engine',
  'engineSetup.tryAgain': 'Try again',
  'engineSetup.useOwnPython': 'Use my own Python environment',
  'engineSetup.installingTitle': 'Setting up the engine',
  'engineSetup.installingIntro': 'This takes a few minutes and happens once.',
  // In a copy from an app store, which ships its engine and only checks it, the first time.
  'engineSetup.installingIntroShipped': 'This takes a moment, the first time only.',
  'engineSetup.stepTools': 'Download the installer',
  'engineSetup.stepPython': 'Install Python',
  'engineSetup.stepEngine': 'Install the MLX engine',
  'engineSetup.stepVerify': 'Check that it works',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    "MonstarX Studio runs models with llama.cpp. Setup downloads the build for this computer's graphics card into the app's own folder. Nothing else on this computer changes.",
  'engineSetup.installingIntroLlama': 'This takes a minute or two and happens once.',
  'engineSetup.stepDownload': 'Download llama.cpp',
  'engineSetup.stepGraphics': 'Check the graphics card',

  // Settings.
  'settings.title': 'Settings',
  'settings.appearance': 'Appearance',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Light',
  'settings.themeDark': 'Dark',
  'settings.apiPort': 'Local API port',
  'settings.apiPortHint':
    'Other apps reach a loaded model at {url}. A change applies the next time a model loads.',
  'settings.share': 'Share on this network',
  'settings.shareHint':
    'Lets other computers on this network chat with the model loaded here, with the access key. macOS may ask once whether MonstarX Studio can accept incoming connections.',
  'settings.shareAddress': 'Address',
  'settings.shareKey': 'Access key',
  'settings.shareNewKey': 'New key',
  'settings.shareKeyHint':
    'Enter the address and key in MonstarX Studio on the other computer, or in any app that uses the OpenAI API. A new key locks out every computer that had the old one.',
  'settings.shareConnected': 'Connected',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Installed and managed by the app.',
  // In a copy from an app store, whose engine ships inside the app.
  'settings.engineShipped': 'Comes with the app.',
  'settings.engineCustom': 'Your environment: {path}',
  'settings.engineInstalling': 'Installing…',
  'settings.engineMissing': 'Not installed yet.',
  'settings.engineSetUp': 'Set up engine',
  'settings.engineReinstall': 'Reinstall',
  'settings.engineUseBuiltIn': 'Use the built-in engine',
  'settings.engineUseOwnPython': 'Use my own Python',
  'settings.engineChooseAnotherPython': 'Choose another Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'No graphics card found: models run on the processor.',
  // The same, when Graphics below is set to the processor alone.
  'settings.engineProcessorChosen': 'Models run on the processor, as Graphics is set below.',
  // In a store build, which ships its engine: check again which graphics cards it can use.
  'settings.engineCheckAgain': 'Check again',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Graphics',
  'settings.graphicsHint':
    'llama.cpp has a build for each kind of graphics card. Automatic picks the fastest one this computer can use. A change downloads that build.',
  // The same, in a store build, which ships one build that uses the graphics card or the processor.
  'settings.graphicsHintShipped':
    'Automatic runs models on the graphics card when there is one. Processor only keeps them off it.',
  'settings.graphicsAuto': 'Automatic',
  'settings.graphicsCpu': 'Processor only',
  'settings.modelsFolder': 'Models folder',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Downloaded models are saved in {folder}.',
  'settings.greeting': 'Say hello when a model loads',
  'settings.greetingHint':
    'The model greets you as it finishes loading. That also warms it up, so your first message gets a quick answer.',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': 'Off while the app runs from source.',
  // A copy installed from a store, which updates it. The store names are not translated.
  'settings.updatesAppStore': 'The App Store keeps MonstarX Studio up to date.',
  'settings.updatesMicrosoftStore': 'The Microsoft Store keeps MonstarX Studio up to date.',
  'settings.updatesLatest': 'You have the latest version.',
  'settings.updatesNotChecked': 'Not checked yet.',
  'settings.updatesChecking': 'Checking…',
  'settings.updatesAvailable': 'Version {version} is available to download.',
  'settings.updatesDownloading': 'Downloading version {version}, {percent}%',
  'settings.updatesReady': 'Version {version} is ready. It installs when the app restarts.',
  'settings.updatesCheckNow': 'Check now',
  'settings.updatesDownload': 'Download',
  'settings.updatesRestart': 'Restart to update',
  'settings.updatesTryAgain': 'Try again',
  'settings.updatesDownloadFromGitHub': 'Download from GitHub',
  'settings.autoUpdate': 'Check for updates automatically',
  'settings.autoUpdateHint':
    'Looks on GitHub for a new version when the app starts and every few hours.',
  // Settings for running the app as a server in the background.
  'settings.advanced': 'Advanced',
  'settings.menuBar': 'Show in the menu bar',
  'settings.menuBarHint':
    'See the loaded model, the memory it uses and who is connected, and unload it, from the menu bar. Closing the window keeps MonstarX Studio running there.',
  // The system tray is the place by the clock on Windows.
  'settings.tray': 'Show in the system tray',
  'settings.trayHint':
    'See the loaded model, the memory it uses and who is connected, and unload it, from the system tray. Closing the window keeps MonstarX Studio running there.',
  'settings.openAtLogin': 'Open at login',
  'settings.openAtLoginHint': 'Starts MonstarX Studio when you log in to this computer.',
  'settings.openAtLoginFromSource': 'Available in the installed app.',
  'settings.openAtLoginApproval':
    'Waiting for your permission. Turn MonstarX Studio on in System Settings, under General › Login Items.',
  'settings.openLoginItems': 'Open Login Items',
  // A Microsoft Store copy, which Windows Settings starts at login. "Apps › Startup" is the
  // place in Windows Settings, named as Windows names it in the user's language.
  'settings.openAtLoginInSystem':
    'Windows starts MonstarX Studio when you log in once you turn it on in Settings, under Apps › Startup.',
  'settings.openStartupApps': 'Open Startup Settings',
  'settings.startInMenuBar': 'Start in the menu bar',
  'settings.startInMenuBarHint':
    'At login, MonstarX Studio opens without a window. Open the window from the menu bar when you need it.',
  'settings.startInTray': 'Start in the system tray',
  'settings.startInTrayHint':
    'At login, MonstarX Studio opens without a window. Open the window from the system tray when you need it.',
  'settings.startupModel': 'Load a model at start-up',
  'settings.startupModelHint':
    'Each time MonstarX Studio starts, it loads this model with its saved settings, ready for you, other apps and other computers.',
  'settings.startupModelNone': 'None',
  'settings.about': 'About',
  'settings.aboutHint': 'Version {version}. Free and open source.',
  'settings.aboutOpen': 'About and disclaimer',

  // About the app and its makers.
  'about.title': 'About MonstarX Studio',
  'about.pages': 'Page',
  'about.pageAbout': 'About',
  'about.pageDisclaimer': 'Disclaimer',
  'about.version': 'Version {version}',
  'about.summary':
    'Run a local model from a folder on your computer, with an optional adapter, behind a clean chat window and a local API.',
  'about.openSource':
    'MonstarX Studio is an open-source project. Anyone can use it, read its code, change it and share it under the {license} license.',
  'about.author': 'Author',
  'about.company': 'Company',
  'about.source': 'Source',
  'about.sourceValue': 'Open source',
  'about.viewOnGitHub': 'View on GitHub',
  // The app sends nothing about the user to its makers; the policy says what it connects to.
  'about.privacy': 'Privacy',
  'about.privacyValue': 'Collects no data',
  'about.privacyPolicy': 'Privacy policy',
  'about.responsibility':
    'Made for experiment and research only. You are responsible for the models you run and for what you do with them.',
  'about.readDisclaimer': 'Read the disclaimer',
  // The same, in a copy from an app store.
  'about.responsibilityStore':
    'Models run on your computer and can make mistakes. You choose the models you run, and you are responsible for how you use their replies.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'For experiment and research only. You are responsible for the models you run.',
  'disclaimerNote.link': 'Disclaimer',
  // The same line in a copy from an app store.
  'disclaimerNote.textStore': 'Models can make mistakes. Check anything important.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copy code',
} as const
