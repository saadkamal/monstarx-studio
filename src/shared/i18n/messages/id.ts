import type { Messages } from '..'

/** Indonesian. */
export const id: Messages = {
  // The step every new user sees once, before anything else.
  'welcome.title': 'Sebelum memulai',
  'welcome.intro':
    'MonstarX Studio menjalankan model AI di komputer Anda sendiri. Harap baca ini terlebih dahulu.',
  'welcome.pointResearch': 'Aplikasi ini dibuat hanya untuk eksperimen dan penelitian.',
  'welcome.pointResponsibility':
    'Aplikasi ini tidak berisi model apa pun. Anda yang memilih apa yang dimuat, dan Anda bertanggung jawab atas model yang Anda jalankan serta atas apa yang Anda lakukan dengan keluarannya.',
  'welcome.pointAbliterated':
    'Pada beberapa model, yang sering disebut abliterated atau uncensored (tanpa sensor), perilaku keamanannya telah dihilangkan. Jika Anda menjalankan model seperti itu, risikonya sepenuhnya Anda tanggung sendiri.',
  'welcome.pointLiability':
    'Perangkat lunak ini disediakan apa adanya, tanpa jaminan apa pun. Kami tidak menerima tanggung jawab apa pun atas cara penggunaannya.',
  'welcome.acceptance': 'Dengan melanjutkan, Anda menerima penafian lengkap.',
  'welcome.readDisclaimer': 'Baca penafian lengkap',
  'welcome.backToSummary': 'Kembali ke ringkasan',
  'welcome.englishOnly': 'Penafian lengkap ditulis dalam bahasa Inggris.',
  'welcome.accept': 'Saya mengerti',
  'welcome.quit': 'Keluar',

  // The language list.
  'language.label': 'Bahasa',
  'language.choose': 'Pilih bahasa',
  'language.search': 'Cari bahasa',
  'language.system': 'Sama seperti perangkat ini',
  'language.systemDetail': 'Saat ini {language}',
  'language.noMatch': 'Tidak ada bahasa yang cocok dengan “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Tutup',
  'common.cancel': 'Batal',
  'common.copy': 'Salin',
  'common.copied': 'Disalin',
  'common.copyDetails': 'Salin detail',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Belum tersedia untuk komputer ini',
  'unsupported.body':
    'MonstarX Studio menjalankan model dengan MLX, yang memerlukan Mac dengan Apple silicon. Dukungan Windows, melalui llama.cpp, sedang disiapkan.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Obrolan',
  'sidebar.show': 'Tampilkan bar samping',
  'sidebar.hide': 'Sembunyikan bar samping',
  'sidebar.newChat': 'Obrolan baru',
  'sidebar.empty': 'Obrolan Anda akan muncul di sini.',
  'sidebar.groupToday': 'Hari ini',
  'sidebar.groupYesterday': 'Kemarin',
  'sidebar.groupPrevious7Days': '7 hari sebelumnya',
  'sidebar.groupPrevious30Days': '30 hari sebelumnya',
  'sidebar.groupOlder': 'Lebih lama',
  'sidebar.untitledChat': 'Obrolan baru',
  'sidebar.deleteChat': 'Hapus obrolan',
  'sidebar.confirmDelete': 'Hapus',
  'sidebar.models': 'Model',
  'sidebar.settings': 'Pengaturan',
  'sidebar.updateAvailable': 'Pembaruan tersedia',
  'sidebar.updateReady': 'Pembaruan siap',
  'sidebar.updateVersion': 'Versi {version}',
  'sidebar.updateDownload': 'Unduh',
  'sidebar.updateRestart': 'Mulai ulang',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Tampilkan pengaturan model',
  'topBar.hideModelSettings': 'Sembunyikan pengaturan model',
  'topBar.modelReady': '{model} · Siap · {size}',
  'topBar.modelLoading': 'Memuat {model}',
  'topBar.modelFailed': '{model} gagal dimuat',
  'topBar.noModel': 'Belum ada model yang dimuat',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Siap kapan pun Anda siap',
  'conversation.emptyBody': '{model} sudah dimuat dan berjalan sepenuhnya di komputer ini.',
  'conversation.emptyBodyWithAdapter':
    '{model} dengan {adapter} sudah dimuat dan berjalan sepenuhnya di komputer ini.',
  'conversation.scrollToLatest': 'Gulir ke pesan terbaru',
  'conversation.loadingModel': 'Memuat {model}…',
  'conversation.showLoading': 'Tampilkan',
  'conversation.noModel': 'Muat model untuk melanjutkan obrolan ini.',
  'conversation.chooseModel': 'Pilih model',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Edit dan kirim ulang',
  'message.editField': 'Edit pesan',
  'message.sendEdit': 'Kirim',
  'message.retry': 'Coba lagi',
  'message.waiting': 'Menunggu model',
  'message.reading': 'Membaca percakapan, {processed} dari {total} token',
  'message.thinking': 'Sedang berpikir',
  'message.thinkingFor': 'Sedang berpikir selama {duration}',
  'message.thoughts': 'Pemikiran',
  'message.thoughtFor': 'Berpikir selama {duration}',
  'message.stopped': 'Dihentikan',
  'message.lengthLimit': 'Batas panjang balasan tercapai',
  'message.continue': 'Lanjutkan',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Naikkan “{setting}” di panel model untuk balasan yang lebih panjang.',
  'message.speed': '{rate} token/s',
  'message.timeToFirstToken': '{duration} hingga token pertama',
  'message.replyTokens': '{count} token',
  'message.promptTokens': 'Prompt: {prompt} token, {cached} dipakai ulang dari giliran sebelumnya',

  // The composer: where messages are written.
  'composer.label': 'Pesan',
  'composer.placeholder': 'Tanyakan apa saja',
  'composer.send': 'Kirim',
  'composer.stop': 'Hentikan (Esc)',
  'composer.busyElsewhere': 'Obrolan lain masih menerima balasannya',
  'composer.modelHint': '{model}. Klik untuk pengaturan model.',
  'composer.modelHintWithAdapter': '{model} dengan adaptor {adapter}. Klik untuk pengaturan model.',
  'composer.thinking': 'Berpikir',
  'composer.thinkingOff': 'Berpikir nonaktif',
  'composer.thinkingEffort': 'Berpikir · {effort}',
  'composer.thinkingHint': 'Biarkan model berpikir sebelum menjawab',
  'composer.thinkingChoiceOff': 'Nonaktif',
  'composer.contextHint':
    '{used} dari {limit} token terpakai. Jika obrolan melebihi konteks, pesan-pesan terlamanya tidak disertakan.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Pilih model',
  'chooser.intro':
    'Pilih folder model MLX di komputer ini. Anda dapat menambahkan adaptor sebelum model dimuat.',
  'chooser.chooseFolder': 'Pilih folder model',
  'chooser.loadedNow': 'Termuat saat ini',
  'chooser.inMemory': '{size} di memori',
  'chooser.unload': 'Keluarkan',
  'chooser.recent': 'Terbaru',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Semua model',
  'modelReview.showInFolder': 'Tampilkan di folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arsitektur',
  'modelReview.size': 'Ukuran',
  'modelReview.fits': 'Memori mencukupi',
  'modelReview.tightFit': 'Memori nyaris penuh',
  'modelReview.tooLarge': 'Melebihi memori',
  'modelReview.context': 'Konteks',
  'modelReview.contextValue': 'Hingga {count} token',
  'modelReview.supports': 'Mendukung',
  'modelReview.supportsThinking': 'Berpikir',
  'modelReview.supportsImages': 'Gambar',
  'modelReview.supportsTools': 'Alat',
  'modelReview.adapter': 'Adaptor',
  'modelReview.noAdapter': 'Tidak ada',
  'modelReview.addAdapter': 'Tambah adaptor',
  'modelReview.removeAdapter': 'Lepas',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} rank {rank}',
  'modelReview.adapterRank': 'Adaptor rank {rank}',
  'modelReview.adapterLayers': '{count} lapisan',
  'modelReview.load': 'Muat model',
  'modelReview.tryAgain': 'Coba lagi',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Memuat {size} ke memori',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Tidak diketahui',
  'modelFormat.fullPrecision': 'presisi penuh',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, beberapa lapisan {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Pengaturan model',
  'modelPanel.empty': 'Pengaturan muncul di sini setelah model dimuat.',
  'modelPanel.chooseModel': 'Pilih model',
  'modelPanel.adapterOn': 'Adaptor aktif',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'dimuat dalam {time}',
  'modelPanel.changeModel': 'Ganti model',
  'modelPanel.unload': 'Keluarkan',
  'modelPanel.thinking': 'Berpikir',
  'modelPanel.thinkingHint':
    'Memungkinkan model bernalar sebelum menjawab. Lebih lambat, sering kali lebih baik.',
  'modelPanel.thinkingOn': 'Aktif',
  'modelPanel.thinkingOff': 'Nonaktif',
  'modelPanel.context': 'Konteks',
  'modelPanel.contextHint':
    'Seberapa banyak isi obrolan yang dilihat model sekaligus. Makin besar, makin banyak memori yang dipakai.',
  'modelPanel.contextHintMemory':
    'Seberapa banyak isi obrolan yang dilihat model sekaligus. Tiap ukuran menunjukkan memori yang dipakai obrolan sepanjang itu.',
  'modelPanel.contextHintOver':
    'Obrolan sepanjang ini memerlukan sekitar {needed}, sedangkan komputer ini memiliki sisa sekitar {spare} setelah model dimuat. Obrolan panjang akan melambat atau terhenti.',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size} (melebihi memori)',
  'modelPanel.replyLength': 'Panjang balasan',
  'modelPanel.replyLengthHint': 'Panjang maksimum satu balasan, termasuk proses berpikir.',
  'modelPanel.thinkingLimit': 'Batas berpikir',
  'modelPanel.thinkingLimitNone': 'Tanpa batas',
  'modelPanel.thinkingLimitHint':
    'Proses berpikir berhenti setelah {limit} token, sehingga tersisa setidaknya {answer} token dari balasan untuk jawaban.',
  'modelPanel.thinkingLimitHintNone':
    'Proses berpikir dapat memakai seluruh panjang balasan. Tetapkan batas agar tetap ada ruang untuk jawaban.',
  'modelPanel.systemPrompt': 'Prompt sistem',
  'modelPanel.systemPromptHint': 'Instruksi yang diikuti model di setiap obrolan.',
  'modelPanel.systemPromptPlaceholder': 'Tidak ada',
  'modelPanel.more': 'Lainnya',
  'modelPanel.temperature': 'Suhu',
  'modelPanel.temperatureHint': 'Makin tinggi makin bervariasi. Makin rendah makin mudah ditebak.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint':
    'Membatasi pilihan kata pada yang paling mungkin. Nilai 1 menonaktifkannya.',
  'modelPanel.reset': 'Atur ulang ke default model',
  'modelPanel.localApi': 'API lokal',
  'modelPanel.localApiIntro':
    'Aplikasi yang mendukung API OpenAI dapat menggunakan model ini selama model dimuat.',
  'modelPanel.apiAddress': 'Alamat',
  'modelPanel.copyApiAddress': 'Salin alamat',
  'modelPanel.apiModel': 'Model',
  'modelPanel.copyApiModel': 'Salin model',
  'modelPanel.fallbackPort':
    'Port {preferred} sedang dipakai, jadi kali ini model berjalan di port {port}.',
  'modelPanel.engineLog': 'Log mesin',
  'modelPanel.engineLogLoading': 'Memuat…',
  'modelPanel.engineLogEmpty': 'Belum ada apa-apa.',
  'modelPanel.engineLogRefresh': 'Segarkan',
  'modelPanel.engineLogCopy': 'Salin log',

  // Installing the engine that runs models.
  'engineSetup.title': 'Siapkan mesin',
  'engineSetup.intro':
    'MonstarX Studio menjalankan model dengan MLX. Penyiapan mengunduh Python dan mesin ke folder milik aplikasi ini sendiri. Tidak ada hal lain di komputer ini yang berubah.',
  'engineSetup.start': 'Siapkan mesin',
  'engineSetup.tryAgain': 'Coba lagi',
  'engineSetup.useOwnPython': 'Gunakan lingkungan Python sendiri',
  'engineSetup.installingTitle': 'Menyiapkan mesin',
  'engineSetup.installingIntro':
    'Proses ini memakan waktu beberapa menit dan hanya dilakukan sekali.',
  'engineSetup.stepTools': 'Unduh penginstal',
  'engineSetup.stepPython': 'Instal Python',
  'engineSetup.stepEngine': 'Instal mesin MLX',
  'engineSetup.stepVerify': 'Periksa apakah berfungsi',

  // Settings.
  'settings.title': 'Pengaturan',
  'settings.appearance': 'Tampilan',
  'settings.themeSystem': 'Sistem',
  'settings.themeLight': 'Terang',
  'settings.themeDark': 'Gelap',
  'settings.apiPort': 'Port API lokal',
  'settings.apiPortHint':
    'Aplikasi lain mengakses model yang dimuat di {url}. Perubahan berlaku pada pemuatan model berikutnya.',
  'settings.engine': 'Mesin',
  'settings.engineManaged': 'Diinstal dan dikelola oleh aplikasi.',
  'settings.engineCustom': 'Lingkungan Anda: {path}',
  'settings.engineInstalling': 'Menginstal…',
  'settings.engineMissing': 'Belum diinstal.',
  'settings.engineSetUp': 'Siapkan mesin',
  'settings.engineReinstall': 'Instal ulang',
  'settings.engineUseBuiltIn': 'Gunakan mesin bawaan',
  'settings.engineUseOwnPython': 'Gunakan Python sendiri',
  'settings.engineChooseAnotherPython': 'Pilih Python lain',
  'settings.updates': 'Pembaruan',
  'settings.updatesDisabled': 'Nonaktif selama aplikasi dijalankan dari kode sumber.',
  'settings.updatesLatest': 'Anda sudah memakai versi terbaru.',
  'settings.updatesNotChecked': 'Belum diperiksa.',
  'settings.updatesChecking': 'Memeriksa…',
  'settings.updatesAvailable': 'Versi {version} tersedia untuk diunduh.',
  'settings.updatesDownloading': 'Mengunduh versi {version}, {percent}%',
  'settings.updatesReady': 'Versi {version} sudah siap. Akan diinstal saat aplikasi dimulai ulang.',
  'settings.updatesCheckNow': 'Periksa sekarang',
  'settings.updatesDownload': 'Unduh',
  'settings.updatesRestart': 'Mulai ulang untuk memperbarui',
  'settings.updatesTryAgain': 'Coba lagi',
  'settings.updatesDownloadFromGitHub': 'Unduh dari GitHub',
  'settings.autoUpdate': 'Periksa pembaruan secara otomatis',
  'settings.autoUpdateHint':
    'Mencari versi baru di GitHub saat aplikasi dibuka dan setiap beberapa jam.',
  'settings.about': 'Mengenai',
  'settings.aboutHint': 'Versi {version}. Gratis dan sumber terbuka.',
  'settings.aboutOpen': 'Mengenai dan penafian',

  // About the app and its makers.
  'about.title': 'Mengenai MonstarX Studio',
  'about.pages': 'Halaman',
  'about.pageAbout': 'Mengenai',
  'about.pageDisclaimer': 'Penafian',
  'about.version': 'Versi {version}',
  'about.summary':
    'Jalankan model lokal dari folder di komputer Anda, dengan adaptor opsional, di balik jendela obrolan yang rapi dan API lokal.',
  'about.openSource':
    'MonstarX Studio adalah proyek sumber terbuka. Siapa pun boleh menggunakannya, membaca kodenya, mengubahnya, dan membagikannya di bawah lisensi {license}.',
  'about.author': 'Pembuat',
  'about.company': 'Perusahaan',
  'about.source': 'Kode sumber',
  'about.sourceValue': 'Sumber terbuka',
  'about.viewOnGitHub': 'Lihat di GitHub',
  'about.responsibility':
    'Dibuat hanya untuk eksperimen dan penelitian. Anda bertanggung jawab atas model yang Anda jalankan dan atas apa yang Anda lakukan dengannya.',
  'about.readDisclaimer': 'Baca penafian',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Hanya untuk eksperimen dan penelitian. Anda bertanggung jawab atas model yang Anda jalankan.',
  'disclaimerNote.link': 'Penafian',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Salin kode',

  // What inspection finds wrong with a model folder.
  'model.issue.notAFolder.message': 'Ini bukan folder.',
  'model.issue.notAFolder.hint': 'Pilih folder yang berisi file model.',
  'model.issue.isAdapter.message': 'Folder ini adalah adaptor, bukan model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Pilih model yang menjadi dasar pembuatan adaptor ini, lalu tambahkan folder ini dengan “{button}”.',
  'model.issue.noConfig.message': 'Folder ini tidak memiliki config.json yang dapat dibaca.',
  'model.issue.noConfig.hint': 'Folder model memerlukan config.json di samping file bobotnya.',
  'model.issue.unsupportedArchitecture.message':
    'Mesin yang terinstal belum dapat menjalankan arsitektur "{architecture}".',
  'model.issue.unsupportedArchitecture.hint':
    'Mesin yang lebih baru mungkin mendukungnya. Periksa pembaruan di Pengaturan.',
  'model.issue.gguf.message': 'Model GGUF belum didukung.',
  'model.issue.gguf.hint':
    'Dukungan GGUF melalui llama.cpp sudah direncanakan. Untuk saat ini, pilih model MLX.',
  'model.issue.noWeights.message': 'Folder ini tidak berisi bobot model.',
  'model.issue.noWeights.hint': 'Pilih folder yang berisi file .safetensors dan config.json.',
  'model.issue.pytorch.message': 'Ini model PyTorch, bukan hasil konversi MLX.',
  'model.issue.pytorch.hint':
    'Konversikan dengan mlx_lm.convert, atau unduh versi MLX model tersebut.',
  'model.issue.unreadableWeights.message': '{file} tidak dapat dibaca.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Unduhan mungkin belum lengkap.',
  'model.issue.memoryTight.message':
    'Model ini memerlukan sebagian besar memori GPU komputer ini ({size} dari {limit}).',
  'model.issue.memoryTight.hint':
    'Tutup aplikasi lain sebelum memuatnya, dan jaga agar konteks tetap pendek.',
  'model.issue.memoryTooLarge.message':
    'Model ini lebih besar daripada memori GPU komputer ini ({size} dari {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Model akan berjalan sangat lambat atau gagal dimuat. Kuantisasi yang lebih kecil akan bekerja lebih baik.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Ini adaptor PyTorch (PEFT), bukan adaptor MLX.',
  'adapter.issue.pytorch.hint':
    'Model MLX memerlukan adaptor yang dilatih atau dikonversi dengan mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Folder ini bukan adaptor MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Folder adaptor berisi {weights} dan {config}.',
  'adapter.issue.unreadable': 'Adaptor tidak dapat dibaca.',
  'adapter.issue.wrongModel.message': 'Adaptor ini dibuat untuk model lain, bukan {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} dari {total} lapisan yang diubahnya tidak ada di model ini.',
  'adapter.issue.wrongSize.message': 'Adaptor ini tidak cocok dengan {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} dari {total} lapisan yang diubahnya berbeda ukuran di model ini.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Mesin tidak dapat diinstal.',
  'environment.error.installFailed.hint': 'Periksa koneksi internet Anda, lalu coba lagi.',
  'environment.error.customPython.message':
    'Lingkungan Python yang Anda pilih tidak dapat menjalankan model MLX.',
  'environment.error.customPython.hint':
    'Instal mlx-lm ke dalamnya, atau kembali ke mesin bawaan di Pengaturan.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Mesin belum disiapkan.',
  'engine.error.notSetUp.hint': 'Selesaikan penyiapan mesin, lalu muat model lagi.',
  'engine.error.noFreePort': 'Tidak ditemukan port jaringan yang bebas di komputer ini.',
  'engine.error.portTaken.message':
    'Aplikasi lain mulai memakai port {port} saat model sedang dimuat.',
  'engine.error.portTaken.hint': 'Muat model lagi, atau pilih port lain di Pengaturan.',
  'engine.error.unsupportedArchitecture.message':
    'Mesin tidak dapat menjalankan arsitektur "{architecture}".',
  'engine.error.unsupportedArchitecture.hint':
    'Mesin yang lebih baru mungkin mendukungnya. Periksa pembaruan di Pengaturan.',
  'engine.error.outOfMemory.message': 'Komputer ini kehabisan memori saat memuat model.',
  'engine.error.outOfMemory.hint':
    'Tutup aplikasi lain dan coba lagi, atau gunakan model yang lebih kecil.',
  'engine.error.missingFiles.message': 'Ada file yang hilang dari folder model.',
  'engine.error.missingFiles.hint': 'Pastikan unduhan sudah selesai, lalu pilih foldernya lagi.',
  'engine.error.unreadableModel.message': 'Mesin tidak dapat membaca model ini.',
  'engine.error.unreadableModel.hint':
    'Model ini dikonversi dengan tata letak atau untuk versi mesin yang tidak dipahami mesin ini.',
  'engine.error.loadFailed.message': 'Model tidak dapat dimuat.',
  'engine.error.loadFailed.hint': 'Detailnya menunjukkan apa yang dilaporkan mesin.',
  'engine.error.notAnswering.message': 'Mesin sudah memuat model tetapi tidak mulai menjawab.',
  'engine.error.notAnswering.hint':
    'Muat model lagi. Jika terus terjadi, coba port lain di Pengaturan.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Mesin kehabisan memori lalu berhenti.',
  'engine.error.crashedOutOfMemory.hint':
    'Muat model lagi dengan konteks yang lebih pendek, atau tutup aplikasi lain.',
  'engine.error.crashed.message': 'Mesin berhenti secara tak terduga.',
  'engine.error.crashed.hint': 'Muat model lagi untuk melanjutkan.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Belum ada model yang dimuat.',
  'chat.error.noModel.hint': 'Muat model terlebih dahulu.',
  'chat.error.overContextLimit':
    'Percakapan ini memerlukan {needed} token, tetapi batas konteksnya {limit}. Mulai obrolan baru, persingkat pesan, atau naikkan batas konteks.',
  'chat.error.noAnswer.message': 'Mesin tidak dapat menjawab.',
  'chat.error.noAnswer.hint': 'Detailnya menunjukkan apa yang dilaporkannya.',
  'chat.error.notResponding.message': 'Mesin berhenti merespons.',
  'chat.error.notResponding.hint': 'Muat model lagi untuk melanjutkan.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Tidak dapat memeriksa pembaruan.',
  'updates.error.checkFailed.hint': 'Periksa koneksi internet Anda dan coba lagi.',
  'updates.error.installFailed.message': 'Pembaruan tidak dapat diinstal.',
  'updates.error.installFailed.hint':
    'Sebagai gantinya, Anda dapat mengunduh versi baru dari GitHub.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Folder itu tidak dipilih di aplikasi ini.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Pilih interpreter Python',
  'dialog.choosePython.message': 'Pilih file python dari lingkungan yang sudah terinstal mlx-lm.',
  'dialog.choosePython.button': 'Gunakan Python Ini',
  'dialog.chooseModel.title': 'Pilih folder model',
  'dialog.chooseModel.button': 'Pilih Model',
  'dialog.chooseAdapter.title': 'Pilih folder adaptor',
  'dialog.chooseAdapter.button': 'Pilih Adaptor',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Mengenai {app}',
  'menu.app.settings': 'Pengaturan…',
  'menu.app.services': 'Layanan',
  'menu.app.hide': 'Sembunyikan {app}',
  'menu.app.hideOthers': 'Sembunyikan Lainnya',
  'menu.app.showAll': 'Tampilkan Semua',
  'menu.app.quit': 'Keluar dari {app}',
  'menu.file.title': 'File',
  'menu.file.newChat': 'Obrolan Baru',
  'menu.file.openModel': 'Buka Model…',
  'menu.file.closeWindow': 'Tutup Jendela',
  'menu.edit.title': 'Edit',
  'menu.edit.undo': 'Urungkan',
  'menu.edit.redo': 'Ulang',
  'menu.edit.cut': 'Potong',
  'menu.edit.copy': 'Salin',
  'menu.edit.paste': 'Tempel',
  'menu.edit.selectAll': 'Pilih Semua',
  'menu.view.title': 'Lihat',
  'menu.view.toggleSidebar': 'Tampilkan/Sembunyikan Bar Samping',
  'menu.view.toggleModelPanel': 'Tampilkan/Sembunyikan Panel Model',
  'menu.view.actualSize': 'Ukuran Sebenarnya',
  'menu.view.zoomIn': 'Perbesar',
  'menu.view.zoomOut': 'Perkecil',
  'menu.view.toggleFullScreen': 'Masuk/Keluar Layar Penuh',
  'menu.window.title': 'Jendela',
  'menu.window.minimize': 'Kecilkan',
  'menu.window.zoom': 'Zoom',
  'menu.window.bringAllToFront': 'Bawa Semua ke Depan',
  'menu.help.title': 'Bantuan',
  'menu.help.disclaimer': 'Penafian',
  'menu.help.github': '{app} di GitHub',
  'menu.help.reportProblem': 'Laporkan Masalah',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Rendah',
  'reasoning.effort.medium': 'Sedang',
  'reasoning.effort.high': 'Tinggi',
  'reasoning.effort.xhigh': 'Sangat tinggi',
  'reasoning.effort.max': 'Maksimal',
}
