import type { Messages } from '..'

/** Indonesian. */
export const id: Messages = {
  'router.review': 'Tinjau dengan model lain',
  'router.reviewPrompt': 'Tinjau jawaban ini. Temukan kesalahan dan sarankan perbaikan.',
  'router.needKey': 'Hubungkan kunci API OpenRouter Anda',
  'router.getKey': 'Dapatkan kunci API',
  'router.notice':
    'Pesan dan lampiran Anda dikirim ke OpenRouter dan penyedia model. Tarif OpenRouter Anda berlaku.',
  'router.search': 'Cari model atau penyedia',
  'router.free': 'Gratis',
  'router.noMatches': 'Tidak ada model yang cocok dengan filter.',
  'router.compare': 'Bandingkan dengan model lokal',
  'router.chooseLocal': 'Muat model lokal untuk membandingkan.',
  'router.loadLocal': 'Muat {model} untuk melanjutkan perbandingan.',
  'router.pairedHint':
    'Kedua model menjawab setiap pesan. Untuk pertanyaan lanjutan, masing-masing hanya melihat jawabannya sendiri sebelumnya.',
  'router.follow': 'Lanjutkan dengan model ini',
  'router.context': '{count} token konteks',
  'router.rates': '{input} masukan · {output} keluaran per sejuta token',
  'router.catalogError': 'OpenRouter tidak dapat menampilkan daftar model Anda.',
  'router.keyStorage': 'Penyimpanan kunci yang aman tidak tersedia di komputer ini.',
  'router.unavailable': 'Kunci ini tidak lagi dapat mengakses model tersebut.',
  'router.interrupted': 'Penyedia menghentikan jawaban.',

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
  'welcomeStore.title': 'Selamat datang di MonstarX Studio',
  'welcomeStore.intro': 'Model AI canggih yang berjalan langsung di komputer Anda.',
  'welcomeStore.pointOffline':
    'Berfungsi offline. Di pesawat, di kereta, di mana saja: begitu model ada di komputer Anda, koneksi internet tidak diperlukan lagi.',
  'welcomeStore.pointFree': 'Obrolan lokal gratis, tanpa akun atau biaya per token.',
  'welcomeStore.pointPrivate': 'Dalam obrolan lokal, pesan dan berkas Anda tetap di komputer ini.',
  'welcomeStore.pointCareful':
    'Seperti AI mana pun, model dapat membuat kesalahan, jadi periksa kembali hal-hal yang penting. Anda dapat melaporkan balasan langsung dari aplikasi.',
  'welcomeStore.start': 'Mulai',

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
  'common.memoryInUse': 'Menggunakan {size} memori',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Belum tersedia untuk komputer ini',
  'unsupported.body':
    'MonstarX Studio menjalankan model dengan MLX di Mac dengan Apple silicon, dan dengan llama.cpp di Windows. Aplikasi ini tidak dapat menjalankannya di komputer ini.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Siap · di {host}',
  'topBar.modelLoading': 'Memuat {model}',
  'topBar.modelFailed': '{model} gagal dimuat',
  'topBar.noModel': 'Belum ada model yang dimuat',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Siap kapan pun Anda siap',
  'conversation.emptyBody': '{model} sudah dimuat dan berjalan sepenuhnya di komputer ini.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} berjalan di {host}. Pesan Anda dikirim ke sana melalui jaringan.',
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
  'report.open': 'Laporkan balasan ini',
  'report.title': 'Laporkan balasan ini',
  'report.intro':
    'Jika suatu balasan berbahaya atau menyinggung, harap beri tahu kami. Aplikasi email Anda akan terbuka dengan laporan untuk {email}, dan tidak ada yang terkirim sebelum Anda mengirimnya.',
  'report.contents':
    'Laporan ini berisi balasan, nama model, dan versi aplikasi. Pesan Anda tidak disertakan; tambahkan jika dirasa membantu.',
  'report.prompt': 'Apa yang salah dengan balasan ini?',
  'report.send': 'Buka Email',
  'report.copy': 'Salin Laporan',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'File terlampir memakai sekitar {count} token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Lampirkan file',
  'composer.dropFiles': 'Lepaskan file di sini untuk melampirkannya',
  'composer.removeFile': 'Hapus {name}',
  'composer.readingFile': 'Membaca…',
  'composer.dismissProblems': 'Tutup',
  'composer.imagesNotRead':
    'Model ini tidak dapat membaca gambar. Hapus gambar tersebut untuk mengirim pesan.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Sekitar {count} token',
  'attachment.viewImage': 'Lihat {name}',
  'attachment.viewText': 'Tampilkan teks yang dibaca dari {name}',
  'attachment.textNote': 'Inilah teks yang dibaca model dari file ini.',
  'attachment.problem.unsupported':
    '{name} tidak dapat dilampirkan. Anda dapat melampirkan file teks dan kode, PDF, file Word, Excel, PowerPoint, dan OpenDocument, serta gambar.',
  'attachment.problem.convertFirst':
    '{name} menggunakan format lama atau format Apple. Untuk melampirkannya, simpan sebagai PDF, atau sebagai file Word, Excel, atau PowerPoint dengan format yang lebih baru.',
  'attachment.problem.imageFormat':
    '{name} memiliki format gambar yang tidak dapat dibaca di sini. Lampirkan PNG, JPEG, WebP, atau GIF sebagai gantinya.',
  'attachment.problem.imagesUnsupported':
    '{name} adalah gambar, sedangkan model ini tidak dapat membaca gambar.',
  'attachment.problem.tooLarge': '{name} terlalu besar untuk dilampirkan.',
  'attachment.problem.tooLong':
    '{name} berisi lebih banyak teks daripada yang dapat dibaca model sekaligus.',
  'attachment.problem.noText':
    '{name} tidak memiliki teks untuk dibaca. Dokumen hasil pindaian hanya berisi gambar halamannya.',
  'attachment.problem.locked':
    '{name} dilindungi kata sandi. Simpan salinan tanpa kata sandi untuk melampirkannya.',
  'attachment.problem.unreadable': '{name} tidak dapat dibaca. File ini mungkin rusak.',
  'attachment.problem.tooMany': 'Satu pesan dapat berisi hingga {count} file.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Ucapkan halo dan perkenalkan diri Anda dalam satu kalimat singkat.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Pilih model',
  'chooser.intro':
    'Unduh salah satu model di bawah, atau buka folder model MLX di komputer ini. Anda dapat menambahkan adaptor sebelum model dimuat.',
  'chooser.chooseFolder': 'Pilih folder model',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Unduh salah satu model di bawah, atau buka file model GGUF di komputer ini. Anda dapat menambahkan adaptor sebelum model dimuat.',
  'chooser.chooseFile': 'Pilih file GGUF',
  'chooser.loadedNow': 'Termuat saat ini',
  'chooser.inMemory': '{size} di memori',
  'chooser.unload': 'Keluarkan',
  'chooser.connect': 'Sambungkan ke server',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Di {host}',
  'chooser.disconnect': 'Putuskan sambungan',

  // Connecting to a model on another computer.
  'connect.title': 'Sambungkan ke server',
  'connect.intro':
    'Anda dapat mengobrol dengan model yang berjalan di komputer lain: MonstarX Studio lain yang membagikan modelnya, LM Studio, Ollama, atau server apa pun dengan API yang kompatibel dengan OpenAI.',
  'connect.found': 'Di jaringan ini',
  'connect.search': 'Cari di jaringan',
  'connect.searching': 'Mencari…',
  'connect.looking': 'Sedang mencari…',
  'connect.nothingFound':
    'Belum ada yang ditemukan. MonstarX Studio lain yang membagikan model akan muncul di sini secara otomatis. Cari di jaringan untuk menemukan LM Studio dan Ollama di komputer lain.',
  'connect.thisComputer': 'Komputer ini',
  'connect.address': 'Alamat',
  'connect.addressPlaceholder': '192.168.1.20 atau studio.local:8090',
  'connect.key': 'Kunci akses',
  'connect.keyPlaceholder': 'Jika server memilikinya',
  'connect.connect': 'Sambungkan',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Server',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} di {host}',
  'connect.use': 'Gunakan',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Server yang kompatibel dengan OpenAI',

  'connections.title': 'Dibagikan di jaringan ini',
  'connections.none': 'Tidak ada komputer yang terhubung',
  'connections.one': '1 komputer terhubung',
  'connections.many': '{count} komputer terhubung',
  'connections.replying': 'Sedang menulis balasan',
  'connections.present': 'Terhubung',
  'connections.activeNow': 'Aktif sekarang',
  'connections.lastSeen': 'Permintaan terakhir {time}',
  'connections.computerReplying': '{computer} (sedang menulis balasan)',
  'connections.hint': 'Komputer lain terhubung dengan alamat ini dan kunci akses di Pengaturan.',
  'connections.settings': 'Pengaturan berbagi',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Model Anda',
  'chooser.deleteModel': 'Hapus model',
  'chooser.confirmDelete': 'Hapus',
  'chooser.removeFromList': 'Hapus dari daftar',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Unduh model',
  'download.button': 'Unduh',
  'download.open': 'Buka',
  'download.resume': 'Lanjutkan',
  'download.retry': 'Coba lagi',
  'download.cancel': 'Batalkan unduhan',
  // Shown while another download runs first.
  'download.waiting': 'Menunggu',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': '{time} lagi',
  'download.paused': 'Dijeda pada {percent}',
  'download.showMore':
    'Tampilkan {count} model lain yang memerlukan lebih banyak memori daripada yang dimiliki komputer ini',
  'download.showLess': 'Sembunyikan model yang memerlukan lebih banyak memori',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Unduhan disimpan di {folder}.',
  'download.changeFolder': 'Ubah',
  'download.changeFolderBusy': 'Folder dapat diubah setelah unduhan selesai.',
  'download.sourceLink': 'Buka model aslinya di Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Tampilkan detail',
  'download.hideDetails': 'Sembunyikan detail',
  'download.madeBy': 'Dibuat oleh',
  'download.released': 'Dirilis',
  'download.parameters': 'Parameter',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} aktif',
  'download.license': 'Lisensi',
  'download.original': 'Model asli',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Diunduh dari',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Sehari-hari',
  'download.strength.reasoning': 'Penalaran',
  'download.strength.coding': 'Pemrograman',
  'download.strength.lightweight': 'Kecil dan cepat',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Semua model',
  'modelReview.showInFolder': 'Tampilkan di folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Arsitektur',
  'modelReview.size': 'Ukuran',
  'modelReview.fits': 'Memori mencukupi',
  'modelReview.tightFit': 'Memori nyaris penuh',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Sebagian di prosesor',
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
  'modelReview.engineSetup':
    'Model ini berjalan pada versi mesin yang lebih baru. Versi tersebut diinstal saat model pertama kali dimuat. Prosesnya memakan waktu beberapa menit dan hanya dilakukan sekali.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Memuat {size} ke memori',
  'modelLoading.engineSetup': 'Menginstal versi mesin yang diperlukan model ini',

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
  'modelPanel.disconnect': 'Putuskan sambungan',
  'modelPanel.thinking': 'Berpikir',
  'modelPanel.thinkingHint':
    'Memungkinkan model bernalar sebelum menjawab. Lebih lambat, sering kali lebih baik.',
  'modelPanel.thinkingOn': 'Aktif',
  'memorySaver.label': 'Penghemat memori',
  'memorySaver.compact': 'Batch lebih kecil',
  'memorySaver.compactHint':
    'Batch yang lebih kecil mengurangi penggunaan memori sementara. Seluruh model tetap dimuat dan balasan mungkin lebih lama.',
  'memorySaver.hint':
    'Menggunakan SSD agar model hanya memakai memori sebesar ini. Modelnya sama, tetapi balasan lebih lambat. Makin besar memorinya, makin cepat balasannya.',
  'memorySaver.imagesHint': 'Gambar memerlukan 10 GB.',
  'memorySaver.draftHint': 'Penggunaan pertama mengunduh {size}.',
  'memorySaver.dense':
    'Pilihan 5 GB, 10 GB dan 15 GB memerlukan model mixture-of-experts, yang hanya memakai sebagian bobotnya untuk setiap kata.',
  'memorySaver.incompatible':
    'Pilihan 5 GB, 10 GB dan 15 GB memerlukan model MLX yang kompatibel tanpa adaptor.',
  'memorySaver.draft': 'Menyiapkan model draf…',
  'modelPanel.thinkingOff': 'Nonaktif',
  'modelPanel.context': 'Konteks',
  'modelPanel.contextHint':
    'Seberapa banyak isi obrolan yang dilihat model sekaligus. Makin besar, makin banyak memori yang dipakai.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Model dimuat dengan {loaded} token. Muat ulang model untuk memakai konteks yang lebih panjang.',
  'modelPanel.reload': 'Muat ulang',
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
  'modelPanel.server': 'Server',
  'modelPanel.serverIntro':
    'Model ini berjalan di komputer lain. Pesan dan file Anda dikirim ke sana melalui jaringan.',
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
  'engineSetup.installingIntroShipped':
    'Proses ini sebentar saja dan hanya dilakukan saat pertama kali.',
  'engineSetup.stepTools': 'Unduh penginstal',
  'engineSetup.stepPython': 'Instal Python',
  'engineSetup.stepEngine': 'Instal mesin MLX',
  'engineSetup.stepVerify': 'Periksa apakah berfungsi',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio menjalankan model dengan llama.cpp. Penyiapan mengunduh versi yang sesuai dengan kartu grafis komputer ini ke folder milik aplikasi ini sendiri. Tidak ada hal lain di komputer ini yang berubah.',
  'engineSetup.installingIntroLlama':
    'Proses ini memakan waktu satu atau dua menit dan hanya dilakukan sekali.',
  'engineSetup.stepDownload': 'Unduh llama.cpp',
  'engineSetup.stepGraphics': 'Periksa kartu grafis',

  // Settings.
  'settings.title': 'Pengaturan',
  'settings.appearance': 'Tampilan',
  'settings.themeSystem': 'Sistem',
  'settings.themeLight': 'Terang',
  'settings.themeDark': 'Gelap',
  'settings.apiPort': 'Port API lokal',
  'settings.apiPortHint':
    'Aplikasi lain mengakses model yang dimuat di {url}. Perubahan berlaku pada pemuatan model berikutnya.',
  'settings.share': 'Bagikan di jaringan ini',
  'settings.shareHint':
    'Memungkinkan komputer lain di jaringan ini mengobrol dengan model yang dimuat di sini, menggunakan kunci akses. macOS mungkin akan bertanya sekali apakah MonstarX Studio boleh menerima koneksi masuk.',
  'settings.shareAddress': 'Alamat',
  'settings.shareKey': 'Kunci akses',
  'settings.shareNewKey': 'Kunci baru',
  'settings.shareKeyHint':
    'Masukkan alamat dan kunci ini di MonstarX Studio pada komputer lain, atau di aplikasi apa pun yang menggunakan API OpenAI. Kunci baru akan memblokir semua komputer yang memakai kunci lama.',
  'settings.shareConnected': 'Terhubung',
  'settings.engine': 'Mesin',
  'settings.engineManaged': 'Diinstal dan dikelola oleh aplikasi.',
  'settings.engineShipped': 'Disertakan dalam aplikasi.',
  'settings.engineCustom': 'Lingkungan Anda: {path}',
  'settings.engineInstalling': 'Menginstal…',
  'settings.engineMissing': 'Belum diinstal.',
  'settings.engineSetUp': 'Siapkan mesin',
  'settings.engineReinstall': 'Instal ulang',
  'settings.engineUseBuiltIn': 'Gunakan mesin bawaan',
  'settings.engineUseOwnPython': 'Gunakan Python sendiri',
  'settings.engineChooseAnotherPython': 'Pilih Python lain',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Kartu grafis tidak ditemukan: model berjalan di prosesor.',
  'settings.engineProcessorChosen':
    'Model berjalan di prosesor, sesuai pengaturan Grafis di bawah.',
  'settings.engineCheckAgain': 'Periksa lagi',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafis',
  'settings.graphicsHint':
    'llama.cpp memiliki versi untuk setiap jenis kartu grafis. “Otomatis” memilih versi tercepat yang dapat dipakai komputer ini. Mengubah pilihan ini akan mengunduh versi tersebut.',
  'settings.graphicsHintShipped':
    '“Otomatis” menjalankan model di kartu grafis jika ada. “Hanya prosesor” menjauhkan model dari kartu grafis.',
  'settings.graphicsAuto': 'Otomatis',
  'settings.graphicsCpu': 'Hanya prosesor',
  'settings.modelsFolder': 'Folder penyimpanan model',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Model yang diunduh disimpan di {folder}.',
  'settings.greeting': 'Model menyapa setelah dimuat',
  'settings.greetingHint':
    'Model menyapa Anda begitu selesai dimuat. Ini sekaligus menjadi pemanasan bagi model, sehingga pesan pertama Anda cepat dijawab.',
  'settings.updates': 'Pembaruan',
  'settings.updatesDisabled': 'Nonaktif selama aplikasi dijalankan dari kode sumber.',
  'settings.updatesAppStore': 'App Store menjaga MonstarX Studio tetap terbaru.',
  'settings.updatesMicrosoftStore': 'Microsoft Store menjaga MonstarX Studio tetap terbaru.',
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
  'settings.advanced': 'Lanjutan',
  'settings.menuBar': 'Tampilkan di bar menu',
  'settings.menuBarHint':
    'Lihat model yang dimuat, memori yang dipakainya, dan siapa yang terhubung, serta keluarkan model, langsung dari bar menu. Saat jendela ditutup, MonstarX Studio tetap berjalan di sana.',
  'settings.tray': 'Tampilkan di baki sistem',
  'settings.trayHint':
    'Lihat model yang dimuat, memori yang dipakainya, dan siapa yang terhubung, serta keluarkan model, langsung dari baki sistem. Saat jendela ditutup, MonstarX Studio tetap berjalan di sana.',
  'settings.openAtLogin': 'Buka saat masuk',
  'settings.openAtLoginHint': 'Menjalankan MonstarX Studio saat Anda masuk ke komputer ini.',
  'settings.openAtLoginFromSource': 'Tersedia di aplikasi yang diinstal.',
  'settings.openAtLoginApproval':
    'Menunggu izin Anda. Nyalakan MonstarX Studio di Pengaturan Sistem, pada Umum › Item Masuk.',
  'settings.openLoginItems': 'Buka Item Masuk',
  'settings.openAtLoginInSystem':
    'Windows membuka MonstarX Studio saat Anda masuk, setelah Anda menyalakannya di Pengaturan, pada Aplikasi › Startup.',
  'settings.openStartupApps': 'Buka Pengaturan Startup',
  'settings.startInMenuBar': 'Mulai di bar menu',
  'settings.startInMenuBarHint':
    'Saat Anda masuk, MonstarX Studio terbuka tanpa jendela. Buka jendelanya dari bar menu bila Anda membutuhkannya.',
  'settings.startInTray': 'Mulai di baki sistem',
  'settings.startInTrayHint':
    'Saat Anda masuk, MonstarX Studio terbuka tanpa jendela. Buka jendelanya dari baki sistem bila Anda membutuhkannya.',
  'settings.startupModel': 'Muat model saat aplikasi dibuka',
  'settings.startupModelHint':
    'Setiap kali MonstarX Studio dibuka, model ini dimuat dengan pengaturan tersimpannya, siap untuk Anda, aplikasi lain, dan komputer lain.',
  'settings.startupModelNone': 'Tidak ada',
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
  'about.privacy': 'Privasi',
  'about.privacyValue': 'Tidak mengumpulkan data',
  'about.privacyPolicy': 'Kebijakan privasi',
  'about.responsibility':
    'Dibuat hanya untuk eksperimen dan penelitian. Anda bertanggung jawab atas model yang Anda jalankan dan atas apa yang Anda lakukan dengannya.',
  'about.readDisclaimer': 'Baca penafian',
  'about.responsibilityStore':
    'Model berjalan di komputer Anda dan dapat membuat kesalahan. Anda yang memilih model yang Anda jalankan, dan Anda bertanggung jawab atas cara Anda menggunakan balasannya.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Hanya untuk eksperimen dan penelitian. Anda bertanggung jawab atas model yang Anda jalankan.',
  'disclaimerNote.link': 'Penafian',
  'disclaimerNote.textStore':
    'Model dapat membuat kesalahan. Periksa kembali hal-hal yang penting.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Salin kode',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Model ini sudah tidak ada di sana.',
  'model.issue.missing.hint':
    'Model ini telah dipindahkan atau dihapus, atau berada di drive yang tidak tersambung.',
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
  'model.issue.gguf.message': 'Model GGUF belum dapat berjalan di Mac.',
  'model.issue.gguf.hint':
    'Model GGUF dapat dijalankan di MonstarX Studio untuk Windows. Di Mac, pilih model MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Ini bukan model GGUF.',
  'model.issue.notGguf.hint': '{reason} Pilih file .gguf.',
  'model.issue.chooseGguf.hint': 'Pilih file .gguf model tersebut.',
  'model.issue.ggufFolder.message':
    'Folder ini berisi file GGUF. Buka salah satu file tersebut sebagai gantinya.',
  'model.issue.ggufIsAdapter.message': 'File ini adalah adaptor, bukan model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Pilih model yang menjadi dasar pembuatan adaptor ini, lalu tambahkan file ini dengan “{button}”.',
  'model.issue.ggufIsProjector.message':
    'File ini adalah bagian pengolah gambar dari sebuah model, bukan model itu sendiri.',
  'model.issue.ggufIsProjector.hint':
    'Pilih file .gguf utama model tersebut. Aplikasi akan menemukan file ini di sampingnya dan memakainya untuk gambar.',
  'model.issue.ggufNotFirstPart.message':
    'Ini salah satu bagian dari model yang dipecah menjadi beberapa file.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Pilih bagian pertama, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Salah satu bagian model ini tidak ada: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Model ini dipecah menjadi {parts} file. Simpan semuanya di folder yang sama.',
  'model.issue.mlxNeedsMac.message': 'Ini model MLX, yang hanya berjalan di Mac.',
  'model.issue.mlxNeedsMac.hint': 'Unduh versi GGUF model tersebut, lalu pilih file .gguf-nya.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Model ini memerlukan sebagian besar memori komputer ini ({size} dari {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Model ini lebih besar daripada memori komputer ini ({size} dari {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Model ini lebih besar daripada memori kartu grafis ({size} dari {limit}).',
  'model.issue.memoryPartial.hint':
    'Sebagian model akan berjalan di prosesor, yang lebih lambat. Kuantisasi yang lebih kecil berjalan lebih cepat.',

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
  'adapter.issue.notGgufAdapter.message': 'File ini bukan adaptor GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Model GGUF memerlukan adaptor LoRA yang dikonversi ke GGUF, misalnya dengan convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Adaptor ini dibuat untuk arsitektur {adapter}, sedangkan model ini menggunakan {model}.',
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'File gambar di samping model ini tidak cocok dengan model tersebut.',
  'engine.error.projector.hint':
    'Ganti file mmproj di foldernya dengan file yang dibuat untuk model ini, atau hapus file tersebut untuk memuat model tanpa gambar.',
  'engine.error.adapter.message': 'Adaptor tidak cocok dengan model ini.',
  'engine.error.adapter.hint': 'Pilih adaptor yang dibuat untuk model ini.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Unduhan terhenti.',
  'library.error.network.hint':
    'Periksa koneksi internet Anda, lalu klik “Coba lagi”. Unduhan akan dilanjutkan dari titik terhentinya.',
  'library.error.damaged.message': 'Ada file unduhan yang rusak.',
  'library.error.damaged.hint': 'Klik “Coba lagi” untuk mengunduhnya ulang.',
  'library.error.unavailable.message': 'Hugging Face tidak lagi menyediakan model ini.',
  'library.error.unavailable.hint':
    'Model ini mungkin telah dipindahkan atau dijadikan privat. Versi aplikasi yang lebih baru mungkin akan mencantumkannya lagi.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Ruang kosong tidak cukup.',
  'library.error.diskFull.hint':
    'Unduhan ini memerlukan {size} lagi, sedangkan ruang kosong yang tersedia hanya {free}. Kosongkan ruang atau pilih folder penyimpanan model lain, lalu klik “Coba lagi”.',
  'library.error.diskFullNow.hint':
    'Disk penuh saat pengunduhan berlangsung. Kosongkan ruang, lalu klik “Coba lagi”.',
  'library.error.folder.message': 'Folder penyimpanan model tidak dapat ditulisi.',
  'library.error.folder.hint': 'Pilih folder penyimpanan model lain, lalu klik “Coba lagi”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Sudah ada folder dengan nama ini di folder penyimpanan model.',
  'library.error.exists.hint': 'Pindahkan atau ganti nama {folder}, lalu klik “Coba lagi”.',
  'library.error.notInFolder':
    'Hanya model di folder penyimpanan model yang dapat dihapus di sini.',
  'library.error.inUse': 'Model ini sedang termuat. Keluarkan model ini sebelum menghapusnya.',
  'library.error.busy': 'Tunggu hingga unduhan selesai sebelum mengganti folder penyimpanan model.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Masukkan alamat seperti 192.168.1.20 atau studio.local:8090.',
  'network.error.unreachable':
    'Tidak ada respons dari {address}. Periksa alamatnya, dan pastikan komputer lain itu menyala, terhubung ke jaringan ini, dan sedang berbagi.',
  'network.error.keyNeeded': 'Server ini memerlukan kunci akses.',
  'network.error.keyRefused': 'Server tidak menerima kunci akses tersebut.',
  'network.error.notModelServer': '{address} merespons, tetapi bukan server model.',
  'network.error.noModels': 'Server ini tidak memiliki model untuk diajak mengobrol.',
  'network.error.modelGone': 'Server tidak lagi menyediakan model tersebut.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} berhenti merespons.',
  'network.error.lostHint':
    'Pastikan komputer lain itu menyala dan terhubung ke jaringan ini, lalu coba lagi.',
  'network.error.shareFailed': 'Tidak dapat mulai berbagi di port {port}.',
  'network.error.shareFailedHint':
    'Mungkin ada aplikasi lain yang memakai port itu. Tutup aplikasi itu, lalu matikan berbagi dan nyalakan lagi.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Folder itu tidak dipilih di aplikasi ini.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Pilih interpreter Python',
  'dialog.choosePython.message': 'Pilih file python dari lingkungan yang sudah terinstal mlx-lm.',
  'dialog.choosePython.button': 'Gunakan Python Ini',
  'dialog.chooseModel.title': 'Pilih folder model',
  'dialog.chooseModel.button': 'Pilih Model',
  'dialog.chooseGguf.title': 'Pilih file model GGUF',
  'dialog.chooseAdapter.title': 'Pilih folder adaptor',
  'dialog.chooseGgufAdapter.title': 'Pilih file adaptor GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Model GGUF',
  'dialog.chooseAdapter.button': 'Pilih Adaptor',
  'dialog.chooseModelsFolder.title': 'Pilih tempat menyimpan model yang diunduh',
  'dialog.chooseModelsFolder.button': 'Gunakan Folder Ini',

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

  'tray.unload': 'Keluarkan Model',
  'tray.stopLoading': 'Hentikan Pemuatan',
  'tray.load': 'Muat Model',
  'tray.noModels': 'Belum ada model',
  'tray.allModels': 'Semua Model…',
  'tray.share': 'Bagikan di Jaringan Ini',
  'tray.open': 'Buka {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimal',
  'reasoning.effort.low': 'Rendah',
  'reasoning.effort.medium': 'Sedang',
  'reasoning.effort.high': 'Tinggi',
  'reasoning.effort.xhigh': 'Sangat tinggi',
  'reasoning.effort.max': 'Maksimal',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agen',
  'agent.menuTitle': 'Biarkan model yang mengerjakannya',
  'agent.menuBody':
    'Di folder yang Anda pilih, model membaca, menulis, dan menata file, menjalankan perintah, serta memakai konektor Anda.',
  'agent.chooseFolder': 'Pilih folder…',
  'agent.newFolder': 'Mulai dengan folder kosong',
  'agent.recentFolders': 'Folder terbaru',
  'agent.connectors': 'Konektor…',
  'agent.turnOff': 'Nonaktifkan',
  'agent.noTools':
    '{model} tidak dapat menggunakan alat, jadi tidak dapat bekerja sebagai agen. Pilih model yang bisa.',
  'agent.mode.label': 'Kapan agen bertanya',
  'agent.mode.ask': 'Tanya dulu',
  'agent.mode.askHint':
    'Anda melihat setiap perubahan dan perintah, lalu mengizinkannya, sebelum dijalankan.',
  'agent.mode.auto': 'Bekerja sendiri',
  'agent.mode.autoHint':
    'Agen mengubah file dan menjalankan perintah di folder ini tanpa bertanya. Agen bertanya sebelum melakukan apa pun yang jangkauannya lebih jauh.',
  'agent.mode.autoHintCommands':
    'Agen mengubah file di folder ini tanpa bertanya. Agen bertanya sebelum menjalankan setiap perintah.',
  'agent.empty.title': 'Apa yang perlu dikerjakan?',
  'agent.empty.body':
    '{model} bekerja di “{folder}”. Anda melihat setiap langkah, dan dapat mengurungkan apa yang diubahnya.',
  'agent.empty.context':
    'Model ini sekarang memiliki ruang untuk {count} token. Agen bekerja lebih baik dengan ruang yang lebih besar.',
  'agent.empty.raise': 'Gunakan {count}',
  'agent.sentTo': 'Apa yang dibacanya di folder ini dikirim ke {place}, tempat model ini berjalan.',
  'agent.placeholder': 'Jelaskan tugasnya',
  'agent.contextHint':
    '{used} dari {limit} token terpakai. Jika obrolan melebihi konteks, bagian awalnya diringkas.',
  'agent.step.read': 'Baca',
  'agent.step.list': 'Lihat isi',
  'agent.step.search': 'Cari',
  'agent.step.write': 'Tulis',
  'agent.step.edit': 'Edit',
  'agent.step.move': 'Pindahkan',
  'agent.step.delete': 'Hapus',
  'agent.step.folder': 'Folder baru',
  'agent.step.sum': 'Hitung',
  'agent.step.command': 'Jalankan',
  'agent.status.preparing': 'Sedang ditulis',
  'agent.status.asking': 'Menunggu Anda',
  'agent.status.running': 'Sedang berjalan',
  'agent.status.done': 'Selesai',
  'agent.status.failed': 'Gagal',
  'agent.status.refused': 'Tidak diizinkan',
  'agent.status.stopped': 'Dihentikan',
  'agent.step.noOutput': 'Tidak ada keluaran',
  'agent.step.notShown': 'Isinya tidak ditampilkan: bukan teks, atau terlalu besar.',
  'agent.writing': 'Menulis langkah berikutnya, {count} token',
  'agent.compacted': 'Bagian awal obrolan ini telah diringkas agar tersedia ruang.',
  'agent.ask.change': 'Izinkan perubahan ini?',
  'agent.ask.command': 'Jalankan perintah ini?',
  'agent.ask.connector': 'Gunakan {connector}?',
  'agent.ask.reachFolder':
    'Perintah ini hanya dapat mengubah file di folder ini, dan tidak memiliki akses internet.',
  'agent.ask.reachInternet':
    'Perintah ini menggunakan internet, dan hanya dapat mengubah file di folder ini.',
  'agent.ask.reachAll': 'Perintah ini dapat mengakses semua yang dapat Anda akses di komputer ini.',
  'agent.ask.gitHook':
    'Git menjalankan file ini dengan sendirinya, misalnya saat Anda melakukan commit. Izinkan hanya jika Anda tahu apa yang dilakukannya.',
  'agent.ask.allow': 'Izinkan',
  'agent.ask.always': 'Selalu di obrolan ini',
  'agent.ask.alwaysChanges':
    'Mengizinkan setiap perubahan file di folder ini hingga akhir obrolan ini',
  'agent.ask.alwaysCommands':
    'Mengizinkan setiap perintah yang jangkauannya tidak melebihi perintah ini hingga akhir obrolan ini',
  'agent.ask.alwaysThis':
    'Hanya mengizinkan hal yang persis sama dengan ini hingga akhir obrolan ini',
  'agent.ask.alwaysTool':
    'Mengizinkan alat ini, apa pun yang diminta darinya, hingga akhir obrolan ini',
  'agent.ask.no': 'Jangan izinkan',
  'agent.changed': 'File yang diubah: {count}',
  'agent.undo': 'Urungkan',
  'agent.undone': 'Perubahan telah diurungkan',
  'agent.undoSkipped': 'Dibiarkan apa adanya karena sudah berubah lagi setelahnya: {files}',
  'agent.replaced.trash': 'Yang ada sebelumnya kini di Tong Sampah: {name}',
  'agent.replaced.recycleBin': 'Yang ada sebelumnya kini di Keranjang Sampah: {name}',
  'agent.replaced.folder': 'Yang ada sebelumnya kini di folder {name}',
  'agent.undoPartial':
    'Salinan beberapa file tidak dapat disimpan, jadi tidak semuanya dapat diurungkan.',
  'agent.undoFirst': 'Urungkan dahulu apa yang diubah balasan ini, atau tulis pesan baru.',
  'agent.notify.asking': 'Agen memerlukan izin Anda',
  'agent.notify.done': 'Agen sudah selesai',
  'agent.error.folderTooWide':
    'Agen tidak dapat bekerja di folder ini karena berisi file sistem, kunci, atau semua yang Anda miliki. Pilih folder yang hanya berisi apa yang diperlukan agen.',
  'agent.error.folderGone': 'Folder ini sudah tidak ada di sana: {folder}',
  'agent.error.busy': 'Agen masih bekerja di obrolan ini.',
  'agent.error.nothingToUndo': 'Tidak ada lagi yang dapat diurungkan.',
  'agent.undoneFolder': 'Perubahan yang diurungkan {time}',
  'agent.error.ended': 'Agen berhenti secara tak terduga. Kirim pesan untuk melanjutkan.',
  'dialog.chooseAgentFolder.title': 'Pilih folder tempat agen bekerja',
  'dialog.startProgram.title': 'Jalankan program ini untuk agen?',
  'dialog.startProgram.body':
    'Program ini berjalan setiap kali agen bekerja dan dapat melakukan semua yang dapat Anda lakukan di komputer ini. Lanjutkan hanya jika Anda tahu apa ini.',
  'dialog.startProgram.button': 'Jalankan',
  'connectors.title': 'Konektor',
  'connectors.hint':
    'Layanan dan program yang memberi agen lebih banyak alat, seperti catatan, kalender, atau hosting kode Anda. Apa pun yang mendukung MCP, yaitu Model Context Protocol, dapat digunakan.',
  'connectors.add': 'Tambah…',
  'connectors.tools': 'Alat: {count}',
  'connectors.connecting': 'Menyambungkan…',
  'connectors.needsSignIn': 'Konektor ini meminta Anda masuk.',
  'connectors.signIn': 'Masuk…',
  'connectors.finishInBrowser': 'Selesaikan proses masuk di browser Anda.',
  'connectors.check': 'Periksa lagi',
  'connectors.edit': 'Edit {name}',
  'connectors.remove': 'Hapus',
  'connectors.addTitle': 'Tambah konektor',
  'connectors.editTitle': 'Edit konektor',
  'connectors.name': 'Nama',
  'connectors.kind': 'Jenis',
  'connectors.web': 'Layanan di web',
  'connectors.program': 'Program di komputer ini',
  'connectors.address': 'Alamat',
  'connectors.command': 'Perintah',
  'connectors.commandHint': 'Seperti saat Anda mengetiknya di terminal.',
  'connectors.keys': 'Kunci',
  'connectors.keysHintWeb':
    'Hanya jika diminta oleh layanan: dikirim sebagai header. Layanan yang memiliki proses masuk sendiri akan terbuka di browser Anda. Disimpan terenkripsi.',
  'connectors.keysHintProgram':
    'Hanya jika diminta oleh program: diberikan sebagai variabel lingkungan. Disimpan terenkripsi.',
  'connectors.addKey': 'Tambah kunci',
  'connectors.keyName': 'Nama kunci',
  'connectors.keyValue': 'Nilai',
  'connectors.keySaved': 'Tersimpan',
  'connectors.removeKey': 'Hapus {name}',
  'connectors.trustWeb':
    'Agen dapat mengirim apa yang dibacanya ke layanan ini. Tambahkan hanya layanan yang Anda percayai.',
  'connectors.trustProgram':
    'Program ini dapat melakukan semua yang dapat Anda lakukan di komputer ini. Tambahkan hanya program yang Anda percayai.',
  'connectors.save': 'Simpan',
  'connectors.error.name': 'Beri nama untuk konektor ini.',
  'connectors.error.address': 'Masukkan alamat lengkap, diawali dengan https://',
  'connectors.error.program': 'Masukkan perintah yang menjalankan program ini.',
  'connectors.error.secret':
    '“{name}” tidak dapat digunakan. Periksa apakah ada spasi atau ganti baris pada nama dan nilainya.',
  'connectors.error.timeout': 'Tidak ada respons dalam batas waktu.',
}
