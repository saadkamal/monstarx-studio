/** Text of the chat window: the sidebar, the title bar, the conversation and the composer. */

export const chat = {
  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Not on this computer yet',
  'unsupported.body':
    'MonstarX Studio runs models with MLX, which needs a Mac with Apple silicon. Windows support, through llama.cpp, is on the way.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chats',
  'sidebar.show': 'Show sidebar',
  'sidebar.hide': 'Hide sidebar',
  'sidebar.newChat': 'New chat',
  'sidebar.empty': 'Your chats will appear here.',
  'sidebar.groupToday': 'Today',
  'sidebar.groupYesterday': 'Yesterday',
  'sidebar.groupPrevious7Days': 'Previous 7 days',
  'sidebar.groupPrevious30Days': 'Previous 30 days',
  'sidebar.groupOlder': 'Older',
  'sidebar.untitledChat': 'New chat',
  'sidebar.deleteChat': 'Delete chat',
  'sidebar.confirmDelete': 'Delete',
  'sidebar.models': 'Models',
  'sidebar.settings': 'Settings',
  'sidebar.updateAvailable': 'Update available',
  'sidebar.updateReady': 'Update ready',
  'sidebar.updateVersion': 'Version {version}',
  'sidebar.updateDownload': 'Download',
  'sidebar.updateRestart': 'Restart',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Show model settings',
  'topBar.hideModelSettings': 'Hide model settings',
  'topBar.modelReady': '{model} · Ready · {size}',
  'topBar.modelLoading': 'Loading {model}',
  'topBar.modelFailed': '{model} did not load',
  'topBar.noModel': 'No model loaded',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Ready when you are',
  'conversation.emptyBody': '{model} is loaded and runs entirely on this computer.',
  'conversation.emptyBodyWithAdapter':
    '{model} with {adapter} is loaded and runs entirely on this computer.',
  'conversation.scrollToLatest': 'Scroll to the latest message',
  'conversation.loadingModel': 'Loading {model}…',
  'conversation.showLoading': 'Show',
  'conversation.noModel': 'Load a model to continue this chat.',
  'conversation.chooseModel': 'Choose model',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Edit and resend',
  'message.editField': 'Edit message',
  'message.sendEdit': 'Send',
  'message.retry': 'Try again',
  'message.waiting': 'Waiting for the model',
  'message.reading': 'Reading the conversation, {processed} of {total} tokens',
  'message.thinking': 'Thinking',
  'message.thinkingFor': 'Thinking for {duration}',
  'message.thoughts': 'Thoughts',
  'message.thoughtFor': 'Thought for {duration}',
  'message.stopped': 'Stopped',
  'message.lengthLimit': 'Reached the reply length limit',
  // Keeps writing the reply from where it stopped, with a fresh length budget.
  'message.continue': 'Continue',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Raise “{setting}” in the model panel for longer replies.',
  'message.speed': '{rate} tokens/s',
  'message.timeToFirstToken': '{duration} to first token',
  'message.replyTokens': '{count} tokens',
  'message.promptTokens': 'Prompt: {prompt} tokens, {cached} reused from the previous turn',

  // The composer: where messages are written.
  'composer.label': 'Message',
  'composer.placeholder': 'Ask anything',
  'composer.send': 'Send',
  'composer.stop': 'Stop (Esc)',
  'composer.busyElsewhere': 'Another chat is still getting its reply',
  'composer.modelHint': '{model}. Click for model settings.',
  'composer.modelHintWithAdapter': '{model} with the {adapter} adapter. Click for model settings.',
  'composer.thinking': 'Thinking',
  'composer.thinkingOff': 'Thinking off',
  'composer.thinkingEffort': 'Thinking · {effort}',
  'composer.thinkingHint': 'Let the model think before it answers',
  'composer.thinkingChoiceOff': 'Off',
  'composer.contextHint':
    '{used} of {limit} tokens in use. When a chat outgrows the context, its oldest messages are left out.',
} as const
