/** Text for chats in which the model works as an agent: with files, commands and connectors. */

export const agent = {
  // The control in the composer that lets the model work in a folder, and its menu.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Let the model do the work',
  'agent.menuBody':
    'In a folder you choose, it reads, writes and organises files, runs commands, and uses your connectors.',
  'agent.chooseFolder': 'Choose a folder…',
  'agent.newFolder': 'Start with an empty folder',
  'agent.recentFolders': 'Recent folders',
  'agent.connectors': 'Connectors…',
  'agent.turnOff': 'Turn off',
  'agent.noTools':
    '{model} cannot use tools, so it cannot work as an agent. Choose a model that can.',
  // How much the agent may do before it asks.
  'agent.mode.label': 'When the agent asks',
  'agent.mode.ask': 'Ask first',
  'agent.mode.askHint': 'You see every change and command, and allow it, before it happens.',
  'agent.mode.auto': 'Work alone',
  'agent.mode.autoHint':
    'It changes files and runs commands in the folder without asking. It asks before anything that reaches further.',
  // On Windows, where commands cannot be kept to the folder.
  'agent.mode.autoHintCommands':
    'It changes files in the folder without asking. It asks before every command.',
  // An empty agent chat. {folder} is the folder's name.
  'agent.empty.title': 'What needs doing?',
  'agent.empty.body':
    '{model} works in “{folder}”. You see every step, and can undo what it changes.',
  // {count} is a number of tokens, such as "16k".
  'agent.empty.context':
    'This model has room for {count} tokens now. An agent works better with more.',
  'agent.empty.raise': 'Use {count}',
  // {place} is "OpenRouter" or the address of another computer.
  'agent.sentTo': 'What it reads in the folder is sent to {place}, where this model runs.',
  'agent.placeholder': 'Describe a task',
  'agent.contextHint':
    '{used} of {limit} tokens in use. When a chat outgrows the context, its earlier parts are summarised.',

  // The kinds of step, each shown before what it works on: "Read notes.txt".
  'agent.step.read': 'Read',
  'agent.step.list': 'List',
  'agent.step.search': 'Search',
  'agent.step.write': 'Write',
  'agent.step.edit': 'Edit',
  'agent.step.move': 'Move',
  'agent.step.delete': 'Delete',
  'agent.step.folder': 'New folder',
  'agent.step.sum': 'Calculate',
  'agent.step.command': 'Run',
  // How a step stands.
  'agent.status.preparing': 'Being written',
  'agent.status.asking': 'Waiting for you',
  'agent.status.running': 'Running',
  'agent.status.done': 'Done',
  'agent.status.failed': 'Failed',
  'agent.status.refused': 'Not allowed',
  'agent.status.stopped': 'Stopped',
  'agent.step.noOutput': 'No output',
  'agent.step.notShown': 'The content is not shown: it is not text, or it is too large.',
  'agent.writing': 'Writing the next step, {count} tokens',
  'agent.compacted': 'Earlier parts of this chat were summarised to make room.',

  // A step that waits for the user's permission.
  'agent.ask.change': 'Allow this change?',
  'agent.ask.command': 'Run this command?',
  // {connector} is a name the user gave, such as "GitHub".
  'agent.ask.connector': 'Use {connector}?',
  'agent.ask.reachFolder': 'It can change files only in this folder, and has no internet access.',
  'agent.ask.reachInternet': 'It uses the internet, and can change files only in this folder.',
  'agent.ask.reachAll': 'It can reach everything on this computer that you can.',
  'agent.ask.gitHook':
    'Git runs this file by itself, for example when you commit. Allow it only if you know what it does.',
  'agent.ask.allow': 'Allow',
  'agent.ask.always': 'Always in this chat',
  // What "Always in this chat" covers.
  'agent.ask.alwaysChanges': 'Allows every file change in this folder for the rest of this chat',
  'agent.ask.alwaysCommands':
    'Allows every command that reaches no further than this one for the rest of this chat',
  'agent.ask.alwaysThis': 'Allows exactly this for the rest of this chat',
  'agent.ask.alwaysTool': 'Allows this tool, whatever it is asked, for the rest of this chat',
  'agent.ask.no': 'Do not allow',

  // What a reply changed, under it.
  'agent.changed': 'Files changed: {count}',
  'agent.undo': 'Undo',
  'agent.undone': 'The changes were undone',
  // {files} is a list of file names.
  'agent.undoSkipped': 'Left as they are, because they have changed since: {files}',
  // After an undo. {name} is the name of a folder with the files as they were just before it.
  'agent.replaced.trash': 'What was there before is in the Trash: {name}',
  'agent.replaced.recycleBin': 'What was there before is in the Recycle Bin: {name}',
  'agent.replaced.folder': 'What was there before is now in the folder {name}',
  'agent.undoPartial': 'No copy could be kept of some files, so not everything can be undone.',
  'agent.undoFirst': 'Undo what this reply changed first, or write a new message.',

  // Notifications while the app is in the background.
  'agent.notify.asking': 'The agent needs your permission',
  'agent.notify.done': 'The agent is done',

  'agent.error.folderTooWide':
    'An agent cannot work in this folder, as it holds system files, keys or everything you have. Choose a folder with only what the agent needs.',
  'agent.error.folderGone': 'This folder is no longer there: {folder}',
  'agent.error.busy': 'The agent is still working in this chat.',
  'agent.error.nothingToUndo': 'There is nothing left to undo.',
  // A folder in the Trash, with the files as they were before they were undone. {time} is a date and time.
  'agent.undoneFolder': 'Undone changes {time}',
  'agent.error.ended': 'The agent stopped unexpectedly. Send a message to go on.',
  'dialog.chooseAgentFolder.title': 'Choose a folder for the agent to work in',
  // Before a connector's program starts for the first time. Its command is shown between title and body.
  'dialog.startProgram.title': 'Start this program for the agent?',
  'dialog.startProgram.body':
    'It starts whenever an agent works, and can do everything on this computer that you can. Go on only if you know what it is.',
  'dialog.startProgram.button': 'Start',

  // Connectors, in Settings: services and programs that give the agent more tools.
  'connectors.title': 'Connectors',
  'connectors.hint':
    'Services and programs that give the agent more tools, such as your notes, calendar or code host. Any that speaks MCP, the Model Context Protocol, works.',
  'connectors.add': 'Add…',
  'connectors.tools': 'Tools: {count}',
  'connectors.connecting': 'Connecting…',
  'connectors.needsSignIn': 'It needs you to sign in.',
  'connectors.signIn': 'Sign In…',
  'connectors.finishInBrowser': 'Finish signing in in your browser.',
  'connectors.check': 'Check again',
  'connectors.edit': 'Edit {name}',
  'connectors.remove': 'Remove',
  'connectors.addTitle': 'Add a connector',
  'connectors.editTitle': 'Edit the connector',
  'connectors.name': 'Name',
  'connectors.kind': 'Kind',
  'connectors.web': 'Service on the web',
  'connectors.program': 'Program on this computer',
  'connectors.address': 'Address',
  'connectors.command': 'Command',
  'connectors.commandHint': 'As you would type it in a terminal.',
  'connectors.keys': 'Keys',
  'connectors.keysHintWeb':
    'Only if the service asks for them: sent as headers. A service with its own sign-in opens in your browser instead. Kept encrypted.',
  'connectors.keysHintProgram':
    'Only if the program asks for them: given to it as environment variables. Kept encrypted.',
  'connectors.addKey': 'Add a key',
  'connectors.keyName': 'Name of the key',
  'connectors.keyValue': 'Value',
  // Stands in the field of a value saved before, which is never shown again.
  'connectors.keySaved': 'Saved',
  'connectors.removeKey': 'Remove {name}',
  'connectors.trustWeb':
    'The agent can send what it reads to this service. Add only services you trust.',
  'connectors.trustProgram':
    'The program runs with everything you can do on this computer. Add only programs you trust.',
  'connectors.save': 'Save',
  'connectors.error.name': 'Give the connector a name.',
  'connectors.error.address': 'Enter the full address, starting with https://',
  'connectors.error.program': 'Enter the command that starts the program.',
  'connectors.error.secret':
    '“{name}” cannot be used. Check its name and value for spaces and line breaks.',
  'connectors.error.timeout': 'It did not answer in time.',
} as const
