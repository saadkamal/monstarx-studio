import type { Messages } from '..'

/** Japanese. */
export const ja: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'このコンピュータにはまだ対応していません',
  'unsupported.body':
    'MonstarX StudioはMLXでモデルを実行するため、Appleシリコン搭載のMacが必要です。llama.cppによるWindows対応も準備中です。',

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
  'topBar.modelLoading': '{model}を読み込み中',
  'topBar.modelFailed': '{model}を読み込めませんでした',
  'topBar.noModel': 'モデルが読み込まれていません',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'いつでもどうぞ',
  'conversation.emptyBody': '{model}が読み込まれ、すべてこのコンピュータ上で動作します。',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'モデルを選択',
  'chooser.intro':
    'このコンピュータにあるMLXモデルのフォルダを選択してください。読み込む前にアダプタを追加できます。',
  'chooser.chooseFolder': 'モデルフォルダを選択',
  'chooser.loadedNow': '読み込み済み',
  'chooser.inMemory': 'メモリ使用量 {size}',
  'chooser.unload': 'アンロード',
  'chooser.recent': '最近使ったモデル',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'すべてのモデル',
  'modelReview.showInFolder': 'フォルダに表示',
  'modelReview.format': '形式',
  'modelReview.architecture': 'アーキテクチャ',
  'modelReview.size': 'サイズ',
  'modelReview.fits': 'メモリに収まります',
  'modelReview.tightFit': 'メモリにぎりぎり収まります',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': '{size}をメモリに読み込み中',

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
  'modelPanel.thinking': '思考',
  'modelPanel.thinkingHint':
    '応答の前にモデルに推論させます。時間はかかりますが、多くの場合、結果が良くなります。',
  'modelPanel.thinkingOn': 'オン',
  'modelPanel.thinkingOff': 'オフ',
  'modelPanel.context': 'コンテキスト',
  'modelPanel.contextHint':
    'モデルが一度に参照できるチャットの量です。大きくするほどメモリを多く使います。',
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
  'engineSetup.stepTools': 'インストーラをダウンロード',
  'engineSetup.stepPython': 'Pythonをインストール',
  'engineSetup.stepEngine': 'MLXエンジンをインストール',
  'engineSetup.stepVerify': '動作を確認',

  // Settings.
  'settings.title': '設定',
  'settings.appearance': '外観',
  'settings.themeSystem': 'システム',
  'settings.themeLight': 'ライト',
  'settings.themeDark': 'ダーク',
  'settings.apiPort': 'ローカルAPIのポート',
  'settings.apiPortHint':
    'ほかのアプリは、読み込まれたモデルに{url}でアクセスできます。変更は、次回モデルを読み込むときに適用されます。',
  'settings.engine': 'エンジン',
  'settings.engineManaged': 'アプリがインストールして管理しています。',
  'settings.engineCustom': 'お使いの環境: {path}',
  'settings.engineInstalling': 'インストール中…',
  'settings.engineMissing': 'まだインストールされていません。',
  'settings.engineSetUp': 'エンジンをセットアップ',
  'settings.engineReinstall': '再インストール',
  'settings.engineUseBuiltIn': '内蔵エンジンを使用',
  'settings.engineUseOwnPython': '自分のPythonを使用',
  'settings.engineChooseAnotherPython': '別のPythonを選択',
  'settings.updates': 'アップデート',
  'settings.updatesDisabled': 'アプリをソースから実行している間はオフになります。',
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
  'about.responsibility':
    '実験および研究のみを目的として作られています。実行するモデルとその利用については、ご自身が責任を負います。',
  'about.readDisclaimer': '免責事項を読む',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    '実験および研究専用です。実行するモデルについては、ご自身が責任を負います。',
  'disclaimerNote.link': '免責事項',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'コードをコピー',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'GGUFモデルにはまだ対応していません。',
  'model.issue.gguf.hint':
    'llama.cppによるGGUF対応を予定しています。今のところは、MLXモデルを選択してください。',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'そのフォルダは、このアプリで選択されたものではありません。',

  // The system file dialogs.
  'dialog.choosePython.title': 'Pythonインタプリタを選択',
  'dialog.choosePython.message':
    'mlx-lmがインストールされている環境のpythonファイルを選択してください。',
  'dialog.choosePython.button': 'このPythonを使用',
  'dialog.chooseModel.title': 'モデルフォルダを選択',
  'dialog.chooseModel.button': 'モデルを選択',
  'dialog.chooseAdapter.title': 'アダプタフォルダを選択',
  'dialog.chooseAdapter.button': 'アダプタを選択',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': '最小',
  'reasoning.effort.low': '低',
  'reasoning.effort.medium': '中',
  'reasoning.effort.high': '高',
  'reasoning.effort.xhigh': '非常に高い',
  'reasoning.effort.max': '最大',
}
