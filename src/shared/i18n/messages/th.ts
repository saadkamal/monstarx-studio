import type { Messages } from '..'

/** Thai. */
export const th: Messages = {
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

  // Shown in place of everything else on a computer that cannot run models.
  'unsupported.title': 'ยังใช้กับคอมพิวเตอร์เครื่องนี้ไม่ได้',
  'unsupported.body':
    'MonstarX Studio เรียกใช้โมเดลด้วย MLX ซึ่งต้องใช้ Mac ที่มี Apple Silicon ส่วนการรองรับ Windows ผ่าน llama.cpp กำลังจะตามมา',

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
  'topBar.modelLoading': 'กำลังโหลด {model}',
  'topBar.modelFailed': 'โหลด {model} ไม่สำเร็จ',
  'topBar.noModel': 'ยังไม่ได้โหลดโมเดล',

  // The open chat, around its messages.
  'conversation.emptyTitle': 'พร้อมแล้ว เริ่มได้เลย',
  'conversation.emptyBody': 'โหลด {model} แล้ว และทำงานบนคอมพิวเตอร์เครื่องนี้ทั้งหมด',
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

  // Choosing a model: picking a folder.
  'chooser.title': 'เลือกโมเดล',
  'chooser.intro': 'เลือกโฟลเดอร์ของโมเดล MLX บนคอมพิวเตอร์เครื่องนี้ คุณเพิ่มอะแดปเตอร์ได้ก่อนโหลดโมเดล',
  'chooser.chooseFolder': 'เลือกโฟลเดอร์โมเดล',
  'chooser.loadedNow': 'โหลดอยู่ตอนนี้',
  'chooser.inMemory': 'ใช้หน่วยความจำ {size}',
  'chooser.unload': 'เลิกโหลด',
  'chooser.recent': 'ล่าสุด',

  // Choosing a model: reviewing what the folder holds, before it loads.
  'modelReview.back': 'โมเดลทั้งหมด',
  'modelReview.showInFolder': 'แสดงในโฟลเดอร์',
  'modelReview.format': 'รูปแบบ',
  'modelReview.architecture': 'สถาปัตยกรรม',
  'modelReview.size': 'ขนาด',
  'modelReview.fits': 'หน่วยความจำเพียงพอ',
  'modelReview.tightFit': 'หน่วยความจำเกือบไม่พอ',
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

  // Choosing a model: while it loads.
  'modelLoading.progress': 'กำลังโหลด {size} เข้าหน่วยความจำ',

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
  'modelPanel.thinking': 'การคิด',
  'modelPanel.thinkingHint': 'ให้โมเดลใช้เหตุผลก่อนตอบ ช้าลง แต่มักได้ผลดีกว่า',
  'modelPanel.thinkingOn': 'เปิด',
  'modelPanel.thinkingOff': 'ปิด',
  'modelPanel.context': 'บริบท',
  'modelPanel.contextHint': 'ปริมาณของแชทที่โมเดลมองเห็นได้ในคราวเดียว ยิ่งมากยิ่งใช้หน่วยความจำมาก',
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
  'engineSetup.stepTools': 'ดาวน์โหลดตัวติดตั้ง',
  'engineSetup.stepPython': 'ติดตั้ง Python',
  'engineSetup.stepEngine': 'ติดตั้งเอนจิน MLX',
  'engineSetup.stepVerify': 'ตรวจสอบว่าใช้งานได้',

  // Settings.
  'settings.title': 'การตั้งค่า',
  'settings.appearance': 'ลักษณะ',
  'settings.themeSystem': 'ตามระบบ',
  'settings.themeLight': 'สว่าง',
  'settings.themeDark': 'มืด',
  'settings.apiPort': 'พอร์ตของ API ในเครื่อง',
  'settings.apiPortHint': 'แอปอื่นเข้าถึงโมเดลที่โหลดอยู่ได้ที่ {url} การเปลี่ยนแปลงจะมีผลเมื่อโหลดโมเดลครั้งถัดไป',
  'settings.engine': 'เอนจิน',
  'settings.engineManaged': 'ติดตั้งและจัดการโดยแอป',
  'settings.engineCustom': 'สภาพแวดล้อมของคุณ: {path}',
  'settings.engineInstalling': 'กำลังติดตั้ง…',
  'settings.engineMissing': 'ยังไม่ได้ติดตั้ง',
  'settings.engineSetUp': 'ติดตั้งเอนจิน',
  'settings.engineReinstall': 'ติดตั้งใหม่',
  'settings.engineUseBuiltIn': 'ใช้เอนจินในตัว',
  'settings.engineUseOwnPython': 'ใช้ Python ของฉันเอง',
  'settings.engineChooseAnotherPython': 'เลือก Python อื่น',
  'settings.updates': 'อัปเดต',
  'settings.updatesDisabled': 'ปิดอยู่ขณะที่แอปทำงานจากซอร์สโค้ด',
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
  'about.responsibility':
    'สร้างขึ้นเพื่อการทดลองและการวิจัยเท่านั้น คุณเป็นผู้รับผิดชอบต่อโมเดลที่คุณเรียกใช้และสิ่งที่คุณทำกับโมเดลเหล่านั้น',
  'about.readDisclaimer': 'อ่านข้อจำกัดความรับผิดชอบ',

  // The quiet line under the screens where a model is chosen.
  'disclaimerNote.text': 'สำหรับการทดลองและการวิจัยเท่านั้น คุณเป็นผู้รับผิดชอบต่อโมเดลที่คุณเรียกใช้',
  'disclaimerNote.link': 'ข้อจำกัดความรับผิดชอบ',

  // Code blocks in rendered Markdown.
  'markdown.copyCode': 'คัดลอกโค้ด',

  // What inspection finds wrong with a model folder.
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
  'model.issue.gguf.message': 'ยังไม่รองรับโมเดล GGUF',
  'model.issue.gguf.hint': 'มีแผนจะรองรับ GGUF ผ่าน llama.cpp ตอนนี้โปรดเลือกโมเดล MLX',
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

  // What inspection finds wrong with an adapter folder.
  'adapter.issue.pytorch.message': 'นี่เป็นอะแดปเตอร์ PyTorch (PEFT) ไม่ใช่อะแดปเตอร์ MLX',
  'adapter.issue.pytorch.hint': 'โมเดล MLX ต้องใช้อะแดปเตอร์ที่ฝึกหรือแปลงด้วย mlx-lm',
  'adapter.issue.notAnAdapter.message': 'โฟลเดอร์นี้ไม่ใช่อะแดปเตอร์ MLX',
  // {weights} and {config} are file names.
  'adapter.issue.notAnAdapter.hint': 'โฟลเดอร์อะแดปเตอร์จะมี {weights} และ {config}',
  'adapter.issue.unreadable': 'อ่านอะแดปเตอร์ไม่ได้',
  'adapter.issue.wrongModel.message': 'อะแดปเตอร์นี้สร้างมาสำหรับโมเดลอื่นที่ไม่ใช่ {model}',
  'adapter.issue.wrongModel.hint': '{missing} จาก {total} เลเยอร์ที่อะแดปเตอร์นี้เปลี่ยนแปลงไม่มีอยู่ในโมเดลนี้',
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

  // A request for a folder that did not come from a system file dialog.
  'access.error.notChosen': 'โฟลเดอร์นั้นไม่ได้ถูกเลือกในแอปนี้',

  // The system file dialogs.
  'dialog.choosePython.title': 'เลือกตัวแปลภาษา Python',
  'dialog.choosePython.message': 'เลือกไฟล์ python ของสภาพแวดล้อมที่ติดตั้ง mlx-lm ไว้แล้ว',
  'dialog.choosePython.button': 'ใช้ Python นี้',
  'dialog.chooseModel.title': 'เลือกโฟลเดอร์โมเดล',
  'dialog.chooseModel.button': 'เลือกโมเดล',
  'dialog.chooseAdapter.title': 'เลือกโฟลเดอร์อะแดปเตอร์',
  'dialog.chooseAdapter.button': 'เลือกอะแดปเตอร์',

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

  // How hard a model thinks before it answers.
  'reasoning.effort.minimal': 'ต่ำสุด',
  'reasoning.effort.low': 'ต่ำ',
  'reasoning.effort.medium': 'ปานกลาง',
  'reasoning.effort.high': 'สูง',
  'reasoning.effort.xhigh': 'สูงมาก',
  'reasoning.effort.max': 'สูงสุด',
}
