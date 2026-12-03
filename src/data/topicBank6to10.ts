import { TopicBank } from './topicBankTypes';

export const TOPIC_BANK_6_TO_10: TopicBank[] = [
  // =========================================================================
  // ẢI 6: ĐẶT PHÒNG & KHÁCH SẠN
  // =========================================================================
  {
    levelNumber: 6,
    topicTitle: 'Đặt phòng & Khách sạn',
    words: [
      { hanzi: '酒店', pinyin: 'jiǔdiàn', hanViet: 'Tửu điếm', meaning: 'Khách sạn', tips: 'Khách sạn cao cấp thường dùng 酒店 hoặc 宾馆 (bīnguǎn).' },
      { hanzi: '预订', pinyin: 'yùdìng', hanViet: 'Dự đính', meaning: 'Đặt trước (phòng, vé)', tips: 'Dự (trước) + Đính (chốt đặt).' },
      { hanzi: '房间', pinyin: 'fángjiān', hanViet: 'Phòng gian', meaning: 'Căn phòng', tips: 'Có bộ Hộ (户 - cửa nhà) ở chữ 房.' },
      { hanzi: '单人间', pinyin: 'dānrénjiān', hanViet: 'Đơn nhân gian', meaning: 'Phòng đơn (1 người)', tips: 'Đơn (单) = 1, Nhân (人) = người, Gian (间) = phòng.' },
      { hanzi: '双人间', pinyin: 'shuāngrénjiān', hanViet: 'Song nhân gian', meaning: 'Phòng đôi (2 giường)', tips: 'Song (双) = đôi, cặp.' },
      { hanzi: '办理入住', pinyin: 'bànlǐ rùzhù', hanViet: 'Biện lý nhập trú', meaning: 'Làm thủ tục nhận phòng (Check-in)', tips: 'Nhập (入 = vào) + Trú (住 = ở).' },
      { hanzi: '退房', pinyin: 'tuì fáng', hanViet: 'Thoái phòng', meaning: 'Trả phòng (Check-out)', tips: 'Thoái (退 = lui lại / trả lại).' },
      { hanzi: '护照', pinyin: 'hùzhào', hanViet: 'Hộ chiếu', meaning: 'Hộ chiếu (Passport)', tips: 'Giấy tờ bắt buộc khi nhận phòng khách sạn ở nước ngoài.' },
      { hanzi: '押金', pinyin: 'yājīn', hanViet: 'Áp kim', meaning: 'Tiền đặt cọc', tips: 'Khách sạn thường giữ tiền cọc và hoàn lại khi bạn trả phòng.' },
      { hanzi: '房卡', pinyin: 'fángkǎ', hanViet: 'Phòng tạp', meaning: 'Thẻ từ mở cửa phòng', tips: 'Tạp (卡) đọc âm gần giống "card" tiếng Anh.' },
      { hanzi: '电梯', pinyin: 'diàntī', hanViet: 'Điện thê', meaning: 'Thang máy', tips: 'Điện (电) + Thê (梯 = cái thang).' },
      { hanzi: '早餐', pinyin: 'zǎocān', hanViet: 'Tảo xan', meaning: 'Bữa ăn sáng', tips: 'Tảo (早 = sớm) + Xan (餐 = bữa ăn).' },
      { hanzi: '密码', pinyin: 'mìmǎ', hanViet: 'Mật mã', meaning: 'Mật khẩu', tips: 'Dùng khi hỏi mật khẩu Wi-Fi ở lễ tân.' },
      { hanzi: '打扫', pinyin: 'dǎsǎo', hanViet: 'Đả tảo', meaning: 'Dọn dẹp vệ sinh', tips: '请帮我打扫房间 = Xin giúp tôi dọn phòng.' },
      { hanzi: '空调', pinyin: 'kōngtiáo', hanViet: 'Không điều', meaning: 'Máy điều hòa nhiệt độ', tips: 'Điều chỉnh không khí trong phòng.' },
      { hanzi: '热水', pinyin: 'rèshuǐ', hanViet: 'Nhiệt thủy', meaning: 'Nước nóng (tắm rửa)', tips: 'Nhiệt (热 = nóng) + Thủy (水 = nước).' },
      { hanzi: '行李', pinyin: 'xíngli', hanViet: 'Hành lý', meaning: 'Hành lý, vali', tips: '寄存行李 = Gửi giữ hành lý ở quầy lễ tân.' },
      { hanzi: '发票', pinyin: 'fāpiào', hanViet: 'Phát phiếu', meaning: 'Hóa đơn đỏ / Biên lai lưu trú', tips: 'Xin hóa đơn về thanh toán công tác phí.' }
    ],
    sentences: [
      { hanzi: '你好，我有预订房间。', pinyin: 'Nǐ hǎo, wǒ yǒu yùdìng fángjiān.', meaning: 'Xin chào, tôi có đặt phòng trước rồi.', fillTarget: '预订', fillPinyin: 'yùdìng', context: 'Báo lễ tân khi đến nhận phòng' },
      { hanzi: '我想办理入住手续。', pinyin: 'Wǒ xiǎng bànlǐ rùzhù shǒuxù.', meaning: 'Tôi muốn làm thủ tục nhận phòng.', fillTarget: '入住', fillPinyin: 'rùzhù', context: 'Làm thủ tục check-in tại quầy' },
      { hanzi: '还有空着的单人间吗？', pinyin: 'Hái yǒu kōngzhe de dānrénjiān ma?', meaning: 'Khách sạn còn phòng đơn trống không?', fillTarget: '单人间', fillPinyin: 'dānrénjiān', context: 'Khách chưa đặt trước hỏi phòng đơn' },
      { hanzi: '我们要订一间双人间，住三晚。', pinyin: 'Wǒmen yào dìng yì jiān shuāngrénjiān, zhù sān wǎn.', meaning: 'Chúng tôi muốn đặt một phòng đôi, ở 3 đêm.', fillTarget: '三晚', fillPinyin: 'sān wǎn', context: 'Báo loại phòng và số đêm lưu trú' },
      { hanzi: '请给我看一下您的护照。', pinyin: 'Qǐng gěi wǒ kàn yíxià nín de hùzhào.', meaning: 'Xin vui lòng cho tôi xem hộ chiếu của bạn.', fillTarget: '护照', fillPinyin: 'hùzhào', context: 'Lễ tân kiểm tra giấy tờ tùy thân' },
      { hanzi: '请问需要交多少押金？', pinyin: 'Qǐngwèn xūyào jiāo duōshao yājīn?', meaning: 'Cho hỏi cần đóng bao nhiêu tiền đặt cọc?', fillTarget: '押金', fillPinyin: 'yājīn', context: 'Hỏi tiền cọc khi check-in' },
      { hanzi: '这是您的房卡，在五楼。', pinyin: 'Zhè shì nín de fángkǎ, zài wǔ lóu.', meaning: 'Đây là thẻ phòng của bạn, ở tầng 5.', fillTarget: '房卡', fillPinyin: 'fángkǎ', context: 'Lễ tân bàn giao thẻ phòng' },
      { hanzi: '请问，电梯在哪个方向？', pinyin: 'Qǐngwèn, diàntī zài nǎge fāngxiàng?', meaning: 'Xin hỏi, thang máy ở hướng nào ạ?', fillTarget: '电梯', fillPinyin: 'diàntī', context: 'Tìm lối đi thang máy lên phòng' },
      { hanzi: '房费包含早餐吗？', pinyin: 'Fángfèi bāohán zǎocān ma?', meaning: 'Tiền phòng đã bao gồm bữa sáng chưa?', fillTarget: '早餐', fillPinyin: 'zǎocān', context: 'Hỏi quyền lợi ăn sáng' },
      { hanzi: '早餐七点到九点在二楼。', pinyin: 'Zǎocān qī diǎn dào jiǔ diǎn zài èr lóu.', meaning: 'Bữa sáng phục vụ từ 7 giờ đến 9 giờ tại tầng 2.', fillTarget: '二楼', fillPinyin: 'èr lóu', context: 'Lễ tân hướng dẫn giờ ăn sáng' },
      { hanzi: '请问酒店的WiFi密码是多少？', pinyin: 'Qǐngwèn jiǔdiàn de WiFi mìmǎ shì duōshao?', meaning: 'Xin hỏi mật khẩu Wi-Fi của khách sạn là gì?', fillTarget: '密码', fillPinyin: 'mìmǎ', context: 'Hỏi mật khẩu kết nối mạng' },
      { hanzi: '今天可以帮我打扫一下房间吗？', pinyin: 'Jīntiān kěyǐ bāng wǒ dǎsǎo yíxià fángjiān ma?', meaning: 'Hôm nay giúp tôi dọn dẹp phòng một chút nhé?', fillTarget: '打扫', fillPinyin: 'dǎsǎo', context: 'Yêu cầu nhân viên dọn phòng' },
      { hanzi: '房间里的空调好像坏了。', pinyin: 'Fángjiān lǐ de kōngtiáo hǎoxiàng huài le.', meaning: 'Điều hòa trong phòng hình như bị hỏng rồi.', fillTarget: '空调', fillPinyin: 'kōngtiáo', context: 'Báo sự cố thiết bị phòng' },
      { hanzi: '浴室现在没有热水了。', pinyin: 'Yùshì xiànzài méiyǒu rèshuǐ le.', meaning: 'Phòng tắm bây giờ hết nước nóng rồi.', fillTarget: '热水', fillPinyin: 'rèshuǐ', context: 'Gọi kỹ thuật kiểm tra nước nóng' },
      { hanzi: '你好，我现在要办理退房。', pinyin: 'Nǐ hǎo, wǒ xiànzài yào bànlǐ tuìfáng.', meaning: 'Xin chào, bây giờ tôi muốn làm thủ tục trả phòng.', fillTarget: '退房', fillPinyin: 'tuìfáng', context: 'Trả phòng khi kết thúc kỳ nghỉ' },
      { hanzi: '退房后可以把行李寄存在这儿吗？', pinyin: 'Tuìfáng hòu kěyǐ bǎ xíngli jìcún zài zhèr ma?', meaning: 'Sau khi trả phòng tôi gửi nhờ hành lý ở đây được không?', fillTarget: '行李', fillPinyin: 'xíngli', context: 'Xin gửi vali trước giờ ra sân bay' },
      { hanzi: '能帮我延长两个小时退房吗？', pinyin: 'Néng bāng wǒ yáncháng liǎng gè xiǎoshí tuìfáng ma?', meaning: 'Có thể cho tôi gia hạn trả phòng muộn 2 tiếng không?', fillTarget: '延长', fillPinyin: 'yáncháng', context: 'Xin check-out muộn (Late check-out)' },
      { hanzi: '麻烦给我开一张住宿发票。', pinyin: 'Máfan gěi wǒ kāi yì zhāng zhùsù fāpiào.', meaning: 'Làm phiền xuất giúp tôi một hóa đơn lưu trú.', fillTarget: '发票', fillPinyin: 'fāpiào', context: 'Lấy hóa đơn lúc trả phòng' }
    ],
    qas: [
      { questionHanzi: '您好，请问您有预订吗？', questionPinyin: 'Nínhǎo, qǐngwèn nín yǒu yùdìng ma?', questionMeaning: 'Xin chào, quý khách đã đặt phòng trước chưa?', answerHanzi: '有的，我预订了一间大床房。', answerPinyin: 'Yǒu de, wǒ yùdìng le yì jiān dàchuángfáng.', answerMeaning: 'Có rồi ạ, tôi đặt một phòng giường lớn.' },
      { questionHanzi: '请问您打算住几个晚上？', questionPinyin: 'Qǐngwèn nín dǎsuàn zhù jǐ gè wǎnshang?', questionMeaning: 'Quý khách dự định ở lại mấy đêm ạ?', answerHanzi: '我先住两晚，看情况再续。', answerPinyin: 'Wǒ xiān zhù liǎng wǎn, kàn qíngkuàng zài xù.', answerMeaning: 'Tôi ở trước 2 đêm, tùy tình hình sẽ gia hạn sau.' },
      { questionHanzi: '我们的早餐几点开始供应？', questionPinyin: 'Wǒmen de zǎocān jǐ diǎn kāishǐ gōngyìng?', questionMeaning: 'Bữa sáng bên mình mấy giờ bắt đầu phục vụ?', answerHanzi: '每天早上六点半到十点。', answerPinyin: 'Měitiān zǎoshang liù diǎn bàn dào shí diǎn.', answerMeaning: 'Mỗi sáng từ 6 rưỡi đến 10 giờ ạ.' },
      { questionHanzi: '房卡刷不开门怎么办？', questionPinyin: 'Fángkǎ shuā bù kāi mén zěnme bàn?', questionMeaning: 'Thẻ phòng quẹt không mở được cửa thì làm sao?', answerHanzi: '请拿到前台重新消磁升级。', answerPinyin: 'Qǐng nádào qiántái chóngxīn xiāocí shēngjí.', answerMeaning: 'Bạn mang xuống lễ tân kích hoạt lại thẻ nhé.' },
      { questionHanzi: '最晚几点之前要退房？', questionPinyin: 'Zuì wǎn jǐ diǎn zhīqián yào tuìfáng?', questionMeaning: 'Muộn nhất trước mấy giờ phải trả phòng ạ?', answerHanzi: '中午十二点之前退房即可。', answerPinyin: 'Zhōngwǔ shí’èr diǎn zhīqián tuìfáng jíkě.', answerMeaning: 'Trả phòng trước 12 giờ trưa là được ạ.' },
      { questionHanzi: '退房后我能把行李放这儿吗？', questionPinyin: 'Tuìfáng hòu wǒ néng bǎ xíngli fàng zhèr ma?', questionMeaning: 'Trả phòng xong tôi để nhờ hành lý ở đây được không?', answerHanzi: '当然可以，免费帮您寄存。', answerPinyin: 'Dāngrán kěyǐ, miǎnfèi bāng nín jìcún.', answerMeaning: 'Tất nhiên được, chúng tôi giữ miễn phí giúp bạn.' },
      { questionHanzi: '房间需要每天打扫吗？', questionPinyin: 'Fángjiān xūyào měitiān dǎsǎo ma?', questionMeaning: 'Phòng có cần dọn dẹp mỗi ngày không ạ?', answerHanzi: '是的，请上午十点后来打扫。', answerPinyin: 'Shì de, qǐng shàngwǔ shí diǎn hòu lái dǎsǎo.', answerMeaning: 'Có ạ, vui lòng qua dọn sau 10 giờ sáng nhé.' },
      { questionHanzi: '这是您的押金，请收好！', questionPinyin: 'Zhè shì nín de yājīn, qǐng shōuhǎo!', questionMeaning: 'Đây là tiền cọc hoàn lại của bạn, xin giữ kỹ!', answerHanzi: '好的，谢谢你们的热情服务！', answerPinyin: 'Hǎo de, xièxie nǐmen de rèqíng fúwù!', answerMeaning: 'Vâng, cảm ơn sự phục vụ chu đáo của các bạn!' }
    ]
  },

  // =========================================================================
  // ẢI 7: KHÁM BỆNH & HIỆU THUỐC
  // =========================================================================
  {
    levelNumber: 7,
    topicTitle: 'Khám bệnh & Hiệu thuốc',
    words: [
      { hanzi: '医院', pinyin: 'yīyuàn', hanViet: 'Y viện', meaning: 'Bệnh viện', tips: 'Nơi thăm khám và điều trị bệnh.' },
      { hanzi: '医生', pinyin: 'yīshēng', hanViet: 'Y sinh', meaning: 'Bác sĩ', tips: 'Y (医 = chữa bệnh) + Sinh (生 = thầy/người hành nghề).' },
      { hanzi: '药店', pinyin: 'yàodiàn', hanViet: 'Dược điếm', meaning: 'Hiệu thuốc, nhà thuốc', tips: 'Dược (药 = thuốc) + Điếm (店 = cửa tiệm).' },
      { hanzi: '生病', pinyin: 'shēngbìng', hanViet: 'Sinh bệnh', meaning: 'Bị ốm, đổ bệnh', tips: '我生病了 = Tôi bị ốm rồi.' },
      { hanzi: '舒服', pinyin: 'shūfu', hanViet: 'Thư phục', meaning: 'Thoải mái, dễ chịu', tips: '不舒服 nghĩa là cảm thấy khó chịu, mệt trong người.' },
      { hanzi: '头疼', pinyin: 'tóuténg', hanViet: 'Đầu thống', meaning: 'Đau đầu', tips: 'Đầu (头) + Thống (疼 = đau nhức).' },
      { hanzi: '肚子疼', pinyin: 'dùzi téng', hanViet: 'Đỗ tử thống', meaning: 'Đau bụng', tips: 'Ghép bộ phận cơ thể + chữ 疼 (téng) là ra chứng đau chỗ đó!' },
      { hanzi: '发烧', pinyin: 'fāshāo', hanViet: 'Phát thiêu', meaning: 'Bị sốt', tips: 'Thiêu (烧 = đốt nóng) chỉ cơ thể nóng lên khi sốt.' },
      { hanzi: '感冒', pinyin: 'gǎnmào', hanViet: 'Cảm mạo', meaning: 'Cảm cúm', tips: 'Bệnh phổ biến nhất khi thay đổi thời tiết.' },
      { hanzi: '咳嗽', pinyin: 'késou', hanViet: 'Khái thấu', meaning: 'Bị ho', tips: 'Cả hai chữ đều có bộ Khẩu (口 - cái miệng).' },
      { hanzi: '体温', pinyin: 'tǐwēn', hanViet: 'Thể ôn', meaning: 'Nhiệt độ cơ thể', tips: '量体温 = Đo thân nhiệt bằng nhiệt kế.' },
      { hanzi: '过敏', pinyin: 'guòmǐn', hanViet: 'Quá mẫn', meaning: 'Dị ứng', tips: 'Bác sĩ hay hỏi bạn có dị ứng thuốc (药物过敏) không.' },
      { hanzi: '吃药', pinyin: 'chī yào', hanViet: 'Ngật dược', meaning: 'Uống thuốc (viên)', tips: 'Tiếng Trung dùng chữ 吃 (ăn) cho hành động uống thuốc viên!' },
      { hanzi: '药片', pinyin: 'yàopiàn', hanViet: 'Dược phiến', meaning: 'Viên thuốc', tips: '每次两片 = Mỗi lần uống 2 viên.' },
      { hanzi: '挂号', pinyin: 'guàhào', hanViet: 'Quải hiệu', meaning: 'Lấy số đăng ký khám bệnh', tips: 'Thủ tục đầu tiên khi đi khám ở bệnh viện Trung Quốc.' },
      { hanzi: '打针', pinyin: 'dǎzhēn', hanViet: 'Đả châm', meaning: 'Tiêm thuốc', tips: 'Châm (针) có bộ Kim (钅) vì mũi kim làm bằng kim loại.' },
      { hanzi: '休息', pinyin: 'xiūxi', hanViet: 'Hưu tức', meaning: 'Nghỉ ngơi', tips: 'Chữ Hưu (休) là người tựa vào gốc cây nghỉ ngơi.' },
      { hanzi: '康复', pinyin: 'kāngfù', hanViet: 'Khang phục', meaning: 'Bình phục, khỏe lại', tips: '祝你早日康复 = Chúc bạn sớm bình phục!' }
    ],
    sentences: [
      { hanzi: '请问，你哪里不舒服？', pinyin: 'Qǐngwèn, nǐ nǎlǐ bù shūfu?', meaning: 'Xin hỏi, bạn cảm thấy khó chịu ở đâu?', fillTarget: '舒服', fillPinyin: 'shūfu', context: 'Câu hỏi mở đầu của bác sĩ' },
      { hanzi: '我今天生病了，想去医院。', pinyin: 'Wǒ jīntiān shēngbìng le, xiǎng qù yīyuàn.', meaning: 'Hôm nay tôi bị ốm rồi, muốn đi bệnh viện.', fillTarget: '生病', fillPinyin: 'shēngbìng', context: 'Báo tình trạng sức khỏe với người thân' },
      { hanzi: '我头疼，还有点儿发烧。', pinyin: 'Wǒ tóuténg, hái yǒudiǎnr fāshāo.', meaning: 'Tôi bị đau đầu, lại hơi sốt nữa.', fillTarget: '发烧', fillPinyin: 'fāshāo', context: 'Mô tả triệu chứng cho bác sĩ' },
      { hanzi: '昨天晚上开始肚子疼。', pinyin: 'Zuótiān wǎnshang kāishǐ dùzi téng.', meaning: 'Bắt đầu đau bụng từ tối hôm qua.', fillTarget: '肚子', fillPinyin: 'dùzi', context: 'Kể thời điểm xuất hiện cơn đau' },
      { hanzi: '他感冒了，一直咳嗽。', pinyin: 'Tā gǎnmào le, yìzhí késou.', meaning: 'Anh ấy bị cảm cúm rồi, ho suốt thôi.', fillTarget: '咳嗽', fillPinyin: 'késou', context: 'Nói về triệu chứng cảm lạnh' },
      { hanzi: '先去前台挂号，然后再看医生。', pinyin: 'Xiān qù qiántái guàhào, ránhòu zài kàn yīshēng.', meaning: 'Ra quầy lấy số khám trước, rồi mới vào gặp bác sĩ.', fillTarget: '挂号', fillPinyin: 'guàhào', context: 'Hướng dẫn quy trình khám bệnh' },
      { hanzi: '请先量一下体温吧。', pinyin: 'Qǐng xiān liáng yíxià tǐwēn ba.', meaning: 'Xin hãy đo thân nhiệt trước một chút nhé.', fillTarget: '体温', fillPinyin: 'tǐwēn', context: 'Y tá kiểm tra sốt cho bệnh nhân' },
      { hanzi: '你对什么药物过敏吗？', pinyin: 'Nǐ duì shénme yàowù guòmǐn ma?', meaning: 'Bạn có bị dị ứng với loại thuốc nào không?', fillTarget: '过敏', fillPinyin: 'guòmǐn', context: 'Bác sĩ hỏi tiền sử dị ứng trước khi kê đơn' },
      { hanzi: '没什么大问题，不用打针。', pinyin: 'Méi shénme dà wèntí, búyòng dǎzhēn.', meaning: 'Không có vấn đề gì lớn đâu, không cần tiêm.', fillTarget: '打针', fillPinyin: 'dǎzhēn', context: 'Bác sĩ trấn an bệnh nhân' },
      { hanzi: '请问附近有药店吗？', pinyin: 'Qǐngwèn fùjìn yǒu yàodiàn ma?', meaning: 'Cho hỏi gần đây có hiệu thuốc nào không?', fillTarget: '药店', fillPinyin: 'yàodiàn', context: 'Tìm mua thuốc cảm bên ngoài' },
      { hanzi: '我想买一盒治感冒的药。', pinyin: 'Wǒ xiǎng mǎi yì hé zhì gǎnmào de yào.', meaning: 'Tôi muốn mua một hộp thuốc trị cảm cúm.', fillTarget: '感冒', fillPinyin: 'gǎnmào', context: 'Nói nhu cầu với dược sĩ' },
      { hanzi: '这个药一天吃三次。', pinyin: 'Zhège yào yì tiān chī sān cì.', meaning: 'Thuốc này mỗi ngày uống 3 lần.', fillTarget: '三次', fillPinyin: 'sān cì', context: 'Dược sĩ dặn số lần uống trong ngày' },
      { hanzi: '每次吃两片，饭后吃。', pinyin: 'Měi cì chī liǎng piàn, fànhòu chī.', meaning: 'Mỗi lần uống 2 viên, uống sau bữa ăn.', fillTarget: '两片', fillPinyin: 'liǎng piàn', context: 'Hướng dẫn liều lượng uống thuốc' },
      { hanzi: '请记得按时吃药！', pinyin: 'Qǐng jìde ànshí chī yào!', meaning: 'Nhớ phải uống thuốc đúng giờ nhé!', fillTarget: '吃药', fillPinyin: 'chī yào', context: 'Nhắc nhở uống thuốc đều đặn' },
      { hanzi: '多喝温水，注意好好休息。', pinyin: 'Duō hē wēnshuǐ, zhùyì hǎohao xiūxi.', meaning: 'Uống nhiều nước ấm và chú ý nghỉ ngơi cho khỏe.', fillTarget: '休息', fillPinyin: 'xiūxi', context: 'Lời khuyên hồi phục tại nhà' },
      { hanzi: '这两天不要吃辛辣的食物。', pinyin: 'Zhè liǎng tiān búyào chī xīnlà de shíwù.', meaning: 'Mấy hôm nay đừng ăn đồ ăn cay nóng nhé.', fillTarget: '不要', fillPinyin: 'búyào', context: 'Dặn kiêng cữ khi uống thuốc' },
      { hanzi: '发烧三十八度以上要再来复查。', pinyin: 'Fāshāo sānshíbā dù yǐshàng yào zài lái fùchá.', meaning: 'Nếu sốt trên 38 độ phải quay lại tái khám nhé.', fillTarget: '复查', fillPinyin: 'fùchá', context: 'Dặn dò tái khám nếu bệnh nặng hơn' },
      { hanzi: '祝你早日康复！', pinyin: 'Zhù nǐ zǎorì kāngfù!', meaning: 'Chúc bạn mau chóng bình phục!', fillTarget: '康复', fillPinyin: 'kāngfù', context: 'Lời chúc dành cho người ốm' }
    ],
    qas: [
      { questionHanzi: '你今天哪里不舒服？', questionPinyin: 'Nǐ jīntiān nǎlǐ bù shūfu?', questionMeaning: 'Hôm nay bạn không khỏe chỗ nào?', answerHanzi: '我嗓子疼，而且一直咳嗽。', answerPinyin: 'Wǒ sǎngzi téng, érqiě yìzhí késou.', answerMeaning: 'Tôi bị đau họng, với lại ho liên tục.' },
      { questionHanzi: '这种情况持续几天了？', questionPinyin: 'Zhè zhǒng qíngkuàng chíxù jǐ tiān le?', questionMeaning: 'Tình trạng này kéo dài mấy hôm rồi?', answerHanzi: '从前天晚上就开始了。', answerPinyin: 'Cóng qiántiān wǎnshang jiù kāishǐ le.', answerMeaning: 'Bắt đầu từ tối hôm kia rồi ạ.' },
      { questionHanzi: '你量过体温了吗？发烧多少度？', questionPinyin: 'Nǐ liáng guo tǐwēn le ma? Fāshāo duōshao dù?', questionMeaning: 'Bạn đo nhiệt độ chưa? Sốt bao nhiêu độ?', answerHanzi: '刚量过，三十八度五。', answerPinyin: 'Gāng liáng guo, sānshíbā dù wǔ.', answerMeaning: 'Vừa mới đo xong, 38 độ rưỡi ạ.' },
      { questionHanzi: '请问，您对青霉素过敏吗？', questionPinyin: 'Qǐngwèn, nín duì qīngméisù guòmǐn ma?', questionMeaning: 'Xin hỏi bạn có dị ứng Penicillin không?', answerHanzi: '没有，我对药物都不过敏。', answerPinyin: 'Méiyǒu, wǒ duì yàowù dōu bù guòmǐn.', answerMeaning: 'Không ạ, tôi không dị ứng thuốc gì cả.' },
      { questionHanzi: '医生，这个药怎么吃？', questionPinyin: 'Yīshēng, zhège yào zěnme chī?', questionMeaning: 'Bác sĩ ơi, thuốc này uống như thế nào ạ?', answerHanzi: '一日三次，一次两片，饭后吃。', answerPinyin: 'Yí rì sān cì, yí cì liǎng piàn, fànhòu chī.', answerMeaning: 'Ngày 3 lần, mỗi lần 2 viên, uống sau ăn.' },
      { questionHanzi: '我需要请假休息几天吗？', questionPinyin: 'Wǒ xūyào qǐngjià xiūxi jǐ tiān ma?', questionMeaning: 'Tôi có cần xin nghỉ làm dưỡng sức vài ngày không?', answerHanzi: '最好在家休息两天，多喝水。', answerPinyin: 'Zuìhǎo zài jiā xiūxi liǎng tiān, duō hē shuǐ.', answerMeaning: 'Tốt nhất ở nhà nghỉ ngơi 2 ngày, uống nhiều nước.' },
      { questionHanzi: '这盒退烧药多少钱？', questionPinyin: 'Zhè hé tuìshāoyào duōshao qián?', questionMeaning: 'Hộp thuốc hạ sốt này giá bao nhiêu tiền?', answerHanzi: '这盒二十八块钱。', answerPinyin: 'Zhè hé èrshíbā kuài qián.', answerMeaning: 'Hộp này 28 tệ ạ.' },
      { questionHanzi: '谢谢医生，我现在好多了！', questionPinyin: 'Xièxie yīshēng, wǒ xiànzài hǎo duō le!', questionMeaning: 'Cảm ơn bác sĩ, giờ tôi đỡ nhiều rồi!', answerHanzi: '不用客气，祝你早日康复！', answerPinyin: 'Búyòng kèqi, zhù nǐ zǎorì kāngfù!', answerMeaning: 'Không có chi, chúc bạn sớm bình phục hẳn!' }
    ]
  },

  // =========================================================================
  // ẢI 8: CÔNG VIỆC & VĂN PHÒNG
  // =========================================================================
  {
    levelNumber: 8,
    topicTitle: 'Công việc & Văn phòng',
    words: [
      { hanzi: '公司', pinyin: 'gōngsī', hanViet: 'Công ty', meaning: 'Công ty, doanh nghiệp', tips: 'Công (公) + Ty (司).' },
      { hanzi: '面试', pinyin: 'miànshì', hanViet: 'Diện thí', meaning: 'Phỏng vấn xin việc', tips: 'Diện (面 = gặp mặt) + Thí (试 = thi/kiểm tra).' },
      { hanzi: '经验', pinyin: 'jīngyàn', hanViet: 'Kinh nghiệm', meaning: 'Kinh nghiệm làm việc', tips: '工作经验 = Kinh nghiệm làm việc.' },
      { hanzi: '经理', pinyin: 'jīnglǐ', hanViet: 'Kinh lý', meaning: 'Giám đốc, Quản lý', tips: 'Tổng giám đốc là 总经理 (Zǒng jīnglǐ).' },
      { hanzi: '同事', pinyin: 'tóngshì', hanViet: 'Đồng sự', meaning: 'Đồng nghiệp', tips: 'Đồng (同 = cùng) + Sự (事 = công việc).' },
      { hanzi: '部门', pinyin: 'bùmén', hanViet: 'Bộ môn', meaning: 'Phòng ban, bộ phận', tips: 'Nhân sự, Kỹ thuật, Kinh doanh gọi chung là 部门.' },
      { hanzi: '上班', pinyin: 'shàngbān', hanViet: 'Thượng ban', meaning: 'Đi làm, vào ca làm', tips: 'Thượng (上 = lên) + Ban (班 = ca trực).' },
      { hanzi: '下班', pinyin: 'xiàbān', hanViet: 'Hạ ban', meaning: 'Tan làm, tan sở', tips: 'Hạ (下 = xuống/tan) + Ban (班).' },
      { hanzi: '加班', pinyin: 'jiābān', hanViet: 'Gia ban', meaning: 'Tăng ca, làm thêm giờ', tips: 'Gia (加 = cộng thêm) + Ban (班).' },
      { hanzi: '请假', pinyin: 'qǐngjià', hanViet: 'Thỉnh giả', meaning: 'Xin nghỉ phép', tips: '请病假 = Xin nghỉ ốm; 请年假 = Xin nghỉ phép năm.' },
      { hanzi: '开会', pinyin: 'kāihuì', hanViet: 'Khai hội', meaning: 'Họp hành', tips: 'Khai (mở) + Hội (cuộc họp).' },
      { hanzi: '准备', pinyin: 'zhǔnbèi', hanViet: 'Chuẩn bị', meaning: 'Chuẩn bị sẵn sàng', tips: '我准备好了 = Tôi đã chuẩn bị xong rồi.' },
      { hanzi: '文件', pinyin: 'wénjiàn', hanViet: 'Văn kiện', meaning: 'Tài liệu, hồ sơ', tips: 'Tệp tin trên máy tính cũng gọi là 文件.' },
      { hanzi: '汇报', pinyin: 'huìbào', hanViet: 'Hội báo', meaning: 'Báo cáo công việc', tips: 'Trình bày tiến độ công việc lên cấp trên.' },
      { hanzi: '邮箱', pinyin: 'yóuxiāng', hanViet: 'Bưu tương', meaning: 'Hòm thư điện tử (Email)', tips: '发邮件 = Gửi email.' },
      { hanzi: '打印', pinyin: 'dǎyìn', hanViet: 'Đả ấn', meaning: 'In ấn tài liệu', tips: 'Máy in tiếng Trung là 打印机 (Dǎyìnjī).' },
      { hanzi: '合同', pinyin: 'hétong', hanViet: 'Hợp đồng', meaning: 'Hợp đồng', tips: '签合同 = Ký kết hợp đồng.' },
      { hanzi: '项目', pinyin: 'xiàngmù', hanViet: 'Hạng mục', meaning: 'Dự án (Project)', tips: 'Dự án công việc giữa các nhóm.' }
    ],
    sentences: [
      { hanzi: '我明天上午去那家公司面试。', pinyin: 'Wǒ míngtiān shàngwǔ qù nà jiā gōngsī miànshì.', meaning: 'Sáng mai tôi đến công ty đó phỏng vấn.', fillTarget: '面试', fillPinyin: 'miànshì', context: 'Chia sẻ lịch phỏng vấn xin việc' },
      { hanzi: '我有三年的相关工作经验。', pinyin: 'Wǒ yǒu sān nián de xiāngguān gōngzuò jīngyàn.', meaning: 'Tôi có 3 năm kinh nghiệm làm việc liên quan.', fillTarget: '经验', fillPinyin: 'jīngyàn', context: 'Trả lời nhà tuyển dụng' },
      { hanzi: '这是我们部门的王经理。', pinyin: 'Zhè shì wǒmen bùmén de Wáng jīnglǐ.', meaning: 'Đây là Quản lý Vương của phòng ban chúng tôi.', fillTarget: '经理', fillPinyin: 'jīnglǐ', context: 'Giới thiệu cấp trên cho nhân viên mới' },
      { hanzi: '我的同事们都非常友好。', pinyin: 'Wǒ de tóngshìmen dōu fēicháng yǒuhǎo.', meaning: 'Các đồng nghiệp của tôi đều rất thân thiện.', fillTarget: '同事', fillPinyin: 'tóngshì', context: 'Nhận xét môi trường làm việc' },
      { hanzi: '我们每天早上九点上班。', pinyin: 'Wǒmen měitiān zǎoshang jiǔ diǎn shàngbān.', meaning: 'Chúng tôi vào làm lúc 9 giờ sáng mỗi ngày.', fillTarget: '上班', fillPinyin: 'shàngbān', context: 'Nói về giờ giấc công ty' },
      { hanzi: '六点下班后一起去吃饭吧！', pinyin: 'Liù diǎn xiàbān hòu yìqǐ qù chīfàn ba!', meaning: 'Sau 6 giờ tan làm cùng đi ăn cơm nhé!', fillTarget: '下班', fillPinyin: 'xiàbān', context: 'Rủ đồng nghiệp sau giờ làm' },
      { hanzi: '今晚项目急，我得加班。', pinyin: 'Jīnwǎn xiàngmù jí, wǒ děi jiābān.', meaning: 'Tối nay dự án gấp nên tôi phải tăng ca.', fillTarget: '加班', fillPinyin: 'jiābān', context: 'Báo với gia đình về việc làm thêm giờ' },
      { hanzi: '后天我想请假一天办事。', pinyin: 'Hòutiān wǒ xiǎng qǐngjià yì tiān bànshì.', meaning: 'Ngày kia tôi muốn xin nghỉ phép 1 ngày giải quyết việc riêng.', fillTarget: '请假', fillPinyin: 'qǐngjià', context: 'Xin phép sếp nghỉ 1 ngày' },
      { hanzi: '下午两点在三号会议室开会。', pinyin: 'Xiàwǔ liǎng diǎn zài sān hào huìyìshì kāihuì.', meaning: '2 giờ chiều họp tại phòng họp số 3.', fillTarget: '开会', fillPinyin: 'kāihuì', context: 'Thông báo lịch họp nhóm' },
      { hanzi: '我已经准备好汇报文件了。', pinyin: 'Wǒ yǐjīng zhǔnbèi hǎo huìbào wénjiàn le.', meaning: 'Tôi đã chuẩn bị xong tài liệu báo cáo rồi ạ.', fillTarget: '文件', fillPinyin: 'wénjiàn', context: 'Báo cáo sếp trước buổi họp' },
      { hanzi: '请把方案发到我的邮箱里。', pinyin: 'Qǐng bǎ fāng’àn fā dào wǒ de yóuxiāng lǐ.', meaning: 'Vui lòng gửi bản phương án vào email của tôi nhé.', fillTarget: '邮箱', fillPinyin: 'yóuxiāng', context: 'Yêu cầu gửi tài liệu qua mail' },
      { hanzi: '麻烦帮我打印十份合同。', pinyin: 'Máfan bāng wǒ dǎyìn shí fèn hétong.', meaning: 'Phiền giúp tôi in 10 bản hợp đồng.', fillTarget: '打印', fillPinyin: 'dǎyìn', context: 'Nhờ trợ lý in tài liệu' },
      { hanzi: '今天我们已经顺利签合同了！', pinyin: 'Jīntiān wǒmen yǐjīng shùnlì qiān hétong le!', meaning: 'Hôm nay chúng ta đã ký kết hợp đồng thuận lợi rồi!', fillTarget: '合同', fillPinyin: 'hétong', context: 'Báo tin vui chốt được hợp đồng' },
      { hanzi: '这个项目需要大家一起配合。', pinyin: 'Zhège xiàngmù xūyào dàjiā yìqǐ pèihé.', meaning: 'Dự án này cần mọi người phối hợp cùng nhau.', fillTarget: '项目', fillPinyin: 'xiàngmù', context: 'Họp triển khai dự án mới' },
      { hanzi: '请问能把截止日期推迟吗？', pinyin: 'Qǐngwèn néng bǎ jiézhǐ rìqī tuīchí ma?', meaning: 'Cho hỏi có thể lùi hạn chót (deadline) lại không ạ?', fillTarget: '截止', fillPinyin: 'jiézhǐ', context: 'Thương lượng thời hạn công việc' },
      { hanzi: '大家今天辛苦了，早点休息！', pinyin: 'Dàjiā jīntiān xīnkǔ le, zǎodiǎn xiūxi!', meaning: 'Hôm nay mọi người vất vả rồi, nghỉ sớm nhé!', fillTarget: '辛苦', fillPinyin: 'xīnkǔ', context: 'Động viên đồng nghiệp cuối ngày' },
      { hanzi: '祝我们这次合作愉快！', pinyin: 'Zhù wǒmen zhè cì hézuò yúkuài!', meaning: 'Chúc lần hợp tác này của chúng ta thành công tốt đẹp!', fillTarget: '合作', fillPinyin: 'hézuò', context: 'Bắt tay cùng đối tác kinh doanh' },
      { hanzi: '您发过来的邮件我已经收到了。', pinyin: 'Nín fā guòlái de yóujiàn wǒ yǐjīng shōudào le.', meaning: 'Email anh/chị gửi qua tôi đã nhận được rồi ạ.', fillTarget: '邮件', fillPinyin: 'yóujiàn', context: 'Xác nhận đã nhận thư công việc' }
    ],
    qas: [
      { questionHanzi: '请问你为什么选择我们公司？', questionPinyin: 'Qǐngwèn nǐ wèishénme xuǎnzé wǒmen gōngsī?', questionMeaning: 'Xin hỏi tại sao bạn lại chọn ứng tuyển công ty chúng tôi?', answerHanzi: '因为贵公司发展前景非常好。', answerPinyin: 'Yīnwèi guì gōngsī fāzhǎn qiánjǐng fēicháng hǎo.', answerMeaning: 'Vì triển vọng phát triển của quý công ty rất tốt ạ.' },
      { questionHanzi: '下午的会议材料准备好了吗？', questionPinyin: 'Xiàwǔ de huìyì cáiliào zhǔnbèi hǎo le ma?', questionMeaning: 'Tài liệu cuộc họp buổi chiều chuẩn bị xong chưa?', answerHanzi: '都准备好了，马上发给您！', answerPinyin: 'Dōu zhǔnbèi hǎo le, mǎshàng fā gěi nín!', answerMeaning: 'Xong cả rồi ạ, em gửi qua cho anh ngay đây!' },
      { questionHanzi: '这个项目什么时候能完成？', questionPinyin: 'Zhège xiàngmù shénme shíhou néng wánchéng?', questionMeaning: 'Dự án này khi nào thì có thể hoàn thành?', answerHanzi: '这周五之前一定可以交稿。', answerPinyin: 'Zhè zhōuwǔ zhīqián yídìng kěyǐ jiāogǎo.', answerMeaning: 'Chắc chắn có thể bàn giao trước thứ Sáu tuần này.' },
      { questionHanzi: '我的电脑打不开那个文件。', questionPinyin: 'Wǒ de diànnǎo dǎ bù kāi nàge wénjiàn.', questionMeaning: 'Máy tính của tôi không mở được tệp tài liệu đó.', answerHanzi: '我重新转换成PDF发给你。', answerPinyin: 'Wǒ chóngxīn zhuǎnhuàn chéng PDF fā gěi nǐ.', answerMeaning: 'Để mình chuyển sang file PDF rồi gửi lại cho bạn.' },
      { questionHanzi: '王经理现在在办公室吗？', questionPinyin: 'Wáng jīnglǐ xiànzài zài bàngōngshì ma?', questionMeaning: 'Quản lý Vương hiện có ở văn phòng không?', answerHanzi: '他正在里面开会，请稍等。', answerPinyin: 'Tā zhèngzài lǐmiàn kāihuì, qǐng shāoděng.', answerMeaning: 'Anh ấy đang họp ở bên trong, vui lòng đợi chút.' },
      { questionHanzi: '今晚你需要加班赶方案吗？', questionPinyin: 'Jīnwǎn nǐ xūyào jiābān gǎn fāng’àn ma?', questionMeaning: 'Tối nay bạn có cần tăng ca làm gấp phương án không?', answerHanzi: '不用，工作都已经按时做完了。', answerPinyin: 'Búyòng, gōngzuò dōu yǐjīng ànshí zuòwán le.', answerMeaning: 'Không cần đâu, việc làm đúng hạn xong hết rồi.' },
      { questionHanzi: '你在这家公司工作几年了？', questionPinyin: 'Nǐ zài zhè jiā gōngsī gōngzuò jǐ nián le?', questionMeaning: 'Bạn làm việc ở công ty này mấy năm rồi?', answerHanzi: '今年刚好满五年了。', answerPinyin: 'Jīnnián gānghǎo mǎn wǔ nián le.', answerMeaning: 'Năm nay vừa tròn 5 năm rồi ạ.' },
      { questionHanzi: '今天工作辛苦了，早点下班吧！', questionPinyin: 'Jīntiān gōngzuò xīnkǔ le, zǎodiǎn xiàbān ba!', questionMeaning: 'Hôm nay làm việc vất vả rồi, tan làm sớm đi nhé!', answerHanzi: '谢谢老板，您也早点休息！', answerPinyin: 'Xièxie lǎobǎn, nín yě zǎodiǎn xiūxi!', answerMeaning: 'Cảm ơn sếp, sếp cũng nghỉ ngơi sớm ạ!' }
    ]
  },

  // =========================================================================
  // ẢI 9: HẸN HÒ & SỞ THÍCH
  // =========================================================================
  {
    levelNumber: 9,
    topicTitle: 'Hẹn hò & Sở thích',
    words: [
      { hanzi: '周末', pinyin: 'zhōumò', hanViet: 'Chu mạt', meaning: 'Cuối tuần', tips: 'Chu (tuần) + Mạt (cuối).' },
      { hanzi: '有空', pinyin: 'yǒu kòng', hanViet: 'Hữu không', meaning: 'Có thời gian rảnh', tips: 'Không (空) thanh 4 nghĩa là thời gian trống rảnh.' },
      { hanzi: '打算', pinyin: 'dǎsuàn', hanViet: 'Đả toán', meaning: 'Dự định, lên kế hoạch', tips: 'Weekend bạn có dự định gì: 周末你打算做什么？' },
      { hanzi: '爱好', pinyin: 'àihào', hanViet: 'Ái hảo', meaning: 'Sở thích', tips: 'Ái (yêu) + Hảo (thích - đọc thanh 4 hào).' },
      { hanzi: '咖啡', pinyin: 'kāfēi', hanViet: 'Gia phi', meaning: 'Cà phê', tips: 'Phiên âm trực tiếp từ chữ "coffee".' },
      { hanzi: '电影', pinyin: 'diànyǐng', hanViet: 'Điện ảnh', meaning: 'Phim chiếu rạp', tips: '看电影 = Đi xem phim.' },
      { hanzi: '音乐', pinyin: 'yīnyuè', hanViet: 'Âm nhạc', meaning: 'Âm nhạc', tips: 'Chữ 乐 ở đây đọc là yuè (nhạc), còn vui vẻ đọc là lè.' },
      { hanzi: '逛街', pinyin: 'guàngjiē', hanViet: 'Cuống nhai', meaning: 'Đi dạo phố, mua sắm', tips: 'Hoạt động cuối tuần phổ biến với bạn bè.' },
      { hanzi: '旅游', pinyin: 'lǚyóu', hanViet: 'Lữ du', meaning: 'Đi du lịch', tips: '喜欢去各地旅游 = Thích đi du lịch khắp nơi.' },
      { hanzi: '运动', pinyin: 'yùndòng', hanViet: 'Vận động', meaning: 'Thể thao, vận động', tips: 'Chạy bộ, bơi lội, đánh cầu lông.' },
      { hanzi: '约会', pinyin: 'yuēhuì', hanViet: 'Ước hội', meaning: 'Hẹn hò', tips: 'Ước (hẹn trước) + Hội (gặp gỡ).' },
      { hanzi: '老地方', pinyin: 'lǎo dìfang', hanViet: 'Lão địa phương', meaning: 'Chỗ hẹn quen thuộc cũ', tips: 'Lối nói cực tự nhiên: "老地方见" (Gặp ở chỗ cũ nhé!).' },
      { hanzi: '一起', pinyin: 'yìqǐ', hanViet: 'Nhất khởi', meaning: 'Cùng nhau', tips: '我们一起去吧 = Chúng mình cùng đi nhé.' },
      { hanzi: '太棒了', pinyin: 'tài bàng le', hanViet: 'Thái bổng liễu', meaning: 'Quá tuyệt vời!', tips: 'Bổng (棒) nghĩa là cừ khôi, xuất sắc.' },
      { hanzi: '开心', pinyin: 'kāixīn', hanViet: 'Khai tâm', meaning: 'Vui vẻ, hạnh phúc', tips: 'Mở lòng ra là thấy vui sướng (Khai tâm).' },
      { hanzi: '好看', pinyin: 'hǎokàn', hanViet: 'Hảo khán', meaning: 'Đẹp, ưa nhìn, phim hay', tips: 'Bộ phim hay hoặc trang phục đẹp đều dùng 好看.' },
      { hanzi: '拍照', pinyin: 'pāizhào', hanViet: 'Phách chiếu', meaning: 'Chụp ảnh', tips: 'Giúp tôi chụp tấm ảnh: 帮我拍张照.' },
      { hanzi: '浪漫', pinyin: 'làngmàn', hanViet: 'Lãng mạn', meaning: 'Lãng mạn', tips: 'Miêu tả không khí buổi hẹn hò ngọt ngào.' }
    ],
    sentences: [
      { hanzi: '这个周末你打算做什么？', pinyin: 'Zhège zhōumò nǐ dǎsuàn zuò shénme?', meaning: 'Cuối tuần này bạn dự định làm gì?', fillTarget: '周末', fillPinyin: 'zhōumò', context: 'Hỏi kế hoạch cuối tuần của bạn bè' },
      { hanzi: '明天下午你有空吗？', pinyin: 'Míngtiān xiàwǔ nǐ yǒu kòng ma?', meaning: 'Chiều mai bạn có thời gian rảnh không?', fillTarget: '有空', fillPinyin: 'yǒu kòng', context: 'Hỏi dò lịch rảnh trước khi mời đi chơi' },
      { hanzi: '我请你去喝咖啡，好吗？', pinyin: 'Wǒ qǐng nǐ qù hē kāfēi, hǎo ma?', meaning: 'Mình mời bạn đi uống cà phê nhé, được không?', fillTarget: '咖啡', fillPinyin: 'kāfēi', context: 'Ngỏ lời mời bạn đi uống nước' },
      { hanzi: '听说新上映的电影很好看！', pinyin: 'Tīngshuō xīn shàngyìng de diànyǐng hěn hǎokàn!', meaning: 'Nghe nói bộ phim mới ra rạp hay lắm đấy!', fillTarget: '电影', fillPinyin: 'diànyǐng', context: 'Gợi ý rủ nhau đi xem phim' },
      { hanzi: '你的业余爱好是什么？', pinyin: 'Nǐ de yèyú àihào shì shénme?', meaning: 'Sở thích lúc rảnh rỗi của bạn là gì?', fillTarget: '爱好', fillPinyin: 'àihào', context: 'Tìm hiểu sở thích cá nhân của nhau' },
      { hanzi: '我平时喜欢听音乐和看书。', pinyin: 'Wǒ píngshí xǐhuan tīng yīnyuè hé kànshū.', meaning: 'Bình thường mình thích nghe nhạc và đọc sách.', fillTarget: '音乐', fillPinyin: 'yīnyuè', context: 'Chia sẻ sở thích nhẹ nhàng' },
      { hanzi: '周六我们一起去逛街吧！', pinyin: 'Zhōuliù wǒmen yìqǐ qù guàngjiē ba!', meaning: 'Thứ Bảy chúng mình cùng nhau đi dạo phố nhé!', fillTarget: '逛街', fillPinyin: 'guàngjiē', context: 'Lên kèo đi dạo phố mua sắm' },
      { hanzi: '我最大的爱好就是去旅游。', pinyin: 'Wǒ zuì dà de àihào jiùshì qù lǚyóu.', meaning: 'Sở thích lớn nhất của tôi chính là đi du lịch.', fillTarget: '旅游', fillPinyin: 'lǚyóu', context: 'Kể về đam mê xê dịch' },
      { hanzi: '我每周都会去公园运动。', pinyin: 'Wǒ měi zhōu dōu huì qù gōngyuán yùndòng.', meaning: 'Mỗi tuần tôi đều ra công viên tập thể dục.', fillTarget: '运动', fillPinyin: 'yùndòng', context: 'Chia sẻ thói quen rèn sức khỏe' },
      { hanzi: '晚上七点老地方见，不见不散！', pinyin: 'Wǎnshang qī diǎn lǎo dìfang jiàn, bújiàn búsàn!', meaning: '7 giờ tối gặp ở chỗ cũ nhé, không gặp không về!', fillTarget: '老地方', fillPinyin: 'lǎo dìfang', context: 'Chốt giờ và điểm hẹn quen thuộc' },
      { hanzi: '我知道一家特别浪漫的餐厅。', pinyin: 'Wǒ zhīdào yì jiā tèbié làngmàn de cāntīng.', meaning: 'Mình biết một nhà hàng cực kỳ lãng mạn.', fillTarget: '浪漫', fillPinyin: 'làngmàn', context: 'Chọn không gian cho buổi hẹn tối' },
      { hanzi: '你今天穿这件衣服真好看！', pinyin: 'Nǐ jīntiān chuān zhè jiàn yīfu zhēn hǎokàn!', meaning: 'Hôm nay bạn mặc bộ đồ này đẹp thật đấy!', fillTarget: '好看', fillPinyin: 'hǎokàn', context: 'Khen ngợi ngoại hình khi gặp mặt' },
      { hanzi: '能帮我们俩拍张合照吗？', pinyin: 'Néng bāng wǒmen liǎ pāi zhāng hézhào ma?', meaning: 'Có thể chụp giúp hai đứa mình một tấm ảnh chung không?', fillTarget: '拍张', fillPinyin: 'pāi zhāng', context: 'Nhờ người chụp ảnh kỷ niệm' },
      { hanzi: '今天和你在一起玩得太开心了！', pinyin: 'Jīntiān hé nǐ zài yìqǐ wán de tài kāixīn le!', meaning: 'Hôm nay đi chơi cùng bạn thật sự rất vui!', fillTarget: '开心', fillPinyin: 'kāixīn', context: 'Bày tỏ niềm vui sau buổi hẹn' },
      { hanzi: '太棒了，我正想去看呢！', pinyin: 'Tài bàng le, wǒ zhèng xiǎng qù kàn ne!', meaning: 'Tuyệt quá, mình cũng đang muốn đi xem đây!', fillTarget: '太棒了', fillPinyin: 'tài bàng le', context: 'Hào hứng nhận lời mời' },
      { hanzi: '这是我第一次和朋友来约会。', pinyin: 'Zhè shì wǒ dì yī cì hé péngyou lái yuēhuì.', meaning: 'Đây là lần đầu tiên mình đi hẹn hò cùng bạn bè.', fillTarget: '约会', fillPinyin: 'yuēhuì', context: 'Chia sẻ cảm xúc buổi gặp gỡ' },
      { hanzi: '我们找个地方坐下来聊聊天吧。', pinyin: 'Wǒmen zhǎo gè dìfang zuò xiàlái liáoliao tiān ba.', meaning: 'Mình tìm chỗ nào ngồi xuống trò chuyện chút nhé.', fillTarget: '聊天', fillPinyin: 'liáotiān', context: 'Tìm quán trò chuyện tâm sự' },
      { hanzi: '到家发消息告诉我，下次再约！', pinyin: 'Dào jiā fā xiāoxi gàosu wǒ, xiàcì zài yuē!', meaning: 'Về đến nhà nhắn tin báo mình nhé, lần sau hẹn tiếp!', fillTarget: '下次', fillPinyin: 'xiàcì', context: 'Lời nhắn chu đáo khi chia tay' }
    ],
    qas: [
      { questionHanzi: '周末有空一起去看电影吗？', questionPinyin: 'Zhōumò yǒu kòng yìqǐ qù kàn diànyǐng ma?', questionMeaning: 'Cuối tuần rảnh cùng đi xem phim không?', answerHanzi: '好呀，你想看哪一部电影？', answerPinyin: 'Hǎo ya, nǐ xiǎng kàn nǎ yí bù diànyǐng?', answerMeaning: 'Được đấy, bạn muốn xem bộ phim nào?' },
      { questionHanzi: '你平时放假喜欢做什么？', questionPinyin: 'Nǐ píngshí fàngjià xǐhuan zuò shénme?', questionMeaning: 'Ngày nghỉ bình thường bạn thích làm gì?', answerHanzi: '我喜欢喝咖啡和听音乐。', answerPinyin: 'Wǒ xǐhuan hē kāfēi hé tīng yīnyuè.', answerMeaning: 'Mình thích đi uống cà phê và nghe nhạc.' },
      { questionHanzi: '我们几点在电影院门口见？', questionPinyin: 'Wǒmen jǐ diǎn zài diànyǐngyuàn ménkǒu jiàn?', questionMeaning: 'Mấy giờ mình gặp nhau ở cổng rạp chiếu phim?', answerHanzi: '晚上七点半老地方见！', answerPinyin: 'Wǎnshang qī diǎn bàn lǎo dìfang jiàn!', answerMeaning: '7 rưỡi tối gặp ở chỗ cũ nhé!' },
      { questionHanzi: '这家咖啡馆的氛围怎么样？', questionPinyin: 'Zhè jiā kāfēiguǎn de fēnwéi zěnmeyàng?', questionMeaning: 'Không khí của quán cà phê này thế nào?', answerHanzi: '环境很安静，特别适合聊天！', answerPinyin: 'Huánjìng hěn ānjìng, tèbié shìhé liáotiān!', answerMeaning: 'Không gian rất yên tĩnh, cực hợp để tâm sự!' },
      { questionHanzi: '你最喜欢去哪个城市旅游？', questionPinyin: 'Nǐ zuì xǐhuan qù nǎge chéngshì lǚyóu?', questionMeaning: 'Bạn thích đi du lịch thành phố nào nhất?', answerHanzi: '我最想去北京和成都看看。', answerPinyin: 'Wǒ zuì xiǎng qù Běijīng hé Chéngdū kànkan.', answerMeaning: 'Mình muốn tới Bắc Kinh và Thành Đô ngắm cảnh nhất.' },
      { questionHanzi: '下周一起去爬山运动好不好？', questionPinyin: 'Xià zhōu yìqǐ qù páshān yùndòng hǎo bù hǎo?', questionMeaning: 'Tuần sau cùng đi leo núi vận động chịu không?', answerHanzi: '太棒了，我周末一定去！', answerPinyin: 'Tài bàng le, wǒ zhōumò yídìng qù!', answerMeaning: 'Tuyệt vời, cuối tuần mình nhất định đi!' },
      { questionHanzi: '今天和你出来我觉得特别开心！', questionPinyin: 'Jīntiān hé nǐ chūlái wǒ juéde tèbié kāixīn!', questionMeaning: 'Hôm nay đi chơi cùng bạn mình thấy vui lắm!', answerHanzi: '我也是，我们下次再约吧！', answerPinyin: 'Wǒ yě shì, wǒmen xiàcì zài yuē ba!', answerMeaning: 'Mình cũng vậy, lần sau hẹn đi tiếp nhé!' },
      { questionHanzi: '你需要我顺路送你回家吗？', questionPinyin: 'Nǐ xūyào wǒ shùnlù sòng nǐ huíjiā ma?', questionMeaning: 'Bạn có cần mình tiện đường đưa về nhà không?', answerHanzi: '不用麻烦啦，我家就在附近！', answerPinyin: 'Búyòng máfan la, wǒ jiā jiù zài fùjìn!', answerMeaning: 'Không cần phiền đâu, nhà mình ở ngay gần đây!' }
    ]
  },

  // =========================================================================
  // ẢI 10: KHẨN CẤP & ĐỔI TIỀN
  // =========================================================================
  {
    levelNumber: 10,
    topicTitle: 'Khẩn cấp & Đổi tiền',
    words: [
      { hanzi: '帮忙', pinyin: 'bāngmáng', hanViet: 'Bang mang', meaning: 'Giúp đỡ', tips: '请帮帮我 = Xin hãy giúp tôi với!' },
      { hanzi: '救命', pinyin: 'jiùmìng', hanViet: 'Cứu mạng', meaning: 'Cứu với! (khẩn cấp)', tips: 'Hô lớn khi gặp tình huống nguy hiểm tính mạng.' },
      { hanzi: '警察', pinyin: 'jǐngchá', hanViet: 'Cảnh sát', meaning: 'Cảnh sát, công an', tips: 'Số gọi cảnh sát khẩn cấp ở Trung Quốc là 110.' },
      { hanzi: '报警', pinyin: 'bàojǐng', hanViet: 'Báo cảnh', meaning: 'Báo cảnh sát', tips: 'Báo (报) + Cảnh (警).' },
      { hanzi: '救护车', pinyin: 'jiùhùchē', hanViet: 'Cứu hộ xa', meaning: 'Xe cấp cứu (Gọi 120)', tips: 'Số cấp cứu y tế tại Trung Quốc là 120.' },
      { hanzi: '钱包', pinyin: 'qiánbāo', hanViet: 'Tiền bao', meaning: 'Ví tiền, bóp tiền', tips: 'Tiền (钱) + Bao (包 = túi nhỏ).' },
      { hanzi: '手机', pinyin: 'shǒujī', hanViet: 'Thủ cơ', meaning: 'Điện thoại di động', tips: 'Thủ (手 = tay) + Cơ (机 = máy cầm tay).' },
      { hanzi: '丢了', pinyin: 'diū le', hanViet: 'Đao liễu', meaning: 'Bị mất, đánh rơi rồi', tips: '我的钱包丢了 = Ví tiền của tôi bị mất rồi!' },
      { hanzi: '别着急', pinyin: 'bié zháojí', hanViet: 'Biệt trước cấp', meaning: 'Đừng sốt ruột, cứ bình tĩnh', tips: 'Dùng để trấn an người đang hoảng hốt.' },
      { hanzi: '监控', pinyin: 'jiānkòng', hanViet: 'Giam khống', meaning: 'Camera an ninh giám sát', tips: '查监控 = Kiểm tra lại camera giám sát.' },
      { hanzi: '派出所', pinyin: 'pàichūsuǒ', hanViet: 'Phái xuất sở', meaning: 'Đồn công an khu vực', tips: 'Nơi đến trình báo mất giấy tờ hoặc ví tiền.' },
      { hanzi: '银行', pinyin: 'yínháng', hanViet: 'Ngân hàng', meaning: 'Ngân hàng', tips: 'Chữ 行 ở đây đọc là háng (nhà băng).' },
      { hanzi: '换钱', pinyin: 'huàn qián', hanViet: 'Hoán tiền', meaning: 'Đổi ngoại tệ', tips: 'Hoán (换 = trao đổi) + Tiền (钱).' },
      { hanzi: '人民币', pinyin: 'rénmínbì', hanViet: 'Nhân dân tệ', meaning: 'Đồng Nhân dân tệ (RMB)', tips: 'Đơn vị tiền tệ chính thức của Trung Quốc.' },
      { hanzi: '美元', pinyin: 'Měiyuán', hanViet: 'Mỹ nguyên', meaning: 'Đô la Mỹ (USD)', tips: 'Tiền Việt Nam đồng là 越南盾 (Yuènán dùn).' },
      { hanzi: '汇率', pinyin: 'huìlǜ', hanViet: 'Hối suất', meaning: 'Tỷ giá hối đoái', tips: '今天的汇率是多少？= Tỷ giá hôm nay bao nhiêu?' },
      { hanzi: '取款机', pinyin: 'qǔkuǎnjī', hanViet: 'Thủ khoản cơ', meaning: 'Cây rút tiền ATM', tips: 'Thủ (rút) + Khoản (tiền) + Cơ (máy).' },
      { hanzi: '冻结', pinyin: 'dòngjié', hanViet: 'Đống kết', meaning: 'Khóa thẻ (Đóng băng tài khoản)', tips: 'Gọi ngân hàng khóa thẻ ngay khi làm mất ví!' }
    ],
    sentences: [
      { hanzi: '请帮帮我，出事了！', pinyin: 'Qǐng bāngbang wǒ, chūshì le!', meaning: 'Xin hãy giúp tôi với, xảy ra chuyện rồi!', fillTarget: '帮帮', fillPinyin: 'bāngbang', context: 'Kêu gọi người xung quanh hỗ trợ khẩn cấp' },
      { hanzi: '救命啊！请快点叫警察！', pinyin: 'Jiùmìng a! Qǐng kuàidiǎn jiào jǐngchá!', meaning: 'Cứu với! Mau gọi cảnh sát đi!', fillTarget: '救命', fillPinyin: 'jiùmìng', context: 'Tình huống nguy hiểm cần ứng cứu ngay' },
      { hanzi: '我的钱包在地铁站丢了！', pinyin: 'Wǒ de qiánbāo zài dìtiězhàn diū le!', meaning: 'Ví tiền của tôi bị rơi mất ở ga tàu điện ngầm rồi!', fillTarget: '钱包', fillPinyin: 'qiánbāo', context: 'Trình báo mất ví tiền' },
      { hanzi: '不好了，我的手机不见了！', pinyin: 'Bù hǎo le, wǒ de shǒujī bújiàn le!', meaning: 'Nguy rồi, điện thoại của tôi biến mất rồi!', fillTarget: '手机', fillPinyin: 'shǒujī', context: 'Phát hiện mất điện thoại' },
      { hanzi: '大家别着急，我们慢慢找。', pinyin: 'Dàjiā bié zháojí, wǒmen mànmàn zhǎo.', meaning: 'Mọi người đừng cuống, chúng ta tìm từ từ.', fillTarget: '着急', fillPinyin: 'zháojí', context: 'Trấn an tinh thần giữ bình tĩnh' },
      { hanzi: '请立刻拨打110报警电话！', pinyin: 'Qǐng lìkè bōdǎ yāoyāolíng bàojǐng diànhuà!', meaning: 'Xin hãy bấm ngay số 110 gọi cảnh sát!', fillTarget: '报警', fillPinyin: 'bàojǐng', context: 'Nhắc số điện thoại cảnh sát Trung Quốc' },
      { hanzi: '有人晕倒了，快叫救护车120！', pinyin: 'Yǒurén yūndǎo le, kuài jiào jiùhùchē yāo’èrlíng!', meaning: 'Có người ngất xỉu rồi, mau gọi xe cấp cứu 120!', fillTarget: '救护车', fillPinyin: 'jiùhùchē', context: 'Gọi cấp cứu y tế khẩn cấp' },
      { hanzi: '跟我去派出所查一下监控吧。', pinyin: 'Gēn wǒ qù pàichūsuǒ chá yíxià jiānkòng ba.', meaning: 'Đi theo tôi tới đồn công an kiểm tra camera nhé.', fillTarget: '监控', fillPinyin: 'jiānkòng', context: 'Cảnh sát hỗ trợ trích xuất camera' },
      { hanzi: '请问最近的派出所在哪里？', pinyin: 'Qǐngwèn zuìjìn de pàichūsuǒ zài nǎlǐ?', meaning: 'Cho hỏi đồn công an gần nhất ở đâu ạ?', fillTarget: '派出所', fillPinyin: 'pàichūsuǒ', context: 'Tìm nơi trình báo mất hộ chiếu' },
      { hanzi: '太好了，护照终于找到了！', pinyin: 'Tài hǎo le, hùzhào zhōngyú zhǎodào le!', meaning: 'May quá, cuối cùng cũng tìm lại được hộ chiếu rồi!', fillTarget: '找到', fillPinyin: 'zhǎodào', context: 'Vui mừng khi nhận lại đồ bị mất' },
      { hanzi: '我想去银行把美元换成人民币。', pinyin: 'Wǒ xiǎng qù yínháng bǎ Měiyuán huàn chéng rénmínbì.', meaning: 'Tôi muốn ra ngân hàng đổi đô la Mỹ sang Nhân dân tệ.', fillTarget: '人民币', fillPinyin: 'rénmínbì', context: 'Đổi ngoại tệ tại ngân hàng' },
      { hanzi: '请问今天的汇率是多少？', pinyin: 'Qǐngwèn jīntiān de huìlǜ shì duōshao?', meaning: 'Xin hỏi tỷ giá hối đoái hôm nay là bao nhiêu?', fillTarget: '汇率', fillPinyin: 'huìlǜ', context: 'Hỏi tỷ giá trước khi đổi tiền' },
      { hanzi: '兑换外币需要带护照原件。', pinyin: 'Duìhuàn wàibì xūyào dài hùzhào yuánjiàn.', meaning: 'Đổi ngoại tệ cần phải mang theo hộ chiếu bản gốc.', fillTarget: '原件', fillPinyin: 'yuánjiàn', context: 'Nhân viên ngân hàng nêu quy định' },
      { hanzi: '这里换钱要收手续费吗？', pinyin: 'Zhèlǐ huàn qián yào shōu shǒuxùfèi ma?', meaning: 'Đổi tiền ở đây có mất phí dịch vụ không ạ?', fillTarget: '换钱', fillPinyin: 'huàn qián', context: 'Hỏi phí giao dịch đổi tiền' },
      { hanzi: '请问自动取款机在哪个位置？', pinyin: 'Qǐngwèn zìdòng qǔkuǎnjī zài nǎge wèizhì?', meaning: 'Cho hỏi máy rút tiền ATM ở chỗ nào ạ?', fillTarget: '取款机', fillPinyin: 'qǔkuǎnjī', context: 'Tìm cây ATM rút tiền mặt' },
      { hanzi: '银行卡丢了，请立刻帮我冻结！', pinyin: 'Yínhángkǎ diū le, qǐng lìkè bāng wǒ dòngjié!', meaning: 'Thẻ ngân hàng bị mất rồi, xin khóa thẻ ngay giúp tôi!', fillTarget: '冻结', fillPinyin: 'dòngjié', context: 'Gọi tổng đài khóa thẻ khẩn cấp' },
      { hanzi: '谢谢警察同志的热心帮忙！', pinyin: 'Xièxie jǐngchá tóngzhì de rèxīn bāngmáng!', meaning: 'Cảm ơn các anh cảnh sát đã nhiệt tình giúp đỡ!', fillTarget: '帮忙', fillPinyin: 'bāngmáng', context: 'Cảm ơn sau khi được giúp đỡ' },
      { hanzi: '出国在外一定要注意保管财物。', pinyin: 'Chūguó zàiwài yídìng yào zhùyì bǎoguǎn cáiwù.', meaning: 'Ra nước ngoài nhất định phải cẩn thận giữ gìn tài sản.', fillTarget: '财物', fillPinyin: 'cáiwù', context: 'Lời khuyên an toàn khi du lịch' }
    ],
    qas: [
      { questionHanzi: '先生别慌，你丢了什么东西？', questionPinyin: 'Xiānsheng bié huāng, nǐ diū le shénme dōngxi?', questionMeaning: 'Anh đừng hoảng, anh bị mất món đồ gì vậy?', answerHanzi: '我的背包丢了，里面有护照！', answerPinyin: 'Wǒ de bēibāo diū le, lǐmiàn yǒu hùzhào!', answerMeaning: 'Ba lô của tôi bị mất, bên trong có hộ chiếu!' },
      { questionHanzi: '大概是在什么时间丢的？', questionPinyin: 'Dàgài shì zài shénme shíjiān diū de?', questionMeaning: 'Khoảng thời gian nào thì bị mất vậy?', answerHanzi: '大约半小时前在地铁口附近。', answerPinyin: 'Dàyuē bàn xiǎoshí qián zài dìtiěkǒu fùjìn.', answerMeaning: 'Khoảng nửa tiếng trước ở gần cửa ga tàu điện.' },
      { questionHanzi: '我们需要怎么处理？', questionPinyin: 'Wǒmen xūyào zěnme chǔlǐ?', questionMeaning: 'Chúng tôi cần giải quyết thế nào ạ?', answerHanzi: '先留个电话，我们马上查监控。', answerPinyin: 'Xiān liú gè diànhuà, wǒmen mǎshàng chá jiānkòng.', answerMeaning: 'Để lại số điện thoại trước, chúng tôi tra camera ngay.' },
      { questionHanzi: '你好，我想兑换人民币！', questionPinyin: 'Nǐ hǎo, wǒ xiǎng duìhuàn rénmínbì!', questionMeaning: 'Xin chào, tôi muốn đổi sang Nhân dân tệ!', answerHanzi: '好的，请出示您的护照和现金。', answerPinyin: 'Hǎo de, qǐng chūshì nín de hùzhào hé xiànjīn.', answerMeaning: 'Vâng, vui lòng đưa hộ chiếu và tiền mặt của bạn.' },
      { questionHanzi: '请问今天美元对人民币汇率是多少？', questionPinyin: 'Qǐngwèn jīntiān Měiyuán duì rénmínbì huìlǜ shì duōshao?', questionMeaning: 'Cho hỏi hôm nay tỷ giá Đô la Mỹ sang Nhân dân tệ là bao nhiêu?', answerHanzi: '今天一美元换七点二人民币。', answerPinyin: 'Jīntiān yì Měiyuán huàn qī diǎn èr rénmínbì.', answerMeaning: 'Hôm nay 1 Đô la đổi được 7,2 Nhân dân tệ.' },
      { questionHanzi: '您想换多大的面额？', questionPinyin: 'Nín xiǎng huàn duō dà de miàn’é?', questionMeaning: 'Bạn muốn đổi tiền mệnh giá lớn hay nhỏ?', answerHanzi: '请给我几张一百和二十的零钱。', answerPinyin: 'Qǐng gěi wǒ jǐ zhāng yìbǎi hé èrshí de língqián.', answerMeaning: 'Cho tôi vài tờ 100 và ít tiền lẻ 20 tệ nhé.' },
      { questionHanzi: '如果捡到别人钱包怎么办？', questionPinyin: 'Rúguǒ jiǎndào biérén qiánbāo zěnme bàn?', questionMeaning: 'Nếu nhặt được ví tiền của người khác thì sao?', answerHanzi: '直接交给附近的警察叔叔！', answerPinyin: 'Zhíjiē jiāo gěi fùjìn de jǐngchá shūshu!', answerMeaning: 'Đưa trực tiếp cho chú cảnh sát gần đó!' },
      { questionHanzi: '真谢谢你们帮我找回手机！', questionPinyin: 'Zhēn xièxie nǐmen bāng wǒ zhǎohuí shǒujī!', questionMeaning: 'Thật sự cảm ơn các anh đã tìm lại điện thoại giúp tôi!', answerHanzi: '不客气，以后外出记得小心！', answerPinyin: 'Bú kèqi, yǐhòu wàichū jìde xiǎoxīn!', answerMeaning: 'Không có chi, sau này ra ngoài nhớ giữ cẩn thận nhé!' }
    ]
  }
];
