import { TopicBank } from './topicBankTypes';

export const TOPIC_BANK_18_TO_24: TopicBank[] = [
  // =========================================================================
  // ẢI 18: HỌC TẬP & LUYỆN TIẾNG TRUNG
  // =========================================================================
  {
    levelNumber: 18,
    topicTitle: 'Học tập & Luyện tiếng Trung',
    words: [
      { hanzi: '学习', pinyin: 'xuéxí', hanViet: 'Học tập', meaning: 'Học tập', tips: 'Học (学) + Tập (习 = luyện tập).' },
      { hanzi: '复习', pinyin: 'fùxí', hanViet: 'Phục tập', meaning: 'Ôn tập', tips: 'Ôn lại bài cũ để nhớ lâu.' },
      { hanzi: '预习', pinyin: 'yùxí', hanViet: 'Dự tập', meaning: 'Xem trước bài mới', tips: 'Dự (预 = trước) + Tập (习).' },
      { hanzi: '发音', pinyin: 'fāyīn', hanViet: 'Phát âm', meaning: 'Phát âm', tips: '你的发音很标准 = Phát âm của bạn rất chuẩn.' },
      { hanzi: '声调', pinyin: 'shēngdiào', hanViet: 'Thanh điệu', meaning: 'Thanh điệu (4 thanh)', tips: 'Chìa khóa để nói tiếng Trung người bản xứ hiểu ngay.' },
      { hanzi: '语法', pinyin: 'yǔfǎ', hanViet: 'Ngữ pháp', meaning: 'Ngữ pháp', tips: 'Ngữ (语 = ngôn ngữ) + Pháp (法 = quy tắc).' },
      { hanzi: '汉字', pinyin: 'Hànzì', hanViet: 'Hán tự', meaning: 'Chữ Hán', tips: '认汉字 = nhận mặt chữ Hán.' },
      { hanzi: '生词', pinyin: 'shēngcí', hanViet: 'Sinh từ', meaning: 'Từ mới', tips: '背生词 = học thuộc từ mới.' },
      { hanzi: '句子', pinyin: 'jùzi', hanViet: 'Cú tử', meaning: 'Câu văn, câu nói', tips: '造句 = đặt câu.' },
      { hanzi: '练习', pinyin: 'liànxí', hanViet: 'Luyện tập', meaning: 'Luyện tập, bài tập', tips: '多听多说多练习 = Nghe nhiều nói nhiều luyện nhiều.' },
      { hanzi: '听懂', pinyin: 'tīngdǒng', hanViet: 'Thính đổng', meaning: 'Nghe hiểu', tips: '听不懂 = nghe không hiểu (câu cực hay dùng!).' },
      { hanzi: '考试', pinyin: 'kǎoshì', hanViet: 'Khảo thí', meaning: 'Kỳ thi, thi cử', tips: '参加HSK考试 = tham gia thi HSK.' },
      { hanzi: '成绩', pinyin: 'chéngjì', hanViet: 'Thành tích', meaning: 'Điểm số, thành tích', tips: '成绩不错 = điểm số khá ổn.' },
      { hanzi: '进步', pinyin: 'jìnbù', hanViet: 'Tiến bộ', meaning: 'Tiến bộ', tips: '你进步真快 = Bạn tiến bộ nhanh thật đấy!' },
      { hanzi: '流利', pinyin: 'liúlì', hanViet: 'Lưu lợi', meaning: 'Lưu loát, trôi chảy', tips: '说得很流利 = nói rất trôi chảy.' },
      { hanzi: '翻译', pinyin: 'fānyì', hanViet: 'Phiên dịch', meaning: 'Dịch thuật, phiên dịch', tips: '这句话怎么翻译？= Câu này dịch thế nào?' },
      { hanzi: '词典', pinyin: 'cídiǎn', hanViet: 'Từ điển', meaning: 'Từ điển', tips: '查词典 = tra từ điển.' },
      { hanzi: '坚持', pinyin: 'jiānchí', hanViet: 'Kiên trì', meaning: 'Kiên trì, bền bỉ', tips: '坚持每天学 = Kiên trì học mỗi ngày.' }
    ],
    sentences: [
      { hanzi: '我学中文已经两个月了。', pinyin: 'Wǒ xué Zhōngwén yǐjīng liǎng gè yuè le.', meaning: 'Tôi học tiếng Trung được hai tháng rồi.', fillTarget: '中文', fillPinyin: 'Zhōngwén', context: 'Nói thời gian học tiếng Trung' },
      { hanzi: '请说慢一点，我没听懂。', pinyin: 'Qǐng shuō màn yìdiǎn, wǒ méi tīngdǒng.', meaning: 'Xin nói chậm một chút, tôi nghe chưa hiểu.', fillTarget: '听懂', fillPinyin: 'tīngdǒng', context: 'Nhờ người bản xứ nói chậm lại' },
      { hanzi: '中文的声调非常重要。', pinyin: 'Zhōngwén de shēngdiào fēicháng zhòngyào.', meaning: 'Thanh điệu trong tiếng Trung vô cùng quan trọng.', fillTarget: '声调', fillPinyin: 'shēngdiào', context: 'Kinh nghiệm học phát âm' },
      { hanzi: '你的发音越来越标准了！', pinyin: 'Nǐ de fāyīn yuèláiyuè biāozhǔn le!', meaning: 'Phát âm của bạn ngày càng chuẩn rồi đấy!', fillTarget: '发音', fillPinyin: 'fāyīn', context: 'Khen người học tiếng Trung' },
      { hanzi: '每天晚上我都会复习生词。', pinyin: 'Měitiān wǎnshang wǒ dōu huì fùxí shēngcí.', meaning: 'Tối nào tôi cũng ôn tập từ mới.', fillTarget: '复习', fillPinyin: 'fùxí', context: 'Duy trì thói quen ôn SRS' },
      { hanzi: '这个语法结构怎么用？', pinyin: 'Zhège yǔfǎ jiégòu zěnme yòng?', meaning: 'Cấu trúc ngữ pháp này dùng thế nào?', fillTarget: '语法', fillPinyin: 'yǔfǎ', context: 'Hỏi giáo viên hoặc bạn bè' },
      { hanzi: '汉字虽然难写，但很有意思。', pinyin: 'Hànzì suīrán nán xiě, dàn hěn yǒuyìsi.', meaning: 'Chữ Hán tuy khó viết nhưng rất thú vị.', fillTarget: '汉字', fillPinyin: 'Hànzì', context: 'Nhận xét về chữ Hán' },
      { hanzi: '上课之前最好先预习一下。', pinyin: 'Shàngkè zhīqián zuìhǎo xiān yùxí yíxià.', meaning: 'Trước khi vào học tốt nhất xem trước bài một chút.', fillTarget: '预习', fillPinyin: 'yùxí', context: 'Lời khuyên học tập' },
      { hanzi: '我想用这个词造一个句子。', pinyin: 'Wǒ xiǎng yòng zhège cí zào yígè jùzi.', meaning: 'Tôi muốn dùng từ này đặt một câu.', fillTarget: '句子', fillPinyin: 'jùzi', context: 'Luyện đặt câu' },
      { hanzi: '学语言最重要的是多练习开口说。', pinyin: 'Xué yǔyán zuì zhòngyào de shì duō liànxí kāikǒu shuō.', meaning: 'Học ngoại ngữ quan trọng nhất là luyện mở miệng nói nhiều.', fillTarget: '练习', fillPinyin: 'liànxí', context: 'Bí quyết giao tiếp nhanh' },
      { hanzi: '下个月我要参加三级考试。', pinyin: 'Xià gè yuè wǒ yào cānjiā sānjí kǎoshì.', meaning: 'Tháng sau tôi sẽ thi HSK cấp 3.', fillTarget: '考试', fillPinyin: 'kǎoshì', context: 'Mục tiêu thi chứng chỉ' },
      { hanzi: '这次考试的成绩出来了。', pinyin: 'Zhè cì kǎoshì de chéngjì chūlái le.', meaning: 'Điểm kỳ thi lần này có rồi.', fillTarget: '成绩', fillPinyin: 'chéngjì', context: 'Xem kết quả thi' },
      { hanzi: '只要坚持三个月，进步会很大。', pinyin: 'Zhǐyào jiānchí sān gè yuè, jìnbù huì hěn dà.', meaning: 'Chỉ cần kiên trì 3 tháng, tiến bộ sẽ rất lớn.', fillTarget: '坚持', fillPinyin: 'jiānchí', context: 'Tự động viên học 3 tháng' },
      { hanzi: '他的中文说得非常流利。', pinyin: 'Tā de Zhōngwén shuō de fēicháng liúlì.', meaning: 'Tiếng Trung của anh ấy nói rất lưu loát.', fillTarget: '流利', fillPinyin: 'liúlì', context: 'Khen khả năng nói' },
      { hanzi: '这句话用中文怎么翻译？', pinyin: 'Zhè jù huà yòng Zhōngwén zěnme fānyì?', meaning: 'Câu này dịch sang tiếng Trung thế nào?', fillTarget: '翻译', fillPinyin: 'fānyì', context: 'Hỏi cách diễn đạt tiếng Trung' },
      { hanzi: '遇到不认识的字就查词典。', pinyin: 'Yùdào bú rènshi de zì jiù chá cídiǎn.', meaning: 'Gặp chữ không biết thì tra từ điển.', fillTarget: '词典', fillPinyin: 'cídiǎn', context: 'Cách tự tra cứu' },
      { hanzi: '最近你的口语进步太快了！', pinyin: 'Zuìjìn nǐ de kǒuyǔ jìnbù tài kuài le!', meaning: 'Dạo này khẩu ngữ của bạn tiến bộ nhanh quá!', fillTarget: '进步', fillPinyin: 'jìnbù', context: 'Động viên bạn học' },
      { hanzi: '我喜欢一边看电影一边学习。', pinyin: 'Wǒ xǐhuan yìbiān kàn diànyǐng yìbiān xuéxí.', meaning: 'Tôi thích vừa xem phim vừa học.', fillTarget: '学习', fillPinyin: 'xuéxí', context: 'Chia sẻ phương pháp học' }
    ],
    qas: [
      { questionHanzi: '你学中文多长时间了？', questionPinyin: 'Nǐ xué Zhōngwén duō cháng shíjiān le?', questionMeaning: 'Bạn học tiếng Trung bao lâu rồi?', answerHanzi: '我才学了三个月。', answerPinyin: 'Wǒ cái xué le sān gè yuè.', answerMeaning: 'Tôi mới học được 3 tháng thôi.' },
      { questionHanzi: '刚才我说的话你听懂了吗？', questionPinyin: 'Gāngcái wǒ shuō de huà nǐ tīngdǒng le ma?', questionMeaning: 'Câu tôi vừa nói bạn nghe hiểu không?', answerHanzi: '听懂了一大半，能再说一遍吗？', answerPinyin: 'Tīngdǒng le yídàbàn, néng zài shuō yíbiàn ma?', answerMeaning: 'Hiểu được quá nửa rồi, bạn nói lại lần nữa được không?' },
      { questionHanzi: '你觉得中文最难的是什么？', questionPinyin: 'Nǐ juéde Zhōngwén zuì nán de shì shénme?', questionMeaning: 'Bạn thấy tiếng Trung khó nhất là gì?', answerHanzi: '我觉得声调和汉字比较难。', answerPinyin: 'Wǒ juéde shēngdiào hé Hànzì bǐjiào nán.', answerMeaning: 'Tôi thấy thanh điệu và chữ Hán khá khó.' },
      { questionHanzi: '你怎么提高口语的？', questionPinyin: 'Nǐ zěnme tígāo kǒuyǔ de?', questionMeaning: 'Bạn cải thiện kỹ năng nói bằng cách nào?', answerHanzi: '每天坚持跟读和练习对话。', answerPinyin: 'Měitiān jiānchí gēndú hé liànxí duìhuà.', answerMeaning: 'Mỗi ngày kiên trì đọc đuổi và luyện hội thoại.' },
      { questionHanzi: '你准备考HSK几级？', questionPinyin: 'Nǐ zhǔnbèi kǎo HSK jǐ jí?', questionMeaning: 'Bạn định thi HSK mấy?', answerHanzi: '我打算先考HSK三级。', answerPinyin: 'Wǒ dǎsuàn xiān kǎo HSK sānjí.', answerMeaning: 'Tôi định thi HSK 3 trước.' },
      { questionHanzi: '这个生词是什么意思？', questionPinyin: 'Zhège shēngcí shì shénme yìsi?', questionMeaning: 'Từ mới này có nghĩa là gì?', answerHanzi: '等一下，我查一下词典。', answerPinyin: 'Děng yíxià, wǒ chá yíxià cídiǎn.', answerMeaning: 'Đợi chút, để tôi tra từ điển.' },
      { questionHanzi: '你的中文说得真流利！', questionPinyin: 'Nǐ de Zhōngwén shuō de zhēn liúlì!', questionMeaning: 'Tiếng Trung của bạn nói trôi chảy thật!', answerHanzi: '哪里哪里，还需要多练习。', answerPinyin: 'Nǎli nǎli, hái xūyào duō liànxí.', answerMeaning: 'Đâu có đâu, tôi vẫn cần luyện thêm nhiều.' },
      { questionHanzi: '今天复习完生词了吗？', questionPinyin: 'Jīntiān fùxí wán shēngcí le ma?', questionMeaning: 'Hôm nay đã ôn xong từ mới chưa?', answerHanzi: '复习完了，全部都记住了！', answerPinyin: 'Fùxí wán le, quánbù dōu jìzhù le!', answerMeaning: 'Ôn xong rồi, nhớ hết toàn bộ luôn!' }
    ]
  },

  // =========================================================================
  // ẢI 19: NHÀ CỬA, THUÊ PHÒNG & SỬA CHỮA
  // =========================================================================
  {
    levelNumber: 19,
    topicTitle: 'Nhà cửa, Thuê phòng & Sửa chữa',
    words: [
      { hanzi: '租房', pinyin: 'zūfáng', hanViet: 'Tô phòng', meaning: 'Thuê nhà, thuê phòng', tips: '房东 (fángdōng) là chủ nhà.' },
      { hanzi: '房租', pinyin: 'fángzū', hanViet: 'Phòng tô', meaning: 'Tiền thuê nhà', tips: '交房租 = đóng tiền nhà.' },
      { hanzi: '押金', pinyin: 'yājīn', hanViet: 'Áp kim', meaning: 'Tiền đặt cọc', tips: '退押金 = hoàn tiền cọc.' },
      { hanzi: '房东', pinyin: 'fángdōng', hanViet: 'Phòng đông', meaning: 'Chủ nhà cho thuê', tips: 'Liên hệ chủ nhà khi cần sửa đồ.' },
      { hanzi: '客厅', pinyin: 'kètīng', hanViet: 'Khách sảnh', meaning: 'Phòng khách', tips: 'Khách (客) + Sảnh (厅).' },
      { hanzi: '卧室', pinyin: 'wòshì', hanViet: 'Ngọa thất', meaning: 'Phòng ngủ', tips: '一室一厅 = 1 phòng ngủ 1 phòng khách.' },
      { hanzi: '厨房', pinyin: 'chúfáng', hanViet: 'Trù phòng', meaning: 'Nhà bếp', tips: '可以在厨房做饭吗？= Có được nấu ăn trong bếp không?' },
      { hanzi: '洗手间', pinyin: 'xǐshǒujiān', hanViet: 'Tẩy thủ gian', meaning: 'Nhà vệ sinh', tips: 'Cách nói lịch sự (ngoài ra còn dùng 卫生间).' },
      { hanzi: '阳台', pinyin: 'yángtái', hanViet: 'Dương đài', meaning: 'Ban công', tips: 'Nơi đón ánh nắng (阳) để phơi đồ.' },
      { hanzi: '空调', pinyin: 'kōngtiáo', hanViet: 'Không điều', meaning: 'Máy lạnh, điều hòa', tips: '开空调 = bật điều hòa, 关空调 = tắt điều hòa.' },
      { hanzi: '冰箱', pinyin: 'bīngxiāng', hanViet: 'Băng tương', meaning: 'Tủ lạnh', tips: 'Băng (冰 = đá) + Tương (箱 = thùng/hộp).' },
      { hanzi: '家具', pinyin: 'jiājù', hanViet: 'Gia cụ', meaning: 'Đồ nội thất', tips: '家具齐全 = đầy đủ nội thất.' },
      { hanzi: '水电费', pinyin: 'shuǐdiànfèi', hanViet: 'Thủy điện phí', meaning: 'Tiền điện nước', tips: '包水电费吗？= Có bao điện nước không?' },
      { hanzi: '坏了', pinyin: 'huài le', hanViet: 'Hoại liễu', meaning: 'Bị hỏng rồi', tips: '空调坏了 = Điều hòa hỏng rồi.' },
      { hanzi: '修理', pinyin: 'xiūlǐ', hanViet: 'Tu lý', meaning: 'Sửa chữa', tips: '请师傅来修理 = Gọi thợ đến sửa.' },
      { hanzi: '安静', pinyin: 'ānjìng', hanViet: 'An tĩnh', meaning: 'Yên tĩnh', tips: '小区很安静 = Khu chung cư rất yên tĩnh.' },
      { hanzi: '搬家', pinyin: 'bānjiā', hanViet: 'Ban gia', meaning: 'Chuyển nhà', tips: '下周我要搬家 = Tuần sau tôi chuyển nhà.' },
      { hanzi: '邻居', pinyin: 'línjū', hanViet: 'Lân cư', meaning: 'Hàng xóm', tips: 'Lân (邻 = gần) + Cư (居 = ở).' }
    ],
    sentences: [
      { hanzi: '我想在地铁站附近租房。', pinyin: 'Wǒ xiǎng zài dìtiězhàn fùjìn zūfáng.', meaning: 'Tôi muốn thuê phòng gần ga tàu điện ngầm.', fillTarget: '租房', fillPinyin: 'zūfáng', context: 'Tìm phòng cho thuê' },
      { hanzi: '这套房子一个月房租多少钱？', pinyin: 'Zhè tào fángzi yígè yuè fángzū duōshao qián?', meaning: 'Căn hộ này tiền thuê một tháng bao nhiêu?', fillTarget: '房租', fillPinyin: 'fángzū', context: 'Hỏi giá thuê nhà' },
      { hanzi: '需要交几个月的押金？', pinyin: 'Xūyào jiāo jǐ gè yuè de yājīn?', meaning: 'Cần đóng tiền cọc mấy tháng?', fillTarget: '押金', fillPinyin: 'yājīn', context: 'Hỏi tiền đặt cọc' },
      { hanzi: '房租包水电费和网费吗？', pinyin: 'Fángzū bāo shuǐdiànfèi hé wǎngfèi ma?', meaning: 'Tiền nhà có bao điện nước và mạng không?', fillTarget: '水电费', fillPinyin: 'shuǐdiànfèi', context: 'Hỏi chi phí phát sinh' },
      { hanzi: '房间里家具和家电都齐全。', pinyin: 'Fángjiān lǐ jiājù hé jiādiàn dōu qíquán.', meaning: 'Trong phòng nội thất và đồ điện đều đầy đủ.', fillTarget: '家具', fillPinyin: 'jiājù', context: 'Mô tả tiện nghi phòng' },
      { hanzi: '客厅很宽敞，还有一个大阳台。', pinyin: 'Kètīng hěn kuānchǎng, hái yǒu yígè dà yángtái.', meaning: 'Phòng khách rất rộng rãi, lại có ban công lớn.', fillTarget: '阳台', fillPinyin: 'yángtái', context: 'Xem nhà thực tế' },
      { hanzi: '卧室朝南，阳光非常好。', pinyin: 'Wòshì cháonán, yángguāng fēicháng hǎo.', meaning: 'Phòng ngủ hướng Nam, ánh nắng rất tốt.', fillTarget: '卧室', fillPinyin: 'wòshì', context: 'Đánh giá hướng nhà' },
      { hanzi: '厨房可以做饭，里面有冰箱。', pinyin: 'Chúfáng kěyǐ zuòfàn, lǐmiàn yǒu bīngxiāng.', meaning: 'Bếp có thể nấu ăn, bên trong có tủ lạnh.', fillTarget: '冰箱', fillPinyin: 'bīngxiāng', context: 'Kiểm tra khu bếp' },
      { hanzi: '房东您好，卧室的空调坏了。', pinyin: 'Fángdōng nín hǎo, wòshì de kōngtiáo huài le.', meaning: 'Chào chủ nhà, điều hòa phòng ngủ bị hỏng rồi.', fillTarget: '坏了', fillPinyin: 'huài le', context: 'Báo hỏng đồ cho chủ nhà' },
      { hanzi: '麻烦找师傅明天来修理一下。', pinyin: 'Máfan zhǎo shīfu míngtiān lái xiūlǐ yíxià.', meaning: 'Phiền gọi thợ ngày mai qua sửa một chút nhé.', fillTarget: '修理', fillPinyin: 'xiūlǐ', context: 'Yêu cầu sửa chữa' },
      { hanzi: '洗手间的水龙头有点漏水。', pinyin: 'Xǐshǒujiān de shuǐlóngtóu yǒudiǎn lòushuǐ.', meaning: 'Vòi nước trong nhà vệ sinh hơi bị rỉ nước.', fillTarget: '洗手间', fillPinyin: 'xǐshǒujiān', context: 'Báo lỗi vòi nước' },
      { hanzi: '这个小区环境很好，非常安静。', pinyin: 'Zhège xiǎoqū huánjìng hěn hǎo, fēicháng ānjìng.', meaning: 'Khu dân cư này môi trường tốt, rất yên tĩnh.', fillTarget: '安静', fillPinyin: 'ānjìng', context: 'Nhận xét môi trường sống' },
      { hanzi: '我下个周末准备搬家。', pinyin: 'Wǒ xià gè zhōumò zhǔnbèi bānjiā.', meaning: 'Cuối tuần sau tôi định chuyển nhà.', fillTarget: '搬家', fillPinyin: 'bānjiā', context: 'Báo tin chuyển nhà' },
      { hanzi: '我的邻居都很热情友好。', pinyin: 'Wǒ de línjū dōu hěn rèqíng yǒuhǎo.', meaning: 'Hàng xóm của tôi đều rất nhiệt tình thân thiện.', fillTarget: '邻居', fillPinyin: 'línjū', context: 'Kể về hàng xóm' },
      { hanzi: '房间太热了，把空调打开吧。', pinyin: 'Fángjiān tài rè le, bǎ kōngtiáo dǎkāi ba.', meaning: 'Phòng nóng quá, bật điều hòa lên đi.', fillTarget: '空调', fillPinyin: 'kōngtiáo', context: 'Sinh hoạt trong nhà' },
      { hanzi: '房东人很好，从来不乱涨价。', pinyin: 'Fángdōng rén hěn hǎo, cónglái bú luàn zhǎngjià.', meaning: 'Chủ nhà rất tốt bụng, không bao giờ tăng giá bừa bãi.', fillTarget: '房东', fillPinyin: 'fángdōng', context: 'Khen chủ nhà' },
      { hanzi: '客厅的灯光很温馨。', pinyin: 'Kètīng de dēngguāng hěn wēnxīn.', meaning: 'Ánh đèn phòng khách rất ấm cúng.', fillTarget: '客厅', fillPinyin: 'kètīng', context: 'Khen trang trí nhà' },
      { hanzi: '退房的时候房东把押金全退给我了。', pinyin: 'Tuìfáng de shíhou fángdōng bǎ yājīn quán tuì gěi wǒ le.', meaning: 'Lúc trả phòng chủ nhà đã hoàn lại toàn bộ tiền cọc.', fillTarget: '厨房', fillPinyin: 'chúfáng', context: 'Hoàn tất thủ tục thuê nhà' }
    ].map((s, idx) => idx === 17 ? { ...s, fillTarget: '退房', fillPinyin: 'tuìfáng' } : s),
    qas: [
      { questionHanzi: '这套房子房租多少？', questionPinyin: 'Zhè tào fángzi fángzū duōshao?', questionMeaning: 'Căn này tiền thuê bao nhiêu?', answerHanzi: '一个月三千块，押一付三。', answerPinyin: 'Yígè yuè sānqiān kuài, yā yī fù sān.', answerMeaning: '3000 tệ một tháng, cọc 1 đóng 3.' },
      { questionHanzi: '房子离地铁站近吗？', questionPinyin: 'Fángzi lí dìtiězhàn jìn ma?', questionMeaning: 'Nhà có gần ga tàu điện không?', answerHanzi: '很近，走路只要五分钟。', answerPinyin: 'Hěn jìn, zǒulù zhǐyào wǔ fēnzhōng.', answerMeaning: 'Rất gần, đi bộ chỉ mất 5 phút.' },
      { questionHanzi: '房租包含水电费吗？', questionPinyin: 'Fángzū bāohán shuǐdiànfèi ma?', questionMeaning: 'Tiền nhà có gồm điện nước không?', answerHanzi: '不包含，水电费按月自己交。', answerPinyin: 'Bù bāohán, shuǐdiànfèi àn yuè zìjǐ jiāo.', answerMeaning: 'Không bao gồm, điện nước tự đóng theo tháng.' },
      { questionHanzi: '房间里有什么家具？', questionPinyin: 'Fángjiān lǐ yǒu shénme jiājù?', questionMeaning: 'Trong phòng có nội thất gì?', answerHanzi: '床、空调、冰箱和洗衣机都有。', answerPinyin: 'Chuáng, kōngtiáo, bīngxiāng hé xǐyījī dōu yǒu.', answerMeaning: 'Giường, điều hòa, tủ lạnh và máy giặt đều có đủ.' },
      { questionHanzi: '空调坏了怎么办？', questionPinyin: 'Kōngtiáo huài le zěnme bàn?', questionMeaning: 'Điều hòa hỏng rồi làm sao bây giờ?', answerHanzi: '我马上联系房东找人修理。', answerPinyin: 'Wǒ mǎshàng liánxì fángdōng zhǎo rén xiūlǐ.', answerMeaning: 'Tôi liên hệ chủ nhà gọi thợ sửa ngay.' },
      { questionHanzi: '附近安静吗？', questionPinyin: 'Fùjìn ānjìng ma?', questionMeaning: 'Xung quanh có yên tĩnh không?', answerHanzi: '非常安静，晚上睡得很好。', answerPinyin: 'Fēicháng ānjìng, wǎnshang shuì de hěn hǎo.', answerMeaning: 'Rất yên tĩnh, buổi tối ngủ ngon lắm.' },
      { questionHanzi: '你什么时候搬家？', questionPinyin: 'Nǐ shénme shíhou bānjiā?', questionMeaning: 'Khi nào bạn chuyển nhà?', answerHanzi: '这个星期天上午搬家。', answerPinyin: 'Zhège xīngqītiān shàngwǔ bānjiā.', answerMeaning: 'Sáng Chủ nhật tuần này chuyển nhà.' },
      { questionHanzi: '需要我帮忙搬家吗？', questionPinyin: 'Xūyào wǒ bāngmáng bānjiā ma?', questionMeaning: 'Có cần tôi phụ chuyển nhà không?', answerHanzi: '不用麻烦啦，我叫了搬家公司。', answerPinyin: 'Búyòng máfan la, wǒ jiào le bānjiā gōngsī.', answerMeaning: 'Không cần phiền đâu, tôi gọi công ty chuyển nhà rồi.' }
    ]
  },

  // =========================================================================
  // ẢI 20: CẢM XÚC, TÍNH CÁCH & KHEN NGỢI
  // =========================================================================
  {
    levelNumber: 20,
    topicTitle: 'Cảm xúc, Tính cách & Khen ngợi',
    words: [
      { hanzi: '开心', pinyin: 'kāixīn', hanViet: 'Khai tâm', meaning: 'Vui vẻ, phấn khởi', tips: 'Mở lòng (开心) = rất vui.' },
      { hanzi: '难过', pinyin: 'nánguò', hanViet: 'Nan quá', meaning: 'Buồn bã, đau lòng', tips: 'Khó vượt qua trong lòng = buồn.' },
      { hanzi: '生气', pinyin: 'shēngqì', hanViet: 'Sinh khí', meaning: 'Tức giận, giận dỗi', tips: '别生气了 = Đừng giận nữa nhé.' },
      { hanzi: '紧张', pinyin: 'jǐnzhāng', hanViet: 'Khẩn trương', meaning: 'Hồi hộp, căng thẳng', tips: '面试前有点紧张 = Trước phỏng vấn hơi hồi hộp.' },
      { hanzi: '担心', pinyin: 'dānxīn', hanViet: 'Đam tâm', meaning: 'Lo lắng', tips: '别担心 = Đừng lo lắng.' },
      { hanzi: '放心', pinyin: 'fàngxīn', hanViet: 'Phóng tâm', meaning: 'Yên tâm', tips: 'Đặt lòng xuống (放心) = yên tâm nhé!' },
      { hanzi: '感动', pinyin: 'gǎndòng', hanViet: 'Cảm động', meaning: 'Cảm động', tips: '我很感动 = Tôi rất cảm động.' },
      { hanzi: '无聊', pinyin: 'wúliáo', hanViet: 'Vô liêu', meaning: 'Nhàm chán, chán nản', tips: 'Dùng cho phim chán hoặc lúc rảnh không có gì làm.' },
      { hanzi: '热情', pinyin: 'rèqíng', hanViet: 'Nhiệt tình', meaning: 'Nhiệt tình, niềm nở', tips: 'Nhiệt (热) + Tình (情).' },
      { hanzi: '幽默', pinyin: 'yōumò', hanViet: 'Ưu mặc', meaning: 'Hài hước', tips: 'Phiên âm từ "Humor" trong tiếng Anh.' },
      { hanzi: '聪明', pinyin: 'cōngming', hanViet: 'Thông minh', meaning: 'Thông minh', tips: 'Âm Hán Việt gần giống tiếng Việt.' },
      { hanzi: '认真', pinyin: 'rènzhēn', hanViet: 'Nhận chân', meaning: 'Nghiêm túc, chăm chỉ', tips: '工作很认真 = làm việc rất nghiêm túc.' },
      { hanzi: '耐心', pinyin: 'nàixīn', hanViet: 'Nại tâm', meaning: 'Kiên nhẫn', tips: '老师非常有耐心 = Cô giáo rất kiên nhẫn.' },
      { hanzi: '温柔', pinyin: 'wēnróu', hanViet: 'Ôn nhu', meaning: 'Dịu dàng, nhẹ nhàng', tips: 'Từ khen cực đẹp dành cho tính cách.' },
      { hanzi: '厉害', pinyin: 'lìhai', hanViet: 'Lợi hại', meaning: 'Giỏi quá, đỉnh quá, lợi hại', tips: '你真厉害！= Bạn đỉnh/giỏi thật đấy!' },
      { hanzi: '自信', pinyin: 'zìxìn', hanViet: 'Tự tín', meaning: 'Tự tin', tips: 'Tự (自) + Tín (信 = tin tưởng).' },
      { hanzi: '压力', pinyin: 'yālì', hanViet: 'Áp lực', meaning: 'Áp lực', tips: '工作压力大 = áp lực công việc lớn.' },
      { hanzi: '鼓励', pinyin: 'gǔlì', hanViet: 'Cổ lệ', meaning: 'Động viên, khích lệ', tips: '谢谢你的鼓励 = Cảm ơn lời động viên của bạn.' }
    ],
    sentences: [
      { hanzi: '今天见到你我真的非常开心！', pinyin: 'Jīntiān jiàndào nǐ wǒ zhēn de fēicháng kāixīn!', meaning: 'Hôm nay gặp bạn tôi thực sự rất vui!', fillTarget: '开心', fillPinyin: 'kāixīn', context: 'Bày tỏ niềm vui khi gặp mặt' },
      { hanzi: '别难过了，事情总会好起来的。', pinyin: 'Bié nánguò le, shìqing zǒng huì hǎo qǐlái de.', meaning: 'Đừng buồn nữa, mọi chuyện rồi sẽ tốt lên thôi.', fillTarget: '难过', fillPinyin: 'nánguò', context: 'An ủi bạn đang buồn' },
      { hanzi: '我不是故意的，你别生气了。', pinyin: 'Wǒ bú shì gùyì de, nǐ bié shēngqì le.', meaning: 'Tôi không cố ý đâu, bạn đừng giận nữa nhé.', fillTarget: '生气', fillPinyin: 'shēngqì', context: 'Xin lỗi làm hòa' },
      { hanzi: '第一次和中国人聊天有点紧张。', pinyin: 'Dì yī cì hé Zhōngguó rén liáotiān yǒudiǎn jǐnzhāng.', meaning: 'Lần đầu trò chuyện với người Trung hơi hồi hộp.', fillTarget: '紧张', fillPinyin: 'jǐnzhāng', context: 'Chia sẻ cảm giác lúc mới nói chuyện' },
      { hanzi: '放心吧，这件事交给我处理。', pinyin: 'Fàngxīn ba, zhè jiàn shì jiāo gěi wǒ chǔlǐ.', meaning: 'Yên tâm đi, chuyện này cứ giao cho tôi lo.', fillTarget: '放心', fillPinyin: 'fàngxīn', context: 'Trấn an đồng nghiệp/bạn bè' },
      { hanzi: '别担心，你准备得很充分。', pinyin: 'Bié dānxīn, nǐ zhǔnbèi de hěn chōngfèn.', meaning: 'Đừng lo lắng, bạn chuẩn bị rất kỹ rồi.', fillTarget: '担心', fillPinyin: 'dānxīn', context: 'Động viên trước buổi thi/họp' },
      { hanzi: '谢谢你一直帮我，我很感动。', pinyin: 'Xièxie nǐ yìzhí bāng wǒ, wǒ hěn gǎndòng.', meaning: 'Cảm ơn bạn luôn giúp tôi, tôi rất cảm động.', fillTarget: '感动', fillPinyin: 'gǎndòng', context: 'Bày tỏ lòng biết ơn sâu sắc' },
      { hanzi: '一个人待在家里觉得有点无聊。', pinyin: 'Yígè rén dāi zài jiālǐ juéde yǒudiǎn wúliáo.', meaning: 'Ở nhà một mình thấy hơi chán.', fillTarget: '无聊', fillPinyin: 'wúliáo', context: 'Nhắn tin rủ bạn đi chơi' },
      { hanzi: '你三个月就能交流了，太厉害了！', pinyin: 'Nǐ sān gè yuè jiù néng jiāoliú le, tài lìhai le!', meaning: 'Bạn học 3 tháng đã giao tiếp được rồi, đỉnh quá!', fillTarget: '厉害', fillPinyin: 'lìhai', context: 'Khen ngợi chân thành' },
      { hanzi: '她性格很温柔，大家都喜欢她。', pinyin: 'Tā xìnggé hěn wēnróu, dàjiā dōu xǐhuan tā.', meaning: 'Tính cô ấy rất dịu dàng, ai cũng quý.', fillTarget: '温柔', fillPinyin: 'wēnróu', context: 'Nhận xét tính cách bạn bè' },
      { hanzi: '他说话特别幽默，总能逗大家笑。', pinyin: 'Tā shuōhuà tèbié yōumò, zǒng néng dòu dàjiā xiào.', meaning: 'Anh ấy nói chuyện rất hài hước, lúc nào cũng làm mọi người cười.', fillTarget: '幽默', fillPinyin: 'yōumò', context: 'Khen khiếu hài hước' },
      { hanzi: '这位同事工作非常认真负责。', pinyin: 'Zhè wèi tóngshì gōngzuò fēicháng rènzhēn fùzé.', meaning: 'Đồng nghiệp này làm việc cực kỳ nghiêm túc và có trách nhiệm.', fillTarget: '认真', fillPinyin: 'rènzhēn', context: 'Nhận xét nơi công sở' },
      { hanzi: '说话的时候要自信一点！', pinyin: 'Shuōhuà de shíhou yào zìxìn yìdiǎn!', meaning: 'Lúc nói chuyện hãy tự tin lên một chút!', fillTarget: '自信', fillPinyin: 'zìxìn', context: 'Khích lệ khi giao tiếp ngoại ngữ' },
      { hanzi: '最近压力有点大，想出去散散心。', pinyin: 'Zuìjìn yālì yǒudiǎn dà, xiǎng chūqù sànsanxīn.', meaning: 'Dạo này áp lực hơi lớn, muốn đi đâu đó khuây khỏa.', fillTarget: '压力', fillPinyin: 'yālì', context: 'Tâm sự với bạn thân' },
      { hanzi: '非常感谢你的鼓励和支持！', pinyin: 'Fēicháng gǎnxiè nǐ de gǔlì hé zhīchí!', meaning: 'Vô cùng cảm ơn sự động viên và ủng hộ của bạn!', fillTarget: '鼓励', fillPinyin: 'gǔlì', context: 'Cảm ơn lời khích lệ' },
      { hanzi: '越南人非常热情好客。', pinyin: 'Yuènán rén fēicháng rèqíng hàokè.', meaning: 'Người Việt Nam rất nhiệt tình hiếu khách.', fillTarget: '热情', fillPinyin: 'rèqíng', context: 'Giới thiệu văn hóa' },
      { hanzi: '谢谢你这么有耐心地教我。', pinyin: 'Xièxie nǐ zhème yǒu nàixīn de jiāo wǒ.', meaning: 'Cảm ơn bạn đã kiên nhẫn chỉ dạy tôi như vậy.', fillTarget: '耐心', fillPinyin: 'nàixīn', context: 'Cảm ơn người hướng dẫn' },
      { hanzi: '这个孩子真聪明，一学就会。', pinyin: 'Zhège háizi zhēn cōngming, yì xué jiù huì.', meaning: 'Đứa bé này thông minh thật, học một lần là biết ngay.', fillTarget: '聪明', fillPinyin: 'cōngming', context: 'Khen sự nhanh nhẹn' }
    ],
    qas: [
      { questionHanzi: '你今天心情怎么样？', questionPinyin: 'Nǐ jīntiān xīnqíng zěnmeyàng?', questionMeaning: 'Hôm nay tâm trạng bạn thế nào?', answerHanzi: '特别开心，因为完成了大项目！', answerPinyin: 'Tèbié kāixīn, yīnwèi wánchéng le dà xiàngmù!', answerMeaning: 'Cực kỳ vui, vì vừa xong dự án lớn!' },
      { questionHanzi: '你看起来有点紧张，怎么了？', questionPinyin: 'Nǐ kàn qǐlái yǒudiǎn jǐnzhāng, zěnme le?', questionMeaning: 'Trông bạn hơi hồi hộp, sao thế?', answerHanzi: '等会儿要面试，有点担心。', answerPinyin: 'Děnghuìr yào miànshì, yǒudiǎn dānxīn.', answerMeaning: 'Lát nữa phải phỏng vấn, hơi lo lắng.' },
      { questionHanzi: '这件事能按时完成吗？', questionPinyin: 'Zhè jiàn shì néng ànshí wánchéng ma?', questionMeaning: 'Việc này có xong đúng hạn được không?', answerHanzi: '你放心，肯定没问题！', answerPinyin: 'Nǐ fàngxīn, kěndìng méi wèntí!', answerMeaning: 'Bạn yên tâm, chắc chắn không vấn đề gì!' },
      { questionHanzi: '你觉得你的新同事怎么样？', questionPinyin: 'Nǐ juéde nǐ de xīn tóngshì zěnmeyàng?', questionMeaning: 'Bạn thấy đồng nghiệp mới thế nào?', answerHanzi: '她又热情又认真，很好相处。', answerPinyin: 'Tā yòu rèqíng yòu rènzhēn, hěn hǎo xiāngchǔ.', answerMeaning: 'Cô ấy vừa nhiệt tình vừa nghiêm túc, rất dễ gần.' },
      { questionHanzi: '你还在生我的气吗？', questionPinyin: 'Nǐ hái zài shēng wǒ de qì ma?', questionMeaning: 'Bạn vẫn còn giận mình à?', answerHanzi: '早就没生气了，别想太多。', answerPinyin: 'Zǎo jiù méi shēngqì le, bié xiǎng tài duō.', answerMeaning: 'Hết giận từ lâu rồi, đừng nghĩ nhiều quá.' },
      { questionHanzi: '压力大的时候你一般做什么？', questionPinyin: 'Yālì dà de shíhou nǐ yìbān zuò shénme?', questionMeaning: 'Khi áp lực lớn bạn thường làm gì?', answerHanzi: '我会去跑步或者听音乐放松。', answerPinyin: 'Wǒ huì qù pǎobù huòzhě tīng yīnyuè fàngsōng.', answerMeaning: 'Tôi sẽ đi chạy bộ hoặc nghe nhạc thư giãn.' },
      { questionHanzi: '你的中文怎么学得这么好？', questionPinyin: 'Nǐ de Zhōngwén zěnme xué de zhème hǎo?', questionMeaning: 'Sao bạn học tiếng Trung giỏi thế?', answerHanzi: '多亏了朋友们的鼓励和帮助。', answerPinyin: 'Duōkuī le péngyoumen de gǔlì hé bāngzhù.', answerMeaning: 'Nhờ sự động viên và giúp đỡ của bạn bè đấy.' },
      { questionHanzi: '周末在家无聊吗？', questionPinyin: 'Zhōumò zài jiā wúliáo ma?', questionMeaning: 'Cuối tuần ở nhà có chán không?', answerHanzi: '不无聊，我看了一部很好看的电影。', answerPinyin: 'Bù wúliáo, wǒ kàn le yí bù hěn hǎokàn de diànyǐng.', answerMeaning: 'Không chán đâu, tôi xem một bộ phim rất hay.' }
    ]
  },

  // =========================================================================
  // ẢI 21: THỂ THAO, SỨC KHỎE & LỐI SỐNG
  // =========================================================================
  {
    levelNumber: 21,
    topicTitle: 'Thể thao, Sức khỏe & Lối sống',
    words: [
      { hanzi: '运动', pinyin: 'yùndòng', hanViet: 'Vận động', meaning: 'Thể thao, vận động', tips: '做运动 = tập thể dục.' },
      { hanzi: '健身', pinyin: 'jiànshēn', hanViet: 'Kiện thân', meaning: 'Tập gym, rèn luyện cơ thể', tips: '健身房 = phòng tập gym.' },
      { hanzi: '跑步', pinyin: 'pǎobù', hanViet: 'Bào bộ', meaning: 'Chạy bộ', tips: '晨跑 = chạy bộ buổi sáng.' },
      { hanzi: '游泳', pinyin: 'yóuyǒng', hanViet: 'Du vịnh', meaning: 'Bơi lội', tips: 'Cả hai chữ đều có bộ Thủy (氵).' },
      { hanzi: '羽毛球', pinyin: 'yǔmáoqiú', hanViet: 'Vũ mao cầu', meaning: 'Cầu lông', tips: '打羽毛球 = đánh cầu lông (môn cực phổ biến ở cả VN & TQ).' },
      { hanzi: '足球', pinyin: 'zúqiú', hanViet: 'Túc cầu', meaning: 'Bóng đá', tips: '踢足球 = đá bóng (chú ý động từ 踢 = đá).' },
      { hanzi: '篮球', pinyin: 'lánqiú', hanViet: 'Lam cầu', meaning: 'Bóng rổ', tips: '打篮球 = chơi bóng rổ (dùng tay thì dùng 打).' },
      { hanzi: '减肥', pinyin: 'jiǎnféi', hanViet: 'Giảm phì', meaning: 'Giảm cân', tips: 'Tôi đang giảm cân: 我在减肥.' },
      { hanzi: '健康', pinyin: 'jiànkāng', hanViet: 'Kiện khang', meaning: 'Sức khỏe, khỏe mạnh', tips: '身体健康 = sức khỏe dồi dào.' },
      { hanzi: '饮食', pinyin: 'yǐnshí', hanViet: 'Ẩm thực', meaning: 'Ăn uống, chế độ ăn', tips: '健康饮食 = ăn uống lành mạnh.' },
      { hanzi: '蔬菜', pinyin: 'shūcài', hanViet: 'Sơ thái', meaning: 'Rau xanh', tips: '多吃蔬菜水果 = ăn nhiều rau củ quả.' },
      { hanzi: '水果', pinyin: 'shuǐguǒ', hanViet: 'Thủy quả', meaning: 'Trái cây, hoa quả', tips: 'Thủy (nước) + Quả (trái cây mọng nước).' },
      { hanzi: '喝水', pinyin: 'hēshuǐ', hanViet: 'Hát thủy', meaning: 'Uống nước', tips: '多喝热水 = Uống nhiều nước ấm nhé (câu cửa miệng người TQ!).' },
      { hanzi: '出汗', pinyin: 'chūhàn', hanViet: 'Xuất hãn', meaning: 'Ra mồ hôi', tips: '运动出汗很舒服 = Tập ra mồ hôi rất sảng khoái.' },
      { hanzi: '放松', pinyin: 'fàngsōng', hanViet: 'Phóng tùng', meaning: 'Thư giãn, thả lỏng', tips: '放松一下 = thư giãn một chút.' },
      { hanzi: '精神', pinyin: 'jīngshén', hanViet: 'Tinh thần', meaning: 'Tinh thần, tỉnh táo', tips: '今天很有精神 = Hôm nay rất tràn đầy năng lượng.' },
      { hanzi: '早睡早起', pinyin: 'zǎoshuì zǎoqǐ', hanViet: 'Tảo thụy tảo khởi', meaning: 'Ngủ sớm dậy sớm', tips: 'Thành ngữ 4 chữ cực hay dùng khi nói về lối sống.' },
      { hanzi: '比赛', pinyin: 'bǐsài', hanViet: 'Tỷ tái', meaning: 'Trận đấu, cuộc thi đấu', tips: '看足球比赛 = xem trận đấu bóng đá.' }
    ],
    sentences: [
      { hanzi: '你平时喜欢做什么运动？', pinyin: 'Nǐ píngshí xǐhuan zuò shénme yùndòng?', meaning: 'Bình thường bạn thích tập môn thể thao nào?', fillTarget: '运动', fillPinyin: 'yùndòng', context: 'Hỏi sở thích thể thao' },
      { hanzi: '我每周去健身房锻炼三次。', pinyin: 'Wǒ měizhōu qù jiànshēnfáng duànliàn sāncì.', meaning: 'Mỗi tuần tôi đến phòng gym tập 3 lần.', fillTarget: '健身', fillPinyin: 'jiànshēn', context: 'Chia sẻ lịch tập gym' },
      { hanzi: '早上在公园跑步空气真新鲜。', pinyin: 'Zǎoshang zài gōngyuán pǎobù kōngqì zhēn xīnxiān.', meaning: 'Sáng chạy bộ ở công viên không khí thật trong lành.', fillTarget: '跑步', fillPinyin: 'pǎobù', context: 'Kể chuyện chạy bộ' },
      { hanzi: '周末我们一起去打羽毛球吧！', pinyin: 'Zhōumò wǒmen yìqǐ qù dǎ yǔmáoqiú ba!', meaning: 'Cuối tuần chúng mình đi đánh cầu lông nhé!', fillTarget: '羽毛球', fillPinyin: 'yǔmáoqiú', context: 'Rủ bạn chơi thể thao' },
      { hanzi: '夏天去游泳既凉快又健身。', pinyin: 'Xiàtiān qù yóuyǒng jì liángkuai yòu jiànshēn.', meaning: 'Mùa hè đi bơi vừa mát vừa khỏe người.', fillTarget: '游泳', fillPinyin: 'yóuyǒng', context: 'Nói về môn bơi lội' },
      { hanzi: '我哥哥特别喜欢踢足球。', pinyin: 'Wǒ gēge tèbié xǐhuan tī zúqiú.', meaning: 'Anh trai tôi đặc biệt thích đá bóng.', fillTarget: '足球', fillPinyin: 'zúqiú', context: 'Nói sở thích bóng đá' },
      { hanzi: '今晚有一场精彩的篮球比赛。', pinyin: 'Jīnwǎn yǒu yì chǎng jīngcǎi de lánqiú bǐsài.', meaning: 'Tối nay có một trận bóng rổ rất hay.', fillTarget: '比赛', fillPinyin: 'bǐsài', context: 'Rủ xem thể thao' },
      { hanzi: '我最近在减肥，晚上少吃米饭。', pinyin: 'Wǒ zuìjìn zài jiǎnféi, wǎnshang shǎo chī mǐfàn.', meaning: 'Dạo này tôi đang giảm cân, tối ăn ít cơm thôi.', fillTarget: '减肥', fillPinyin: 'jiǎnféi', context: 'Chia sẻ chuyện giữ dáng' },
      { hanzi: '身体健康比什么都重要。', pinyin: 'Shēntǐ jiànkāng bǐ shénme dōu zhòngyào.', meaning: 'Sức khỏe quan trọng hơn bất cứ thứ gì.', fillTarget: '健康', fillPinyin: 'jiànkāng', context: 'Lời khuyên sức khỏe' },
      { hanzi: '平时要多吃新鲜蔬菜和水果。', pinyin: 'Píngshí yào duō chī xīnxiān shūcài hé shuǐguǒ.', meaning: 'Hằng ngày phải ăn nhiều rau xanh và trái cây tươi.', fillTarget: '蔬菜', fillPinyin: 'shūcài', context: 'Chế độ ăn lành mạnh' },
      { hanzi: '饮食清淡一点对胃更好。', pinyin: 'Yǐnshí qīngdàn yìdiǎn duì wèi gèng hǎo.', meaning: 'Ăn uống thanh đạm một chút tốt cho dạ dày hơn.', fillTarget: '饮食', fillPinyin: 'yǐnshí', context: 'Chăm sóc tiêu hóa' },
      { hanzi: '天冷了，记得多喝热水。', pinyin: 'Tiān lěng le, jìde duō hē rèshuǐ.', meaning: 'Trời lạnh rồi, nhớ uống nhiều nước ấm nhé.', fillTarget: '喝', fillPinyin: 'hē', context: 'Câu quan tâm kinh điển của người TQ' },
      { hanzi: '跑完步出了一身汗，真痛快！', pinyin: 'Pǎowán bù chū le yì shēn hàn, zhēn tòngkuai!', meaning: 'Chạy xong vã hết mồ hôi, sảng khoái thật!', fillTarget: '出', fillPinyin: 'chū', context: 'Cảm giác sau khi tập luyện' },
      { hanzi: '早睡早起身体才会更有精神。', pinyin: 'Zǎoshuì zǎoqǐ shēntǐ cái huì gèng yǒu jīngshén.', meaning: 'Ngủ sớm dậy sớm cơ thể mới tràn đầy năng lượng.', fillTarget: '早睡早起', fillPinyin: 'zǎoshuì zǎoqǐ', context: 'Lời khuyên lối sống' },
      { hanzi: '听音乐和散步都能帮我放松。', pinyin: 'Tīng yīnyuè hé sànbù dōu néng bāng wǒ fàngsōng.', meaning: 'Nghe nhạc và đi dạo đều giúp tôi thư giãn.', fillTarget: '放松', fillPinyin: 'fàngsōng', context: 'Cách xả stress' },
      { hanzi: '睡够八小时，今天特别有精神。', pinyin: 'Shuì gòu bā xiǎoshí, jīntiān tèbié yǒu jīngshén.', meaning: 'Ngủ đủ 8 tiếng, hôm nay cực kỳ tỉnh táo.', fillTarget: '精神', fillPinyin: 'jīngshén', context: 'Trạng thái buổi sáng' },
      { hanzi: '越南的热带水果又甜又便宜。', pinyin: 'Yuènán de rèdài shuǐguǒ yòu tián yòu piányi.', meaning: 'Trái cây nhiệt đới Việt Nam vừa ngọt vừa rẻ.', fillTarget: '水果', fillPinyin: 'shuǐguǒ', context: 'Giới thiệu đặc sản VN' },
      { hanzi: '你打篮球打得真不错！', pinyin: 'Nǐ dǎ lánqiú dǎ de zhēn búcuò!', meaning: 'Bạn chơi bóng rổ giỏi phết đấy!', fillTarget: '篮球', fillPinyin: 'lánqiú', context: 'Khen bạn chơi thể thao' }
    ],
    qas: [
      { questionHanzi: '你经常运动吗？', questionPinyin: 'Nǐ jīngcháng yùndòng ma?', questionMeaning: 'Bạn có hay tập thể thao không?', answerHanzi: '是的，我每周跑步三次。', answerPinyin: 'Shì de, wǒ měizhōu pǎobù sāncì.', answerMeaning: 'Có, tôi chạy bộ 3 lần mỗi tuần.' },
      { questionHanzi: '你会游泳吗？', questionPinyin: 'Nǐ huì yóuyǒng ma?', questionMeaning: 'Bạn có biết bơi không?', answerHanzi: '会一点儿，游得不太快。', answerPinyin: 'Huì yìdiǎnr, yóu de bú tài kuài.', answerMeaning: 'Biết một chút, bơi không nhanh lắm.' },
      { questionHanzi: '周六去打羽毛球怎么样？', questionPinyin: 'Zhōuliù qù dǎ yǔmáoqiú zěnmeyàng?', questionMeaning: 'Thứ Bảy đi đánh cầu lông thế nào?', answerHanzi: '太好了，我来订场地！', answerPinyin: 'Tài hǎo le, wǒ lái dìng chǎngdì!', answerMeaning: 'Tuyệt quá, để tôi đặt sân!' },
      { questionHanzi: '你怎么瘦了这么多？', questionPinyin: 'Nǐ zěnme shòu le zhème duō?', questionMeaning: 'Sao bạn gầy đi nhiều thế?', answerHanzi: '我坚持健身和健康饮食两个月了。', answerPinyin: 'Wǒ jiānchí jiànshēn hé jiànkāng yǐnshí liǎng gè yuè le.', answerMeaning: 'Tôi kiên trì tập gym và ăn lành mạnh 2 tháng rồi.' },
      { questionHanzi: '你最喜欢吃什么水果？', questionPinyin: 'Nǐ zuì xǐhuan chī shénme shuǐguǒ?', questionMeaning: 'Bạn thích ăn trái cây gì nhất?', answerHanzi: '我最喜欢芒果和西瓜。', answerPinyin: 'Wǒ zuì xǐhuan mángguǒ hé xīguā.', answerMeaning: 'Tôi thích xoài và dưa hấu nhất.' },
      { questionHanzi: '昨晚的足球比赛你看了吗？', questionPinyin: 'Zuówǎn de zúqiú bǐsài nǐ kàn le ma?', questionMeaning: 'Trận bóng đá tối qua bạn có xem không?', answerHanzi: '看了，下半场特别精彩！', answerPinyin: 'Kàn le, xiàbànchǎng tèbié jīngcǎi!', answerMeaning: 'Có xem, hiệp hai cực kỳ kịch tính!' },
      { questionHanzi: '怎么保持每天都有精神？', questionPinyin: 'Zěnme bǎochí měitiān dōu yǒu jīngshén?', questionMeaning: 'Làm sao để giữ tỉnh táo mỗi ngày?', answerHanzi: '早睡早起，多喝水多运动。', answerPinyin: 'Zǎoshuì zǎoqǐ, duō hēshuǐ duō yùndòng.', answerMeaning: 'Ngủ sớm dậy sớm, uống nhiều nước và vận động nhiều.' },
      { questionHanzi: '运动完是不是很累？', questionPinyin: 'Yùndòng wán shì bu shì hěn lèi?', questionMeaning: 'Tập xong có mệt lắm không?', answerHanzi: '有点累，但是出完汗特别放松。', answerPinyin: 'Yǒudiǎn lèi, dànshì chūwán hàn tèbié fàngsōng.', answerMeaning: 'Hơi mệt, nhưng vã mồ hôi xong rất thư giãn.' }
    ]
  },

  // =========================================================================
  // ẢI 22: DU LỊCH, ĐẶT VÉ & CHECK-IN
  // =========================================================================
  {
    levelNumber: 22,
    topicTitle: 'Du lịch, Danh thắng & Chụp ảnh',
    words: [
      { hanzi: '旅游', pinyin: 'lǚyóu', hanViet: 'Lữ du', meaning: 'Du lịch', tips: '去中国旅游 = đi du lịch Trung Quốc.' },
      { hanzi: '景点', pinyin: 'jǐngdiǎn', hanViet: 'Cảnh điểm', meaning: 'Điểm tham quan, danh lam thắng cảnh', tips: '著名景点 = điểm tham quan nổi tiếng.' },
      { hanzi: '门票', pinyin: 'ménpiào', hanViet: 'Môn phiếu', meaning: 'Vé vào cổng', tips: '买门票 = mua vé vào cửa.' },
      { hanzi: '导游', pinyin: 'dǎoyóu', hanViet: 'Đạo du', meaning: 'Hướng dẫn viên du lịch', tips: 'Đạo (dẫn đường) + Du (du lịch).' },
      { hanzi: '拍照', pinyin: 'pāizhào', hanViet: 'Phách chiếu', meaning: 'Chụp ảnh', tips: '能帮我拍张照吗？= Chụp giúp tôi tấm ảnh được không?' },
      { hanzi: '风景', pinyin: 'fēngjǐng', hanViet: 'Phong cảnh', meaning: 'Phong cảnh', tips: '这里的风景真美 = Phong cảnh ở đây đẹp quá!' },
      { hanzi: '纪念品', pinyin: 'jìniànpǐn', hanViet: 'Kỷ niệm phẩm', meaning: 'Quà lưu niệm', tips: '买纪念品送朋友 = mua quà lưu niệm tặng bạn.' },
      { hanzi: '特产', pinyin: 'tèchǎn', hanViet: 'Đặc sản', meaning: 'Đặc sản địa phương', tips: '当地特产 = đặc sản địa phương.' },
      { hanzi: '攻略', pinyin: 'gōnglüè', hanViet: 'Công lược', meaning: 'Kinh nghiệm / lịch trình du lịch (Review)', tips: '旅游攻略 = cẩm nang du lịch (từ cực hot!).' },
      { hanzi: '预约', pinyin: 'yùyuē', hanViet: 'Dự ước', meaning: 'Đặt lịch trước (Book trước)', tips: 'Nhiều bảo tàng/danh thắng ở TQ yêu cầu 提前预约!' },
      { hanzi: '排队', pinyin: 'páiduì', hanViet: 'Bài đội', meaning: 'Xếp hàng', tips: '排队买票 = xếp hàng mua vé.' },
      { hanzi: '迷路', pinyin: 'mílù', hanViet: 'Mê lộ', meaning: 'Bị lạc đường', tips: 'Mê (迷) + Lộ (路 = đường).' },
      { hanzi: '地图', pinyin: 'dìtú', hanViet: 'Địa đồ', meaning: 'Bản đồ', tips: '手机地图 = bản đồ trên điện thoại.' },
      { hanzi: '海边', pinyin: 'hǎibiān', hanViet: 'Hải biên', meaning: 'Bờ biển, bãi biển', tips: '去海边度假 = đi biển nghỉ dưỡng.' },
      { hanzi: '爬山', pinyin: 'páshān', hanViet: 'Bà sơn', meaning: 'Leo núi', tips: 'Bà (爬 = trèo) + Sơn (山 = núi).' },
      { hanzi: '自由行', pinyin: 'zìyóuxíng', hanViet: 'Tự do hành', meaning: 'Du lịch tự túc', tips: 'Đối lập với 跟团游 (đi theo tour).' },
      { hanzi: '签证', pinyin: 'qiānzhèng', hanViet: 'Thiêm chứng', meaning: 'Thị thực (Visa)', tips: '办签证 = làm visa.' },
      { hanzi: '推荐', pinyin: 'tuījiàn', hanViet: 'Thôi tiến', meaning: 'Giới thiệu, đề xuất (Recommend)', tips: '有什么好玩的地方推荐吗？' }
    ],
    sentences: [
      { hanzi: '今年假期我打算去中国旅游。', pinyin: 'Jīnnián jiàqī wǒ dǎsuàn qù Zhōngguó lǚyóu.', meaning: 'Kỳ nghỉ năm nay tôi định đi du lịch Trung Quốc.', fillTarget: '旅游', fillPinyin: 'lǚyóu', context: 'Lên kế hoạch du lịch' },
      { hanzi: '请问这个景点需要提前预约吗？', pinyin: 'Qǐngwèn zhège jǐngdiǎn xūyào tíqián yùyuē ma?', meaning: 'Xin hỏi điểm tham quan này có cần đặt trước không?', fillTarget: '预约', fillPinyin: 'yùyuē', context: 'Hỏi quy định vào cổng' },
      { hanzi: '门票多少钱一张？', pinyin: 'Ménpiào duōshao qián yì zhāng?', meaning: 'Vé vào cổng bao nhiêu tiền một vé?', fillTarget: '门票', fillPinyin: 'ménpiào', context: 'Hỏi giá vé tham quan' },
      { hanzi: '不好意思，能帮我们拍张照吗？', pinyin: 'Bù hǎoyìsi, néng bāng wǒmen pāi zhāng zhào ma?', meaning: 'Xin lỗi, bạn chụp giúp chúng tôi một tấm ảnh được không?', fillTarget: '拍', fillPinyin: 'pāi', context: 'Nhờ người qua đường chụp ảnh' },
      { hanzi: '这里的自然风景真是太美了！', pinyin: 'Zhèlǐ de zìrán fēngjǐng zhēn shì tài měi le!', meaning: 'Phong cảnh thiên nhiên ở đây đẹp thật sự!', fillTarget: '风景', fillPinyin: 'fēngjǐng', context: 'Trầm trồ ngắm cảnh' },
      { hanzi: '出发前我在网上查了旅游攻略。', pinyin: 'Chūfā qián wǒ zài wǎngshang chá le lǚyóu gōnglüè.', meaning: 'Trước khi đi tôi đã xem cẩm nang du lịch trên mạng.', fillTarget: '攻略', fillPinyin: 'gōnglüè', context: 'Chuẩn bị lịch trình' },
      { hanzi: '我喜欢自由行，时间比较灵活。', pinyin: 'Wǒ xǐhuan zìyóuxíng, shíjiān bǐjiào línghuó.', meaning: 'Tôi thích du lịch tự túc, thời gian linh hoạt hơn.', fillTarget: '自由行', fillPinyin: 'zìyóuxíng', context: 'Chia sẻ phong cách du lịch' },
      { hanzi: '这里有什么当地特产值得买？', pinyin: 'Zhèlǐ yǒu shénme dāngdì tèchǎn zhídé mǎi?', meaning: 'Ở đây có đặc sản địa phương nào đáng mua không?', fillTarget: '特产', fillPinyin: 'tèchǎn', context: 'Hỏi mua quà đặc sản' },
      { hanzi: '我想给家人买点纪念品。', pinyin: 'Wǒ xiǎng gěi jiārén mǎi diǎn jìniànpǐn.', meaning: 'Tôi muốn mua chút quà lưu niệm cho người nhà.', fillTarget: '纪念品', fillPinyin: 'jìniànpǐn', context: 'Mua quà khi đi chơi' },
      { hanzi: '人好多啊，我们得排队进去。', pinyin: 'Rén hǎo duō a, wǒmen děi páiduì jìnqù.', meaning: 'Đông người quá, mình phải xếp hàng vào rồi.', fillTarget: '排队', fillPinyin: 'páiduì', context: 'Điểm du lịch đông khách' },
      { hanzi: '还好有手机地图，不然就迷路了。', pinyin: 'Háihǎo yǒu shǒujī dìtú, bùrán jiù mílù le.', meaning: 'May mà có bản đồ điện thoại, không thì lạc đường mất.', fillTarget: '迷路', fillPinyin: 'mílù', context: 'Tìm đường nơi đất khách' },
      { hanzi: '请问去中国办签证复杂吗？', pinyin: 'Qǐngwèn qù Zhōngguó bàn qiānzhèng fùzá ma?', meaning: 'Xin hỏi làm visa đi Trung Quốc có phức tạp không?', fillTarget: '签证', fillPinyin: 'qiānzhèng', context: 'Hỏi thủ tục visa' },
      { hanzi: '你能推荐几个好玩的地方吗？', pinyin: 'Nǐ néng tuījiàn jǐ gè hǎowán de dìfang ma?', meaning: 'Bạn có thể giới thiệu vài chỗ vui chơi không?', fillTarget: '推荐', fillPinyin: 'tuījiàn', context: 'Hỏi người bản địa gợi ý chỗ chơi' },
      { hanzi: '夏天去海边吹海风最舒服。', pinyin: 'Xiàtiān qù hǎibiān chuī hǎifēng zuì shūfu.', meaning: 'Mùa hè ra biển hóng gió biển là thích nhất.', fillTarget: '海边', fillPinyin: 'hǎibiān', context: 'Gợi ý điểm đến mùa hè' },
      { hanzi: '秋天去爬山看红叶非常浪漫。', pinyin: 'Qiūtiān qù páshān kàn hóngyè fēicháng làngmàn.', meaning: 'Mùa thu đi leo núi ngắm lá đỏ rất lãng mạn.', fillTarget: '爬山', fillPinyin: 'páshān', context: 'Kể trải nghiệm du lịch' },
      { hanzi: '这位导游讲解得非常生动。', pinyin: 'Zhè wèi dǎoyóu jiǎngjiě de fēicháng shēngdòng.', meaning: 'Hướng dẫn viên này thuyết minh cực kỳ sinh động.', fillTarget: '导游', fillPinyin: 'dǎoyóu', context: 'Nhận xét hướng dẫn viên' },
      { hanzi: '我打开地图看看附近有什么好吃的。', pinyin: 'Wǒ dǎkāi dìtú kànkan fùjìn yǒu shénme hǎochī de.', meaning: 'Để tôi mở bản đồ xem quanh đây có gì ngon.', fillTarget: '地图', fillPinyin: 'dìtú', context: 'Tìm quán ăn khi du lịch' },
      { hanzi: '这个网红景点超级适合拍照。', pinyin: 'Zhège wǎnghóng jǐngdiǎn chāojí shìhé pāizhào.', meaning: 'Điểm check-in nổi tiếng này siêu hợp chụp ảnh.', fillTarget: '拍照', fillPinyin: 'pāizhào', context: 'Rủ bạn đi check-in' }
    ],
    qas: [
      { questionHanzi: '你最想去中国哪个城市旅游？', questionPinyin: 'Nǐ zuì xiǎng qù Zhōngguó nǎge chéngshì lǚyóu?', questionMeaning: 'Bạn muốn đi du lịch thành phố nào ở TQ nhất?', answerHanzi: '我最想去成都看大熊猫和吃火锅。', answerPinyin: 'Wǒ zuì xiǎng qù Chéngdū kàn dàxióngmāo hé chī huǒguō.', answerMeaning: 'Tôi muốn đi Thành Đô xem gấu trúc và ăn lẩu nhất.' },
      { questionHanzi: '不好意思，能帮我拍张照吗？', questionPinyin: 'Bù hǎoyìsi, néng bāng wǒ pāi zhāng zhào ma?', questionMeaning: 'Xin lỗi, chụp giúp tôi tấm ảnh được không?', answerHanzi: '没问题，请站好，一二三！', answerPinyin: 'Méi wèntí, qǐng zhànhǎo, yī èr sān!', answerMeaning: 'Không vấn đề, đứng yên nhé, 1 2 3!' },
      { questionHanzi: '进博物馆需要买门票吗？', questionPinyin: 'Jìn bówùguǎn xūyào mǎi ménpiào ma?', questionMeaning: 'Vào bảo tàng có cần mua vé không?', answerHanzi: '免费，但是需要提前在网上预约。', answerPinyin: 'Miǎnfèi, dànshì xūyào tíqián zài wǎngshang yùyuē.', answerMeaning: 'Miễn phí, nhưng cần đặt lịch trước trên mạng.' },
      { questionHanzi: '你喜欢自由行还是跟团？', questionPinyin: 'Nǐ xǐhuan zìyóuxíng háishì gēntuán?', questionMeaning: 'Bạn thích đi tự túc hay theo tour?', answerHanzi: '现在会说中文了，我更喜欢自由行。', answerPinyin: 'Xiànzài huì shuō Zhōngwén le, wǒ gèng xǐhuan zìyóuxíng.', answerMeaning: 'Giờ biết nói tiếng Trung rồi, tôi thích đi tự túc hơn.' },
      { questionHanzi: '越南有什么地方推荐去玩？', questionPinyin: 'Yuènán yǒu shénme dìfang tuījiàn qù wán?', questionMeaning: 'Việt Nam có chỗ nào hay để đi chơi không?', answerHanzi: '我推荐岘港和下龙湾，风景很美。', answerPinyin: 'Wǒ tuījiàn Xiàngǎng hé Xiàlóngwān, fēngjǐng hěn měi.', answerMeaning: 'Tôi gợi ý Đà Nẵng và Vịnh Hạ Long, cảnh đẹp lắm.' },
      { questionHanzi: '你买了什么当地特产？', questionPinyin: 'Nǐ mǎi le shénme dāngdì tèchǎn?', questionMeaning: 'Bạn đã mua đặc sản địa phương gì thế?', answerHanzi: '我买了一些茶叶和点心。', answerPinyin: 'Wǒ mǎi le yìxiē cháyè hé diǎnxin.', answerMeaning: 'Tôi mua một ít trà và bánh ngọt.' },
      { questionHanzi: '这个景点排队要多久？', questionPinyin: 'Zhège jǐngdiǎn páiduì yào duōjiǔ?', questionMeaning: 'Điểm này xếp hàng mất bao lâu?', answerHanzi: '大概二十分钟就轮到我们了。', answerPinyin: 'Dàgài èrshí fēnzhōng jiù lúndào wǒmen le.', answerMeaning: 'Khoảng 20 phút là đến lượt mình rồi.' },
      { questionHanzi: '签证办下来了吗？', questionPinyin: 'Qiānzhèng bàn xiàlái le ma?', questionMeaning: 'Visa đã làm xong chưa?', answerHanzi: '办下来了，下周五出发！', answerPinyin: 'Bàn xiàlái le, xià zhōuwǔ chūfā!', answerMeaning: 'Xong rồi, thứ Sáu tuần sau xuất phát!' }
    ]
  },

  // =========================================================================
  // ẢI 23: KINH DOANH, HỢP TÁC & THƯƠNG LƯỢNG GIÁ
  // =========================================================================
  {
    levelNumber: 23,
    topicTitle: 'Kinh doanh, Hợp tác & Thương lượng',
    words: [
      { hanzi: '合作', pinyin: 'hézuò', hanViet: 'Hợp tác', meaning: 'Hợp tác', tips: '合作愉快！= Chúc hợp tác vui vẻ!' },
      { hanzi: '客户', pinyin: 'kèhù', hanViet: 'Khách hộ', meaning: 'Khách hàng', tips: '重要客户 = khách hàng quan trọng.' },
      { hanzi: '价格', pinyin: 'jiàgé', hanViet: 'Giá cách', meaning: 'Giá cả', tips: '价格太高了 = giá cao quá.' },
      { hanzi: '报价', pinyin: 'bàojià', hanViet: 'Báo giá', meaning: 'Báo giá', tips: '请发一下报价单 = Xin gửi bảng báo giá.' },
      { hanzi: '样品', pinyin: 'yàngpǐn', hanViet: 'Dạng phẩm', meaning: 'Hàng mẫu (Sample)', tips: '先寄样品看看 = Gửi hàng mẫu xem trước.' },
      { hanzi: '数量', pinyin: 'shùliàng', hanViet: 'Số lượng', meaning: 'Số lượng', tips: '数量越多越便宜 = Số lượng càng nhiều càng rẻ.' },
      { hanzi: '合同', pinyin: 'hétong', hanViet: 'Hợp đồng', meaning: 'Hợp đồng', tips: '签合同 = ký hợp đồng.' },
      { hanzi: '订单', pinyin: 'dìngdān', hanViet: 'Đính đơn', meaning: 'Đơn đặt hàng', tips: '确认订单 = xác nhận đơn hàng.' },
      { hanzi: '交货', pinyin: 'jiāohuò', hanViet: 'Giao hóa', meaning: 'Giao hàng (B2B/xưởng)', tips: '交货时间 = thời gian giao hàng.' },
      { hanzi: '工厂', pinyin: 'gōngchǎng', hanViet: 'Công xưởng', meaning: 'Nhà máy, xưởng sản xuất', tips: '工厂直供 = xưởng cung cấp trực tiếp.' },
      { hanzi: '批发', pinyin: 'pīfā', hanViet: 'Phê phát', meaning: 'Bán buôn, bán sỉ', tips: '批发价 = giá sỉ (đối lập với 零售 bán lẻ).' },
      { hanzi: '定金', pinyin: 'dìngjīn', hanViet: 'Định kim', meaning: 'Tiền đặt cọc đơn hàng', tips: '先付30%定金 = thanh toán trước 30% cọc.' },
      { hanzi: '发票', pinyin: 'fāpiào', hanViet: 'Phát phiếu', meaning: 'Hóa đơn đỏ / chứng từ', tips: '开发票 = xuất hóa đơn.' },
      { hanzi: '商量', pinyin: 'shāngliang', hanViet: 'Thương lượng', meaning: 'Bàn bạc, thương lượng', tips: '价格还可以商量 = Giá cả vẫn thương lượng được.' },
      { hanzi: '条件', pinyin: 'tiáojiàn', hanViet: 'Điều kiện', meaning: 'Điều kiện, điều khoản', tips: '合作条件 = điều kiện hợp tác.' },
      { hanzi: '满意', pinyin: 'mǎnyì', hanViet: 'Mãn ý', meaning: 'Hài lòng', tips: '客户非常满意 = Khách hàng rất hài lòng.' },
      { hanzi: '保证', pinyin: 'bǎozhèng', hanViet: 'Bảo chứng', meaning: 'Đảm bảo, cam kết', tips: '保证质量 = đảm bảo chất lượng.' },
      { hanzi: '愉快', pinyin: 'yúkuài', hanViet: 'Du khoái', meaning: 'Vui vẻ, tốt đẹp', tips: '祝我们合作愉快 = Chúc chúng ta hợp tác thành công tốt đẹp.' }
    ],
    sentences: [
      { hanzi: '您好，请发一份最新的产品报价单。', pinyin: 'Nín hǎo, qǐng fā yí fèn zuìxīn de chǎnpǐn bàojiàdān.', meaning: 'Chào bạn, vui lòng gửi một bản báo giá sản phẩm mới nhất.', fillTarget: '报价', fillPinyin: 'bàojià', context: 'Hỏi báo giá nhà cung cấp' },
      { hanzi: '如果我们数量大，价格能便宜点吗？', pinyin: 'Rúguǒ wǒmen shùliàng dà, jiàgé néng piányi diǎn ma?', meaning: 'Nếu số lượng lớn, giá có thể rẻ hơn chút không?', fillTarget: '数量', fillPinyin: 'shùliàng', context: 'Đàm phán giá sỉ' },
      { hanzi: '请先寄几个样品给我们检查质量。', pinyin: 'Qǐng xiān jì jǐ gè yàngpǐn gěi wǒmen jiǎnchá zhìliàng.', meaning: 'Xin gửi trước vài mẫu cho chúng tôi kiểm tra chất lượng.', fillTarget: '样品', fillPinyin: 'yàngpǐn', context: 'Yêu cầu gửi hàng mẫu' },
      { hanzi: '你们的批发价是多少？', pinyin: 'Nǐmen de pīfā jià shì duōshao?', meaning: 'Giá bán sỉ của bên bạn là bao nhiêu?', fillTarget: '批发', fillPinyin: 'pīfā', context: 'Hỏi giá buôn xưởng TQ' },
      { hanzi: '我们工厂保证按时交货。', pinyin: 'Wǒmen gōngchǎng bǎozhèng ànshí jiāohuò.', meaning: 'Xưởng chúng tôi cam kết giao hàng đúng hạn.', fillTarget: '交货', fillPinyin: 'jiāohuò', context: 'Cam kết tiến độ giao hàng' },
      { hanzi: '价格还可以再商量一下吗？', pinyin: 'Jiàgé hái kěyǐ zài shāngliang yíxià ma?', meaning: 'Giá này có thể thương lượng thêm chút nữa không?', fillTarget: '商量', fillPinyin: 'shāngliang', context: 'Mặc cả lịch sự trong kinh doanh' },
      { hanzi: '没问题的话，我们明天签合同吧。', pinyin: 'Méi wèntí de huà, wǒmen míngtiān qiān hétong ba.', meaning: 'Nếu không có vấn đề gì, ngày mai mình ký hợp đồng nhé.', fillTarget: '合同', fillPinyin: 'hétong', context: 'Chốt ký hợp đồng' },
      { hanzi: '我们需要先付百分之三十的定金。', pinyin: 'Wǒmen xūyào xiān fù bǎifēnzhī sānshí de dìngjīn.', meaning: 'Chúng tôi cần thanh toán trước 30% tiền cọc.', fillTarget: '定金', fillPinyin: 'dìngjīn', context: 'Thỏa thuận thanh toán' },
      { hanzi: '请确认一下这份订单的细节。', pinyin: 'Qǐng quèrèn yíxià zhè fèn dìngdān de xìjié.', meaning: 'Xin xác nhận lại chi tiết đơn hàng này.', fillTarget: '订单', fillPinyin: 'dìngdān', context: 'Rà soát đơn đặt hàng' },
      { hanzi: '麻烦帮我们开一张公司发票。', pinyin: 'Máfan bāng wǒmen kāi yì zhāng gōngsī fāpiào.', meaning: 'Phiền bạn xuất giúp một hóa đơn công ty.', fillTarget: '发票', fillPinyin: 'fāpiào', context: 'Yêu cầu xuất hóa đơn' },
      { hanzi: '希望我们以后能长期合作。', pinyin: 'Xīwàng wǒmen yǐhòu néng chángqī hézuò.', meaning: 'Hy vọng sau này chúng ta có thể hợp tác lâu dài.', fillTarget: '合作', fillPinyin: 'hézuò', context: 'Thể hiện thiện chí đối tác' },
      { hanzi: '客户对这批货非常满意。', pinyin: 'Kèhù duì zhè pī huò fēicháng mǎnyì.', meaning: 'Khách hàng rất hài lòng với lô hàng này.', fillTarget: '满意', fillPinyin: 'mǎnyì', context: 'Phản hồi tích cực từ khách' },
      { hanzi: '这个价格比市场价贵了一点。', pinyin: 'Zhège jiàgé bǐ shìchǎngjià guì le yìdiǎn.', meaning: 'Mức giá này hơi cao hơn giá thị trường một chút.', fillTarget: '价格', fillPinyin: 'jiàgé', context: 'Phản biện giá cả' },
      { hanzi: '我们完全同意你们的合作条件。', pinyin: 'Wǒmen wánquán tóngyì nǐmen de hézuò tiáojiàn.', meaning: 'Chúng tôi hoàn toàn đồng ý với điều kiện hợp tác của bên bạn.', fillTarget: '条件', fillPinyin: 'tiáojiàn', context: 'Chấp thuận điều khoản' },
      { hanzi: '明天我想去参观一下你们的工厂。', pinyin: 'Míngtiān wǒ xiǎng qù cānguān yíxià nǐmen de gōngchǎng.', meaning: 'Ngày mai tôi muốn đến tham quan xưởng của các bạn.', fillTarget: '工厂', fillPinyin: 'gōngchǎng', context: 'Hẹn đi khảo sát nhà máy' },
      { hanzi: '请放心，我们绝对保证质量。', pinyin: 'Qǐng fàngxīn, wǒmen juéduì bǎozhèng zhìliàng.', meaning: 'Xin yên tâm, chúng tôi tuyệt đối đảm bảo chất lượng.', fillTarget: '保证', fillPinyin: 'bǎozhèng', context: 'Cam kết chất lượng' },
      { hanzi: '我们要维护好每一位老客户。', pinyin: 'Wǒmen yào wéihù hǎo měi yí wèi lǎo kèhù.', meaning: 'Chúng ta cần chăm sóc tốt từng khách hàng lâu năm.', fillTarget: '客户', fillPinyin: 'kèhù', context: 'Trao đổi nội bộ kinh doanh' },
      { hanzi: '预祝我们合作愉快！', pinyin: 'Yùzhù wǒmen hézuò yúkuài!', meaning: 'Chúc chúng ta hợp tác thuận lợi vui vẻ!', fillTarget: '愉快', fillPinyin: 'yúkuài', context: 'Câu chốt sau khi ký thỏa thuận' }
    ],
    qas: [
      { questionHanzi: '这个产品的最低报价是多少？', questionPinyin: 'Zhège chǎnpǐn de zuìdī bàojià shì duōshao?', questionMeaning: 'Giá thấp nhất của sản phẩm này là bao nhiêu?', answerHanzi: '订五百件以上每件五十块。', answerPinyin: 'Dìng wǔbǎi jiàn yǐshàng měi jiàn wǔshí kuài.', answerMeaning: 'Đặt từ 500 chiếc trở lên thì 50 tệ mỗi chiếc.' },
      { questionHanzi: '可以先寄样品看看吗？', questionPinyin: 'Kěyǐ xiān jì yàngpǐn kànkan ma?', questionMeaning: 'Có thể gửi mẫu xem trước không?', answerHanzi: '可以，请把您的收件地址发给我。', answerPinyin: 'Kěyǐ, qǐng bǎ nín de shōujiàn dìzhǐ fā gěi wǒ.', answerMeaning: 'Được ạ, xin gửi địa chỉ nhận hàng cho tôi.' },
      { questionHanzi: '下单后几天可以交货？', questionPinyin: 'Xiàdān hòu jǐ tiān kěyǐ jiāohuò?', questionMeaning: 'Sau khi đặt đơn mấy ngày giao hàng?', answerHanzi: '付完定金后七天内交货。', answerPinyin: 'Fùwán dìngjīn hòu qī tiān nèi jiāohuò.', answerMeaning: 'Giao hàng trong vòng 7 ngày sau khi thanh toán cọc.' },
      { questionHanzi: '价格还能再优惠一点吗？', questionPinyin: 'Jiàgé hái néng zài yōuhuì yìdiǎn ma?', questionMeaning: 'Giá còn ưu đãi thêm chút nữa không?', answerHanzi: '老客户合作，再给您打九五折。', answerPinyin: 'Lǎo kèhù hézuò, zài gěi nín dǎ jiǔwǔ zhé.', answerMeaning: 'Khách quen hợp tác, giảm thêm 5% cho anh.' },
      { questionHanzi: '质量方面有保证吗？', questionPinyin: 'Zhìliàng fāngmiàn yǒu bǎozhèng ma?', questionMeaning: 'Về chất lượng có đảm bảo không?', answerHanzi: '有质量问题我们全额包换。', answerPinyin: 'Yǒu zhìliàng wèntí wǒmen quán’é bāohuàn.', answerMeaning: 'Có lỗi chất lượng bên tôi bao đổi 100%.' },
      { questionHanzi: '什么时候可以签合同？', questionPinyin: 'Shénme shíhou kěyǐ qiān hétong?', questionMeaning: 'Khi nào có thể ký hợp đồng?', answerHanzi: '如果条件没问题，今天下午就可以。', answerPinyin: 'Rúguǒ tiáojiàn méi wèntí, jīntiān xiàwǔ jiù kěyǐ.', answerMeaning: 'Nếu điều khoản ổn thì chiều nay ký luôn được.' },
      { questionHanzi: '你们支持开发票吗？', questionPinyin: 'Nǐmen zhīchí kāi fāpiào ma?', questionMeaning: 'Bên bạn có xuất hóa đơn không?', answerHanzi: '支持，请把公司抬头信息发来。', answerPinyin: 'Zhīchí, qǐng bǎ gōngsī táitóu xìnxī fā lái.', answerMeaning: 'Có ạ, vui lòng gửi thông tin công ty qua đây.' },
      { questionHanzi: '期待和贵公司合作！', questionPinyin: 'Qīdài hé guì gōngsī hézuò!', questionMeaning: 'Mong được hợp tác với quý công ty!', answerHanzi: '合作愉快，有任何需要随时联系！', answerPinyin: 'Hézuò yúkuài, yǒu rènhé xūyào suíshí liánxì!', answerMeaning: 'Hợp tác vui vẻ, có nhu cầu gì cứ liên hệ bất cứ lúc nào!' }
    ]
  },

  // =========================================================================
  // ẢI 24: KỂ CHUYỆN, QUÁ KHỨ & KẾ HOẠCH TƯƠNG LAI (TỔNG HỢP HSK 3)
  // =========================================================================
  {
    levelNumber: 24,
    topicTitle: 'Kể chuyện, Trải nghiệm & Tương lai',
    words: [
      { hanzi: '以前', pinyin: 'yǐqián', hanViet: 'Dĩ tiền', meaning: 'Trước đây, ngày xưa', tips: 'Đối lập với 以后 (sau này).' },
      { hanzi: '以后', pinyin: 'yǐhòu', hanViet: 'Dĩ hậu', meaning: 'Sau này, về sau', tips: '毕业以后 = sau khi tốt nghiệp.' },
      { hanzi: '经历', pinyin: 'jīnglì', hanViet: 'Kinh lịch', meaning: 'Trải nghiệm, kinh nghiệm sống', tips: '一次难忘的经历 = một trải nghiệm khó quên.' },
      { hanzi: '计划', pinyin: 'jìhuà', hanViet: 'Kế hoạch', meaning: 'Kế hoạch', tips: '我的计划是... = Kế hoạch của tôi là...' },
      { hanzi: '目标', pinyin: 'mùbiāo', hanViet: 'Mục tiêu', meaning: 'Mục tiêu', tips: '实现目标 = thực hiện mục tiêu.' },
      { hanzi: '梦想', pinyin: 'mèngxiǎng', hanViet: 'Mộng tưởng', meaning: 'Ước mơ', tips: 'Mộng (梦 = giấc mơ) + Tưởng (想).' },
      { hanzi: '机会', pinyin: 'jīhuì', hanViet: 'Cơ hội', meaning: 'Cơ hội', tips: '抓住机会 = nắm bắt cơ hội.' },
      { hanzi: '决定', pinyin: 'juédìng', hanViet: 'Quyết định', meaning: 'Quyết định', tips: '我决定学好中文 = Tôi quyết định học giỏi tiếng Trung.' },
      { hanzi: '改变', pinyin: 'gǎibiàn', hanViet: 'Cải biến', meaning: 'Thay đổi', tips: '改变生活 = thay đổi cuộc sống.' },
      { hanzi: '难忘', pinyin: 'nánwàng', hanViet: 'Nan vong', meaning: 'Khó quên', tips: 'Khó (难) + Quên (忘).' },
      { hanzi: '成功', pinyin: 'chénggōng', hanViet: 'Thành công', meaning: 'Thành công', tips: '祝你成功 = Chúc bạn thành công!' },
      { hanzi: '努力', pinyin: 'nǔlì', hanViet: 'Nỗ lực', meaning: 'Cố gắng, nỗ lực', tips: '继续努力 = tiếp tục cố gắng.' },
      { hanzi: '希望', pinyin: 'xīwàng', hanViet: 'Hy vọng', meaning: 'Hy vọng, mong muốn', tips: '我希望... = Tôi hy vọng...' },
      { hanzi: '终于', pinyin: 'zhōngyú', hanViet: 'Chung vu', meaning: 'Cuối cùng thì (đạt được điều mong đợi)', tips: '我终于学会了！= Cuối cùng tôi cũng học được rồi!' },
      { hanzi: '虽然', pinyin: 'suīrán', hanViet: 'Tuy nhiên', meaning: 'Tuy rằng, mặc dù', tips: 'Luôn đi cặp với 但是 (nhưng): 虽然…但是…' },
      { hanzi: '但是', pinyin: 'dànshì', hanViet: 'Đãn thị', meaning: 'Nhưng mà', tips: 'Dùng nối hai vế tương phản.' },
      { hanzi: '因为', pinyin: 'yīnwèi', hanViet: 'Nhân vị', meaning: 'Bởi vì', tips: 'Đi cặp với 所以 (cho nên): 因为…所以…' },
      { hanzi: '所以', pinyin: 'suǒyǐ', hanViet: 'Sở dĩ', meaning: 'Cho nên, vì vậy', tips: 'Dùng nêu kết quả sau 因为.' }
    ],
    sentences: [
      { hanzi: '以前我一句中文都不会说。', pinyin: 'Yǐqián wǒ yí jù Zhōngwén dōu bú huì shuō.', meaning: 'Trước đây tôi một câu tiếng Trung cũng không biết nói.', fillTarget: '以前', fillPinyin: 'yǐqián', context: 'Kể lại xuất phát điểm' },
      { hanzi: '虽然刚开始很难，但是我一直没放弃。', pinyin: 'Suīrán gāng kāishǐ hěn nán, dànshì wǒ yìzhí méi fàngqì.', meaning: 'Tuy lúc đầu rất khó, nhưng tôi luôn không bỏ cuộc.', fillTarget: '虽然', fillPinyin: 'suīrán', context: 'Dùng cặp liên từ 虽然…但是…' },
      { hanzi: '因为每天练习，所以我进步很快。', pinyin: 'Yīnwèi měitiān liànxí, suǒyǐ wǒ jìnbù hěn kuài.', meaning: 'Bởi vì luyện tập mỗi ngày nên tôi tiến bộ rất nhanh.', fillTarget: '所以', fillPinyin: 'suǒyǐ', context: 'Dùng cặp liên từ 因为…所以…' },
      { hanzi: '经过三个月努力，我终于能用中文聊天了！', pinyin: 'Jīngguò sān gè yuè nǔlì, wǒ zhōngyú néng yòng Zhōngwén liáotiān le!', meaning: 'Sau 3 tháng nỗ lực, cuối cùng tôi cũng trò chuyện được bằng tiếng Trung!', fillTarget: '终于', fillPinyin: 'zhōngyú', context: 'Ăn mừng thành quả 3 tháng' },
      { hanzi: '去中国旅行是一次非常难忘的经历。', pinyin: 'Qù Zhōngguó lǚyóu shì yí cì fēicháng nánwàng de jīnglì.', meaning: 'Đi du lịch Trung Quốc là một trải nghiệm cực kỳ khó quên.', fillTarget: '经历', fillPinyin: 'jīnglì', context: 'Kể lại kỷ niệm' },
      { hanzi: '我决定明年去上海工作一段时间。', pinyin: 'Wǒ juédìng míngnián qù Shànghǎi gōngzuò yí duàn shíjiān.', meaning: 'Tôi quyết định năm sau sang Thượng Hải làm việc một thời gian.', fillTarget: '决定', fillPinyin: 'juédìng', context: 'Chia sẻ quyết định quan trọng' },
      { hanzi: '我的下一个目标是考过HSK四级。', pinyin: 'Wǒ de xià yígè mùbiāo shì kǎoguò HSK sìjí.', meaning: 'Mục tiêu tiếp theo của tôi là thi đậu HSK 4.', fillTarget: '目标', fillPinyin: 'mùbiāo', context: 'Đặt mục tiêu mới' },
      { hanzi: '你对未来有什么计划？', pinyin: 'Nǐ duì wèilái yǒu shénme jìhuà?', meaning: 'Bạn có kế hoạch gì cho tương lai?', fillTarget: '计划', fillPinyin: 'jìhuà', context: 'Hỏi định hướng tương lai' },
      { hanzi: '学会中文给了我很多工作机会。', pinyin: 'Xuéhuì Zhōngwén gěi le wǒ hěn duō gōngzuò jīhuì.', meaning: 'Học được tiếng Trung mang lại cho tôi rất nhiều cơ hội việc làm.', fillTarget: '机会', fillPinyin: 'jīhuì', context: 'Giá trị của ngoại ngữ' },
      { hanzi: '每个人都有自己的梦想。', pinyin: 'Měi gè rén dōu yǒu zìjǐ de mèngxiǎng.', meaning: 'Mỗi người đều có ước mơ của riêng mình.', fillTarget: '梦想', fillPinyin: 'mèngxiǎng', context: 'Trò chuyện sâu về cuộc sống' },
      { hanzi: '多学一门语言真的能改变生活。', pinyin: 'Duō xué yì mén yǔyán zhēn de néng gǎibiàn shēnghuó.', meaning: 'Học thêm một ngôn ngữ thật sự có thể thay đổi cuộc sống.', fillTarget: '改变', fillPinyin: 'gǎibiàn', context: 'Cảm nhận cá nhân' },
      { hanzi: '希望以后我们还有机会再见面！', pinyin: 'Xīwàng yǐhòu wǒmen hái yǒu jīhuì zài jiànmiàn!', meaning: 'Hy vọng sau này chúng ta còn cơ hội gặp lại nhau!', fillTarget: '希望', fillPinyin: 'xīwàng', context: 'Lời hẹn gặp lại đầy thiện chí' },
      { hanzi: '只要继续努力，你一定会成功。', pinyin: 'Zhǐyào jìxù nǔlì, nǐ yídìng huì chénggōng.', meaning: 'Chỉ cần tiếp tục nỗ lực, bạn nhất định sẽ thành công.', fillTarget: '成功', fillPinyin: 'chénggōng', context: 'Chúc thành công' },
      { hanzi: '以后我想和中国朋友多交流。', pinyin: 'Yǐhòu wǒ xiǎng hé Zhōngguó péngyou duō jiāoliú.', meaning: 'Sau này tôi muốn giao lưu nhiều hơn với bạn bè Trung Quốc.', fillTarget: '以后', fillPinyin: 'yǐhòu', context: 'Nói dự định tương lai' },
      { hanzi: '因为喜欢中国美食，我才开始学中文。', pinyin: 'Yīnwèi xǐhuan Zhōngguó měishí, wǒ cái kāishǐ xué Zhōngwén.', meaning: 'Vì thích ẩm thực Trung Quốc nên tôi mới bắt đầu học tiếng Trung.', fillTarget: '因为', fillPinyin: 'yīnwèi', context: 'Kể lý do học tiếng Trung' },
      { hanzi: '我很忙，但是每天都会抽出半小时学习。', pinyin: 'Wǒ hěn máng, dànshì měitiān dōu huì chōuchū bàn xiǎoshí xuéxí.', meaning: 'Tôi rất bận, nhưng ngày nào cũng dành ra nửa tiếng để học.', fillTarget: '但是', fillPinyin: 'dànshì', context: 'Chia sẻ cách sắp xếp thời gian' },
      { hanzi: '这九十天的坚持让我非常难忘。', pinyin: 'Zhè jiǔshí tiān de jiānchí ràng wǒ fēicháng nánwàng.', meaning: '90 ngày kiên trì này khiến tôi vô cùng khó quên.', fillTarget: '难忘', fillPinyin: 'nánwàng', context: 'Tổng kết hành trình 3 tháng' },
      { hanzi: '为了实现梦想，我会一直努力下去。', pinyin: 'Wèile shíxiàn mèngxiǎng, wǒ huì yìzhí nǔlì xiàqù.', meaning: 'Để thực hiện ước mơ, tôi sẽ luôn nỗ lực tiến lên.', fillTarget: '努力', fillPinyin: 'nǔlì', context: 'Khẳng định quyết tâm' }
    ],
    qas: [
      { questionHanzi: '你为什么开始学中文？', questionPinyin: 'Nǐ wèishénme kāishǐ xué Zhōngwén?', questionMeaning: 'Tại sao bạn bắt đầu học tiếng Trung?', answerHanzi: '因为以后想找更好的工作机会。', answerPinyin: 'Yīnwèi yǐhòu xiǎng zhǎo gèng hǎo de gōngzuò jīhuì.', answerMeaning: 'Vì sau này muốn tìm cơ hội việc làm tốt hơn.' },
      { questionHanzi: '学了三个月，你最大的改变是什么？', questionPinyin: 'Xué le sān gè yuè, nǐ zuìdà de gǎibiàn shì shénme?', questionMeaning: 'Học 3 tháng rồi, thay đổi lớn nhất của bạn là gì?', answerHanzi: '我现在敢开口说，也能用拼音发消息了！', answerPinyin: 'Wǒ xiànzài gǎn kāikǒu shuō, yě néng yòng pīnyīn fā xiāoxi le!', answerMeaning: 'Giờ tôi dám mở miệng nói, và cũng nhắn tin bằng Pinyin được rồi!' },
      { questionHanzi: '你去过中国吗？', questionPinyin: 'Nǐ qùguò Zhōngguó ma?', questionMeaning: 'Bạn đã từng đi Trung Quốc chưa?', answerHanzi: '还没去过，但计划明年去旅游。', answerPinyin: 'Hái méi qùguò, dàn jìhuà míngnián qù lǚyóu.', answerMeaning: 'Chưa từng đi, nhưng lên kế hoạch năm sau đi du lịch.' },
      { questionHanzi: '你的下一个目标是什么？', questionPinyin: 'Nǐ de xià yígè mùbiāo shì shénme?', questionMeaning: 'Mục tiêu tiếp theo của bạn là gì?', answerHanzi: '我希望半年内能看懂中国电视剧。', answerPinyin: 'Wǒ xīwàng bànnián nèi néng kàndǒng Zhōngguó diànshìjù.', answerMeaning: 'Tôi hy vọng trong nửa năm tới có thể xem hiểu phim bộ Trung Quốc.' },
      { questionHanzi: '平时工作那么忙，你是怎么坚持下来的？', questionPinyin: 'Píngshí gōngzuò nàme máng, nǐ shì zěnme jiānchí xiàlái de?', questionMeaning: 'Công việc bận thế, làm sao bạn kiên trì được?', answerHanzi: '虽然很累，但是每天学三十分钟就习惯了。', answerPinyin: 'Suīrán hěn lèi, dànshì měitiān xué sānshí fēnzhōng jiù xíguàn le.', answerMeaning: 'Tuy mệt nhưng mỗi ngày học 30 phút thành quen luôn.' },
      { questionHanzi: '有什么让你最难忘的经历吗？', questionPinyin: 'Yǒu shénme ràng nǐ zuì nánwàng de jīnglì ma?', questionMeaning: 'Có trải nghiệm nào khiến bạn khó quên nhất không?', answerHanzi: '第一次完全用中文和中国人聊了半小时！', answerPinyin: 'Dì yī cì wánquán yòng Zhōngwén hé Zhōngguó rén liáo le bàn xiǎoshí!', answerMeaning: 'Lần đầu trò chuyện hoàn toàn bằng tiếng Trung với người TQ suốt nửa tiếng!' },
      { questionHanzi: '你的梦想是什么？', questionPinyin: 'Nǐ de mèngxiǎng shì shénme?', questionMeaning: 'Ước mơ của bạn là gì?', answerHanzi: '我想开一家做中越贸易的公司。', answerPinyin: 'Wǒ xiǎng kāi yì jiā zuò Zhōng-Yuè màoyì de gōngsī.', answerMeaning: 'Tôi muốn mở một công ty thương mại Trung – Việt.' },
      { questionHanzi: '祝你早日实现目标！', questionPinyin: 'Zhù nǐ zǎorì shíxiàn mùbiāo!', questionMeaning: 'Chúc bạn sớm đạt được mục tiêu!', answerHanzi: '谢谢！我们一起加油努力！', answerPinyin: 'Xièxie! Wǒmen yìqǐ jiāyóu nǔlì!', answerMeaning: 'Cảm ơn! Chúng ta cùng cố gắng nhé!' }
    ]
  }
];
