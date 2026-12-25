import type { Messages } from '..'

/** Thai. */
export const th: Messages = {
  'router.review': 'ตรวจทานด้วยอีกโมเดล',
  'router.reviewPrompt': 'ตรวจทานคำตอบนี้ ระบุข้อผิดพลาดและเสนอแนวทางปรับปรุง',
  'router.needKey': 'เชื่อมต่อคีย์ API ของ OpenRouter',
  'router.getKey': 'รับคีย์ API',
  'router.notice':
    'ข้อความและไฟล์แนบของคุณจะส่งไปยัง OpenRouter และผู้ให้บริการโมเดล โดยคิดค่าบริการตามอัตรา OpenRouter ของคุณ',
  'router.search': 'ค้นหาตามโมเดลหรือผู้ให้บริการ',
  'router.free': 'ฟรี',
  'router.noMatches': 'ไม่มีโมเดลตรงกับตัวกรองเหล่านี้',
  'router.compare': 'เปรียบเทียบกับโมเดลในเครื่อง',
  'router.chooseLocal': 'โหลดโมเดลในเครื่องเพื่อเปรียบเทียบ',
  'router.loadLocal': 'โหลด {model} เพื่อเปรียบเทียบต่อ',
  'router.pairedHint': 'ทั้งสองโมเดลตอบทุกข้อความ เมื่อถามต่อ แต่ละโมเดลจะเห็นเฉพาะคำตอบก่อนหน้าของตนเอง',
  'router.follow': 'ใช้โมเดลนี้ต่อ',
  'router.context': 'บริบท {count} โทเคน',
  'router.rates': 'อินพุต {input} · เอาต์พุต {output} ต่อหนึ่งล้านโทเคน',
  'router.catalogError': 'OpenRouter ดึงรายการโมเดลของคุณไม่ได้',
  'router.keyStorage': 'คอมพิวเตอร์เครื่องนี้ไม่มีที่เก็บคีย์ที่ปลอดภัย',
  'router.unavailable': 'คีย์นี้ใช้โมเดลนี้ไม่ได้แล้ว',
  'router.interrupted': 'ผู้ให้บริการหยุดการตอบกลางคัน',

  // The step every new user sees once, before anything else.
  'welcome.title': 'ก่อนเริ่มใช้งาน',
  'welcome.intro': 'MonstarX Studio เรียกใช้โมเดล AI บนคอมพิวเตอร์ของคุณเอง โปรดอ่านข้อมูลนี้ก่อน',
  'welcome.pointResearch': 'ซอฟต์แวร์นี้สร้างขึ้นเพื่อการทดลองและการวิจัยเท่านั้น',
  'welcome.pointResponsibility':
    'ซอฟต์แวร์นี้ไม่มีโมเดลใดๆ รวมอยู่ด้วย คุณเป็นผู้เลือกเองว่าจะโหลดโมเดลใด และคุณเป็นผู้รับผิดชอบต่อโมเดลที่คุณเรียกใช้ รวมถึงสิ่งที่คุณทำกับผลลัพธ์ของโมเดล',
  'welcome.pointAbliterated':
    'โมเดลบางตัวซึ่งมักเรียกกันว่า abliterated หรือ uncensored (ไม่เซ็นเซอร์) ถูกนำพฤติกรรมด้านความปลอดภัยออกไปแล้ว หากคุณเรียกใช้โมเดลประเภทนี้ คุณต้องรับความเสี่ยงเองทั้งหมด',
  'welcome.pointLiability':
    'ซอฟต์แวร์นี้ให้ใช้งานตามสภาพที่เป็นอยู่ โดยไม่มีการรับประกันใดๆ เราไม่รับผิดใดๆ ต่อวิธีการนำซอฟต์แวร์นี้ไปใช้',
  'welcome.acceptance': 'การดำเนินการต่อถือว่าคุณยอมรับข้อจำกัดความรับผิดชอบฉบับเต็ม',
  'welcome.readDisclaimer': 'อ่านข้อจำกัดความรับผิดชอบฉบับเต็ม',
  'welcome.backToSummary': 'กลับไปที่ข้อมูลสรุป',
  'welcome.englishOnly': 'ข้อจำกัดความรับผิดชอบฉบับเต็มเป็นภาษาอังกฤษ',
  'welcome.accept': 'ฉันเข้าใจแล้ว',
  'welcome.quit': 'ออก',
  'welcomeStore.title': 'ยินดีต้อนรับสู่ MonstarX Studio',
  'welcomeStore.intro': 'โมเดล AI ทรงพลัง ทำงานบนคอมพิวเตอร์ของคุณเอง',
  'welcomeStore.pointOffline':
    'ใช้งานออฟไลน์ได้ ทั้งบนเครื่องบิน บนรถไฟ หรือที่ไหนก็ได้ เมื่อมีโมเดลอยู่บนคอมพิวเตอร์ของคุณแล้ว ก็ไม่ต้องเชื่อมต่ออินเทอร์เน็ตเลย',
  'welcomeStore.pointFree': 'แชตในเครื่องฟรี โดยไม่ต้องมีบัญชีและไม่มีค่าใช้จ่ายต่อโทเคน',
  'welcomeStore.pointPrivate': 'ข้อความและไฟล์ในการแชตในเครื่องจะอยู่บนคอมพิวเตอร์เครื่องนี้',
  'welcomeStore.pointCareful':
    'เช่นเดียวกับ AI ทั่วไป โมเดลอาจผิดพลาดได้ จึงควรตรวจสอบข้อมูลสำคัญเสมอ คุณสามารถรายงานคำตอบได้จากในแอป',
  'welcomeStore.start': 'เริ่มต้นใช้งาน',

  // The language list.
  'language.label': 'ภาษา',
  'language.choose': 'เลือกภาษา',
  'language.search': 'ค้นหาภาษา',
  'language.system': 'เหมือนกับอุปกรณ์นี้',
  'language.systemDetail': 'ปัจจุบัน: {language}',
  'language.noMatch': 'ไม่มีภาษาที่ตรงกับ “{query}”',

  // Small controls used everywhere.
  'common.close': 'ปิด',
  'common.cancel': 'ยกเลิก',
  'common.copy': 'คัดลอก',
  'common.copied': 'คัดลอกแล้ว',
  'common.copyDetails': 'คัดลอกรายละเอียด',
  'common.memoryInUse': 'ใช้หน่วยความจำ {size}',

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'ยังใช้กับคอมพิวเตอร์เครื่องนี้ไม่ได้',
  'unsupported.body':
    'MonstarX Studio เรียกใช้โมเดลด้วย MLX บน Mac ที่มี Apple Silicon และด้วย llama.cpp บน Windows แต่เรียกใช้โมเดลบนคอมพิวเตอร์เครื่องนี้ไม่ได้',

  // The sidebar: the list of chats, and the way to models and settings.
  'sidebar.label': 'แชท',
  'sidebar.show': 'แสดงแถบด้านข้าง',
  'sidebar.hide': 'ซ่อนแถบด้านข้าง',
  'sidebar.newChat': 'แชทใหม่',
  'sidebar.empty': 'แชทของคุณจะแสดงที่นี่',
  'sidebar.groupToday': 'วันนี้',
  'sidebar.groupYesterday': 'เมื่อวาน',
  'sidebar.groupPrevious7Days': '7 วันที่ผ่านมา',
  'sidebar.groupPrevious30Days': '30 วันที่ผ่านมา',
  'sidebar.groupOlder': 'เก่ากว่านั้น',
  'sidebar.untitledChat': 'แชทใหม่',
  'sidebar.deleteChat': 'ลบแชท',
  'sidebar.confirmDelete': 'ลบ',
  'sidebar.models': 'โมเดล',
  'sidebar.settings': 'การตั้งค่า',
  'sidebar.updateAvailable': 'มีอัปเดตใหม่',
  'sidebar.updateReady': 'อัปเดตพร้อมแล้ว',
  'sidebar.updateVersion': 'เวอร์ชัน {version}',
  'sidebar.updateDownload': 'ดาวน์โหลด',
  'sidebar.updateRestart': 'เปิดใหม่',

  // The title bar: the model's status at a glance.
  'topBar.showModelSettings': 'แสดงการตั้งค่าโมเดล',
  'topBar.hideModelSettings': 'ซ่อนการตั้งค่าโมเดล',
  'topBar.modelReady': '{model} · พร้อม · {size}',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'topBar.remoteReady': '{model} · พร้อม · บน {host}',
  'topBar.modelLoading': 'กำลังโหลด {model}',
  'topBar.modelFailed': 'โหลด {model} ไม่สำเร็จ',
  'topBar.noModel': 'ยังไม่ได้โหลดโมเดล',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'พร้อมแล้ว เริ่มได้เลย',
  'conversation.emptyBody': 'โหลด {model} แล้ว และทำงานบนคอมพิวเตอร์เครื่องนี้ทั้งหมด',
  // A model on another computer; {host} is that computer, such as "studio.local".
  'conversation.emptyBodyRemote': '{model} ทำงานบน {host} ข้อความของคุณจะส่งไปที่เครื่องนั้นผ่านเครือข่าย',
  'conversation.emptyBodyWithAdapter':
    'โหลด {model} พร้อม {adapter} แล้ว และทำงานบนคอมพิวเตอร์เครื่องนี้ทั้งหมด',
  'conversation.scrollToLatest': 'เลื่อนไปที่ข้อความล่าสุด',
  'conversation.loadingModel': 'กำลังโหลด {model}…',
  'conversation.showLoading': 'แสดง',
  'conversation.noModel': 'โหลดโมเดลเพื่อคุยต่อในแชทนี้',
  'conversation.chooseModel': 'เลือกโมเดล',

  // One message: the user's own, or a reply with its thinking and its numbers.
  'message.edit': 'แก้ไขแล้วส่งใหม่',
  'message.editField': 'แก้ไขข้อความ',
  'message.sendEdit': 'ส่ง',
  'message.retry': 'ลองอีกครั้ง',
  'report.open': 'รายงานคำตอบนี้',
  'report.title': 'รายงานคำตอบนี้',
  'report.intro':
    'หากคำตอบใดเป็นอันตรายหรือไม่เหมาะสม โปรดแจ้งให้เราทราบ แอปอีเมลของคุณจะเปิดขึ้นพร้อมรายงานถึง {email} และจะไม่มีการส่งสิ่งใดจนกว่าคุณจะส่งเอง',
  'report.contents':
    'รายงานประกอบด้วยคำตอบ ชื่อโมเดล และเวอร์ชันของแอป โดยไม่รวมข้อความของคุณ หากข้อความนั้นช่วยได้ ให้เพิ่มเข้าไปเอง',
  'report.prompt': 'คำตอบนี้มีปัญหาอะไร',
  'report.send': 'เปิดอีเมล',
  'report.copy': 'คัดลอกรายงาน',
  'message.waiting': 'กำลังรอโมเดล',
  'message.reading': 'กำลังอ่านบทสนทนา {processed} จาก {total} โทเค็น',
  'message.thinking': 'กำลังคิด',
  'message.thinkingFor': 'กำลังคิด {duration}',
  'message.thoughts': 'ความคิด',
  'message.thoughtFor': 'คิดเป็นเวลา {duration}',
  'message.stopped': 'หยุดแล้ว',
  'message.lengthLimit': 'ถึงขีดจำกัดความยาวคำตอบแล้ว',
  'message.continue': 'ดำเนินการต่อ',
  // {setting} is the name of the reply-length control in the model panel.
  'message.lengthLimitHint': 'เพิ่ม “{setting}” ในแผงโมเดลเพื่อให้ได้คำตอบที่ยาวขึ้น',
  'message.speed': '{rate} โทเค็น/วินาที',
  'message.timeToFirstToken': 'โทเค็นแรกใน {duration}',
  'message.replyTokens': '{count} โทเค็น',
  'message.promptTokens': 'พรอมต์: {prompt} โทเค็น โดยใช้ซ้ำจากรอบก่อนหน้า {cached}',

  // The composer: where messages are written.
  'composer.label': 'ข้อความ',
  'composer.placeholder': 'ถามอะไรก็ได้',
  'composer.send': 'ส่ง',
  'composer.stop': 'หยุด (Esc)',
  'composer.busyElsewhere': 'แชทอื่นยังรับคำตอบอยู่',
  'composer.modelHint': '{model} คลิกเพื่อดูการตั้งค่าโมเดล',
  'composer.modelHintWithAdapter': '{model} พร้อมอะแดปเตอร์ {adapter} คลิกเพื่อดูการตั้งค่าโมเดล',
  'composer.thinking': 'การคิด',
  'composer.thinkingOff': 'การคิดปิดอยู่',
  'composer.thinkingEffort': 'การคิด · {effort}',
  'composer.thinkingHint': 'ให้โมเดลคิดก่อนตอบ',
  'composer.thinkingChoiceOff': 'ปิด',
  'composer.contextHint': 'ใช้ไป {used} จาก {limit} โทเค็น เมื่อแชทยาวเกินบริบท ข้อความที่เก่าที่สุดจะถูกตัดออก',
  // Added to the context hint while files wait to be sent; {count} is short, such as "12k".
  'composer.filesHint': 'ไฟล์ที่แนบใช้ประมาณ {count} โทเค็น',

  // Files attached to a message: documents, which the model reads as text, and images.
  'composer.attach': 'แนบไฟล์',
  'composer.dropFiles': 'วางไฟล์ที่นี่เพื่อแนบ',
  'composer.removeFile': 'เอา {name} ออก',
  'composer.readingFile': 'กำลังอ่าน…',
  'composer.dismissProblems': 'ปิด',
  'composer.imagesNotRead': 'โมเดลนี้อ่านรูปภาพไม่ได้ เอารูปภาพออกเพื่อส่งข้อความ',
  // {count} is short, such as "12k".
  'attachment.tokens': 'ประมาณ {count} โทเค็น',
  'attachment.viewImage': 'ดู {name}',
  'attachment.viewText': 'แสดงข้อความที่อ่านได้จาก {name}',
  'attachment.textNote': 'นี่คือข้อความที่โมเดลอ่านจากไฟล์',
  'attachment.problem.unsupported':
    'แนบ {name} ไม่ได้ คุณแนบไฟล์ข้อความและไฟล์โค้ด ไฟล์ PDF, Word, Excel, PowerPoint และ OpenDocument รวมถึงรูปภาพได้',
  'attachment.problem.convertFirst':
    '{name} อยู่ในรูปแบบเก่าหรือรูปแบบของ Apple หากต้องการแนบ ให้บันทึกเป็น PDF หรือเป็นไฟล์ Word, Excel หรือ PowerPoint รูปแบบใหม่',
  'attachment.problem.imageFormat':
    '{name} อยู่ในรูปแบบรูปภาพที่อ่านในแอปนี้ไม่ได้ แนบไฟล์ PNG, JPEG, WebP หรือ GIF แทน',
  'attachment.problem.imagesUnsupported': '{name} เป็นรูปภาพ แต่โมเดลนี้อ่านรูปภาพไม่ได้',
  'attachment.problem.tooLarge': '{name} มีขนาดใหญ่เกินกว่าจะแนบได้',
  'attachment.problem.tooLong': '{name} มีข้อความมากเกินกว่าที่โมเดลจะอ่านได้ในคราวเดียว',
  'attachment.problem.noText': '{name} ไม่มีข้อความให้อ่าน เอกสารที่สแกนมามีเพียงภาพของหน้าเอกสารเท่านั้น',
  'attachment.problem.locked': '{name} ได้รับการป้องกันด้วยรหัสผ่าน หากต้องการแนบ ให้บันทึกสำเนาที่ไม่มีรหัสผ่าน',
  'attachment.problem.unreadable': 'อ่าน {name} ไม่ได้ ไฟล์อาจเสียหาย',
  'attachment.problem.tooMany': 'แนบไฟล์ได้สูงสุด {count} ไฟล์ต่อข้อความ',

  // Sent to a model, unseen, as it finishes loading; its answer is the greeting an empty chat opens with.
  'greeting.prompt': 'ทักทายและแนะนำตัวเองสั้นๆ ในประโยคเดียว',

  // Choosing a model: picking a folder.
  'chooser.title': 'เลือกโมเดล',
  'chooser.intro':
    'ดาวน์โหลดโมเดลจากรายการด้านล่าง หรือเปิดโฟลเดอร์ของโมเดล MLX บนคอมพิวเตอร์เครื่องนี้ คุณเพิ่มอะแดปเตอร์ได้ก่อนโหลดโมเดล',
  'chooser.chooseFolder': 'เลือกโฟลเดอร์โมเดล',
  // The same, on Windows, where llama.cpp runs a model from one GGUF file.
  'chooser.introGguf':
    'ดาวน์โหลดโมเดลจากรายการด้านล่าง หรือเปิดไฟล์โมเดล GGUF บนคอมพิวเตอร์เครื่องนี้ คุณเพิ่มอะแดปเตอร์ได้ก่อนโหลดโมเดล',
  'chooser.chooseFile': 'เลือกไฟล์ GGUF',
  'chooser.loadedNow': 'โหลดอยู่ตอนนี้',
  'chooser.inMemory': 'ใช้หน่วยความจำ {size}',
  'chooser.unload': 'เลิกโหลด',
  'chooser.connect': 'เชื่อมต่อกับเซิร์ฟเวอร์',
  // Under a model on another computer; {host} is that computer, such as "studio.local".
  'chooser.onComputer': 'บน {host}',
  'chooser.disconnect': 'ตัดการเชื่อมต่อ',

  // Connecting to a model on another computer.
  'connect.title': 'เชื่อมต่อกับเซิร์ฟเวอร์',
  'connect.intro':
    'แชทกับโมเดลที่ทำงานบนคอมพิวเตอร์เครื่องอื่น ได้แก่ MonstarX Studio อีกเครื่องที่แชร์โมเดลอยู่, LM Studio, Ollama หรือเซิร์ฟเวอร์ใดก็ได้ที่มี API ซึ่งเข้ากันได้กับ OpenAI',
  'connect.found': 'ในเครือข่ายนี้',
  'connect.search': 'ค้นหาในเครือข่าย',
  'connect.searching': 'กำลังค้นหา…',
  'connect.looking': 'กำลังมองหา…',
  'connect.nothingFound':
    'ยังไม่พบอะไรเลย MonstarX Studio เครื่องอื่นที่แชร์โมเดลอยู่จะแสดงที่นี่โดยอัตโนมัติ ค้นหาในเครือข่ายเพื่อหา LM Studio และ Ollama บนคอมพิวเตอร์เครื่องอื่น',
  'connect.thisComputer': 'คอมพิวเตอร์เครื่องนี้',
  'connect.address': 'ที่อยู่',
  'connect.addressPlaceholder': '192.168.1.20 หรือ studio.local:8090',
  'connect.key': 'คีย์การเข้าถึง',
  'connect.keyPlaceholder': 'หากเซิร์ฟเวอร์มีคีย์',
  'connect.connect': 'เชื่อมต่อ',
  // Goes back from a server's models to the list of servers.
  'connect.back': 'เซิร์ฟเวอร์',
  // {server} is the app, such as "LM Studio"; {host} is the computer, such as "studio.local".
  'connect.modelsOn': '{server} บน {host}',
  'connect.use': 'ใช้',
  // A server that answers the OpenAI API without saying which app it is.
  'network.otherServer': 'เซิร์ฟเวอร์ที่เข้ากันได้กับ OpenAI',

  'connections.title': 'กำลังแชร์ในเครือข่ายนี้',
  'connections.none': 'ไม่มีคอมพิวเตอร์ที่เชื่อมต่ออยู่',
  'connections.one': 'เชื่อมต่ออยู่ 1 เครื่อง',
  'connections.many': 'เชื่อมต่ออยู่ {count} เครื่อง',
  'connections.replying': 'กำลังเขียนคำตอบ',
  'connections.present': 'เชื่อมต่ออยู่',
  'connections.activeNow': 'ใช้งานอยู่ตอนนี้',
  'connections.lastSeen': 'คำขอล่าสุด {time}',
  'connections.computerReplying': '{computer} (กำลังเขียนคำตอบ)',
  'connections.hint': 'คอมพิวเตอร์เครื่องอื่นเชื่อมต่อได้ด้วยที่อยู่นี้และคีย์การเข้าถึงในการตั้งค่า',
  'connections.settings': 'การตั้งค่าการแชร์',
  // Models downloaded or opened before; one click opens a model again.
  'chooser.yourModels': 'โมเดลของคุณ',
  'chooser.deleteModel': 'ลบโมเดล',
  'chooser.confirmDelete': 'ลบ',
  'chooser.removeFromList': 'เอาออกจากรายการ',

  // Choosing a model: the list of models to download from Hugging Face.
  'download.title': 'ดาวน์โหลดโมเดล',
  'download.button': 'ดาวน์โหลด',
  'download.open': 'เปิด',
  'download.resume': 'ดาวน์โหลดต่อ',
  'download.retry': 'ลองอีกครั้ง',
  'download.cancel': 'ยกเลิกการดาวน์โหลด',
  // Shown while another download runs first.
  'download.waiting': 'กำลังรอ',
  // {percent} is a share such as 45%; {speed} is a speed such as 52 MB/s.
  'download.progress': '{percent} · {speed}',
  // {size} is an amount such as 52 MB, downloaded each second.
  'download.speed': '{size}/s',
  // {time} is a duration such as 4 min.
  'download.timeLeft': 'เหลืออีก {time}',
  'download.paused': 'หยุดชั่วคราวที่ {percent}',
  'download.showMore': 'แสดงโมเดลอีก {count} ตัวที่ต้องใช้หน่วยความจำมากกว่าที่คอมพิวเตอร์เครื่องนี้มี',
  'download.showLess': 'ซ่อนโมเดลที่ต้องใช้หน่วยความจำมากเกินไป',
  // {folder} is a path such as ~/Models.
  'download.savedIn': 'โมเดลที่ดาวน์โหลดจะบันทึกไว้ใน {folder}',
  'download.changeFolder': 'เปลี่ยน',
  'download.changeFolderBusy': 'เปลี่ยนโฟลเดอร์ได้เมื่อดาวน์โหลดเสร็จแล้ว',
  'download.sourceLink': 'เปิดโมเดลต้นฉบับบน Hugging Face',
  // A model's details, shown when its row in the list is opened.
  'download.showDetails': 'แสดงรายละเอียด',
  'download.hideDetails': 'ซ่อนรายละเอียด',
  'download.madeBy': 'ผู้พัฒนา',
  'download.released': 'วันที่เผยแพร่',
  'download.parameters': 'พารามิเตอร์',
  // {total} and {active} are parameter counts such as 35B and 3B, for a model that uses part of itself per token.
  'download.parametersActive': '{total} (ทำงานจริง {active})',
  'download.license': 'สัญญาอนุญาต',
  'download.original': 'โมเดลต้นฉบับ',
  // The Hugging Face repository the app downloads the files from.
  'download.files': 'ดาวน์โหลดจาก',
  // What a model is best at, shown beside its maker.
  'download.strength.everyday': 'งานทั่วไป',
  'download.strength.reasoning': 'การใช้เหตุผล',
  'download.strength.coding': 'การเขียนโค้ด',
  'download.strength.lightweight': 'เล็กและเร็ว',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'โมเดลทั้งหมด',
  'modelReview.showInFolder': 'แสดงในโฟลเดอร์',
  'modelReview.format': 'รูปแบบ',
  'modelReview.architecture': 'สถาปัตยกรรม',
  'modelReview.size': 'ขนาด',
  'modelReview.fits': 'หน่วยความจำเพียงพอ',
  'modelReview.tightFit': 'หน่วยความจำเกือบไม่พอ',
  // Larger than the graphics card's memory: part of it runs on the processor.
  'modelReview.partialFit': 'บางส่วนทำงานบน CPU',
  'modelReview.tooLarge': 'ใหญ่เกินหน่วยความจำ',
  'modelReview.context': 'บริบท',
  'modelReview.contextValue': 'สูงสุด {count} โทเค็น',
  'modelReview.supports': 'รองรับ',
  'modelReview.supportsThinking': 'การคิด',
  'modelReview.supportsImages': 'รูปภาพ',
  'modelReview.supportsTools': 'เครื่องมือ',
  'modelReview.adapter': 'อะแดปเตอร์',
  'modelReview.noAdapter': 'ไม่มี',
  'modelReview.addAdapter': 'เพิ่มอะแดปเตอร์',
  'modelReview.removeAdapter': 'เอาออก',
  // {kind} is the adapter's type as its files name it, such as LoRA.
  'modelReview.adapterKindRank': '{kind} แรงก์ {rank}',
  'modelReview.adapterRank': 'อะแดปเตอร์ แรงก์ {rank}',
  'modelReview.adapterLayers': '{count} เลเยอร์',
  'modelReview.load': 'โหลดโมเดล',
  'modelReview.tryAgain': 'ลองอีกครั้ง',
  'modelReview.engineSetup':
    'โมเดลนี้ทำงานบนเอนจินเวอร์ชันที่ใหม่กว่า ซึ่งจะติดตั้งเมื่อโหลดโมเดลครั้งแรก ใช้เวลาไม่กี่นาที และทำเพียงครั้งเดียว',

  // Choosing a model: while it loads.
  'modelLoading.progress': 'กำลังโหลด {size} เข้าหน่วยความจำ',
  'modelLoading.engineSetup': 'กำลังติดตั้งเอนจินเวอร์ชันที่โมเดลนี้ต้องใช้',

  // A model's format in a few words, shown after its name: "MLX · 4-bit".
  'modelFormat.unknown': 'ไม่ทราบ',
  'modelFormat.fullPrecision': 'ความแม่นยำเต็ม',
  'modelFormat.bits': '{bits} บิต',
  // {others} is a list of bit widths, such as "6-bit and 8-bit".
  'modelFormat.mixedBits': '{bits} บิต บางเลเยอร์เป็น {others}',

  // The panel beside the chat.
  'modelPanel.label': 'การตั้งค่าโมเดล',
  'modelPanel.empty': 'การตั้งค่าจะแสดงที่นี่เมื่อโหลดโมเดลแล้ว',
  'modelPanel.chooseModel': 'เลือกโมเดล',
  'modelPanel.adapterOn': 'ใช้อะแดปเตอร์อยู่',
  // The last of the facts under the model's name: "MLX · 4-bit · 17.4 GB · loaded in 6.4 s".
  'modelPanel.loadedIn': 'โหลดใน {time}',
  'modelPanel.changeModel': 'เปลี่ยนโมเดล',
  'modelPanel.unload': 'เลิกโหลด',
  'modelPanel.disconnect': 'ตัดการเชื่อมต่อ',
  'modelPanel.thinking': 'การคิด',
  'modelPanel.thinkingHint': 'ให้โมเดลใช้เหตุผลก่อนตอบ ช้าลง แต่มักได้ผลดีกว่า',
  'modelPanel.thinkingOn': 'เปิด',
  'memorySaver.label': 'ประหยัดหน่วยความจำ',
  'memorySaver.compact': 'กลุ่มเล็กลง',
  'memorySaver.compactHint':
    'การประมวลผลทีละกลุ่มเล็กลงใช้หน่วยความจำชั่วคราวน้อยลง โมเดลทั้งหมดยังคงอยู่ในหน่วยความจำและอาจตอบช้าลง',
  'memorySaver.hint':
    'ใช้ SSD เพื่อให้โมเดลใช้หน่วยความจำเพียงเท่านี้ เป็นโมเดลเดิมแต่ตอบช้าลง ยิ่งใช้หน่วยความจำมากยิ่งเร็ว',
  'memorySaver.imagesHint': 'รูปภาพต้องใช้ 10 GB',
  'memorySaver.draftHint': 'การใช้งานครั้งแรกจะดาวน์โหลด {size}',
  'memorySaver.dense':
    'ตัวเลือก 5 GB, 10 GB และ 15 GB ต้องใช้โมเดลแบบ mixture-of-experts ซึ่งใช้น้ำหนักเพียงบางส่วนสำหรับแต่ละคำ',
  'memorySaver.incompatible':
    'ตัวเลือก 5 GB, 10 GB และ 15 GB ต้องใช้โมเดล MLX ที่รองรับโดยไม่เชื่อมต่ออะแดปเตอร์',
  'memorySaver.draft': 'กำลังเตรียมโมเดลร่าง…',
  'modelPanel.thinkingOff': 'ปิด',
  'modelPanel.context': 'บริบท',
  'modelPanel.contextHint': 'ปริมาณของแชทที่โมเดลมองเห็นได้ในคราวเดียว ยิ่งมากยิ่งใช้หน่วยความจำมาก',
  // llama.cpp sets the context aside as a model loads. {loaded} is a size such as "8k".
  'modelPanel.contextHintReload': 'โมเดลโหลดไว้ด้วยบริบท {loaded} โทเค็น โหลดใหม่เพื่อใช้บริบทที่ยาวขึ้น',
  'modelPanel.reload': 'โหลดใหม่',
  'modelPanel.contextHintMemory':
    'ปริมาณของแชทที่โมเดลมองเห็นได้ในคราวเดียว แต่ละขนาดแสดงหน่วยความจำที่แชทยาวเท่านั้นใช้',
  'modelPanel.contextHintOver':
    'แชทที่ยาวขนาดนี้ต้องใช้ประมาณ {needed} แต่เมื่อโหลดโมเดลแล้ว คอมพิวเตอร์เครื่องนี้เหลือประมาณ {spare} แชทยาวๆ จะช้าลงหรือหยุดทำงาน',
  'modelPanel.tokens': '{count} โทเค็น',
  'modelPanel.overMemory': '{size} (เกินหน่วยความจำ)',
  'modelPanel.replyLength': 'ความยาวคำตอบ',
  'modelPanel.replyLengthHint': 'ความยาวสูงสุดของคำตอบหนึ่งครั้ง รวมการคิดด้วย',
  'modelPanel.thinkingLimit': 'ขีดจำกัดการคิด',
  'modelPanel.thinkingLimitNone': 'ไม่จำกัด',
  'modelPanel.thinkingLimitHint':
    'การคิดจะหยุดเมื่อครบ {limit} โทเค็น จึงเหลือความยาวคำตอบไว้ให้ตัวคำตอบอย่างน้อย {answer} โทเค็น',
  'modelPanel.thinkingLimitHintNone': 'การคิดใช้ความยาวคำตอบได้ทั้งหมด ตั้งขีดจำกัดเพื่อเว้นที่ไว้ให้ตัวคำตอบ',
  'modelPanel.systemPrompt': 'พรอมต์ระบบ',
  'modelPanel.systemPromptHint': 'คำสั่งที่โมเดลทำตามในทุกแชท',
  'modelPanel.systemPromptPlaceholder': 'ไม่มี',
  'modelPanel.more': 'เพิ่มเติม',
  'modelPanel.temperature': 'อุณหภูมิ',
  'modelPanel.temperatureHint': 'ยิ่งสูงยิ่งหลากหลาย ยิ่งต่ำยิ่งคาดเดาได้',
  'modelPanel.topP': 'Top-p',
  'modelPanel.topPHint': 'จำกัดตัวเลือกคำให้เหลือเฉพาะคำที่เป็นไปได้มากที่สุด ค่า 1 คือปิด',
  'modelPanel.reset': 'รีเซ็ตเป็นค่าเริ่มต้นของโมเดล',
  'modelPanel.localApi': 'API ในเครื่อง',
  'modelPanel.localApiIntro': 'แอปที่รองรับ OpenAI API ใช้โมเดลนี้ได้ตลอดเวลาที่โหลดอยู่',
  'modelPanel.server': 'เซิร์ฟเวอร์',
  'modelPanel.serverIntro':
    'โมเดลนี้ทำงานบนคอมพิวเตอร์เครื่องอื่น ข้อความและไฟล์ของคุณจะส่งไปที่เครื่องนั้นผ่านเครือข่าย',
  'modelPanel.apiAddress': 'ที่อยู่',
  'modelPanel.copyApiAddress': 'คัดลอกที่อยู่',
  'modelPanel.apiModel': 'โมเดล',
  'modelPanel.copyApiModel': 'คัดลอกชื่อโมเดล',
  'modelPanel.fallbackPort': 'พอร์ต {preferred} ถูกใช้งานอยู่ ครั้งนี้โมเดลจึงอยู่ที่พอร์ต {port}',
  'modelPanel.engineLog': 'ล็อกของเอนจิน',
  'modelPanel.engineLogLoading': 'กำลังโหลด…',
  'modelPanel.engineLogEmpty': 'ยังไม่มีอะไร',
  'modelPanel.engineLogRefresh': 'รีเฟรช',
  'modelPanel.engineLogCopy': 'คัดลอกล็อก',

  // Installing the engine that runs models.
  'engineSetup.title': 'ติดตั้งเอนจิน',
  'engineSetup.intro':
    'MonstarX Studio เรียกใช้โมเดลด้วย MLX การติดตั้งจะดาวน์โหลด Python และเอนจินลงในโฟลเดอร์ของแอปเอง โดยไม่เปลี่ยนแปลงสิ่งอื่นใดในคอมพิวเตอร์เครื่องนี้',
  'engineSetup.start': 'ติดตั้งเอนจิน',
  'engineSetup.tryAgain': 'ลองอีกครั้ง',
  'engineSetup.useOwnPython': 'ใช้สภาพแวดล้อม Python ของฉันเอง',
  'engineSetup.installingTitle': 'กำลังติดตั้งเอนจิน',
  'engineSetup.installingIntro': 'ใช้เวลาไม่กี่นาที และทำเพียงครั้งเดียว',
  'engineSetup.installingIntroShipped': 'ใช้เวลาสักครู่ และทำเฉพาะครั้งแรกเท่านั้น',
  'engineSetup.stepTools': 'ดาวน์โหลดตัวติดตั้ง',
  'engineSetup.stepPython': 'ติดตั้ง Python',
  'engineSetup.stepEngine': 'ติดตั้งเอนจิน MLX',
  'engineSetup.stepVerify': 'ตรวจสอบว่าใช้งานได้',
  // The same, on Windows, where the engine is llama.cpp.
  'engineSetup.introLlama':
    'MonstarX Studio เรียกใช้โมเดลด้วย llama.cpp การติดตั้งจะดาวน์โหลดเวอร์ชันสำหรับการ์ดกราฟิกของคอมพิวเตอร์เครื่องนี้ลงในโฟลเดอร์ของแอปเอง โดยไม่เปลี่ยนแปลงสิ่งอื่นใดในคอมพิวเตอร์เครื่องนี้',
  'engineSetup.installingIntroLlama': 'ใช้เวลาราวหนึ่งถึงสองนาที และทำเพียงครั้งเดียว',
  'engineSetup.stepDownload': 'ดาวน์โหลด llama.cpp',
  'engineSetup.stepGraphics': 'ตรวจสอบการ์ดกราฟิก',

  // Settings.
  'settings.title': 'การตั้งค่า',
  'settings.appearance': 'ลักษณะ',
  'settings.themeSystem': 'ตามระบบ',
  'settings.themeLight': 'สว่าง',
  'settings.themeDark': 'มืด',
  'settings.apiPort': 'พอร์ตของ API ในเครื่อง',
  'settings.apiPortHint': 'แอปอื่นเข้าถึงโมเดลที่โหลดอยู่ได้ที่ {url} การเปลี่ยนแปลงจะมีผลเมื่อโหลดโมเดลครั้งถัดไป',
  'settings.share': 'แชร์ในเครือข่ายนี้',
  'settings.shareHint':
    'ให้คอมพิวเตอร์เครื่องอื่นในเครือข่ายนี้แชทกับโมเดลที่โหลดอยู่ในเครื่องนี้ได้ โดยใช้คีย์การเข้าถึง macOS อาจถามหนึ่งครั้งว่าจะให้ MonstarX Studio รับการเชื่อมต่อขาเข้าหรือไม่',
  'settings.shareAddress': 'ที่อยู่',
  'settings.shareKey': 'คีย์การเข้าถึง',
  'settings.shareNewKey': 'สร้างคีย์ใหม่',
  'settings.shareKeyHint':
    'ป้อนที่อยู่และคีย์ใน MonstarX Studio บนคอมพิวเตอร์อีกเครื่อง หรือในแอปใดก็ได้ที่ใช้ OpenAI API คีย์ใหม่จะทำให้คอมพิวเตอร์ทุกเครื่องที่ใช้คีย์เดิมเข้าถึงไม่ได้อีก',
  'settings.shareConnected': 'เชื่อมต่ออยู่',
  'settings.engine': 'เอนจิน',
  'settings.engineManaged': 'ติดตั้งและจัดการโดยแอป',
  'settings.engineShipped': 'มาพร้อมกับแอป',
  'settings.engineCustom': 'สภาพแวดล้อมของคุณ: {path}',
  'settings.engineInstalling': 'กำลังติดตั้ง…',
  'settings.engineMissing': 'ยังไม่ได้ติดตั้ง',
  'settings.engineSetUp': 'ติดตั้งเอนจิน',
  'settings.engineReinstall': 'ติดตั้งใหม่',
  'settings.engineUseBuiltIn': 'ใช้เอนจินในตัว',
  'settings.engineUseOwnPython': 'ใช้ Python ของฉันเอง',
  'settings.engineChooseAnotherPython': 'เลือก Python อื่น',
  // On Windows: llama.cpp found no graphics card it can use.
  'settings.engineOnProcessor': 'ไม่พบการ์ดกราฟิก โมเดลจึงทำงานบน CPU',
  'settings.engineProcessorChosen': 'โมเดลทำงานบน CPU ตามที่ตั้งค่ากราฟิกไว้ด้านล่าง',
  'settings.engineCheckAgain': 'ตรวจสอบอีกครั้ง',
  // Which llama.cpp build to use. CUDA, Vulkan and Metal are names and stay as they are.
  'settings.graphics': 'กราฟิก',
  'settings.graphicsHint':
    'llama.cpp มีเวอร์ชันแยกสำหรับการ์ดกราฟิกแต่ละประเภท “อัตโนมัติ” จะเลือกเวอร์ชันที่เร็วที่สุดที่คอมพิวเตอร์เครื่องนี้ใช้ได้ เมื่อเปลี่ยน แอปจะดาวน์โหลดเวอร์ชันนั้น',
  'settings.graphicsHintShipped':
    '“อัตโนมัติ” จะรันโมเดลบนการ์ดกราฟิกเมื่อมีการ์ดกราฟิก ส่วน “CPU เท่านั้น” จะไม่ใช้การ์ดกราฟิก',
  'settings.graphicsAuto': 'อัตโนมัติ',
  'settings.graphicsCpu': 'CPU เท่านั้น',
  'settings.modelsFolder': 'โฟลเดอร์เก็บโมเดล',
  // {folder} is a path such as ~/Models.
  'settings.modelsFolderHint': 'โมเดลที่ดาวน์โหลดจะบันทึกไว้ใน {folder}',
  'settings.greeting': 'ให้โมเดลทักทายเมื่อโหลดเสร็จ',
  'settings.greetingHint':
    'โมเดลจะทักทายคุณเมื่อโหลดเสร็จ ซึ่งเป็นการอุ่นเครื่องไปในตัว ข้อความแรกของคุณจึงได้คำตอบอย่างรวดเร็ว',
  'settings.updates': 'อัปเดต',
  'settings.updatesDisabled': 'ปิดอยู่ขณะที่แอปทำงานจากซอร์สโค้ด',
  'settings.updatesAppStore': 'App Store จะอัปเดต MonstarX Studio ให้เป็นปัจจุบันอยู่เสมอ',
  'settings.updatesMicrosoftStore': 'Microsoft Store จะอัปเดต MonstarX Studio ให้เป็นปัจจุบันอยู่เสมอ',
  'settings.updatesLatest': 'คุณใช้เวอร์ชันล่าสุดอยู่แล้ว',
  'settings.updatesNotChecked': 'ยังไม่ได้ตรวจสอบ',
  'settings.updatesChecking': 'กำลังตรวจสอบ…',
  'settings.updatesAvailable': 'เวอร์ชัน {version} พร้อมให้ดาวน์โหลด',
  'settings.updatesDownloading': 'กำลังดาวน์โหลดเวอร์ชัน {version} ({percent}%)',
  'settings.updatesReady': 'เวอร์ชัน {version} พร้อมแล้ว และจะติดตั้งเมื่อเปิดแอปใหม่',
  'settings.updatesCheckNow': 'ตรวจสอบตอนนี้',
  'settings.updatesDownload': 'ดาวน์โหลด',
  'settings.updatesRestart': 'เปิดใหม่เพื่ออัปเดต',
  'settings.updatesTryAgain': 'ลองอีกครั้ง',
  'settings.updatesDownloadFromGitHub': 'ดาวน์โหลดจาก GitHub',
  'settings.autoUpdate': 'ตรวจหาอัปเดตโดยอัตโนมัติ',
  'settings.autoUpdateHint': 'ตรวจหาเวอร์ชันใหม่บน GitHub เมื่อแอปเริ่มทำงานและทุกๆ สองสามชั่วโมง',
  'settings.advanced': 'ขั้นสูง',
  'settings.menuBar': 'แสดงในแถบเมนู',
  'settings.menuBarHint':
    'ดูโมเดลที่โหลดอยู่ หน่วยความจำที่โมเดลใช้ และคอมพิวเตอร์ที่เชื่อมต่ออยู่ รวมถึงเลิกโหลดโมเดลได้จากแถบเมนู เมื่อปิดหน้าต่าง MonstarX Studio จะยังทำงานอยู่ที่แถบเมนู',
  'settings.tray': 'แสดงในถาดระบบ',
  'settings.trayHint':
    'ดูโมเดลที่โหลดอยู่ หน่วยความจำที่โมเดลใช้ และคอมพิวเตอร์ที่เชื่อมต่ออยู่ รวมถึงเลิกโหลดโมเดลได้จากถาดระบบ เมื่อปิดหน้าต่าง MonstarX Studio จะยังทำงานอยู่ที่ถาดระบบ',
  'settings.openAtLogin': 'เปิดเมื่อเข้าสู่ระบบ',
  'settings.openAtLoginHint': 'เปิด MonstarX Studio เมื่อคุณเข้าสู่ระบบคอมพิวเตอร์เครื่องนี้',
  'settings.openAtLoginFromSource': 'ใช้ได้ในแอปที่ติดตั้งแล้ว',
  'settings.openAtLoginApproval':
    'กำลังรอการอนุญาตจากคุณ เปิดใช้ MonstarX Studio ในการตั้งค่าระบบ ในส่วน ทั่วไป › รายการเข้าสู่ระบบ',
  'settings.openLoginItems': 'เปิดรายการเข้าสู่ระบบ',
  'settings.openAtLoginInSystem':
    'Windows จะเปิด MonstarX Studio เมื่อคุณเข้าสู่ระบบ หลังจากที่คุณเปิดใช้ในการตั้งค่า ในส่วน แอป › การเริ่มต้นระบบ',
  'settings.openStartupApps': 'เปิดการตั้งค่าการเริ่มต้นระบบ',
  'settings.startInMenuBar': 'เริ่มทำงานในแถบเมนู',
  'settings.startInMenuBarHint':
    'เมื่อเข้าสู่ระบบ MonstarX Studio จะเปิดโดยไม่มีหน้าต่าง เปิดหน้าต่างได้จากแถบเมนูเมื่อต้องการ',
  'settings.startInTray': 'เริ่มทำงานในถาดระบบ',
  'settings.startInTrayHint':
    'เมื่อเข้าสู่ระบบ MonstarX Studio จะเปิดโดยไม่มีหน้าต่าง เปิดหน้าต่างได้จากถาดระบบเมื่อต้องการ',
  'settings.startupModel': 'โหลดโมเดลเมื่อเริ่มแอป',
  'settings.startupModelHint':
    'ทุกครั้งที่ MonstarX Studio เริ่มทำงาน แอปจะโหลดโมเดลนี้พร้อมการตั้งค่าที่บันทึกไว้ ให้พร้อมใช้งานสำหรับคุณ แอปอื่นๆ และคอมพิวเตอร์เครื่องอื่น',
  'settings.startupModelNone': 'ไม่มี',
  'settings.about': 'เกี่ยวกับ',
  'settings.aboutHint': 'เวอร์ชัน {version} ฟรีและเป็นโอเพนซอร์ส',
  'settings.aboutOpen': 'เกี่ยวกับและข้อจำกัดความรับผิดชอบ',

  // About the app and its makers.
  'about.title': 'เกี่ยวกับ MonstarX Studio',
  'about.pages': 'หน้า',
  'about.pageAbout': 'เกี่ยวกับ',
  'about.pageDisclaimer': 'ข้อจำกัดความรับผิดชอบ',
  'about.version': 'เวอร์ชัน {version}',
  'about.summary':
    'เรียกใช้โมเดลในเครื่องจากโฟลเดอร์บนคอมพิวเตอร์ของคุณ จะเพิ่มอะแดปเตอร์ด้วยก็ได้ ผ่านหน้าต่างแชทที่เรียบง่ายและ API ในเครื่อง',
  'about.openSource':
    'MonstarX Studio เป็นโปรเจกต์โอเพนซอร์ส ทุกคนสามารถใช้ อ่านโค้ด แก้ไข และแบ่งปันได้ภายใต้สัญญาอนุญาต {license}',
  'about.author': 'ผู้สร้าง',
  'about.company': 'บริษัท',
  'about.source': 'ซอร์สโค้ด',
  'about.sourceValue': 'โอเพนซอร์ส',
  'about.viewOnGitHub': 'ดูบน GitHub',
  'about.privacy': 'ความเป็นส่วนตัว',
  'about.privacyValue': 'ไม่เก็บรวบรวมข้อมูล',
  'about.privacyPolicy': 'นโยบายความเป็นส่วนตัว',
  'about.responsibility':
    'สร้างขึ้นเพื่อการทดลองและการวิจัยเท่านั้น คุณเป็นผู้รับผิดชอบต่อโมเดลที่คุณเรียกใช้และสิ่งที่คุณทำกับโมเดลเหล่านั้น',
  'about.readDisclaimer': 'อ่านข้อจำกัดความรับผิดชอบ',
  'about.responsibilityStore':
    'โมเดลทำงานบนคอมพิวเตอร์ของคุณและอาจผิดพลาดได้ คุณเป็นผู้เลือกโมเดลที่จะเรียกใช้เอง และคุณเป็นผู้รับผิดชอบต่อวิธีที่คุณนำคำตอบของโมเดลไปใช้',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'สำหรับการทดลองและการวิจัยเท่านั้น คุณเป็นผู้รับผิดชอบต่อโมเดลที่คุณเรียกใช้',
  'disclaimerNote.link': 'ข้อจำกัดความรับผิดชอบ',
  'disclaimerNote.textStore': 'โมเดลอาจผิดพลาดได้ โปรดตรวจสอบข้อมูลสำคัญ',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'คัดลอกโค้ด',

  // What inspection finds wrong with a model folder.
  'model.issue.missing.message': 'โมเดลนี้ไม่อยู่ที่เดิมแล้ว',
  'model.issue.missing.hint': 'โมเดลถูกย้ายหรือลบไปแล้ว หรืออยู่ในไดรฟ์ที่ไม่ได้เชื่อมต่อ',
  'model.issue.notAFolder.message': 'รายการนี้ไม่ใช่โฟลเดอร์',
  'model.issue.notAFolder.hint': 'เลือกโฟลเดอร์ที่เก็บไฟล์โมเดล',
  'model.issue.isAdapter.message': 'โฟลเดอร์นี้เป็นอะแดปเตอร์ ไม่ใช่โมเดล',
  // {button} is the label of the button that adds an adapter.
  'model.issue.isAdapter.hint': 'เลือกโมเดลที่อะแดปเตอร์นี้สร้างมาเพื่อใช้ด้วย แล้วเพิ่มโฟลเดอร์นี้ด้วย “{button}”',
  'model.issue.noConfig.message': 'โฟลเดอร์นี้ไม่มี config.json ที่อ่านได้',
  'model.issue.noConfig.hint': 'โฟลเดอร์โมเดลต้องมี config.json อยู่คู่กับไฟล์ค่าน้ำหนัก',
  'model.issue.unsupportedArchitecture.message':
    'เอนจินที่ติดตั้งอยู่ยังเรียกใช้สถาปัตยกรรม “{architecture}” ไม่ได้',
  'model.issue.unsupportedArchitecture.hint': 'เอนจินรุ่นใหม่กว่าอาจรองรับ ตรวจหาอัปเดตได้ในการตั้งค่า',
  'model.issue.gguf.message': 'ยังใช้โมเดล GGUF บน Mac ไม่ได้',
  'model.issue.gguf.hint':
    'โมเดล GGUF ใช้ได้ใน MonstarX Studio สำหรับ Windows บน Mac โปรดเลือกโมเดล MLX',
  // GGUF models, which llama.cpp runs on Windows. {reason} is the technical error, in English.
  'model.issue.notGguf.message': 'นี่ไม่ใช่โมเดล GGUF',
  'model.issue.notGguf.hint': '{reason} เลือกไฟล์ .gguf',
  'model.issue.chooseGguf.hint': 'เลือกไฟล์ .gguf ของโมเดล',
  'model.issue.ggufFolder.message': 'โฟลเดอร์นี้มีไฟล์ GGUF อยู่ ให้เปิดไฟล์ใดไฟล์หนึ่งแทน',
  'model.issue.ggufIsAdapter.message': 'ไฟล์นี้เป็นอะแดปเตอร์ ไม่ใช่โมเดล',
  // {button} is the label of the button that adds an adapter.
  'model.issue.ggufIsAdapter.hint': 'เลือกโมเดลที่อะแดปเตอร์นี้สร้างมาเพื่อใช้ด้วย แล้วเพิ่มไฟล์นี้ด้วย “{button}”',
  'model.issue.ggufIsProjector.message': 'ไฟล์นี้เป็นส่วนสำหรับรูปภาพของโมเดล ไม่ใช่ตัวโมเดล',
  'model.issue.ggufIsProjector.hint':
    'เลือกไฟล์ .gguf หลักของโมเดล แอปจะพบไฟล์นี้ที่อยู่ข้างกันและใช้กับรูปภาพเอง',
  'model.issue.ggufNotFirstPart.message': 'ไฟล์นี้เป็นส่วนหนึ่งของโมเดลที่แบ่งเป็นหลายไฟล์',
  // {file} is the name of the first part.
  'model.issue.ggufNotFirstPart.hint': 'เลือกส่วนแรก ซึ่งก็คือ {file}',
  // {file} is a file name.
  'model.issue.ggufPartMissing.message': 'โมเดลนี้ขาดไปหนึ่งส่วน: {file}',
  'model.issue.ggufPartMissing.hint': 'โมเดลนี้แบ่งเป็น {parts} ไฟล์ เก็บไฟล์ทั้งหมดไว้ในโฟลเดอร์เดียวกัน',
  'model.issue.mlxNeedsMac.message': 'นี่เป็นโมเดล MLX ซึ่งใช้ได้บน Mac เท่านั้น',
  'model.issue.mlxNeedsMac.hint': 'ดาวน์โหลดโมเดลนี้ในเวอร์ชัน GGUF แล้วเลือกไฟล์ .gguf ของเวอร์ชันนั้น',
  'model.issue.noWeights.message': 'โฟลเดอร์นี้ไม่มีค่าน้ำหนักของโมเดล',
  'model.issue.noWeights.hint': 'เลือกโฟลเดอร์ที่มีไฟล์ .safetensors และ config.json',
  'model.issue.pytorch.message': 'นี่เป็นโมเดล PyTorch ไม่ใช่โมเดลที่แปลงเป็น MLX แล้ว',
  'model.issue.pytorch.hint': 'แปลงด้วย mlx_lm.convert หรือดาวน์โหลดโมเดลนี้ในเวอร์ชัน MLX',
  'model.issue.unreadableWeights.message': 'อ่าน {file} ไม่ได้',
  // {reason} is the technical error, a full sentence in English.
  'model.issue.unreadableWeights.hint': '{reason} การดาวน์โหลดอาจไม่สมบูรณ์',
  'model.issue.memoryTight.message':
    'โมเดลนี้ต้องใช้หน่วยความจำ GPU เกือบทั้งหมดของคอมพิวเตอร์เครื่องนี้ ({size} / {limit})',
  'model.issue.memoryTight.hint': 'ปิดแอปอื่นก่อนโหลด และใช้บริบทให้สั้นไว้',
  'model.issue.memoryTooLarge.message':
    'โมเดลนี้ใหญ่กว่าหน่วยความจำ GPU ของคอมพิวเตอร์เครื่องนี้ ({size} / {limit})',
  'model.issue.memoryTooLarge.hint':
    'โมเดลจะทำงานช้ามากหรือโหลดไม่สำเร็จ เวอร์ชันควอนไทซ์ที่เล็กกว่าจะทำงานได้ดีกว่า',
  // The same, on a computer without a graphics card, where models run in its memory.
  'model.issue.memoryTightSystem.message':
    'โมเดลนี้ต้องใช้หน่วยความจำเกือบทั้งหมดของคอมพิวเตอร์เครื่องนี้ ({size} / {limit})',
  'model.issue.memoryTooLargeSystem.message':
    'โมเดลนี้ใหญ่กว่าหน่วยความจำของคอมพิวเตอร์เครื่องนี้ ({size} / {limit})',
  // A model larger than the graphics card's memory, which llama.cpp runs partly on the processor.
  'model.issue.memoryPartial.message': 'โมเดลนี้ใหญ่กว่าหน่วยความจำของการ์ดกราฟิก ({size} / {limit})',
  'model.issue.memoryPartial.hint':
    'บางส่วนของโมเดลจะทำงานบน CPU ซึ่งช้ากว่า เวอร์ชันควอนไทซ์ที่เล็กกว่าจะทำงานได้เร็วกว่า',

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'นี่เป็นอะแดปเตอร์ PyTorch (PEFT) ไม่ใช่อะแดปเตอร์ MLX',
  'adapter.issue.pytorch.hint': 'โมเดล MLX ต้องใช้อะแดปเตอร์ที่ฝึกหรือแปลงด้วย mlx-lm',
  'adapter.issue.notAnAdapter.message': 'โฟลเดอร์นี้ไม่ใช่อะแดปเตอร์ MLX',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'โฟลเดอร์อะแดปเตอร์จะมี {weights} และ {config}',
  'adapter.issue.unreadable': 'อ่านอะแดปเตอร์ไม่ได้',
  'adapter.issue.wrongModel.message': 'อะแดปเตอร์นี้สร้างมาสำหรับโมเดลอื่นที่ไม่ใช่ {model}',
  'adapter.issue.wrongModel.hint': '{missing} จาก {total} เลเยอร์ที่อะแดปเตอร์นี้เปลี่ยนแปลงไม่มีอยู่ในโมเดลนี้',
  'adapter.issue.notGgufAdapter.message': 'ไฟล์นี้ไม่ใช่อะแดปเตอร์ GGUF',
  'adapter.issue.notGgufAdapter.hint':
    'โมเดล GGUF ต้องใช้อะแดปเตอร์ LoRA ที่แปลงเป็น GGUF แล้ว เช่น แปลงด้วย convert_lora_to_gguf.py',
  // {adapter} and {model} are architecture names, such as qwen3moe.
  'adapter.issue.wrongArchitecture.hint':
    'อะแดปเตอร์นี้สร้างมาสำหรับสถาปัตยกรรม {adapter} แต่โมเดลนี้ใช้สถาปัตยกรรม {model}',
  'adapter.issue.wrongSize.message': 'อะแดปเตอร์นี้ไม่เข้ากับ {model}',
  'adapter.issue.wrongSize.hint':
    '{different} จาก {total} เลเยอร์ที่อะแดปเตอร์นี้เปลี่ยนแปลงมีขนาดต่างออกไปในโมเดลนี้',

  // Why the engine could not be installed, or the chosen Python cannot be used.
  'environment.error.installFailed.message': 'ติดตั้งเอนจินไม่ได้',
  'environment.error.installFailed.hint': 'ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองอีกครั้ง',
  'environment.error.customPython.message': 'สภาพแวดล้อม Python ที่คุณเลือกเรียกใช้โมเดล MLX ไม่ได้',
  'environment.error.customPython.hint':
    'ติดตั้ง mlx-lm ลงในสภาพแวดล้อมนั้น หรือสลับกลับไปใช้เอนจินในตัวในการตั้งค่า',

  // Why a model could not be loaded.
  'engine.error.notSetUp.message': 'ยังไม่ได้ติดตั้งเอนจิน',
  'engine.error.notSetUp.hint': 'ติดตั้งเอนจินให้เสร็จ แล้วโหลดโมเดลอีกครั้ง',
  'engine.error.noFreePort': 'ไม่พบพอร์ตเครือข่ายที่ว่างบนคอมพิวเตอร์เครื่องนี้',
  'engine.error.portTaken.message': 'แอปอื่นเริ่มใช้พอร์ต {port} ขณะที่กำลังโหลดโมเดล',
  'engine.error.portTaken.hint': 'โหลดโมเดลอีกครั้ง หรือเลือกพอร์ตอื่นในการตั้งค่า',
  'engine.error.unsupportedArchitecture.message': 'เอนจินเรียกใช้สถาปัตยกรรม “{architecture}” ไม่ได้',
  'engine.error.unsupportedArchitecture.hint': 'เอนจินรุ่นใหม่กว่าอาจรองรับ ตรวจหาอัปเดตได้ในการตั้งค่า',
  'engine.error.outOfMemory.message': 'หน่วยความจำของคอมพิวเตอร์เครื่องนี้หมดขณะโหลดโมเดล',
  'engine.error.outOfMemory.hint': 'ปิดแอปอื่นแล้วลองอีกครั้ง หรือใช้โมเดลที่เล็กกว่า',
  'engine.error.missingFiles.message': 'โฟลเดอร์โมเดลมีไฟล์ไม่ครบ',
  'engine.error.missingFiles.hint': 'ตรวจสอบว่าดาวน์โหลดเสร็จแล้ว จากนั้นเลือกโฟลเดอร์อีกครั้ง',
  'engine.error.unreadableModel.message': 'เอนจินอ่านโมเดลนี้ไม่ได้',
  'engine.error.unreadableModel.hint': 'โมเดลนี้ถูกแปลงด้วยโครงสร้างหรือสำหรับเอนจินเวอร์ชันที่เอนจินนี้ไม่รู้จัก',
  // A GGUF model's image file (mmproj) or adapter that does not fit it.
  'engine.error.projector.message': 'ไฟล์สำหรับรูปภาพที่อยู่ข้างโมเดลนี้ไม่เข้ากับโมเดล',
  'engine.error.projector.hint':
    'แทนที่ไฟล์ mmproj ในโฟลเดอร์ของโมเดลด้วยไฟล์ที่สร้างมาสำหรับโมเดลนี้ หรือลบไฟล์นั้นออกเพื่อโหลดโมเดลโดยไม่ใช้รูปภาพ',
  'engine.error.adapter.message': 'อะแดปเตอร์ไม่เข้ากับโมเดลนี้',
  'engine.error.adapter.hint': 'เลือกอะแดปเตอร์ที่สร้างมาสำหรับโมเดลนี้',
  'engine.error.loadFailed.message': 'โหลดโมเดลไม่ได้',
  'engine.error.loadFailed.hint': 'รายละเอียดจะแสดงสิ่งที่เอนจินรายงาน',
  'engine.error.notAnswering.message': 'เอนจินโหลดโมเดลแล้วแต่ไม่เริ่มตอบสนอง',
  'engine.error.notAnswering.hint': 'โหลดโมเดลอีกครั้ง หากยังเกิดขึ้นอีก ให้ลองใช้พอร์ตอื่นในการตั้งค่า',

  // Why the engine stopped while a model was loaded.
  'engine.error.crashedOutOfMemory.message': 'เอนจินใช้หน่วยความจำจนหมดและหยุดทำงาน',
  'engine.error.crashedOutOfMemory.hint': 'โหลดโมเดลอีกครั้งโดยใช้บริบทที่สั้นลง หรือปิดแอปอื่น',
  'engine.error.crashed.message': 'เอนจินหยุดทำงานโดยไม่คาดคิด',
  'engine.error.crashed.hint': 'โหลดโมเดลอีกครั้งเพื่อดำเนินการต่อ',

  // Why a reply could not be written.
  'chat.error.noModel.message': 'ไม่มีโมเดลที่โหลดอยู่',
  'chat.error.noModel.hint': 'โหลดโมเดลก่อน',
  'chat.error.overContextLimit':
    'บทสนทนานี้ต้องใช้ {needed} โทเค็น แต่ขีดจำกัดบริบทคือ {limit} ลองเริ่มแชทใหม่ ย่อข้อความให้สั้นลง หรือเพิ่มขีดจำกัดบริบท',
  'chat.error.noAnswer.message': 'เอนจินตอบไม่ได้',
  'chat.error.noAnswer.hint': 'รายละเอียดจะแสดงสิ่งที่เอนจินรายงาน',
  'chat.error.notResponding.message': 'เอนจินหยุดตอบสนอง',
  'chat.error.notResponding.hint': 'โหลดโมเดลอีกครั้งเพื่อดำเนินการต่อ',

  // Why an update failed.
  'updates.error.checkFailed.message': 'ตรวจหาอัปเดตไม่ได้',
  'updates.error.checkFailed.hint': 'ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองอีกครั้ง',
  'updates.error.installFailed.message': 'ติดตั้งอัปเดตไม่ได้',
  'updates.error.installFailed.hint': 'คุณดาวน์โหลดเวอร์ชันใหม่จาก GitHub แทนได้',

  // Why a model download stopped. A download continues where it stopped when retried.
  'library.error.network.message': 'การดาวน์โหลดหยุดลง',
  'library.error.network.hint':
    'ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วคลิก “ลองอีกครั้ง” การดาวน์โหลดจะทำต่อจากจุดที่หยุดไว้',
  'library.error.damaged.message': 'มีไฟล์ที่ดาวน์โหลดมาเสียหาย',
  'library.error.damaged.hint': 'คลิก “ลองอีกครั้ง” เพื่อดาวน์โหลดไฟล์นั้นใหม่',
  'library.error.unavailable.message': 'Hugging Face ไม่มีโมเดลนี้ให้ดาวน์โหลดแล้ว',
  'library.error.unavailable.hint':
    'โมเดลนี้อาจถูกย้ายหรือถูกตั้งเป็นส่วนตัว แอปเวอร์ชันใหม่กว่าอาจแสดงโมเดลนี้ในรายการอีกครั้ง',
  // {size} is how much is left to download; {free} is the free space on the disk.
  'library.error.diskFull.message': 'พื้นที่ว่างไม่เพียงพอ',
  'library.error.diskFull.hint':
    'การดาวน์โหลดนี้ต้องใช้พื้นที่อีก {size} แต่เหลือพื้นที่ว่างเพียง {free} เพิ่มพื้นที่ว่างหรือเลือกโฟลเดอร์เก็บโมเดลอื่น แล้วคลิก “ลองอีกครั้ง”',
  'library.error.diskFullNow.hint': 'ดิสก์เต็มระหว่างดาวน์โหลด เพิ่มพื้นที่ว่าง แล้วคลิก “ลองอีกครั้ง”',
  'library.error.folder.message': 'เขียนลงโฟลเดอร์เก็บโมเดลไม่ได้',
  'library.error.folder.hint': 'เลือกโฟลเดอร์เก็บโมเดลอื่น แล้วคลิก “ลองอีกครั้ง”',
  // {folder} is the full path of a folder.
  'library.error.exists.message': 'มีโฟลเดอร์ชื่อนี้อยู่ในโฟลเดอร์เก็บโมเดลแล้ว',
  'library.error.exists.hint': 'ย้ายหรือเปลี่ยนชื่อ {folder} แล้วคลิก “ลองอีกครั้ง”',
  'library.error.notInFolder': 'ที่นี่ลบได้เฉพาะโมเดลในโฟลเดอร์เก็บโมเดลเท่านั้น',
  'library.error.inUse': 'โมเดลนี้โหลดอยู่ เลิกโหลดก่อนจึงจะลบได้',
  'library.error.busy': 'รอให้ดาวน์โหลดเสร็จก่อน แล้วจึงเปลี่ยนโฟลเดอร์เก็บโมเดล',

  // Models on other computers. {address} is what was typed or found, such as "studio.local:8090".
  'network.error.address': 'ป้อนที่อยู่ เช่น 192.168.1.20 หรือ studio.local:8090',
  'network.error.unreachable':
    'ไม่มีการตอบสนองจาก {address} ตรวจสอบที่อยู่ และดูว่าคอมพิวเตอร์อีกเครื่องเปิดอยู่ อยู่ในเครือข่ายนี้ และเปิดการแชร์ไว้',
  'network.error.keyNeeded': 'เซิร์ฟเวอร์นี้ต้องใช้คีย์การเข้าถึง',
  'network.error.keyRefused': 'เซิร์ฟเวอร์ไม่ยอมรับคีย์การเข้าถึง',
  'network.error.notModelServer': 'มีการตอบสนองจาก {address} แต่ไม่ใช่เซิร์ฟเวอร์โมเดล',
  'network.error.noModels': 'เซิร์ฟเวอร์นี้ไม่มีโมเดลให้แชทด้วย',
  'network.error.modelGone': 'เซิร์ฟเวอร์ไม่มีโมเดลนั้นให้ใช้แล้ว',
  // {host} is the other computer, such as "studio.local".
  'network.error.lost': '{host} หยุดตอบสนอง',
  'network.error.lostHint': 'ตรวจสอบว่าคอมพิวเตอร์อีกเครื่องเปิดอยู่และอยู่ในเครือข่ายนี้ แล้วลองอีกครั้ง',
  'network.error.shareFailed': 'เริ่มการแชร์บนพอร์ต {port} ไม่ได้',
  'network.error.shareFailedHint': 'แอปอื่นอาจกำลังใช้พอร์ตนั้นอยู่ ออกจากแอปนั้น แล้วปิดการแชร์และเปิดใหม่อีกครั้ง',

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'โฟลเดอร์นั้นไม่ได้ถูกเลือกในแอปนี้',

  // The system file dialogs.
  'dialog.choosePython.title': 'เลือกตัวแปลภาษา Python',
  'dialog.choosePython.message': 'เลือกไฟล์ python ของสภาพแวดล้อมที่ติดตั้ง mlx-lm ไว้แล้ว',
  'dialog.choosePython.button': 'ใช้ Python นี้',
  'dialog.chooseModel.title': 'เลือกโฟลเดอร์โมเดล',
  'dialog.chooseModel.button': 'เลือกโมเดล',
  'dialog.chooseGguf.title': 'เลือกไฟล์โมเดล GGUF',
  'dialog.chooseAdapter.title': 'เลือกโฟลเดอร์อะแดปเตอร์',
  'dialog.chooseGgufAdapter.title': 'เลือกไฟล์อะแดปเตอร์ GGUF',
  // The file type in the dialog's list of types.
  'dialog.ggufFiles': 'โมเดล GGUF',
  'dialog.chooseAdapter.button': 'เลือกอะแดปเตอร์',
  'dialog.chooseModelsFolder.title': 'เลือกตำแหน่งที่จะบันทึกโมเดลที่ดาวน์โหลด',
  'dialog.chooseModelsFolder.button': 'ใช้โฟลเดอร์นี้',

  // The menu bar. Keys follow the layout on a Mac; elsewhere About, Settings,
  // Quit and Close Window sit in another menu. {app} is the app's name.
  'menu.app.about': 'เกี่ยวกับ {app}',
  'menu.app.settings': 'การตั้งค่า…',
  'menu.app.services': 'บริการ',
  'menu.app.hide': 'ซ่อน {app}',
  'menu.app.hideOthers': 'ซ่อนรายการอื่นๆ',
  'menu.app.showAll': 'แสดงทั้งหมด',
  'menu.app.quit': 'ออกจาก {app}',
  'menu.file.title': 'ไฟล์',
  'menu.file.newChat': 'แชทใหม่',
  'menu.file.openModel': 'เปิดโมเดล…',
  'menu.file.closeWindow': 'ปิดหน้าต่าง',
  'menu.edit.title': 'แก้ไข',
  'menu.edit.undo': 'เลิกทำ',
  'menu.edit.redo': 'ทำกลับมาใหม่',
  'menu.edit.cut': 'ตัด',
  'menu.edit.copy': 'คัดลอก',
  'menu.edit.paste': 'วาง',
  'menu.edit.selectAll': 'เลือกทั้งหมด',
  'menu.view.title': 'มุมมอง',
  'menu.view.toggleSidebar': 'แสดง/ซ่อนแถบด้านข้าง',
  'menu.view.toggleModelPanel': 'แสดง/ซ่อนแผงโมเดล',
  'menu.view.actualSize': 'ขนาดจริง',
  'menu.view.zoomIn': 'ซูมเข้า',
  'menu.view.zoomOut': 'ซูมออก',
  'menu.view.toggleFullScreen': 'เข้า/ออกจากโหมดเต็มหน้าจอ',
  'menu.window.title': 'หน้าต่าง',
  'menu.window.minimize': 'ย่อ',
  'menu.window.zoom': 'ซูม',
  'menu.window.bringAllToFront': 'นำทั้งหมดมาไว้ข้างหน้า',
  'menu.help.title': 'วิธีใช้',
  'menu.help.disclaimer': 'ข้อจำกัดความรับผิดชอบ',
  'menu.help.github': '{app} บน GitHub',
  'menu.help.reportProblem': 'รายงานปัญหา',

  'tray.unload': 'เลิกโหลดโมเดล',
  'tray.stopLoading': 'หยุดโหลด',
  'tray.load': 'โหลดโมเดล',
  'tray.noModels': 'ยังไม่มีโมเดล',
  'tray.allModels': 'โมเดลทั้งหมด…',
  'tray.share': 'แชร์ในเครือข่ายนี้',
  'tray.open': 'เปิด {app}',

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'ต่ำสุด',
  'reasoning.effort.low': 'ต่ำ',
  'reasoning.effort.medium': 'ปานกลาง',
  'reasoning.effort.high': 'สูง',
  'reasoning.effort.xhigh': 'สูงมาก',
  'reasoning.effort.max': 'สูงสุด',

  // Chats in which the model works as an agent.
  'agent.pill': 'เอเจนต์',
  'agent.menuTitle': 'ให้โมเดลลงมือทำงาน',
  'agent.menuBody': 'ในโฟลเดอร์ที่คุณเลือก โมเดลจะอ่าน เขียน และจัดระเบียบไฟล์ รันคำสั่ง และใช้ตัวเชื่อมต่อของคุณ',
  'agent.chooseFolder': 'เลือกโฟลเดอร์…',
  'agent.newFolder': 'เริ่มด้วยโฟลเดอร์ว่าง',
  'agent.recentFolders': 'โฟลเดอร์ล่าสุด',
  'agent.connectors': 'ตัวเชื่อมต่อ…',
  'agent.turnOff': 'ปิดใช้งาน',
  'agent.noTools': '{model} ใช้เครื่องมือไม่ได้ จึงทำงานเป็นเอเจนต์ไม่ได้ เลือกโมเดลที่ใช้เครื่องมือได้',
  'agent.mode.label': 'เอเจนต์จะถามเมื่อใด',
  'agent.mode.ask': 'ถามก่อน',
  'agent.mode.askHint': 'คุณจะเห็นและอนุญาตทุกการเปลี่ยนแปลงและทุกคำสั่งก่อนที่จะเกิดขึ้น',
  'agent.mode.auto': 'ทำงานเอง',
  'agent.mode.autoHint': 'เปลี่ยนแปลงไฟล์และรันคำสั่งในโฟลเดอร์โดยไม่ถาม แต่จะถามก่อนทำสิ่งที่เกินขอบเขตนี้',
  'agent.mode.autoHintCommands': 'เปลี่ยนแปลงไฟล์ในโฟลเดอร์โดยไม่ถาม แต่จะถามก่อนรันทุกคำสั่ง',
  'agent.empty.title': 'อยากให้ทำอะไร',
  'agent.empty.body': '{model} ทำงานใน “{folder}” คุณจะเห็นทุกขั้นตอน และเลิกทำสิ่งที่โมเดลเปลี่ยนแปลงได้',
  'agent.empty.context': 'ตอนนี้โมเดลนี้มีบริบท {count} โทเค็น เอเจนต์จะทำงานได้ดีขึ้นเมื่อมีบริบทมากกว่านี้',
  'agent.empty.raise': 'ใช้ {count}',
  'agent.sentTo': 'สิ่งที่โมเดลอ่านในโฟลเดอร์จะส่งไปยัง {place} ซึ่งเป็นที่ที่โมเดลนี้ทำงาน',
  'agent.placeholder': 'อธิบายงานที่ต้องการ',
  'agent.contextHint': 'ใช้ไป {used} จาก {limit} โทเค็น เมื่อแชทยาวเกินบริบท ส่วนก่อนหน้าจะถูกสรุปย่อ',
  'agent.step.read': 'อ่าน',
  'agent.step.list': 'ดูรายการ',
  'agent.step.search': 'ค้นหา',
  'agent.step.write': 'เขียน',
  'agent.step.edit': 'แก้ไข',
  'agent.step.move': 'ย้าย',
  'agent.step.delete': 'ลบ',
  'agent.step.folder': 'โฟลเดอร์ใหม่',
  'agent.step.sum': 'คำนวณ',
  'agent.step.command': 'รัน',
  'agent.status.preparing': 'กำลังเขียน',
  'agent.status.asking': 'กำลังรอคุณ',
  'agent.status.running': 'กำลังทำงาน',
  'agent.status.done': 'เสร็จแล้ว',
  'agent.status.failed': 'ไม่สำเร็จ',
  'agent.status.refused': 'ไม่ได้รับอนุญาต',
  'agent.status.stopped': 'หยุดแล้ว',
  'agent.step.noOutput': 'ไม่มีเอาต์พุต',
  'agent.step.notShown': 'ไม่แสดงเนื้อหา เพราะไม่ใช่ข้อความหรือมีขนาดใหญ่เกินไป',
  'agent.writing': 'กำลังเขียนขั้นตอนถัดไป {count} โทเค็น',
  'agent.compacted': 'ส่วนก่อนหน้าของแชทนี้ถูกสรุปย่อแล้วเพื่อให้มีที่ว่าง',
  'agent.ask.change': 'อนุญาตการเปลี่ยนแปลงนี้หรือไม่',
  'agent.ask.command': 'รันคำสั่งนี้หรือไม่',
  'agent.ask.connector': 'ใช้ {connector} หรือไม่',
  'agent.ask.reachFolder': 'คำสั่งนี้เปลี่ยนแปลงได้เฉพาะไฟล์ในโฟลเดอร์นี้ และเข้าถึงอินเทอร์เน็ตไม่ได้',
  'agent.ask.reachInternet': 'คำสั่งนี้ใช้อินเทอร์เน็ต และเปลี่ยนแปลงได้เฉพาะไฟล์ในโฟลเดอร์นี้',
  'agent.ask.reachAll': 'คำสั่งนี้เข้าถึงทุกอย่างบนคอมพิวเตอร์เครื่องนี้ที่คุณเข้าถึงได้',
  'agent.ask.gitHook': 'Git จะเรียกใช้ไฟล์นี้เอง เช่น เมื่อคุณ commit อนุญาตเฉพาะเมื่อคุณรู้ว่าไฟล์นี้ทำอะไร',
  'agent.ask.allow': 'อนุญาต',
  'agent.ask.always': 'อนุญาตเสมอในแชทนี้',
  'agent.ask.alwaysChanges': 'ตั้งแต่นี้ไปในแชทนี้ อนุญาตทุกการเปลี่ยนแปลงไฟล์ในโฟลเดอร์นี้',
  'agent.ask.alwaysCommands': 'ตั้งแต่นี้ไปในแชทนี้ อนุญาตทุกคำสั่งที่มีขอบเขตการเข้าถึงไม่เกินคำสั่งนี้',
  'agent.ask.alwaysThis': 'ตั้งแต่นี้ไปในแชทนี้ อนุญาตเฉพาะรายการที่เหมือนกับรายการนี้ทุกประการ',
  'agent.ask.alwaysTool': 'ตั้งแต่นี้ไปในแชทนี้ อนุญาตเครื่องมือนี้ไม่ว่าจะถูกขอให้ทำอะไร',
  'agent.ask.no': 'ไม่อนุญาต',
  'agent.changed': 'ไฟล์ที่เปลี่ยนแปลง: {count}',
  'agent.undo': 'เลิกทำ',
  'agent.undone': 'เลิกทำการเปลี่ยนแปลงแล้ว',
  'agent.undoSkipped': 'คงไว้ตามเดิมเพราะมีการเปลี่ยนแปลงหลังจากนั้น: {files}',
  'agent.replaced.trash': 'สิ่งที่อยู่ก่อนหน้านี้อยู่ในถังขยะ: {name}',
  'agent.replaced.recycleBin': 'สิ่งที่อยู่ก่อนหน้านี้อยู่ในถังรีไซเคิล: {name}',
  'agent.replaced.folder': 'สิ่งที่อยู่ก่อนหน้านี้อยู่ในโฟลเดอร์ {name} แล้ว',
  'agent.undoPartial': 'เก็บสำเนาของบางไฟล์ไว้ไม่ได้ จึงเลิกทำได้ไม่ครบทั้งหมด',
  'agent.undoFirst': 'เลิกทำสิ่งที่คำตอบนี้เปลี่ยนแปลงก่อน หรือเขียนข้อความใหม่',
  'agent.notify.asking': 'เอเจนต์ต้องการการอนุญาตจากคุณ',
  'agent.notify.done': 'เอเจนต์ทำงานเสร็จแล้ว',
  'agent.error.folderTooWide':
    'เอเจนต์ทำงานในโฟลเดอร์นี้ไม่ได้ เพราะมีไฟล์ระบบ คีย์ หรือไฟล์ทั้งหมดของคุณอยู่ เลือกโฟลเดอร์ที่มีเฉพาะสิ่งที่เอเจนต์จำเป็นต้องใช้',
  'agent.error.folderGone': 'ไม่มีโฟลเดอร์นี้แล้ว: {folder}',
  'agent.error.busy': 'เอเจนต์ยังทำงานอยู่ในแชทนี้',
  'agent.error.nothingToUndo': 'ไม่มีอะไรให้เลิกทำแล้ว',
  'agent.undoneFolder': 'การเปลี่ยนแปลงที่เลิกทำ {time}',
  'agent.error.ended': 'เอเจนต์หยุดทำงานโดยไม่คาดคิด ส่งข้อความเพื่อดำเนินการต่อ',
  'dialog.chooseAgentFolder.title': 'เลือกโฟลเดอร์ให้เอเจนต์ทำงาน',
  'dialog.startProgram.title': 'เริ่มโปรแกรมนี้ให้เอเจนต์ไหม',
  'dialog.startProgram.body':
    'โปรแกรมนี้เริ่มทุกครั้งที่เอเจนต์ทำงาน และทำได้ทุกอย่างที่คุณทำได้บนคอมพิวเตอร์เครื่องนี้ ดำเนินการต่อเฉพาะเมื่อคุณรู้ว่าโปรแกรมนี้คืออะไร',
  'dialog.startProgram.button': 'เริ่ม',
  'connectors.title': 'ตัวเชื่อมต่อ',
  'connectors.hint':
    'บริการและโปรแกรมที่เพิ่มเครื่องมือให้เอเจนต์ เช่น โน้ต ปฏิทิน หรือที่เก็บโค้ดของคุณ ใช้ได้กับทุกบริการและโปรแกรมที่รองรับ MCP (Model Context Protocol)',
  'connectors.add': 'เพิ่ม…',
  'connectors.tools': 'เครื่องมือ: {count}',
  'connectors.connecting': 'กำลังเชื่อมต่อ…',
  'connectors.needsSignIn': 'คุณต้องลงชื่อเข้าใช้',
  'connectors.signIn': 'ลงชื่อเข้าใช้…',
  'connectors.finishInBrowser': 'ลงชื่อเข้าใช้ให้เสร็จในเบราว์เซอร์ของคุณ',
  'connectors.check': 'ตรวจสอบอีกครั้ง',
  'connectors.edit': 'แก้ไข {name}',
  'connectors.remove': 'เอาออก',
  'connectors.addTitle': 'เพิ่มตัวเชื่อมต่อ',
  'connectors.editTitle': 'แก้ไขตัวเชื่อมต่อ',
  'connectors.name': 'ชื่อ',
  'connectors.kind': 'ประเภท',
  'connectors.web': 'บริการบนเว็บ',
  'connectors.program': 'โปรแกรมบนคอมพิวเตอร์เครื่องนี้',
  'connectors.address': 'ที่อยู่',
  'connectors.command': 'คำสั่ง',
  'connectors.commandHint': 'ป้อนเหมือนที่คุณพิมพ์ในเทอร์มินัล',
  'connectors.keys': 'คีย์',
  'connectors.keysHintWeb':
    'ใส่เฉพาะเมื่อบริการขอ โดยจะส่งเป็นเฮดเดอร์ ส่วนบริการที่มีการลงชื่อเข้าใช้ของตนเองจะเปิดในเบราว์เซอร์แทน คีย์จะเก็บไว้แบบเข้ารหัส',
  'connectors.keysHintProgram':
    'ใส่เฉพาะเมื่อโปรแกรมขอ โดยจะส่งให้โปรแกรมเป็นตัวแปรสภาพแวดล้อม คีย์จะเก็บไว้แบบเข้ารหัส',
  'connectors.addKey': 'เพิ่มคีย์',
  'connectors.keyName': 'ชื่อคีย์',
  'connectors.keyValue': 'ค่า',
  'connectors.keySaved': 'บันทึกแล้ว',
  'connectors.removeKey': 'เอา {name} ออก',
  'connectors.trustWeb': 'เอเจนต์ส่งสิ่งที่อ่านไปยังบริการนี้ได้ เพิ่มเฉพาะบริการที่คุณไว้ใจ',
  'connectors.trustProgram': 'โปรแกรมนี้ทำได้ทุกอย่างที่คุณทำได้บนคอมพิวเตอร์เครื่องนี้ เพิ่มเฉพาะโปรแกรมที่คุณไว้ใจ',
  'connectors.save': 'บันทึก',
  'connectors.error.name': 'ตั้งชื่อให้ตัวเชื่อมต่อ',
  'connectors.error.address': 'ป้อนที่อยู่แบบเต็มที่ขึ้นต้นด้วย https://',
  'connectors.error.program': 'ป้อนคำสั่งที่ใช้เริ่มโปรแกรม',
  'connectors.error.secret': 'ใช้ “{name}” ไม่ได้ ตรวจสอบว่าชื่อและค่าไม่มีช่องว่างหรือการขึ้นบรรทัดใหม่',
  'connectors.error.timeout': 'ไม่ตอบสนองภายในเวลาที่กำหนด',
}
