import type { Messages } from '..'

/** Korean. */
export const ko: Messages = {
  'router.review': '다른 모델로 검토',
  'router.reviewPrompt':
    '이 답변을 검토해 주세요. 오류가 있으면 짚어 주고 개선 방안을 제안해 주세요.',
  'router.needKey': 'OpenRouter API 키 연결',
  'router.getKey': 'API 키 발급받기',
  'router.notice':
    '메시지와 첨부 파일은 OpenRouter와 모델 제공업체로 전송됩니다. 사용 중인 OpenRouter 요금이 적용됩니다.',
  'router.search': '모델 또는 제공업체 검색',
  'router.free': '무료',
  'router.noMatches': '필터에 맞는 모델이 없습니다.',
  'router.compare': '로컬 모델과 비교',
  'router.chooseLocal': '비교할 로컬 모델을 불러오세요.',
  'router.loadLocal': '비교를 재개하려면 {model} 모델을 불러오세요.',
  'router.pairedHint':
    '두 모델이 각 메시지에 답합니다. 후속 질문에서 각 모델은 자신의 이전 답변만 봅니다.',
  'router.follow': '이 모델로 계속하기',
  'router.context': '컨텍스트 {count}토큰',
  'router.rates': '100만 토큰당 입력 {input} · 출력 {output}',
  'router.catalogError': 'OpenRouter에서 모델 목록을 가져오지 못했습니다.',
  'router.keyStorage': '이 컴퓨터에서는 키를 안전하게 저장할 수 없습니다.',
  'router.unavailable': '이 키로는 더 이상 이 모델을 사용할 수 없습니다.',
  'router.interrupted': '제공업체가 응답을 중단했습니다.',

  // The step every new user sees once, before anything else.
  'welcome.title': '시작하기 전에',
  'welcome.intro':
    'MonstarX Studio는 사용자의 컴퓨터에서 AI 모델을 실행합니다. 먼저 다음 내용을 읽어 주세요.',
  'welcome.pointResearch': '이 소프트웨어는 실험 및 연구 목적으로만 제작되었습니다.',
  'welcome.pointResponsibility':
    '모델은 포함되어 있지 않습니다. 어떤 모델을 로드할지는 사용자가 직접 선택하며, 실행하는 모델과 그 출력물로 하는 일에 대한 책임은 사용자에게 있습니다.',
  'welcome.pointAbliterated':
    '흔히 abliterated 또는 uncensored(무검열)라고 불리는 일부 모델은 안전을 위한 동작이 제거되어 있습니다. 이러한 모델을 실행하는 경우 그에 따른 위험은 전적으로 사용자가 부담합니다.',
  'welcome.pointLiability':
    '이 소프트웨어는 어떠한 보증도 없이 있는 그대로 제공됩니다. 소프트웨어가 어떻게 사용되든 저희는 어떠한 책임도 지지 않습니다.',
  'welcome.acceptance': '계속하면 면책 조항 전문에 동의하게 됩니다.',
  'welcome.readDisclaimer': '면책 조항 전문 읽기',
  'welcome.backToSummary': '요약으로 돌아가기',
  'welcome.englishOnly': '면책 조항 전문은 영어로 되어 있습니다.',
  'welcome.accept': '이해했습니다',
  'welcome.quit': '종료',
  'welcomeStore.title': 'MonstarX Studio에 오신 것을 환영합니다',
  'welcomeStore.intro': '내 컴퓨터에서 바로 실행되는 강력한 AI 모델.',
  'welcomeStore.pointOffline':
    '오프라인에서도 작동. 비행기에서도, 기차에서도, 어디서든 모델이 내 컴퓨터에 있으면 인터넷 연결이 필요 없습니다.',
  'welcomeStore.pointFree': '로컬 채팅은 무료이며 계정이나 토큰 요금이 필요하지 않습니다.',
  'welcomeStore.pointPrivate': '로컬 채팅의 메시지와 파일은 이 컴퓨터에 남습니다.',
  'welcomeStore.pointCareful':
    '모든 AI가 그렇듯 모델도 실수할 수 있으니 중요한 내용은 꼭 확인하세요. 앱에서 답변을 신고할 수도 있습니다.',
  'welcomeStore.start': '시작하기',

  // The language list.
  'language.label': '언어',
  'language.choose': '언어 선택',
  'language.search': '언어 검색',
  'language.system': '이 기기와 동일',
  'language.systemDetail': '현재: {language}',
  'language.noMatch': '‘{query}’에 해당하는 언어가 없습니다.',

  // Small controls used everywhere.
  'common.close': '닫기',
  'common.cancel': '취소',
  'common.copy': '복사',
  'common.copied': '복사됨',
  'common.copyDetails': '세부사항 복사',
  'common.memoryInUse': '메모리 {size} 사용 중',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': '아직 이 컴퓨터를 지원하지 않습니다',
  'unsupported.body':
    'MonstarX Studio는 Apple Silicon이 탑재된 Mac에서는 MLX로, Windows에서는 llama.cpp로 모델을 실행합니다. 이 컴퓨터에서는 모델을 실행할 수 없습니다.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': '채팅',
  'sidebar.show': '사이드바 보기',
  'sidebar.hide': '사이드바 가리기',
  'sidebar.newChat': '새 채팅',
  'sidebar.empty': '채팅이 여기에 표시됩니다.',
  'sidebar.groupToday': '오늘',
  'sidebar.groupYesterday': '어제',
  'sidebar.groupPrevious7Days': '지난 7일',
  'sidebar.groupPrevious30Days': '지난 30일',
  'sidebar.groupOlder': '그 이전',
  'sidebar.untitledChat': '새 채팅',
  'sidebar.deleteChat': '채팅 삭제',
  'sidebar.confirmDelete': '삭제',
  'sidebar.models': '모델',
  'sidebar.settings': '설정',
  'sidebar.updateAvailable': '업데이트 사용 가능',
  'sidebar.updateReady': '업데이트 준비됨',
  'sidebar.updateVersion': '버전 {version}',
  'sidebar.updateDownload': '다운로드',
  'sidebar.updateRestart': '다시 시작',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': '모델 설정 보기',
  'topBar.hideModelSettings': '모델 설정 가리기',
  'topBar.modelReady': '{model} · 준비됨 · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · 준비됨 · {host}에서 실행 중',
  'topBar.modelLoading': '{model} 로드 중',
  'topBar.modelFailed': '{model} 로드 실패',
  'topBar.noModel': '로드된 모델 없음',

  // The open chat, around its messages.
  'conversation.emptyTitle': '언제든 시작하세요',
  'conversation.emptyBody': '{model} 모델이 로드되었으며, 전부 이 컴퓨터에서 실행됩니다.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} 모델은 {host}에서 실행됩니다. 메시지는 네트워크를 통해 그 컴퓨터로 전송됩니다.',
  'conversation.emptyBodyWithAdapter':
    '{model} 모델이 {adapter} 어댑터와 함께 로드되었으며, 전부 이 컴퓨터에서 실행됩니다.',
  'conversation.scrollToLatest': '최신 메시지로 스크롤',
  'conversation.loadingModel': '{model} 로드 중…',
  'conversation.showLoading': '보기',
  'conversation.noModel': '이 채팅을 계속하려면 모델을 로드하세요.',
  'conversation.chooseModel': '모델 선택',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': '편집 후 다시 보내기',
  'message.editField': '메시지 편집',
  'message.sendEdit': '보내기',
  'message.retry': '다시 시도',
  'report.open': '이 답변 신고',
  'report.title': '이 답변 신고',
  'report.intro':
    '답변이 유해하거나 불쾌하다면 알려 주세요. 이메일 앱이 열리고 {email} 주소로 보낼 신고 내용이 작성되며, 직접 보내기 전에는 아무것도 전송되지 않습니다.',
  'report.contents':
    '신고 내용에는 답변, 모델 이름, 앱 버전이 포함됩니다. 보낸 메시지는 포함되지 않으니, 도움이 된다면 추가하세요.',
  'report.prompt': '이 답변에 어떤 문제가 있었나요?',
  'report.send': '이메일 앱 열기',
  'report.copy': '신고 내용 복사',
  'message.waiting': '모델을 기다리는 중',
  'message.reading': '대화를 읽는 중, {processed}/{total} 토큰',
  'message.thinking': '생각 중',
  'message.thinkingFor': '생각 중 {duration}',
  'message.thoughts': '생각 과정',
  'message.thoughtFor': '생각 시간 {duration}',
  'message.stopped': '중지됨',
  'message.lengthLimit': '답변 길이 한도에 도달함',
  'message.continue': '계속',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': '더 긴 답변을 원하면 모델 패널에서 ‘{setting}’ 값을 높이세요.',
  'message.speed': '{rate} 토큰/초',
  'message.timeToFirstToken': '첫 토큰까지 {duration}',
  'message.replyTokens': '{count} 토큰',
  'message.promptTokens': '프롬프트: {prompt} 토큰, 그중 {cached} 토큰은 이전 턴에서 재사용',

  // The composer: where messages are written.
  'composer.label': '메시지',
  'composer.placeholder': '무엇이든 물어보세요',
  'composer.send': '보내기',
  'composer.stop': '중지(Esc)',
  'composer.busyElsewhere': '다른 채팅에서 아직 답변을 받는 중입니다',
  'composer.modelHint': '{model}. 모델 설정을 보려면 클릭하세요.',
  'composer.modelHintWithAdapter': '{model}, {adapter} 어댑터 사용. 모델 설정을 보려면 클릭하세요.',
  'composer.thinking': '생각',
  'composer.thinkingOff': '생각 끔',
  'composer.thinkingEffort': '생각 · {effort}',
  'composer.thinkingHint': '모델이 답변하기 전에 먼저 생각하게 합니다',
  'composer.thinkingChoiceOff': '끔',
  'composer.contextHint':
    '{limit} 토큰 중 {used} 토큰 사용 중. 채팅이 컨텍스트를 넘어서면 가장 오래된 메시지부터 제외됩니다.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': '첨부 파일이 약 {count} 토큰을 사용합니다.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': '파일 첨부',
  'composer.dropFiles': '파일을 놓아 첨부하세요',
  'composer.removeFile': '{name} 제거',
  'composer.readingFile': '읽는 중…',
  'composer.dismissProblems': '닫기',
  'composer.imagesNotRead':
    '이 모델은 이미지를 읽을 수 없습니다. 메시지를 보내려면 이미지를 제거하세요.',
  // {count} is short, such as "12k".
  'attachment.tokens': '약 {count} 토큰',
  'attachment.viewImage': '{name} 보기',
  'attachment.viewText': '{name}에서 읽은 텍스트 보기',
  'attachment.textNote': '모델이 이 파일에서 읽는 텍스트입니다.',
  'attachment.problem.unsupported':
    '{name} 파일은 첨부할 수 없습니다. 텍스트 및 코드 파일, PDF, Word, Excel, PowerPoint, OpenDocument 파일과 이미지를 첨부할 수 있습니다.',
  'attachment.problem.convertFirst':
    '{name} 파일은 이전 형식이거나 Apple 형식입니다. 첨부하려면 PDF 또는 새 형식의 Word, Excel, PowerPoint 파일로 저장하세요.',
  'attachment.problem.imageFormat':
    '{name} 파일은 여기에서 읽을 수 없는 이미지 형식입니다. 대신 PNG, JPEG, WebP 또는 GIF 이미지를 첨부하세요.',
  'attachment.problem.imagesUnsupported':
    '{name} 파일은 이미지이며, 이 모델은 이미지를 읽을 수 없습니다.',
  'attachment.problem.tooLarge': '{name} 파일은 너무 커서 첨부할 수 없습니다.',
  'attachment.problem.tooLong':
    '{name} 파일의 텍스트가 모델이 한 번에 읽을 수 있는 양보다 많습니다.',
  'attachment.problem.noText':
    '{name} 파일에는 읽을 텍스트가 없습니다. 스캔한 문서에는 페이지 이미지만 들어 있습니다.',
  'attachment.problem.locked':
    '{name} 파일은 암호로 보호되어 있습니다. 첨부하려면 암호 없이 사본을 저장하세요.',
  'attachment.problem.unreadable': '{name} 파일을 읽을 수 없습니다. 파일이 손상되었을 수 있습니다.',
  'attachment.problem.tooMany': '메시지 하나에 최대 {count}개의 파일을 첨부할 수 있습니다.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': '인사하고 짧은 한 문장으로 자기소개해 주세요.',

  // Choosing a model: picking a folder.
  'chooser.title': '모델 선택',
  'chooser.intro':
    '아래에서 모델을 다운로드하거나 이 컴퓨터에 있는 MLX 모델의 폴더를 여세요. 로드하기 전에 어댑터를 추가할 수 있습니다.',
  'chooser.chooseFolder': '모델 폴더 선택',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    '아래에서 모델을 다운로드하거나 이 컴퓨터에 있는 GGUF 모델 파일을 여세요. 로드하기 전에 어댑터를 추가할 수 있습니다.',
  'chooser.chooseFile': 'GGUF 파일 선택',
  'chooser.loadedNow': '현재 로드됨',
  'chooser.inMemory': '메모리 {size} 사용 중',
  'chooser.unload': '언로드',
  'chooser.connect': '서버에 연결',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': '{host}에서 실행 중',
  'chooser.disconnect': '연결 해제',

  // Connecting to a model on another computer.
  'connect.title': '서버에 연결',
  'connect.intro':
    '다른 컴퓨터에서 실행되는 모델과 채팅할 수 있습니다. 모델을 공유하는 다른 MonstarX Studio, LM Studio, Ollama 또는 OpenAI 호환 API를 제공하는 모든 서버에 연결할 수 있습니다.',
  'connect.found': '이 네트워크의 서버',
  'connect.search': '네트워크 검색',
  'connect.searching': '검색 중…',
  'connect.looking': '찾는 중…',
  'connect.nothingFound':
    '아직 찾은 서버가 없습니다. 모델을 공유하는 MonstarX Studio는 여기에 자동으로 표시됩니다. 다른 컴퓨터의 LM Studio와 Ollama를 찾으려면 네트워크를 검색하세요.',
  'connect.thisComputer': '이 컴퓨터',
  'connect.address': '주소',
  'connect.addressPlaceholder': '192.168.1.20 또는 studio.local:8090',
  'connect.key': '액세스 키',
  'connect.keyPlaceholder': '서버에 키가 있는 경우',
  'connect.connect': '연결',
  // Goes back from a server's models to the list of servers.
  'connect.back': '서버 목록',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{host}의 {server}',
  'connect.use': '사용',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI 호환 서버',

  'connections.title': '이 네트워크에서 공유 중',
  'connections.none': '연결된 컴퓨터 없음',
  'connections.one': '컴퓨터 1대 연결됨',
  'connections.many': '컴퓨터 {count}대 연결됨',
  'connections.replying': '답변 작성 중',
  'connections.present': '연결됨',
  'connections.activeNow': '현재 활동 중',
  'connections.lastSeen': '마지막 요청 {time}',
  'connections.computerReplying': '{computer}(답변 작성 중)',
  'connections.hint': '다른 컴퓨터는 이 주소와 설정에 있는 액세스 키로 연결합니다.',
  'connections.settings': '공유 설정',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': '내 모델',
  'chooser.deleteModel': '모델 삭제',
  'chooser.confirmDelete': '삭제',
  'chooser.removeFromList': '목록에서 제거',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': '모델 다운로드',
  'download.button': '다운로드',
  'download.open': '열기',
  'download.resume': '재개',
  'download.retry': '다시 시도',
  'download.cancel': '다운로드 취소',
  // Shown while another download runs first.
  'download.waiting': '대기 중',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/초',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} 남음',
  'download.paused': '{percent}에서 일시 중지됨',
  'download.showMore': '이 컴퓨터의 메모리를 초과하는 모델 {count}개 더 보기',
  'download.showLess': '메모리를 초과하는 모델 가리기',
  // {folder} is a path such as ~/Models.
  'download.savedIn': '다운로드한 모델은 {folder}에 저장됩니다.',
  'download.changeFolder': '변경',
  'download.changeFolderBusy': '다운로드가 끝나면 저장 위치를 변경할 수 있습니다.',
  'download.sourceLink': 'Hugging Face에서 원본 모델 열기',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': '세부사항 보기',
  'download.hideDetails': '세부사항 가리기',
  'download.madeBy': '개발사',
  'download.released': '출시일',
  'download.parameters': '파라미터 수',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, 활성 {active}',
  'download.license': '라이선스',
  'download.original': '원본 모델',
  // The Hugging Face repository the app downloads the files from.
  'download.files': '다운로드 출처',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': '범용',
  'download.strength.reasoning': '추론',
  'download.strength.coding': '코딩',
  'download.strength.lightweight': '가볍고 빠름',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': '모든 모델',
  'modelReview.showInFolder': '폴더에서 보기',
  'modelReview.format': '형식',
  'modelReview.architecture': '아키텍처',
  'modelReview.size': '크기',
  'modelReview.fits': '메모리 충분',
  'modelReview.tightFit': '메모리 빠듯함',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': '일부 프로세서에서 실행',
  'modelReview.tooLarge': '메모리 초과',
  'modelReview.context': '컨텍스트',
  'modelReview.contextValue': '최대 {count} 토큰',
  'modelReview.supports': '지원 기능',
  'modelReview.supportsThinking': '생각',
  'modelReview.supportsImages': '이미지',
  'modelReview.supportsTools': '도구',
  'modelReview.adapter': '어댑터',
  'modelReview.noAdapter': '없음',
  'modelReview.addAdapter': '어댑터 추가',
  'modelReview.removeAdapter': '제거',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} 랭크 {rank}',
  'modelReview.adapterRank': '어댑터 랭크 {rank}',
  'modelReview.adapterLayers': '레이어 {count}개',
  'modelReview.load': '모델 로드',
  'modelReview.tryAgain': '다시 시도',
  'modelReview.engineSetup':
    '이 모델은 새 버전의 엔진에서 실행됩니다. 새 버전은 모델을 처음 로드할 때 설치되며, 몇 분 정도 걸리고 한 번만 진행됩니다.',

  // Choosing a model: while it loads.
  'modelLoading.progress': '메모리에 {size} 로드 중',
  'modelLoading.engineSetup': '이 모델에 필요한 엔진 버전 설치 중',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': '알 수 없음',
  'modelFormat.fullPrecision': '전체 정밀도',
  'modelFormat.bits': '{bits}비트',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}비트, 일부 레이어는 {others}',

  // The panel beside the chat.
  'modelPanel.label': '모델 설정',
  'modelPanel.empty': '모델을 로드하면 여기에 설정이 표시됩니다.',
  'modelPanel.chooseModel': '모델 선택',
  'modelPanel.adapterOn': '어댑터 사용 중',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': '로드 시간 {time}',
  'modelPanel.changeModel': '모델 변경',
  'modelPanel.unload': '언로드',
  'modelPanel.disconnect': '연결 해제',
  'modelPanel.thinking': '생각',
  'modelPanel.thinkingHint':
    '모델이 답변하기 전에 추론하게 합니다. 더 느리지만 결과가 더 좋은 경우가 많습니다.',
  'modelPanel.thinkingOn': '켬',
  'memorySaver.label': '메모리 절약',
  'memorySaver.compact': '작은 배치',
  'memorySaver.compactHint':
    '배치가 작으면 임시 메모리를 적게 사용합니다. 전체 모델은 메모리에 그대로 유지되며 답변이 느려질 수 있습니다.',
  'memorySaver.hint':
    'SSD를 사용해 모델이 차지하는 메모리를 이 크기로 유지합니다. 모델은 같지만 답변이 느려집니다. 메모리를 늘릴수록 빨라집니다.',
  'memorySaver.imagesHint': '이미지에는 10 GB가 필요합니다.',
  'memorySaver.draftHint': '처음 사용할 때 {size}를 다운로드합니다.',
  'memorySaver.dense':
    '5 GB, 10 GB 및 15 GB 설정에는 단어마다 가중치의 일부만 사용하는 전문가 혼합(MoE) 모델이 필요합니다.',
  'memorySaver.incompatible':
    '5 GB, 10 GB 및 15 GB 설정에는 어댑터가 연결되지 않은 호환 MLX 모델이 필요합니다.',
  'memorySaver.draft': '초안 모델 준비 중…',
  'modelPanel.thinkingOff': '끔',
  'modelPanel.context': '컨텍스트',
  'modelPanel.contextHint':
    '모델이 한 번에 볼 수 있는 채팅의 양입니다. 클수록 메모리를 더 많이 사용합니다.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    '모델이 {loaded} 토큰으로 로드되었습니다. 더 긴 컨텍스트를 사용하려면 다시 로드하세요.',
  'modelPanel.reload': '다시 로드',
  'modelPanel.contextHintMemory':
    '모델이 한 번에 볼 수 있는 채팅의 양입니다. 각 크기에는 그 길이의 채팅이 사용하는 메모리가 표시됩니다.',
  'modelPanel.contextHintOver':
    '이 길이의 채팅에는 메모리가 약 {needed} 필요하지만, 모델을 로드한 이 컴퓨터에는 약 {spare}만 남아 있습니다. 긴 채팅은 느려지거나 멈춥니다.',
  'modelPanel.tokens': '{count} 토큰',
  'modelPanel.overMemory': '{size}(메모리 초과)',
  'modelPanel.replyLength': '답변 길이',
  'modelPanel.replyLengthHint': '생각을 포함한 답변 하나의 최대 길이입니다.',
  'modelPanel.thinkingLimit': '생각 한도',
  'modelPanel.thinkingLimitNone': '한도 없음',
  'modelPanel.thinkingLimitHint':
    '생각이 {limit} 토큰에서 멈추므로, 답변 길이 중 최소 {answer} 토큰은 실제 답변에 쓸 수 있습니다.',
  'modelPanel.thinkingLimitHintNone':
    '생각이 답변 길이 전체를 쓸 수 있습니다. 실제 답변을 위한 여유를 남기려면 한도를 설정하세요.',
  'modelPanel.systemPrompt': '시스템 프롬프트',
  'modelPanel.systemPromptHint': '모델이 모든 채팅에서 따르는 지침입니다.',
  'modelPanel.systemPromptPlaceholder': '없음',
  'modelPanel.more': '더 보기',
  'modelPanel.temperature': '온도',
  'modelPanel.temperatureHint': '높을수록 다양해지고, 낮을수록 예측 가능해집니다.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': '단어 선택을 가능성이 가장 높은 후보로 제한합니다. 1이면 꺼집니다.',
  'modelPanel.reset': '모델 기본값으로 재설정',
  'modelPanel.localApi': '로컬 API',
  'modelPanel.localApiIntro':
    '이 모델이 로드되어 있는 동안 OpenAI API를 지원하는 앱에서 사용할 수 있습니다.',
  'modelPanel.server': '서버',
  'modelPanel.serverIntro':
    '이 모델은 다른 컴퓨터에서 실행됩니다. 메시지와 파일은 네트워크를 통해 그 컴퓨터로 전송됩니다.',
  'modelPanel.apiAddress': '주소',
  'modelPanel.copyApiAddress': '주소 복사',
  'modelPanel.apiModel': '모델',
  'modelPanel.copyApiModel': '모델 이름 복사',
  'modelPanel.fallbackPort':
    '{preferred}번 포트가 사용 중이어서 이번에는 모델이 {port}번 포트를 사용합니다.',
  'modelPanel.engineLog': '엔진 로그',
  'modelPanel.engineLogLoading': '로드 중…',
  'modelPanel.engineLogEmpty': '아직 내용이 없습니다.',
  'modelPanel.engineLogRefresh': '새로 고침',
  'modelPanel.engineLogCopy': '로그 복사',

  // Installing the engine that runs models.
  'engineSetup.title': '엔진 설치',
  'engineSetup.intro':
    'MonstarX Studio는 MLX로 모델을 실행합니다. 설치 과정에서 Python과 엔진을 앱 전용 폴더에 다운로드합니다. 이 컴퓨터의 다른 부분은 아무것도 변경되지 않습니다.',
  'engineSetup.start': '엔진 설치',
  'engineSetup.tryAgain': '다시 시도',
  'engineSetup.useOwnPython': '내 Python 환경 사용',
  'engineSetup.installingTitle': '엔진 설치 중',
  'engineSetup.installingIntro': '몇 분 정도 걸리며, 한 번만 진행됩니다.',
  'engineSetup.installingIntroShipped': '잠시 시간이 걸리며, 처음 한 번만 진행됩니다.',
  'engineSetup.stepTools': '설치 프로그램 다운로드',
  'engineSetup.stepPython': 'Python 설치',
  'engineSetup.stepEngine': 'MLX 엔진 설치',
  'engineSetup.stepVerify': '작동 확인',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio는 llama.cpp로 모델을 실행합니다. 설치 과정에서 이 컴퓨터의 그래픽 카드에 맞는 빌드를 앱 전용 폴더에 다운로드합니다. 이 컴퓨터의 다른 부분은 아무것도 변경되지 않습니다.',
  'engineSetup.installingIntroLlama': '1~2분 정도 걸리며, 한 번만 진행됩니다.',
  'engineSetup.stepDownload': 'llama.cpp 다운로드',
  'engineSetup.stepGraphics': '그래픽 카드 확인',

  // Settings.
  'settings.title': '설정',
  'settings.appearance': '화면 모드',
  'settings.themeSystem': '시스템',
  'settings.themeLight': '라이트',
  'settings.themeDark': '다크',
  'settings.apiPort': '로컬 API 포트',
  'settings.apiPortHint':
    '다른 앱은 {url}에서 로드된 모델에 접근할 수 있습니다. 변경 사항은 다음에 모델을 로드할 때 적용됩니다.',
  'settings.share': '이 네트워크에서 공유',
  'settings.shareHint':
    '이 네트워크의 다른 컴퓨터가 액세스 키를 사용해 이 컴퓨터에 로드된 모델과 채팅할 수 있게 합니다. macOS에서 MonstarX Studio의 수신 연결을 허용할지 한 번 물어볼 수 있습니다.',
  'settings.shareAddress': '주소',
  'settings.shareKey': '액세스 키',
  'settings.shareNewKey': '새 키 생성',
  'settings.shareKeyHint':
    '상대 컴퓨터의 MonstarX Studio 또는 OpenAI API를 사용하는 앱에 이 주소와 키를 입력하세요. 새 키를 생성하면 이전 키를 사용하던 모든 컴퓨터의 접근이 차단됩니다.',
  'settings.shareConnected': '연결됨',
  'settings.engine': '엔진',
  'settings.engineManaged': '앱이 설치하고 관리합니다.',
  'settings.engineShipped': '앱에 포함되어 있습니다.',
  'settings.engineCustom': '사용자 환경: {path}',
  'settings.engineInstalling': '설치 중…',
  'settings.engineMissing': '아직 설치되지 않았습니다.',
  'settings.engineSetUp': '엔진 설치',
  'settings.engineReinstall': '다시 설치',
  'settings.engineUseBuiltIn': '내장 엔진 사용',
  'settings.engineUseOwnPython': '내 Python 사용',
  'settings.engineChooseAnotherPython': '다른 Python 선택',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': '그래픽 카드를 찾지 못했습니다. 모델은 프로세서에서 실행됩니다.',
  'settings.engineProcessorChosen': '아래 그래픽 설정에 따라 모델은 프로세서에서 실행됩니다.',
  'settings.engineCheckAgain': '다시 확인',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': '그래픽',
  'settings.graphicsHint':
    'llama.cpp에는 그래픽 카드 종류별로 빌드가 있습니다. ‘자동’은 이 컴퓨터에서 사용할 수 있는 가장 빠른 빌드를 선택합니다. 변경하면 해당 빌드를 다운로드합니다.',
  'settings.graphicsHintShipped':
    '‘자동’은 그래픽 카드가 있으면 모델을 그래픽 카드에서 실행합니다. ‘프로세서만 사용’은 그래픽 카드를 사용하지 않습니다.',
  'settings.graphicsAuto': '자동',
  'settings.graphicsCpu': '프로세서만 사용',
  'settings.modelsFolder': '모델 저장 위치',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': '다운로드한 모델은 {folder}에 저장됩니다.',
  'settings.greeting': '모델 로드 시 인사하기',
  'settings.greetingHint':
    '모델이 로드를 마치면서 인사를 건넵니다. 이때 워밍업도 함께 되므로 첫 메시지에도 빠르게 답변합니다.',
  'settings.updates': '업데이트',
  'settings.updatesDisabled': '앱을 소스에서 실행하는 동안에는 꺼져 있습니다.',
  'settings.updatesAppStore': 'App Store에서 MonstarX Studio를 최신 상태로 유지합니다.',
  'settings.updatesMicrosoftStore': 'Microsoft Store에서 MonstarX Studio를 최신 상태로 유지합니다.',
  'settings.updatesLatest': '최신 버전을 사용 중입니다.',
  'settings.updatesNotChecked': '아직 확인하지 않았습니다.',
  'settings.updatesChecking': '확인 중…',
  'settings.updatesAvailable': '{version} 버전을 다운로드할 수 있습니다.',
  'settings.updatesDownloading': '{version} 버전 다운로드 중, {percent}%',
  'settings.updatesReady': '{version} 버전이 준비되었습니다. 앱을 다시 시작하면 설치됩니다.',
  'settings.updatesCheckNow': '지금 확인',
  'settings.updatesDownload': '다운로드',
  'settings.updatesRestart': '다시 시작하여 업데이트',
  'settings.updatesTryAgain': '다시 시도',
  'settings.updatesDownloadFromGitHub': 'GitHub에서 다운로드',
  'settings.autoUpdate': '자동으로 업데이트 확인',
  'settings.autoUpdateHint': '앱을 시작할 때와 몇 시간마다 GitHub에서 새 버전을 확인합니다.',
  'settings.advanced': '고급',
  'settings.menuBar': '메뉴 막대에 표시',
  'settings.menuBarHint':
    '메뉴 막대에서 로드된 모델과 모델이 사용하는 메모리, 연결된 컴퓨터를 확인하고 모델을 언로드할 수 있습니다. 윈도우를 닫아도 MonstarX Studio는 메뉴 막대에서 계속 실행됩니다.',
  'settings.tray': '시스템 트레이에 표시',
  'settings.trayHint':
    '시스템 트레이에서 로드된 모델과 모델이 사용하는 메모리, 연결된 컴퓨터를 확인하고 모델을 언로드할 수 있습니다. 윈도우를 닫아도 MonstarX Studio는 시스템 트레이에서 계속 실행됩니다.',
  'settings.openAtLogin': '로그인 시 열기',
  'settings.openAtLoginHint': '이 컴퓨터에 로그인하면 MonstarX Studio가 시작됩니다.',
  'settings.openAtLoginFromSource': '설치된 앱에서 사용할 수 있습니다.',
  'settings.openAtLoginApproval':
    '허용을 기다리는 중입니다. 시스템 설정의 일반 › 로그인 항목에서 MonstarX Studio를 켜세요.',
  'settings.openLoginItems': '로그인 항목 열기',
  'settings.openAtLoginInSystem':
    '설정의 앱 › 시작 프로그램에서 켜면 로그인할 때 Windows가 MonstarX Studio를 시작합니다.',
  'settings.openStartupApps': '시작 프로그램 설정 열기',
  'settings.startInMenuBar': '메뉴 막대에서 시작',
  'settings.startInMenuBarHint':
    '로그인할 때 MonstarX Studio가 윈도우 없이 열립니다. 필요할 때 메뉴 막대에서 윈도우를 여세요.',
  'settings.startInTray': '시스템 트레이에서 시작',
  'settings.startInTrayHint':
    '로그인할 때 MonstarX Studio가 윈도우 없이 열립니다. 필요할 때 시스템 트레이에서 윈도우를 여세요.',
  'settings.startupModel': '시작 시 모델 로드',
  'settings.startupModelHint':
    'MonstarX Studio가 시작될 때마다 이 모델을 저장된 설정으로 로드하여 사용자, 다른 앱, 다른 컴퓨터가 바로 사용할 수 있게 합니다.',
  'settings.startupModelNone': '없음',
  'settings.about': '정보',
  'settings.aboutHint': '버전 {version}. 무료 오픈 소스입니다.',
  'settings.aboutOpen': '정보 및 면책 조항',

  // About the app and its makers.
  'about.title': 'MonstarX Studio에 관하여',
  'about.pages': '페이지',
  'about.pageAbout': '정보',
  'about.pageDisclaimer': '면책 조항',
  'about.version': '버전 {version}',
  'about.summary':
    '컴퓨터의 폴더에 있는 로컬 모델을 실행하고, 원하면 어댑터를 더해 깔끔한 채팅 윈도우와 로컬 API로 사용할 수 있습니다.',
  'about.openSource':
    'MonstarX Studio는 오픈 소스 프로젝트입니다. 누구나 {license} 라이선스에 따라 사용하고, 코드를 읽고, 수정하고, 공유할 수 있습니다.',
  'about.author': '제작자',
  'about.company': '회사',
  'about.source': '소스 코드',
  'about.sourceValue': '오픈 소스',
  'about.viewOnGitHub': 'GitHub에서 보기',
  'about.privacy': '개인정보 보호',
  'about.privacyValue': '데이터를 수집하지 않음',
  'about.privacyPolicy': '개인정보 처리방침',
  'about.responsibility':
    '실험 및 연구 목적으로만 제작되었습니다. 실행하는 모델과 그 모델로 하는 일에 대한 책임은 사용자에게 있습니다.',
  'about.readDisclaimer': '면책 조항 읽기',
  'about.responsibilityStore':
    '모델은 사용자의 컴퓨터에서 실행되며 실수할 수 있습니다. 실행할 모델은 사용자가 직접 선택하며, 모델의 답변을 어떻게 사용할지에 대한 책임은 사용자에게 있습니다.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    '실험 및 연구 전용입니다. 실행하는 모델에 대한 책임은 사용자에게 있습니다.',
  'disclaimerNote.link': '면책 조항',
  'disclaimerNote.textStore': '모델은 실수할 수 있습니다. 중요한 내용은 꼭 확인하세요.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': '코드 복사',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': '이 모델이 더 이상 그 위치에 없습니다.',
  'model.issue.missing.hint': '이동되었거나 삭제되었거나, 연결되지 않은 드라이브에 있습니다.',
  'model.issue.notAFolder.message': '폴더가 아닙니다.',
  'model.issue.notAFolder.hint': '모델 파일이 들어 있는 폴더를 선택하세요.',
  'model.issue.isAdapter.message': '이 폴더는 모델이 아니라 어댑터입니다.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    '이 어댑터의 대상 모델을 선택한 다음 ‘{button}’ 버튼으로 이 폴더를 추가하세요.',
  'model.issue.noConfig.message': '이 폴더에 읽을 수 있는 config.json이 없습니다.',
  'model.issue.noConfig.hint': '모델 폴더에는 가중치 파일과 함께 config.json이 있어야 합니다.',
  'model.issue.unsupportedArchitecture.message':
    '설치된 엔진은 아직 ‘{architecture}’ 아키텍처를 실행할 수 없습니다.',
  'model.issue.unsupportedArchitecture.hint':
    '최신 엔진에서는 지원될 수 있습니다. 설정에서 업데이트를 확인하세요.',
  'model.issue.gguf.message': 'GGUF 모델은 아직 Mac에서 실행할 수 없습니다.',
  'model.issue.gguf.hint':
    'Windows용 MonstarX Studio에서 실행할 수 있습니다. Mac에서는 MLX 모델을 선택하세요.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'GGUF 모델이 아닙니다.',
  'model.issue.notGguf.hint': '{reason} .gguf 파일을 선택하세요.',
  'model.issue.chooseGguf.hint': '모델의 .gguf 파일을 선택하세요.',
  'model.issue.ggufFolder.message':
    '이 폴더에는 GGUF 파일이 들어 있습니다. 폴더 대신 그중 하나를 여세요.',
  'model.issue.ggufIsAdapter.message': '이 파일은 모델이 아니라 어댑터입니다.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    '이 어댑터의 대상 모델을 선택한 다음 ‘{button}’ 버튼으로 이 파일을 추가하세요.',
  'model.issue.ggufIsProjector.message':
    '이 파일은 모델 본체가 아니라 모델의 이미지 처리 부분입니다.',
  'model.issue.ggufIsProjector.hint':
    '모델 본체의 .gguf 파일을 선택하세요. 이 파일은 앱이 같은 폴더에서 찾아 이미지 처리에 사용합니다.',
  'model.issue.ggufNotFirstPart.message': '여러 파일로 나뉜 모델의 일부입니다.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': '첫 번째 부분인 {file} 파일을 선택하세요.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': '이 모델의 일부인 {file} 파일이 없습니다.',
  'model.issue.ggufPartMissing.hint':
    '이 모델은 {parts}개 파일로 나뉘어 있습니다. 모든 파일을 같은 폴더에 두세요.',
  'model.issue.mlxNeedsMac.message': 'Mac에서만 실행되는 MLX 모델입니다.',
  'model.issue.mlxNeedsMac.hint':
    '이 모델의 GGUF 버전을 다운로드하고 해당 .gguf 파일을 선택하세요.',
  'model.issue.noWeights.message': '이 폴더에 모델 가중치가 없습니다.',
  'model.issue.noWeights.hint': '.safetensors 파일과 config.json이 들어 있는 폴더를 선택하세요.',
  'model.issue.pytorch.message': 'MLX로 변환된 모델이 아니라 PyTorch 모델입니다.',
  'model.issue.pytorch.hint': 'mlx_lm.convert로 변환하거나 이 모델의 MLX 버전을 다운로드하세요.',
  'model.issue.unreadableWeights.message': '{file} 파일을 읽을 수 없습니다.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} 다운로드가 완료되지 않았을 수 있습니다.',
  'model.issue.memoryTight.message':
    '이 모델은 이 컴퓨터 GPU 메모리의 대부분을 필요로 합니다({size} / {limit}).',
  'model.issue.memoryTight.hint': '로드하기 전에 다른 앱을 닫고, 컨텍스트를 짧게 유지하세요.',
  'model.issue.memoryTooLarge.message':
    '이 모델은 이 컴퓨터의 GPU 메모리보다 큽니다({size} / {limit}).',
  'model.issue.memoryTooLarge.hint':
    '매우 느리게 실행되거나 로드에 실패합니다. 더 작은 양자화 버전이 더 잘 작동합니다.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    '이 모델은 이 컴퓨터 메모리의 대부분을 필요로 합니다({size} / {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    '이 모델은 이 컴퓨터의 메모리보다 큽니다({size} / {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    '이 모델은 그래픽 카드의 메모리보다 큽니다({size} / {limit}).',
  'model.issue.memoryPartial.hint':
    '일부가 프로세서에서 실행되어 속도가 느려집니다. 더 작은 양자화 버전이 더 빠릅니다.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'MLX 어댑터가 아니라 PyTorch(PEFT) 어댑터입니다.',
  'adapter.issue.pytorch.hint': 'MLX 모델에는 mlx-lm으로 학습하거나 변환한 어댑터가 필요합니다.',
  'adapter.issue.notAnAdapter.message': '이 폴더는 MLX 어댑터가 아닙니다.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': '어댑터 폴더에는 {weights} 및 {config} 파일이 들어 있습니다.',
  'adapter.issue.unreadable': '어댑터를 읽을 수 없습니다.',
  'adapter.issue.wrongModel.message':
    '이 어댑터는 {model} 모델이 아닌 다른 모델용으로 만들어졌습니다.',
  'adapter.issue.wrongModel.hint':
    '어댑터가 변경하는 레이어 {total}개 중 {missing}개가 이 모델에 없습니다.',
  'adapter.issue.notGgufAdapter.message': '이 파일은 GGUF 어댑터가 아닙니다.',
  'adapter.issue.notGgufAdapter.hint':
    'GGUF 모델에는 convert_lora_to_gguf.py 등으로 GGUF로 변환한 LoRA 어댑터가 필요합니다.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    '이 어댑터는 {adapter} 아키텍처용이지만, 이 모델은 {model}입니다.',
  'adapter.issue.wrongSize.message': '이 어댑터는 {model} 모델에 맞지 않습니다.',
  'adapter.issue.wrongSize.hint':
    '어댑터가 변경하는 레이어 {total}개 중 {different}개의 크기가 이 모델과 다릅니다.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': '엔진을 설치할 수 없습니다.',
  'environment.error.installFailed.hint': '인터넷 연결을 확인한 다음 다시 시도하세요.',
  'environment.error.customPython.message':
    '선택한 Python 환경에서는 MLX 모델을 실행할 수 없습니다.',
  'environment.error.customPython.hint':
    '해당 환경에 mlx-lm을 설치하거나 설정에서 내장 엔진으로 다시 전환하세요.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': '엔진이 아직 설치되지 않았습니다.',
  'engine.error.notSetUp.hint': '엔진 설치를 마친 다음 모델을 다시 로드하세요.',
  'engine.error.noFreePort': '이 컴퓨터에서 사용 가능한 네트워크 포트를 찾지 못했습니다.',
  'engine.error.portTaken.message':
    '모델을 로드하는 동안 다른 앱이 {port}번 포트를 사용하기 시작했습니다.',
  'engine.error.portTaken.hint': '모델을 다시 로드하거나 설정에서 다른 포트를 선택하세요.',
  'engine.error.unsupportedArchitecture.message':
    '엔진이 ‘{architecture}’ 아키텍처를 실행할 수 없습니다.',
  'engine.error.unsupportedArchitecture.hint':
    '최신 엔진에서는 지원될 수 있습니다. 설정에서 업데이트를 확인하세요.',
  'engine.error.outOfMemory.message': '모델을 로드하는 동안 이 컴퓨터의 메모리가 부족해졌습니다.',
  'engine.error.outOfMemory.hint': '다른 앱을 닫고 다시 시도하거나 더 작은 모델을 사용하세요.',
  'engine.error.missingFiles.message': '모델 폴더에 누락된 파일이 있습니다.',
  'engine.error.missingFiles.hint': '다운로드가 완료되었는지 확인한 다음 폴더를 다시 선택하세요.',
  'engine.error.unreadableModel.message': '엔진이 이 모델을 읽을 수 없습니다.',
  'engine.error.unreadableModel.hint':
    '이 엔진이 이해하지 못하는 레이아웃이나 엔진 버전용으로 변환된 모델입니다.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    '모델과 같은 폴더에 있는 이미지 파일이 이 모델에 맞지 않습니다.',
  'engine.error.projector.hint':
    '폴더에 있는 mmproj 파일을 이 모델용 파일로 바꾸거나, 파일을 제거해 이미지 없이 모델을 로드하세요.',
  'engine.error.adapter.message': '어댑터가 이 모델에 맞지 않습니다.',
  'engine.error.adapter.hint': '이 모델용으로 만들어진 어댑터를 선택하세요.',
  'engine.error.loadFailed.message': '모델을 로드할 수 없습니다.',
  'engine.error.loadFailed.hint': '세부사항에서 엔진이 보고한 내용을 확인할 수 있습니다.',
  'engine.error.notAnswering.message': '엔진이 모델을 로드했지만 응답을 시작하지 않았습니다.',
  'engine.error.notAnswering.hint':
    '모델을 다시 로드하세요. 문제가 계속되면 설정에서 다른 포트를 사용해 보세요.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': '엔진이 메모리 부족으로 중지되었습니다.',
  'engine.error.crashedOutOfMemory.hint':
    '컨텍스트를 줄여 모델을 다시 로드하거나 다른 앱을 닫으세요.',
  'engine.error.crashed.message': '엔진이 예기치 않게 중지되었습니다.',
  'engine.error.crashed.hint': '계속하려면 모델을 다시 로드하세요.',

  // Why a reply could not be written.
  'chat.error.noModel.message': '로드된 모델이 없습니다.',
  'chat.error.noModel.hint': '먼저 모델을 로드하세요.',
  'chat.error.overContextLimit':
    '이 대화에는 {needed} 토큰이 필요하지만 컨텍스트 한도는 {limit} 토큰입니다. 새 채팅을 시작하거나, 메시지를 줄이거나, 컨텍스트 한도를 높이세요.',
  'chat.error.noAnswer.message': '엔진이 답변하지 못했습니다.',
  'chat.error.noAnswer.hint': '세부사항에서 엔진이 보고한 내용을 확인할 수 있습니다.',
  'chat.error.notResponding.message': '엔진이 응답을 멈췄습니다.',
  'chat.error.notResponding.hint': '계속하려면 모델을 다시 로드하세요.',

  // Why an update failed.
  'updates.error.checkFailed.message': '업데이트를 확인할 수 없습니다.',
  'updates.error.checkFailed.hint': '인터넷 연결을 확인하고 다시 시도하세요.',
  'updates.error.installFailed.message': '업데이트를 설치할 수 없습니다.',
  'updates.error.installFailed.hint': '대신 GitHub에서 새 버전을 다운로드할 수 있습니다.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': '다운로드가 중단되었습니다.',
  'library.error.network.hint':
    '인터넷 연결을 확인한 다음 ‘다시 시도’를 클릭하세요. 중단된 지점부터 이어서 다운로드합니다.',
  'library.error.damaged.message': '다운로드한 파일이 손상되었습니다.',
  'library.error.damaged.hint': '‘다시 시도’를 클릭하여 파일을 새로 다운로드하세요.',
  'library.error.unavailable.message': 'Hugging Face에서 더 이상 이 모델을 제공하지 않습니다.',
  'library.error.unavailable.hint':
    '모델이 이동되었거나 비공개로 전환되었을 수 있습니다. 새 버전의 앱에서는 다시 목록에 표시될 수 있습니다.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': '여유 공간이 부족합니다.',
  'library.error.diskFull.hint':
    '이 다운로드에는 {size}가 더 필요하지만 여유 공간은 {free}입니다. 공간을 확보하거나 다른 저장 위치를 선택한 다음 ‘다시 시도’를 클릭하세요.',
  'library.error.diskFullNow.hint':
    '다운로드 중에 디스크가 가득 찼습니다. 공간을 확보한 다음 ‘다시 시도’를 클릭하세요.',
  'library.error.folder.message': '모델 저장 위치에 쓸 수 없습니다.',
  'library.error.folder.hint': '다른 저장 위치를 선택한 다음 ‘다시 시도’를 클릭하세요.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': '모델 저장 위치에 같은 이름의 폴더가 이미 있습니다.',
  'library.error.exists.hint':
    '{folder} 폴더를 이동하거나 이름을 변경한 다음 ‘다시 시도’를 클릭하세요.',
  'library.error.notInFolder': '여기에서는 모델 저장 위치에 있는 모델만 삭제할 수 있습니다.',
  'library.error.inUse': '이 모델은 로드되어 있습니다. 삭제하기 전에 언로드하세요.',
  'library.error.busy': '다운로드가 끝날 때까지 기다린 다음 모델 저장 위치를 변경하세요.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': '192.168.1.20 또는 studio.local:8090 형식의 주소를 입력하세요.',
  'network.error.unreachable':
    '{address}에서 응답이 없습니다. 주소가 올바른지, 그리고 상대 컴퓨터가 켜져 있고 이 네트워크에 연결되어 있으며 모델을 공유 중인지 확인하세요.',
  'network.error.keyNeeded': '이 서버에는 액세스 키가 필요합니다.',
  'network.error.keyRefused': '서버가 액세스 키를 수락하지 않았습니다.',
  'network.error.notModelServer': '{address}에서 응답했지만 모델 서버가 아닙니다.',
  'network.error.noModels': '이 서버에는 채팅할 수 있는 모델이 없습니다.',
  'network.error.modelGone': '서버에서 더 이상 해당 모델을 제공하지 않습니다.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host}에서 더 이상 응답하지 않습니다.',
  'network.error.lostHint':
    '상대 컴퓨터가 켜져 있고 이 네트워크에 연결되어 있는지 확인한 다음 다시 시도하세요.',
  'network.error.shareFailed': '{port}번 포트에서 공유를 시작할 수 없습니다.',
  'network.error.shareFailedHint':
    '다른 앱이 해당 포트를 사용 중일 수 있습니다. 그 앱을 종료한 다음 공유를 껐다가 다시 켜세요.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': '이 앱에서 선택한 폴더가 아닙니다.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python 인터프리터 선택',
  'dialog.choosePython.message': 'mlx-lm이 설치된 환경의 python 파일을 선택하세요.',
  'dialog.choosePython.button': '이 Python 사용',
  'dialog.chooseModel.title': '모델 폴더 선택',
  'dialog.chooseModel.button': '모델 선택',
  'dialog.chooseGguf.title': 'GGUF 모델 파일 선택',
  'dialog.chooseAdapter.title': '어댑터 폴더 선택',
  'dialog.chooseGgufAdapter.title': 'GGUF 어댑터 파일 선택',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUF 모델',
  'dialog.chooseAdapter.button': '어댑터 선택',
  'dialog.chooseModelsFolder.title': '다운로드한 모델을 저장할 위치 선택',
  'dialog.chooseModelsFolder.button': '이 폴더 사용',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': '{app}에 관하여',
  'menu.app.settings': '설정…',
  'menu.app.services': '서비스',
  'menu.app.hide': '{app} 가리기',
  'menu.app.hideOthers': '기타 가리기',
  'menu.app.showAll': '모두 보기',
  'menu.app.quit': '{app} 종료',
  'menu.file.title': '파일',
  'menu.file.newChat': '새 채팅',
  'menu.file.openModel': '모델 열기…',
  'menu.file.closeWindow': '윈도우 닫기',
  'menu.edit.title': '편집',
  'menu.edit.undo': '실행 취소',
  'menu.edit.redo': '실행 복귀',
  'menu.edit.cut': '오려두기',
  'menu.edit.copy': '복사하기',
  'menu.edit.paste': '붙여넣기',
  'menu.edit.selectAll': '전체 선택',
  'menu.view.title': '보기',
  'menu.view.toggleSidebar': '사이드바 보기/가리기',
  'menu.view.toggleModelPanel': '모델 패널 보기/가리기',
  'menu.view.actualSize': '실제 크기',
  'menu.view.zoomIn': '확대',
  'menu.view.zoomOut': '축소',
  'menu.view.toggleFullScreen': '전체 화면 시작/종료',
  'menu.window.title': '윈도우',
  'menu.window.minimize': '최소화',
  'menu.window.zoom': '확대/축소',
  'menu.window.bringAllToFront': '모두 앞으로 가져오기',
  'menu.help.title': '도움말',
  'menu.help.disclaimer': '면책 조항',
  'menu.help.github': 'GitHub에서 {app} 보기',
  'menu.help.reportProblem': '문제 신고',

  'tray.unload': '모델 언로드',
  'tray.stopLoading': '로드 중지',
  'tray.load': '모델 로드',
  'tray.noModels': '아직 모델 없음',
  'tray.allModels': '모든 모델…',
  'tray.share': '이 네트워크에서 공유',
  'tray.open': '{app} 열기',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': '최소',
  'reasoning.effort.low': '낮음',
  'reasoning.effort.medium': '중간',
  'reasoning.effort.high': '높음',
  'reasoning.effort.xhigh': '매우 높음',
  'reasoning.effort.max': '최대',

  // Chats in which the model works as an agent.
  'agent.pill': '에이전트',
  'agent.menuTitle': '모델에게 작업 맡기기',
  'agent.menuBody':
    '선택한 폴더에서 모델이 파일을 읽고, 쓰고, 정리하고, 명령을 실행하고, 커넥터를 사용합니다.',
  'agent.chooseFolder': '폴더 선택…',
  'agent.newFolder': '빈 폴더로 시작',
  'agent.recentFolders': '최근 폴더',
  'agent.connectors': '커넥터…',
  'agent.turnOff': '끄기',
  'agent.noTools':
    '{model} 모델은 도구를 사용할 수 없어 에이전트로 작업할 수 없습니다. 도구를 사용할 수 있는 모델을 선택하세요.',
  'agent.mode.label': '에이전트가 묻는 시점',
  'agent.mode.ask': '먼저 묻기',
  'agent.mode.askHint': '모든 변경과 명령을 실행 전에 확인하고 허용합니다.',
  'agent.mode.auto': '스스로 작업',
  'agent.mode.autoHint':
    '폴더 안에서 파일을 변경하고 명령을 실행할 때 묻지 않습니다. 그 범위를 벗어나는 작업은 먼저 묻습니다.',
  'agent.mode.autoHintCommands':
    '폴더 안의 파일을 변경할 때 묻지 않습니다. 명령은 실행하기 전에 매번 묻습니다.',
  'agent.empty.title': '무엇을 할까요?',
  'agent.empty.body':
    '{model} 모델이 ‘{folder}’ 폴더에서 작업합니다. 모든 단계를 볼 수 있고, 변경한 내용은 되돌릴 수 있습니다.',
  'agent.empty.context':
    '이 모델의 컨텍스트는 현재 {count} 토큰입니다. 컨텍스트가 클수록 에이전트가 더 잘 작동합니다.',
  'agent.empty.raise': '{count} 사용',
  'agent.sentTo': '이 모델은 {place}에서 실행되며, 폴더에서 읽은 내용은 그곳으로 전송됩니다.',
  'agent.placeholder': '맡길 작업을 입력하세요',
  'agent.contextHint':
    '{limit} 토큰 중 {used} 토큰 사용 중. 채팅이 컨텍스트를 넘어서면 앞부분이 요약됩니다.',
  'agent.step.read': '읽기',
  'agent.step.list': '목록',
  'agent.step.search': '검색',
  'agent.step.write': '쓰기',
  'agent.step.edit': '편집',
  'agent.step.move': '이동',
  'agent.step.delete': '삭제',
  'agent.step.folder': '새 폴더',
  'agent.step.sum': '계산',
  'agent.step.command': '실행',
  'agent.status.preparing': '작성 중',
  'agent.status.asking': '확인 대기 중',
  'agent.status.running': '실행 중',
  'agent.status.done': '완료',
  'agent.status.failed': '실패',
  'agent.status.refused': '허용되지 않음',
  'agent.status.stopped': '중지됨',
  'agent.step.noOutput': '출력 없음',
  'agent.step.notShown': '텍스트가 아니거나 너무 커서 내용을 표시하지 않습니다.',
  'agent.writing': '다음 단계 작성 중, {count} 토큰',
  'agent.compacted': '공간을 확보하기 위해 이 채팅의 앞부분을 요약했습니다.',
  'agent.ask.change': '이 변경을 허용할까요?',
  'agent.ask.command': '이 명령을 실행할까요?',
  'agent.ask.connector': '{connector} 커넥터를 사용할까요?',
  'agent.ask.reachFolder': '이 폴더의 파일만 변경할 수 있으며, 인터넷에는 접속할 수 없습니다.',
  'agent.ask.reachInternet': '인터넷을 사용하며, 이 폴더의 파일만 변경할 수 있습니다.',
  'agent.ask.reachAll': '이 컴퓨터에서 사용자가 접근할 수 있는 모든 것에 접근할 수 있습니다.',
  'agent.ask.gitHook':
    'Git은 커밋할 때처럼 이 파일을 스스로 실행합니다. 이 파일이 무엇을 하는지 아는 경우에만 허용하세요.',
  'agent.ask.allow': '허용',
  'agent.ask.always': '이 채팅에서 항상 허용',
  'agent.ask.alwaysChanges': '앞으로 이 채팅에서 이 폴더의 모든 파일 변경을 허용합니다',
  'agent.ask.alwaysCommands':
    '앞으로 이 채팅에서 접근 범위가 이 명령을 넘지 않는 모든 명령을 허용합니다',
  'agent.ask.alwaysThis': '앞으로 이 채팅에서 이것과 똑같은 작업만 허용합니다',
  'agent.ask.alwaysTool': '앞으로 이 채팅에서 무엇을 요청받든 이 도구를 허용합니다',
  'agent.ask.no': '허용 안 함',
  'agent.changed': '변경된 파일: {count}개',
  'agent.undo': '되돌리기',
  'agent.undone': '변경 사항을 되돌렸습니다',
  'agent.undoSkipped': '이후에 다시 변경되어 그대로 둔 파일: {files}',
  'agent.replaced.trash': '이전에 있던 내용은 휴지통에 있습니다: {name}',
  'agent.replaced.recycleBin': '이전에 있던 내용은 휴지통에 있습니다: {name}',
  'agent.replaced.folder': '이전에 있던 내용은 이제 {name} 폴더에 있습니다',
  'agent.undoPartial': '일부 파일은 사본을 보관할 수 없어 모든 변경을 되돌릴 수는 없습니다.',
  'agent.undoFirst': '먼저 이 답변이 변경한 내용을 되돌리거나, 새 메시지를 작성하세요.',
  'agent.notify.asking': '에이전트가 허용을 기다리고 있습니다',
  'agent.notify.done': '에이전트가 작업을 마쳤습니다',
  'agent.error.folderTooWide':
    '이 폴더에는 시스템 파일이나 키, 또는 사용자의 모든 파일이 들어 있어 에이전트가 작업할 수 없습니다. 에이전트에게 필요한 것만 있는 폴더를 선택하세요.',
  'agent.error.folderGone': '이 폴더는 더 이상 존재하지 않습니다: {folder}',
  'agent.error.busy': '에이전트가 이 채팅에서 아직 작업 중입니다.',
  'agent.error.nothingToUndo': '더 이상 되돌릴 내용이 없습니다.',
  'agent.undoneFolder': '되돌린 변경 사항 {time}',
  'agent.error.ended': '에이전트가 예기치 않게 중지되었습니다. 계속하려면 메시지를 보내세요.',
  'dialog.chooseAgentFolder.title': '에이전트가 작업할 폴더 선택',
  'dialog.startProgram.title': '에이전트를 위해 이 프로그램을 시작할까요?',
  'dialog.startProgram.body':
    '에이전트가 작업할 때마다 시작되며, 사용자가 이 컴퓨터에서 할 수 있는 모든 일을 할 수 있습니다. 어떤 프로그램인지 아는 경우에만 계속하세요.',
  'dialog.startProgram.button': '시작',
  'connectors.title': '커넥터',
  'connectors.hint':
    '메모, 캘린더, 코드 저장소처럼 에이전트가 쓸 수 있는 도구를 늘려 주는 서비스와 프로그램입니다. MCP(Model Context Protocol)를 지원하면 무엇이든 사용할 수 있습니다.',
  'connectors.add': '추가…',
  'connectors.tools': '도구: {count}개',
  'connectors.connecting': '연결 중…',
  'connectors.needsSignIn': '로그인이 필요합니다.',
  'connectors.signIn': '로그인…',
  'connectors.finishInBrowser': '브라우저에서 로그인을 완료하세요.',
  'connectors.check': '다시 확인',
  'connectors.edit': '{name} 편집',
  'connectors.remove': '제거',
  'connectors.addTitle': '커넥터 추가',
  'connectors.editTitle': '커넥터 편집',
  'connectors.name': '이름',
  'connectors.kind': '종류',
  'connectors.web': '웹 서비스',
  'connectors.program': '이 컴퓨터의 프로그램',
  'connectors.address': '주소',
  'connectors.command': '명령',
  'connectors.commandHint': '터미널에 입력하는 그대로 입력하세요.',
  'connectors.keys': '키',
  'connectors.keysHintWeb':
    '서비스에서 요구하는 경우에만 입력하세요. 헤더로 전송됩니다. 자체 로그인이 있는 서비스는 대신 브라우저에서 열립니다. 키는 암호화하여 보관합니다.',
  'connectors.keysHintProgram':
    '프로그램에서 요구하는 경우에만 입력하세요. 환경 변수로 프로그램에 전달됩니다. 키는 암호화하여 보관합니다.',
  'connectors.addKey': '키 추가',
  'connectors.keyName': '키 이름',
  'connectors.keyValue': '값',
  'connectors.keySaved': '저장됨',
  'connectors.removeKey': '{name} 제거',
  'connectors.trustWeb':
    '에이전트는 읽은 내용을 이 서비스로 보낼 수 있습니다. 신뢰하는 서비스만 추가하세요.',
  'connectors.trustProgram':
    '이 프로그램은 사용자가 이 컴퓨터에서 할 수 있는 모든 일을 할 수 있습니다. 신뢰하는 프로그램만 추가하세요.',
  'connectors.save': '저장',
  'connectors.error.name': '커넥터 이름을 입력하세요.',
  'connectors.error.address': 'https://로 시작하는 전체 주소를 입력하세요.',
  'connectors.error.program': '프로그램을 시작하는 명령을 입력하세요.',
  'connectors.error.secret':
    '‘{name}’ 키를 사용할 수 없습니다. 이름과 값에 공백이나 줄바꿈이 있는지 확인하세요.',
  'connectors.error.timeout': '제한 시간 안에 응답하지 않았습니다.',
}
