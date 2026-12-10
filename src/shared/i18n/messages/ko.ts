import type { Messages } from '..'

/** Korean. */
export const ko: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': '아직 이 컴퓨터를 지원하지 않습니다',
  'unsupported.body':
    'MonstarX Studio는 MLX로 모델을 실행하므로 Apple Silicon이 탑재된 Mac이 필요합니다. llama.cpp를 통한 Windows 지원도 준비 중입니다.',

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
  'topBar.modelLoading': '{model} 로드 중',
  'topBar.modelFailed': '{model} 로드 실패',
  'topBar.noModel': '로드된 모델 없음',

  // The open chat, around its messages.
  'conversation.emptyTitle': '언제든 시작하세요',
  'conversation.emptyBody': '{model} 모델이 로드되었으며, 전부 이 컴퓨터에서 실행됩니다.',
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

  // Choosing a model: picking a folder.
  'chooser.title': '모델 선택',
  'chooser.intro':
    '이 컴퓨터에 있는 MLX 모델의 폴더를 선택하세요. 로드하기 전에 어댑터를 추가할 수 있습니다.',
  'chooser.chooseFolder': '모델 폴더 선택',
  'chooser.loadedNow': '현재 로드됨',
  'chooser.inMemory': '메모리 {size} 사용 중',
  'chooser.unload': '언로드',
  'chooser.recent': '최근 사용',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': '모든 모델',
  'modelReview.showInFolder': '폴더에서 보기',
  'modelReview.format': '형식',
  'modelReview.architecture': '아키텍처',
  'modelReview.size': '크기',
  'modelReview.fits': '메모리 충분',
  'modelReview.tightFit': '메모리 빠듯함',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': '메모리에 {size} 로드 중',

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
  'modelPanel.thinking': '생각',
  'modelPanel.thinkingHint':
    '모델이 답변하기 전에 추론하게 합니다. 더 느리지만 결과가 더 좋은 경우가 많습니다.',
  'modelPanel.thinkingOn': '켬',
  'modelPanel.thinkingOff': '끔',
  'modelPanel.context': '컨텍스트',
  'modelPanel.contextHint':
    '모델이 한 번에 볼 수 있는 채팅의 양입니다. 클수록 메모리를 더 많이 사용합니다.',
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
  'engineSetup.stepTools': '설치 프로그램 다운로드',
  'engineSetup.stepPython': 'Python 설치',
  'engineSetup.stepEngine': 'MLX 엔진 설치',
  'engineSetup.stepVerify': '작동 확인',

  // Settings.
  'settings.title': '설정',
  'settings.appearance': '화면 모드',
  'settings.themeSystem': '시스템',
  'settings.themeLight': '라이트',
  'settings.themeDark': '다크',
  'settings.apiPort': '로컬 API 포트',
  'settings.apiPortHint':
    '다른 앱은 {url}에서 로드된 모델에 접근할 수 있습니다. 변경 사항은 다음에 모델을 로드할 때 적용됩니다.',
  'settings.engine': '엔진',
  'settings.engineManaged': '앱이 설치하고 관리합니다.',
  'settings.engineCustom': '사용자 환경: {path}',
  'settings.engineInstalling': '설치 중…',
  'settings.engineMissing': '아직 설치되지 않았습니다.',
  'settings.engineSetUp': '엔진 설치',
  'settings.engineReinstall': '다시 설치',
  'settings.engineUseBuiltIn': '내장 엔진 사용',
  'settings.engineUseOwnPython': '내 Python 사용',
  'settings.engineChooseAnotherPython': '다른 Python 선택',
  'settings.updates': '업데이트',
  'settings.updatesDisabled': '앱을 소스에서 실행하는 동안에는 꺼져 있습니다.',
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
  'about.responsibility':
    '실험 및 연구 목적으로만 제작되었습니다. 실행하는 모델과 그 모델로 하는 일에 대한 책임은 사용자에게 있습니다.',
  'about.readDisclaimer': '면책 조항 읽기',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    '실험 및 연구 전용입니다. 실행하는 모델에 대한 책임은 사용자에게 있습니다.',
  'disclaimerNote.link': '면책 조항',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': '코드 복사',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'GGUF 모델은 아직 지원되지 않습니다.',
  'model.issue.gguf.hint':
    'llama.cpp를 통한 GGUF 지원이 예정되어 있습니다. 지금은 MLX 모델을 선택하세요.',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': '이 앱에서 선택한 폴더가 아닙니다.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Python 인터프리터 선택',
  'dialog.choosePython.message': 'mlx-lm이 설치된 환경의 python 파일을 선택하세요.',
  'dialog.choosePython.button': '이 Python 사용',
  'dialog.chooseModel.title': '모델 폴더 선택',
  'dialog.chooseModel.button': '모델 선택',
  'dialog.chooseAdapter.title': '어댑터 폴더 선택',
  'dialog.chooseAdapter.button': '어댑터 선택',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': '최소',
  'reasoning.effort.low': '낮음',
  'reasoning.effort.medium': '중간',
  'reasoning.effort.high': '높음',
  'reasoning.effort.xhigh': '매우 높음',
  'reasoning.effort.max': '최대',
}
