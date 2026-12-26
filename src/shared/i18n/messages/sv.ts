import type { Messages } from '..'

/** Swedish. */
export const sv: Messages = {
  'router.review': 'Granska med den andra modellen',
  'router.reviewPrompt':
    'Granska det här svaret. Peka ut eventuella fel och föreslå förbättringar.',
  'router.needKey': 'Anslut din API-nyckel för OpenRouter',
  'router.getKey': 'Skaffa en API-nyckel',
  'router.notice':
    'Dina meddelanden och bilagor skickas till OpenRouter och modellens leverantör. Dina OpenRouter-priser gäller.',
  'router.search': 'Sök efter modell eller leverantör',
  'router.free': 'Gratis',
  'router.noMatches': 'Inga modeller matchar filtren.',
  'router.compare': 'Jämför med en lokal modell',
  'router.chooseLocal': 'Läs in en lokal modell för att jämföra.',
  'router.loadLocal': 'Läs in {model} för att återuppta jämförelsen.',
  'router.pairedHint':
    'Båda modellerna svarar på varje meddelande. Vid följdfrågor ser varje modell bara sina egna tidigare svar.',
  'router.follow': 'Fortsätt med den här modellen',
  'router.context': '{count} kontexttoken',
  'router.rates': '{input} indata · {output} utdata per miljon token',
  'router.catalogError': 'OpenRouter kunde inte hämta dina modeller.',
  'router.keyStorage': 'Säker nyckellagring är inte tillgänglig på den här datorn.',
  'router.unavailable': 'Nyckeln har inte längre tillgång till modellen.',
  'router.interrupted': 'Leverantören avbröt svaret.',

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
  'welcomeStore.title': 'Välkommen till MonstarX Studio',
  'welcomeStore.intro': 'Kraftfulla AI-modeller, direkt på din dator.',
  'welcomeStore.pointOffline':
    'Fungerar offline. På planet, på tåget, var som helst: när en modell väl finns på din dator behöver du ingen internetanslutning.',
  'welcomeStore.pointFree': 'Lokal chatt är gratis, utan konto eller kostnad per token.',
  'welcomeStore.pointPrivate':
    'I lokala chattar stannar dina meddelanden och filer på den här datorn.',
  'welcomeStore.pointCareful':
    'Precis som all AI kan modeller göra misstag, så kontrollera allt som är viktigt. Du kan rapportera ett svar direkt i appen.',
  'welcomeStore.start': 'Kom igång',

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
  'common.memoryInUse': 'Använder {size} minne',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Inte på den här datorn än',
  'unsupported.body':
    'MonstarX Studio kör modeller med MLX på en Mac med Apple-kisel och med llama.cpp på Windows. På den här datorn går det inte att köra dem.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Redo · på {host}',
  'topBar.modelLoading': 'Laddar {model}',
  'topBar.modelFailed': '{model} kunde inte laddas',
  'topBar.noModel': 'Ingen modell laddad',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Redo när du är det',
  'conversation.emptyBody': '{model} är laddad och körs helt på den här datorn.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} körs på {host}. Dina meddelanden skickas dit via nätverket.',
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
  'report.open': 'Rapportera det här svaret',
  'report.title': 'Rapportera det här svaret',
  'report.intro':
    'Om ett svar är skadligt eller stötande, berätta gärna för oss. Din e-postapp öppnas med en rapport till {email}, och inget skickas förrän du själv skickar den.',
  'report.contents':
    'Rapporten innehåller svaret, modellens namn och appens version. Ditt meddelande utelämnas; lägg till det om det hjälper.',
  'report.prompt': 'Vad var fel med det här svaret?',
  'report.send': 'Öppna e-post',
  'report.copy': 'Kopiera rapport',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'De bifogade filerna tar upp ungefär {count} token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Bifoga filer',
  'composer.dropFiles': 'Släpp filerna för att bifoga dem',
  'composer.removeFile': 'Ta bort {name}',
  'composer.readingFile': 'Läser…',
  'composer.dismissProblems': 'Stäng',
  'composer.imagesNotRead':
    'Den här modellen kan inte läsa bilder. Ta bort dem för att skicka meddelandet.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Ungefär {count} token',
  'attachment.viewImage': 'Visa {name}',
  'attachment.viewText': 'Visa texten som lästs ur {name}',
  'attachment.textNote': 'Det här är texten som modellen läser ur filen.',
  'attachment.problem.unsupported':
    '{name} kan inte bifogas. Du kan bifoga text- och kodfiler, PDF-filer, Word-, Excel-, PowerPoint- och OpenDocument-filer samt bilder.',
  'attachment.problem.convertFirst':
    '{name} har ett äldre format eller ett Apple-format. Spara den som PDF, eller som en nyare Word-, Excel- eller PowerPoint-fil, för att bifoga den.',
  'attachment.problem.imageFormat':
    '{name} har ett bildformat som inte kan läsas här. Bifoga en PNG, JPEG, WebP eller GIF i stället.',
  'attachment.problem.imagesUnsupported':
    '{name} är en bild, och den här modellen kan inte läsa bilder.',
  'attachment.problem.tooLarge': '{name} är för stor för att bifogas.',
  'attachment.problem.tooLong': '{name} innehåller mer text än en modell kan läsa åt gången.',
  'attachment.problem.noText':
    '{name} har ingen text att läsa. Ett skannat dokument består bara av bilder av sidorna.',
  'attachment.problem.locked':
    '{name} är lösenordsskyddad. Spara en kopia utan lösenord för att bifoga den.',
  'attachment.problem.unreadable': '{name} kunde inte läsas. Den kan vara skadad.',
  'attachment.problem.tooMany': 'Ett meddelande kan innehålla upp till {count} filer.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Säg hej och presentera dig i en kort mening.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Välj en modell',
  'chooser.intro':
    'Hämta en modell nedan eller öppna mappen för en MLX-modell på den här datorn. Du kan lägga till en adapter innan modellen laddas.',
  'chooser.chooseFolder': 'Välj modellmapp',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Hämta en modell nedan eller öppna en GGUF-modellfil på den här datorn. Du kan lägga till en adapter innan modellen laddas.',
  'chooser.chooseFile': 'Välj GGUF-fil',
  'chooser.loadedNow': 'Laddad nu',
  'chooser.inMemory': '{size} i minnet',
  'chooser.unload': 'Ladda ur',
  'chooser.connect': 'Anslut till en server',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'På {host}',
  'chooser.disconnect': 'Koppla från',

  // Connecting to a model on another computer.
  'connect.title': 'Anslut till en server',
  'connect.intro':
    'Chatta med en modell som körs på en annan dator: en annan MonstarX Studio som delar sin modell, LM Studio, Ollama eller vilken server som helst med ett OpenAI-kompatibelt API.',
  'connect.found': 'I det här nätverket',
  'connect.search': 'Sök i nätverket',
  'connect.searching': 'Söker…',
  'connect.looking': 'Letar…',
  'connect.nothingFound':
    'Inget hittat än. Kopior av MonstarX Studio som delar en modell visas här automatiskt. Sök i nätverket för att hitta LM Studio och Ollama på andra datorer.',
  'connect.thisComputer': 'Den här datorn',
  'connect.address': 'Adress',
  'connect.addressPlaceholder': '192.168.1.20 eller studio.local:8090',
  'connect.key': 'Åtkomstnyckel',
  'connect.keyPlaceholder': 'Om servern har en',
  'connect.connect': 'Anslut',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Servrar',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} på {host}',
  'connect.use': 'Använd',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-kompatibel server',

  'connections.title': 'Delas i det här nätverket',
  'connections.none': 'Inga datorer anslutna',
  'connections.one': '1 dator ansluten',
  'connections.many': '{count} datorer anslutna',
  'connections.replying': 'Ett svar skrivs',
  'connections.present': 'Ansluten',
  'connections.activeNow': 'Aktiv nu',
  'connections.lastSeen': 'Senaste förfrågan {time}',
  'connections.computerReplying': '{computer} (ett svar skrivs)',
  'connections.hint':
    'Andra datorer ansluter med den här adressen och åtkomstnyckeln i Inställningar.',
  'connections.settings': 'Inställningar för delning',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Dina modeller',
  'chooser.deleteModel': 'Radera modell',
  'chooser.confirmDelete': 'Radera',
  'chooser.removeFromList': 'Ta bort från listan',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Hämta en modell',
  'download.button': 'Hämta',
  'download.open': 'Öppna',
  'download.resume': 'Återuppta',
  'download.retry': 'Försök igen',
  'download.cancel': 'Avbryt hämtningen',
  // Shown while another download runs first.
  'download.waiting': 'Väntar',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} kvar',
  'download.paused': 'Pausad vid {percent}',
  'download.showMore': 'Visa {count} till som kräver mer minne än den här datorn har',
  'download.showLess': 'Göm modellerna som kräver mer minne',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Hämtningar sparas i {folder}.',
  'download.changeFolder': 'Ändra',
  'download.changeFolderBusy': 'Mappen kan ändras när hämtningarna är klara.',
  'download.sourceLink': 'Öppna originalmodellen på Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Visa detaljer',
  'download.hideDetails': 'Göm detaljer',
  'download.madeBy': 'Skapad av',
  'download.released': 'Släppt',
  'download.parameters': 'Parametrar',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} aktiva',
  'download.license': 'Licens',
  'download.original': 'Originalmodell',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Hämtas från',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Vardagsbruk',
  'download.strength.reasoning': 'Resonemang',
  'download.strength.coding': 'Kodning',
  'download.strength.lightweight': 'Liten och snabb',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Alla modeller',
  'modelReview.showInFolder': 'Visa i mapp',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arkitektur',
  'modelReview.size': 'Storlek',
  'modelReview.fits': 'Får plats i minnet',
  'modelReview.tightFit': 'Får knappt plats i minnet',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Delvis på processorn',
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
  'modelReview.engineSetup':
    'Den här modellen körs på en nyare motorversion. Den installeras första gången modellen laddas. Det tar några minuter och görs bara en gång.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Laddar in {size} i minnet',
  'modelLoading.engineSetup': 'Installerar motorversionen som den här modellen behöver',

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
  'modelPanel.disconnect': 'Koppla från',
  'modelPanel.thinking': 'Tänkande',
  'modelPanel.thinkingHint': 'Låter modellen resonera innan den svarar. Långsammare, ofta bättre.',
  'modelPanel.thinkingOn': 'På',
  'memorySaver.label': 'Spara minne',
  'memorySaver.compact': 'Mindre grupper',
  'memorySaver.compactHint':
    'Mindre grupper använder mindre tillfälligt minne. Hela modellen är kvar i minnet och svaren kan ta längre tid.',
  'memorySaver.hint':
    'Använder din SSD så att modellen bara tar så här mycket minne. Det är samma modell med långsammare svar. Med mer minne går det snabbare.',
  'memorySaver.imagesHint': 'Bilder kräver 10 GB.',
  'memorySaver.draftHint': 'Första gången hämtas {size}.',
  'memorySaver.dense':
    'Alternativen 5 GB, 10 GB och 15 GB kräver en mixture-of-experts-modell, som bara använder en del av sina vikter för varje ord.',
  'memorySaver.incompatible':
    'Alternativen 5 GB, 10 GB och 15 GB kräver en kompatibel MLX-modell utan adapter.',
  'memorySaver.draft': 'Förbereder utkastmodellen…',
  'modelPanel.thinkingOff': 'Av',
  'modelPanel.context': 'Kontext',
  'modelPanel.contextHint':
    'Hur mycket av chatten modellen ser åt gången. Mer kontext kräver mer minne.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Modellen laddades med {loaded} token. Ladda om den för att använda den längre kontexten.',
  'modelPanel.reload': 'Ladda om',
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
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Den här modellen körs på en annan dator. Dina meddelanden och filer skickas dit via nätverket.',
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
  'engineSetup.installingIntroShipped': 'Det tar en liten stund och görs bara första gången.',
  'engineSetup.stepTools': 'Hämta installationsprogrammet',
  'engineSetup.stepPython': 'Installera Python',
  'engineSetup.stepEngine': 'Installera MLX-motorn',
  'engineSetup.stepVerify': 'Kontrollera att allt fungerar',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio kör modeller med llama.cpp. Installationen hämtar versionen för datorns grafikkort till appens egen mapp. Inget annat på den här datorn ändras.',
  'engineSetup.installingIntroLlama': 'Det tar en minut eller två och görs bara en gång.',
  'engineSetup.stepDownload': 'Hämta llama.cpp',
  'engineSetup.stepGraphics': 'Kontrollera grafikkortet',

  // Settings.
  'settings.title': 'Inställningar',
  'settings.appearance': 'Utseende',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Ljust',
  'settings.themeDark': 'Mörkt',
  'settings.apiPort': 'Port för lokalt API',
  'settings.apiPortHint':
    'Andra appar når en laddad modell på {url}. En ändring gäller nästa gång en modell laddas.',
  'settings.share': 'Dela i det här nätverket',
  'settings.shareHint':
    'Låter andra datorer i det här nätverket chatta med modellen som är laddad här, om de har åtkomstnyckeln. macOS kan fråga en gång om MonstarX Studio får ta emot inkommande anslutningar.',
  'settings.shareAddress': 'Adress',
  'settings.shareKey': 'Åtkomstnyckel',
  'settings.shareNewKey': 'Ny nyckel',
  'settings.shareKeyHint':
    'Ange adressen och nyckeln i MonstarX Studio på den andra datorn, eller i valfri app som använder OpenAI:s API. En ny nyckel stänger ute alla datorer som hade den gamla.',
  'settings.shareConnected': 'Anslutna',
  'settings.engine': 'Motor',
  'settings.engineManaged': 'Installeras och hanteras av appen.',
  'settings.engineShipped': 'Ingår i appen.',
  'settings.engineCustom': 'Din miljö: {path}',
  'settings.engineInstalling': 'Installerar…',
  'settings.engineMissing': 'Inte installerad än.',
  'settings.engineSetUp': 'Installera motorn',
  'settings.engineReinstall': 'Installera om',
  'settings.engineUseBuiltIn': 'Använd den inbyggda motorn',
  'settings.engineUseOwnPython': 'Använd min egen Python',
  'settings.engineChooseAnotherPython': 'Välj en annan Python',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Inget grafikkort hittades: modellerna körs på processorn.',
  'settings.engineProcessorChosen':
    'Modellerna körs på processorn, enligt inställningen Grafik nedan.',
  'settings.engineCheckAgain': 'Kontrollera igen',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafik',
  'settings.graphicsHint':
    'llama.cpp har en version för varje typ av grafikkort. ”Automatiskt” väljer den snabbaste som den här datorn kan använda. Vid en ändring hämtas den versionen.',
  'settings.graphicsHintShipped':
    '”Automatiskt” kör modellerna på grafikkortet när det finns ett. ”Endast processor” håller dem borta från det.',
  'settings.graphicsAuto': 'Automatiskt',
  'settings.graphicsCpu': 'Endast processor',
  'settings.modelsFolder': 'Mapp för modeller',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Hämtade modeller sparas i {folder}.',
  'settings.greeting': 'Säg hej när en modell laddas',
  'settings.greetingHint':
    'Modellen säger hej när den har laddats klart. Det värmer också upp den, så att ditt första meddelande får ett snabbt svar.',
  'settings.updates': 'Uppdateringar',
  'settings.updatesDisabled': 'Av när appen körs från källkod.',
  'settings.updatesAppStore': 'App Store håller MonstarX Studio uppdaterat.',
  'settings.updatesMicrosoftStore': 'Microsoft Store håller MonstarX Studio uppdaterat.',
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
  'settings.advanced': 'Avancerat',
  'settings.menuBar': 'Visa i menyraden',
  'settings.menuBarHint':
    'Se i menyraden vilken modell som är laddad, hur mycket minne den använder och vem som är ansluten, och ladda ur den därifrån. När du stänger fönstret fortsätter MonstarX Studio att köras där.',
  'settings.tray': 'Visa i systemfältet',
  'settings.trayHint':
    'Se i systemfältet vilken modell som är laddad, hur mycket minne den använder och vem som är ansluten, och ladda ur den därifrån. När du stänger fönstret fortsätter MonstarX Studio att köras där.',
  'settings.openAtLogin': 'Öppna vid inloggning',
  'settings.openAtLoginHint': 'Startar MonstarX Studio när du loggar in på den här datorn.',
  'settings.openAtLoginFromSource': 'Tillgängligt i den installerade appen.',
  'settings.openAtLoginApproval':
    'Väntar på ditt godkännande. Slå på MonstarX Studio i Systeminställningar, under Allmänt › Startobjekt.',
  'settings.openLoginItems': 'Öppna Startobjekt',
  'settings.openAtLoginInSystem':
    'Windows startar MonstarX Studio när du loggar in, när du har slagit på det i Inställningar, under Appar › Autostart.',
  'settings.openStartupApps': 'Öppna Autostart-inställningar',
  'settings.startInMenuBar': 'Starta i menyraden',
  'settings.startInMenuBarHint':
    'Vid inloggning öppnas MonstarX Studio utan fönster. Öppna fönstret från menyraden när du behöver det.',
  'settings.startInTray': 'Starta i systemfältet',
  'settings.startInTrayHint':
    'Vid inloggning öppnas MonstarX Studio utan fönster. Öppna fönstret från systemfältet när du behöver det.',
  'settings.startupModel': 'Ladda en modell vid start',
  'settings.startupModelHint':
    'Varje gång MonstarX Studio startar laddas den här modellen med sina sparade inställningar, redo för dig, andra appar och andra datorer.',
  'settings.startupModelNone': 'Ingen',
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
  'about.privacy': 'Integritet',
  'about.privacyValue': 'Samlar inte in data',
  'about.privacyPolicy': 'Integritetspolicy',
  'about.responsibility':
    'Endast avsedd för experiment och forskning. Du ansvarar för de modeller du kör och för vad du gör med dem.',
  'about.readDisclaimer': 'Läs ansvarsfriskrivningen',
  'about.responsibilityStore':
    'Modeller körs på din dator och kan göra misstag. Du väljer vilka modeller du kör, och du ansvarar för hur du använder deras svar.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'Endast för experiment och forskning. Du ansvarar för de modeller du kör.',
  'disclaimerNote.link': 'Ansvarsfriskrivning',
  'disclaimerNote.textStore': 'Modeller kan göra misstag. Kontrollera allt som är viktigt.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Kopiera kod',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Den här modellen finns inte kvar.',
  'model.issue.missing.hint':
    'Den har flyttats eller raderats, eller så ligger den på en enhet som inte är ansluten.',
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
  'model.issue.gguf.message': 'GGUF-modeller kan inte köras på en Mac än.',
  'model.issue.gguf.hint':
    'De fungerar i MonstarX Studio för Windows. På en Mac väljer du en MLX-modell.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Det här är inte en GGUF-modell.',
  'model.issue.notGguf.hint': '{reason} Välj en .gguf-fil.',
  'model.issue.chooseGguf.hint': 'Välj modellens .gguf-fil.',
  'model.issue.ggufFolder.message':
    'Den här mappen innehåller GGUF-filer. Öppna en av dem i stället.',
  'model.issue.ggufIsAdapter.message': 'Den här filen är en adapter, inte en modell.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Välj modellen som den gjordes för och lägg sedan till den här filen med ”{button}”.',
  'model.issue.ggufIsProjector.message':
    'Den här filen är bilddelen av en modell, inte själva modellen.',
  'model.issue.ggufIsProjector.hint':
    'Välj modellens huvudsakliga .gguf-fil. Appen hittar den här filen bredvid och använder den för bilder.',
  'model.issue.ggufNotFirstPart.message':
    'Det här är en del av en modell som är uppdelad i flera filer.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Välj den första delen, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'En del av den här modellen saknas: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Den här modellen är uppdelad i {parts} filer. Se till att alla ligger i samma mapp.',
  'model.issue.mlxNeedsMac.message':
    'Det här är en MLX-modell, och sådana kan bara köras på en Mac.',
  'model.issue.mlxNeedsMac.hint': 'Hämta en GGUF-version av modellen och välj dess .gguf-fil.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Den här modellen behöver det mesta av datorns minne ({size} av {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Den här modellen är större än datorns minne ({size} av {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Den här modellen är större än grafikkortets minne ({size} av {limit}).',
  'model.issue.memoryPartial.hint':
    'En del av den körs på processorn, vilket är långsammare. En mindre kvantisering går snabbare.',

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
  'adapter.issue.notGgufAdapter.message': 'Den här filen är inte en GGUF-adapter.',
  'adapter.issue.notGgufAdapter.hint':
    'En GGUF-modell behöver en LoRA-adapter som har konverterats till GGUF, till exempel med convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Den gjordes för arkitekturen {adapter}, men den här modellen använder {model}.',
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Bildfilen bredvid den här modellen passar inte till den.',
  'engine.error.projector.hint':
    'Ersätt mmproj-filen i modellens mapp med den som gjordes för den här modellen, eller ta bort den för att ladda modellen utan bilder.',
  'engine.error.adapter.message': 'Adaptern passar inte den här modellen.',
  'engine.error.adapter.hint': 'Välj en adapter som gjordes för den här modellen.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Hämtningen avbröts.',
  'library.error.network.hint':
    'Kontrollera internetanslutningen och klicka sedan på Försök igen. Hämtningen fortsätter där den avbröts.',
  'library.error.damaged.message': 'En hämtad fil var skadad.',
  'library.error.damaged.hint': 'Klicka på Försök igen för att hämta den på nytt.',
  'library.error.unavailable.message': 'Hugging Face erbjuder inte längre den här modellen.',
  'library.error.unavailable.hint':
    'Den kan ha flyttats eller gjorts privat. En nyare version av appen kan visa den igen.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Det finns inte tillräckligt med ledigt utrymme.',
  'library.error.diskFull.hint':
    'Hämtningen behöver {size} till, och {free} är ledigt. Frigör utrymme eller välj en annan mapp för modeller och klicka sedan på Försök igen.',
  'library.error.diskFullNow.hint':
    'Disken blev full under hämtningen. Frigör utrymme och klicka sedan på Försök igen.',
  'library.error.folder.message': 'Det går inte att skriva till mappen för modeller.',
  'library.error.folder.hint': 'Välj en annan mapp för modeller och klicka sedan på Försök igen.',
  // {folder} is the full path of a folder.
  'library.error.exists.message':
    'Det finns redan en mapp med det här namnet i mappen för modeller.',
  'library.error.exists.hint': 'Flytta eller byt namn på {folder} och klicka sedan på Försök igen.',
  'library.error.notInFolder': 'Bara modeller i mappen för modeller kan raderas här.',
  'library.error.inUse': 'Den här modellen är laddad. Ladda ur den innan du raderar den.',
  'library.error.busy': 'Vänta tills hämtningarna är klara innan du ändrar mappen för modeller.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Ange en adress, till exempel 192.168.1.20 eller studio.local:8090.',
  'network.error.unreachable':
    'Inget svar från {address}. Kontrollera adressen och att den andra datorn är påslagen, finns i det här nätverket och har delning aktiverad.',
  'network.error.keyNeeded': 'Den här servern kräver en åtkomstnyckel.',
  'network.error.keyRefused': 'Servern godkände inte åtkomstnyckeln.',
  'network.error.notModelServer': 'Något svarade på {address}, men det är ingen modellserver.',
  'network.error.noModels': 'Den här servern har inga modeller att chatta med.',
  'network.error.modelGone': 'Servern erbjuder inte längre den modellen.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} slutade svara.',
  'network.error.lostHint':
    'Kontrollera att den andra datorn är påslagen och finns i det här nätverket, och försök sedan igen.',
  'network.error.shareFailed': 'Delningen kunde inte starta på port {port}.',
  'network.error.shareFailedHint':
    'En annan app kanske använder den porten. Avsluta den och slå sedan av och på delningen igen.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Den mappen valdes inte i den här appen.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Välj en Python-tolk',
  'dialog.choosePython.message': 'Välj python-filen i en miljö där mlx-lm är installerat.',
  'dialog.choosePython.button': 'Använd denna Python',
  'dialog.chooseModel.title': 'Välj en modellmapp',
  'dialog.chooseModel.button': 'Välj modell',
  'dialog.chooseGguf.title': 'Välj en GGUF-modellfil',
  'dialog.chooseAdapter.title': 'Välj en adaptermapp',
  'dialog.chooseGgufAdapter.title': 'Välj en GGUF-adapterfil',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF-modeller',
  'dialog.chooseAdapter.button': 'Välj adapter',
  'dialog.chooseModelsFolder.title': 'Välj var hämtade modeller ska sparas',
  'dialog.chooseModelsFolder.button': 'Använd denna mapp',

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

  'tray.unload': 'Ladda ur modell',
  'tray.stopLoading': 'Stoppa laddning',
  'tray.load': 'Ladda modell',
  'tray.noModels': 'Inga modeller än',
  'tray.allModels': 'Alla modeller…',
  'tray.share': 'Dela i det här nätverket',
  'tray.open': 'Öppna {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Låg',
  'reasoning.effort.medium': 'Medel',
  'reasoning.effort.high': 'Hög',
  'reasoning.effort.xhigh': 'Extra hög',
  'reasoning.effort.max': 'Maximal',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Låt modellen göra jobbet',
  'agent.menuBody':
    'I en mapp du väljer läser, skriver och ordnar den filer, kör kommandon och använder dina integrationer.',
  'agent.chooseFolder': 'Välj en mapp…',
  'agent.newFolder': 'Börja med en tom mapp',
  'agent.recentFolders': 'Senaste mappar',
  'agent.connectors': 'Integrationer…',
  'agent.turnOff': 'Stäng av',
  'agent.noTools':
    '{model} kan inte använda verktyg och kan därför inte arbeta som agent. Välj en modell som kan.',
  'agent.mode.label': 'När agenten frågar',
  'agent.mode.ask': 'Fråga först',
  'agent.mode.askHint': 'Du ser och godkänner varje ändring och kommando innan något händer.',
  'agent.mode.auto': 'Arbeta självständigt',
  'agent.mode.autoHint':
    'Agenten ändrar filer och kör kommandon i mappen utan att fråga. Den frågar före allt som sträcker sig utanför mappen.',
  'agent.mode.autoHintCommands':
    'Agenten ändrar filer i mappen utan att fråga. Den frågar före varje kommando.',
  'agent.empty.title': 'Vad behöver göras?',
  'agent.empty.body': '{model} arbetar i ”{folder}”. Du ser varje steg och kan ångra ändringarna.',
  'agent.empty.context':
    'Den här modellen har nu plats för {count} token. En agent arbetar bättre med fler.',
  'agent.empty.raise': 'Använd {count}',
  'agent.sentTo': 'Det den läser i mappen skickas till {place}, där den här modellen körs.',
  'agent.placeholder': 'Beskriv en uppgift',
  'agent.contextHint':
    '{used} av {limit} token används. När en chatt växer ur kontexten sammanfattas dess äldre delar.',
  'agent.step.read': 'Läs',
  'agent.step.list': 'Lista',
  'agent.step.search': 'Sök',
  'agent.step.write': 'Skriv',
  'agent.step.edit': 'Redigera',
  'agent.step.move': 'Flytta',
  'agent.step.delete': 'Radera',
  'agent.step.folder': 'Ny mapp',
  'agent.step.sum': 'Beräkna',
  'agent.step.command': 'Kör',
  'agent.status.preparing': 'Skrivs',
  'agent.status.asking': 'Väntar på dig',
  'agent.status.running': 'Körs',
  'agent.status.done': 'Klart',
  'agent.status.failed': 'Misslyckades',
  'agent.status.refused': 'Inte tillåtet',
  'agent.status.stopped': 'Stoppat',
  'agent.step.noOutput': 'Inga utdata',
  'agent.step.notShown': 'Innehållet visas inte: det är inte text, eller så är det för stort.',
  'agent.writing': 'Skriver nästa steg, {count} token',
  'agent.compacted': 'Äldre delar av chatten sammanfattades för att ge plats.',
  'agent.ask.change': 'Vill du tillåta den här ändringen?',
  'agent.ask.command': 'Vill du köra det här kommandot?',
  'agent.ask.connector': 'Vill du använda {connector}?',
  'agent.ask.reachFolder':
    'Det kan bara ändra filer i den här mappen och har ingen internetåtkomst.',
  'agent.ask.reachInternet': 'Det använder internet och kan bara ändra filer i den här mappen.',
  'agent.ask.reachAll': 'Det kommer åt allt på den här datorn som du själv kommer åt.',
  'agent.ask.gitHook':
    'Git kör den här filen av sig självt, till exempel när du gör en commit. Tillåt det bara om du vet vad den gör.',
  'agent.ask.allow': 'Tillåt',
  'agent.ask.always': 'Alltid i den här chatten',
  'agent.ask.alwaysChanges': 'Tillåter alla filändringar i den här mappen under resten av chatten',
  'agent.ask.alwaysCommands':
    'Tillåter alla kommandon som inte når längre än det här under resten av chatten',
  'agent.ask.alwaysThis': 'Tillåter exakt det här under resten av chatten',
  'agent.ask.alwaysTool':
    'Tillåter det här verktyget under resten av chatten, vad det än ombeds göra',
  'agent.ask.no': 'Tillåt inte',
  'agent.changed': 'Ändrade filer: {count}',
  'agent.undo': 'Ångra',
  'agent.undone': 'Ändringarna har ångrats',
  'agent.undoSkipped': 'Återställdes inte, eftersom de har ändrats sedan dess: {files}',
  'agent.replaced.trash': 'Det som fanns där innan ligger i papperskorgen: {name}',
  'agent.replaced.recycleBin': 'Det som fanns där innan ligger i Papperskorgen: {name}',
  'agent.replaced.folder': 'Det som fanns där innan ligger nu i mappen {name}',
  'agent.undoPartial': 'Det gick inte att spara en kopia av vissa filer, så allt kan inte ångras.',
  'agent.undoFirst':
    'Ångra först ändringarna från det här svaret, eller skriv ett nytt meddelande.',
  'agent.notify.asking': 'Agenten behöver ditt tillstånd',
  'agent.notify.done': 'Agenten är klar',
  'agent.error.folderTooWide':
    'En agent kan inte arbeta i den här mappen, eftersom den innehåller systemfiler, nycklar eller alla dina filer. Välj en mapp som bara innehåller det agenten behöver.',
  'agent.error.folderGone': 'Den här mappen finns inte längre: {folder}',
  'agent.error.busy': 'Agenten arbetar fortfarande i den här chatten.',
  'agent.error.nothingToUndo': 'Det finns inget kvar att ångra.',
  'agent.undoneFolder': 'Ångrade ändringar {time}',
  'agent.error.ended': 'Agenten avslutades oväntat. Skicka ett meddelande för att fortsätta.',
  'dialog.chooseAgentFolder.title': 'Välj en mapp som agenten ska arbeta i',
  'dialog.startProgram.title': 'Vill du starta det här programmet åt agenten?',
  'dialog.startProgram.body':
    'Det startar varje gång en agent arbetar och kan göra allt på den här datorn som du själv kan göra. Fortsätt bara om du vet vad det är.',
  'dialog.startProgram.button': 'Starta',
  'connectors.title': 'Integrationer',
  'connectors.hint':
    'Tjänster och program som ger agenten fler verktyg, till exempel för anteckningar, kalender eller kodförråd. Allt som talar MCP, Model Context Protocol, fungerar.',
  'connectors.add': 'Lägg till…',
  'connectors.tools': 'Verktyg: {count}',
  'connectors.connecting': 'Ansluter…',
  'connectors.needsSignIn': 'Du behöver logga in.',
  'connectors.signIn': 'Logga in…',
  'connectors.finishInBrowser': 'Slutför inloggningen i webbläsaren.',
  'connectors.check': 'Kontrollera igen',
  'connectors.edit': 'Redigera {name}',
  'connectors.remove': 'Ta bort',
  'connectors.addTitle': 'Lägg till en integration',
  'connectors.editTitle': 'Redigera integrationen',
  'connectors.name': 'Namn',
  'connectors.kind': 'Typ',
  'connectors.web': 'Tjänst på webben',
  'connectors.program': 'Program på den här datorn',
  'connectors.address': 'Adress',
  'connectors.command': 'Kommando',
  'connectors.commandHint': 'Så som du skulle skriva det i en terminal.',
  'connectors.keys': 'Nycklar',
  'connectors.keysHintWeb':
    'Bara om tjänsten kräver dem. De skickas som headers och sparas krypterade. En tjänst med egen inloggning öppnas i webbläsaren i stället.',
  'connectors.keysHintProgram':
    'Bara om programmet kräver dem. Det får dem som miljövariabler, och de sparas krypterade.',
  'connectors.addKey': 'Lägg till en nyckel',
  'connectors.keyName': 'Nyckelns namn',
  'connectors.keyValue': 'Värde',
  'connectors.keySaved': 'Sparat',
  'connectors.removeKey': 'Ta bort {name}',
  'connectors.trustWeb':
    'Agenten kan skicka det den läser till den här tjänsten. Lägg bara till tjänster som du litar på.',
  'connectors.trustProgram':
    'Programmet kan göra allt på den här datorn som du själv kan göra. Lägg bara till program som du litar på.',
  'connectors.save': 'Spara',
  'connectors.error.name': 'Ge integrationen ett namn.',
  'connectors.error.address': 'Ange hela adressen, som börjar med https://',
  'connectors.error.program': 'Ange kommandot som startar programmet.',
  'connectors.error.secret':
    '”{name}” kan inte användas. Kontrollera om namnet eller värdet innehåller mellanslag eller radbrytningar.',
  'connectors.error.timeout': 'Svaret kom inte i tid.',
}
