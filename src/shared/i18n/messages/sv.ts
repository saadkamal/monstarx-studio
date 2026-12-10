import type { Messages } from '..'

/** Swedish. */
export const sv: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Innan du börjar',
  'welcome.intro': 'MonstarX Studio kör AI-modeller på din egen dator. Läs det här först.',
  'welcome.pointResearch': 'Appen är endast avsedd för experiment och forskning.',
  'welcome.pointResponsibility':
    'Den innehåller ingen modell. Du väljer vad som ska laddas, och du ansvarar för de modeller du kör och för vad du gör med deras utdata.',
  'welcome.pointAbliterated':
    'Vissa modeller, ofta kallade ”abliterated” eller ocensurerade, har fått sitt säkerhetsbeteende borttaget. Om du kör en sådan modell gör du det helt på egen risk.',
  'welcome.pointLiability':
    'Programvaran tillhandahålls i befintligt skick, utan några garantier. Vi tar inget ansvar för hur den används.',
  'welcome.acceptance': 'Genom att fortsätta godkänner du hela ansvarsfriskrivningen.',
  'welcome.readDisclaimer': 'Läs hela ansvarsfriskrivningen',
  'welcome.backToSummary': 'Tillbaka till sammanfattningen',
  'welcome.englishOnly': 'Hela ansvarsfriskrivningen är på engelska.',
  'welcome.accept': 'Jag förstår',
  'welcome.quit': 'Avsluta',

  // The language list.
  'language.label': 'Språk',
  'language.choose': 'Välj språk',
  'language.search': 'Sök språk',
  'language.system': 'Samma som den här enheten',
  'language.systemDetail': 'För närvarande {language}',
  'language.noMatch': 'Inget språk matchar ”{query}”.',

  // Small controls used everywhere.
  'common.close': 'Stäng',
  'common.cancel': 'Avbryt',
  'common.copy': 'Kopiera',
  'common.copied': 'Kopierat',
  'common.copyDetails': 'Kopiera detaljer',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Inte på den här datorn än',
  'unsupported.body':
    'MonstarX Studio kör modeller med MLX, som kräver en Mac med Apple-kisel. Stöd för Windows, via llama.cpp, är på väg.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Chattar',
  'sidebar.show': 'Visa sidofältet',
  'sidebar.hide': 'Göm sidofältet',
  'sidebar.newChat': 'Ny chatt',
  'sidebar.empty': 'Dina chattar visas här.',
  'sidebar.groupToday': 'I dag',
  'sidebar.groupYesterday': 'I går',
  'sidebar.groupPrevious7Days': 'Senaste 7 dagarna',
  'sidebar.groupPrevious30Days': 'Senaste 30 dagarna',
  'sidebar.groupOlder': 'Äldre',
  'sidebar.untitledChat': 'Ny chatt',
  'sidebar.deleteChat': 'Radera chatt',
  'sidebar.confirmDelete': 'Radera',
  'sidebar.models': 'Modeller',
  'sidebar.settings': 'Inställningar',
  'sidebar.updateAvailable': 'Uppdatering tillgänglig',
  'sidebar.updateReady': 'Uppdatering redo',
  'sidebar.updateVersion': 'Version {version}',
  'sidebar.updateDownload': 'Hämta',
  'sidebar.updateRestart': 'Starta om',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Visa modellinställningar',
  'topBar.hideModelSettings': 'Göm modellinställningar',
  'topBar.modelReady': '{model} · Redo · {size}',
  'topBar.modelLoading': 'Laddar {model}',
  'topBar.modelFailed': '{model} kunde inte laddas',
  'topBar.noModel': 'Ingen modell laddad',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Redo när du är det',
  'conversation.emptyBody': '{model} är laddad och körs helt på den här datorn.',
  'conversation.emptyBodyWithAdapter':
    '{model} med {adapter} är laddad och körs helt på den här datorn.',
  'conversation.scrollToLatest': 'Rulla till senaste meddelandet',
  'conversation.loadingModel': 'Laddar {model}…',
  'conversation.showLoading': 'Visa',
  'conversation.noModel': 'Ladda en modell för att fortsätta chatten.',
  'conversation.chooseModel': 'Välj modell',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Redigera och skicka igen',
  'message.editField': 'Redigera meddelande',
  'message.sendEdit': 'Skicka',
  'message.retry': 'Försök igen',
  'message.waiting': 'Väntar på modellen',
  'message.reading': 'Läser chatten, {processed} av {total} token',
  'message.thinking': 'Tänker',
  'message.thinkingFor': 'Har tänkt i {duration}',
  'message.thoughts': 'Tankar',
  'message.thoughtFor': 'Tänkte i {duration}',
  'message.stopped': 'Stoppat',
  'message.lengthLimit': 'Gränsen för svarslängd nåddes',
  'message.continue': 'Fortsätt',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Höj ”{setting}” i modellpanelen för att få längre svar.',
  'message.speed': '{rate} token/s',
  'message.timeToFirstToken': '{duration} till första token',
  'message.replyTokens': '{count} token',
  'message.promptTokens':
    'Prompt: {prompt} token, varav {cached} återanvända från föregående omgång',

  // The composer: where messages are written.
  'composer.label': 'Meddelande',
  'composer.placeholder': 'Fråga vad som helst',
  'composer.send': 'Skicka',
  'composer.stop': 'Stoppa (Esc)',
  'composer.busyElsewhere': 'Ett svar skrivs fortfarande i en annan chatt',
  'composer.modelHint': '{model}. Klicka för modellinställningar.',
  'composer.modelHintWithAdapter':
    '{model} med adaptern {adapter}. Klicka för modellinställningar.',
  'composer.thinking': 'Tänkande',
  'composer.thinkingOff': 'Tänkande av',
  'composer.thinkingEffort': 'Tänkande · {effort}',
  'composer.thinkingHint': 'Låt modellen tänka innan den svarar',
  'composer.thinkingChoiceOff': 'Av',
  'composer.contextHint':
    '{used} av {limit} token används. När en chatt växer ur kontexten utelämnas de äldsta meddelandena.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Välj en modell',
  'chooser.intro':
    'Välj mappen för en MLX-modell på den här datorn. Du kan lägga till en adapter innan modellen laddas.',
  'chooser.chooseFolder': 'Välj modellmapp',
  'chooser.loadedNow': 'Laddad nu',
  'chooser.inMemory': '{size} i minnet',
  'chooser.unload': 'Ladda ur',
  'chooser.recent': 'Senaste',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alla modeller',
  'modelReview.showInFolder': 'Visa i mapp',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arkitektur',
  'modelReview.size': 'Storlek',
  'modelReview.fits': 'Får plats i minnet',
  'modelReview.tightFit': 'Får knappt plats i minnet',
  'modelReview.tooLarge': 'Större än minnet',
  'modelReview.context': 'Kontext',
  'modelReview.contextValue': 'Upp till {count} token',
  'modelReview.supports': 'Stöder',
  'modelReview.supportsThinking': 'Tänkande',
  'modelReview.supportsImages': 'Bilder',
  'modelReview.supportsTools': 'Verktyg',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Ingen',
  'modelReview.addAdapter': 'Lägg till adapter',
  'modelReview.removeAdapter': 'Ta bort',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rang {rank}',
  'modelReview.adapterRank': 'Adapterrang {rank}',
  'modelReview.adapterLayers': '{count} lager',
  'modelReview.load': 'Ladda modell',
  'modelReview.tryAgain': 'Försök igen',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Laddar in {size} i minnet',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Okänt',
  'modelFormat.fullPrecision': 'full precision',
  'modelFormat.bits': '{bits}-bitars',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bitars, vissa lager {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Modellinställningar',
  'modelPanel.empty': 'Inställningarna visas här när en modell har laddats.',
  'modelPanel.chooseModel': 'Välj modell',
  'modelPanel.adapterOn': 'Adapter aktiv',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'laddad på {time}',
  'modelPanel.changeModel': 'Byt modell',
  'modelPanel.unload': 'Ladda ur',
  'modelPanel.thinking': 'Tänkande',
  'modelPanel.thinkingHint': 'Låter modellen resonera innan den svarar. Långsammare, ofta bättre.',
  'modelPanel.thinkingOn': 'På',
  'modelPanel.thinkingOff': 'Av',
  'modelPanel.context': 'Kontext',
  'modelPanel.contextHint':
    'Hur mycket av chatten modellen ser åt gången. Mer kontext kräver mer minne.',
  'modelPanel.contextHintMemory':
    'Hur mycket av chatten modellen ser åt gången. Varje storlek visar hur mycket minne en så lång chatt använder.',
  'modelPanel.contextHintOver':
    'En så här lång chatt behöver ungefär {needed}, och den här datorn har ungefär {spare} kvar när modellen är laddad. Långa chattar blir långsammare eller stannar.',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size} (ryms inte)',
  'modelPanel.replyLength': 'Svarslängd',
  'modelPanel.replyLengthHint': 'Så långt ett svar som mest kan bli, inklusive tänkande.',
  'modelPanel.thinkingLimit': 'Gräns för tänkande',
  'modelPanel.thinkingLimitNone': 'Ingen gräns',
  'modelPanel.thinkingLimitHint':
    'Tänkandet avbryts efter {limit} token, så att minst {answer} token av svarslängden blir kvar till själva svaret.',
  'modelPanel.thinkingLimitHintNone':
    'Tänkandet kan använda hela svarslängden. Sätt en gräns så att det finns plats kvar för själva svaret.',
  'modelPanel.systemPrompt': 'Systemprompt',
  'modelPanel.systemPromptHint': 'Instruktioner som modellen följer i varje chatt.',
  'modelPanel.systemPromptPlaceholder': 'Ingen',
  'modelPanel.more': 'Mer',
  'modelPanel.temperature': 'Temperatur',
  'modelPanel.temperatureHint': 'Högre ger mer variation. Lägre ger mer förutsägbara svar.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Begränsar ordvalen till de mest sannolika. 1 stänger av det.',
  'modelPanel.reset': 'Återställ modellens standardvärden',
  'modelPanel.localApi': 'Lokalt API',
  'modelPanel.localApiIntro':
    'Appar som talar OpenAI:s API kan använda modellen medan den är laddad.',
  'modelPanel.apiAddress': 'Adress',
  'modelPanel.copyApiAddress': 'Kopiera adress',
  'modelPanel.apiModel': 'Modell',
  'modelPanel.copyApiModel': 'Kopiera modell',
  'modelPanel.fallbackPort':
    'Port {preferred} var upptagen, så modellen finns på port {port} den här gången.',
  'modelPanel.engineLog': 'Motorlogg',
  'modelPanel.engineLogLoading': 'Laddar…',
  'modelPanel.engineLogEmpty': 'Inget än.',
  'modelPanel.engineLogRefresh': 'Ladda om',
  'modelPanel.engineLogCopy': 'Kopiera logg',

  // Installing the engine that runs models.
  'engineSetup.title': 'Installera motorn',
  'engineSetup.intro':
    'MonstarX Studio kör modeller med MLX. Installationen hämtar Python och motorn till appens egen mapp. Inget annat på den här datorn ändras.',
  'engineSetup.start': 'Installera motorn',
  'engineSetup.tryAgain': 'Försök igen',
  'engineSetup.useOwnPython': 'Använd min egen Python-miljö',
  'engineSetup.installingTitle': 'Installerar motorn',
  'engineSetup.installingIntro': 'Det tar några minuter och görs bara en gång.',
  'engineSetup.stepTools': 'Hämta installationsprogrammet',
  'engineSetup.stepPython': 'Installera Python',
  'engineSetup.stepEngine': 'Installera MLX-motorn',
  'engineSetup.stepVerify': 'Kontrollera att allt fungerar',

  // Settings.
  'settings.title': 'Inställningar',
  'settings.appearance': 'Utseende',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Ljust',
  'settings.themeDark': 'Mörkt',
  'settings.apiPort': 'Port för lokalt API',
  'settings.apiPortHint':
    'Andra appar når en laddad modell på {url}. En ändring gäller nästa gång en modell laddas.',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Installeras och hanteras av appen.',
  'settings.engineCustom': 'Din miljö: {path}',
  'settings.engineInstalling': 'Installerar…',
  'settings.engineMissing': 'Inte installerad än.',
  'settings.engineSetUp': 'Installera motorn',
  'settings.engineReinstall': 'Installera om',
  'settings.engineUseBuiltIn': 'Använd den inbyggda motorn',
  'settings.engineUseOwnPython': 'Använd min egen Python',
  'settings.engineChooseAnotherPython': 'Välj en annan Python',
  'settings.updates': 'Uppdateringar',
  'settings.updatesDisabled': 'Av när appen körs från källkod.',
  'settings.updatesLatest': 'Du har den senaste versionen.',
  'settings.updatesNotChecked': 'Har inte sökt än.',
  'settings.updatesChecking': 'Söker…',
  'settings.updatesAvailable': 'Version {version} finns att hämta.',
  'settings.updatesDownloading': 'Hämtar version {version}, {percent} %',
  'settings.updatesReady': 'Version {version} är redo. Den installeras när appen startas om.',
  'settings.updatesCheckNow': 'Sök nu',
  'settings.updatesDownload': 'Hämta',
  'settings.updatesRestart': 'Starta om för att uppdatera',
  'settings.updatesTryAgain': 'Försök igen',
  'settings.updatesDownloadFromGitHub': 'Hämta från GitHub',
  'settings.autoUpdate': 'Sök efter uppdateringar automatiskt',
  'settings.autoUpdateHint':
    'Letar efter en ny version på GitHub när appen startar och med några timmars mellanrum.',
  'settings.about': 'Om',
  'settings.aboutHint': 'Version {version}. Gratis och med öppen källkod.',
  'settings.aboutOpen': 'Om och ansvarsfriskrivning',

  // About the app and its makers.
  'about.title': 'Om MonstarX Studio',
  'about.pages': 'Sida',
  'about.pageAbout': 'Om',
  'about.pageDisclaimer': 'Ansvarsfriskrivning',
  'about.version': 'Version {version}',
  'about.summary':
    'Kör en lokal modell från en mapp på din dator, med en valfri adapter, bakom ett rent chattfönster och ett lokalt API.',
  'about.openSource':
    'MonstarX Studio är ett projekt med öppen källkod. Vem som helst får använda det, läsa koden, ändra det och dela det under licensen {license}.',
  'about.author': 'Upphovsperson',
  'about.company': 'Företag',
  'about.source': 'Källkod',
  'about.sourceValue': 'Öppen källkod',
  'about.viewOnGitHub': 'Visa på GitHub',
  'about.responsibility':
    'Endast avsedd för experiment och forskning. Du ansvarar för de modeller du kör och för vad du gör med dem.',
  'about.readDisclaimer': 'Läs ansvarsfriskrivningen',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'Endast för experiment och forskning. Du ansvarar för de modeller du kör.',
  'disclaimerNote.link': 'Ansvarsfriskrivning',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopiera kod',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'Det här är inte en mapp.',
  'model.issue.notAFolder.hint': 'Välj mappen som innehåller modellfilerna.',
  'model.issue.isAdapter.message': 'Den här mappen är en adapter, inte en modell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Välj modellen som den gjordes för och lägg sedan till den här mappen med ”{button}”.',
  'model.issue.noConfig.message': 'Den här mappen saknar en läsbar config.json.',
  'model.issue.noConfig.hint': 'En modellmapp behöver config.json bredvid sina viktfiler.',
  'model.issue.unsupportedArchitecture.message':
    'Den installerade motorn kan inte köra arkitekturen "{architecture}" än.',
  'model.issue.unsupportedArchitecture.hint':
    'En nyare motor kan ha stöd för den. Sök efter en uppdatering i Inställningar.',
  'model.issue.gguf.message': 'GGUF-modeller stöds inte än.',
  'model.issue.gguf.hint':
    'Stöd för GGUF via llama.cpp är planerat. Välj en MLX-modell tills vidare.',
  'model.issue.noWeights.message': 'Den här mappen saknar modellvikter.',
  'model.issue.noWeights.hint':
    'Välj en mapp som innehåller .safetensors-filer och en config.json.',
  'model.issue.pytorch.message': 'Det här är en PyTorch-modell, inte en MLX-konvertering.',
  'model.issue.pytorch.hint':
    'Konvertera den med mlx_lm.convert eller hämta en MLX-version av modellen.',
  'model.issue.unreadableWeights.message': '{file} kunde inte läsas.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Hämtningen kan vara ofullständig.',
  'model.issue.memoryTight.message':
    'Den här modellen behöver det mesta av datorns GPU-minne ({size} av {limit}).',
  'model.issue.memoryTight.hint':
    'Avsluta andra appar innan du laddar den, och håll kontexten kort.',
  'model.issue.memoryTooLarge.message':
    'Den här modellen är större än datorns GPU-minne ({size} av {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Den kommer att gå mycket långsamt eller inte kunna laddas. En mindre kvantisering fungerar bättre.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Det här är en PyTorch-adapter (PEFT), inte en MLX-adapter.',
  'adapter.issue.pytorch.hint':
    'MLX-modeller behöver en adapter som har tränats eller konverterats med mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Den här mappen är inte en MLX-adapter.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'En adaptermapp innehåller {weights} och {config}.',
  'adapter.issue.unreadable': 'Adaptern kunde inte läsas.',
  'adapter.issue.wrongModel.message': 'Den här adaptern gjordes för en annan modell än {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} av de {total} lager som den ändrar finns inte i den här modellen.',
  'adapter.issue.wrongSize.message': 'Den här adaptern passar inte {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} av de {total} lager som den ändrar har en annan storlek i den här modellen.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Motorn kunde inte installeras.',
  'environment.error.installFailed.hint': 'Kontrollera internetanslutningen och försök sedan igen.',
  'environment.error.customPython.message': 'Python-miljön du valde kan inte köra MLX-modeller.',
  'environment.error.customPython.hint':
    'Installera mlx-lm i den, eller byt tillbaka till den inbyggda motorn i Inställningar.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Motorn är inte installerad än.',
  'engine.error.notSetUp.hint': 'Slutför installationen av motorn och ladda sedan modellen igen.',
  'engine.error.noFreePort': 'Ingen ledig nätverksport hittades på den här datorn.',
  'engine.error.portTaken.message':
    'En annan app började använda port {port} medan modellen laddades.',
  'engine.error.portTaken.hint': 'Ladda modellen igen eller välj en annan port i Inställningar.',
  'engine.error.unsupportedArchitecture.message':
    'Motorn kan inte köra arkitekturen "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'En nyare motor kan ha stöd för den. Sök efter en uppdatering i Inställningar.',
  'engine.error.outOfMemory.message': 'Datorns minne tog slut medan modellen laddades.',
  'engine.error.outOfMemory.hint':
    'Avsluta andra appar och försök igen, eller använd en mindre modell.',
  'engine.error.missingFiles.message': 'Det saknas filer i modellmappen.',
  'engine.error.missingFiles.hint':
    'Kontrollera att hämtningen blev klar och välj sedan mappen igen.',
  'engine.error.unreadableModel.message': 'Motorn kunde inte läsa den här modellen.',
  'engine.error.unreadableModel.hint':
    'Den konverterades med en struktur eller för en motorversion som den här motorn inte förstår.',
  'engine.error.loadFailed.message': 'Modellen kunde inte laddas.',
  'engine.error.loadFailed.hint': 'Detaljerna visar vad motorn rapporterade.',
  'engine.error.notAnswering.message': 'Motorn laddade modellen men började inte svara.',
  'engine.error.notAnswering.hint':
    'Ladda modellen igen. Om det fortsätter kan du prova en annan port i Inställningar.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Motorn fick slut på minne och avslutades.',
  'engine.error.crashedOutOfMemory.hint':
    'Ladda modellen igen med kortare kontext, eller avsluta andra appar.',
  'engine.error.crashed.message': 'Motorn avslutades oväntat.',
  'engine.error.crashed.hint': 'Ladda modellen igen för att fortsätta.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Ingen modell är laddad.',
  'chat.error.noModel.hint': 'Ladda en modell först.',
  'chat.error.overContextLimit':
    'Den här chatten behöver {needed} token men kontextgränsen är {limit}. Starta en ny chatt, korta ned meddelandet eller höj kontextgränsen.',
  'chat.error.noAnswer.message': 'Motorn kunde inte svara.',
  'chat.error.noAnswer.hint': 'Detaljerna visar vad den rapporterade.',
  'chat.error.notResponding.message': 'Motorn slutade svara.',
  'chat.error.notResponding.hint': 'Ladda modellen igen för att fortsätta.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Det gick inte att söka efter uppdateringar.',
  'updates.error.checkFailed.hint': 'Kontrollera internetanslutningen och försök igen.',
  'updates.error.installFailed.message': 'Uppdateringen kunde inte installeras.',
  'updates.error.installFailed.hint': 'Du kan hämta den nya versionen från GitHub i stället.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Den mappen valdes inte i den här appen.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Välj en Python-tolk',
  'dialog.choosePython.message': 'Välj python-filen i en miljö där mlx-lm är installerat.',
  'dialog.choosePython.button': 'Använd denna Python',
  'dialog.chooseModel.title': 'Välj en modellmapp',
  'dialog.chooseModel.button': 'Välj modell',
  'dialog.chooseAdapter.title': 'Välj en adaptermapp',
  'dialog.chooseAdapter.button': 'Välj adapter',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Om {app}',
  'menu.app.settings': 'Inställningar…',
  'menu.app.services': 'Tjänster',
  'menu.app.hide': 'Göm {app}',
  'menu.app.hideOthers': 'Göm övriga',
  'menu.app.showAll': 'Visa alla',
  'menu.app.quit': 'Avsluta {app}',
  'menu.file.title': 'Arkiv',
  'menu.file.newChat': 'Ny chatt',
  'menu.file.openModel': 'Öppna modell…',
  'menu.file.closeWindow': 'Stäng fönster',
  'menu.edit.title': 'Redigera',
  'menu.edit.undo': 'Ångra',
  'menu.edit.redo': 'Gör om',
  'menu.edit.cut': 'Klipp ut',
  'menu.edit.copy': 'Kopiera',
  'menu.edit.paste': 'Klistra in',
  'menu.edit.selectAll': 'Markera allt',
  'menu.view.title': 'Innehåll',
  'menu.view.toggleSidebar': 'Visa/göm sidofältet',
  'menu.view.toggleModelPanel': 'Visa/göm modellpanelen',
  'menu.view.actualSize': 'Verklig storlek',
  'menu.view.zoomIn': 'Zooma in',
  'menu.view.zoomOut': 'Zooma ut',
  'menu.view.toggleFullScreen': 'Växla helskärmsläge',
  'menu.window.title': 'Fönster',
  'menu.window.minimize': 'Minimera',
  'menu.window.zoom': 'Zooma',
  'menu.window.bringAllToFront': 'Lägg alla överst',
  'menu.help.title': 'Hjälp',
  'menu.help.disclaimer': 'Ansvarsfriskrivning',
  'menu.help.github': '{app} på GitHub',
  'menu.help.reportProblem': 'Rapportera ett problem',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Låg',
  'reasoning.effort.medium': 'Medel',
  'reasoning.effort.high': 'Hög',
  'reasoning.effort.xhigh': 'Extra hög',
  'reasoning.effort.max': 'Maximal',
}
