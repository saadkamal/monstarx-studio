import type { Messages } from '..'

/** Malay. */
export const ms: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Sebelum anda bermula',
  'welcome.intro':
    'MonstarX Studio menjalankan model AI pada komputer anda sendiri. Sila baca ini dahulu.',
  'welcome.pointResearch': 'Ia dibuat untuk eksperimen dan penyelidikan sahaja.',
  'welcome.pointResponsibility':
    'Ia tidak mengandungi sebarang model. Anda memilih apa yang dimuatkan, dan anda bertanggungjawab atas model yang anda jalankan serta atas apa yang anda lakukan dengan outputnya.',
  'welcome.pointAbliterated':
    'Bagi sesetengah model, yang sering dipanggil abliterated atau uncensored (tanpa tapisan), tingkah laku keselamatannya telah dibuang. Jika anda menjalankan model sedemikian, anda melakukannya atas risiko anda sendiri sepenuhnya.',
  'welcome.pointLiability':
    'Perisian ini disediakan seadanya, tanpa sebarang waranti. Kami tidak menerima sebarang liabiliti atas cara ia digunakan.',
  'welcome.acceptance': 'Dengan meneruskan, anda menerima penafian penuh.',
  'welcome.readDisclaimer': 'Baca penafian penuh',
  'welcome.backToSummary': 'Kembali ke ringkasan',
  'welcome.englishOnly': 'Penafian penuh ditulis dalam bahasa Inggeris.',
  'welcome.accept': 'Saya faham',
  'welcome.quit': 'Keluar',

  // The language list.
  'language.label': 'Bahasa',
  'language.choose': 'Pilih bahasa',
  'language.search': 'Cari bahasa',
  'language.system': 'Sama seperti peranti ini',
  'language.systemDetail': 'Sekarang {language}',
  'language.noMatch': 'Tiada bahasa yang sepadan dengan “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Tutup',
  'common.cancel': 'Batal',
  'common.copy': 'Salin',
  'common.copied': 'Disalin',
  'common.copyDetails': 'Salin butiran',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Belum tersedia untuk komputer ini',
  'unsupported.body':
    'MonstarX Studio menjalankan model dengan MLX, yang memerlukan Mac dengan Apple silicon. Sokongan Windows, melalui llama.cpp, akan datang.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Sembang',
  'sidebar.show': 'Tunjukkan bar sisi',
  'sidebar.hide': 'Sembunyikan bar sisi',
  'sidebar.newChat': 'Sembang baharu',
  'sidebar.empty': 'Sembang anda akan muncul di sini.',
  'sidebar.groupToday': 'Hari ini',
  'sidebar.groupYesterday': 'Semalam',
  'sidebar.groupPrevious7Days': '7 hari sebelumnya',
  'sidebar.groupPrevious30Days': '30 hari sebelumnya',
  'sidebar.groupOlder': 'Lebih lama',
  'sidebar.untitledChat': 'Sembang baharu',
  'sidebar.deleteChat': 'Padam sembang',
  'sidebar.confirmDelete': 'Padam',
  'sidebar.models': 'Model',
  'sidebar.settings': 'Tetapan',
  'sidebar.updateAvailable': 'Kemas kini tersedia',
  'sidebar.updateReady': 'Kemas kini sedia',
  'sidebar.updateVersion': 'Versi {version}',
  'sidebar.updateDownload': 'Muat turun',
  'sidebar.updateRestart': 'Mula semula',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Tunjukkan tetapan model',
  'topBar.hideModelSettings': 'Sembunyikan tetapan model',
  'topBar.modelReady': '{model} · Sedia · {size}',
  'topBar.modelLoading': 'Memuatkan {model}',
  'topBar.modelFailed': '{model} gagal dimuatkan',
  'topBar.noModel': 'Tiada model dimuatkan',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Sedia apabila anda bersedia',
  'conversation.emptyBody': '{model} telah dimuatkan dan berjalan sepenuhnya pada komputer ini.',
  'conversation.emptyBodyWithAdapter':
    '{model} dengan {adapter} telah dimuatkan dan berjalan sepenuhnya pada komputer ini.',
  'conversation.scrollToLatest': 'Tatal ke mesej terkini',
  'conversation.loadingModel': 'Memuatkan {model}…',
  'conversation.showLoading': 'Tunjukkan',
  'conversation.noModel': 'Muatkan model untuk meneruskan sembang ini.',
  'conversation.chooseModel': 'Pilih model',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Edit dan hantar semula',
  'message.editField': 'Edit mesej',
  'message.sendEdit': 'Hantar',
  'message.retry': 'Cuba lagi',
  'message.waiting': 'Menunggu model',
  'message.reading': 'Membaca perbualan, {processed} daripada {total} token',
  'message.thinking': 'Sedang berfikir',
  'message.thinkingFor': 'Sedang berfikir selama {duration}',
  'message.thoughts': 'Pemikiran',
  'message.thoughtFor': 'Berfikir selama {duration}',
  'message.stopped': 'Dihentikan',
  'message.lengthLimit': 'Had panjang balasan dicapai',
  'message.continue': 'Teruskan',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint':
    'Naikkan “{setting}” dalam panel model untuk balasan yang lebih panjang.',
  'message.speed': '{rate} token/s',
  'message.timeToFirstToken': '{duration} hingga token pertama',
  'message.replyTokens': '{count} token',
  'message.promptTokens':
    'Gesaan: {prompt} token, {cached} diguna semula daripada giliran sebelumnya',

  // The composer: where messages are written.
  'composer.label': 'Mesej',
  'composer.placeholder': 'Tanya apa sahaja',
  'composer.send': 'Hantar',
  'composer.stop': 'Hentikan (Esc)',
  'composer.busyElsewhere': 'Sembang lain masih menerima balasannya',
  'composer.modelHint': '{model}. Klik untuk tetapan model.',
  'composer.modelHintWithAdapter': '{model} dengan penyesuai {adapter}. Klik untuk tetapan model.',
  'composer.thinking': 'Berfikir',
  'composer.thinkingOff': 'Berfikir dimatikan',
  'composer.thinkingEffort': 'Berfikir · {effort}',
  'composer.thinkingHint': 'Biarkan model berfikir sebelum menjawab',
  'composer.thinkingChoiceOff': 'Mati',
  'composer.contextHint':
    '{used} daripada {limit} token digunakan. Apabila sembang melebihi konteks, mesej terlamanya tidak disertakan.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Pilih model',
  'chooser.intro':
    'Pilih folder model MLX pada komputer ini. Anda boleh menambah penyesuai sebelum model dimuatkan.',
  'chooser.chooseFolder': 'Pilih folder model',
  'chooser.loadedNow': 'Dimuatkan sekarang',
  'chooser.inMemory': '{size} dalam memori',
  'chooser.unload': 'Nyahmuat',
  'chooser.recent': 'Terbaharu',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Semua model',
  'modelReview.showInFolder': 'Tunjukkan dalam folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Seni bina',
  'modelReview.size': 'Saiz',
  'modelReview.fits': 'Memori mencukupi',
  'modelReview.tightFit': 'Memori hampir penuh',
  'modelReview.tooLarge': 'Melebihi memori',
  'modelReview.context': 'Konteks',
  'modelReview.contextValue': 'Sehingga {count} token',
  'modelReview.supports': 'Menyokong',
  'modelReview.supportsThinking': 'Berfikir',
  'modelReview.supportsImages': 'Imej',
  'modelReview.supportsTools': 'Alat',
  'modelReview.adapter': 'Penyesuai',
  'modelReview.noAdapter': 'Tiada',
  'modelReview.addAdapter': 'Tambah penyesuai',
  'modelReview.removeAdapter': 'Alih keluar',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} pangkat {rank}',
  'modelReview.adapterRank': 'Penyesuai pangkat {rank}',
  'modelReview.adapterLayers': '{count} lapisan',
  'modelReview.load': 'Muatkan model',
  'modelReview.tryAgain': 'Cuba lagi',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Memuatkan {size} ke dalam memori',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Tidak diketahui',
  'modelFormat.fullPrecision': 'ketepatan penuh',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, sesetengah lapisan {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Tetapan model',
  'modelPanel.empty': 'Tetapan muncul di sini selepas model dimuatkan.',
  'modelPanel.chooseModel': 'Pilih model',
  'modelPanel.adapterOn': 'Penyesuai aktif',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'dimuatkan dalam {time}',
  'modelPanel.changeModel': 'Tukar model',
  'modelPanel.unload': 'Nyahmuat',
  'modelPanel.thinking': 'Berfikir',
  'modelPanel.thinkingHint':
    'Membolehkan model menaakul sebelum menjawab. Lebih perlahan, selalunya lebih baik.',
  'modelPanel.thinkingOn': 'Hidup',
  'modelPanel.thinkingOff': 'Mati',
  'modelPanel.context': 'Konteks',
  'modelPanel.contextHint':
    'Sebanyak mana sembang yang dilihat model pada satu masa. Lebih besar, lebih banyak memori digunakan.',
  'modelPanel.contextHintMemory':
    'Sebanyak mana sembang yang dilihat model pada satu masa. Setiap saiz menunjukkan memori yang digunakan oleh sembang sepanjang itu.',
  'modelPanel.contextHintOver':
    'Sembang sepanjang ini memerlukan kira-kira {needed}, dan komputer ini mempunyai baki kira-kira {spare} selepas model dimuatkan. Sembang yang panjang akan menjadi perlahan atau terhenti.',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size} (melebihi memori)',
  'modelPanel.replyLength': 'Panjang balasan',
  'modelPanel.replyLengthHint': 'Panjang maksimum satu balasan, termasuk proses berfikir.',
  'modelPanel.thinkingLimit': 'Had berfikir',
  'modelPanel.thinkingLimitNone': 'Tiada had',
  'modelPanel.thinkingLimitHint':
    'Proses berfikir berhenti selepas {limit} token, supaya sekurang-kurangnya {answer} token daripada balasan berbaki untuk jawapan.',
  'modelPanel.thinkingLimitHintNone':
    'Proses berfikir boleh menggunakan seluruh panjang balasan. Tetapkan had supaya masih ada ruang untuk jawapan.',
  'modelPanel.systemPrompt': 'Gesaan sistem',
  'modelPanel.systemPromptHint': 'Arahan yang dipatuhi model dalam setiap sembang.',
  'modelPanel.systemPromptPlaceholder': 'Tiada',
  'modelPanel.more': 'Lagi',
  'modelPanel.temperature': 'Suhu',
  'modelPanel.temperatureHint': 'Lebih tinggi lebih pelbagai. Lebih rendah lebih mudah dijangka.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Mengehadkan pilihan perkataan kepada yang paling berkemungkinan. 1 mematikannya.',
  'modelPanel.reset': 'Set semula kepada lalai model',
  'modelPanel.localApi': 'API setempat',
  'modelPanel.localApiIntro':
    'Aplikasi yang menggunakan API OpenAI boleh menggunakan model ini selagi ia dimuatkan.',
  'modelPanel.apiAddress': 'Alamat',
  'modelPanel.copyApiAddress': 'Salin alamat',
  'modelPanel.apiModel': 'Model',
  'modelPanel.copyApiModel': 'Salin model',
  'modelPanel.fallbackPort':
    'Port {preferred} sedang digunakan, jadi kali ini model berada pada port {port}.',
  'modelPanel.engineLog': 'Log enjin',
  'modelPanel.engineLogLoading': 'Memuatkan…',
  'modelPanel.engineLogEmpty': 'Belum ada apa-apa.',
  'modelPanel.engineLogRefresh': 'Segar semula',
  'modelPanel.engineLogCopy': 'Salin log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Sediakan enjin',
  'engineSetup.intro':
    'MonstarX Studio menjalankan model dengan MLX. Persediaan memuat turun Python dan enjin ke dalam folder aplikasi ini sendiri. Tiada perkara lain pada komputer ini yang berubah.',
  'engineSetup.start': 'Sediakan enjin',
  'engineSetup.tryAgain': 'Cuba lagi',
  'engineSetup.useOwnPython': 'Gunakan persekitaran Python sendiri',
  'engineSetup.installingTitle': 'Menyediakan enjin',
  'engineSetup.installingIntro': 'Ini mengambil masa beberapa minit dan berlaku sekali sahaja.',
  'engineSetup.stepTools': 'Muat turun pemasang',
  'engineSetup.stepPython': 'Pasang Python',
  'engineSetup.stepEngine': 'Pasang enjin MLX',
  'engineSetup.stepVerify': 'Semak sama ada ia berfungsi',

  // Settings.
  'settings.title': 'Tetapan',
  'settings.appearance': 'Penampilan',
  'settings.themeSystem': 'Sistem',
  'settings.themeLight': 'Cerah',
  'settings.themeDark': 'Gelap',
  'settings.apiPort': 'Port API setempat',
  'settings.apiPortHint':
    'Aplikasi lain mencapai model yang dimuatkan di {url}. Perubahan berkuat kuasa apabila model dimuatkan pada kali seterusnya.',
  'settings.engine': 'Enjin',
  'settings.engineManaged': 'Dipasang dan diurus oleh aplikasi.',
  'settings.engineCustom': 'Persekitaran anda: {path}',
  'settings.engineInstalling': 'Memasang…',
  'settings.engineMissing': 'Belum dipasang.',
  'settings.engineSetUp': 'Sediakan enjin',
  'settings.engineReinstall': 'Pasang semula',
  'settings.engineUseBuiltIn': 'Gunakan enjin terbina dalam',
  'settings.engineUseOwnPython': 'Gunakan Python sendiri',
  'settings.engineChooseAnotherPython': 'Pilih Python lain',
  'settings.updates': 'Kemas kini',
  'settings.updatesDisabled': 'Dimatikan semasa aplikasi dijalankan daripada kod sumber.',
  'settings.updatesLatest': 'Anda mempunyai versi terkini.',
  'settings.updatesNotChecked': 'Belum disemak.',
  'settings.updatesChecking': 'Menyemak…',
  'settings.updatesAvailable': 'Versi {version} tersedia untuk dimuat turun.',
  'settings.updatesDownloading': 'Memuat turun versi {version}, {percent}%',
  'settings.updatesReady':
    'Versi {version} sudah sedia. Ia dipasang apabila aplikasi dimulakan semula.',
  'settings.updatesCheckNow': 'Semak sekarang',
  'settings.updatesDownload': 'Muat turun',
  'settings.updatesRestart': 'Mula semula untuk mengemas kini',
  'settings.updatesTryAgain': 'Cuba lagi',
  'settings.updatesDownloadFromGitHub': 'Muat turun dari GitHub',
  'settings.autoUpdate': 'Semak kemas kini secara automatik',
  'settings.autoUpdateHint':
    'Mencari versi baharu di GitHub apabila aplikasi dimulakan dan setiap beberapa jam.',
  'settings.about': 'Perihal',
  'settings.aboutHint': 'Versi {version}. Percuma dan sumber terbuka.',
  'settings.aboutOpen': 'Perihal dan penafian',

  // About the app and its makers.
  'about.title': 'Perihal MonstarX Studio',
  'about.pages': 'Halaman',
  'about.pageAbout': 'Perihal',
  'about.pageDisclaimer': 'Penafian',
  'about.version': 'Versi {version}',
  'about.summary':
    'Jalankan model setempat daripada folder pada komputer anda, dengan penyesuai pilihan, di sebalik tetingkap sembang yang kemas dan API setempat.',
  'about.openSource':
    'MonstarX Studio ialah projek sumber terbuka. Sesiapa sahaja boleh menggunakannya, membaca kodnya, mengubahnya dan berkongsinya di bawah lesen {license}.',
  'about.author': 'Pencipta',
  'about.company': 'Syarikat',
  'about.source': 'Kod sumber',
  'about.sourceValue': 'Sumber terbuka',
  'about.viewOnGitHub': 'Lihat di GitHub',
  'about.responsibility':
    'Dibuat untuk eksperimen dan penyelidikan sahaja. Anda bertanggungjawab atas model yang anda jalankan dan atas apa yang anda lakukan dengannya.',
  'about.readDisclaimer': 'Baca penafian',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Untuk eksperimen dan penyelidikan sahaja. Anda bertanggungjawab atas model yang anda jalankan.',
  'disclaimerNote.link': 'Penafian',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Salin kod',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'Ini bukan folder.',
  'model.issue.notAFolder.hint': 'Pilih folder yang mengandungi fail model.',
  'model.issue.isAdapter.message': 'Folder ini ialah penyesuai, bukan model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Pilih model yang menjadi asas penyesuai ini, kemudian tambah folder ini dengan “{button}”.',
  'model.issue.noConfig.message': 'Folder ini tiada config.json yang boleh dibaca.',
  'model.issue.noConfig.hint': 'Folder model memerlukan config.json di sebelah fail pemberatnya.',
  'model.issue.unsupportedArchitecture.message':
    'Enjin yang dipasang belum boleh menjalankan seni bina "{architecture}".',
  'model.issue.unsupportedArchitecture.hint':
    'Enjin yang lebih baharu mungkin menyokongnya. Semak kemas kini di Tetapan.',
  'model.issue.gguf.message': 'Model GGUF belum disokong.',
  'model.issue.gguf.hint':
    'Sokongan GGUF melalui llama.cpp sedang dirancang. Buat masa ini, pilih model MLX.',
  'model.issue.noWeights.message': 'Folder ini tiada pemberat model.',
  'model.issue.noWeights.hint': 'Pilih folder yang mengandungi fail .safetensors dan config.json.',
  'model.issue.pytorch.message': 'Ini model PyTorch, bukan hasil penukaran MLX.',
  'model.issue.pytorch.hint':
    'Tukarkannya dengan mlx_lm.convert, atau muat turun versi MLX model itu.',
  'model.issue.unreadableWeights.message': '{file} tidak dapat dibaca.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Muat turun mungkin tidak lengkap.',
  'model.issue.memoryTight.message':
    'Model ini memerlukan sebahagian besar memori GPU komputer ini ({size} daripada {limit}).',
  'model.issue.memoryTight.hint':
    'Tutup aplikasi lain sebelum memuatkannya, dan pastikan konteks pendek.',
  'model.issue.memoryTooLarge.message':
    'Model ini lebih besar daripada memori GPU komputer ini ({size} daripada {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Ia akan berjalan dengan sangat perlahan atau gagal dimuatkan. Pengkuantuman yang lebih kecil akan berfungsi lebih baik.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Ini penyesuai PyTorch (PEFT), bukan penyesuai MLX.',
  'adapter.issue.pytorch.hint':
    'Model MLX memerlukan penyesuai yang dilatih atau ditukar dengan mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Folder ini bukan penyesuai MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Folder penyesuai mengandungi {weights} dan {config}.',
  'adapter.issue.unreadable': 'Penyesuai tidak dapat dibaca.',
  'adapter.issue.wrongModel.message': 'Penyesuai ini dibuat untuk model lain, bukan {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} daripada {total} lapisan yang diubahnya tidak wujud dalam model ini.',
  'adapter.issue.wrongSize.message': 'Penyesuai ini tidak padan dengan {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} daripada {total} lapisan yang diubahnya berlainan saiz dalam model ini.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Enjin tidak dapat dipasang.',
  'environment.error.installFailed.hint': 'Semak sambungan internet anda, kemudian cuba lagi.',
  'environment.error.customPython.message':
    'Persekitaran Python yang anda pilih tidak boleh menjalankan model MLX.',
  'environment.error.customPython.hint':
    'Pasang mlx-lm ke dalamnya, atau tukar semula kepada enjin terbina dalam di Tetapan.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Enjin belum disediakan.',
  'engine.error.notSetUp.hint': 'Selesaikan penyediaan enjin, kemudian muatkan model sekali lagi.',
  'engine.error.noFreePort': 'Tiada port rangkaian yang kosong ditemui pada komputer ini.',
  'engine.error.portTaken.message':
    'Aplikasi lain mula menggunakan port {port} semasa model sedang dimuatkan.',
  'engine.error.portTaken.hint': 'Muatkan model sekali lagi, atau pilih port lain di Tetapan.',
  'engine.error.unsupportedArchitecture.message':
    'Enjin tidak boleh menjalankan seni bina "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'Enjin yang lebih baharu mungkin menyokongnya. Semak kemas kini di Tetapan.',
  'engine.error.outOfMemory.message': 'Komputer ini kehabisan memori semasa memuatkan model.',
  'engine.error.outOfMemory.hint':
    'Tutup aplikasi lain dan cuba lagi, atau gunakan model yang lebih kecil.',
  'engine.error.missingFiles.message': 'Folder model kekurangan fail.',
  'engine.error.missingFiles.hint':
    'Pastikan muat turun telah selesai, kemudian pilih folder itu sekali lagi.',
  'engine.error.unreadableModel.message': 'Enjin tidak dapat membaca model ini.',
  'engine.error.unreadableModel.hint':
    'Ia ditukar dalam susun atur atau untuk versi enjin yang tidak difahami oleh enjin ini.',
  'engine.error.loadFailed.message': 'Model tidak dapat dimuatkan.',
  'engine.error.loadFailed.hint': 'Butiran menunjukkan apa yang dilaporkan oleh enjin.',
  'engine.error.notAnswering.message': 'Enjin telah memuatkan model tetapi tidak mula menjawab.',
  'engine.error.notAnswering.hint':
    'Muatkan model sekali lagi. Jika ini berterusan, cuba port lain di Tetapan.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Enjin kehabisan memori lalu terhenti.',
  'engine.error.crashedOutOfMemory.hint':
    'Muatkan model sekali lagi dengan konteks yang lebih pendek, atau tutup aplikasi lain.',
  'engine.error.crashed.message': 'Enjin terhenti secara tidak dijangka.',
  'engine.error.crashed.hint': 'Muatkan model sekali lagi untuk meneruskan.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Tiada model dimuatkan.',
  'chat.error.noModel.hint': 'Muatkan model dahulu.',
  'chat.error.overContextLimit':
    'Perbualan ini memerlukan {needed} token tetapi had konteks ialah {limit}. Mulakan sembang baharu, pendekkan mesej atau naikkan had konteks.',
  'chat.error.noAnswer.message': 'Enjin tidak dapat menjawab.',
  'chat.error.noAnswer.hint': 'Butiran menunjukkan apa yang dilaporkannya.',
  'chat.error.notResponding.message': 'Enjin berhenti memberi respons.',
  'chat.error.notResponding.hint': 'Muatkan model sekali lagi untuk meneruskan.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Tidak dapat menyemak kemas kini.',
  'updates.error.checkFailed.hint': 'Semak sambungan internet anda dan cuba lagi.',
  'updates.error.installFailed.message': 'Kemas kini tidak dapat dipasang.',
  'updates.error.installFailed.hint':
    'Sebagai ganti, anda boleh memuat turun versi baharu dari GitHub.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Folder itu tidak dipilih dalam aplikasi ini.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Pilih pentafsir Python',
  'dialog.choosePython.message': 'Pilih fail python bagi persekitaran yang sudah dipasang mlx-lm.',
  'dialog.choosePython.button': 'Gunakan Python Ini',
  'dialog.chooseModel.title': 'Pilih folder model',
  'dialog.chooseModel.button': 'Pilih Model',
  'dialog.chooseAdapter.title': 'Pilih folder penyesuai',
  'dialog.chooseAdapter.button': 'Pilih Penyesuai',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Perihal {app}',
  'menu.app.settings': 'Tetapan…',
  'menu.app.services': 'Perkhidmatan',
  'menu.app.hide': 'Sembunyikan {app}',
  'menu.app.hideOthers': 'Sembunyikan Lain',
  'menu.app.showAll': 'Tunjukkan Semua',
  'menu.app.quit': 'Keluar {app}',
  'menu.file.title': 'Fail',
  'menu.file.newChat': 'Sembang Baharu',
  'menu.file.openModel': 'Buka Model…',
  'menu.file.closeWindow': 'Tutup Tetingkap',
  'menu.edit.title': 'Edit',
  'menu.edit.undo': 'Buat Asal',
  'menu.edit.redo': 'Buat Semula',
  'menu.edit.cut': 'Potong',
  'menu.edit.copy': 'Salin',
  'menu.edit.paste': 'Tampal',
  'menu.edit.selectAll': 'Pilih Semua',
  'menu.view.title': 'Paparan',
  'menu.view.toggleSidebar': 'Tunjukkan/Sembunyikan Bar Sisi',
  'menu.view.toggleModelPanel': 'Tunjukkan/Sembunyikan Panel Model',
  'menu.view.actualSize': 'Saiz Sebenar',
  'menu.view.zoomIn': 'Zum Masuk',
  'menu.view.zoomOut': 'Zum Keluar',
  'menu.view.toggleFullScreen': 'Masuk/Keluar Skrin Penuh',
  'menu.window.title': 'Tetingkap',
  'menu.window.minimize': 'Minimumkan',
  'menu.window.zoom': 'Zum',
  'menu.window.bringAllToFront': 'Bawa Semua ke Hadapan',
  'menu.help.title': 'Bantuan',
  'menu.help.disclaimer': 'Penafian',
  'menu.help.github': '{app} di GitHub',
  'menu.help.reportProblem': 'Laporkan Masalah',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimum',
  'reasoning.effort.low': 'Rendah',
  'reasoning.effort.medium': 'Sederhana',
  'reasoning.effort.high': 'Tinggi',
  'reasoning.effort.xhigh': 'Sangat tinggi',
  'reasoning.effort.max': 'Maksimum',
}
