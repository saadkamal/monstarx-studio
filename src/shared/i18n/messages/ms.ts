import type { Messages } from '..'

/** Malay. */
export const ms: Messages = {
  'router.review': 'Semak dengan model lain',
  'router.reviewPrompt':
    'Semak jawapan ini. Kenal pasti sebarang kesilapan dan cadangkan penambahbaikan.',
  'router.needKey': 'Sambungkan kunci API OpenRouter anda',
  'router.getKey': 'Dapatkan kunci API',
  'router.notice':
    'Mesej dan lampiran anda dihantar ke OpenRouter dan penyedia model. Kadar OpenRouter anda dikenakan.',
  'router.search': 'Cari mengikut model atau penyedia',
  'router.free': 'Percuma',
  'router.noMatches': 'Tiada model yang sepadan dengan penapis ini.',
  'router.compare': 'Bandingkan dengan model setempat',
  'router.chooseLocal': 'Muatkan model setempat untuk membuat perbandingan.',
  'router.loadLocal': 'Muatkan {model} untuk menyambung perbandingan ini.',
  'router.pairedHint':
    'Kedua-dua model menjawab setiap mesej. Untuk soalan susulan, setiap model hanya melihat jawapan terdahulunya sendiri.',
  'router.follow': 'Teruskan dengan model ini',
  'router.context': '{count} token konteks',
  'router.rates': '{input} input · {output} output bagi sejuta token',
  'router.catalogError': 'OpenRouter tidak dapat menyenaraikan model anda.',
  'router.keyStorage': 'Storan kunci selamat tidak tersedia pada komputer ini.',
  'router.unavailable': 'Kunci ini tidak lagi boleh mengakses model tersebut.',
  'router.interrupted': 'Penyedia menghentikan jawapan.',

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
  'welcomeStore.title': 'Selamat datang ke MonstarX Studio',
  'welcomeStore.intro': 'Model AI yang berkuasa, berjalan pada komputer anda sendiri.',
  'welcomeStore.pointOffline':
    'Berfungsi di luar talian. Dalam kapal terbang, dalam kereta api, di mana-mana sahaja: apabila model sudah ada pada komputer anda, sambungan internet tidak diperlukan lagi.',
  'welcomeStore.pointFree': 'Sembang setempat percuma, tanpa akaun atau caj setiap token.',
  'welcomeStore.pointPrivate':
    'Dalam sembang setempat, mesej dan fail anda kekal pada komputer ini.',
  'welcomeStore.pointCareful':
    'Seperti mana-mana AI, model boleh membuat kesilapan, jadi semak semula perkara yang penting. Anda boleh melaporkan balasan terus daripada aplikasi.',
  'welcomeStore.start': 'Mulakan',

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
  'common.memoryInUse': 'Menggunakan {size} memori',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Belum tersedia untuk komputer ini',
  'unsupported.body':
    'MonstarX Studio menjalankan model dengan MLX pada Mac dengan Apple silicon, dan dengan llama.cpp pada Windows. Ia tidak dapat menjalankannya pada komputer ini.',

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
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Sedia · pada {host}',
  'topBar.modelLoading': 'Memuatkan {model}',
  'topBar.modelFailed': '{model} gagal dimuatkan',
  'topBar.noModel': 'Tiada model dimuatkan',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Sedia apabila anda bersedia',
  'conversation.emptyBody': '{model} telah dimuatkan dan berjalan sepenuhnya pada komputer ini.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} berjalan pada {host}. Mesej anda dihantar ke sana melalui rangkaian.',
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
  'report.open': 'Laporkan balasan ini',
  'report.title': 'Laporkan balasan ini',
  'report.intro':
    'Jika sesuatu balasan berbahaya atau menyinggung perasaan, sila beritahu kami. Aplikasi e-mel anda akan dibuka dengan laporan kepada {email}, dan tiada apa-apa yang dihantar sehingga anda sendiri menghantarnya.',
  'report.contents':
    'Laporan ini mengandungi balasan, nama model dan versi aplikasi. Mesej anda tidak disertakan; tambahkannya jika ia membantu.',
  'report.prompt': 'Apakah yang tidak kena dengan balasan ini?',
  'report.send': 'Buka E-mel',
  'report.copy': 'Salin Laporan',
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
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Fail yang dilampirkan menggunakan kira-kira {count} token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Lampirkan fail',
  'composer.dropFiles': 'Lepaskan fail di sini untuk melampirkannya',
  'composer.removeFile': 'Alih keluar {name}',
  'composer.readingFile': 'Membaca…',
  'composer.dismissProblems': 'Ketepikan',
  'composer.imagesNotRead':
    'Model ini tidak dapat membaca imej. Alih keluar imej tersebut untuk menghantar mesej.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Kira-kira {count} token',
  'attachment.viewImage': 'Lihat {name}',
  'attachment.viewText': 'Tunjukkan teks yang dibaca daripada {name}',
  'attachment.textNote': 'Inilah teks yang dibaca oleh model daripada fail ini.',
  'attachment.problem.unsupported':
    '{name} tidak dapat dilampirkan. Anda boleh melampirkan fail teks dan kod, PDF, fail Word, Excel, PowerPoint dan OpenDocument, serta imej.',
  'attachment.problem.convertFirst':
    '{name} menggunakan format lama atau format Apple. Untuk melampirkannya, simpan sebagai PDF, atau sebagai fail Word, Excel atau PowerPoint dalam format yang lebih baharu.',
  'attachment.problem.imageFormat':
    '{name} menggunakan format imej yang tidak dapat dibaca di sini. Sebaliknya, lampirkan PNG, JPEG, WebP atau GIF.',
  'attachment.problem.imagesUnsupported':
    '{name} ialah imej, sedangkan model ini tidak dapat membaca imej.',
  'attachment.problem.tooLarge': '{name} terlalu besar untuk dilampirkan.',
  'attachment.problem.tooLong':
    '{name} mengandungi lebih banyak teks daripada yang boleh dibaca oleh model pada satu masa.',
  'attachment.problem.noText':
    '{name} tiada teks untuk dibaca. Dokumen yang diimbas hanya mengandungi imej halamannya.',
  'attachment.problem.locked':
    '{name} dilindungi oleh kata laluan. Simpan salinan tanpa kata laluan untuk melampirkannya.',
  'attachment.problem.unreadable': '{name} tidak dapat dibaca. Fail itu mungkin rosak.',
  'attachment.problem.tooMany': 'Satu mesej boleh mengandungi sehingga {count} fail.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Ucapkan helo dan perkenalkan diri anda dalam satu ayat ringkas.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Pilih model',
  'chooser.intro':
    'Muat turun salah satu model di bawah, atau buka folder model MLX pada komputer ini. Anda boleh menambah penyesuai sebelum model dimuatkan.',
  'chooser.chooseFolder': 'Pilih folder model',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Muat turun salah satu model di bawah, atau buka fail model GGUF pada komputer ini. Anda boleh menambah penyesuai sebelum model dimuatkan.',
  'chooser.chooseFile': 'Pilih fail GGUF',
  'chooser.loadedNow': 'Dimuatkan sekarang',
  'chooser.inMemory': '{size} dalam memori',
  'chooser.unload': 'Nyahmuat',
  'chooser.connect': 'Sambung ke pelayan',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Pada {host}',
  'chooser.disconnect': 'Putuskan sambungan',

  // Connecting to a model on another computer.
  'connect.title': 'Sambung ke pelayan',
  'connect.intro':
    'Anda boleh bersembang dengan model yang berjalan pada komputer lain: MonstarX Studio lain yang berkongsi modelnya, LM Studio, Ollama atau mana-mana pelayan dengan API yang serasi dengan OpenAI.',
  'connect.found': 'Dalam rangkaian ini',
  'connect.search': 'Cari dalam rangkaian',
  'connect.searching': 'Mencari…',
  'connect.looking': 'Sedang mencari…',
  'connect.nothingFound':
    'Belum ada apa-apa ditemui. MonstarX Studio lain yang berkongsi model akan muncul di sini secara automatik. Cari dalam rangkaian untuk menemui LM Studio dan Ollama pada komputer lain.',
  'connect.thisComputer': 'Komputer ini',
  'connect.address': 'Alamat',
  'connect.addressPlaceholder': '192.168.1.20 atau studio.local:8090',
  'connect.key': 'Kunci akses',
  'connect.keyPlaceholder': 'Jika pelayan mempunyainya',
  'connect.connect': 'Sambung',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Pelayan',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} pada {host}',
  'connect.use': 'Gunakan',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Pelayan yang serasi dengan OpenAI',

  'connections.title': 'Dikongsi dalam rangkaian ini',
  'connections.none': 'Tiada komputer disambungkan',
  'connections.one': '1 komputer disambungkan',
  'connections.many': '{count} komputer disambungkan',
  'connections.replying': 'Sedang menulis balasan',
  'connections.present': 'Disambungkan',
  'connections.activeNow': 'Aktif sekarang',
  'connections.lastSeen': 'Permintaan terakhir {time}',
  'connections.computerReplying': '{computer} (sedang menulis balasan)',
  'connections.hint':
    'Komputer lain bersambung menggunakan alamat ini dan kunci akses dalam Tetapan.',
  'connections.settings': 'Tetapan perkongsian',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Model anda',
  'chooser.deleteModel': 'Padam model',
  'chooser.confirmDelete': 'Padam',
  'chooser.removeFromList': 'Alih keluar daripada senarai',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Muat turun model',
  'download.button': 'Muat turun',
  'download.open': 'Buka',
  'download.resume': 'Sambung semula',
  'download.retry': 'Cuba lagi',
  'download.cancel': 'Batalkan muat turun',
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
    'Tunjukkan {count} model lain yang memerlukan lebih banyak memori daripada yang ada pada komputer ini',
  'download.showLess': 'Sembunyikan model yang memerlukan lebih banyak memori',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Muat turun disimpan dalam {folder}.',
  'download.changeFolder': 'Tukar',
  'download.changeFolderBusy': 'Folder boleh ditukar selepas muat turun selesai.',
  'download.sourceLink': 'Buka model asal di Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Tunjukkan butiran',
  'download.hideDetails': 'Sembunyikan butiran',
  'download.madeBy': 'Dibuat oleh',
  'download.released': 'Dikeluarkan',
  'download.parameters': 'Parameter',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} aktif',
  'download.license': 'Lesen',
  'download.original': 'Model asal',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Dimuat turun dari',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Kegunaan harian',
  'download.strength.reasoning': 'Penaakulan',
  'download.strength.coding': 'Pengekodan',
  'download.strength.lightweight': 'Kecil dan pantas',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Semua model',
  'modelReview.showInFolder': 'Tunjukkan dalam folder',
  'modelReview.format': 'Format',
  'modelReview.architecture': 'Seni bina',
  'modelReview.size': 'Saiz',
  'modelReview.fits': 'Memori mencukupi',
  'modelReview.tightFit': 'Memori hampir penuh',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Sebahagian pada pemproses',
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
  'modelReview.engineSetup':
    'Model ini berjalan pada versi enjin yang lebih baharu. Versi itu dipasang kali pertama model dimuatkan. Ini mengambil masa beberapa minit dan berlaku sekali sahaja.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Memuatkan {size} ke dalam memori',
  'modelLoading.engineSetup': 'Memasang versi enjin yang diperlukan oleh model ini',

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
  'modelPanel.disconnect': 'Putuskan sambungan',
  'modelPanel.thinking': 'Berfikir',
  'modelPanel.thinkingHint':
    'Membolehkan model menaakul sebelum menjawab. Lebih perlahan, selalunya lebih baik.',
  'modelPanel.thinkingOn': 'Hidup',
  'memorySaver.label': 'Penjimat memori',
  'memorySaver.compact': 'Kelompok lebih kecil',
  'memorySaver.compactHint':
    'Kelompok lebih kecil menggunakan kurang memori sementara. Seluruh model kekal dimuatkan dan balasan mungkin mengambil masa lebih lama.',
  'memorySaver.hint':
    'Menggunakan SSD supaya model hanya mengambil memori sebanyak ini. Modelnya sama tetapi balasan lebih perlahan. Lebih banyak memori, lebih pantas balasannya.',
  'memorySaver.imagesHint': 'Imej memerlukan 10 GB.',
  'memorySaver.draftHint': 'Penggunaan pertama memuat turun {size}.',
  'memorySaver.dense':
    'Pilihan 5 GB, 10 GB dan 15 GB memerlukan model mixture-of-experts, yang menggunakan sebahagian sahaja pemberatnya bagi setiap perkataan.',
  'memorySaver.incompatible':
    'Pilihan 5 GB, 10 GB dan 15 GB memerlukan model MLX yang serasi tanpa penyesuai.',
  'memorySaver.draft': 'Menyediakan model draf…',
  'modelPanel.thinkingOff': 'Mati',
  'modelPanel.context': 'Konteks',
  'modelPanel.contextHint':
    'Sebanyak mana sembang yang dilihat model pada satu masa. Lebih besar, lebih banyak memori digunakan.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Model dimuatkan dengan {loaded} token. Muat semula model untuk menggunakan konteks yang lebih panjang.',
  'modelPanel.reload': 'Muat semula',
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
  'modelPanel.server': 'Pelayan',
  'modelPanel.serverIntro':
    'Model ini berjalan pada komputer lain. Mesej dan fail anda dihantar ke sana melalui rangkaian.',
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
  'engineSetup.installingIntroShipped': 'Ini mengambil sedikit masa, pada kali pertama sahaja.',
  'engineSetup.stepTools': 'Muat turun pemasang',
  'engineSetup.stepPython': 'Pasang Python',
  'engineSetup.stepEngine': 'Pasang enjin MLX',
  'engineSetup.stepVerify': 'Semak sama ada ia berfungsi',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio menjalankan model dengan llama.cpp. Persediaan memuat turun versi yang sesuai dengan kad grafik komputer ini ke dalam folder aplikasi ini sendiri. Tiada perkara lain pada komputer ini yang berubah.',
  'engineSetup.installingIntroLlama':
    'Ini mengambil masa satu atau dua minit dan berlaku sekali sahaja.',
  'engineSetup.stepDownload': 'Muat turun llama.cpp',
  'engineSetup.stepGraphics': 'Semak kad grafik',

  // Settings.
  'settings.title': 'Tetapan',
  'settings.appearance': 'Penampilan',
  'settings.themeSystem': 'Sistem',
  'settings.themeLight': 'Cerah',
  'settings.themeDark': 'Gelap',
  'settings.apiPort': 'Port API setempat',
  'settings.apiPortHint':
    'Aplikasi lain mencapai model yang dimuatkan di {url}. Perubahan berkuat kuasa apabila model dimuatkan pada kali seterusnya.',
  'settings.share': 'Kongsi dalam rangkaian ini',
  'settings.shareHint':
    'Membolehkan komputer lain dalam rangkaian ini bersembang dengan model yang dimuatkan di sini, menggunakan kunci akses. macOS mungkin bertanya sekali sama ada MonstarX Studio boleh menerima sambungan masuk.',
  'settings.shareAddress': 'Alamat',
  'settings.shareKey': 'Kunci akses',
  'settings.shareNewKey': 'Kunci baharu',
  'settings.shareKeyHint':
    'Masukkan alamat dan kunci ini dalam MonstarX Studio pada komputer lain, atau dalam mana-mana aplikasi yang menggunakan API OpenAI. Kunci baharu akan menyekat setiap komputer yang mempunyai kunci lama.',
  'settings.shareConnected': 'Disambungkan',
  'settings.engine': 'Enjin',
  'settings.engineManaged': 'Dipasang dan diurus oleh aplikasi.',
  'settings.engineShipped': 'Disertakan bersama aplikasi.',
  'settings.engineCustom': 'Persekitaran anda: {path}',
  'settings.engineInstalling': 'Memasang…',
  'settings.engineMissing': 'Belum dipasang.',
  'settings.engineSetUp': 'Sediakan enjin',
  'settings.engineReinstall': 'Pasang semula',
  'settings.engineUseBuiltIn': 'Gunakan enjin terbina dalam',
  'settings.engineUseOwnPython': 'Gunakan Python sendiri',
  'settings.engineChooseAnotherPython': 'Pilih Python lain',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Tiada kad grafik ditemui: model berjalan pada pemproses.',
  'settings.engineProcessorChosen':
    'Model berjalan pada pemproses, seperti yang ditetapkan dalam Grafik di bawah.',
  'settings.engineCheckAgain': 'Semak semula',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Grafik',
  'settings.graphicsHint':
    'llama.cpp mempunyai versi untuk setiap jenis kad grafik. “Automatik” memilih versi terpantas yang boleh digunakan oleh komputer ini. Menukar pilihan ini akan memuat turun versi tersebut.',
  'settings.graphicsHintShipped':
    '“Automatik” menjalankan model pada kad grafik jika ada. “Pemproses sahaja” menjauhkan model daripadanya.',
  'settings.graphicsAuto': 'Automatik',
  'settings.graphicsCpu': 'Pemproses sahaja',
  'settings.modelsFolder': 'Folder simpanan model',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Model yang dimuat turun disimpan dalam {folder}.',
  'settings.greeting': 'Model menyapa selepas dimuatkan',
  'settings.greetingHint':
    'Model menyapa anda sebaik sahaja selesai dimuatkan. Ini sekali gus menjadi pemanasan bagi model, jadi mesej pertama anda mendapat jawapan dengan pantas.',
  'settings.updates': 'Kemas kini',
  'settings.updatesDisabled': 'Dimatikan semasa aplikasi dijalankan daripada kod sumber.',
  'settings.updatesAppStore': 'App Store memastikan MonstarX Studio sentiasa dikemas kini.',
  'settings.updatesMicrosoftStore':
    'Microsoft Store memastikan MonstarX Studio sentiasa dikemas kini.',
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
  'settings.advanced': 'Lanjutan',
  'settings.menuBar': 'Tunjukkan dalam bar menu',
  'settings.menuBarHint':
    'Lihat model yang dimuatkan, memori yang digunakannya dan siapa yang disambungkan, serta nyahmuat model itu, dari bar menu. Apabila tetingkap ditutup, MonstarX Studio terus berjalan di sana.',
  'settings.tray': 'Tunjukkan dalam dulang sistem',
  'settings.trayHint':
    'Lihat model yang dimuatkan, memori yang digunakannya dan siapa yang disambungkan, serta nyahmuat model itu, dari dulang sistem. Apabila tetingkap ditutup, MonstarX Studio terus berjalan di sana.',
  'settings.openAtLogin': 'Buka semasa daftar masuk',
  'settings.openAtLoginHint':
    'Memulakan MonstarX Studio apabila anda mendaftar masuk ke komputer ini.',
  'settings.openAtLoginFromSource': 'Tersedia dalam aplikasi yang dipasang.',
  'settings.openAtLoginApproval':
    'Menunggu kebenaran anda. Hidupkan MonstarX Studio dalam Seting Sistem, di bawah Umum › Item Daftar Masuk.',
  'settings.openLoginItems': 'Buka Item Daftar Masuk',
  'settings.openAtLoginInSystem':
    'Windows membuka MonstarX Studio apabila anda log masuk, selepas anda menghidupkannya dalam Seting, di bawah Aplikasi › Permulaan.',
  'settings.openStartupApps': 'Buka Seting Permulaan',
  'settings.startInMenuBar': 'Mula dalam bar menu',
  'settings.startInMenuBarHint':
    'Semasa daftar masuk, MonstarX Studio dibuka tanpa tetingkap. Buka tetingkap dari bar menu apabila anda memerlukannya.',
  'settings.startInTray': 'Mula dalam dulang sistem',
  'settings.startInTrayHint':
    'Semasa daftar masuk, MonstarX Studio dibuka tanpa tetingkap. Buka tetingkap dari dulang sistem apabila anda memerlukannya.',
  'settings.startupModel': 'Muatkan model semasa permulaan',
  'settings.startupModelHint':
    'Setiap kali MonstarX Studio dimulakan, ia memuatkan model ini dengan tetapan yang disimpan, sedia untuk anda, aplikasi lain dan komputer lain.',
  'settings.startupModelNone': 'Tiada',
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
  'about.privacy': 'Privasi',
  'about.privacyValue': 'Tidak mengumpul data',
  'about.privacyPolicy': 'Dasar privasi',
  'about.responsibility':
    'Dibuat untuk eksperimen dan penyelidikan sahaja. Anda bertanggungjawab atas model yang anda jalankan dan atas apa yang anda lakukan dengannya.',
  'about.readDisclaimer': 'Baca penafian',
  'about.responsibilityStore':
    'Model berjalan pada komputer anda dan boleh membuat kesilapan. Anda memilih model yang anda jalankan, dan anda bertanggungjawab atas cara anda menggunakan balasannya.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Untuk eksperimen dan penyelidikan sahaja. Anda bertanggungjawab atas model yang anda jalankan.',
  'disclaimerNote.link': 'Penafian',
  'disclaimerNote.textStore': 'Model boleh membuat kesilapan. Semak semula perkara yang penting.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Salin kod',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Model ini tiada lagi di situ.',
  'model.issue.missing.hint':
    'Model ini telah dialihkan atau dipadamkan, atau berada pada pemacu yang tidak disambungkan.',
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
  'model.issue.gguf.message': 'Model GGUF belum dapat dijalankan pada Mac.',
  'model.issue.gguf.hint':
    'Model GGUF boleh dijalankan dalam MonstarX Studio untuk Windows. Pada Mac, pilih model MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Ini bukan model GGUF.',
  'model.issue.notGguf.hint': '{reason} Pilih fail .gguf.',
  'model.issue.chooseGguf.hint': 'Pilih fail .gguf model itu.',
  'model.issue.ggufFolder.message':
    'Folder ini mengandungi fail GGUF. Buka salah satu fail itu sebagai gantinya.',
  'model.issue.ggufIsAdapter.message': 'Fail ini ialah penyesuai, bukan model.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Pilih model yang menjadi asas penyesuai ini, kemudian tambah fail ini dengan “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Fail ini ialah bahagian pemprosesan imej bagi sesebuah model, bukan model itu sendiri.',
  'model.issue.ggufIsProjector.hint':
    'Pilih fail .gguf utama model itu. Aplikasi akan menemui fail ini di sebelahnya dan menggunakannya untuk imej.',
  'model.issue.ggufNotFirstPart.message':
    'Ini salah satu bahagian model yang dipecahkan kepada beberapa fail.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Pilih bahagian pertama, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Satu bahagian model ini tiada: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Model ini dipecahkan kepada {parts} fail. Simpan kesemuanya dalam folder yang sama.',
  'model.issue.mlxNeedsMac.message': 'Ini model MLX, yang hanya berjalan pada Mac.',
  'model.issue.mlxNeedsMac.hint': 'Muat turun versi GGUF model itu, kemudian pilih fail .gguf-nya.',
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
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Model ini memerlukan sebahagian besar memori komputer ini ({size} daripada {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Model ini lebih besar daripada memori komputer ini ({size} daripada {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Model ini lebih besar daripada memori kad grafik ({size} daripada {limit}).',
  'model.issue.memoryPartial.hint':
    'Sebahagian daripadanya akan berjalan pada pemproses, yang lebih perlahan. Pengkuantuman yang lebih kecil berjalan lebih pantas.',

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
  'adapter.issue.notGgufAdapter.message': 'Fail ini bukan penyesuai GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Model GGUF memerlukan penyesuai LoRA yang ditukar kepada GGUF, contohnya dengan convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Penyesuai ini dibuat untuk seni bina {adapter}, sedangkan model ini menggunakan {model}.',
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
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'Fail imej di sebelah model ini tidak padan dengan model itu.',
  'engine.error.projector.hint':
    'Gantikan fail mmproj dalam foldernya dengan fail yang dibuat untuk model ini, atau alih keluar fail itu untuk memuatkan model tanpa imej.',
  'engine.error.adapter.message': 'Penyesuai tidak padan dengan model ini.',
  'engine.error.adapter.hint': 'Pilih penyesuai yang dibuat untuk model ini.',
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

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Muat turun terhenti.',
  'library.error.network.hint':
    'Semak sambungan internet anda, kemudian klik “Cuba lagi”. Muat turun akan bersambung dari tempat ia terhenti.',
  'library.error.damaged.message': 'Satu fail yang dimuat turun telah rosak.',
  'library.error.damaged.hint': 'Klik “Cuba lagi” untuk memuat turunnya semula.',
  'library.error.unavailable.message': 'Hugging Face tidak lagi menawarkan model ini.',
  'library.error.unavailable.hint':
    'Model ini mungkin telah dialihkan atau dijadikan peribadi. Versi aplikasi yang lebih baharu mungkin menyenaraikannya semula.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Ruang kosong tidak mencukupi.',
  'library.error.diskFull.hint':
    'Muat turun ini memerlukan {size} lagi, dan ruang kosong yang ada hanya {free}. Kosongkan ruang atau pilih folder simpanan model lain, kemudian klik “Cuba lagi”.',
  'library.error.diskFullNow.hint':
    'Cakera menjadi penuh semasa muat turun. Kosongkan ruang, kemudian klik “Cuba lagi”.',
  'library.error.folder.message': 'Tidak dapat menulis ke dalam folder simpanan model.',
  'library.error.folder.hint': 'Pilih folder simpanan model lain, kemudian klik “Cuba lagi”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Folder dengan nama ini sudah ada dalam folder simpanan model.',
  'library.error.exists.hint': 'Alihkan atau namakan semula {folder}, kemudian klik “Cuba lagi”.',
  'library.error.notInFolder': 'Hanya model dalam folder simpanan model boleh dipadam di sini.',
  'library.error.inUse': 'Model ini telah dimuatkan. Nyahmuat model ini sebelum memadamnya.',
  'library.error.busy': 'Tunggu sehingga muat turun selesai sebelum menukar folder simpanan model.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Masukkan alamat seperti 192.168.1.20 atau studio.local:8090.',
  'network.error.unreachable':
    'Tiada respons daripada {address}. Semak alamat itu, dan pastikan komputer lain itu dihidupkan, disambungkan ke rangkaian ini dan sedang berkongsi.',
  'network.error.keyNeeded': 'Pelayan ini memerlukan kunci akses.',
  'network.error.keyRefused': 'Pelayan tidak menerima kunci akses itu.',
  'network.error.notModelServer': '{address} memberi respons, tetapi ia bukan pelayan model.',
  'network.error.noModels': 'Pelayan ini tiada model untuk diajak bersembang.',
  'network.error.modelGone': 'Pelayan tidak lagi menawarkan model itu.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} berhenti memberi respons.',
  'network.error.lostHint':
    'Pastikan komputer lain itu dihidupkan dan disambungkan ke rangkaian ini, kemudian cuba lagi.',
  'network.error.shareFailed': 'Tidak dapat mula berkongsi pada port {port}.',
  'network.error.shareFailedHint':
    'Aplikasi lain mungkin sedang menggunakan port itu. Tutup aplikasi itu, kemudian matikan perkongsian dan hidupkan semula.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Folder itu tidak dipilih dalam aplikasi ini.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Pilih pentafsir Python',
  'dialog.choosePython.message': 'Pilih fail python bagi persekitaran yang sudah dipasang mlx-lm.',
  'dialog.choosePython.button': 'Gunakan Python Ini',
  'dialog.chooseModel.title': 'Pilih folder model',
  'dialog.chooseModel.button': 'Pilih Model',
  'dialog.chooseGguf.title': 'Pilih fail model GGUF',
  'dialog.chooseAdapter.title': 'Pilih folder penyesuai',
  'dialog.chooseGgufAdapter.title': 'Pilih fail penyesuai GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Model GGUF',
  'dialog.chooseAdapter.button': 'Pilih Penyesuai',
  'dialog.chooseModelsFolder.title': 'Pilih tempat untuk menyimpan model yang dimuat turun',
  'dialog.chooseModelsFolder.button': 'Gunakan Folder Ini',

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

  'tray.unload': 'Nyahmuat Model',
  'tray.stopLoading': 'Hentikan Pemuatan',
  'tray.load': 'Muatkan Model',
  'tray.noModels': 'Belum ada model',
  'tray.allModels': 'Semua Model…',
  'tray.share': 'Kongsi dalam Rangkaian Ini',
  'tray.open': 'Buka {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Minimum',
  'reasoning.effort.low': 'Rendah',
  'reasoning.effort.medium': 'Sederhana',
  'reasoning.effort.high': 'Tinggi',
  'reasoning.effort.xhigh': 'Sangat tinggi',
  'reasoning.effort.max': 'Maksimum',

  // Chats in which the model works as an agent.
  'agent.pill': 'Ejen',
  'agent.menuTitle': 'Biarkan model melakukan kerjanya',
  'agent.menuBody':
    'Dalam folder yang anda pilih, model membaca, menulis dan menyusun fail, menjalankan perintah serta menggunakan penyambung anda.',
  'agent.chooseFolder': 'Pilih folder…',
  'agent.newFolder': 'Mulakan dengan folder kosong',
  'agent.recentFolders': 'Folder terkini',
  'agent.connectors': 'Penyambung…',
  'agent.turnOff': 'Matikan',
  'agent.noTools':
    '{model} tidak boleh menggunakan alat, jadi ia tidak boleh bekerja sebagai ejen. Pilih model yang boleh.',
  'agent.mode.label': 'Bila ejen bertanya',
  'agent.mode.ask': 'Tanya dahulu',
  'agent.mode.askHint':
    'Anda melihat setiap perubahan dan perintah, lalu membenarkannya, sebelum ia dijalankan.',
  'agent.mode.auto': 'Bekerja sendiri',
  'agent.mode.autoHint':
    'Ejen mengubah fail dan menjalankan perintah dalam folder ini tanpa bertanya. Ejen bertanya sebelum melakukan apa-apa yang capaiannya lebih jauh.',
  'agent.mode.autoHintCommands':
    'Ejen mengubah fail dalam folder ini tanpa bertanya. Ejen bertanya sebelum menjalankan setiap perintah.',
  'agent.empty.title': 'Apakah yang perlu dibuat?',
  'agent.empty.body':
    '{model} bekerja dalam “{folder}”. Anda melihat setiap langkah, dan boleh membuat asal apa yang diubahnya.',
  'agent.empty.context':
    'Model ini kini mempunyai ruang untuk {count} token. Ejen bekerja lebih baik dengan ruang yang lebih besar.',
  'agent.empty.raise': 'Gunakan {count}',
  'agent.sentTo':
    'Apa yang dibacanya dalam folder ini dihantar ke {place}, tempat model ini berjalan.',
  'agent.placeholder': 'Terangkan tugasan',
  'agent.contextHint':
    '{used} daripada {limit} token digunakan. Apabila sembang melebihi konteks, bahagian awalnya diringkaskan.',
  'agent.step.read': 'Baca',
  'agent.step.list': 'Senaraikan',
  'agent.step.search': 'Cari',
  'agent.step.write': 'Tulis',
  'agent.step.edit': 'Edit',
  'agent.step.move': 'Alihkan',
  'agent.step.delete': 'Padam',
  'agent.step.folder': 'Folder baharu',
  'agent.step.sum': 'Kira',
  'agent.step.command': 'Jalankan',
  'agent.status.preparing': 'Sedang ditulis',
  'agent.status.asking': 'Menunggu anda',
  'agent.status.running': 'Sedang berjalan',
  'agent.status.done': 'Selesai',
  'agent.status.failed': 'Gagal',
  'agent.status.refused': 'Tidak dibenarkan',
  'agent.status.stopped': 'Dihentikan',
  'agent.step.noOutput': 'Tiada output',
  'agent.step.notShown': 'Kandungannya tidak ditunjukkan: ia bukan teks, atau terlalu besar.',
  'agent.writing': 'Menulis langkah seterusnya, {count} token',
  'agent.compacted': 'Bahagian awal sembang ini telah diringkaskan untuk memberi ruang.',
  'agent.ask.change': 'Benarkan perubahan ini?',
  'agent.ask.command': 'Jalankan perintah ini?',
  'agent.ask.connector': 'Gunakan {connector}?',
  'agent.ask.reachFolder':
    'Perintah ini hanya boleh mengubah fail dalam folder ini, dan tiada akses internet.',
  'agent.ask.reachInternet':
    'Perintah ini menggunakan internet, dan hanya boleh mengubah fail dalam folder ini.',
  'agent.ask.reachAll':
    'Perintah ini boleh mencapai semua yang boleh anda capai pada komputer ini.',
  'agent.ask.gitHook':
    'Git menjalankan fail ini dengan sendirinya, contohnya apabila anda membuat commit. Benarkan hanya jika anda tahu apa yang dilakukannya.',
  'agent.ask.allow': 'Benarkan',
  'agent.ask.always': 'Sentiasa dalam sembang ini',
  'agent.ask.alwaysChanges':
    'Membenarkan setiap perubahan fail dalam folder ini hingga akhir sembang ini',
  'agent.ask.alwaysCommands':
    'Membenarkan setiap perintah yang capaiannya tidak melebihi perintah ini hingga akhir sembang ini',
  'agent.ask.alwaysThis':
    'Hanya membenarkan perkara yang betul-betul sama dengan ini hingga akhir sembang ini',
  'agent.ask.alwaysTool':
    'Membenarkan alat ini, apa sahaja yang diminta daripadanya, hingga akhir sembang ini',
  'agent.ask.no': 'Jangan benarkan',
  'agent.changed': 'Fail yang diubah: {count}',
  'agent.undo': 'Buat asal',
  'agent.undone': 'Perubahan telah dibuat asal',
  'agent.undoSkipped': 'Dibiarkan seadanya kerana telah berubah lagi selepas itu: {files}',
  'agent.replaced.trash': 'Kandungan sebelum ini kini berada dalam Tong Sampah: {name}',
  'agent.replaced.recycleBin': 'Kandungan sebelum ini kini berada dalam Tong Kitar Semula: {name}',
  'agent.replaced.folder': 'Kandungan sebelum ini kini berada dalam folder {name}',
  'agent.undoPartial':
    'Salinan sesetengah fail tidak dapat disimpan, jadi tidak semuanya boleh dibuat asal.',
  'agent.undoFirst': 'Buat asal apa yang diubah oleh balasan ini dahulu, atau tulis mesej baharu.',
  'agent.notify.asking': 'Ejen memerlukan kebenaran anda',
  'agent.notify.done': 'Ejen telah selesai',
  'agent.error.folderTooWide':
    'Ejen tidak boleh bekerja dalam folder ini kerana ia mengandungi fail sistem, kunci atau semua yang anda ada. Pilih folder yang hanya mengandungi apa yang diperlukan oleh ejen.',
  'agent.error.folderGone': 'Folder ini tiada lagi di situ: {folder}',
  'agent.error.busy': 'Ejen masih bekerja dalam sembang ini.',
  'agent.error.nothingToUndo': 'Tiada apa-apa lagi untuk dibuat asal.',
  'agent.undoneFolder': 'Perubahan yang dibuat asal {time}',
  'agent.error.ended': 'Ejen terhenti secara tidak dijangka. Hantar mesej untuk meneruskan.',
  'dialog.chooseAgentFolder.title': 'Pilih folder tempat ejen bekerja',
  'dialog.startProgram.title': 'Mulakan program ini untuk ejen?',
  'dialog.startProgram.body':
    'Program ini bermula setiap kali ejen bekerja, dan boleh melakukan semua yang boleh anda lakukan pada komputer ini. Teruskan hanya jika anda tahu apakah program ini.',
  'dialog.startProgram.button': 'Mulakan',
  'connectors.title': 'Penyambung',
  'connectors.hint':
    'Perkhidmatan dan program yang memberi ejen lebih banyak alat, seperti nota, kalendar atau hos kod anda. Apa-apa sahaja yang menyokong MCP, iaitu Model Context Protocol, boleh digunakan.',
  'connectors.add': 'Tambah…',
  'connectors.tools': 'Alat: {count}',
  'connectors.connecting': 'Menyambung…',
  'connectors.needsSignIn': 'Penyambung ini memerlukan anda mendaftar masuk.',
  'connectors.signIn': 'Daftar Masuk…',
  'connectors.finishInBrowser': 'Selesaikan daftar masuk dalam pelayar anda.',
  'connectors.check': 'Semak semula',
  'connectors.edit': 'Edit {name}',
  'connectors.remove': 'Alih keluar',
  'connectors.addTitle': 'Tambah penyambung',
  'connectors.editTitle': 'Edit penyambung',
  'connectors.name': 'Nama',
  'connectors.kind': 'Jenis',
  'connectors.web': 'Perkhidmatan di web',
  'connectors.program': 'Program pada komputer ini',
  'connectors.address': 'Alamat',
  'connectors.command': 'Perintah',
  'connectors.commandHint': 'Seperti yang anda taip dalam terminal.',
  'connectors.keys': 'Kunci',
  'connectors.keysHintWeb':
    'Hanya jika diminta oleh perkhidmatan: dihantar sebagai pengepala. Perkhidmatan yang mempunyai daftar masuk sendiri akan dibuka dalam pelayar anda. Disimpan secara tersulit.',
  'connectors.keysHintProgram':
    'Hanya jika diminta oleh program: diberikan sebagai pemboleh ubah persekitaran. Disimpan secara tersulit.',
  'connectors.addKey': 'Tambah kunci',
  'connectors.keyName': 'Nama kunci',
  'connectors.keyValue': 'Nilai',
  'connectors.keySaved': 'Disimpan',
  'connectors.removeKey': 'Alih keluar {name}',
  'connectors.trustWeb':
    'Ejen boleh menghantar apa yang dibacanya ke perkhidmatan ini. Tambah hanya perkhidmatan yang anda percayai.',
  'connectors.trustProgram':
    'Program ini boleh melakukan semua yang boleh anda lakukan pada komputer ini. Tambah hanya program yang anda percayai.',
  'connectors.save': 'Simpan',
  'connectors.error.name': 'Berikan nama kepada penyambung ini.',
  'connectors.error.address': 'Masukkan alamat penuh, bermula dengan https://',
  'connectors.error.program': 'Masukkan perintah yang memulakan program ini.',
  'connectors.error.secret':
    '“{name}” tidak boleh digunakan. Semak sama ada terdapat ruang atau pemisah baris pada nama dan nilainya.',
  'connectors.error.timeout': 'Tiada respons dalam tempoh yang ditetapkan.',
}
