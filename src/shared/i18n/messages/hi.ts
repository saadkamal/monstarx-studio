import type { Messages } from '..'

/** Hindi. */
export const hi: Messages = {
  'router.review': 'दूसरे मॉडल से समीक्षा कराएँ',
  'router.reviewPrompt': 'इस उत्तर की समीक्षा करें। किसी भी गलती की पहचान करें और सुधार सुझाएँ।',
  'router.needKey': 'अपनी OpenRouter API कुंजी जोड़ें',
  'router.getKey': 'API कुंजी प्राप्त करें',
  'router.notice':
    'आपके संदेश और अटैचमेंट OpenRouter और मॉडल प्रदाता को भेजे जाते हैं। आपके OpenRouter की दरें लागू होती हैं।',
  'router.search': 'मॉडल या प्रदाता खोजें',
  'router.free': 'मुफ़्त',
  'router.noMatches': 'इन फ़िल्टर से कोई मॉडल मेल नहीं खाता।',
  'router.compare': 'स्थानीय मॉडल से तुलना करें',
  'router.chooseLocal': 'तुलना के लिए एक स्थानीय मॉडल लोड करें।',
  'router.loadLocal': 'तुलना फिर शुरू करने के लिए {model} लोड करें।',
  'router.pairedHint':
    'दोनों मॉडल हर संदेश का जवाब देते हैं। आगे के सवालों में हर मॉडल को केवल अपने पिछले जवाब दिखाई देते हैं।',
  'router.follow': 'इस मॉडल के साथ जारी रखें',
  'router.context': '{count} कॉन्टेक्स्ट टोकन',
  'router.rates': 'प्रति दस लाख टोकन इनपुट {input} · आउटपुट {output}',
  'router.catalogError': 'OpenRouter आपके मॉडलों की सूची नहीं दे सका।',
  'router.keyStorage': 'इस कंप्यूटर पर कुंजी का सुरक्षित भंडारण उपलब्ध नहीं है।',
  'router.unavailable': 'इस कुंजी से अब यह मॉडल उपलब्ध नहीं है।',
  'router.interrupted': 'प्रदाता ने जवाब बीच में रोक दिया।',

  // The step every new user sees once, before anything else.
  'welcome.title': 'शुरू करने से पहले',
  'welcome.intro': 'MonstarX Studio आपके अपने कंप्यूटर पर AI मॉडल चलाता है। कृपया पहले इसे पढ़ें।',
  'welcome.pointResearch': 'यह केवल प्रयोग और शोध के लिए बनाया गया है।',
  'welcome.pointResponsibility':
    'इसमें कोई मॉडल शामिल नहीं है। क्या लोड करना है, यह आप चुनते हैं, और आप जो मॉडल चलाते हैं तथा उनके आउटपुट का जो करते हैं, उसकी ज़िम्मेदारी आपकी है।',
  'welcome.pointAbliterated':
    'कुछ मॉडलों से, जिन्हें अक्सर abliterated या uncensored कहा जाता है, सुरक्षा से जुड़ा व्यवहार हटा दिया गया होता है। अगर आप ऐसा कोई मॉडल चलाते हैं, तो पूरी तरह अपने जोखिम पर चलाते हैं।',
  'welcome.pointLiability':
    'यह सॉफ़्टवेयर “जैसा है” के आधार पर, बिना किसी वारंटी के दिया जाता है। इसका इस्तेमाल कैसे किया जाता है, इसके लिए हम कोई दायित्व स्वीकार नहीं करते।',
  'welcome.acceptance': 'जारी रखकर, आप पूरा अस्वीकरण स्वीकार करते हैं।',
  'welcome.readDisclaimer': 'पूरा अस्वीकरण पढ़ें',
  'welcome.backToSummary': 'सारांश पर वापस जाएँ',
  'welcome.englishOnly': 'पूरा अस्वीकरण अंग्रेज़ी में है।',
  'welcome.accept': 'मैंने समझ लिया',
  'welcome.quit': 'बाहर निकलें',
  'welcomeStore.title': 'MonstarX Studio में आपका स्वागत है',
  'welcomeStore.intro': 'शक्तिशाली AI मॉडल, जो सीधे आपके कंप्यूटर पर चलते हैं।',
  'welcomeStore.pointOffline':
    'ऑफ़लाइन काम करता है। हवाई जहाज़ में, ट्रेन में, कहीं भी: मॉडल एक बार आपके कंप्यूटर पर आ जाए, तो इंटरनेट कनेक्शन की ज़रूरत नहीं पड़ती।',
  'welcomeStore.pointFree': 'स्थानीय चैट मुफ़्त है। खाते या प्रति टोकन शुल्क की ज़रूरत नहीं है।',
  'welcomeStore.pointPrivate': 'स्थानीय चैट में आपके संदेश और फ़ाइलें इसी कंप्यूटर पर रहती हैं।',
  'welcomeStore.pointCareful':
    'किसी भी AI की तरह, मॉडल भी ग़लतियाँ कर सकते हैं, इसलिए महत्वपूर्ण बातों को ज़रूर जाँच लें। आप ऐप से ही किसी जवाब की रिपोर्ट कर सकते हैं।',
  'welcomeStore.start': 'शुरू करें',

  // The language list.
  'language.label': 'भाषा',
  'language.choose': 'भाषा चुनें',
  'language.search': 'भाषाएँ खोजें',
  'language.system': 'इस डिवाइस जैसी',
  'language.systemDetail': 'अभी {language}',
  'language.noMatch': '“{query}” से मेल खाने वाली कोई भाषा नहीं है।',

  // Small controls used everywhere.
  'common.close': 'बंद करें',
  'common.cancel': 'रद्द करें',
  'common.copy': 'कॉपी करें',
  'common.copied': 'कॉपी हो गया',
  'common.copyDetails': 'विवरण कॉपी करें',
  'common.memoryInUse': '{size} मेमोरी इस्तेमाल हो रही है',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'अभी इस कंप्यूटर पर उपलब्ध नहीं',
  'unsupported.body':
    'MonstarX Studio मॉडल को Apple silicon वाले Mac पर MLX से और Windows पर llama.cpp से चलाता है। इस कंप्यूटर पर यह मॉडल नहीं चला सकता।',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'चैट',
  'sidebar.show': 'साइडबार दिखाएँ',
  'sidebar.hide': 'साइडबार छिपाएँ',
  'sidebar.newChat': 'नई चैट',
  'sidebar.empty': 'आपकी चैट यहाँ दिखेंगी।',
  'sidebar.groupToday': 'आज',
  'sidebar.groupYesterday': 'बीता कल',
  'sidebar.groupPrevious7Days': 'पिछले 7 दिन',
  'sidebar.groupPrevious30Days': 'पिछले 30 दिन',
  'sidebar.groupOlder': 'इससे पहले',
  'sidebar.untitledChat': 'नई चैट',
  'sidebar.deleteChat': 'चैट डिलीट करें',
  'sidebar.confirmDelete': 'डिलीट करें',
  'sidebar.models': 'मॉडल',
  'sidebar.settings': 'सेटिंग्ज़',
  'sidebar.updateAvailable': 'अपडेट उपलब्ध है',
  'sidebar.updateReady': 'अपडेट तैयार है',
  'sidebar.updateVersion': 'संस्करण {version}',
  'sidebar.updateDownload': 'डाउनलोड करें',
  'sidebar.updateRestart': 'रीस्टार्ट करें',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'मॉडल सेटिंग्ज़ दिखाएँ',
  'topBar.hideModelSettings': 'मॉडल सेटिंग्ज़ छिपाएँ',
  'topBar.modelReady': '{model} · तैयार · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · तैयार · {host} पर',
  'topBar.modelLoading': '{model} लोड हो रहा है',
  'topBar.modelFailed': '{model} लोड नहीं हुआ',
  'topBar.noModel': 'कोई मॉडल लोड नहीं है',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'जब आप तैयार हों, शुरू करें',
  'conversation.emptyBody': '{model} लोड हो चुका है और पूरी तरह इसी कंप्यूटर पर चलता है।',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote': '{model}, {host} पर चलता है। आपके संदेश नेटवर्क के ज़रिए वहाँ भेजे जाते हैं।',
  'conversation.emptyBodyWithAdapter':
    '{model}, {adapter} के साथ लोड हो चुका है और पूरी तरह इसी कंप्यूटर पर चलता है।',
  'conversation.scrollToLatest': 'सबसे नए संदेश पर जाएँ',
  'conversation.loadingModel': '{model} लोड हो रहा है…',
  'conversation.showLoading': 'दिखाएँ',
  'conversation.noModel': 'यह चैट जारी रखने के लिए कोई मॉडल लोड करें।',
  'conversation.chooseModel': 'मॉडल चुनें',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'संपादित करके दोबारा भेजें',
  'message.editField': 'संदेश संपादित करें',
  'message.sendEdit': 'भेजें',
  'message.retry': 'दोबारा कोशिश करें',
  'report.open': 'इस जवाब की रिपोर्ट करें',
  'report.title': 'इस जवाब की रिपोर्ट करें',
  'report.intro':
    'अगर कोई जवाब हानिकारक या आपत्तिजनक है, तो कृपया हमें बताएँ। आपके ईमेल ऐप में {email} के लिए एक रिपोर्ट खुलती है, और जब तक आप उसे ख़ुद नहीं भेजते, कुछ भी नहीं भेजा जाता।',
  'report.contents':
    'रिपोर्ट में जवाब, मॉडल का नाम और ऐप का संस्करण होता है। आपका संदेश इसमें शामिल नहीं होता। अगर इससे मदद मिले, तो उसे जोड़ दें।',
  'report.prompt': 'इस जवाब में क्या ग़लत था?',
  'report.send': 'ईमेल खोलें',
  'report.copy': 'रिपोर्ट कॉपी करें',
  'message.waiting': 'मॉडल का इंतज़ार है',
  'message.reading': 'चैट पढ़ी जा रही है, {total} में से {processed} टोकन',
  'message.thinking': 'सोच रहा है',
  'message.thinkingFor': '{duration} से सोच रहा है',
  'message.thoughts': 'विचार',
  'message.thoughtFor': '{duration} तक सोचा',
  'message.stopped': 'रोका गया',
  'message.lengthLimit': 'जवाब की लंबाई की सीमा पूरी हो गई',
  'message.continue': 'जारी रखें',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'लंबे जवाबों के लिए मॉडल पैनल में “{setting}” बढ़ाएँ।',
  'message.speed': '{rate} टोकन/सेकंड',
  'message.timeToFirstToken': 'पहला टोकन {duration} में',
  'message.replyTokens': '{count} टोकन',
  'message.promptTokens': 'प्रॉम्प्ट: {prompt} टोकन, {cached} पिछली बारी से दोबारा इस्तेमाल हुए',

  // The composer: where messages are written.
  'composer.label': 'संदेश',
  'composer.placeholder': 'कुछ भी पूछें',
  'composer.send': 'भेजें',
  'composer.stop': 'रोकें (Esc)',
  'composer.busyElsewhere': 'दूसरी चैट में अभी जवाब आ रहा है',
  'composer.modelHint': '{model}। मॉडल सेटिंग्ज़ के लिए क्लिक करें।',
  'composer.modelHintWithAdapter': '{adapter} अडैप्टर के साथ {model}। मॉडल सेटिंग्ज़ के लिए क्लिक करें।',
  'composer.thinking': 'सोच-विचार',
  'composer.thinkingOff': 'सोच-विचार बंद',
  'composer.thinkingEffort': 'सोच-विचार · {effort}',
  'composer.thinkingHint': 'जवाब देने से पहले मॉडल को सोचने दें',
  'composer.thinkingChoiceOff': 'बंद',
  'composer.contextHint':
    '{limit} में से {used} टोकन इस्तेमाल में हैं। जब चैट कॉन्टेक्स्ट से बड़ी हो जाती है, तो उसके सबसे पुराने संदेश छोड़ दिए जाते हैं।',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'अटैच की गई फ़ाइलें लगभग {count} टोकन लेती हैं।',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'फ़ाइलें अटैच करें',
  'composer.dropFiles': 'अटैच करने के लिए फ़ाइलें यहाँ छोड़ें',
  'composer.removeFile': '{name} हटाएँ',
  'composer.readingFile': 'पढ़ी जा रही है…',
  'composer.dismissProblems': 'बंद करें',
  'composer.imagesNotRead': 'यह मॉडल इमेज नहीं पढ़ सकता। संदेश भेजने के लिए उन्हें हटाएँ।',
  // {count} is short, such as "12k".
  'attachment.tokens': 'लगभग {count} टोकन',
  'attachment.viewImage': '{name} देखें',
  'attachment.viewText': '{name} से पढ़ा गया टेक्स्ट दिखाएँ',
  'attachment.textNote': 'यह वह टेक्स्ट है जो मॉडल फ़ाइल से पढ़ता है।',
  'attachment.problem.unsupported':
    '{name} अटैच नहीं की जा सकती। आप टेक्स्ट और कोड फ़ाइलें, PDF, Word, Excel, PowerPoint और OpenDocument फ़ाइलें, और इमेज अटैच कर सकते हैं।',
  'attachment.problem.convertFirst':
    '{name} पुराने या Apple फ़ॉर्मैट में है। अटैच करने के लिए इसे PDF के रूप में, या Word, Excel या PowerPoint के नए फ़ॉर्मैट में सेव करें।',
  'attachment.problem.imageFormat':
    '{name} ऐसे इमेज फ़ॉर्मैट में है जिसे यहाँ पढ़ा नहीं जा सकता। इसके बजाय PNG, JPEG, WebP या GIF अटैच करें।',
  'attachment.problem.imagesUnsupported': '{name} एक इमेज है, और यह मॉडल इमेज नहीं पढ़ सकता।',
  'attachment.problem.tooLarge': '{name} अटैच करने के लिए बहुत बड़ी है।',
  'attachment.problem.tooLong': '{name} में उससे ज़्यादा टेक्स्ट है जितना कोई मॉडल एक बार में पढ़ सकता है।',
  'attachment.problem.noText':
    '{name} में पढ़ने लायक़ कोई टेक्स्ट नहीं है। स्कैन किए गए दस्तावेज़ में केवल उसके पेजों की तस्वीरें होती हैं।',
  'attachment.problem.locked':
    '{name} पासवर्ड से सुरक्षित है। अटैच करने के लिए इसकी एक कॉपी बिना पासवर्ड के सेव करें।',
  'attachment.problem.unreadable': '{name} पढ़ी नहीं जा सकी। हो सकता है फ़ाइल ख़राब हो।',
  'attachment.problem.tooMany': 'एक संदेश में अधिकतम {count} फ़ाइलें अटैच की जा सकती हैं।',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'नमस्ते कहें और एक छोटे वाक्य में अपना परिचय दें।',

  // Choosing a model: picking a folder.
  'chooser.title': 'मॉडल चुनें',
  'chooser.intro':
    'नीचे से कोई मॉडल डाउनलोड करें, या इस कंप्यूटर पर मौजूद किसी MLX मॉडल का फ़ोल्डर खोलें। लोड होने से पहले आप अडैप्टर जोड़ सकते हैं।',
  'chooser.chooseFolder': 'मॉडल फ़ोल्डर चुनें',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'नीचे से कोई मॉडल डाउनलोड करें, या इस कंप्यूटर पर मौजूद कोई GGUF मॉडल फ़ाइल खोलें। लोड होने से पहले आप अडैप्टर जोड़ सकते हैं।',
  'chooser.chooseFile': 'GGUF फ़ाइल चुनें',
  'chooser.loadedNow': 'अभी लोड है',
  'chooser.inMemory': 'मेमोरी में {size}',
  'chooser.unload': 'अनलोड करें',
  'chooser.connect': 'सर्वर से कनेक्ट करें',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': '{host} पर',
  'chooser.disconnect': 'डिस्कनेक्ट करें',

  // Connecting to a model on another computer.
  'connect.title': 'सर्वर से कनेक्ट करें',
  'connect.intro':
    'किसी दूसरे कंप्यूटर पर चल रहे मॉडल से चैट करें: अपना मॉडल शेयर करने वाला कोई दूसरा MonstarX Studio, LM Studio, Ollama या OpenAI-संगत API वाला कोई भी सर्वर।',
  'connect.found': 'इस नेटवर्क पर',
  'connect.search': 'नेटवर्क में खोजें',
  'connect.searching': 'खोजा जा रहा है…',
  'connect.looking': 'सर्वर खोजे जा रहे हैं…',
  'connect.nothingFound':
    'अभी तक कुछ नहीं मिला। मॉडल शेयर करने वाले MonstarX Studio यहाँ अपने-आप दिखते हैं। दूसरे कंप्यूटरों पर LM Studio और Ollama ढूँढ़ने के लिए नेटवर्क में खोजें।',
  'connect.thisComputer': 'यह कंप्यूटर',
  'connect.address': 'पता',
  'connect.addressPlaceholder': '192.168.1.20 या studio.local:8090',
  'connect.key': 'ऐक्सेस कुंजी',
  'connect.keyPlaceholder': 'अगर सर्वर पर कुंजी सेट हो',
  'connect.connect': 'कनेक्ट करें',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'सर्वर',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{host} पर {server}',
  'connect.use': 'इस्तेमाल करें',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI-संगत सर्वर',

  'connections.title': 'इस नेटवर्क पर शेयर हो रहा है',
  'connections.none': 'कोई कंप्यूटर कनेक्ट नहीं है',
  'connections.one': '1 कंप्यूटर कनेक्ट है',
  'connections.many': '{count} कंप्यूटर कनेक्ट हैं',
  'connections.replying': 'जवाब लिखा जा रहा है',
  'connections.present': 'कनेक्ट है',
  'connections.activeNow': 'अभी सक्रिय',
  'connections.lastSeen': 'आख़िरी अनुरोध {time}',
  'connections.computerReplying': '{computer} (जवाब लिखा जा रहा है)',
  'connections.hint': 'दूसरे कंप्यूटर इस पते और सेटिंग्ज़ में दी गई ऐक्सेस कुंजी से कनेक्ट करते हैं।',
  'connections.settings': 'शेयरिंग सेटिंग्ज़',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'आपके मॉडल',
  'chooser.deleteModel': 'मॉडल डिलीट करें',
  'chooser.confirmDelete': 'डिलीट करें',
  'chooser.removeFromList': 'सूची से हटाएँ',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'मॉडल डाउनलोड करें',
  'download.button': 'डाउनलोड करें',
  'download.open': 'खोलें',
  'download.resume': 'जारी रखें',
  'download.retry': 'दोबारा कोशिश करें',
  'download.cancel': 'डाउनलोड रद्द करें',
  // Shown while another download runs first.
  'download.waiting': 'इंतज़ार में',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} बाक़ी',
  'download.paused': '{percent} पर रोका गया',
  'download.showMore': '{count} और मॉडल दिखाएँ, जिन्हें इस कंप्यूटर में मौजूद मेमोरी से ज़्यादा चाहिए',
  'download.showLess': 'जिन मॉडलों को ज़्यादा मेमोरी चाहिए, उन्हें छिपाएँ',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'डाउनलोड {folder} में सेव होते हैं।',
  'download.changeFolder': 'बदलें',
  'download.changeFolderBusy': 'डाउनलोड पूरे होने के बाद फ़ोल्डर बदला जा सकता है।',
  'download.sourceLink': 'Hugging Face पर मूल मॉडल खोलें',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'विवरण दिखाएँ',
  'download.hideDetails': 'विवरण छिपाएँ',
  'download.madeBy': 'निर्माता',
  'download.released': 'रिलीज़ की तारीख़',
  'download.parameters': 'पैरामीटर',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} सक्रिय',
  'download.license': 'लाइसेंस',
  'download.original': 'मूल मॉडल',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'डाउनलोड का सोर्स',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'रोज़मर्रा के काम',
  'download.strength.reasoning': 'तर्क',
  'download.strength.coding': 'कोडिंग',
  'download.strength.lightweight': 'छोटा और तेज़',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'सभी मॉडल',
  'modelReview.showInFolder': 'फ़ोल्डर में दिखाएँ',
  'modelReview.format': 'फ़ॉर्मैट',
  'modelReview.architecture': 'आर्किटेक्चर',
  'modelReview.size': 'आकार',
  'modelReview.fits': 'मेमोरी में आ जाएगा',
  'modelReview.tightFit': 'मेमोरी में मुश्किल से आएगा',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'कुछ हिस्सा प्रोसेसर पर चलेगा',
  'modelReview.tooLarge': 'मेमोरी से बड़ा',
  'modelReview.context': 'कॉन्टेक्स्ट',
  'modelReview.contextValue': 'अधिकतम {count} टोकन',
  'modelReview.supports': 'सपोर्ट करता है',
  'modelReview.supportsThinking': 'सोच-विचार',
  'modelReview.supportsImages': 'इमेज',
  'modelReview.supportsTools': 'टूल',
  'modelReview.adapter': 'अडैप्टर',
  'modelReview.noAdapter': 'कोई नहीं',
  'modelReview.addAdapter': 'अडैप्टर जोड़ें',
  'modelReview.removeAdapter': 'हटाएँ',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} रैंक {rank}',
  'modelReview.adapterRank': 'अडैप्टर रैंक {rank}',
  'modelReview.adapterLayers': '{count} लेयर',
  'modelReview.load': 'मॉडल लोड करें',
  'modelReview.tryAgain': 'दोबारा कोशिश करें',
  'modelReview.engineSetup':
    'यह मॉडल इंजन के नए संस्करण पर चलता है। यह संस्करण मॉडल के पहली बार लोड होने पर इंस्टॉल होता है। इसमें कुछ मिनट लगते हैं और यह एक ही बार होता है।',

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size} मेमोरी में लोड हो रहा है',
  'modelLoading.engineSetup': 'इस मॉडल के लिए ज़रूरी इंजन संस्करण इंस्टॉल हो रहा है',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'अज्ञात',
  'modelFormat.fullPrecision': 'फ़ुल प्रिसिज़न',
  'modelFormat.bits': '{bits}-बिट',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-बिट, कुछ लेयर {others}',

  // The panel beside the chat.
  'modelPanel.label': 'मॉडल सेटिंग्ज़',
  'modelPanel.empty': 'मॉडल लोड होने के बाद सेटिंग्ज़ यहाँ दिखेंगी।',
  'modelPanel.chooseModel': 'मॉडल चुनें',
  'modelPanel.adapterOn': 'अडैप्टर चालू',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': '{time} में लोड हुआ',
  'modelPanel.changeModel': 'मॉडल बदलें',
  'modelPanel.unload': 'अनलोड करें',
  'modelPanel.disconnect': 'डिस्कनेक्ट करें',
  'modelPanel.thinking': 'सोच-विचार',
  'modelPanel.thinkingHint': 'मॉडल को जवाब देने से पहले सोचने देता है। धीमा, पर अक्सर बेहतर।',
  'modelPanel.thinkingOn': 'चालू',
  'memorySaver.label': 'मेमोरी की बचत',
  'memorySaver.compact': 'छोटे बैच',
  'memorySaver.compactHint':
    'छोटे बैच कम अस्थायी मेमोरी इस्तेमाल करते हैं। पूरा मॉडल लोड रहता है और जवाब आने में ज़्यादा समय लग सकता है।',
  'memorySaver.hint':
    'SSD का उपयोग करके मॉडल को इतनी ही मेमोरी में रखता है। मॉडल वही रहता है, जवाब धीमे आते हैं। ज़्यादा मेमोरी से जवाब तेज़ आते हैं।',
  'memorySaver.imagesHint': 'चित्रों के लिए 10 GB चाहिए।',
  'memorySaver.draftHint': 'पहली बार {size} डाउनलोड होता है।',
  'memorySaver.dense':
    '5 GB, 10 GB और 15 GB के विकल्पों के लिए मिक्सचर-ऑफ़-एक्सपर्ट्स मॉडल चाहिए, जो हर शब्द के लिए अपने वेट का केवल एक हिस्सा इस्तेमाल करता है।',
  'memorySaver.incompatible':
    '5 GB, 10 GB और 15 GB के विकल्पों के लिए बिना अडैप्टर वाला संगत MLX मॉडल चाहिए।',
  'memorySaver.draft': 'ड्राफ़्ट मॉडल तैयार हो रहा है…',
  'modelPanel.thinkingOff': 'बंद',
  'modelPanel.context': 'कॉन्टेक्स्ट',
  'modelPanel.contextHint':
    'मॉडल एक बार में चैट का कितना हिस्सा देखता है। ज़्यादा रखने पर ज़्यादा मेमोरी लगती है।',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'मॉडल {loaded} टोकन के साथ लोड हुआ था। लंबा कॉन्टेक्स्ट इस्तेमाल करने के लिए इसे दोबारा लोड करें।',
  'modelPanel.reload': 'दोबारा लोड करें',
  'modelPanel.contextHintMemory':
    'मॉडल एक बार में चैट का कितना हिस्सा देखता है। हर आकार के साथ दिखता है कि उतनी लंबी चैट कितनी मेमोरी लेती है।',
  'modelPanel.contextHintOver':
    'इतनी लंबी चैट को लगभग {needed} चाहिए, और मॉडल लोड होने पर इस कंप्यूटर में लगभग {spare} बचता है। लंबी चैट धीमी हो जाएँगी या रुक जाएँगी।',
  'modelPanel.tokens': '{count} टोकन',
  'modelPanel.overMemory': '{size} (मेमोरी से ज़्यादा)',
  'modelPanel.replyLength': 'जवाब की लंबाई',
  'modelPanel.replyLengthHint': 'एक जवाब अधिकतम कितना लंबा हो सकता है, सोच-विचार सहित।',
  'modelPanel.thinkingLimit': 'सोच-विचार की सीमा',
  'modelPanel.thinkingLimitNone': 'कोई सीमा नहीं',
  'modelPanel.thinkingLimitHint':
    'सोच-विचार {limit} टोकन के बाद रुक जाता है, ताकि जवाब की लंबाई में से कम से कम {answer} टोकन असल जवाब के लिए बचे रहें।',
  'modelPanel.thinkingLimitHintNone':
    'सोच-विचार जवाब की पूरी लंबाई इस्तेमाल कर सकता है। सीमा तय करें, ताकि असल जवाब के लिए जगह बची रहे।',
  'modelPanel.systemPrompt': 'सिस्टम प्रॉम्प्ट',
  'modelPanel.systemPromptHint': 'वे निर्देश जिनका मॉडल हर चैट में पालन करता है।',
  'modelPanel.systemPromptPlaceholder': 'कोई नहीं',
  'modelPanel.more': 'अधिक',
  'modelPanel.temperature': 'टेम्परेचर',
  'modelPanel.temperatureHint':
    'ज़्यादा रखने पर जवाबों में विविधता बढ़ती है। कम रखने पर जवाब ज़्यादा एक जैसे रहते हैं।',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'शब्दों के चुनाव को सबसे संभावित विकल्पों तक सीमित रखता है। 1 रखने पर यह बंद हो जाता है।',
  'modelPanel.reset': 'मॉडल के डिफ़ॉल्ट पर रीसेट करें',
  'modelPanel.localApi': 'लोकल API',
  'modelPanel.localApiIntro':
    'जब तक यह मॉडल लोड है, OpenAI API के साथ काम करने वाले ऐप इसका इस्तेमाल कर सकते हैं।',
  'modelPanel.server': 'सर्वर',
  'modelPanel.serverIntro':
    'यह मॉडल किसी दूसरे कंप्यूटर पर चलता है। आपके संदेश और फ़ाइलें नेटवर्क के ज़रिए वहाँ भेजे जाते हैं।',
  'modelPanel.apiAddress': 'पता',
  'modelPanel.copyApiAddress': 'पता कॉपी करें',
  'modelPanel.apiModel': 'मॉडल',
  'modelPanel.copyApiModel': 'मॉडल कॉपी करें',
  'modelPanel.fallbackPort': 'पोर्ट {preferred} इस्तेमाल में था, इसलिए इस बार मॉडल पोर्ट {port} पर है।',
  'modelPanel.engineLog': 'इंजन लॉग',
  'modelPanel.engineLogLoading': 'लोड हो रहा है…',
  'modelPanel.engineLogEmpty': 'अभी कुछ नहीं है।',
  'modelPanel.engineLogRefresh': 'रीफ़्रेश करें',
  'modelPanel.engineLogCopy': 'लॉग कॉपी करें',

  // Installing the engine that runs models.
  'engineSetup.title': 'इंजन सेटअप करें',
  'engineSetup.intro':
    'MonstarX Studio मॉडल को MLX से चलाता है। सेटअप Python और इंजन को ऐप के अपने फ़ोल्डर में डाउनलोड करता है। इस कंप्यूटर पर और कुछ नहीं बदलता।',
  'engineSetup.start': 'इंजन सेटअप करें',
  'engineSetup.tryAgain': 'दोबारा कोशिश करें',
  'engineSetup.useOwnPython': 'मेरा अपना Python एनवायरनमेंट इस्तेमाल करें',
  'engineSetup.installingTitle': 'इंजन सेटअप हो रहा है',
  'engineSetup.installingIntro': 'इसमें कुछ मिनट लगते हैं और यह एक ही बार होता है।',
  'engineSetup.installingIntroShipped': 'इसमें थोड़ा समय लगता है, सिर्फ़ पहली बार।',
  'engineSetup.stepTools': 'इंस्टॉलर डाउनलोड करना',
  'engineSetup.stepPython': 'Python इंस्टॉल करना',
  'engineSetup.stepEngine': 'MLX इंजन इंस्टॉल करना',
  'engineSetup.stepVerify': 'जाँचना कि यह काम करता है',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio मॉडल को llama.cpp से चलाता है। सेटअप इस कंप्यूटर के ग्राफ़िक्स कार्ड के लिए सही बिल्ड को ऐप के अपने फ़ोल्डर में डाउनलोड करता है। इस कंप्यूटर पर और कुछ नहीं बदलता।',
  'engineSetup.installingIntroLlama': 'इसमें एक-दो मिनट लगते हैं और यह एक ही बार होता है।',
  'engineSetup.stepDownload': 'llama.cpp डाउनलोड करना',
  'engineSetup.stepGraphics': 'ग्राफ़िक्स कार्ड जाँचना',

  // Settings.
  'settings.title': 'सेटिंग्ज़',
  'settings.appearance': 'रूप-रंग',
  'settings.themeSystem': 'सिस्टम',
  'settings.themeLight': 'लाइट',
  'settings.themeDark': 'डार्क',
  'settings.apiPort': 'लोकल API पोर्ट',
  'settings.apiPortHint':
    'अन्य ऐप लोड किए गए मॉडल तक {url} पर पहुँचते हैं। बदलाव अगली बार मॉडल लोड होने पर लागू होगा।',
  'settings.share': 'इस नेटवर्क पर शेयर करें',
  'settings.shareHint':
    'इस नेटवर्क के दूसरे कंप्यूटरों को ऐक्सेस कुंजी के साथ यहाँ लोड किए गए मॉडल से चैट करने देता है। macOS एक बार पूछ सकता है कि क्या MonstarX Studio आने वाले कनेक्शन स्वीकार कर सकता है।',
  'settings.shareAddress': 'पता',
  'settings.shareKey': 'ऐक्सेस कुंजी',
  'settings.shareNewKey': 'नई कुंजी',
  'settings.shareKeyHint':
    'दूसरे कंप्यूटर पर MonstarX Studio में, या OpenAI API इस्तेमाल करने वाले किसी भी ऐप में, यह पता और कुंजी दर्ज करें। नई कुंजी बनाने पर पुरानी कुंजी वाले सभी कंप्यूटरों का ऐक्सेस बंद हो जाता है।',
  'settings.shareConnected': 'कनेक्ट हुए कंप्यूटर',
  'settings.engine': 'इंजन',
  'settings.engineManaged': 'ऐप ने इंस्टॉल किया है और वही इसे संभालता है।',
  'settings.engineShipped': 'ऐप के साथ आता है।',
  'settings.engineCustom': 'आपका एनवायरनमेंट: {path}',
  'settings.engineInstalling': 'इंस्टॉल हो रहा है…',
  'settings.engineMissing': 'अभी इंस्टॉल नहीं है।',
  'settings.engineSetUp': 'इंजन सेटअप करें',
  'settings.engineReinstall': 'दोबारा इंस्टॉल करें',
  'settings.engineUseBuiltIn': 'बिल्ट-इन इंजन इस्तेमाल करें',
  'settings.engineUseOwnPython': 'मेरा अपना Python इस्तेमाल करें',
  'settings.engineChooseAnotherPython': 'कोई दूसरा Python चुनें',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'कोई ग्राफ़िक्स कार्ड नहीं मिला: मॉडल प्रोसेसर पर चलते हैं।',
  'settings.engineProcessorChosen': 'नीचे ग्राफ़िक्स की सेटिंग के मुताबिक़ मॉडल प्रोसेसर पर चलते हैं।',
  'settings.engineCheckAgain': 'फिर से जाँचें',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'ग्राफ़िक्स',
  'settings.graphicsHint':
    'llama.cpp में हर तरह के ग्राफ़िक्स कार्ड के लिए अलग बिल्ड होता है। “अपने-आप” वह सबसे तेज़ बिल्ड चुनता है जिसे यह कंप्यूटर इस्तेमाल कर सकता है। बदलने पर वह बिल्ड डाउनलोड होता है।',
  'settings.graphicsHintShipped':
    '“अपने-आप” ग्राफ़िक्स कार्ड होने पर मॉडल उसी पर चलाता है। “सिर्फ़ प्रोसेसर” मॉडलों को उससे दूर रखता है।',
  'settings.graphicsAuto': 'अपने-आप',
  'settings.graphicsCpu': 'सिर्फ़ प्रोसेसर',
  'settings.modelsFolder': 'मॉडलों का फ़ोल्डर',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'डाउनलोड किए गए मॉडल {folder} में सेव होते हैं।',
  'settings.greeting': 'मॉडल लोड होने पर नमस्ते कहें',
  'settings.greetingHint':
    'मॉडल लोड होते ही आपको नमस्ते कहता है। इससे उसका वॉर्म-अप भी हो जाता है, इसलिए आपके पहले संदेश का जवाब जल्दी मिलता है।',
  'settings.updates': 'अपडेट',
  'settings.updatesDisabled': 'ऐप के सोर्स से चलने पर बंद रहते हैं।',
  'settings.updatesAppStore': 'App Store MonstarX Studio को अपडेट रखता है।',
  'settings.updatesMicrosoftStore': 'Microsoft Store MonstarX Studio को अपडेट रखता है।',
  'settings.updatesLatest': 'आपके पास नवीनतम संस्करण है।',
  'settings.updatesNotChecked': 'अभी तक जाँच नहीं हुई।',
  'settings.updatesChecking': 'जाँच हो रही है…',
  'settings.updatesAvailable': 'संस्करण {version} डाउनलोड के लिए उपलब्ध है।',
  'settings.updatesDownloading': 'संस्करण {version} डाउनलोड हो रहा है, {percent}%',
  'settings.updatesReady': 'संस्करण {version} तैयार है। ऐप रीस्टार्ट होने पर यह इंस्टॉल हो जाएगा।',
  'settings.updatesCheckNow': 'अभी जाँचें',
  'settings.updatesDownload': 'डाउनलोड करें',
  'settings.updatesRestart': 'अपडेट के लिए रीस्टार्ट करें',
  'settings.updatesTryAgain': 'दोबारा कोशिश करें',
  'settings.updatesDownloadFromGitHub': 'GitHub से डाउनलोड करें',
  'settings.autoUpdate': 'अपडेट अपने-आप जाँचें',
  'settings.autoUpdateHint': 'ऐप शुरू होने पर और हर कुछ घंटों में GitHub पर नया संस्करण देखता है।',
  'settings.advanced': 'उन्नत',
  'settings.menuBar': 'मेनू बार में दिखाएँ',
  'settings.menuBarHint':
    'मेनू बार से देखें कि कौन-सा मॉडल लोड है, वह कितनी मेमोरी इस्तेमाल कर रहा है और कौन कनेक्ट है, और मॉडल को वहीं से अनलोड करें। विंडो बंद करने पर भी MonstarX Studio वहाँ चलता रहता है।',
  'settings.tray': 'सिस्टम ट्रे में दिखाएँ',
  'settings.trayHint':
    'सिस्टम ट्रे से देखें कि कौन-सा मॉडल लोड है, वह कितनी मेमोरी इस्तेमाल कर रहा है और कौन कनेक्ट है, और मॉडल को वहीं से अनलोड करें। विंडो बंद करने पर भी MonstarX Studio वहाँ चलता रहता है।',
  'settings.openAtLogin': 'लॉगिन पर खोलें',
  'settings.openAtLoginHint': 'इस कंप्यूटर में लॉगिन करने पर MonstarX Studio शुरू हो जाता है।',
  'settings.openAtLoginFromSource': 'इंस्टॉल किए गए ऐप में उपलब्ध है।',
  'settings.openAtLoginApproval':
    'आपकी अनुमति का इंतज़ार है। सिस्टम सेटिंग्ज़ में सामान्य › लॉगिन आइटम के तहत MonstarX Studio चालू करें।',
  'settings.openLoginItems': 'लॉगिन आइटम खोलें',
  'settings.openAtLoginInSystem':
    'सेटिंग्स में ऐप्स › स्टार्टअप के तहत इसे चालू करने के बाद, आपके लॉग इन करते ही Windows MonstarX Studio शुरू कर देता है।',
  'settings.openStartupApps': 'स्टार्टअप सेटिंग्स खोलें',
  'settings.startInMenuBar': 'मेनू बार में शुरू करें',
  'settings.startInMenuBarHint':
    'लॉगिन पर MonstarX Studio बिना विंडो के खुलता है। ज़रूरत होने पर मेनू बार से विंडो खोलें।',
  'settings.startInTray': 'सिस्टम ट्रे में शुरू करें',
  'settings.startInTrayHint':
    'लॉगिन पर MonstarX Studio बिना विंडो के खुलता है। ज़रूरत होने पर सिस्टम ट्रे से विंडो खोलें।',
  'settings.startupModel': 'ऐप शुरू होने पर मॉडल लोड करें',
  'settings.startupModelHint':
    'MonstarX Studio हर बार शुरू होने पर इस मॉडल को उसकी सेव की गई सेटिंग्ज़ के साथ लोड करता है, ताकि आप, दूसरे ऐप और दूसरे कंप्यूटर इसे तुरंत इस्तेमाल कर सकें।',
  'settings.startupModelNone': 'कोई नहीं',
  'settings.about': 'परिचय',
  'settings.aboutHint': 'संस्करण {version}। मुफ़्त और ओपन सोर्स।',
  'settings.aboutOpen': 'परिचय और अस्वीकरण',

  // About the app and its makers.
  'about.title': 'MonstarX Studio का परिचय',
  'about.pages': 'पेज',
  'about.pageAbout': 'परिचय',
  'about.pageDisclaimer': 'अस्वीकरण',
  'about.version': 'संस्करण {version}',
  'about.summary':
    'अपने कंप्यूटर के किसी फ़ोल्डर से लोकल मॉडल चलाएँ, चाहें तो अडैप्टर के साथ, एक साफ़-सुथरी चैट विंडो और लोकल API के ज़रिए।',
  'about.openSource':
    'MonstarX Studio एक ओपन-सोर्स प्रोजेक्ट है। {license} लाइसेंस के तहत कोई भी इसे इस्तेमाल कर सकता है, इसका कोड पढ़ सकता है, इसे बदल सकता है और शेयर कर सकता है।',
  'about.author': 'लेखक',
  'about.company': 'कंपनी',
  'about.source': 'सोर्स',
  'about.sourceValue': 'ओपन सोर्स',
  'about.viewOnGitHub': 'GitHub पर देखें',
  'about.privacy': 'गोपनीयता',
  'about.privacyValue': 'कोई डेटा इकट्ठा नहीं करता',
  'about.privacyPolicy': 'गोपनीयता नीति',
  'about.responsibility':
    'केवल प्रयोग और शोध के लिए बनाया गया है। आप जो मॉडल चलाते हैं और उनके साथ जो करते हैं, उसकी ज़िम्मेदारी आपकी है।',
  'about.readDisclaimer': 'अस्वीकरण पढ़ें',
  'about.responsibilityStore':
    'मॉडल आपके कंप्यूटर पर चलते हैं और ग़लतियाँ कर सकते हैं। कौन-से मॉडल चलाने हैं, यह आप चुनते हैं, और उनके जवाबों का आप कैसे इस्तेमाल करते हैं, इसकी ज़िम्मेदारी आपकी है।',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'केवल प्रयोग और शोध के लिए। आप जो मॉडल चलाते हैं, उनकी ज़िम्मेदारी आपकी है।',
  'disclaimerNote.link': 'अस्वीकरण',
  'disclaimerNote.textStore': 'मॉडल ग़लतियाँ कर सकते हैं। महत्वपूर्ण बातों को ज़रूर जाँच लें।',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'कोड कॉपी करें',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'यह मॉडल अब वहाँ नहीं है।',
  'model.issue.missing.hint':
    'इसे कहीं और ले जाया गया है या डिलीट किया गया है, या यह ऐसी ड्राइव पर है जो कनेक्ट नहीं है।',
  'model.issue.notAFolder.message': 'यह फ़ोल्डर नहीं है।',
  'model.issue.notAFolder.hint': 'वह फ़ोल्डर चुनें जिसमें मॉडल की फ़ाइलें हैं।',
  'model.issue.isAdapter.message': 'यह फ़ोल्डर अडैप्टर है, मॉडल नहीं।',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint': 'वह मॉडल चुनें जिसके लिए यह बना है, फिर “{button}” से यह फ़ोल्डर जोड़ें।',
  'model.issue.noConfig.message': 'इस फ़ोल्डर में पढ़ने लायक़ config.json नहीं है।',
  'model.issue.noConfig.hint': 'मॉडल फ़ोल्डर में वेट फ़ाइलों के साथ config.json होना ज़रूरी है।',
  'model.issue.unsupportedArchitecture.message':
    'इंस्टॉल किया गया इंजन अभी "{architecture}" आर्किटेक्चर नहीं चला सकता।',
  'model.issue.unsupportedArchitecture.hint': 'हो सकता है नया इंजन इसे सपोर्ट करे। सेटिंग्ज़ में अपडेट जाँचें।',
  'model.issue.gguf.message': 'GGUF मॉडल अभी Mac पर नहीं चलते।',
  'model.issue.gguf.hint': 'ये Windows के लिए MonstarX Studio में चलते हैं। Mac पर कोई MLX मॉडल चुनें।',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'यह GGUF मॉडल नहीं है।',
  'model.issue.notGguf.hint': '{reason} कोई .gguf फ़ाइल चुनें।',
  'model.issue.chooseGguf.hint': 'मॉडल की .gguf फ़ाइल चुनें।',
  'model.issue.ggufFolder.message': 'इस फ़ोल्डर में GGUF फ़ाइलें हैं। इसके बजाय उनमें से कोई एक फ़ाइल खोलें।',
  'model.issue.ggufIsAdapter.message': 'यह फ़ाइल अडैप्टर है, मॉडल नहीं।',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint': 'वह मॉडल चुनें जिसके लिए यह बना है, फिर “{button}” से यह फ़ाइल जोड़ें।',
  'model.issue.ggufIsProjector.message': 'यह फ़ाइल किसी मॉडल का इमेज वाला हिस्सा है, ख़ुद मॉडल नहीं।',
  'model.issue.ggufIsProjector.hint':
    'मॉडल की मुख्य .gguf फ़ाइल चुनें। ऐप इस फ़ाइल को उसके पास ही ढूँढ़ लेता है और इमेज के लिए इसका इस्तेमाल करता है।',
  'model.issue.ggufNotFirstPart.message': 'यह कई फ़ाइलों में बँटे मॉडल का एक हिस्सा है।',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': '{file} नाम का पहला हिस्सा चुनें।',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'इस मॉडल का एक हिस्सा नहीं मिला: {file}।',
  'model.issue.ggufPartMissing.hint': 'यह मॉडल {parts} फ़ाइलों में बँटा है। सभी फ़ाइलें एक ही फ़ोल्डर में रखें।',
  'model.issue.mlxNeedsMac.message': 'यह MLX मॉडल है, जो सिर्फ़ Mac पर चलता है।',
  'model.issue.mlxNeedsMac.hint': 'मॉडल का GGUF संस्करण डाउनलोड करें, और उसकी .gguf फ़ाइल चुनें।',
  'model.issue.noWeights.message': 'इस फ़ोल्डर में मॉडल वेट नहीं हैं।',
  'model.issue.noWeights.hint': 'ऐसा फ़ोल्डर चुनें जिसमें .safetensors फ़ाइलें और config.json हों।',
  'model.issue.pytorch.message': 'यह PyTorch मॉडल है, MLX में कन्वर्ट किया हुआ नहीं।',
  'model.issue.pytorch.hint': 'इसे mlx_lm.convert से कन्वर्ट करें, या मॉडल का MLX संस्करण डाउनलोड करें।',
  'model.issue.unreadableWeights.message': '{file} पढ़ी नहीं जा सकी।',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} हो सकता है डाउनलोड अधूरा हो।',
  'model.issue.memoryTight.message':
    'इस मॉडल को इस कंप्यूटर की अधिकांश GPU मेमोरी चाहिए ({limit} में से {size})।',
  'model.issue.memoryTight.hint': 'इसे लोड करने से पहले अन्य ऐप बंद करें और कॉन्टेक्स्ट छोटा रखें।',
  'model.issue.memoryTooLarge.message':
    'यह मॉडल इस कंप्यूटर की GPU मेमोरी से बड़ा है ({limit} में से {size})।',
  'model.issue.memoryTooLarge.hint':
    'यह बहुत धीमा चलेगा या लोड नहीं हो पाएगा। छोटा क्वांटाइज़ेशन बेहतर रहेगा।',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'इस मॉडल को इस कंप्यूटर की अधिकांश मेमोरी चाहिए ({limit} में से {size})।',
  'model.issue.memoryTooLargeSystem.message':
    'यह मॉडल इस कंप्यूटर की मेमोरी से बड़ा है ({limit} में से {size})।',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'यह मॉडल ग्राफ़िक्स कार्ड की मेमोरी से बड़ा है ({limit} में से {size})।',
  'model.issue.memoryPartial.hint':
    'इसका कुछ हिस्सा प्रोसेसर पर चलेगा, जो धीमा है। छोटा क्वांटाइज़ेशन तेज़ चलता है।',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'यह PyTorch (PEFT) अडैप्टर है, MLX अडैप्टर नहीं।',
  'adapter.issue.pytorch.hint': 'MLX मॉडलों के लिए mlx-lm से ट्रेन या कन्वर्ट किया गया अडैप्टर चाहिए।',
  'adapter.issue.notAnAdapter.message': 'यह फ़ोल्डर MLX अडैप्टर नहीं है।',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'अडैप्टर फ़ोल्डर में {weights} और {config} होती हैं।',
  'adapter.issue.unreadable': 'अडैप्टर पढ़ा नहीं जा सका।',
  'adapter.issue.wrongModel.message': 'यह अडैप्टर {model} के लिए नहीं, किसी दूसरे मॉडल के लिए बना है।',
  'adapter.issue.wrongModel.hint': 'यह {total} लेयर बदलता है, जिनमें से {missing} इस मॉडल में नहीं हैं।',
  'adapter.issue.notGgufAdapter.message': 'यह फ़ाइल GGUF अडैप्टर नहीं है।',
  'adapter.issue.notGgufAdapter.hint':
    'GGUF मॉडल के लिए ऐसा LoRA अडैप्टर चाहिए जो GGUF में कन्वर्ट किया गया हो, जैसे convert_lora_to_gguf.py से।',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'यह {adapter} आर्किटेक्चर के लिए बना है, जबकि यह मॉडल {model} है।',
  'adapter.issue.wrongSize.message': 'यह अडैप्टर {model} में फ़िट नहीं होता।',
  'adapter.issue.wrongSize.hint':
    'यह {total} लेयर बदलता है, जिनमें से {different} का आकार इस मॉडल में अलग है।',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'इंजन इंस्टॉल नहीं हो सका।',
  'environment.error.installFailed.hint': 'अपना इंटरनेट कनेक्शन जाँचें, फिर दोबारा कोशिश करें।',
  'environment.error.customPython.message': 'आपका चुना हुआ Python एनवायरनमेंट MLX मॉडल नहीं चला सकता।',
  'environment.error.customPython.hint': 'इसमें mlx-lm इंस्टॉल करें, या सेटिंग्ज़ में वापस बिल्ट-इन इंजन चुनें।',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'इंजन अभी सेटअप नहीं हुआ है।',
  'engine.error.notSetUp.hint': 'इंजन का सेटअप पूरा करें, फिर मॉडल दोबारा लोड करें।',
  'engine.error.noFreePort': 'इस कंप्यूटर पर कोई ख़ाली नेटवर्क पोर्ट नहीं मिला।',
  'engine.error.portTaken.message':
    'मॉडल लोड होते समय किसी दूसरे ऐप ने पोर्ट {port} इस्तेमाल करना शुरू कर दिया।',
  'engine.error.portTaken.hint': 'मॉडल दोबारा लोड करें, या सेटिंग्ज़ में दूसरा पोर्ट चुनें।',
  'engine.error.unsupportedArchitecture.message': 'इंजन "{architecture}" आर्किटेक्चर नहीं चला सकता।',
  'engine.error.unsupportedArchitecture.hint': 'हो सकता है नया इंजन इसे सपोर्ट करे। सेटिंग्ज़ में अपडेट जाँचें।',
  'engine.error.outOfMemory.message': 'मॉडल लोड करते समय इस कंप्यूटर की मेमोरी ख़त्म हो गई।',
  'engine.error.outOfMemory.hint': 'अन्य ऐप बंद करके दोबारा कोशिश करें, या छोटा मॉडल इस्तेमाल करें।',
  'engine.error.missingFiles.message': 'मॉडल फ़ोल्डर में कुछ फ़ाइलें नहीं हैं।',
  'engine.error.missingFiles.hint': 'जाँचें कि डाउनलोड पूरा हुआ है, फिर फ़ोल्डर दोबारा चुनें।',
  'engine.error.unreadableModel.message': 'इंजन इस मॉडल को पढ़ नहीं सका।',
  'engine.error.unreadableModel.hint':
    'इसे ऐसे लेआउट में या इंजन के ऐसे संस्करण के लिए कन्वर्ट किया गया है जिसे यह इंजन नहीं समझता।',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'इस मॉडल के पास रखी इमेज फ़ाइल इसमें फ़िट नहीं होती।',
  'engine.error.projector.hint':
    'इसके फ़ोल्डर में मौजूद mmproj फ़ाइल को इस मॉडल के लिए बनी फ़ाइल से बदलें, या इमेज के बिना मॉडल लोड करने के लिए उसे हटा दें।',
  'engine.error.adapter.message': 'अडैप्टर इस मॉडल में फ़िट नहीं होता।',
  'engine.error.adapter.hint': 'इस मॉडल के लिए बना अडैप्टर चुनें।',
  'engine.error.loadFailed.message': 'मॉडल लोड नहीं हो सका।',
  'engine.error.loadFailed.hint': 'विवरण में दिखता है कि इंजन ने क्या बताया।',
  'engine.error.notAnswering.message': 'इंजन ने मॉडल लोड कर लिया, पर जवाब देना शुरू नहीं किया।',
  'engine.error.notAnswering.hint':
    'मॉडल दोबारा लोड करें। अगर ऐसा बार-बार हो, तो सेटिंग्ज़ में दूसरा पोर्ट आज़माएँ।',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'इंजन की मेमोरी ख़त्म हो गई और वह रुक गया।',
  'engine.error.crashedOutOfMemory.hint': 'छोटे कॉन्टेक्स्ट के साथ मॉडल दोबारा लोड करें, या अन्य ऐप बंद करें।',
  'engine.error.crashed.message': 'इंजन अचानक रुक गया।',
  'engine.error.crashed.hint': 'जारी रखने के लिए मॉडल दोबारा लोड करें।',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'कोई मॉडल लोड नहीं है।',
  'chat.error.noModel.hint': 'पहले कोई मॉडल लोड करें।',
  'chat.error.overContextLimit':
    'इस चैट को {needed} टोकन चाहिए, पर कॉन्टेक्स्ट की सीमा {limit} है। नई चैट शुरू करें, संदेश छोटा करें या कॉन्टेक्स्ट की सीमा बढ़ाएँ।',
  'chat.error.noAnswer.message': 'इंजन जवाब नहीं दे सका।',
  'chat.error.noAnswer.hint': 'विवरण में दिखता है कि उसने क्या बताया।',
  'chat.error.notResponding.message': 'इंजन ने जवाब देना बंद कर दिया।',
  'chat.error.notResponding.hint': 'जारी रखने के लिए मॉडल दोबारा लोड करें।',

  // Why an update failed.
  'updates.error.checkFailed.message': 'अपडेट की जाँच नहीं हो सकी।',
  'updates.error.checkFailed.hint': 'अपना इंटरनेट कनेक्शन जाँचें और दोबारा कोशिश करें।',
  'updates.error.installFailed.message': 'अपडेट इंस्टॉल नहीं हो सका।',
  'updates.error.installFailed.hint': 'इसके बजाय आप नया संस्करण GitHub से डाउनलोड कर सकते हैं।',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'डाउनलोड रुक गया।',
  'library.error.network.hint':
    'अपना इंटरनेट कनेक्शन जाँचें, फिर “दोबारा कोशिश करें” पर क्लिक करें। डाउनलोड वहीं से जारी रहेगा जहाँ रुका था।',
  'library.error.damaged.message': 'डाउनलोड की गई एक फ़ाइल ख़राब थी।',
  'library.error.damaged.hint': 'इसे फिर से डाउनलोड करने के लिए “दोबारा कोशिश करें” पर क्लिक करें।',
  'library.error.unavailable.message': 'Hugging Face पर यह मॉडल अब उपलब्ध नहीं है।',
  'library.error.unavailable.hint':
    'हो सकता है इसे कहीं और ले जाया गया हो या निजी बना दिया गया हो। ऐप के नए संस्करण में यह फिर से दिख सकता है।',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'पर्याप्त ख़ाली जगह नहीं है।',
  'library.error.diskFull.hint':
    'इस डाउनलोड को {size} और चाहिए, और {free} ख़ाली है। जगह बनाएँ या मॉडलों का कोई दूसरा फ़ोल्डर चुनें, फिर “दोबारा कोशिश करें” पर क्लिक करें।',
  'library.error.diskFullNow.hint':
    'डाउनलोड के दौरान डिस्क भर गई। जगह बनाएँ, फिर “दोबारा कोशिश करें” पर क्लिक करें।',
  'library.error.folder.message': 'मॉडलों के फ़ोल्डर में फ़ाइलें सेव नहीं हो सकतीं।',
  'library.error.folder.hint': 'मॉडलों का कोई दूसरा फ़ोल्डर चुनें, फिर “दोबारा कोशिश करें” पर क्लिक करें।',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'मॉडलों के फ़ोल्डर में इस नाम का फ़ोल्डर पहले से मौजूद है।',
  'library.error.exists.hint':
    '{folder} को कहीं और ले जाएँ या उसका नाम बदलें, फिर “दोबारा कोशिश करें” पर क्लिक करें।',
  'library.error.notInFolder': 'यहाँ केवल मॉडलों के फ़ोल्डर में मौजूद मॉडल डिलीट किए जा सकते हैं।',
  'library.error.inUse': 'यह मॉडल लोड है। डिलीट करने से पहले इसे अनलोड करें।',
  'library.error.busy': 'मॉडलों का फ़ोल्डर बदलने से पहले डाउनलोड पूरे होने तक इंतज़ार करें।',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'कोई पता दर्ज करें, जैसे 192.168.1.20 या studio.local:8090।',
  'network.error.unreachable':
    '{address} से कोई जवाब नहीं मिला। पता जाँचें, और यह भी कि दूसरा कंप्यूटर चालू है, इसी नेटवर्क पर है और शेयर कर रहा है।',
  'network.error.keyNeeded': 'इस सर्वर को ऐक्सेस कुंजी चाहिए।',
  'network.error.keyRefused': 'सर्वर ने ऐक्सेस कुंजी स्वीकार नहीं की।',
  'network.error.notModelServer': '{address} से जवाब तो मिला, पर वह मॉडल सर्वर नहीं है।',
  'network.error.noModels': 'इस सर्वर पर चैट के लिए कोई मॉडल नहीं है।',
  'network.error.modelGone': 'सर्वर पर अब वह मॉडल उपलब्ध नहीं है।',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} ने जवाब देना बंद कर दिया।',
  'network.error.lostHint': 'जाँचें कि दूसरा कंप्यूटर चालू है और इसी नेटवर्क पर है, फिर दोबारा कोशिश करें।',
  'network.error.shareFailed': 'पोर्ट {port} पर शेयरिंग शुरू नहीं हो सकी।',
  'network.error.shareFailedHint':
    'हो सकता है कोई दूसरा ऐप उस पोर्ट का इस्तेमाल कर रहा हो। उसे बंद करें, फिर शेयरिंग बंद करके दोबारा चालू करें।',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'वह फ़ोल्डर इस ऐप में नहीं चुना गया था।',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python इंटरप्रेटर चुनें',
  'dialog.choosePython.message': 'ऐसे एनवायरनमेंट की python फ़ाइल चुनें जिसमें mlx-lm इंस्टॉल हो।',
  'dialog.choosePython.button': 'यह Python इस्तेमाल करें',
  'dialog.chooseModel.title': 'मॉडल फ़ोल्डर चुनें',
  'dialog.chooseModel.button': 'मॉडल चुनें',
  'dialog.chooseGguf.title': 'GGUF मॉडल फ़ाइल चुनें',
  'dialog.chooseAdapter.title': 'अडैप्टर फ़ोल्डर चुनें',
  'dialog.chooseGgufAdapter.title': 'GGUF अडैप्टर फ़ाइल चुनें',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF मॉडल',
  'dialog.chooseAdapter.button': 'अडैप्टर चुनें',
  'dialog.chooseModelsFolder.title': 'डाउनलोड किए गए मॉडल सेव करने की जगह चुनें',
  'dialog.chooseModelsFolder.button': 'यह फ़ोल्डर इस्तेमाल करें',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': '{app} का परिचय',
  'menu.app.settings': 'सेटिंग्ज़…',
  'menu.app.services': 'सेवाएँ',
  'menu.app.hide': '{app} छिपाएँ',
  'menu.app.hideOthers': 'अन्य छिपाएँ',
  'menu.app.showAll': 'सभी दिखाएँ',
  'menu.app.quit': '{app} छोड़ें',
  'menu.file.title': 'फ़ाइल',
  'menu.file.newChat': 'नई चैट',
  'menu.file.openModel': 'मॉडल खोलें…',
  'menu.file.closeWindow': 'विंडो बंद करें',
  'menu.edit.title': 'संपादित करें',
  'menu.edit.undo': 'पूर्ववत् करें',
  'menu.edit.redo': 'फिर से करें',
  'menu.edit.cut': 'कट करें',
  'menu.edit.copy': 'कॉपी करें',
  'menu.edit.paste': 'पेस्ट करें',
  'menu.edit.selectAll': 'सभी चुनें',
  'menu.view.title': 'दृश्य',
  'menu.view.toggleSidebar': 'साइडबार दिखाएँ/छिपाएँ',
  'menu.view.toggleModelPanel': 'मॉडल पैनल दिखाएँ/छिपाएँ',
  'menu.view.actualSize': 'वास्तविक आकार',
  'menu.view.zoomIn': 'ज़ूम इन करें',
  'menu.view.zoomOut': 'ज़ूम आउट करें',
  'menu.view.toggleFullScreen': 'फ़ुल स्क्रीन',
  'menu.window.title': 'विंडो',
  'menu.window.minimize': 'छोटा करें',
  'menu.window.zoom': 'ज़ूम करें',
  'menu.window.bringAllToFront': 'सभी को सामने लाएँ',
  'menu.help.title': 'सहायता',
  'menu.help.disclaimer': 'अस्वीकरण',
  'menu.help.github': 'GitHub पर {app}',
  'menu.help.reportProblem': 'समस्या की रिपोर्ट करें',

  'tray.unload': 'मॉडल अनलोड करें',
  'tray.stopLoading': 'लोड करना रोकें',
  'tray.load': 'मॉडल लोड करें',
  'tray.noModels': 'अभी कोई मॉडल नहीं है',
  'tray.allModels': 'सभी मॉडल…',
  'tray.share': 'इस नेटवर्क पर शेयर करें',
  'tray.open': '{app} खोलें',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'न्यूनतम',
  'reasoning.effort.low': 'कम',
  'reasoning.effort.medium': 'मध्यम',
  'reasoning.effort.high': 'अधिक',
  'reasoning.effort.xhigh': 'बहुत अधिक',
  'reasoning.effort.max': 'अधिकतम',

  // Chats in which the model works as an agent.
  'agent.pill': 'एजेंट',
  'agent.menuTitle': 'काम मॉडल को करने दें',
  'agent.menuBody':
    'आपके चुने हुए फ़ोल्डर में यह फ़ाइलें पढ़ता, लिखता और व्यवस्थित करता है, कमांड चलाता है और आपके कनेक्टर इस्तेमाल करता है।',
  'agent.chooseFolder': 'फ़ोल्डर चुनें…',
  'agent.newFolder': 'ख़ाली फ़ोल्डर से शुरू करें',
  'agent.recentFolders': 'हाल के फ़ोल्डर',
  'agent.connectors': 'कनेक्टर…',
  'agent.turnOff': 'एजेंट बंद करें',
  'agent.noTools':
    '{model} टूल इस्तेमाल नहीं कर सकता, इसलिए एजेंट के रूप में काम नहीं कर सकता। ऐसा मॉडल चुनें जो टूल इस्तेमाल कर सके।',
  'agent.mode.label': 'एजेंट कब पूछे',
  'agent.mode.ask': 'पहले पूछें',
  'agent.mode.askHint': 'हर बदलाव और कमांड होने से पहले आप उसे देखते हैं और उसकी अनुमति देते हैं।',
  'agent.mode.auto': 'अपने-आप काम करें',
  'agent.mode.autoHint':
    'यह फ़ोल्डर में बिना पूछे फ़ाइलें बदलता है और कमांड चलाता है। इससे आगे जाने वाले किसी भी काम से पहले पूछता है।',
  'agent.mode.autoHintCommands': 'यह फ़ोल्डर में बिना पूछे फ़ाइलें बदलता है। हर कमांड से पहले पूछता है।',
  'agent.empty.title': 'क्या काम करना है?',
  'agent.empty.body':
    '{model}, “{folder}” में काम करता है। आप हर चरण देखते हैं और इसके किए बदलाव पूर्ववत् कर सकते हैं।',
  'agent.empty.context':
    'इस मॉडल में अभी {count} टोकन की जगह है। ज़्यादा जगह होने पर एजेंट बेहतर काम करता है।',
  'agent.empty.raise': '{count} इस्तेमाल करें',
  'agent.sentTo': 'यह फ़ोल्डर में जो कुछ पढ़ता है, वह {place} को भेजा जाता है, जहाँ यह मॉडल चलता है।',
  'agent.placeholder': 'कोई काम बताएँ',
  'agent.contextHint':
    '{limit} में से {used} टोकन इस्तेमाल में हैं। जब चैट कॉन्टेक्स्ट से बड़ी हो जाती है, तो उसके पुराने हिस्सों का सारांश बना दिया जाता है।',
  'agent.step.read': 'पढ़ना',
  'agent.step.list': 'सूची',
  'agent.step.search': 'खोज',
  'agent.step.write': 'लिखना',
  'agent.step.edit': 'संपादन',
  'agent.step.move': 'ले जाना',
  'agent.step.delete': 'डिलीट',
  'agent.step.folder': 'नया फ़ोल्डर',
  'agent.step.sum': 'गणना',
  'agent.step.command': 'चलाना',
  'agent.status.preparing': 'लिखा जा रहा है',
  'agent.status.asking': 'आपका इंतज़ार है',
  'agent.status.running': 'चल रहा है',
  'agent.status.done': 'हो गया',
  'agent.status.failed': 'नहीं हो सका',
  'agent.status.refused': 'अनुमति नहीं मिली',
  'agent.status.stopped': 'रोका गया',
  'agent.step.noOutput': 'कोई आउटपुट नहीं',
  'agent.step.notShown': 'सामग्री नहीं दिखाई गई: वह टेक्स्ट नहीं है, या बहुत बड़ी है।',
  'agent.writing': 'अगला चरण लिखा जा रहा है, {count} टोकन',
  'agent.compacted': 'जगह बनाने के लिए इस चैट के पुराने हिस्सों का सारांश बना दिया गया।',
  'agent.ask.change': 'इस बदलाव की अनुमति दें?',
  'agent.ask.command': 'यह कमांड चलाने की अनुमति दें?',
  'agent.ask.connector': '{connector} इस्तेमाल करने की अनुमति दें?',
  'agent.ask.reachFolder': 'यह केवल इसी फ़ोल्डर की फ़ाइलें बदल सकता है, और इंटरनेट तक इसकी पहुँच नहीं है।',
  'agent.ask.reachInternet': 'यह इंटरनेट इस्तेमाल करता है, और केवल इसी फ़ोल्डर की फ़ाइलें बदल सकता है।',
  'agent.ask.reachAll': 'यह इस कंप्यूटर पर उन सभी चीज़ों तक पहुँच सकता है जिन तक आप पहुँच सकते हैं।',
  'agent.ask.gitHook':
    'Git इस फ़ाइल को अपने आप चलाता है, जैसे जब आप commit करते हैं। तभी अनुमति दें जब आप जानते हों कि यह क्या करती है।',
  'agent.ask.allow': 'अनुमति दें',
  'agent.ask.always': 'इस चैट में हमेशा',
  'agent.ask.alwaysChanges': 'इस चैट में आगे इस फ़ोल्डर की फ़ाइलों में हर बदलाव की अनुमति देता है',
  'agent.ask.alwaysCommands': 'इस चैट में आगे ऐसे हर कमांड की अनुमति देता है जिसकी पहुँच इस कमांड से ज़्यादा न हो',
  'agent.ask.alwaysThis': 'इस चैट में आगे ठीक इसी काम की अनुमति देता है',
  'agent.ask.alwaysTool': 'इस चैट में आगे इस टूल की अनुमति देता है, चाहे इससे कुछ भी करने को कहा जाए',
  'agent.ask.no': 'अनुमति न दें',
  'agent.changed': 'बदली गई फ़ाइलें: {count}',
  'agent.undo': 'पूर्ववत् करें',
  'agent.undone': 'बदलाव पूर्ववत् कर दिए गए',
  'agent.undoSkipped': 'इन्हें वैसा ही छोड़ दिया गया, क्योंकि ये उसके बाद बदल चुकी हैं: {files}',
  'agent.replaced.trash': 'पहले जो था, वह अब ट्रैश में है: {name}',
  'agent.replaced.recycleBin': 'पहले जो था, वह अब रीसायकल बिन में है: {name}',
  'agent.replaced.folder': 'पहले जो था, वह अब {name} फ़ोल्डर में है',
  'agent.undoPartial': 'कुछ फ़ाइलों की कॉपी नहीं रखी जा सकी, इसलिए सब कुछ पूर्ववत् नहीं किया जा सकता।',
  'agent.undoFirst': 'पहले इस जवाब में किए गए बदलाव पूर्ववत् करें, या नया संदेश लिखें।',
  'agent.notify.asking': 'एजेंट को आपकी अनुमति चाहिए',
  'agent.notify.done': 'एजेंट ने काम पूरा कर लिया',
  'agent.error.folderTooWide':
    'एजेंट इस फ़ोल्डर में काम नहीं कर सकता, क्योंकि इसमें सिस्टम की फ़ाइलें, कुंजियाँ या आपका सब कुछ है। ऐसा फ़ोल्डर चुनें जिसमें केवल वही हो जो एजेंट को चाहिए।',
  'agent.error.folderGone': 'यह फ़ोल्डर अब मौजूद नहीं है: {folder}',
  'agent.error.busy': 'एजेंट अभी इस चैट में काम कर रहा है।',
  'agent.error.nothingToUndo': 'पूर्ववत् करने के लिए अब कुछ नहीं बचा है।',
  'agent.undoneFolder': 'पूर्ववत् किए गए बदलाव {time}',
  'agent.error.ended': 'एजेंट अचानक रुक गया। जारी रखने के लिए संदेश भेजें।',
  'dialog.chooseAgentFolder.title': 'एजेंट के काम करने के लिए फ़ोल्डर चुनें',
  'dialog.startProgram.title': 'एजेंट के लिए यह प्रोग्राम शुरू करें?',
  'dialog.startProgram.body':
    'जब भी कोई एजेंट काम करता है, यह शुरू होता है, और इस कंप्यूटर पर वह सब कर सकता है जो आप कर सकते हैं। तभी आगे बढ़ें जब आपको पता हो कि यह क्या है।',
  'dialog.startProgram.button': 'शुरू करें',
  'connectors.title': 'कनेक्टर',
  'connectors.hint':
    'ऐसी सेवाएँ और प्रोग्राम जो एजेंट को और टूल देते हैं, जैसे आपके नोट्स, कैलेंडर या कोड होस्ट। MCP (Model Context Protocol) के साथ काम करने वाली कोई भी सेवा या प्रोग्राम चलेगा।',
  'connectors.add': 'जोड़ें…',
  'connectors.tools': 'टूल: {count}',
  'connectors.connecting': 'कनेक्ट हो रहा है…',
  'connectors.needsSignIn': 'आपको साइन इन करना होगा।',
  'connectors.signIn': 'साइन इन करें…',
  'connectors.finishInBrowser': 'अपने ब्राउज़र में साइन इन पूरा करें।',
  'connectors.check': 'फिर से जाँचें',
  'connectors.edit': '{name} संपादित करें',
  'connectors.remove': 'हटाएँ',
  'connectors.addTitle': 'कनेक्टर जोड़ें',
  'connectors.editTitle': 'कनेक्टर संपादित करें',
  'connectors.name': 'नाम',
  'connectors.kind': 'प्रकार',
  'connectors.web': 'वेब पर सेवा',
  'connectors.program': 'इस कंप्यूटर पर प्रोग्राम',
  'connectors.address': 'पता',
  'connectors.command': 'कमांड',
  'connectors.commandHint': 'जैसे आप इसे टर्मिनल में टाइप करते हैं।',
  'connectors.keys': 'कुंजियाँ',
  'connectors.keysHintWeb':
    'केवल तभी जब सेवा इन्हें माँगे: ये हेडर के रूप में भेजी जाती हैं। जिस सेवा का अपना साइन-इन होता है, वह इसके बजाय आपके ब्राउज़र में खुलती है। कुंजियाँ एन्क्रिप्ट करके रखी जाती हैं।',
  'connectors.keysHintProgram':
    'केवल तभी जब प्रोग्राम इन्हें माँगे: ये उसे एनवायरनमेंट वेरिएबल के रूप में दी जाती हैं। कुंजियाँ एन्क्रिप्ट करके रखी जाती हैं।',
  'connectors.addKey': 'कुंजी जोड़ें',
  'connectors.keyName': 'कुंजी का नाम',
  'connectors.keyValue': 'मान',
  'connectors.keySaved': 'सेव किया हुआ',
  'connectors.removeKey': '{name} हटाएँ',
  'connectors.trustWeb':
    'एजेंट जो पढ़ता है, उसे इस सेवा को भेज सकता है। केवल वही सेवाएँ जोड़ें जिन पर आपको भरोसा है।',
  'connectors.trustProgram':
    'यह प्रोग्राम इस कंप्यूटर पर वह सब कर सकता है जो आप कर सकते हैं। केवल वही प्रोग्राम जोड़ें जिन पर आपको भरोसा है।',
  'connectors.save': 'सेव करें',
  'connectors.error.name': 'कनेक्टर को कोई नाम दें।',
  'connectors.error.address': 'https:// से शुरू होने वाला पूरा पता दर्ज करें।',
  'connectors.error.program': 'वह कमांड दर्ज करें जिससे प्रोग्राम शुरू होता है।',
  'connectors.error.secret':
    '“{name}” इस्तेमाल नहीं किया जा सकता। जाँचें कि इसके नाम और मान में स्पेस या लाइन ब्रेक तो नहीं हैं।',
  'connectors.error.timeout': 'समय पर जवाब नहीं मिला।',
}
