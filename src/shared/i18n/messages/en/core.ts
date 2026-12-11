/**
 * Text from the app core: what is wrong with a model or an adapter, why the
 * engine, a reply or an update failed, the system file dialogs and the menu bar.
 *
 * An issue or error with advice is a pair: `….message` says what happened and
 * `….hint` says what to do about it.
 */

export const core = {
  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'This is not a folder.',
  'model.issue.notAFolder.hint': 'Choose the folder that holds the model files.',
  'model.issue.isAdapter.message': 'This folder is an adapter, not a model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Choose the model it was made for, then add this folder with “{button}”.',
  'model.issue.noConfig.message': 'This folder has no readable config.json.',
  'model.issue.noConfig.hint': 'A model folder needs config.json next to its weight files.',
  'model.issue.unsupportedArchitecture.message':
    'The installed engine cannot run the "{architecture}" architecture yet.',
  'model.issue.unsupportedArchitecture.hint':
    'A newer engine may support it. Check for an update in Settings.',
  'model.issue.gguf.message': 'GGUF models are not supported yet.',
  'model.issue.gguf.hint':
    'Support for GGUF through llama.cpp is planned. For now, choose an MLX model.',
  'model.issue.noWeights.message': 'This folder has no model weights.',
  'model.issue.noWeights.hint':
    'Choose a folder that contains .safetensors files and a config.json.',
  'model.issue.pytorch.message': 'This is a PyTorch model, not an MLX conversion.',
  'model.issue.pytorch.hint':
    'Convert it with mlx_lm.convert, or download an MLX version of the model.',
  'model.issue.unreadableWeights.message': '{file} could not be read.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} The download may be incomplete.',
  'model.issue.memoryTight.message':
    "This model needs most of this computer's GPU memory ({size} of {limit}).",
  'model.issue.memoryTight.hint': 'Close other apps before loading it, and keep the context short.',
  'model.issue.memoryTooLarge.message':
    "This model is larger than this computer's GPU memory ({size} of {limit}).",
  'model.issue.memoryTooLarge.hint':
    'It will run very slowly or fail to load. A smaller quantization will work better.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'This is a PyTorch (PEFT) adapter, not an MLX adapter.',
  'adapter.issue.pytorch.hint': 'MLX models need an adapter trained or converted with mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'This folder is not an MLX adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'An adapter folder contains {weights} and {config}.',
  'adapter.issue.unreadable': 'The adapter could not be read.',
  'adapter.issue.wrongModel.message': 'This adapter was made for a different model than {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} of the {total} layers it changes do not exist in this model.',
  'adapter.issue.wrongSize.message': 'This adapter does not fit {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} of the {total} layers it changes are a different size in this model.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'The engine could not be installed.',
  'environment.error.installFailed.hint': 'Check your internet connection, then try again.',
  'environment.error.customPython.message':
    'The Python environment you chose cannot run MLX models.',
  'environment.error.customPython.hint':
    'Install mlx-lm into it, or switch back to the built-in engine in Settings.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'The engine is not set up yet.',
  'engine.error.notSetUp.hint': 'Finish setting up the engine, then load the model again.',
  'engine.error.noFreePort': 'No free network port was found on this computer.',
  'engine.error.portTaken.message':
    'Another app started using port {port} while the model was loading.',
  'engine.error.portTaken.hint': 'Load the model again, or pick another port in Settings.',
  'engine.error.unsupportedArchitecture.message':
    'The engine cannot run the "{architecture}" architecture.',
  'engine.error.unsupportedArchitecture.hint':
    'A newer engine may support it. Check for an update in Settings.',
  'engine.error.outOfMemory.message': 'This computer ran out of memory while loading the model.',
  'engine.error.outOfMemory.hint': 'Close other apps and try again, or use a smaller model.',
  'engine.error.missingFiles.message': 'The model folder is missing files.',
  'engine.error.missingFiles.hint':
    'Check that the download finished, then choose the folder again.',
  'engine.error.unreadableModel.message': 'The engine could not read this model.',
  'engine.error.unreadableModel.hint':
    'It was converted in a layout or for an engine version this one does not understand.',
  'engine.error.loadFailed.message': 'The model could not be loaded.',
  'engine.error.loadFailed.hint': 'The details show what the engine reported.',
  'engine.error.notAnswering.message': 'The engine loaded the model but did not start answering.',
  'engine.error.notAnswering.hint':
    'Load the model again. If this keeps happening, try another port in Settings.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'The engine ran out of memory and stopped.',
  'engine.error.crashedOutOfMemory.hint':
    'Load the model again with a shorter context, or close other apps.',
  'engine.error.crashed.message': 'The engine stopped unexpectedly.',
  'engine.error.crashed.hint': 'Load the model again to continue.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'No model is loaded.',
  'chat.error.noModel.hint': 'Load a model first.',
  'chat.error.overContextLimit':
    'This conversation needs {needed} tokens but the context limit is {limit}. Start a new chat, shorten the message or raise the context limit.',
  'chat.error.noAnswer.message': 'The engine could not answer.',
  'chat.error.noAnswer.hint': 'The details show what it reported.',
  'chat.error.notResponding.message': 'The engine stopped responding.',
  'chat.error.notResponding.hint': 'Load the model again to continue.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Could not check for updates.',
  'updates.error.checkFailed.hint': 'Check your internet connection and try again.',
  'updates.error.installFailed.message': 'The update could not be installed.',
  'updates.error.installFailed.hint': 'You can download the new version from GitHub instead.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'The download stopped.',
  'library.error.network.hint':
    'Check your internet connection, then click Retry. It continues where it stopped.',
  'library.error.damaged.message': 'A downloaded file was damaged.',
  'library.error.damaged.hint': 'Click Retry to download it again.',
  'library.error.unavailable.message': 'Hugging Face no longer offers this model.',
  'library.error.unavailable.hint':
    'It may have been moved or made private. A newer version of the app may list it again.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'There is not enough free space.',
  'library.error.diskFull.hint':
    'This download needs {size} more, and {free} is free. Make room or choose another models folder, then click Retry.',
  'library.error.diskFullNow.hint':
    'The disk filled up during the download. Make room, then click Retry.',
  'library.error.folder.message': 'The models folder cannot be written to.',
  'library.error.folder.hint': 'Choose another models folder, then click Retry.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'A folder with this name is already in the models folder.',
  'library.error.exists.hint': 'Move or rename {folder}, then click Retry.',
  'library.error.notInFolder': 'Only models in the models folder can be deleted here.',
  'library.error.inUse': 'This model is loaded. Unload it before deleting it.',
  'library.error.busy': 'Wait until downloads finish before changing the models folder.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Enter an address such as 192.168.1.20 or studio.local:8090.',
  'network.error.unreachable':
    'Nothing answered at {address}. Check the address, and that the other computer is on, on this network and sharing.',
  'network.error.keyNeeded': 'This server needs an access key.',
  'network.error.keyRefused': 'The server did not accept the access key.',
  'network.error.notModelServer': 'Something answered at {address}, but it is not a model server.',
  'network.error.noModels': 'This server has no models to chat with.',
  'network.error.modelGone': 'The server no longer offers that model.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} stopped answering.',
  'network.error.lostHint':
    'Check that the other computer is on and on this network, then try again.',
  'network.error.shareFailed': 'Sharing could not start on port {port}.',
  'network.error.shareFailedHint':
    'Another app may be using that port. Quit it, then turn sharing off and on again.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'That folder was not chosen in this app.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Choose a Python interpreter',
  'dialog.choosePython.message':
    'Choose the python file of an environment that has mlx-lm installed.',
  'dialog.choosePython.button': 'Use This Python',
  'dialog.chooseModel.title': 'Choose a model folder',
  'dialog.chooseModel.button': 'Choose Model',
  'dialog.chooseAdapter.title': 'Choose an adapter folder',
  'dialog.chooseAdapter.button': 'Choose Adapter',
  'dialog.chooseModelsFolder.title': 'Choose where to save downloaded models',
  'dialog.chooseModelsFolder.button': 'Use This Folder',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'About {app}',
  'menu.app.settings': 'Settings…',
  'menu.app.services': 'Services',
  'menu.app.hide': 'Hide {app}',
  'menu.app.hideOthers': 'Hide Others',
  'menu.app.showAll': 'Show All',
  'menu.app.quit': 'Quit {app}',
  'menu.file.title': 'File',
  'menu.file.newChat': 'New Chat',
  'menu.file.openModel': 'Open Model…',
  'menu.file.closeWindow': 'Close Window',
  'menu.edit.title': 'Edit',
  'menu.edit.undo': 'Undo',
  'menu.edit.redo': 'Redo',
  'menu.edit.cut': 'Cut',
  'menu.edit.copy': 'Copy',
  'menu.edit.paste': 'Paste',
  'menu.edit.selectAll': 'Select All',
  'menu.view.title': 'View',
  'menu.view.toggleSidebar': 'Toggle Sidebar',
  'menu.view.toggleModelPanel': 'Toggle Model Panel',
  'menu.view.actualSize': 'Actual Size',
  'menu.view.zoomIn': 'Zoom In',
  'menu.view.zoomOut': 'Zoom Out',
  'menu.view.toggleFullScreen': 'Toggle Full Screen',
  'menu.window.title': 'Window',
  'menu.window.minimize': 'Minimize',
  'menu.window.zoom': 'Zoom',
  'menu.window.bringAllToFront': 'Bring All to Front',
  'menu.help.title': 'Help',
  'menu.help.disclaimer': 'Disclaimer',
  'menu.help.github': '{app} on GitHub',
  'menu.help.reportProblem': 'Report a Problem',

  // The menu of the app's icon in the menu bar (the system tray on Windows).
  // Commands are styled like those of the menu bar above. {app} is the app's name.
  'tray.unload': 'Unload Model',
  'tray.stopLoading': 'Stop Loading',
  'tray.load': 'Load Model',
  'tray.noModels': 'No models yet',
  'tray.allModels': 'All Models…',
  'tray.share': 'Share on This Network',
  'tray.open': 'Open {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Low',
  'reasoning.effort.medium': 'Medium',
  'reasoning.effort.high': 'High',
  'reasoning.effort.xhigh': 'Extra high',
  'reasoning.effort.max': 'Maximum',
} as const
