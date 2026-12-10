/**
 * Text for the screens around the chat: choosing a model, the model panel,
 * engine setup, Settings and About.
 */

export const panels = {
  // Choosing a model: picking a folder.
  'chooser.title': 'Choose a model',
  'chooser.intro':
    'Pick the folder of an MLX model on this computer. You can add an adapter before it loads.',
  'chooser.chooseFolder': 'Choose model folder',
  'chooser.loadedNow': 'Loaded now',
  'chooser.inMemory': '{size} in memory',
  'chooser.unload': 'Unload',
  'chooser.recent': 'Recent',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'All models',
  'modelReview.showInFolder': 'Show in folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Architecture',
  'modelReview.size': 'Size',
  'modelReview.fits': 'Fits in memory',
  'modelReview.tightFit': 'Tight fit in memory',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Loading {size} into memory',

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
  'modelPanel.thinking': 'Thinking',
  'modelPanel.thinkingHint': 'Lets the model reason before it answers. Slower, often better.',
  'modelPanel.thinkingOn': 'On',
  'modelPanel.thinkingOff': 'Off',
  'modelPanel.context': 'Context',
  'modelPanel.contextHint': 'How much of the chat the model sees at once. More uses more memory.',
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
  'engineSetup.stepTools': 'Download the installer',
  'engineSetup.stepPython': 'Install Python',
  'engineSetup.stepEngine': 'Install the MLX engine',
  'engineSetup.stepVerify': 'Check that it works',

  // Settings.
  'settings.title': 'Settings',
  'settings.appearance': 'Appearance',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Light',
  'settings.themeDark': 'Dark',
  'settings.apiPort': 'Local API port',
  'settings.apiPortHint':
    'Other apps reach a loaded model at {url}. A change applies the next time a model loads.',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Installed and managed by the app.',
  'settings.engineCustom': 'Your environment: {path}',
  'settings.engineInstalling': 'Installing…',
  'settings.engineMissing': 'Not installed yet.',
  'settings.engineSetUp': 'Set up engine',
  'settings.engineReinstall': 'Reinstall',
  'settings.engineUseBuiltIn': 'Use the built-in engine',
  'settings.engineUseOwnPython': 'Use my own Python',
  'settings.engineChooseAnotherPython': 'Choose another Python',
  'settings.updates': 'Updates',
  'settings.updatesDisabled': 'Off while the app runs from source.',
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
  'about.responsibility':
    'Made for experiment and research only. You are responsible for the models you run and for what you do with them.',
  'about.readDisclaimer': 'Read the disclaimer',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'For experiment and research only. You are responsible for the models you run.',
  'disclaimerNote.link': 'Disclaimer',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Copy code',
} as const
