/** Text shared across the app: the first-launch step, the language list and small controls. */

export const common = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Before you start',
  'welcome.intro': 'MonstarX Studio runs AI models on your own computer. Please read this first.',
  'welcome.pointResearch': 'It is made for experiment and research only.',
  'welcome.pointResponsibility':
    'It contains no model. You choose what to load, and you are responsible for the models you run and for what you do with their output.',
  'welcome.pointAbliterated':
    'Some models, often called abliterated or uncensored, have had their safety behaviour removed. If you run one, you do so entirely at your own risk.',
  // "We" is defined in the full disclaimer, one click away.
  'welcome.pointLiability':
    'The software comes as is, with no warranty. We accept no liability for how it is used.',
  'welcome.acceptance': 'By continuing, you accept the full disclaimer.',
  'welcome.readDisclaimer': 'Read the full disclaimer',
  'welcome.backToSummary': 'Back to the summary',
  'welcome.englishOnly': 'The full disclaimer is in English.',
  'welcome.accept': 'I understand',
  'welcome.quit': 'Quit',

  // The same step in a copy from the Mac App Store or the Microsoft Store: a warm welcome that
  // says what the app does for people, in a confident, friendly marketing voice. Its terms
  // (welcome.acceptance and welcome.readDisclaimer) follow under it.
  'welcomeStore.title': 'Welcome to MonstarX Studio',
  'welcomeStore.intro': 'Powerful AI models, running right on your computer.',
  'welcomeStore.pointOffline':
    'Works offline. On a plane, on a train, anywhere: once a model is on your computer, you need no internet connection.',
  'welcomeStore.pointFree':
    'Free. No subscription, no account and no per-token costs, however much you chat.',
  'welcomeStore.pointPrivate': 'Private. Your chats and files stay on your computer.',
  'welcomeStore.pointCareful':
    'Like any AI, models can make mistakes, so check anything important. You can report a reply from the app.',
  // The button that accepts and opens the app.
  'welcomeStore.start': 'Get Started',

  // The language list.
  'language.label': 'Language',
  'language.choose': 'Choose a language',
  'language.search': 'Search languages',
  'language.system': 'Same as this device',
  'language.systemDetail': 'Currently {language}',
  'language.noMatch': 'No language matches “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Close',
  'common.cancel': 'Cancel',
  'common.copy': 'Copy',
  'common.copied': 'Copied',
  'common.copyDetails': 'Copy details',
  // What the loaded model takes now, in the model panel and the menu bar.
  // {size} is an amount such as "19.8 GB".
  'common.memoryInUse': 'Using {size} of memory',
} as const
