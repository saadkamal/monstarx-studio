/** Text of the chat window: the sidebar, the title bar, the conversation and the composer. */

export const chat = {
  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Not on this computer yet',
  'unsupported.body':
    'MonstarX Studio runs models on a Mac with Apple silicon, with MLX, and on Windows, with llama.cpp. It cannot run them on this computer.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Ready · on {host}',
  'topBar.modelLoading': 'Loading {model}',
  'topBar.modelFailed': '{model} did not load',
  'topBar.noModel': 'No model loaded',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Ready when you are',
  'conversation.emptyBody': '{model} is loaded and runs entirely on this computer.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} runs on {host}. Your messages go to it over the network.',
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
  // Reporting a reply that is harmful or offensive, by email to the project. {email} is the
  // project's address. The report is sent only when the user sends the email.
  'report.open': 'Report this reply',
  'report.title': 'Report this reply',
  'report.intro':
    'If a reply is harmful or offensive, please tell us. Your email app opens with a report to {email}, and nothing is sent until you send it.',
  'report.contents':
    'The report has the reply, the name of the model and the app’s version. Your message is left out; add it if it helps.',
  // The first line of the email, above the details, for the user to answer.
  'report.prompt': 'What was wrong with this reply?',
  'report.send': 'Open Email',
  // For a computer with no email app: the report goes to the clipboard, to paste anywhere.
  'report.copy': 'Copy Report',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'The attached files take about {count} tokens.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Attach files',
  'composer.dropFiles': 'Drop files to attach them',
  'composer.removeFile': 'Remove {name}',
  'composer.readingFile': 'Reading…',
  'composer.dismissProblems': 'Dismiss',
  'composer.imagesNotRead': 'This model cannot read images. Remove them to send the message.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'About {count} tokens',
  'attachment.viewImage': 'View {name}',
  'attachment.viewText': 'Show the text read from {name}',
  'attachment.textNote': 'This is the text the model reads from the file.',
  'attachment.problem.unsupported':
    '{name} cannot be attached. You can attach text and code files, PDFs, Word, Excel, PowerPoint and OpenDocument files, and images.',
  'attachment.problem.convertFirst':
    '{name} is in an older or Apple format. Save it as a PDF, or as a newer Word, Excel or PowerPoint file, to attach it.',
  'attachment.problem.imageFormat':
    '{name} is in an image format that cannot be read here. Attach a PNG, JPEG, WebP or GIF instead.',
  'attachment.problem.imagesUnsupported': '{name} is an image, and this model cannot read images.',
  'attachment.problem.tooLarge': '{name} is too large to attach.',
  'attachment.problem.tooLong': '{name} has more text than a model can read at once.',
  'attachment.problem.noText':
    '{name} has no text to read. A scanned document holds only pictures of its pages.',
  'attachment.problem.locked':
    '{name} is protected by a password. Save a copy without the password to attach it.',
  'attachment.problem.unreadable': '{name} could not be read. It may be damaged.',
  'attachment.problem.tooMany': 'A message can carry up to {count} files.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Say hello and introduce yourself in one short sentence.',
} as const
