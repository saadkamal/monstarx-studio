import type { Messages } from '..'

/** Japanese. */
export const ja: Messages = {
  'router.review': 'もう一方のモデルにレビューを依頼',
  'router.reviewPrompt':
    'この回答をレビューしてください。誤りがあれば指摘し、改善案を示してください。',
  'router.needKey': 'OpenRouter の API キーを接続',
  'router.getKey': 'API キーを取得',
  'router.notice':
    'メッセージと添付ファイルは OpenRouter とモデル提供元に送信されます。ご利用の OpenRouter の料金が適用されます。',
  'router.search': 'モデル名または提供元で検索',
  'router.free': '無料',
  'router.noMatches': '条件に一致するモデルがありません。',
  'router.compare': 'ローカルモデルと比較',
  'router.chooseLocal': '比較するにはローカルモデルを読み込んでください。',
  'router.loadLocal': '比較を再開するには {model} を読み込んでください。',
  'router.pairedHint':
    '両方のモデルが同じメッセージに回答します。次の質問では、それぞれに自身の過去の回答だけが表示されます。',
  'router.follow': 'このモデルで続ける',
  'router.context': 'コンテキスト {count} トークン',
  'router.rates': '100万トークンあたり入力 {input} · 出力 {output}',
  'router.catalogError': 'OpenRouter からモデル一覧を取得できませんでした。',
  'router.keyStorage': 'このコンピューターではキーを安全に保存できません。',
  'router.unavailable': 'このキーでは現在このモデルを利用できません。',
  'router.interrupted': '提供元で応答が中断されました。',

  // The step every new user sees once, before anything else.
  'welcome.title': 'ご利用の前に',
  'welcome.intro':
    'MonstarX Studioは、お使いのコンピュータ上でAIモデルを実行します。はじめに以下をお読みください。',
  'welcome.pointResearch': '本ソフトウェアは、実験および研究のみを目的として作られています。',
  'welcome.pointResponsibility':
    '本ソフトウェアにモデルは含まれていません。読み込むモデルはご自身で選択し、実行するモデルとその出力の利用については、ご自身が責任を負います。',
  'welcome.pointAbliterated':
    '「abliterated」や「uncensored」（無検閲）と呼ばれることの多い一部のモデルは、安全のための動作が取り除かれています。そのようなモデルを実行する場合は、すべて自己責任となります。',
  'welcome.pointLiability':
    '本ソフトウェアは現状のまま提供され、いかなる保証もありません。本ソフトウェアがどのように使用されても、当方は一切の責任を負いません。',
  'welcome.acceptance': '続けると、免責事項の全文に同意したことになります。',
  'welcome.readDisclaimer': '免責事項の全文を読む',
  'welcome.backToSummary': '要約に戻る',
  'welcome.englishOnly': '免責事項の全文は英語です。',
  'welcome.accept': '理解しました',
  'welcome.quit': '終了',
  'welcomeStore.title': 'MonstarX Studioへようこそ',
  'welcomeStore.intro': 'お使いのコンピュータで直接動く、パワフルなAIモデル。',
  'welcomeStore.pointOffline':
    'オフラインでも使える。飛行機でも電車でも、どこにいても。モデルがお使いのコンピュータにあれば、インターネット接続は必要ありません。',
  'welcomeStore.pointFree': 'ローカルチャットは無料で、アカウントもトークン料金も不要です。',
  'welcomeStore.pointPrivate':
    'ローカルチャットのメッセージとファイルはこのコンピューター内に保存されます。',
  'welcomeStore.pointCareful':
    'どのAIもそうであるように、モデルも間違えることがあります。重要な情報は確認するようにしてください。気になる応答は、アプリから報告できます。',
  'welcomeStore.start': 'はじめる',

  // The language list.
  'language.label': '言語',
  'language.choose': '言語を選択',
  'language.search': '言語を検索',
  'language.system': 'このデバイスと同じ',
  'language.systemDetail': '現在: {language}',
  'language.noMatch': '「{query}」に一致する言語はありません。',

  // Small controls used everywhere.
  'common.close': '閉じる',
  'common.cancel': 'キャンセル',
  'common.copy': 'コピー',
  'common.copied': 'コピーしました',
  'common.copyDetails': '詳細をコピー',
  'common.memoryInUse': '{size}のメモリを使用中',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'このコンピュータにはまだ対応していません',
  'unsupported.body':
    'MonstarX Studioは、Appleシリコン搭載のMacではMLXで、Windowsではllama.cppでモデルを実行します。このコンピュータではモデルを実行できません。',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'チャット',
  'sidebar.show': 'サイドバーを表示',
  'sidebar.hide': 'サイドバーを非表示',
  'sidebar.newChat': '新規チャット',
  'sidebar.empty': 'チャットはここに表示されます。',
  'sidebar.groupToday': '今日',
  'sidebar.groupYesterday': '昨日',
  'sidebar.groupPrevious7Days': '過去7日間',
  'sidebar.groupPrevious30Days': '過去30日間',
  'sidebar.groupOlder': 'それ以前',
  'sidebar.untitledChat': '新規チャット',
  'sidebar.deleteChat': 'チャットを削除',
  'sidebar.confirmDelete': '削除',
  'sidebar.models': 'モデル',
  'sidebar.settings': '設定',
  'sidebar.updateAvailable': 'アップデートがあります',
  'sidebar.updateReady': 'アップデートの準備完了',
  'sidebar.updateVersion': 'バージョン{version}',
  'sidebar.updateDownload': 'ダウンロード',
  'sidebar.updateRestart': '再起動',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'モデル設定を表示',
  'topBar.hideModelSettings': 'モデル設定を非表示',
  'topBar.modelReady': '{model} · 準備完了 · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · 準備完了 · {host}上',
  'topBar.modelLoading': '{model}を読み込み中',
  'topBar.modelFailed': '{model}を読み込めませんでした',
  'topBar.noModel': 'モデルが読み込まれていません',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'いつでもどうぞ',
  'conversation.emptyBody': '{model}が読み込まれ、すべてこのコンピュータ上で動作します。',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model}は{host}上で動作します。メッセージはネットワーク経由でそのコンピュータに送信されます。',
  'conversation.emptyBodyWithAdapter':
    '{adapter}を適用した{model}が読み込まれ、すべてこのコンピュータ上で動作します。',
  'conversation.scrollToLatest': '最新のメッセージへスクロール',
  'conversation.loadingModel': '{model}を読み込み中…',
  'conversation.showLoading': '表示',
  'conversation.noModel': 'このチャットを続けるには、モデルを読み込んでください。',
  'conversation.chooseModel': 'モデルを選択',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': '編集して再送信',
  'message.editField': 'メッセージを編集',
  'message.sendEdit': '送信',
  'message.retry': '再試行',
  'report.open': 'この応答を報告',
  'report.title': 'この応答を報告',
  'report.intro':
    '応答が有害または不快な場合は、お知らせください。メールアプリが開いて{email}宛ての報告が作成されますが、ご自身で送信するまで何も送信されません。',
  'report.contents':
    '報告には、応答、モデル名、アプリのバージョンが含まれます。ご自身のメッセージは含まれないため、役立つ場合は追加してください。',
  'report.prompt': 'この応答のどこに問題がありましたか？',
  'report.send': 'メールアプリを開く',
  'report.copy': '報告をコピー',
  'message.waiting': 'モデルの応答を待っています',
  'message.reading': '会話を読み取り中（{processed}/{total}トークン）',
  'message.thinking': '思考中',
  'message.thinkingFor': '思考中 {duration}',
  'message.thoughts': '思考内容',
  'message.thoughtFor': '思考時間 {duration}',
  'message.stopped': '停止しました',
  'message.lengthLimit': '応答の長さの上限に達しました',
  'message.continue': '続ける',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'さらに長い応答が必要な場合は、モデルパネルの「{setting}」を上げてください。',
  'message.speed': '{rate}トークン/秒',
  'message.timeToFirstToken': '最初のトークンまで {duration}',
  'message.replyTokens': '{count}トークン',
  'message.promptTokens': 'プロンプト: {prompt}トークン（うち{cached}は前のターンから再利用）',

  // The composer: where messages are written.
  'composer.label': 'メッセージ',
  'composer.placeholder': '何でも聞いてください',
  'composer.send': '送信',
  'composer.stop': '停止（Esc）',
  'composer.busyElsewhere': '別のチャットがまだ応答を受信中です',
  'composer.modelHint': '{model}。クリックするとモデル設定を表示します。',
  'composer.modelHintWithAdapter':
    '{model}（{adapter}アダプタ適用）。クリックするとモデル設定を表示します。',
  'composer.thinking': '思考',
  'composer.thinkingOff': '思考オフ',
  'composer.thinkingEffort': '思考 · {effort}',
  'composer.thinkingHint': '応答の前にモデルに思考させます',
  'composer.thinkingChoiceOff': 'オフ',
  'composer.contextHint':
    '{limit}トークン中{used}トークンを使用中。チャットがコンテキストに収まらなくなると、最も古いメッセージから除外されます。',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': '添付ファイルは約{count}トークンを使用します。',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'ファイルを添付',
  'composer.dropFiles': 'ファイルをドロップして添付',
  'composer.removeFile': '{name}を取り除く',
  'composer.readingFile': '読み取り中…',
  'composer.dismissProblems': '閉じる',
  'composer.imagesNotRead':
    'このモデルは画像を読み取れません。メッセージを送信するには、画像を取り除いてください。',
  // {count} is short, such as "12k".
  'attachment.tokens': '約{count}トークン',
  'attachment.viewImage': '{name}を表示',
  'attachment.viewText': '{name}から読み取ったテキストを表示',
  'attachment.textNote': 'これは、モデルがこのファイルから読み取るテキストです。',
  'attachment.problem.unsupported':
    '{name}は添付できません。添付できるのは、テキストファイル、コードファイル、PDF、Word、Excel、PowerPoint、OpenDocumentのファイル、および画像です。',
  'attachment.problem.convertFirst':
    '{name}は古い形式またはAppleの形式です。添付するには、PDFか、新しい形式のWord、Excel、PowerPointファイルとして保存してください。',
  'attachment.problem.imageFormat':
    '{name}は、ここでは読み取れない画像形式です。代わりにPNG、JPEG、WebP、GIFのいずれかを添付してください。',
  'attachment.problem.imagesUnsupported': '{name}は画像ですが、このモデルは画像を読み取れません。',
  'attachment.problem.tooLarge': '{name}はサイズが大きすぎるため添付できません。',
  'attachment.problem.tooLong': '{name}のテキストは、モデルが一度に読み取れる量を超えています。',
  'attachment.problem.noText':
    '{name}には読み取れるテキストがありません。スキャンした文書には、ページの画像しか含まれていません。',
  'attachment.problem.locked':
    '{name}はパスワードで保護されています。添付するには、パスワードなしでコピーを保存してください。',
  'attachment.problem.unreadable':
    '{name}を読み取れませんでした。ファイルが破損している可能性があります。',
  'attachment.problem.tooMany': '1つのメッセージに添付できるファイルは{count}個までです。',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': '挨拶をして、短い一文で自己紹介してください。',

  // Choosing a model: picking a folder.
  'chooser.title': 'モデルを選択',
  'chooser.intro':
    '下の一覧からモデルをダウンロードするか、このコンピュータにあるMLXモデルのフォルダを開いてください。読み込む前にアダプタを追加できます。',
  'chooser.chooseFolder': 'モデルフォルダを選択',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    '下の一覧からモデルをダウンロードするか、このコンピュータにあるGGUFモデルファイルを開いてください。読み込む前にアダプタを追加できます。',
  'chooser.chooseFile': 'GGUFファイルを選択',
  'chooser.loadedNow': '読み込み済み',
  'chooser.inMemory': 'メモリ使用量 {size}',
  'chooser.unload': 'アンロード',
  'chooser.connect': 'サーバに接続',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': '{host}上で実行中',
  'chooser.disconnect': '接続解除',

  // Connecting to a model on another computer.
  'connect.title': 'サーバに接続',
  'connect.intro':
    '別のコンピュータで動作しているモデルとチャットできます。接続先には、モデルを共有している別のMonstarX Studio、LM Studio、Ollama、またはOpenAI互換APIを備えた任意のサーバを使用できます。',
  'connect.found': 'このネットワーク上のサーバ',
  'connect.search': 'ネットワークを検索',
  'connect.searching': '検索中…',
  'connect.looking': '検索中…',
  'connect.nothingFound':
    'まだ見つかっていません。モデルを共有しているMonstarX Studioは、ここに自動的に表示されます。ほかのコンピュータのLM StudioやOllamaを見つけるには、ネットワークを検索してください。',
  'connect.thisComputer': 'このコンピュータ',
  'connect.address': 'アドレス',
  'connect.addressPlaceholder': '192.168.1.20 または studio.local:8090',
  'connect.key': 'アクセスキー',
  'connect.keyPlaceholder': 'サーバに設定されている場合',
  'connect.connect': '接続',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'サーバ一覧',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{host}上の{server}',
  'connect.use': '使用',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'OpenAI互換サーバ',

  'connections.title': 'このネットワークで共有中',
  'connections.none': '接続中のコンピュータはありません',
  'connections.one': '1台のコンピュータが接続中',
  'connections.many': '{count}台のコンピュータが接続中',
  'connections.replying': '応答を作成中',
  'connections.present': '接続中',
  'connections.activeNow': '現在アクティブ',
  'connections.lastSeen': '最終リクエスト: {time}',
  'connections.computerReplying': '{computer}（応答を作成中）',
  'connections.hint':
    'ほかのコンピュータは、このアドレスと「設定」のアクセスキーを使って接続します。',
  'connections.settings': '共有設定',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'お使いのモデル',
  'chooser.deleteModel': 'モデルを削除',
  'chooser.confirmDelete': '削除',
  'chooser.removeFromList': 'リストから取り除く',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'モデルをダウンロード',
  'download.button': 'ダウンロード',
  'download.open': '開く',
  'download.resume': '再開',
  'download.retry': '再試行',
  'download.cancel': 'ダウンロードをキャンセル',
  // Shown while another download runs first.
  'download.waiting': '待機中',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/秒',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '残り {time}',
  'download.paused': '{percent}で一時停止中',
  'download.showMore': 'このコンピュータのメモリを超えるモデルをさらに{count}件表示',
  'download.showLess': 'メモリを超えるモデルを非表示',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'ダウンロードしたモデルは{folder}に保存されます。',
  'download.changeFolder': '変更',
  'download.changeFolderBusy': '保存先は、ダウンロードが完了してから変更できます。',
  'download.sourceLink': 'Hugging Faceで元のモデルを開く',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': '詳細を表示',
  'download.hideDetails': '詳細を非表示',
  'download.madeBy': '開発元',
  'download.released': '公開日',
  'download.parameters': 'パラメータ数',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}（うちアクティブ{active}）',
  'download.license': 'ライセンス',
  'download.original': '元のモデル',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'ダウンロード元',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': '汎用',
  'download.strength.reasoning': '推論',
  'download.strength.coding': 'コーディング',
  'download.strength.lightweight': '軽量・高速',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'すべてのモデル',
  'modelReview.showInFolder': 'フォルダに表示',
  'modelReview.format': '形式',
  'modelReview.architecture': 'アーキテクチャ',
  'modelReview.size': 'サイズ',
  'modelReview.fits': 'メモリに収まります',
  'modelReview.tightFit': 'メモリにぎりぎり収まります',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': '一部はプロセッサで実行されます',
  'modelReview.tooLarge': 'メモリを超えています',
  'modelReview.context': 'コンテキスト',
  'modelReview.contextValue': '最大{count}トークン',
  'modelReview.supports': '対応機能',
  'modelReview.supportsThinking': '思考',
  'modelReview.supportsImages': '画像',
  'modelReview.supportsTools': 'ツール',
  'modelReview.adapter': 'アダプタ',
  'modelReview.noAdapter': 'なし',
  'modelReview.addAdapter': 'アダプタを追加',
  'modelReview.removeAdapter': '取り除く',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind}（ランク{rank}）',
  'modelReview.adapterRank': 'アダプタ（ランク{rank}）',
  'modelReview.adapterLayers': '{count}レイヤー',
  'modelReview.load': 'モデルを読み込む',
  'modelReview.tryAgain': '再試行',
  'modelReview.engineSetup':
    'このモデルは新しいバージョンのエンジンで動作します。このバージョンは、モデルを初めて読み込むときにインストールされます。数分かかりますが、この作業は一度だけです。',

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size}をメモリに読み込み中',
  'modelLoading.engineSetup': 'このモデルに必要なバージョンのエンジンをインストール中',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': '不明',
  'modelFormat.fullPrecision': 'フル精度',
  'modelFormat.bits': '{bits}ビット',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}ビット（一部のレイヤーは{others}）',

  // The panel beside the chat.
  'modelPanel.label': 'モデル設定',
  'modelPanel.empty': 'モデルを読み込むと、ここに設定が表示されます。',
  'modelPanel.chooseModel': 'モデルを選択',
  'modelPanel.adapterOn': 'アダプタ有効',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': '読み込み時間 {time}',
  'modelPanel.changeModel': 'モデルを変更',
  'modelPanel.unload': 'アンロード',
  'modelPanel.disconnect': '接続解除',
  'modelPanel.thinking': '思考',
  'modelPanel.thinkingHint':
    '応答の前にモデルに推論させます。時間はかかりますが、多くの場合、結果が良くなります。',
  'modelPanel.thinkingOn': 'オン',
  'memorySaver.label': 'メモリ節約',
  'memorySaver.compact': '小さいバッチ',
  'memorySaver.compactHint':
    'バッチを小さくすると一時メモリの使用量が減ります。モデル全体は読み込まれたままで、応答に時間がかかる場合があります。',
  'memorySaver.hint':
    'SSD を使い、モデルのメモリ使用量をこの大きさに抑えます。モデルは同じですが、応答は遅くなります。メモリを増やすほど速くなります。',
  'memorySaver.imagesHint': '画像には 10 GB が必要です。',
  'memorySaver.draftHint': '初回に {size} をダウンロードします。',
  'memorySaver.dense':
    '5 GB、10 GB、15 GB の設定には、単語ごとに重みの一部だけを使う混合エキスパート（MoE）モデルが必要です。',
  'memorySaver.incompatible':
    '5 GB、10 GB、15 GB の設定には、アダプターを外した対応 MLX モデルが必要です。',
  'memorySaver.draft': 'ドラフトモデルを準備中…',
  'modelPanel.thinkingOff': 'オフ',
  'modelPanel.context': 'コンテキスト',
  'modelPanel.contextHint':
    'モデルが一度に参照できるチャットの量です。大きくするほどメモリを多く使います。',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'モデルは{loaded}トークンで読み込まれています。より長いコンテキストを使うには、再読み込みしてください。',
  'modelPanel.reload': '再読み込み',
  'modelPanel.contextHintMemory':
    'モデルが一度に参照できるチャットの量です。各サイズには、その長さのチャットが使うメモリを表示しています。',
  'modelPanel.contextHintOver':
    'この長さのチャットには約{needed}が必要ですが、モデルを読み込んだ状態でこのコンピュータに残っているのは約{spare}です。長いチャットは遅くなるか、停止します。',
  'modelPanel.tokens': '{count}トークン',
  'modelPanel.overMemory': '{size}（メモリ超過）',
  'modelPanel.replyLength': '応答の長さ',
  'modelPanel.replyLengthHint': '1回の応答の最大の長さです（思考を含む）。',
  'modelPanel.thinkingLimit': '思考の上限',
  'modelPanel.thinkingLimitNone': '上限なし',
  'modelPanel.thinkingLimitHint':
    '思考は{limit}トークンで打ち切られ、応答のうち少なくとも{answer}トークンが回答用に残ります。',
  'modelPanel.thinkingLimitHintNone':
    '思考が応答全体を使い切ることもあります。回答の分を残すには、上限を設定してください。',
  'modelPanel.systemPrompt': 'システムプロンプト',
  'modelPanel.systemPromptHint': 'すべてのチャットでモデルが従う指示です。',
  'modelPanel.systemPromptPlaceholder': 'なし',
  'modelPanel.more': 'その他',
  'modelPanel.temperature': '温度',
  'modelPanel.temperatureHint': '高いほど多様に、低いほど予測しやすくなります。',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': '単語の選択肢を可能性の高いものに限定します。1にするとオフになります。',
  'modelPanel.reset': 'モデルのデフォルトに戻す',
  'modelPanel.localApi': 'ローカルAPI',
  'modelPanel.localApiIntro':
    'このモデルが読み込まれている間、OpenAI APIに対応したアプリから利用できます。',
  'modelPanel.server': 'サーバ',
  'modelPanel.serverIntro':
    'このモデルは別のコンピュータで動作しています。メッセージとファイルは、ネットワーク経由でそのコンピュータに送信されます。',
  'modelPanel.apiAddress': 'アドレス',
  'modelPanel.copyApiAddress': 'アドレスをコピー',
  'modelPanel.apiModel': 'モデル',
  'modelPanel.copyApiModel': 'モデル名をコピー',
  'modelPanel.fallbackPort':
    'ポート{preferred}が使用中だったため、今回はポート{port}でモデルを提供しています。',
  'modelPanel.engineLog': 'エンジンログ',
  'modelPanel.engineLogLoading': '読み込み中…',
  'modelPanel.engineLogEmpty': 'まだ何もありません。',
  'modelPanel.engineLogRefresh': '更新',
  'modelPanel.engineLogCopy': 'ログをコピー',

  // Installing the engine that runs models.
  'engineSetup.title': 'エンジンのセットアップ',
  'engineSetup.intro':
    'MonstarX StudioはMLXでモデルを実行します。セットアップでは、Pythonとエンジンをアプリ専用のフォルダにダウンロードします。このコンピュータのほかの部分は一切変更されません。',
  'engineSetup.start': 'エンジンをセットアップ',
  'engineSetup.tryAgain': '再試行',
  'engineSetup.useOwnPython': '自分のPython環境を使用',
  'engineSetup.installingTitle': 'エンジンをセットアップ中',
  'engineSetup.installingIntro': '数分かかります。この作業は一度だけです。',
  'engineSetup.installingIntroShipped': '少し時間がかかります。この作業は初回のみです。',
  'engineSetup.stepTools': 'インストーラをダウンロード',
  'engineSetup.stepPython': 'Pythonをインストール',
  'engineSetup.stepEngine': 'MLXエンジンをインストール',
  'engineSetup.stepVerify': '動作を確認',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studioはllama.cppでモデルを実行します。セットアップでは、このコンピュータのグラフィックスカードに合ったビルドをアプリ専用のフォルダにダウンロードします。このコンピュータのほかの部分は一切変更されません。',
  'engineSetup.installingIntroLlama': '1、2分かかります。この作業は一度だけです。',
  'engineSetup.stepDownload': 'llama.cppをダウンロード',
  'engineSetup.stepGraphics': 'グラフィックスカードを確認',

  // Settings.
  'settings.title': '設定',
  'settings.appearance': '外観',
  'settings.themeSystem': 'システム',
  'settings.themeLight': 'ライト',
  'settings.themeDark': 'ダーク',
  'settings.apiPort': 'ローカルAPIのポート',
  'settings.apiPortHint':
    'ほかのアプリは、読み込まれたモデルに{url}でアクセスできます。変更は、次回モデルを読み込むときに適用されます。',
  'settings.share': 'このネットワークで共有',
  'settings.shareHint':
    'このネットワーク上のほかのコンピュータが、アクセスキーを使って、このコンピュータで読み込んでいるモデルとチャットできるようにします。macOSから、MonstarX Studioへの受信接続を許可するかどうかを一度だけ確認される場合があります。',
  'settings.shareAddress': 'アドレス',
  'settings.shareKey': 'アクセスキー',
  'settings.shareNewKey': '新しいキーを作成',
  'settings.shareKeyHint':
    '相手のコンピュータのMonstarX Studio、またはOpenAI APIを使用する任意のアプリに、このアドレスとキーを入力してください。新しいキーを作成すると、古いキーを使っていたコンピュータはすべて接続できなくなります。',
  'settings.shareConnected': '接続中',
  'settings.engine': 'エンジン',
  'settings.engineManaged': 'アプリがインストールして管理しています。',
  'settings.engineShipped': 'アプリに内蔵されています。',
  'settings.engineCustom': 'お使いの環境: {path}',
  'settings.engineInstalling': 'インストール中…',
  'settings.engineMissing': 'まだインストールされていません。',
  'settings.engineSetUp': 'エンジンをセットアップ',
  'settings.engineReinstall': '再インストール',
  'settings.engineUseBuiltIn': '内蔵エンジンを使用',
  'settings.engineUseOwnPython': '自分のPythonを使用',
  'settings.engineChooseAnotherPython': '別のPythonを選択',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor':
    'グラフィックスカードが見つかりません。モデルはプロセッサで実行されます。',
  'settings.engineProcessorChosen':
    '下の「グラフィックス」の設定により、モデルはプロセッサで実行されます。',
  'settings.engineCheckAgain': 'もう一度確認',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'グラフィックス',
  'settings.graphicsHint':
    'llama.cppには、グラフィックスカードの種類ごとにビルドがあります。「自動」では、このコンピュータで使える最も高速なビルドが選ばれます。変更すると、そのビルドがダウンロードされます。',
  'settings.graphicsHintShipped':
    '「自動」では、グラフィックスカードがあればモデルをそこで実行します。「プロセッサのみ」では、グラフィックスカードを使いません。',
  'settings.graphicsAuto': '自動',
  'settings.graphicsCpu': 'プロセッサのみ',
  'settings.modelsFolder': 'モデルの保存先',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'ダウンロードしたモデルは{folder}に保存されます。',
  'settings.greeting': 'モデルの読み込み時に挨拶する',
  'settings.greetingHint':
    '読み込みが終わると、モデルが挨拶します。同時にウォームアップも済むため、最初のメッセージにもすぐに応答します。',
  'settings.updates': 'アップデート',
  'settings.updatesDisabled': 'アプリをソースから実行している間はオフになります。',
  'settings.updatesAppStore': 'MonstarX Studio は App Store で最新の状態に保たれます。',
  'settings.updatesMicrosoftStore': 'MonstarX Studio は Microsoft Store で最新の状態に保たれます。',
  'settings.updatesLatest': 'お使いのバージョンは最新です。',
  'settings.updatesNotChecked': 'まだ確認していません。',
  'settings.updatesChecking': '確認中…',
  'settings.updatesAvailable': 'バージョン{version}をダウンロードできます。',
  'settings.updatesDownloading': 'バージョン{version}をダウンロード中（{percent}%）',
  'settings.updatesReady':
    'バージョン{version}の準備ができました。アプリの再起動時にインストールされます。',
  'settings.updatesCheckNow': '今すぐ確認',
  'settings.updatesDownload': 'ダウンロード',
  'settings.updatesRestart': '再起動してアップデート',
  'settings.updatesTryAgain': '再試行',
  'settings.updatesDownloadFromGitHub': 'GitHubからダウンロード',
  'settings.autoUpdate': 'アップデートを自動的に確認',
  'settings.autoUpdateHint': 'アプリの起動時と数時間おきに、GitHubで新しいバージョンを確認します。',
  'settings.advanced': '詳細設定',
  'settings.menuBar': 'メニューバーに表示',
  'settings.menuBarHint':
    'メニューバーから、読み込まれているモデル、使用中のメモリ、接続中のコンピュータを確認したり、モデルをアンロードしたりできます。ウインドウを閉じても、MonstarX Studioはメニューバーで動作し続けます。',
  'settings.tray': 'システムトレイに表示',
  'settings.trayHint':
    'システムトレイから、読み込まれているモデル、使用中のメモリ、接続中のコンピュータを確認したり、モデルをアンロードしたりできます。ウインドウを閉じても、MonstarX Studioはシステムトレイで動作し続けます。',
  'settings.openAtLogin': 'ログイン時に開く',
  'settings.openAtLoginHint': 'このコンピュータにログインすると、MonstarX Studioが起動します。',
  'settings.openAtLoginFromSource': 'インストールしたアプリで利用できます。',
  'settings.openAtLoginApproval':
    '許可を待っています。システム設定の「一般」›「ログイン項目」で、MonstarX Studioをオンにしてください。',
  'settings.openLoginItems': 'ログイン項目を開く',
  'settings.openAtLoginInSystem':
    '設定の「アプリ」›「スタートアップ」でオンにすると、ログイン時にWindowsがMonstarX Studioを起動します。',
  'settings.openStartupApps': 'スタートアップの設定を開く',
  'settings.startInMenuBar': 'メニューバーで起動',
  'settings.startInMenuBarHint':
    'ログイン時に、MonstarX Studioはウインドウを開かずに起動します。必要なときに、メニューバーからウインドウを開いてください。',
  'settings.startInTray': 'システムトレイで起動',
  'settings.startInTrayHint':
    'ログイン時に、MonstarX Studioはウインドウを開かずに起動します。必要なときに、システムトレイからウインドウを開いてください。',
  'settings.startupModel': '起動時にモデルを読み込む',
  'settings.startupModelHint':
    'MonstarX Studioが起動するたびに、このモデルを保存済みの設定で読み込みます。ご自身でも、ほかのアプリやほかのコンピュータからも、すぐに使えます。',
  'settings.startupModelNone': 'なし',
  'settings.about': 'このアプリについて',
  'settings.aboutHint': 'バージョン{version}。無料のオープンソースソフトウェアです。',
  'settings.aboutOpen': '概要と免責事項',

  // About the app and its makers.
  'about.title': 'MonstarX Studioについて',
  'about.pages': 'ページ',
  'about.pageAbout': '概要',
  'about.pageDisclaimer': '免責事項',
  'about.version': 'バージョン{version}',
  'about.summary':
    'コンピュータ上のフォルダからローカルモデルを実行できます。必要に応じてアダプタを追加でき、すっきりしたチャットウインドウとローカルAPIから利用できます。',
  'about.openSource':
    'MonstarX Studioはオープンソースプロジェクトです。{license}ライセンスのもとで、誰でも使用し、コードを読み、変更し、共有できます。',
  'about.author': '作者',
  'about.company': '会社',
  'about.source': 'ソースコード',
  'about.sourceValue': 'オープンソース',
  'about.viewOnGitHub': 'GitHubで表示',
  'about.privacy': 'プライバシー',
  'about.privacyValue': 'データの収集なし',
  'about.privacyPolicy': 'プライバシーポリシー',
  'about.responsibility':
    '実験および研究のみを目的として作られています。実行するモデルとその利用については、ご自身が責任を負います。',
  'about.readDisclaimer': '免責事項を読む',
  'about.responsibilityStore':
    'モデルはお使いのコンピュータ上で動作し、間違えることがあります。実行するモデルはご自身で選択し、その応答をどう使うかについてはご自身が責任を負います。',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    '実験および研究専用です。実行するモデルについては、ご自身が責任を負います。',
  'disclaimerNote.link': '免責事項',
  'disclaimerNote.textStore':
    'モデルは間違えることがあります。重要な情報は確認するようにしてください。',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'コードをコピー',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'このモデルは元の場所にありません。',
  'model.issue.missing.hint': '移動または削除されたか、接続されていないドライブにあります。',
  'model.issue.notAFolder.message': 'これはフォルダではありません。',
  'model.issue.notAFolder.hint': 'モデルファイルが入っているフォルダを選択してください。',
  'model.issue.isAdapter.message': 'このフォルダはモデルではなく、アダプタです。',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'このアダプタの対象モデルを選択してから、「{button}」でこのフォルダを追加してください。',
  'model.issue.noConfig.message': 'このフォルダには読み取れるconfig.jsonがありません。',
  'model.issue.noConfig.hint':
    'モデルフォルダには、重みファイルと同じ場所にconfig.jsonが必要です。',
  'model.issue.unsupportedArchitecture.message':
    'インストールされているエンジンは、まだ「{architecture}」アーキテクチャを実行できません。',
  'model.issue.unsupportedArchitecture.hint':
    '新しいエンジンでは対応している可能性があります。「設定」でアップデートを確認してください。',
  'model.issue.gguf.message': 'GGUFモデルは、まだMacでは実行できません。',
  'model.issue.gguf.hint':
    'Windows版のMonstarX Studioで実行できます。Macでは、MLXモデルを選択してください。',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'これはGGUFモデルではありません。',
  'model.issue.notGguf.hint': '{reason} .ggufファイルを選択してください。',
  'model.issue.chooseGguf.hint': 'モデルの.ggufファイルを選択してください。',
  'model.issue.ggufFolder.message':
    'このフォルダにはGGUFファイルが入っています。代わりに、そのうちの1つを開いてください。',
  'model.issue.ggufIsAdapter.message': 'このファイルはモデルではなく、アダプタです。',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'このアダプタの対象モデルを選択してから、「{button}」でこのファイルを追加してください。',
  'model.issue.ggufIsProjector.message':
    'このファイルはモデル本体ではなく、モデルの画像を扱う部分です。',
  'model.issue.ggufIsProjector.hint':
    'モデル本体の.ggufファイルを選択してください。このファイルは、アプリが同じフォルダ内で見つけて画像の処理に使います。',
  'model.issue.ggufNotFirstPart.message': 'これは、複数のファイルに分割されたモデルの一部です。',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': '最初のファイル（{file}）を選択してください。',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'このモデルの一部（{file}）が見つかりません。',
  'model.issue.ggufPartMissing.hint':
    'このモデルは{parts}個のファイルに分割されています。すべて同じフォルダに置いてください。',
  'model.issue.mlxNeedsMac.message': 'これはMLXモデルで、Macでのみ実行できます。',
  'model.issue.mlxNeedsMac.hint':
    'このモデルのGGUF版をダウンロードし、その.ggufファイルを選択してください。',
  'model.issue.noWeights.message': 'このフォルダにはモデルの重みがありません。',
  'model.issue.noWeights.hint':
    '.safetensorsファイルとconfig.jsonが入っているフォルダを選択してください。',
  'model.issue.pytorch.message': 'これはPyTorchモデルで、MLX用に変換されたものではありません。',
  'model.issue.pytorch.hint':
    'mlx_lm.convertで変換するか、このモデルのMLX版をダウンロードしてください。',
  'model.issue.unreadableWeights.message': '{file}を読み取れませんでした。',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} ダウンロードが完了していない可能性があります。',
  'model.issue.memoryTight.message':
    'このモデルは、このコンピュータのGPUメモリの大部分を必要とします（{size} / {limit}）。',
  'model.issue.memoryTight.hint':
    '読み込む前にほかのアプリを終了し、コンテキストを短くしてください。',
  'model.issue.memoryTooLarge.message':
    'このモデルは、このコンピュータのGPUメモリを超えています（{size} / {limit}）。',
  'model.issue.memoryTooLarge.hint':
    '動作が非常に遅くなるか、読み込みに失敗します。より小さい量子化のモデルのほうが適しています。',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'このモデルは、このコンピュータのメモリの大部分を必要とします（{size} / {limit}）。',
  'model.issue.memoryTooLargeSystem.message':
    'このモデルは、このコンピュータのメモリを超えています（{size} / {limit}）。',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'このモデルは、グラフィックスカードのメモリを超えています（{size} / {limit}）。',
  'model.issue.memoryPartial.hint':
    '一部がプロセッサで実行されるため、動作が遅くなります。より小さい量子化のモデルのほうが高速です。',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'これはPyTorch（PEFT）アダプタで、MLXアダプタではありません。',
  'adapter.issue.pytorch.hint': 'MLXモデルには、mlx-lmで学習または変換したアダプタが必要です。',
  'adapter.issue.notAnAdapter.message': 'このフォルダはMLXアダプタではありません。',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'アダプタフォルダには{weights}と{config}が入っています。',
  'adapter.issue.unreadable': 'アダプタを読み取れませんでした。',
  'adapter.issue.wrongModel.message': 'このアダプタは、{model}とは別のモデル用に作られています。',
  'adapter.issue.wrongModel.hint':
    'このアダプタが変更する{total}レイヤーのうち、{missing}がこのモデルに存在しません。',
  'adapter.issue.notGgufAdapter.message': 'このファイルはGGUFアダプタではありません。',
  'adapter.issue.notGgufAdapter.hint':
    'GGUFモデルには、convert_lora_to_gguf.pyなどでGGUFに変換したLoRAアダプタが必要です。',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'このアダプタは{adapter}アーキテクチャ用ですが、このモデルは{model}です。',
  'adapter.issue.wrongSize.message': 'このアダプタは{model}に適合しません。',
  'adapter.issue.wrongSize.hint':
    'このアダプタが変更する{total}レイヤーのうち、{different}はこのモデルでサイズが異なります。',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'エンジンをインストールできませんでした。',
  'environment.error.installFailed.hint':
    'インターネット接続を確認してから、もう一度お試しください。',
  'environment.error.customPython.message': '選択したPython環境ではMLXモデルを実行できません。',
  'environment.error.customPython.hint':
    'その環境にmlx-lmをインストールするか、「設定」で内蔵エンジンに戻してください。',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'エンジンがまだセットアップされていません。',
  'engine.error.notSetUp.hint':
    'エンジンのセットアップを完了してから、モデルをもう一度読み込んでください。',
  'engine.error.noFreePort':
    'このコンピュータに空いているネットワークポートが見つかりませんでした。',
  'engine.error.portTaken.message':
    'モデルの読み込み中に、別のアプリがポート{port}を使い始めました。',
  'engine.error.portTaken.hint':
    'モデルをもう一度読み込むか、「設定」で別のポートを選択してください。',
  'engine.error.unsupportedArchitecture.message':
    'エンジンは「{architecture}」アーキテクチャを実行できません。',
  'engine.error.unsupportedArchitecture.hint':
    '新しいエンジンでは対応している可能性があります。「設定」でアップデートを確認してください。',
  'engine.error.outOfMemory.message':
    'モデルの読み込み中に、このコンピュータのメモリが不足しました。',
  'engine.error.outOfMemory.hint':
    'ほかのアプリを終了してもう一度試すか、より小さいモデルを使用してください。',
  'engine.error.missingFiles.message': 'モデルフォルダにファイルが不足しています。',
  'engine.error.missingFiles.hint':
    'ダウンロードが完了していることを確認してから、フォルダをもう一度選択してください。',
  'engine.error.unreadableModel.message': 'エンジンはこのモデルを読み取れませんでした。',
  'engine.error.unreadableModel.hint':
    'このエンジンでは扱えない構成で変換されたか、別のエンジンバージョン向けに変換されたモデルです。',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'モデルと同じフォルダにある画像用のファイルが、このモデルに適合しません。',
  'engine.error.projector.hint':
    'フォルダ内のmmprojファイルをこのモデル用のものに置き換えるか、削除して画像なしでモデルを読み込んでください。',
  'engine.error.adapter.message': 'アダプタがこのモデルに適合しません。',
  'engine.error.adapter.hint': 'このモデル用に作られたアダプタを選択してください。',
  'engine.error.loadFailed.message': 'モデルを読み込めませんでした。',
  'engine.error.loadFailed.hint': 'エンジンが報告した内容は、詳細で確認できます。',
  'engine.error.notAnswering.message':
    'エンジンはモデルを読み込みましたが、応答を開始しませんでした。',
  'engine.error.notAnswering.hint':
    'モデルをもう一度読み込んでください。繰り返し起きる場合は、「設定」で別のポートを試してください。',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'エンジンがメモリ不足で停止しました。',
  'engine.error.crashedOutOfMemory.hint':
    'コンテキストを短くしてモデルをもう一度読み込むか、ほかのアプリを終了してください。',
  'engine.error.crashed.message': 'エンジンが予期せず停止しました。',
  'engine.error.crashed.hint': '続けるには、モデルをもう一度読み込んでください。',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'モデルが読み込まれていません。',
  'chat.error.noModel.hint': '先にモデルを読み込んでください。',
  'chat.error.overContextLimit':
    'この会話には{needed}トークンが必要ですが、コンテキストの上限は{limit}です。新しいチャットを始めるか、メッセージを短くするか、コンテキストの上限を上げてください。',
  'chat.error.noAnswer.message': 'エンジンが応答できませんでした。',
  'chat.error.noAnswer.hint': 'エンジンが報告した内容は、詳細で確認できます。',
  'chat.error.notResponding.message': 'エンジンが応答しなくなりました。',
  'chat.error.notResponding.hint': '続けるには、モデルをもう一度読み込んでください。',

  // Why an update failed.
  'updates.error.checkFailed.message': 'アップデートを確認できませんでした。',
  'updates.error.checkFailed.hint': 'インターネット接続を確認して、もう一度お試しください。',
  'updates.error.installFailed.message': 'アップデートをインストールできませんでした。',
  'updates.error.installFailed.hint':
    '代わりに、GitHubから新しいバージョンをダウンロードできます。',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'ダウンロードが中断されました。',
  'library.error.network.hint':
    'インターネット接続を確認してから、「再試行」をクリックしてください。中断したところから再開されます。',
  'library.error.damaged.message': 'ダウンロードしたファイルが破損していました。',
  'library.error.damaged.hint': '「再試行」をクリックして、もう一度ダウンロードしてください。',
  'library.error.unavailable.message': 'Hugging Faceでは、このモデルは提供されなくなりました。',
  'library.error.unavailable.hint':
    '移動されたか、非公開になった可能性があります。アプリの新しいバージョンでは、再び一覧に表示される場合があります。',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': '空き容量が不足しています。',
  'library.error.diskFull.hint':
    'このダウンロードにはあと{size}必要ですが、空き容量は{free}です。空き容量を増やすか、別の保存先を選択してから、「再試行」をクリックしてください。',
  'library.error.diskFullNow.hint':
    'ダウンロード中にディスクがいっぱいになりました。空き容量を増やしてから、「再試行」をクリックしてください。',
  'library.error.folder.message': 'モデルの保存先に書き込めません。',
  'library.error.folder.hint': '別の保存先を選択してから、「再試行」をクリックしてください。',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'モデルの保存先に、同じ名前のフォルダがすでにあります。',
  'library.error.exists.hint':
    '{folder}を移動するか名前を変更してから、「再試行」をクリックしてください。',
  'library.error.notInFolder': 'ここで削除できるのは、モデルの保存先にあるモデルだけです。',
  'library.error.inUse': 'このモデルは読み込まれています。削除する前にアンロードしてください。',
  'library.error.busy': 'ダウンロードが完了するまで待ってから、モデルの保存先を変更してください。',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': '192.168.1.20やstudio.local:8090のようなアドレスを入力してください。',
  'network.error.unreachable':
    '{address}から応答がありませんでした。アドレスが正しいか、また相手のコンピュータが起動していて、このネットワークに接続され、モデルを共有しているかを確認してください。',
  'network.error.keyNeeded': 'このサーバにはアクセスキーが必要です。',
  'network.error.keyRefused': 'サーバがアクセスキーを受け付けませんでした。',
  'network.error.notModelServer': '{address}から応答がありましたが、モデルサーバではありません。',
  'network.error.noModels': 'このサーバには、チャットに使えるモデルがありません。',
  'network.error.modelGone': 'サーバでは、そのモデルは提供されなくなりました。',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host}が応答しなくなりました。',
  'network.error.lostHint':
    '相手のコンピュータが起動していて、このネットワークに接続されていることを確認してから、もう一度お試しください。',
  'network.error.shareFailed': 'ポート{port}で共有を開始できませんでした。',
  'network.error.shareFailedHint':
    '別のアプリがそのポートを使用している可能性があります。そのアプリを終了してから、共有をオフにしてもう一度オンにしてください。',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'そのフォルダは、このアプリで選択されたものではありません。',

  // The system file dialogs.
  'dialog.choosePython.title': 'Pythonインタプリタを選択',
  'dialog.choosePython.message':
    'mlx-lmがインストールされている環境のpythonファイルを選択してください。',
  'dialog.choosePython.button': 'このPythonを使用',
  'dialog.chooseModel.title': 'モデルフォルダを選択',
  'dialog.chooseModel.button': 'モデルを選択',
  'dialog.chooseGguf.title': 'GGUFモデルファイルを選択',
  'dialog.chooseAdapter.title': 'アダプタフォルダを選択',
  'dialog.chooseGgufAdapter.title': 'GGUFアダプタファイルを選択',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'GGUFモデル',
  'dialog.chooseAdapter.button': 'アダプタを選択',
  'dialog.chooseModelsFolder.title': 'ダウンロードしたモデルの保存先を選択',
  'dialog.chooseModelsFolder.button': 'このフォルダを使用',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': '{app}について',
  'menu.app.settings': '設定…',
  'menu.app.services': 'サービス',
  'menu.app.hide': '{app}を非表示',
  'menu.app.hideOthers': 'ほかを非表示',
  'menu.app.showAll': 'すべてを表示',
  'menu.app.quit': '{app}を終了',
  'menu.file.title': 'ファイル',
  'menu.file.newChat': '新規チャット',
  'menu.file.openModel': 'モデルを開く…',
  'menu.file.closeWindow': 'ウインドウを閉じる',
  'menu.edit.title': '編集',
  'menu.edit.undo': '取り消す',
  'menu.edit.redo': 'やり直す',
  'menu.edit.cut': 'カット',
  'menu.edit.copy': 'コピー',
  'menu.edit.paste': 'ペースト',
  'menu.edit.selectAll': 'すべてを選択',
  'menu.view.title': '表示',
  'menu.view.toggleSidebar': 'サイドバーを表示/非表示',
  'menu.view.toggleModelPanel': 'モデルパネルを表示/非表示',
  'menu.view.actualSize': '実際のサイズ',
  'menu.view.zoomIn': '拡大',
  'menu.view.zoomOut': '縮小',
  'menu.view.toggleFullScreen': 'フルスクリーンにする/解除',
  'menu.window.title': 'ウインドウ',
  'menu.window.minimize': 'しまう',
  'menu.window.zoom': '拡大/縮小',
  'menu.window.bringAllToFront': 'すべてを手前に移動',
  'menu.help.title': 'ヘルプ',
  'menu.help.disclaimer': '免責事項',
  'menu.help.github': 'GitHubで{app}を表示',
  'menu.help.reportProblem': '問題を報告',

  'tray.unload': 'モデルをアンロード',
  'tray.stopLoading': '読み込みを停止',
  'tray.load': 'モデルを読み込む',
  'tray.noModels': 'まだモデルがありません',
  'tray.allModels': 'すべてのモデル…',
  'tray.share': 'このネットワークで共有',
  'tray.open': '{app}を開く',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': '最小',
  'reasoning.effort.low': '低',
  'reasoning.effort.medium': '中',
  'reasoning.effort.high': '高',
  'reasoning.effort.xhigh': '非常に高い',
  'reasoning.effort.max': '最大',

  // Chats in which the model works as an agent.
  'agent.pill': 'エージェント',
  'agent.menuTitle': 'モデルに作業を任せる',
  'agent.menuBody':
    '選択したフォルダの中で、モデルがファイルの読み取り、書き込み、整理、コマンドの実行、コネクタの利用を行います。',
  'agent.chooseFolder': 'フォルダを選択…',
  'agent.newFolder': '空のフォルダで始める',
  'agent.recentFolders': '最近使ったフォルダ',
  'agent.connectors': 'コネクタ…',
  'agent.turnOff': 'オフにする',
  'agent.noTools':
    '{model}はツールを使えないため、エージェントとして動作できません。ツールを使えるモデルを選択してください。',
  'agent.mode.label': 'エージェントが確認するタイミング',
  'agent.mode.ask': '実行前に確認',
  'agent.mode.askHint':
    '変更とコマンドは、実行前にすべて表示され、許可したものだけが実行されます。',
  'agent.mode.auto': '自動で作業',
  'agent.mode.autoHint':
    'フォルダ内のファイルの変更とコマンドの実行を、確認なしで行います。それを超える範囲に及ぶ操作の前には確認します。',
  'agent.mode.autoHintCommands':
    'フォルダ内のファイルの変更は、確認なしで行います。コマンドの実行前には毎回確認します。',
  'agent.empty.title': '何をしましょうか？',
  'agent.empty.body':
    '{model}が「{folder}」で作業します。すべてのステップを確認でき、変更は元に戻せます。',
  'agent.empty.context':
    'このモデルのコンテキストは現在{count}トークンです。エージェントは、コンテキストが大きいほどうまく動作します。',
  'agent.empty.raise': '{count}にする',
  'agent.sentTo': 'フォルダ内で読み取った内容は、このモデルが動作している{place}に送信されます。',
  'agent.placeholder': '作業内容を入力してください',
  'agent.contextHint':
    '{limit}トークン中{used}トークンを使用中。チャットがコンテキストに収まらなくなると、前の部分が要約されます。',
  'agent.step.read': '読み取り',
  'agent.step.list': '一覧',
  'agent.step.search': '検索',
  'agent.step.write': '書き込み',
  'agent.step.edit': '編集',
  'agent.step.move': '移動',
  'agent.step.delete': '削除',
  'agent.step.folder': '新規フォルダ',
  'agent.step.sum': '計算',
  'agent.step.command': '実行',
  'agent.status.preparing': '作成中',
  'agent.status.asking': '確認待ち',
  'agent.status.running': '実行中',
  'agent.status.done': '完了',
  'agent.status.failed': '失敗',
  'agent.status.refused': '許可されませんでした',
  'agent.status.stopped': '停止しました',
  'agent.step.noOutput': '出力なし',
  'agent.step.notShown': '内容は表示されません。テキストではないか、サイズが大きすぎます。',
  'agent.writing': '次のステップを作成中（{count}トークン）',
  'agent.compacted': 'コンテキストに空きを作るため、このチャットの前の部分を要約しました。',
  'agent.ask.change': 'この変更を許可しますか？',
  'agent.ask.command': 'このコマンドを実行しますか？',
  'agent.ask.connector': '{connector}を使用しますか？',
  'agent.ask.reachFolder':
    '変更できるのはこのフォルダ内のファイルだけです。インターネットには接続できません。',
  'agent.ask.reachInternet':
    'インターネットを使用します。変更できるのはこのフォルダ内のファイルだけです。',
  'agent.ask.reachAll': 'このコンピュータで、ご自身がアクセスできるものすべてにアクセスできます。',
  'agent.ask.gitHook':
    'このファイルは、コミットしたときなどに Git が自動的に実行します。何をするファイルかわかる場合にだけ許可してください。',
  'agent.ask.allow': '許可',
  'agent.ask.always': 'このチャットでは常に許可',
  'agent.ask.alwaysChanges':
    'このチャットでは今後、このフォルダ内のファイルの変更をすべて許可します',
  'agent.ask.alwaysCommands':
    'このチャットでは今後、アクセス範囲がこのコマンドを超えないコマンドをすべて許可します',
  'agent.ask.alwaysThis': 'このチャットでは今後、これとまったく同じ操作だけを許可します',
  'agent.ask.alwaysTool':
    'このチャットでは今後、依頼の内容にかかわらず、このツールの使用を許可します',
  'agent.ask.no': '許可しない',
  'agent.changed': '変更されたファイル: {count}',
  'agent.undo': '元に戻す',
  'agent.undone': '変更を元に戻しました',
  'agent.undoSkipped': 'その後さらに変更されたため、そのまま残したファイル: {files}',
  'agent.replaced.trash': '直前までの内容はゴミ箱にあります: {name}',
  'agent.replaced.recycleBin': '直前までの内容はごみ箱にあります: {name}',
  'agent.replaced.folder': '直前までの内容はフォルダ {name} に移しました',
  'agent.undoPartial':
    '一部のファイルはコピーを保存できなかったため、すべてを元に戻すことはできません。',
  'agent.undoFirst': '先にこの応答による変更を元に戻すか、新しいメッセージを入力してください。',
  'agent.notify.asking': 'エージェントが許可を求めています',
  'agent.notify.done': 'エージェントの作業が完了しました',
  'agent.error.folderTooWide':
    'このフォルダにはシステムファイルやキー、またはお使いのファイルすべてが含まれているため、エージェントは作業できません。エージェントに必要なものだけが入ったフォルダを選択してください。',
  'agent.error.folderGone': 'このフォルダはもう存在しません: {folder}',
  'agent.error.busy': 'エージェントはこのチャットでまだ作業中です。',
  'agent.error.nothingToUndo': '元に戻せる変更はもうありません。',
  'agent.undoneFolder': '元に戻した変更 {time}',
  'agent.error.ended':
    'エージェントが予期せず停止しました。続けるには、メッセージを送信してください。',
  'dialog.chooseAgentFolder.title': 'エージェントが作業するフォルダを選択',
  'dialog.startProgram.title': 'エージェントのためにこのプログラムを起動しますか？',
  'dialog.startProgram.body':
    'エージェントが作業するたびに起動し、このコンピュータでご自身ができることをすべて実行できます。どのようなプログラムかわかっている場合にのみ続けてください。',
  'dialog.startProgram.button': '起動',
  'connectors.title': 'コネクタ',
  'connectors.hint':
    'メモ、カレンダー、コードのホスティングサービスなど、エージェントが使えるツールを増やすサービスやプログラムです。MCP（Model Context Protocol）に対応していれば、どれでも使えます。',
  'connectors.add': '追加…',
  'connectors.tools': 'ツール: {count}',
  'connectors.connecting': '接続中…',
  'connectors.needsSignIn': 'サインインが必要です。',
  'connectors.signIn': 'サインイン…',
  'connectors.finishInBrowser': 'ブラウザでサインインを完了してください。',
  'connectors.check': 'もう一度確認',
  'connectors.edit': '{name}を編集',
  'connectors.remove': '削除',
  'connectors.addTitle': 'コネクタを追加',
  'connectors.editTitle': 'コネクタを編集',
  'connectors.name': '名前',
  'connectors.kind': '種類',
  'connectors.web': 'Web上のサービス',
  'connectors.program': 'このコンピュータ上のプログラム',
  'connectors.address': 'アドレス',
  'connectors.command': 'コマンド',
  'connectors.commandHint': 'ターミナルで入力するとおりに入力してください。',
  'connectors.keys': 'キー',
  'connectors.keysHintWeb':
    'サービスから求められた場合にのみ入力してください。ヘッダーとして送信されます。独自のサインインがあるサービスでは、代わりにブラウザが開きます。キーは暗号化して保存されます。',
  'connectors.keysHintProgram':
    'プログラムから求められた場合にのみ入力してください。環境変数としてプログラムに渡されます。キーは暗号化して保存されます。',
  'connectors.addKey': 'キーを追加',
  'connectors.keyName': 'キーの名前',
  'connectors.keyValue': '値',
  'connectors.keySaved': '保存済み',
  'connectors.removeKey': '{name}を削除',
  'connectors.trustWeb':
    'エージェントは、読み取った内容をこのサービスに送信できます。信頼できるサービスだけを追加してください。',
  'connectors.trustProgram':
    'プログラムは、このコンピュータでご自身ができることをすべて実行できます。信頼できるプログラムだけを追加してください。',
  'connectors.save': '保存',
  'connectors.error.name': 'コネクタの名前を入力してください。',
  'connectors.error.address': 'https:// で始まる完全なアドレスを入力してください。',
  'connectors.error.program': 'プログラムを起動するコマンドを入力してください。',
  'connectors.error.secret':
    '「{name}」は使用できません。名前と値に空白や改行が含まれていないか確認してください。',
  'connectors.error.timeout': '時間内に応答がありませんでした。',
}
