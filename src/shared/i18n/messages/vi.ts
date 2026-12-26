import type { Messages } from '..'

/** Vietnamese. */
export const vi: Messages = {
  'router.review': 'Nhờ mô hình kia đánh giá',
  'router.reviewPrompt':
    'Hãy đánh giá câu trả lời này. Chỉ ra lỗi nếu có và đề xuất cách cải thiện.',
  'router.needKey': 'Kết nối khóa API OpenRouter của bạn',
  'router.getKey': 'Lấy khóa API',
  'router.notice':
    'Tin nhắn và tệp đính kèm của bạn được gửi tới OpenRouter và nhà cung cấp mô hình. Cước phí OpenRouter của bạn được áp dụng.',
  'router.search': 'Tìm theo mô hình hoặc nhà cung cấp',
  'router.free': 'Miễn phí',
  'router.noMatches': 'Không có mô hình phù hợp với bộ lọc.',
  'router.compare': 'So sánh với mô hình cục bộ',
  'router.chooseLocal': 'Tải một mô hình cục bộ để so sánh.',
  'router.loadLocal': 'Tải {model} để tiếp tục so sánh.',
  'router.pairedHint':
    'Cả hai mô hình trả lời từng tin nhắn. Khi bạn hỏi tiếp, mỗi mô hình chỉ thấy các câu trả lời trước đó của chính nó.',
  'router.follow': 'Tiếp tục với mô hình này',
  'router.context': '{count} token ngữ cảnh',
  'router.rates': '{input} đầu vào · {output} đầu ra mỗi triệu token',
  'router.catalogError': 'OpenRouter không thể liệt kê các mô hình của bạn.',
  'router.keyStorage': 'Máy tính này không hỗ trợ lưu trữ khóa an toàn.',
  'router.unavailable': 'Khóa này không còn truy cập được mô hình.',
  'router.interrupted': 'Nhà cung cấp đã ngắt câu trả lời.',

  // The step every new user sees once, before anything else.
  'welcome.title': 'Trước khi bắt đầu',
  'welcome.intro':
    'MonstarX Studio chạy các mô hình AI trên chính máy tính của bạn. Vui lòng đọc phần này trước.',
  'welcome.pointResearch': 'Phần mềm này chỉ được tạo ra cho mục đích thử nghiệm và nghiên cứu.',
  'welcome.pointResponsibility':
    'Phần mềm không chứa mô hình nào. Bạn tự chọn mô hình để nạp, và bạn chịu trách nhiệm về các mô hình mình chạy cũng như về những gì mình làm với kết quả đầu ra của chúng.',
  'welcome.pointAbliterated':
    'Một số mô hình, thường được gọi là abliterated hoặc uncensored (không kiểm duyệt), đã bị loại bỏ các hành vi an toàn. Nếu chạy một mô hình như vậy, bạn hoàn toàn tự chịu rủi ro.',
  'welcome.pointLiability':
    'Phần mềm được cung cấp nguyên trạng, không kèm theo bất kỳ bảo đảm nào. Chúng tôi không chịu bất kỳ trách nhiệm pháp lý nào về cách phần mềm được sử dụng.',
  'welcome.acceptance': 'Khi tiếp tục, bạn chấp nhận toàn văn tuyên bố miễn trừ trách nhiệm.',
  'welcome.readDisclaimer': 'Đọc toàn văn tuyên bố miễn trừ trách nhiệm',
  'welcome.backToSummary': 'Quay lại bản tóm tắt',
  'welcome.englishOnly': 'Toàn văn tuyên bố miễn trừ trách nhiệm được viết bằng tiếng Anh.',
  'welcome.accept': 'Tôi đã hiểu',
  'welcome.quit': 'Thoát',
  'welcomeStore.title': 'Chào mừng bạn đến với MonstarX Studio',
  'welcomeStore.intro': 'Các mô hình AI mạnh mẽ, chạy ngay trên máy tính của bạn.',
  'welcomeStore.pointOffline':
    'Hoạt động ngoại tuyến. Trên máy bay, trên tàu hỏa hay bất cứ đâu: khi đã có mô hình trên máy tính, bạn không cần kết nối internet.',
  'welcomeStore.pointFree':
    'Trò chuyện cục bộ miễn phí, không cần tài khoản và không tính phí theo token.',
  'welcomeStore.pointPrivate':
    'Trong cuộc trò chuyện cục bộ, tin nhắn và tệp của bạn nằm trên máy tính này.',
  'welcomeStore.pointCareful':
    'Như mọi AI khác, mô hình có thể mắc lỗi, vì vậy hãy kiểm tra lại những thông tin quan trọng. Bạn có thể báo cáo câu trả lời ngay trong ứng dụng.',
  'welcomeStore.start': 'Bắt đầu',

  // The language list.
  'language.label': 'Ngôn ngữ',
  'language.choose': 'Chọn ngôn ngữ',
  'language.search': 'Tìm ngôn ngữ',
  'language.system': 'Theo thiết bị này',
  'language.systemDetail': 'Hiện tại: {language}',
  'language.noMatch': 'Không có ngôn ngữ nào khớp với “{query}”.',

  // Small controls used everywhere.
  'common.close': 'Đóng',
  'common.cancel': 'Hủy',
  'common.copy': 'Sao chép',
  'common.copied': 'Đã sao chép',
  'common.copyDetails': 'Sao chép chi tiết',
  'common.memoryInUse': 'Đang dùng {size} bộ nhớ',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'Chưa hỗ trợ máy tính này',
  'unsupported.body':
    'MonstarX Studio chạy mô hình bằng MLX trên máy Mac dùng chip Apple silicon, và bằng llama.cpp trên Windows. Ứng dụng không thể chạy mô hình trên máy tính này.',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'Đoạn chat',
  'sidebar.show': 'Hiển thị thanh bên',
  'sidebar.hide': 'Ẩn thanh bên',
  'sidebar.newChat': 'Đoạn chat mới',
  'sidebar.empty': 'Các đoạn chat của bạn sẽ xuất hiện ở đây.',
  'sidebar.groupToday': 'Hôm nay',
  'sidebar.groupYesterday': 'Hôm qua',
  'sidebar.groupPrevious7Days': '7 ngày qua',
  'sidebar.groupPrevious30Days': '30 ngày qua',
  'sidebar.groupOlder': 'Cũ hơn',
  'sidebar.untitledChat': 'Đoạn chat mới',
  'sidebar.deleteChat': 'Xóa đoạn chat',
  'sidebar.confirmDelete': 'Xóa',
  'sidebar.models': 'Mô hình',
  'sidebar.settings': 'Cài đặt',
  'sidebar.updateAvailable': 'Có bản cập nhật',
  'sidebar.updateReady': 'Bản cập nhật đã sẵn sàng',
  'sidebar.updateVersion': 'Phiên bản {version}',
  'sidebar.updateDownload': 'Tải về',
  'sidebar.updateRestart': 'Khởi động lại',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'Hiển thị cài đặt mô hình',
  'topBar.hideModelSettings': 'Ẩn cài đặt mô hình',
  'topBar.modelReady': '{model} · Sẵn sàng · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · Sẵn sàng · trên {host}',
  'topBar.modelLoading': 'Đang nạp {model}',
  'topBar.modelFailed': 'Không nạp được {model}',
  'topBar.noModel': 'Chưa nạp mô hình nào',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'Sẵn sàng khi bạn cần',
  'conversation.emptyBody': '{model} đã được nạp và chạy hoàn toàn trên máy tính này.',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote':
    '{model} chạy trên {host}. Tin nhắn của bạn được gửi đến đó qua mạng.',
  'conversation.emptyBodyWithAdapter':
    '{model} cùng với {adapter} đã được nạp và chạy hoàn toàn trên máy tính này.',
  'conversation.scrollToLatest': 'Cuộn đến tin nhắn mới nhất',
  'conversation.loadingModel': 'Đang nạp {model}…',
  'conversation.showLoading': 'Xem',
  'conversation.noModel': 'Hãy nạp một mô hình để tiếp tục đoạn chat này.',
  'conversation.chooseModel': 'Chọn mô hình',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'Sửa và gửi lại',
  'message.editField': 'Sửa tin nhắn',
  'message.sendEdit': 'Gửi',
  'message.retry': 'Thử lại',
  'report.open': 'Báo cáo câu trả lời này',
  'report.title': 'Báo cáo câu trả lời này',
  'report.intro':
    'Nếu câu trả lời nào có hại hoặc mang tính xúc phạm, vui lòng cho chúng tôi biết. Ứng dụng email của bạn sẽ mở ra với một báo cáo gửi đến {email}, và sẽ không có gì được gửi đi cho đến khi bạn tự gửi.',
  'report.contents':
    'Báo cáo gồm câu trả lời, tên mô hình và phiên bản của ứng dụng. Tin nhắn của bạn không có trong báo cáo; hãy thêm vào nếu thấy hữu ích.',
  'report.prompt': 'Câu trả lời này có vấn đề gì?',
  'report.send': 'Mở email',
  'report.copy': 'Sao chép báo cáo',
  'message.waiting': 'Đang chờ mô hình',
  'message.reading': 'Đang đọc cuộc trò chuyện, {processed}/{total} token',
  'message.thinking': 'Đang suy nghĩ',
  'message.thinkingFor': 'Đang suy nghĩ ({duration})',
  'message.thoughts': 'Suy nghĩ',
  'message.thoughtFor': 'Đã suy nghĩ trong {duration}',
  'message.stopped': 'Đã dừng',
  'message.lengthLimit': 'Đã đạt giới hạn độ dài câu trả lời',
  'message.continue': 'Tiếp tục',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'Tăng “{setting}” trong bảng mô hình để có câu trả lời dài hơn.',
  'message.speed': '{rate} token/giây',
  'message.timeToFirstToken': 'token đầu tiên sau {duration}',
  'message.replyTokens': '{count} token',
  'message.promptTokens': 'Lời nhắc: {prompt} token, trong đó {cached} được dùng lại từ lượt trước',

  // The composer: where messages are written.
  'composer.label': 'Tin nhắn',
  'composer.placeholder': 'Hỏi bất cứ điều gì',
  'composer.send': 'Gửi',
  'composer.stop': 'Dừng (Esc)',
  'composer.busyElsewhere': 'Một đoạn chat khác vẫn đang nhận câu trả lời',
  'composer.modelHint': '{model}. Bấm để xem cài đặt mô hình.',
  'composer.modelHintWithAdapter': '{model} với adapter {adapter}. Bấm để xem cài đặt mô hình.',
  'composer.thinking': 'Suy nghĩ',
  'composer.thinkingOff': 'Suy nghĩ đang tắt',
  'composer.thinkingEffort': 'Suy nghĩ · {effort}',
  'composer.thinkingHint': 'Để mô hình suy nghĩ trước khi trả lời',
  'composer.thinkingChoiceOff': 'Tắt',
  'composer.contextHint':
    'Đang dùng {used} trên {limit} token. Khi đoạn chat vượt quá ngữ cảnh, các tin nhắn cũ nhất sẽ bị lược bỏ.',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'Các tệp đính kèm chiếm khoảng {count} token.',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'Đính kèm tệp',
  'composer.dropFiles': 'Thả tệp vào đây để đính kèm',
  'composer.removeFile': 'Gỡ bỏ {name}',
  'composer.readingFile': 'Đang đọc…',
  'composer.dismissProblems': 'Bỏ qua',
  'composer.imagesNotRead':
    'Mô hình này không đọc được hình ảnh. Hãy gỡ bỏ hình ảnh để gửi tin nhắn.',
  // {count} is short, such as "12k".
  'attachment.tokens': 'Khoảng {count} token',
  'attachment.viewImage': 'Xem {name}',
  'attachment.viewText': 'Hiển thị văn bản đọc được từ {name}',
  'attachment.textNote': 'Đây là văn bản mà mô hình đọc từ tệp.',
  'attachment.problem.unsupported':
    'Không đính kèm được {name}. Bạn có thể đính kèm tệp văn bản và tệp mã nguồn, PDF, tệp Word, Excel, PowerPoint và OpenDocument, cùng với hình ảnh.',
  'attachment.problem.convertFirst':
    '{name} có định dạng cũ hoặc định dạng của Apple. Để đính kèm, hãy lưu tệp dưới dạng PDF, hoặc dưới dạng tệp Word, Excel hoặc PowerPoint có định dạng mới hơn.',
  'attachment.problem.imageFormat':
    '{name} có định dạng hình ảnh không đọc được ở đây. Thay vào đó, hãy đính kèm ảnh PNG, JPEG, WebP hoặc GIF.',
  'attachment.problem.imagesUnsupported':
    '{name} là hình ảnh, nhưng mô hình này không đọc được hình ảnh.',
  'attachment.problem.tooLarge': '{name} quá lớn để đính kèm.',
  'attachment.problem.tooLong': '{name} có nhiều văn bản hơn mức một mô hình có thể đọc cùng lúc.',
  'attachment.problem.noText':
    '{name} không có văn bản nào để đọc. Tài liệu được quét chỉ chứa hình ảnh của các trang.',
  'attachment.problem.locked':
    '{name} được bảo vệ bằng mật khẩu. Để đính kèm, hãy lưu một bản sao không có mật khẩu.',
  'attachment.problem.unreadable': 'Không đọc được {name}. Có thể tệp đã bị hỏng.',
  'attachment.problem.tooMany': 'Mỗi tin nhắn có thể đính kèm tối đa {count} tệp.',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'Hãy chào và giới thiệu bản thân trong một câu ngắn.',

  // Choosing a model: picking a folder.
  'chooser.title': 'Chọn mô hình',
  'chooser.intro':
    'Tải về một mô hình bên dưới, hoặc mở thư mục của một mô hình MLX trên máy tính này. Bạn có thể thêm adapter trước khi nạp.',
  'chooser.chooseFolder': 'Chọn thư mục mô hình',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'Tải về một mô hình bên dưới, hoặc mở một tệp mô hình GGUF trên máy tính này. Bạn có thể thêm adapter trước khi nạp.',
  'chooser.chooseFile': 'Chọn tệp GGUF',
  'chooser.loadedNow': 'Hiện đã nạp',
  'chooser.inMemory': '{size} trong bộ nhớ',
  'chooser.unload': 'Gỡ khỏi bộ nhớ',
  'chooser.connect': 'Kết nối với máy chủ',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'Trên {host}',
  'chooser.disconnect': 'Ngắt kết nối',

  // Connecting to a model on another computer.
  'connect.title': 'Kết nối với máy chủ',
  'connect.intro':
    'Trò chuyện với một mô hình chạy trên máy tính khác: một MonstarX Studio khác đang chia sẻ mô hình của mình, LM Studio, Ollama hoặc bất kỳ máy chủ nào có API tương thích với OpenAI.',
  'connect.found': 'Trong mạng này',
  'connect.search': 'Tìm trong mạng',
  'connect.searching': 'Đang tìm…',
  'connect.looking': 'Đang tìm kiếm…',
  'connect.nothingFound':
    'Chưa tìm thấy gì. Các bản MonstarX Studio đang chia sẻ mô hình sẽ tự xuất hiện ở đây. Hãy tìm trong mạng để phát hiện LM Studio và Ollama trên các máy tính khác.',
  'connect.thisComputer': 'Máy tính này',
  'connect.address': 'Địa chỉ',
  'connect.addressPlaceholder': '192.168.1.20 hoặc studio.local:8090',
  'connect.key': 'Khóa truy cập',
  'connect.keyPlaceholder': 'Nếu máy chủ có khóa',
  'connect.connect': 'Kết nối',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'Máy chủ',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} trên {host}',
  'connect.use': 'Dùng',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'Máy chủ tương thích OpenAI',

  'connections.title': 'Đang chia sẻ trong mạng này',
  'connections.none': 'Không có máy tính nào kết nối',
  'connections.one': '1 máy tính đã kết nối',
  'connections.many': '{count} máy tính đã kết nối',
  'connections.replying': 'Đang viết câu trả lời',
  'connections.present': 'Đã kết nối',
  'connections.activeNow': 'Đang hoạt động',
  'connections.lastSeen': 'Yêu cầu gần nhất: {time}',
  'connections.computerReplying': '{computer} (đang viết câu trả lời)',
  'connections.hint': 'Các máy tính khác kết nối bằng địa chỉ này và khóa truy cập trong Cài đặt.',
  'connections.settings': 'Cài đặt chia sẻ',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'Mô hình của bạn',
  'chooser.deleteModel': 'Xóa mô hình',
  'chooser.confirmDelete': 'Xóa',
  'chooser.removeFromList': 'Xóa khỏi danh sách',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'Tải về mô hình',
  'download.button': 'Tải về',
  'download.open': 'Mở',
  'download.resume': 'Tiếp tục',
  'download.retry': 'Thử lại',
  'download.cancel': 'Hủy tải về',
  // Shown while another download runs first.
  'download.waiting': 'Đang chờ',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'còn {time}',
  'download.paused': 'Đã tạm dừng ở {percent}',
  'download.showMore': 'Hiển thị thêm {count} mô hình cần nhiều bộ nhớ hơn mức máy tính này có',
  'download.showLess': 'Ẩn các mô hình cần nhiều bộ nhớ hơn',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'Các bản tải về được lưu trong {folder}.',
  'download.changeFolder': 'Thay đổi',
  'download.changeFolderBusy': 'Có thể đổi thư mục sau khi các bản tải về hoàn tất.',
  'download.sourceLink': 'Mở mô hình gốc trên Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'Hiển thị chi tiết',
  'download.hideDetails': 'Ẩn chi tiết',
  'download.madeBy': 'Nhà phát triển',
  'download.released': 'Ngày phát hành',
  'download.parameters': 'Tham số',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total}, {active} hoạt động',
  'download.license': 'Giấy phép',
  'download.original': 'Mô hình gốc',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'Tải về từ',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'Dùng hằng ngày',
  'download.strength.reasoning': 'Suy luận',
  'download.strength.coding': 'Lập trình',
  'download.strength.lightweight': 'Nhỏ và nhanh',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'Tất cả mô hình',
  'modelReview.showInFolder': 'Hiển thị trong thư mục',
  'modelReview.format': 'Định dạng',
  'modelReview.architecture': 'Kiến trúc',
  'modelReview.size': 'Dung lượng',
  'modelReview.fits': 'Vừa với bộ nhớ',
  'modelReview.tightFit': 'Sát giới hạn bộ nhớ',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'Một phần chạy trên CPU',
  'modelReview.tooLarge': 'Vượt quá bộ nhớ',
  'modelReview.context': 'Ngữ cảnh',
  'modelReview.contextValue': 'Tối đa {count} token',
  'modelReview.supports': 'Hỗ trợ',
  'modelReview.supportsThinking': 'Suy nghĩ',
  'modelReview.supportsImages': 'Hình ảnh',
  'modelReview.supportsTools': 'Công cụ',
  'modelReview.adapter': 'Adapter',
  'modelReview.noAdapter': 'Không có',
  'modelReview.addAdapter': 'Thêm adapter',
  'modelReview.removeAdapter': 'Gỡ bỏ',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} hạng {rank}',
  'modelReview.adapterRank': 'Adapter hạng {rank}',
  'modelReview.adapterLayers': '{count} lớp',
  'modelReview.load': 'Nạp mô hình',
  'modelReview.tryAgain': 'Thử lại',
  'modelReview.engineSetup':
    'Mô hình này chạy trên một phiên bản engine mới hơn. Phiên bản đó sẽ được cài đặt vào lần đầu nạp mô hình, việc này mất vài phút và chỉ diễn ra một lần.',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'Đang nạp {size} vào bộ nhớ',
  'modelLoading.engineSetup': 'Đang cài đặt phiên bản engine mà mô hình này cần',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'Không rõ',
  'modelFormat.fullPrecision': 'độ chính xác đầy đủ',
  'modelFormat.bits': '{bits}-bit',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits}-bit, một số lớp {others}',

  // The panel beside the chat.
  'modelPanel.label': 'Cài đặt mô hình',
  'modelPanel.empty': 'Cài đặt sẽ xuất hiện ở đây sau khi nạp mô hình.',
  'modelPanel.chooseModel': 'Chọn mô hình',
  'modelPanel.adapterOn': 'Adapter đang bật',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'nạp trong {time}',
  'modelPanel.changeModel': 'Đổi mô hình',
  'modelPanel.unload': 'Gỡ khỏi bộ nhớ',
  'modelPanel.disconnect': 'Ngắt kết nối',
  'modelPanel.thinking': 'Suy nghĩ',
  'modelPanel.thinkingHint':
    'Cho phép mô hình suy luận trước khi trả lời. Chậm hơn, nhưng thường tốt hơn.',
  'modelPanel.thinkingOn': 'Bật',
  'memorySaver.label': 'Tiết kiệm bộ nhớ',
  'memorySaver.compact': 'Lô nhỏ hơn',
  'memorySaver.compactHint':
    'Lô nhỏ hơn dùng ít bộ nhớ tạm hơn. Toàn bộ mô hình vẫn được giữ trong bộ nhớ và có thể trả lời chậm hơn.',
  'memorySaver.hint':
    'Dùng SSD để mô hình chỉ chiếm chừng này bộ nhớ. Vẫn là mô hình đó nhưng trả lời chậm hơn. Càng nhiều bộ nhớ thì càng nhanh.',
  'memorySaver.imagesHint': 'Hình ảnh cần 10 GB.',
  'memorySaver.draftHint': 'Lần đầu sẽ tải xuống {size}.',
  'memorySaver.dense':
    'Các tùy chọn 5 GB, 10 GB và 15 GB cần mô hình hỗn hợp chuyên gia (MoE), loại chỉ dùng một phần trọng số cho mỗi từ.',
  'memorySaver.incompatible':
    'Các tùy chọn 5 GB, 10 GB và 15 GB yêu cầu mô hình MLX tương thích không gắn bộ điều hợp.',
  'memorySaver.draft': 'Đang chuẩn bị mô hình nháp…',
  'modelPanel.thinkingOff': 'Tắt',
  'modelPanel.context': 'Ngữ cảnh',
  'modelPanel.contextHint':
    'Lượng nội dung đoạn chat mà mô hình thấy được cùng lúc. Càng lớn càng tốn bộ nhớ.',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload':
    'Mô hình đã được nạp với {loaded} token. Hãy nạp lại để dùng ngữ cảnh dài hơn.',
  'modelPanel.reload': 'Nạp lại',
  'modelPanel.contextHintMemory':
    'Lượng nội dung đoạn chat mà mô hình thấy được cùng lúc. Mỗi mức cho biết lượng bộ nhớ mà một đoạn chat dài chừng đó sử dụng.',
  'modelPanel.contextHintOver':
    'Một đoạn chat dài chừng này cần khoảng {needed}, trong khi máy tính này chỉ còn khoảng {spare} sau khi nạp mô hình. Các đoạn chat dài sẽ chậm lại hoặc dừng hẳn.',
  'modelPanel.tokens': '{count} token',
  'modelPanel.overMemory': '{size} (vượt bộ nhớ)',
  'modelPanel.replyLength': 'Độ dài câu trả lời',
  'modelPanel.replyLengthHint': 'Độ dài tối đa của một câu trả lời, tính cả phần suy nghĩ.',
  'modelPanel.thinkingLimit': 'Giới hạn suy nghĩ',
  'modelPanel.thinkingLimitNone': 'Không giới hạn',
  'modelPanel.thinkingLimitHint':
    'Phần suy nghĩ dừng sau {limit} token, chừa lại ít nhất {answer} token trong độ dài câu trả lời cho phần trả lời.',
  'modelPanel.thinkingLimitHintNone':
    'Phần suy nghĩ có thể dùng hết độ dài câu trả lời. Đặt giới hạn để chừa chỗ cho phần trả lời.',
  'modelPanel.systemPrompt': 'Lời nhắc hệ thống',
  'modelPanel.systemPromptHint': 'Chỉ dẫn mà mô hình tuân theo trong mọi đoạn chat.',
  'modelPanel.systemPromptPlaceholder': 'Không có',
  'modelPanel.more': 'Tùy chọn khác',
  'modelPanel.temperature': 'Nhiệt độ',
  'modelPanel.temperatureHint': 'Càng cao càng đa dạng. Càng thấp càng dễ đoán.',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'Giới hạn việc chọn từ trong những từ có khả năng cao nhất. Đặt 1 để tắt.',
  'modelPanel.reset': 'Đặt lại về mặc định của mô hình',
  'modelPanel.localApi': 'API cục bộ',
  'modelPanel.localApiIntro':
    'Các ứng dụng dùng API OpenAI có thể sử dụng mô hình này chừng nào mô hình còn được nạp.',
  'modelPanel.server': 'Máy chủ',
  'modelPanel.serverIntro':
    'Mô hình này chạy trên một máy tính khác. Tin nhắn và tệp của bạn được gửi đến đó qua mạng.',
  'modelPanel.apiAddress': 'Địa chỉ',
  'modelPanel.copyApiAddress': 'Sao chép địa chỉ',
  'modelPanel.apiModel': 'Mô hình',
  'modelPanel.copyApiModel': 'Sao chép tên mô hình',
  'modelPanel.fallbackPort':
    'Cổng {preferred} đang được sử dụng, nên lần này mô hình dùng cổng {port}.',
  'modelPanel.engineLog': 'Nhật ký engine',
  'modelPanel.engineLogLoading': 'Đang tải…',
  'modelPanel.engineLogEmpty': 'Chưa có gì.',
  'modelPanel.engineLogRefresh': 'Làm mới',
  'modelPanel.engineLogCopy': 'Sao chép nhật ký',

  // Installing the engine that runs models.
  'engineSetup.title': 'Thiết lập engine',
  'engineSetup.intro':
    'MonstarX Studio chạy mô hình bằng MLX. Quá trình thiết lập sẽ tải Python và engine về thư mục riêng của ứng dụng. Không có gì khác trên máy tính này bị thay đổi.',
  'engineSetup.start': 'Thiết lập engine',
  'engineSetup.tryAgain': 'Thử lại',
  'engineSetup.useOwnPython': 'Dùng môi trường Python của tôi',
  'engineSetup.installingTitle': 'Đang thiết lập engine',
  'engineSetup.installingIntro': 'Việc này mất vài phút và chỉ diễn ra một lần.',
  'engineSetup.installingIntroShipped': 'Việc này mất một lát và chỉ diễn ra ở lần đầu.',
  'engineSetup.stepTools': 'Tải về trình cài đặt',
  'engineSetup.stepPython': 'Cài đặt Python',
  'engineSetup.stepEngine': 'Cài đặt engine MLX',
  'engineSetup.stepVerify': 'Kiểm tra hoạt động',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio chạy mô hình bằng llama.cpp. Quá trình thiết lập sẽ tải phiên bản dành cho card đồ họa của máy tính này về thư mục riêng của ứng dụng. Không có gì khác trên máy tính này bị thay đổi.',
  'engineSetup.installingIntroLlama': 'Việc này mất một đến hai phút và chỉ diễn ra một lần.',
  'engineSetup.stepDownload': 'Tải về llama.cpp',
  'engineSetup.stepGraphics': 'Kiểm tra card đồ họa',

  // Settings.
  'settings.title': 'Cài đặt',
  'settings.appearance': 'Giao diện',
  'settings.themeSystem': 'Hệ thống',
  'settings.themeLight': 'Sáng',
  'settings.themeDark': 'Tối',
  'settings.apiPort': 'Cổng API cục bộ',
  'settings.apiPortHint':
    'Các ứng dụng khác truy cập mô hình đã nạp tại {url}. Thay đổi sẽ có hiệu lực vào lần nạp mô hình tiếp theo.',
  'settings.share': 'Chia sẻ trong mạng này',
  'settings.shareHint':
    'Cho phép các máy tính khác trong mạng này trò chuyện với mô hình đã nạp ở đây, bằng khóa truy cập. macOS có thể hỏi một lần xem MonstarX Studio có được chấp nhận kết nối đến hay không.',
  'settings.shareAddress': 'Địa chỉ',
  'settings.shareKey': 'Khóa truy cập',
  'settings.shareNewKey': 'Tạo khóa mới',
  'settings.shareKeyHint':
    'Hãy nhập địa chỉ và khóa này vào MonstarX Studio trên máy tính kia, hoặc vào bất kỳ ứng dụng nào dùng API OpenAI. Khóa mới sẽ chặn mọi máy tính đang dùng khóa cũ.',
  'settings.shareConnected': 'Đã kết nối',
  'settings.engine': 'Engine',
  'settings.engineManaged': 'Do ứng dụng cài đặt và quản lý.',
  'settings.engineShipped': 'Đi kèm với ứng dụng.',
  'settings.engineCustom': 'Môi trường của bạn: {path}',
  'settings.engineInstalling': 'Đang cài đặt…',
  'settings.engineMissing': 'Chưa được cài đặt.',
  'settings.engineSetUp': 'Thiết lập engine',
  'settings.engineReinstall': 'Cài đặt lại',
  'settings.engineUseBuiltIn': 'Dùng engine tích hợp sẵn',
  'settings.engineUseOwnPython': 'Dùng Python của tôi',
  'settings.engineChooseAnotherPython': 'Chọn Python khác',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'Không tìm thấy card đồ họa: mô hình chạy trên CPU.',
  'settings.engineProcessorChosen': 'Mô hình chạy trên CPU, theo thiết lập Đồ họa bên dưới.',
  'settings.engineCheckAgain': 'Kiểm tra lại',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'Đồ họa',
  'settings.graphicsHint':
    'llama.cpp có phiên bản riêng cho từng loại card đồ họa. “Tự động” sẽ chọn phiên bản nhanh nhất mà máy tính này dùng được. Khi thay đổi, phiên bản đó sẽ được tải về.',
  'settings.graphicsHintShipped':
    '“Tự động” chạy mô hình trên card đồ họa nếu có. “Chỉ dùng CPU” không dùng card đồ họa.',
  'settings.graphicsAuto': 'Tự động',
  'settings.graphicsCpu': 'Chỉ dùng CPU',
  'settings.modelsFolder': 'Thư mục lưu mô hình',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'Các mô hình tải về được lưu trong {folder}.',
  'settings.greeting': 'Mô hình chào bạn khi nạp xong',
  'settings.greetingHint':
    'Mô hình chào bạn ngay khi nạp xong. Việc này cũng giúp mô hình khởi động trước, nên tin nhắn đầu tiên của bạn sẽ được trả lời nhanh.',
  'settings.updates': 'Cập nhật',
  'settings.updatesDisabled': 'Tắt khi ứng dụng chạy từ mã nguồn.',
  'settings.updatesAppStore': 'App Store giữ cho MonstarX Studio luôn được cập nhật.',
  'settings.updatesMicrosoftStore': 'Microsoft Store giữ cho MonstarX Studio luôn được cập nhật.',
  'settings.updatesLatest': 'Bạn đang dùng phiên bản mới nhất.',
  'settings.updatesNotChecked': 'Chưa kiểm tra.',
  'settings.updatesChecking': 'Đang kiểm tra…',
  'settings.updatesAvailable': 'Đã có phiên bản {version} để tải về.',
  'settings.updatesDownloading': 'Đang tải về phiên bản {version}, {percent}%',
  'settings.updatesReady':
    'Phiên bản {version} đã sẵn sàng và sẽ được cài đặt khi ứng dụng khởi động lại.',
  'settings.updatesCheckNow': 'Kiểm tra ngay',
  'settings.updatesDownload': 'Tải về',
  'settings.updatesRestart': 'Khởi động lại để cập nhật',
  'settings.updatesTryAgain': 'Thử lại',
  'settings.updatesDownloadFromGitHub': 'Tải về từ GitHub',
  'settings.autoUpdate': 'Tự động kiểm tra bản cập nhật',
  'settings.autoUpdateHint':
    'Tìm phiên bản mới trên GitHub khi ứng dụng khởi động và sau mỗi vài giờ.',
  'settings.advanced': 'Nâng cao',
  'settings.menuBar': 'Hiển thị trong thanh menu',
  'settings.menuBarHint':
    'Xem mô hình đã nạp, lượng bộ nhớ mô hình dùng và các máy tính đang kết nối, đồng thời gỡ mô hình khỏi bộ nhớ, ngay từ thanh menu. Khi bạn đóng cửa sổ, MonstarX Studio vẫn tiếp tục chạy ở đó.',
  'settings.tray': 'Hiển thị trong khay hệ thống',
  'settings.trayHint':
    'Xem mô hình đã nạp, lượng bộ nhớ mô hình dùng và các máy tính đang kết nối, đồng thời gỡ mô hình khỏi bộ nhớ, ngay từ khay hệ thống. Khi bạn đóng cửa sổ, MonstarX Studio vẫn tiếp tục chạy ở đó.',
  'settings.openAtLogin': 'Mở khi đăng nhập',
  'settings.openAtLoginHint': 'Khởi động MonstarX Studio khi bạn đăng nhập vào máy tính này.',
  'settings.openAtLoginFromSource': 'Có sẵn trong ứng dụng đã cài đặt.',
  'settings.openAtLoginApproval':
    'Đang chờ bạn cho phép. Hãy bật MonstarX Studio trong Cài đặt hệ thống, tại Cài đặt chung › Mục đăng nhập.',
  'settings.openLoginItems': 'Mở Mục đăng nhập',
  'settings.openAtLoginInSystem':
    'Windows sẽ mở MonstarX Studio khi bạn đăng nhập, sau khi bạn bật trong Cài đặt, tại Ứng dụng › Khởi động.',
  'settings.openStartupApps': 'Mở cài đặt Khởi động',
  'settings.startInMenuBar': 'Khởi động trong thanh menu',
  'settings.startInMenuBarHint':
    'Khi đăng nhập, MonstarX Studio mở mà không hiện cửa sổ. Hãy mở cửa sổ từ thanh menu khi bạn cần.',
  'settings.startInTray': 'Khởi động trong khay hệ thống',
  'settings.startInTrayHint':
    'Khi đăng nhập, MonstarX Studio mở mà không hiện cửa sổ. Hãy mở cửa sổ từ khay hệ thống khi bạn cần.',
  'settings.startupModel': 'Nạp mô hình khi khởi động',
  'settings.startupModelHint':
    'Mỗi lần MonstarX Studio khởi động, ứng dụng sẽ nạp mô hình này với cài đặt đã lưu, sẵn sàng cho bạn, các ứng dụng khác và các máy tính khác.',
  'settings.startupModelNone': 'Không có',
  'settings.about': 'Giới thiệu',
  'settings.aboutHint': 'Phiên bản {version}. Miễn phí và mã nguồn mở.',
  'settings.aboutOpen': 'Giới thiệu và miễn trừ trách nhiệm',

  // About the app and its makers.
  'about.title': 'Giới thiệu về MonstarX Studio',
  'about.pages': 'Trang',
  'about.pageAbout': 'Giới thiệu',
  'about.pageDisclaimer': 'Miễn trừ trách nhiệm',
  'about.version': 'Phiên bản {version}',
  'about.summary':
    'Chạy mô hình cục bộ từ một thư mục trên máy tính của bạn, kèm adapter nếu muốn, qua một cửa sổ chat gọn gàng và một API cục bộ.',
  'about.openSource':
    'MonstarX Studio là một dự án mã nguồn mở. Bất kỳ ai cũng có thể sử dụng, đọc mã nguồn, sửa đổi và chia sẻ theo giấy phép {license}.',
  'about.author': 'Tác giả',
  'about.company': 'Công ty',
  'about.source': 'Mã nguồn',
  'about.sourceValue': 'Mã nguồn mở',
  'about.viewOnGitHub': 'Xem trên GitHub',
  'about.privacy': 'Quyền riêng tư',
  'about.privacyValue': 'Không thu thập dữ liệu',
  'about.privacyPolicy': 'Chính sách quyền riêng tư',
  'about.responsibility':
    'Chỉ được tạo ra cho mục đích thử nghiệm và nghiên cứu. Bạn chịu trách nhiệm về các mô hình mình chạy và về những gì mình làm với chúng.',
  'about.readDisclaimer': 'Đọc tuyên bố miễn trừ trách nhiệm',
  'about.responsibilityStore':
    'Các mô hình chạy trên máy tính của bạn và có thể mắc lỗi. Bạn tự chọn mô hình để chạy, và bạn chịu trách nhiệm về cách mình sử dụng câu trả lời của chúng.',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text':
    'Chỉ dành cho thử nghiệm và nghiên cứu. Bạn chịu trách nhiệm về các mô hình mình chạy.',
  'disclaimerNote.link': 'Miễn trừ trách nhiệm',
  'disclaimerNote.textStore': 'Mô hình có thể mắc lỗi. Hãy kiểm tra lại thông tin quan trọng.',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'Sao chép mã',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'Mô hình này không còn ở đó nữa.',
  'model.issue.missing.hint':
    'Mô hình đã bị di chuyển hoặc bị xóa, hoặc nằm trên ổ đĩa chưa được kết nối.',
  'model.issue.notAFolder.message': 'Đây không phải là thư mục.',
  'model.issue.notAFolder.hint': 'Hãy chọn thư mục chứa các tệp của mô hình.',
  'model.issue.isAdapter.message': 'Thư mục này là adapter, không phải mô hình.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint':
    'Hãy chọn mô hình mà adapter này được tạo ra để dùng cùng, rồi thêm thư mục này bằng nút “{button}”.',
  'model.issue.noConfig.message': 'Thư mục này không có tệp config.json đọc được.',
  'model.issue.noConfig.hint': 'Thư mục mô hình cần có config.json nằm cạnh các tệp trọng số.',
  'model.issue.unsupportedArchitecture.message':
    'Engine đã cài đặt chưa chạy được kiến trúc “{architecture}”.',
  'model.issue.unsupportedArchitecture.hint':
    'Engine mới hơn có thể hỗ trợ kiến trúc này. Hãy kiểm tra bản cập nhật trong Cài đặt.',
  'model.issue.gguf.message': 'Mô hình GGUF chưa chạy được trên máy Mac.',
  'model.issue.gguf.hint':
    'Các mô hình này chạy được trong MonstarX Studio cho Windows. Trên máy Mac, hãy chọn một mô hình MLX.',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'Đây không phải là mô hình GGUF.',
  'model.issue.notGguf.hint': '{reason} Hãy chọn một tệp .gguf.',
  'model.issue.chooseGguf.hint': 'Hãy chọn tệp .gguf của mô hình.',
  'model.issue.ggufFolder.message':
    'Thư mục này chứa các tệp GGUF. Thay vào đó, hãy mở một trong các tệp này.',
  'model.issue.ggufIsAdapter.message': 'Tệp này là adapter, không phải mô hình.',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint':
    'Hãy chọn mô hình mà adapter này được tạo ra để dùng cùng, rồi thêm tệp này bằng nút “{button}”.',
  'model.issue.ggufIsProjector.message':
    'Tệp này là phần xử lý hình ảnh của một mô hình, không phải bản thân mô hình.',
  'model.issue.ggufIsProjector.hint':
    'Hãy chọn tệp .gguf chính của mô hình. Ứng dụng sẽ tìm thấy tệp này nằm cạnh tệp đó và dùng nó cho hình ảnh.',
  'model.issue.ggufNotFirstPart.message': 'Đây là một phần của mô hình được chia thành nhiều tệp.',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'Hãy chọn phần đầu tiên, {file}.',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'Mô hình này bị thiếu một phần: {file}.',
  'model.issue.ggufPartMissing.hint':
    'Mô hình này được chia thành {parts} tệp. Hãy để tất cả trong cùng một thư mục.',
  'model.issue.mlxNeedsMac.message': 'Đây là mô hình MLX, chỉ chạy được trên máy Mac.',
  'model.issue.mlxNeedsMac.hint':
    'Hãy tải về phiên bản GGUF của mô hình, rồi chọn tệp .gguf của phiên bản đó.',
  'model.issue.noWeights.message': 'Thư mục này không có trọng số mô hình.',
  'model.issue.noWeights.hint':
    'Hãy chọn thư mục chứa các tệp .safetensors và một tệp config.json.',
  'model.issue.pytorch.message': 'Đây là mô hình PyTorch, không phải bản đã chuyển đổi sang MLX.',
  'model.issue.pytorch.hint':
    'Hãy chuyển đổi bằng mlx_lm.convert hoặc tải về phiên bản MLX của mô hình.',
  'model.issue.unreadableWeights.message': 'Không đọc được {file}.',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} Có thể quá trình tải về chưa hoàn tất.',
  'model.issue.memoryTight.message':
    'Mô hình này cần phần lớn bộ nhớ GPU của máy tính này ({size} / {limit}).',
  'model.issue.memoryTight.hint': 'Hãy đóng các ứng dụng khác trước khi nạp và giữ ngữ cảnh ngắn.',
  'model.issue.memoryTooLarge.message':
    'Mô hình này lớn hơn bộ nhớ GPU của máy tính này ({size} / {limit}).',
  'model.issue.memoryTooLarge.hint':
    'Mô hình sẽ chạy rất chậm hoặc không nạp được. Một bản lượng tử hóa nhỏ hơn sẽ phù hợp hơn.',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'Mô hình này cần phần lớn bộ nhớ của máy tính này ({size} / {limit}).',
  'model.issue.memoryTooLargeSystem.message':
    'Mô hình này lớn hơn bộ nhớ của máy tính này ({size} / {limit}).',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message':
    'Mô hình này lớn hơn bộ nhớ của card đồ họa ({size} / {limit}).',
  'model.issue.memoryPartial.hint':
    'Một phần mô hình sẽ chạy trên CPU, vốn chậm hơn. Một bản lượng tử hóa nhỏ hơn sẽ chạy nhanh hơn.',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'Đây là adapter PyTorch (PEFT), không phải adapter MLX.',
  'adapter.issue.pytorch.hint':
    'Mô hình MLX cần adapter được huấn luyện hoặc chuyển đổi bằng mlx-lm.',
  'adapter.issue.notAnAdapter.message': 'Thư mục này không phải là adapter MLX.',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'Thư mục adapter chứa {weights} và {config}.',
  'adapter.issue.unreadable': 'Không đọc được adapter.',
  'adapter.issue.wrongModel.message':
    'Adapter này được tạo cho một mô hình khác, không phải {model}.',
  'adapter.issue.wrongModel.hint':
    '{missing} trong số {total} lớp mà adapter thay đổi không tồn tại trong mô hình này.',
  'adapter.issue.notGgufAdapter.message': 'Tệp này không phải là adapter GGUF.',
  'adapter.issue.notGgufAdapter.hint':
    'Mô hình GGUF cần một adapter LoRA đã được chuyển đổi sang GGUF, chẳng hạn bằng convert_lora_to_gguf.py.',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'Adapter này được tạo cho kiến trúc {adapter}, còn mô hình này dùng kiến trúc {model}.',
  'adapter.issue.wrongSize.message': 'Adapter này không khớp với {model}.',
  'adapter.issue.wrongSize.hint':
    '{different} trong số {total} lớp mà adapter thay đổi có kích thước khác trong mô hình này.',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'Không cài đặt được engine.',
  'environment.error.installFailed.hint': 'Hãy kiểm tra kết nối internet rồi thử lại.',
  'environment.error.customPython.message':
    'Môi trường Python bạn chọn không chạy được mô hình MLX.',
  'environment.error.customPython.hint':
    'Hãy cài đặt mlx-lm vào môi trường đó, hoặc chuyển lại sang engine tích hợp sẵn trong Cài đặt.',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'Engine chưa được thiết lập.',
  'engine.error.notSetUp.hint': 'Hãy hoàn tất thiết lập engine, rồi nạp lại mô hình.',
  'engine.error.noFreePort': 'Không tìm thấy cổng mạng trống nào trên máy tính này.',
  'engine.error.portTaken.message':
    'Một ứng dụng khác đã bắt đầu dùng cổng {port} trong lúc mô hình đang nạp.',
  'engine.error.portTaken.hint': 'Hãy nạp lại mô hình, hoặc chọn cổng khác trong Cài đặt.',
  'engine.error.unsupportedArchitecture.message':
    'Engine không chạy được kiến trúc “{architecture}”.',
  'engine.error.unsupportedArchitecture.hint':
    'Engine mới hơn có thể hỗ trợ kiến trúc này. Hãy kiểm tra bản cập nhật trong Cài đặt.',
  'engine.error.outOfMemory.message': 'Máy tính này đã hết bộ nhớ trong lúc nạp mô hình.',
  'engine.error.outOfMemory.hint':
    'Hãy đóng các ứng dụng khác rồi thử lại, hoặc dùng mô hình nhỏ hơn.',
  'engine.error.missingFiles.message': 'Thư mục mô hình bị thiếu tệp.',
  'engine.error.missingFiles.hint':
    'Hãy kiểm tra xem quá trình tải về đã hoàn tất chưa, rồi chọn lại thư mục.',
  'engine.error.unreadableModel.message': 'Engine không đọc được mô hình này.',
  'engine.error.unreadableModel.hint':
    'Mô hình được chuyển đổi theo một bố cục, hoặc cho một phiên bản engine, mà engine này không hiểu.',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message':
    'Tệp xử lý hình ảnh nằm cạnh mô hình này không khớp với mô hình.',
  'engine.error.projector.hint':
    'Hãy thay tệp mmproj trong thư mục của mô hình bằng tệp được tạo cho mô hình này, hoặc xóa tệp đó để nạp mô hình mà không dùng hình ảnh.',
  'engine.error.adapter.message': 'Adapter không khớp với mô hình này.',
  'engine.error.adapter.hint': 'Hãy chọn một adapter được tạo cho mô hình này.',
  'engine.error.loadFailed.message': 'Không nạp được mô hình.',
  'engine.error.loadFailed.hint': 'Phần chi tiết cho biết engine đã báo cáo gì.',
  'engine.error.notAnswering.message': 'Engine đã nạp mô hình nhưng không bắt đầu phản hồi.',
  'engine.error.notAnswering.hint':
    'Hãy nạp lại mô hình. Nếu vẫn tiếp diễn, hãy thử cổng khác trong Cài đặt.',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'Engine đã hết bộ nhớ và dừng lại.',
  'engine.error.crashedOutOfMemory.hint':
    'Hãy nạp lại mô hình với ngữ cảnh ngắn hơn, hoặc đóng các ứng dụng khác.',
  'engine.error.crashed.message': 'Engine đã dừng đột ngột.',
  'engine.error.crashed.hint': 'Hãy nạp lại mô hình để tiếp tục.',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'Chưa nạp mô hình nào.',
  'chat.error.noModel.hint': 'Hãy nạp một mô hình trước.',
  'chat.error.overContextLimit':
    'Cuộc trò chuyện này cần {needed} token nhưng giới hạn ngữ cảnh là {limit}. Hãy bắt đầu đoạn chat mới, rút ngắn tin nhắn hoặc tăng giới hạn ngữ cảnh.',
  'chat.error.noAnswer.message': 'Engine không trả lời được.',
  'chat.error.noAnswer.hint': 'Phần chi tiết cho biết engine đã báo cáo gì.',
  'chat.error.notResponding.message': 'Engine đã ngừng phản hồi.',
  'chat.error.notResponding.hint': 'Hãy nạp lại mô hình để tiếp tục.',

  // Why an update failed.
  'updates.error.checkFailed.message': 'Không kiểm tra được bản cập nhật.',
  'updates.error.checkFailed.hint': 'Hãy kiểm tra kết nối internet rồi thử lại.',
  'updates.error.installFailed.message': 'Không cài đặt được bản cập nhật.',
  'updates.error.installFailed.hint': 'Thay vào đó, bạn có thể tải về phiên bản mới từ GitHub.',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'Quá trình tải về đã dừng.',
  'library.error.network.hint':
    'Hãy kiểm tra kết nối internet, rồi bấm “Thử lại”. Quá trình tải về sẽ tiếp tục từ chỗ đã dừng.',
  'library.error.damaged.message': 'Một tệp tải về bị hỏng.',
  'library.error.damaged.hint': 'Bấm “Thử lại” để tải về lại tệp đó.',
  'library.error.unavailable.message': 'Hugging Face không còn cung cấp mô hình này.',
  'library.error.unavailable.hint':
    'Có thể mô hình đã bị chuyển đi hoặc được đặt ở chế độ riêng tư. Phiên bản mới hơn của ứng dụng có thể sẽ liệt kê lại mô hình này.',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'Không đủ dung lượng trống.',
  'library.error.diskFull.hint':
    'Bản tải về này cần thêm {size}, trong khi dung lượng trống chỉ còn {free}. Hãy giải phóng dung lượng hoặc chọn thư mục lưu mô hình khác, rồi bấm “Thử lại”.',
  'library.error.diskFullNow.hint':
    'Ổ đĩa đã đầy trong lúc tải về. Hãy giải phóng dung lượng, rồi bấm “Thử lại”.',
  'library.error.folder.message': 'Không ghi được vào thư mục lưu mô hình.',
  'library.error.folder.hint': 'Hãy chọn thư mục lưu mô hình khác, rồi bấm “Thử lại”.',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'Thư mục lưu mô hình đã có một thư mục trùng tên.',
  'library.error.exists.hint': 'Hãy di chuyển hoặc đổi tên {folder}, rồi bấm “Thử lại”.',
  'library.error.notInFolder': 'Chỉ có thể xóa ở đây những mô hình nằm trong thư mục lưu mô hình.',
  'library.error.inUse': 'Mô hình này đã được nạp. Hãy gỡ mô hình khỏi bộ nhớ trước khi xóa.',
  'library.error.busy': 'Hãy đợi các bản tải về hoàn tất rồi mới đổi thư mục lưu mô hình.',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'Hãy nhập một địa chỉ, ví dụ 192.168.1.20 hoặc studio.local:8090.',
  'network.error.unreachable':
    'Không có phản hồi từ {address}. Hãy kiểm tra địa chỉ, và đảm bảo máy tính kia đang bật, đã kết nối vào mạng này và đang chia sẻ.',
  'network.error.keyNeeded': 'Máy chủ này cần khóa truy cập.',
  'network.error.keyRefused': 'Máy chủ không chấp nhận khóa truy cập.',
  'network.error.notModelServer': '{address} có phản hồi, nhưng đó không phải là máy chủ mô hình.',
  'network.error.noModels': 'Máy chủ này không có mô hình nào để trò chuyện.',
  'network.error.modelGone': 'Máy chủ không còn cung cấp mô hình đó.',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} đã ngừng phản hồi.',
  'network.error.lostHint':
    'Hãy kiểm tra xem máy tính kia đã bật và đã kết nối vào mạng này chưa, rồi thử lại.',
  'network.error.shareFailed': 'Không thể bắt đầu chia sẻ trên cổng {port}.',
  'network.error.shareFailedHint':
    'Có thể một ứng dụng khác đang dùng cổng đó. Hãy thoát ứng dụng đó, rồi tắt chia sẻ và bật lại.',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'Thư mục đó không được chọn trong ứng dụng này.',

  // The system file dialogs.
  'dialog.choosePython.title': 'Chọn trình thông dịch Python',
  'dialog.choosePython.message': 'Hãy chọn tệp python của một môi trường đã cài đặt mlx-lm.',
  'dialog.choosePython.button': 'Dùng Python này',
  'dialog.chooseModel.title': 'Chọn thư mục mô hình',
  'dialog.chooseModel.button': 'Chọn mô hình',
  'dialog.chooseGguf.title': 'Chọn tệp mô hình GGUF',
  'dialog.chooseAdapter.title': 'Chọn thư mục adapter',
  'dialog.chooseGgufAdapter.title': 'Chọn tệp adapter GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'Mô hình GGUF',
  'dialog.chooseAdapter.button': 'Chọn adapter',
  'dialog.chooseModelsFolder.title': 'Chọn nơi lưu các mô hình tải về',
  'dialog.chooseModelsFolder.button': 'Dùng thư mục này',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'Giới thiệu về {app}',
  'menu.app.settings': 'Cài đặt…',
  'menu.app.services': 'Dịch vụ',
  'menu.app.hide': 'Ẩn {app}',
  'menu.app.hideOthers': 'Ẩn các ứng dụng khác',
  'menu.app.showAll': 'Hiển thị tất cả',
  'menu.app.quit': 'Thoát {app}',
  'menu.file.title': 'Tệp',
  'menu.file.newChat': 'Đoạn chat mới',
  'menu.file.openModel': 'Mở mô hình…',
  'menu.file.closeWindow': 'Đóng cửa sổ',
  'menu.edit.title': 'Sửa',
  'menu.edit.undo': 'Hoàn tác',
  'menu.edit.redo': 'Làm lại',
  'menu.edit.cut': 'Cắt',
  'menu.edit.copy': 'Sao chép',
  'menu.edit.paste': 'Dán',
  'menu.edit.selectAll': 'Chọn tất cả',
  'menu.view.title': 'Xem',
  'menu.view.toggleSidebar': 'Hiện/ẩn thanh bên',
  'menu.view.toggleModelPanel': 'Hiện/ẩn bảng mô hình',
  'menu.view.actualSize': 'Kích cỡ thực',
  'menu.view.zoomIn': 'Phóng to',
  'menu.view.zoomOut': 'Thu nhỏ',
  'menu.view.toggleFullScreen': 'Bật/tắt toàn màn hình',
  'menu.window.title': 'Cửa sổ',
  'menu.window.minimize': 'Thu nhỏ',
  'menu.window.zoom': 'Thu phóng',
  'menu.window.bringAllToFront': 'Đưa tất cả lên trước',
  'menu.help.title': 'Trợ giúp',
  'menu.help.disclaimer': 'Miễn trừ trách nhiệm',
  'menu.help.github': '{app} trên GitHub',
  'menu.help.reportProblem': 'Báo cáo sự cố',

  'tray.unload': 'Gỡ mô hình khỏi bộ nhớ',
  'tray.stopLoading': 'Dừng nạp',
  'tray.load': 'Nạp mô hình',
  'tray.noModels': 'Chưa có mô hình nào',
  'tray.allModels': 'Tất cả mô hình…',
  'tray.share': 'Chia sẻ trong mạng này',
  'tray.open': 'Mở {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'Tối thiểu',
  'reasoning.effort.low': 'Thấp',
  'reasoning.effort.medium': 'Trung bình',
  'reasoning.effort.high': 'Cao',
  'reasoning.effort.xhigh': 'Rất cao',
  'reasoning.effort.max': 'Tối đa',

  // Chats in which the model works as an agent.
  'agent.pill': 'Agent',
  'agent.menuTitle': 'Giao việc cho mô hình',
  'agent.menuBody':
    'Trong thư mục bạn chọn, mô hình sẽ đọc, ghi và sắp xếp tệp, chạy lệnh và dùng các trình kết nối của bạn.',
  'agent.chooseFolder': 'Chọn thư mục…',
  'agent.newFolder': 'Bắt đầu với thư mục trống',
  'agent.recentFolders': 'Thư mục gần đây',
  'agent.connectors': 'Trình kết nối…',
  'agent.turnOff': 'Tắt',
  'agent.noTools':
    '{model} không dùng được công cụ nên không thể làm việc như một agent. Hãy chọn một mô hình dùng được công cụ.',
  'agent.mode.label': 'Khi nào agent hỏi bạn',
  'agent.mode.ask': 'Hỏi trước',
  'agent.mode.askHint':
    'Bạn xem và cho phép từng thay đổi, từng lệnh trước khi chúng được thực hiện.',
  'agent.mode.auto': 'Tự làm việc',
  'agent.mode.autoHint':
    'Thay đổi tệp và chạy lệnh trong thư mục mà không hỏi. Agent sẽ hỏi trước khi làm bất cứ việc gì vượt ra ngoài phạm vi đó.',
  'agent.mode.autoHintCommands':
    'Thay đổi tệp trong thư mục mà không hỏi. Agent sẽ hỏi trước mỗi lệnh.',
  'agent.empty.title': 'Bạn cần làm gì?',
  'agent.empty.body':
    '{model} làm việc trong “{folder}”. Bạn thấy từng bước và có thể hoàn tác những gì mô hình thay đổi.',
  'agent.empty.context':
    'Ngữ cảnh của mô hình này hiện là {count} token. Agent làm việc tốt hơn khi ngữ cảnh lớn hơn.',
  'agent.empty.raise': 'Dùng {count}',
  'agent.sentTo': 'Nội dung mô hình đọc trong thư mục được gửi đến {place}, nơi mô hình này chạy.',
  'agent.placeholder': 'Mô tả việc cần làm',
  'agent.contextHint':
    'Đang dùng {used} trên {limit} token. Khi đoạn chat vượt quá ngữ cảnh, các phần trước đó sẽ được tóm tắt.',
  'agent.step.read': 'Đọc',
  'agent.step.list': 'Liệt kê',
  'agent.step.search': 'Tìm',
  'agent.step.write': 'Ghi',
  'agent.step.edit': 'Sửa',
  'agent.step.move': 'Di chuyển',
  'agent.step.delete': 'Xóa',
  'agent.step.folder': 'Thư mục mới',
  'agent.step.sum': 'Tính',
  'agent.step.command': 'Chạy',
  'agent.status.preparing': 'Đang viết',
  'agent.status.asking': 'Đang chờ bạn',
  'agent.status.running': 'Đang chạy',
  'agent.status.done': 'Xong',
  'agent.status.failed': 'Thất bại',
  'agent.status.refused': 'Không được phép',
  'agent.status.stopped': 'Đã dừng',
  'agent.step.noOutput': 'Không có đầu ra',
  'agent.step.notShown': 'Nội dung không được hiển thị vì không phải là văn bản hoặc quá lớn.',
  'agent.writing': 'Đang viết bước tiếp theo, {count} token',
  'agent.compacted': 'Các phần trước đó của đoạn chat này đã được tóm tắt để có thêm chỗ.',
  'agent.ask.change': 'Cho phép thay đổi này?',
  'agent.ask.command': 'Chạy lệnh này?',
  'agent.ask.connector': 'Dùng {connector}?',
  'agent.ask.reachFolder':
    'Lệnh này chỉ thay đổi được tệp trong thư mục này và không truy cập được internet.',
  'agent.ask.reachInternet': 'Lệnh này dùng internet và chỉ thay đổi được tệp trong thư mục này.',
  'agent.ask.reachAll': 'Lệnh này truy cập được mọi thứ mà bạn truy cập được trên máy tính này.',
  'agent.ask.gitHook':
    'Git tự chạy tệp này, chẳng hạn khi bạn commit. Chỉ cho phép nếu bạn biết tệp này làm gì.',
  'agent.ask.allow': 'Cho phép',
  'agent.ask.always': 'Luôn cho phép trong đoạn chat này',
  'agent.ask.alwaysChanges':
    'Từ giờ trong đoạn chat này, cho phép mọi thay đổi tệp trong thư mục này',
  'agent.ask.alwaysCommands':
    'Từ giờ trong đoạn chat này, cho phép mọi lệnh có phạm vi truy cập không rộng hơn lệnh này',
  'agent.ask.alwaysThis': 'Từ giờ trong đoạn chat này, chỉ cho phép đúng thao tác này',
  'agent.ask.alwaysTool': 'Từ giờ trong đoạn chat này, cho phép công cụ này dù được yêu cầu làm gì',
  'agent.ask.no': 'Không cho phép',
  'agent.changed': 'Tệp đã thay đổi: {count}',
  'agent.undo': 'Hoàn tác',
  'agent.undone': 'Đã hoàn tác các thay đổi',
  'agent.undoSkipped': 'Được giữ nguyên vì đã có thay đổi khác sau đó: {files}',
  'agent.replaced.trash': 'Nội dung trước đó nằm trong Thùng rác: {name}',
  'agent.replaced.recycleBin': 'Nội dung trước đó nằm trong Thùng rác: {name}',
  'agent.replaced.folder': 'Nội dung trước đó hiện nằm trong thư mục {name}',
  'agent.undoPartial': 'Không lưu được bản sao của một số tệp nên không thể hoàn tác tất cả.',
  'agent.undoFirst':
    'Trước tiên, hãy hoàn tác những gì câu trả lời này đã thay đổi, hoặc viết một tin nhắn mới.',
  'agent.notify.asking': 'Agent cần bạn cho phép',
  'agent.notify.done': 'Agent đã làm xong',
  'agent.error.folderTooWide':
    'Agent không thể làm việc trong thư mục này vì thư mục chứa tệp hệ thống, khóa hoặc toàn bộ dữ liệu của bạn. Hãy chọn một thư mục chỉ có những gì agent cần.',
  'agent.error.folderGone': 'Thư mục này không còn tồn tại: {folder}',
  'agent.error.busy': 'Agent vẫn đang làm việc trong đoạn chat này.',
  'agent.error.nothingToUndo': 'Không còn gì để hoàn tác.',
  'agent.undoneFolder': 'Thay đổi đã hoàn tác {time}',
  'agent.error.ended': 'Agent đã dừng đột ngột. Hãy gửi một tin nhắn để tiếp tục.',
  'dialog.chooseAgentFolder.title': 'Chọn thư mục để agent làm việc',
  'dialog.startProgram.title': 'Khởi chạy chương trình này cho agent?',
  'dialog.startProgram.body':
    'Chương trình này khởi chạy mỗi khi agent làm việc và làm được mọi việc mà bạn làm được trên máy tính này. Chỉ tiếp tục nếu bạn biết đó là gì.',
  'dialog.startProgram.button': 'Khởi chạy',
  'connectors.title': 'Trình kết nối',
  'connectors.hint':
    'Các dịch vụ và chương trình cung cấp thêm công cụ cho agent, chẳng hạn như ghi chú, lịch hoặc kho mã nguồn của bạn. Dịch vụ hoặc chương trình nào hỗ trợ MCP (Model Context Protocol) cũng dùng được.',
  'connectors.add': 'Thêm…',
  'connectors.tools': 'Công cụ: {count}',
  'connectors.connecting': 'Đang kết nối…',
  'connectors.needsSignIn': 'Bạn cần đăng nhập.',
  'connectors.signIn': 'Đăng nhập…',
  'connectors.finishInBrowser': 'Hãy hoàn tất việc đăng nhập trong trình duyệt.',
  'connectors.check': 'Kiểm tra lại',
  'connectors.edit': 'Sửa {name}',
  'connectors.remove': 'Gỡ bỏ',
  'connectors.addTitle': 'Thêm trình kết nối',
  'connectors.editTitle': 'Sửa trình kết nối',
  'connectors.name': 'Tên',
  'connectors.kind': 'Loại',
  'connectors.web': 'Dịch vụ trên web',
  'connectors.program': 'Chương trình trên máy tính này',
  'connectors.address': 'Địa chỉ',
  'connectors.command': 'Lệnh',
  'connectors.commandHint': 'Nhập như khi bạn gõ trong terminal.',
  'connectors.keys': 'Khóa',
  'connectors.keysHintWeb':
    'Chỉ cần khi dịch vụ yêu cầu: được gửi dưới dạng header. Dịch vụ có cách đăng nhập riêng sẽ mở trong trình duyệt của bạn. Khóa được lưu ở dạng mã hóa.',
  'connectors.keysHintProgram':
    'Chỉ cần khi chương trình yêu cầu: được truyền cho chương trình dưới dạng biến môi trường. Khóa được lưu ở dạng mã hóa.',
  'connectors.addKey': 'Thêm khóa',
  'connectors.keyName': 'Tên khóa',
  'connectors.keyValue': 'Giá trị',
  'connectors.keySaved': 'Đã lưu',
  'connectors.removeKey': 'Gỡ bỏ {name}',
  'connectors.trustWeb':
    'Agent có thể gửi những gì đọc được đến dịch vụ này. Chỉ thêm những dịch vụ bạn tin cậy.',
  'connectors.trustProgram':
    'Chương trình chạy với mọi quyền của bạn trên máy tính này. Chỉ thêm những chương trình bạn tin cậy.',
  'connectors.save': 'Lưu',
  'connectors.error.name': 'Hãy đặt tên cho trình kết nối.',
  'connectors.error.address': 'Hãy nhập địa chỉ đầy đủ, bắt đầu bằng https://',
  'connectors.error.program': 'Hãy nhập lệnh khởi động chương trình.',
  'connectors.error.secret':
    'Không dùng được “{name}”. Hãy kiểm tra xem tên và giá trị có chứa dấu cách hoặc ký tự xuống dòng không.',
  'connectors.error.timeout': 'Không nhận được phản hồi kịp thời.',
}
