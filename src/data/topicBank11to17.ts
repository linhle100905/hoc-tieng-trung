import { TopicBank } from './topicBankTypes';

export const TOPIC_BANK_11_TO_17: TopicBank[] = [
  // =========================================================================
  // ẢI 11: SỐ ĐẾM, GIỜ GIẤC & NGÀY THÁNG
  // =========================================================================
  {
    levelNumber: 11,
    topicTitle: 'Số đếm, Giờ giấc & Ngày tháng',
    words: [
      { hanzi: '现在', pinyin: 'xiànzài', hanViet: 'Hiện tại', meaning: 'Bây giờ', tips: 'Hiện (现) + Tại (在). Dùng mở đầu khi hỏi giờ.' },
      { hanzi: '几点', pinyin: 'jǐ diǎn', hanViet: 'Kỷ điểm', meaning: 'Mấy giờ', tips: '点 (diǎn) dùng để chỉ giờ tròn trong tiếng Trung.' },
      { hanzi: '分钟', pinyin: 'fēnzhōng', hanViet: 'Phân chung', meaning: 'Phút (khoảng thời gian)', tips: 'Khác với 分 (phút trên đồng hồ), 分钟 dùng để đếm khoảng thời gian.' },
      { hanzi: '半', pinyin: 'bàn', hanViet: 'Bán', meaning: 'Một nửa, rưỡi (30 phút)', tips: '两点半 = 2 giờ rưỡi (lưu ý dùng 两 thay vì 二 khi nói 2 giờ).' },
      { hanzi: '刻', pinyin: 'kè', hanViet: 'Khắc', meaning: 'Khắc (15 phút)', tips: '一刻 = 15 phút, 三刻 = 45 phút.' },
      { hanzi: '今天', pinyin: 'jīntiān', hanViet: 'Kim thiên', meaning: 'Hôm nay', tips: 'Kim (今 = nay) + Thiên (天 = ngày).' },
      { hanzi: '明天', pinyin: 'míngtiān', hanViet: 'Minh thiên', meaning: 'Ngày mai', tips: 'Minh (明 = sáng) + Thiên (天 = ngày).' },
      { hanzi: '昨天', pinyin: 'zuótiān', hanViet: 'Tạc thiên', meaning: 'Hôm qua', tips: 'Có bộ Nhật (日) bên trái liên quan đến thời gian.' },
      { hanzi: '星期', pinyin: 'xīngqī', hanViet: 'Tinh kỳ', meaning: 'Tuần lễ, thứ trong tuần', tips: '星期一 là thứ Hai, 星期天/星期日 là Chủ nhật.' },
      { hanzi: '周末', pinyin: 'zhōumò', hanViet: 'Chu mạt', meaning: 'Cuối tuần', tips: 'Chu (周 = tuần) + Mạt (末 = cuối).' },
      { hanzi: '月', pinyin: 'yuè', hanViet: 'Nguyệt', meaning: 'Tháng, mặt trăng', tips: '一月 là tháng 1, 十二月 là tháng 12.' },
      { hanzi: '号', pinyin: 'hào', hanViet: 'Hiệu', meaning: 'Ngày (trong văn nói), số hiệu', tips: 'Văn nói dùng 号 (五月五号), văn viết dùng 日 (五月五日).' },
      { hanzi: '年', pinyin: 'nián', hanViet: 'Niên', meaning: 'Năm', tips: '今年 = năm nay, 明年 = năm sau, 去年 = năm ngoái.' },
      { hanzi: '生日', pinyin: 'shēngrì', hanViet: 'Sinh nhật', meaning: 'Sinh nhật', tips: 'Sinh (生) + Nhật (日 = ngày).' },
      { hanzi: '上午', pinyin: 'shàngwǔ', hanViet: 'Thượng ngọ', meaning: 'Buổi sáng (trước 12h)', tips: 'Thượng (trên/trước) + Ngọ (giữa trưa).' },
      { hanzi: '下午', pinyin: 'xiàwǔ', hanViet: 'Hạ ngọ', meaning: 'Buổi chiều', tips: 'Hạ (dưới/sau) + Ngọ (giữa trưa).' },
      { hanzi: '小时', pinyin: 'xiǎoshí', hanViet: 'Tiểu thời', meaning: 'Tiếng đồng hồ (giờ)', tips: '一个小时 = 1 tiếng đồng hồ.' },
      { hanzi: '准时', pinyin: 'zhǔnshí', hanViet: 'Chuẩn thời', meaning: 'Đúng giờ', tips: 'Rất hay dùng khi hẹn gặp đối tác hoặc bạn bè.' }
    ],
    sentences: [
      { hanzi: '请问，现在几点了？', pinyin: 'Qǐngwèn, xiànzài jǐ diǎn le?', meaning: 'Xin hỏi, bây giờ mấy giờ rồi?', fillTarget: '几点', fillPinyin: 'jǐ diǎn', context: 'Hỏi giờ hiện tại' },
      { hanzi: '现在差十分八点。', pinyin: 'Xiànzài chà shí fēn bā diǎn.', meaning: 'Bây giờ là 8 giờ kém 10.', fillTarget: '差', fillPinyin: 'chà', context: 'Nói giờ kém trong tiếng Trung' },
      { hanzi: '我们两点半见面吧。', pinyin: 'Wǒmen liǎng diǎn bàn jiànmiàn ba.', meaning: 'Chúng ta gặp nhau lúc 2 giờ rưỡi nhé.', fillTarget: '两点半', fillPinyin: 'liǎng diǎn bàn', context: 'Chốt giờ hẹn gặp' },
      { hanzi: '今天几月几号？', pinyin: 'Jīntiān jǐ yuè jǐ hào?', meaning: 'Hôm nay là ngày mấy tháng mấy?', fillTarget: '几号', fillPinyin: 'jǐ hào', context: 'Hỏi ngày tháng hôm nay' },
      { hanzi: '今天是十月十五号。', pinyin: 'Jīntiān shì shí yuè shíwǔ hào.', meaning: 'Hôm nay là ngày 15 tháng 10.', fillTarget: '十五号', fillPinyin: 'shíwǔ hào', context: 'Trả lời ngày tháng' },
      { hanzi: '明天是星期几？', pinyin: 'Míngtiān shì xīngqī jǐ?', meaning: 'Ngày mai là thứ mấy?', fillTarget: '星期几', fillPinyin: 'xīngqī jǐ', context: 'Hỏi thứ trong tuần' },
      { hanzi: '明天是星期五，快周末了。', pinyin: 'Míngtiān shì xīngqīwǔ, kuài zhōumò le.', meaning: 'Ngày mai là thứ Sáu, sắp cuối tuần rồi.', fillTarget: '周末', fillPinyin: 'zhōumò', context: 'Nhắc lịch cuối tuần' },
      { hanzi: '你的生日是哪一天？', pinyin: 'Nǐ de shēngrì shì nǎ yì tiān?', meaning: 'Sinh nhật của bạn là ngày nào?', fillTarget: '生日', fillPinyin: 'shēngrì', context: 'Hỏi ngày sinh nhật bạn bè' },
      { hanzi: '我每天学习一个小时中文。', pinyin: 'Wǒ měitiān xuéxí yígè xiǎoshí Zhōngwén.', meaning: 'Mỗi ngày tôi học tiếng Trung một tiếng.', fillTarget: '小时', fillPinyin: 'xiǎoshí', context: 'Nói thời lượng học tập' },
      { hanzi: '等我五分钟，马上到。', pinyin: 'Děng wǒ wǔ fēnzhōng, mǎshàng dào.', meaning: 'Đợi tôi 5 phút, tới ngay đây.', fillTarget: '分钟', fillPinyin: 'fēnzhōng', context: 'Nhắn tin báo sắp đến nơi' },
      { hanzi: '昨天晚上我十一点才睡。', pinyin: 'Zuótiān wǎnshang wǒ shíyī diǎn cái shuì.', meaning: 'Tối hôm qua 11 giờ tôi mới ngủ.', fillTarget: '昨天', fillPinyin: 'zuótiān', context: 'Kể chuyện tối hôm qua' },
      { hanzi: '下个月我要去中国出差。', pinyin: 'Xià gè yuè wǒ yào qù Zhōngguó chūchāi.', meaning: 'Tháng sau tôi phải đi Trung Quốc công tác.', fillTarget: '下个月', fillPinyin: 'xià gè yuè', context: 'Nói kế hoạch tháng tới' },
      { hanzi: '会议上午九点一刻开始。', pinyin: 'Huìyì shàngwǔ jiǔ diǎn yí kè kāishǐ.', meaning: 'Cuộc họp bắt đầu lúc 9 giờ 15 sáng.', fillTarget: '一刻', fillPinyin: 'yí kè', context: 'Báo giờ họp chính xác' },
      { hanzi: '下午四点你有时间吗？', pinyin: 'Xiàwǔ sì diǎn nǐ yǒu shíjiān ma?', meaning: '4 giờ chiều bạn có thời gian không?', fillTarget: '下午', fillPinyin: 'xiàwǔ', context: 'Hỏi lịch rảnh buổi chiều' },
      { hanzi: '请大家准时到达。', pinyin: 'Qǐng dàjiā zhǔnshí dàodá.', meaning: 'Mời mọi người có mặt đúng giờ.', fillTarget: '准时', fillPinyin: 'zhǔnshí', context: 'Nhắn nhóm hẹn giờ' },
      { hanzi: '今年是我学中文的第一年。', pinyin: 'Jīnnián shì wǒ xué Zhōngwén de dì yī nián.', meaning: 'Năm nay là năm đầu tiên tôi học tiếng Trung.', fillTarget: '今年', fillPinyin: 'jīnnián', context: 'Chia sẻ tiến độ học' },
      { hanzi: '我们上星期刚见过面。', pinyin: 'Wǒmen shàng xīngqī gāng jiànguò miàn.', meaning: 'Tuần trước chúng tôi vừa mới gặp nhau.', fillTarget: '星期', fillPinyin: 'xīngqī', context: 'Nhắc lại cuộc hẹn tuần trước' },
      { hanzi: '从这里到机场要半个小时。', pinyin: 'Cóng zhèlǐ dào jīchǎng yào bàn gè xiǎoshí.', meaning: 'Từ đây đến sân bay mất nửa tiếng.', fillTarget: '半', fillPinyin: 'bàn', context: 'Ước lượng thời gian di chuyển' }
    ],
    qas: [
      { questionHanzi: '请问现在几点了？', questionPinyin: 'Qǐngwèn xiànzài jǐ diǎn le?', questionMeaning: 'Xin hỏi bây giờ mấy giờ rồi?', answerHanzi: '现在上午十点半。', answerPinyin: 'Xiànzài shàngwǔ shí diǎn bàn.', answerMeaning: 'Bây giờ là 10 giờ rưỡi sáng.' },
      { questionHanzi: '今天星期几？', questionPinyin: 'Jīntiān xīngqī jǐ?', questionMeaning: 'Hôm nay thứ mấy?', answerHanzi: '今天星期三。', answerPinyin: 'Jīntiān xīngqīsān.', answerMeaning: 'Hôm nay là thứ Tư.' },
      { questionHanzi: '我们几点见面合适？', questionPinyin: 'Wǒmen jǐ diǎn jiànmiàn héshì?', questionMeaning: 'Chúng ta gặp nhau mấy giờ thì tiện?', answerHanzi: '下午三点半可以吗？', answerPinyin: 'Xiàwǔ sān diǎn bàn kěyǐ ma?', answerMeaning: '3 giờ rưỡi chiều có được không?' },
      { questionHanzi: '你还要等多久？', questionPinyin: 'Nǐ hái yào děng duōjiǔ?', questionMeaning: 'Bạn còn phải đợi bao lâu nữa?', answerHanzi: '再等十分钟就好了。', answerPinyin: 'Zài děng shí fēnzhōng jiù hǎo le.', answerMeaning: 'Đợi thêm 10 phút nữa là xong.' },
      { questionHanzi: '你的生日是几月几号？', questionPinyin: 'Nǐ de shēngrì shì jǐ yuè jǐ hào?', questionMeaning: 'Sinh nhật bạn ngày mấy tháng mấy?', answerHanzi: '我的生日是八月十二号。', answerPinyin: 'Wǒ de shēngrì shì bā yuè shí’èr hào.', answerMeaning: 'Sinh nhật tôi là ngày 12 tháng 8.' },
      { questionHanzi: '周末你有什么安排？', questionPinyin: 'Zhōumò nǐ yǒu shénme ānpái?', questionMeaning: 'Cuối tuần bạn có kế hoạch gì?', answerHanzi: '我想在家好好休息。', answerPinyin: 'Wǒ xiǎng zài jiā hǎohāo xiūxi.', answerMeaning: 'Tôi muốn ở nhà nghỉ ngơi thật tốt.' },
      { questionHanzi: '去公司要多长时间？', questionPinyin: 'Qù gōngsī yào duō cháng shíjiān?', questionMeaning: 'Đến công ty mất bao lâu?', answerHanzi: '坐地铁大概半个小时。', answerPinyin: 'Zuò dìtiě dàgài bàn gè xiǎoshí.', answerMeaning: 'Đi tàu điện ngầm khoảng nửa tiếng.' },
      { questionHanzi: '明天能准时到吗？', questionPinyin: 'Míngtiān néng zhǔnshí dào ma?', questionMeaning: 'Ngày mai có thể đến đúng giờ không?', answerHanzi: '没问题，我一定准时到。', answerPinyin: 'Méi wèntí, wǒ yídìng zhǔnshí dào.', answerMeaning: 'Không vấn đề gì, tôi nhất định đến đúng giờ.' }
    ]
  },

  // =========================================================================
  // ẢI 12: GIA ĐÌNH & NGƯỜI THÂN
  // =========================================================================
  {
    levelNumber: 12,
    topicTitle: 'Gia đình & Người thân',
    words: [
      { hanzi: '家', pinyin: 'jiā', hanViet: 'Gia', meaning: 'Nhà, gia đình', tips: 'Mái nhà (宀) che chở con lợn (豕) bên dưới — biểu tượng của gia đình ấm no.' },
      { hanzi: '爸爸', pinyin: 'bàba', hanViet: 'Ba ba', meaning: 'Bố, ba', tips: 'Âm tiết thứ hai đọc thanh nhẹ.' },
      { hanzi: '妈妈', pinyin: 'māma', hanViet: 'Ma ma', meaning: 'Mẹ, má', tips: 'Bộ Nữ (女) kết hợp chữ Mã (马) mượn âm.' },
      { hanzi: '哥哥', pinyin: 'gēge', hanViet: 'Ca ca', meaning: 'Anh trai', tips: 'Tiếng Trung phân biệt rõ anh trai (哥哥) và em trai (弟弟).' },
      { hanzi: '姐姐', pinyin: 'jiějie', hanViet: 'Tỷ tỷ', meaning: 'Chị gái', tips: 'Có bộ Nữ (女) bên trái.' },
      { hanzi: '弟弟', pinyin: 'dìdi', hanViet: 'Đệ đệ', meaning: 'Em trai', tips: 'Huynh đệ (兄弟) = anh em trai.' },
      { hanzi: '妹妹', pinyin: 'mèimei', hanViet: 'Muội muội', meaning: 'Em gái', tips: 'Tỷ muội (姐妹) = chị em gái.' },
      { hanzi: '爷爷', pinyin: 'yéye', hanViet: 'Gia gia', meaning: 'Ông nội', tips: 'Phân biệt với ông ngoại là 外公 (wàigōng).' },
      { hanzi: '奶奶', pinyin: 'nǎinai', hanViet: 'Nãi nãi', meaning: 'Bà nội', tips: 'Phân biệt với bà ngoại là 外婆 (wàipó).' },
      { hanzi: '丈夫', pinyin: 'zhàngfu', hanViet: 'Trượng phu', meaning: 'Chồng (trang trọng)', tips: 'Văn nói thân mật thường gọi 老公 (lǎogōng).' },
      { hanzi: '妻子', pinyin: 'qīzi', hanViet: 'Thê tử', meaning: 'Vợ (trang trọng)', tips: 'Văn nói thân mật thường gọi 老婆 (lǎopo).' },
      { hanzi: '孩子', pinyin: 'háizi', hanViet: 'Hài tử', meaning: 'Con cái, trẻ em', tips: 'Con trai là 儿子 (érzi), con gái là 女儿 (nǚ’ér).' },
      { hanzi: '结婚', pinyin: 'jiéhūn', hanViet: 'Kết hôn', meaning: 'Kết hôn, cưới', tips: 'Đã kết hôn: 已经结婚了.' },
      { hanzi: '单身', pinyin: 'dānshēn', hanViet: 'Đơn thân', meaning: 'Độc thân', tips: 'Đơn (单 = một mình) + Thân (身 = bản thân).' },
      { hanzi: '照顾', pinyin: 'zhàogù', hanViet: 'Chiếu cố', meaning: 'Chăm sóc, trông nom', tips: 'Rất hay dùng khi hỏi thăm gia đình: 照顾好自己 (chăm sóc tốt bản thân).' },
      { hanzi: '父母', pinyin: 'fùmǔ', hanViet: 'Phụ mẫu', meaning: 'Bố mẹ (cha mẹ)', tips: 'Từ gộp lịch sự của 爸爸 và 妈妈.' },
      { hanzi: '老家', pinyin: 'lǎojiā', hanViet: 'Lão gia', meaning: 'Quê nhà, quê hương', tips: '回老家 = về quê.' },
      { hanzi: '幸福', pinyin: 'xìngfú', hanViet: 'Hạnh phúc', meaning: 'Hạnh phúc', tips: 'Hạnh (幸) + Phúc (福).' }
    ],
    sentences: [
      { hanzi: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', meaning: 'Nhà bạn có mấy người?', fillTarget: '几口人', fillPinyin: 'jǐ kǒu rén', context: 'Hỏi số thành viên trong gia đình (dùng lượng từ 口)' },
      { hanzi: '我家有四口人：爸爸、妈妈、姐姐和我。', pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', meaning: 'Nhà tôi có 4 người: bố, mẹ, chị gái và tôi.', fillTarget: '姐姐', fillPinyin: 'jiějie', context: 'Giới thiệu gia đình' },
      { hanzi: '我有一个哥哥和一个妹妹。', pinyin: 'Wǒ yǒu yígè gēge hé yígè mèimei.', meaning: 'Tôi có một anh trai và một em gái.', fillTarget: '哥哥', fillPinyin: 'gēge', context: 'Nói về anh chị em' },
      { hanzi: '我父母都住在老家。', pinyin: 'Wǒ fùmǔ dōu zhù zài lǎojiā.', meaning: 'Bố mẹ tôi đều sống ở quê.', fillTarget: '老家', fillPinyin: 'lǎojiā', context: 'Kể nơi bố mẹ đang sống' },
      { hanzi: '你结婚了吗？', pinyin: 'Nǐ jiéhūn le ma?', meaning: 'Bạn kết hôn chưa?', fillTarget: '结婚', fillPinyin: 'jiéhūn', context: 'Hỏi thăm tình trạng hôn nhân' },
      { hanzi: '我还没有结婚，现在单身。', pinyin: 'Wǒ hái méiyǒu jiéhūn, xiànzài dānshēn.', meaning: 'Tôi vẫn chưa kết hôn, hiện đang độc thân.', fillTarget: '单身', fillPinyin: 'dānshēn', context: 'Trả lời tình trạng hôn nhân' },
      { hanzi: '这是我妻子和孩子。', pinyin: 'Zhè shì wǒ qīzi hé háizi.', meaning: 'Đây là vợ và con tôi.', fillTarget: '妻子', fillPinyin: 'qīzi', context: 'Giới thiệu gia đình nhỏ' },
      { hanzi: '我丈夫是一名医生。', pinyin: 'Wǒ zhàngfu shì yì míng yīshēng.', meaning: 'Chồng tôi là một bác sĩ.', fillTarget: '丈夫', fillPinyin: 'zhàngfu', context: 'Giới thiệu nghề nghiệp của chồng' },
      { hanzi: '爷爷奶奶身体都很好。', pinyin: 'Yéye nǎinai shēntǐ dōu hěn hǎo.', meaning: 'Ông bà nội sức khỏe đều rất tốt.', fillTarget: '奶奶', fillPinyin: 'nǎinai', context: 'Kể về ông bà' },
      { hanzi: '弟弟今年上大学二年级。', pinyin: 'Dìdi jīnnián shàng dàxué èr niánjí.', meaning: 'Em trai năm nay học đại học năm hai.', fillTarget: '弟弟', fillPinyin: 'dìdi', context: 'Nói về em trai' },
      { hanzi: '妈妈做的菜特别好吃。', pinyin: 'Māma zuò de cài tèbié hǎochī.', meaning: 'Món mẹ nấu đặc biệt ngon.', fillTarget: '妈妈', fillPinyin: 'māma', context: 'Khen món ăn gia đình' },
      { hanzi: '爸爸每天早上都去公园散步。', pinyin: 'Bàba měitiān zǎoshang dōu qù gōngyuán sànbù.', meaning: 'Sáng nào bố cũng ra công viên đi dạo.', fillTarget: '爸爸', fillPinyin: 'bàba', context: 'Kể thói quen của bố' },
      { hanzi: '我在家帮妈妈照顾妹妹。', pinyin: 'Wǒ zài jiā bāng māma zhàogù mèimei.', meaning: 'Tôi ở nhà phụ mẹ trông em gái.', fillTarget: '照顾', fillPinyin: 'zhàogù', context: 'Nói về việc giúp đỡ gia đình' },
      { hanzi: '春节我要回老家看父母。', pinyin: 'Chūnjié wǒ yào huí lǎojiā kàn fùmǔ.', meaning: 'Tết Nguyên Đán tôi sẽ về quê thăm bố mẹ.', fillTarget: '父母', fillPinyin: 'fùmǔ', context: 'Nói kế hoạch về quê ăn Tết' },
      { hanzi: '他们一家人过得很幸福。', pinyin: 'Tāmen yì jiā rén guò de hěn xìngfú.', meaning: 'Gia đình họ sống rất hạnh phúc.', fillTarget: '幸福', fillPinyin: 'xìngfú', context: 'Chúc phúc hoặc nhận xét về gia đình' },
      { hanzi: '家里人都很支持我的工作。', pinyin: 'Jiālǐ rén dōu hěn zhīchí wǒ de gōngzuò.', meaning: 'Mọi người trong nhà đều rất ủng hộ công việc của tôi.', fillTarget: '家', fillPinyin: 'jiā', context: 'Chia sẻ chuyện gia đình' },
      { hanzi: '孩子今年六岁了。', pinyin: 'Háizi jīnnián liù suì le.', meaning: 'Cháu nhỏ năm nay 6 tuổi rồi.', fillTarget: '孩子', fillPinyin: 'háizi', context: 'Nói tuổi của con' },
      { hanzi: '出门在外要照顾好自己。', pinyin: 'Chūmén zàiwài yào zhàogù hǎo zìjǐ.', meaning: 'Ra ngoài sống xa nhà phải chăm sóc tốt bản thân nhé.', fillTarget: '照顾好', fillPinyin: 'zhàogù hǎo', context: 'Lời dặn dò ấm áp' }
    ],
    qas: [
      { questionHanzi: '你家有几口人？', questionPinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', questionMeaning: 'Nhà bạn có mấy người?', answerHanzi: '我家有四口人，父母、妹妹和我。', answerPinyin: 'Wǒ jiā yǒu sì kǒu rén, fùmǔ, mèimei hé wǒ.', answerMeaning: 'Nhà tôi có 4 người: bố mẹ, em gái và tôi.' },
      { questionHanzi: '你有兄弟姐妹吗？', questionPinyin: 'Nǐ yǒu xiōngdì jiěmèi ma?', questionMeaning: 'Bạn có anh chị em không?', answerHanzi: '我有一个姐姐，没有弟弟。', answerPinyin: 'Wǒ yǒu yígè jiějie, méiyǒu dìdi.', answerMeaning: 'Tôi có một chị gái, không có em trai.' },
      { questionHanzi: '你和父母住在一起吗？', questionPinyin: 'Nǐ hé fùmǔ zhù zài yìqǐ ma?', questionMeaning: 'Bạn có sống cùng bố mẹ không?', answerHanzi: '没有，我一个人在城市工作。', answerPinyin: 'Méiyǒu, wǒ yígè rén zài chéngshì gōngzuò.', answerMeaning: 'Không, tôi sống một mình làm việc ở thành phố.' },
      { questionHanzi: '你爸妈身体还好吗？', questionPinyin: 'Nǐ bàmā shēntǐ hái hǎo ma?', questionMeaning: 'Sức khỏe bố mẹ bạn vẫn tốt chứ?', answerHanzi: '他们身体都挺好的，谢谢关心！', answerPinyin: 'Tāmen shēntǐ dōu tǐng hǎo de, xièxie guānxīn!', answerMeaning: 'Sức khỏe họ đều rất ổn, cảm ơn bạn đã quan tâm!' },
      { questionHanzi: '你老家在哪里？', questionPinyin: 'Nǐ lǎojiā zài nǎlǐ?', questionMeaning: 'Quê bạn ở đâu?', answerHanzi: '我老家在越南中部。', answerPinyin: 'Wǒ lǎojiā zài Yuènán zhōngbù.', answerMeaning: 'Quê tôi ở miền Trung Việt Nam.' },
      { questionHanzi: '你经常回老家吗？', questionPinyin: 'Nǐ jīngcháng huí lǎojiā ma?', questionMeaning: 'Bạn có hay về quê không?', answerHanzi: '大概两个月回去一次。', answerPinyin: 'Dàgài liǎng gè yuè huíqù yí cì.', answerMeaning: 'Khoảng hai tháng tôi về một lần.' },
      { questionHanzi: '你结婚了吗？', questionPinyin: 'Nǐ jiéhūn le ma?', questionMeaning: 'Bạn lập gia đình chưa?', answerHanzi: '还没呢，我还是单身。', answerPinyin: 'Hái méi ne, wǒ háishì dānshēn.', answerMeaning: 'Chưa đâu, tôi vẫn còn độc thân.' },
      { questionHanzi: '你姐姐做什么工作？', questionPinyin: 'Nǐ jiějie zuò shénme gōngzuò?', questionMeaning: 'Chị gái bạn làm nghề gì?', answerHanzi: '她是小学老师。', answerPinyin: 'Tā shì xiǎoxué lǎoshī.', answerMeaning: 'Chị ấy là giáo viên tiểu học.' }
    ]
  },

  // =========================================================================
  // ẢI 13: THỜI TIẾT & BỐN MÙA
  // =========================================================================
  {
    levelNumber: 13,
    topicTitle: 'Thời tiết & Bốn mùa',
    words: [
      { hanzi: '天气', pinyin: 'tiānqì', hanViet: 'Thiên khí', meaning: 'Thời tiết', tips: 'Thiên (trời) + Khí (khí hậu). Chủ đề mở lời phổ biến nhất.' },
      { hanzi: '热', pinyin: 'rè', hanViet: 'Nhiệt', meaning: 'Nóng', tips: 'Bên dưới có 4 chấm Hỏa (灬) biểu trưng cho lửa/nhiệt.' },
      { hanzi: '冷', pinyin: 'lěng', hanViet: 'Lãnh', meaning: 'Lạnh', tips: 'Có bộ Băng (冫 = hai chấm băng) bên trái.' },
      { hanzi: '暖和', pinyin: 'nuǎnhuo', hanViet: 'Noãn hòa', meaning: 'Ấm áp', tips: 'Dùng cho thời tiết mát ấm dễ chịu.' },
      { hanzi: '凉快', pinyin: 'liángkuai', hanViet: 'Lương khoái', meaning: 'Mát mẻ', tips: 'Mùa thu hoặc buổi tối có gió gọi là 凉快.' },
      { hanzi: '下雨', pinyin: 'xiàyǔ', hanViet: 'Hạ vũ', meaning: 'Trời mưa', tips: 'Hạ (下 = rơi xuống) + Vũ (雨 = mưa).' },
      { hanzi: '下雪', pinyin: 'xiàxuě', hanViet: 'Hạ tuyết', meaning: 'Tuyết rơi', tips: 'Tuyết (雪) có bộ Vũ (雨) ở trên.' },
      { hanzi: '刮风', pinyin: 'guāfēng', hanViet: 'Quát phong', meaning: 'Gió thổi', tips: 'Phong (风) là gió. 刮大风 = gió thổi rất to.' },
      { hanzi: '晴天', pinyin: 'qíngtiān', hanViet: 'Tình thiên', meaning: 'Trời nắng đẹp, quang đãng', tips: 'Chữ 晴 có bộ Nhật (日 = mặt trời).' },
      { hanzi: '阴天', pinyin: 'yīntiān', hanViet: 'Âm thiên', meaning: 'Trời râm, nhiều mây', tips: 'Âm (阴) đối lập với Dương/Nắng.' },
      { hanzi: '春天', pinyin: 'chūntiān', hanViet: 'Xuân thiên', meaning: 'Mùa xuân', tips: 'Xuân (春) + Thiên (天).' },
      { hanzi: '夏天', pinyin: 'xiàtiān', hanViet: 'Hạ thiên', meaning: 'Mùa hè', tips: 'Hạ (夏) + Thiên (天).' },
      { hanzi: '秋天', pinyin: 'qiūtiān', hanViet: 'Thu thiên', meaning: 'Mùa thu', tips: 'Hòa (禾 = lúa) + Hỏa (火) = mùa gặt lúa chín đỏ.' },
      { hanzi: '冬天', pinyin: 'dōngtiān', hanViet: 'Đông thiên', meaning: 'Mùa đông', tips: 'Có 2 chấm băng ở dưới chỉ mùa lạnh.' },
      { hanzi: '雨伞', pinyin: 'yǔsǎn', hanViet: 'Vũ tán', meaning: 'Cái ô, cây dù', tips: 'Chữ 伞 nhìn giống hệt hình chiếc ô đang bung ra!' },
      { hanzi: '温度', pinyin: 'wēndù', hanViet: 'Ôn độ', meaning: 'Nhiệt độ', tips: '三十度 = 30 độ.' },
      { hanzi: '预报', pinyin: 'yùbào', hanViet: 'Dự báo', meaning: 'Dự báo', tips: '天气预报 = Dự báo thời tiết.' },
      { hanzi: '舒服', pinyin: 'shūfu', hanViet: 'Thư phục', meaning: 'Thoải mái, dễ chịu', tips: 'Dùng cho cả thời tiết, quần áo và sức khỏe.' }
    ],
    sentences: [
      { hanzi: '今天天气怎么样？', pinyin: 'Jīntiān tiānqì zěnmeyàng?', meaning: 'Thời tiết hôm nay thế nào?', fillTarget: '天气', fillPinyin: 'tiānqì', context: 'Hỏi tình hình thời tiết' },
      { hanzi: '今天太热了，三十八度！', pinyin: 'Jīntiān tài rè le, sānshíbā dù!', meaning: 'Hôm nay nóng quá, 38 độ lận!', fillTarget: '太热了', fillPinyin: 'tài rè le', context: 'Than trời nóng bức' },
      { hanzi: '外边很冷，多穿点衣服。', pinyin: 'Wàibian hěn lěng, duō chuān diǎn yīfu.', meaning: 'Bên ngoài lạnh lắm, mặc thêm đồ vào nhé.', fillTarget: '很冷', fillPinyin: 'hěn lěng', context: 'Nhắc người thân giữ ấm' },
      { hanzi: '天气预报说明天会下雨。', pinyin: 'Tiānqì yùbào shuō míngtiān huì xiàyǔ.', meaning: 'Dự báo thời tiết nói ngày mai sẽ mưa.', fillTarget: '预报', fillPinyin: 'yùbào', context: 'Xem dự báo thời tiết' },
      { hanzi: '出门别忘了带雨伞。', pinyin: 'Chūmén bié wàng le dài yǔsǎn.', meaning: 'Ra ngoài đừng quên mang theo ô nhé.', fillTarget: '雨伞', fillPinyin: 'yǔsǎn', context: 'Nhắc mang ô khi trời sắp mưa' },
      { hanzi: '北京的冬天经常下雪。', pinyin: 'Běijīng de dōngtiān jīngcháng xiàxuě.', meaning: 'Mùa đông ở Bắc Kinh thường có tuyết rơi.', fillTarget: '下雪', fillPinyin: 'xiàxuě', context: 'Nói về khí hậu miền Bắc Trung Quốc' },
      { hanzi: '今天刮大风，灰尘很多。', pinyin: 'Jīntiān guā dàfēng, huīchén hěn duō.', meaning: 'Hôm nay gió lớn, bụi rất nhiều.', fillTarget: '刮', fillPinyin: 'guā', context: 'Mô tả trời nổi gió' },
      { hanzi: '我最喜欢秋天，不冷也不热。', pinyin: 'Wǒ zuì xǐhuan qiūtiān, bù lěng yě bú rè.', meaning: 'Tôi thích mùa thu nhất, không lạnh cũng không nóng.', fillTarget: '秋天', fillPinyin: 'qiūtiān', context: 'Chia sẻ mùa yêu thích' },
      { hanzi: '春天来了，花都开了。', pinyin: 'Chūntiān lái le, huā dōu kāi le.', meaning: 'Mùa xuân đến rồi, hoa đều nở hết rồi.', fillTarget: '春天', fillPinyin: 'chūntiān', context: 'Tả cảnh mùa xuân' },
      { hanzi: '胡志明市一年到头都很暖和。', pinyin: 'Húzhìmíng shì yìnián dàotóu dōu hěn nuǎnhuo.', meaning: 'TP.HCM quanh năm đều rất ấm áp.', fillTarget: '暖和', fillPinyin: 'nuǎnhuo', context: 'Giới thiệu khí hậu miền Nam' },
      { hanzi: '晚上的风吹着真凉快。', pinyin: 'Wǎnshang de fēng chuī zhe zhēn liángkuai.', meaning: 'Gió buổi tối thổi thật mát mẻ.', fillTarget: '凉快', fillPinyin: 'liángkuai', context: 'Tận hưởng không khí buổi tối' },
      { hanzi: '今天是晴天，适合出去拍照。', pinyin: 'Jīntiān shì qíngtiān, shìhé chūqù pāizhào.', meaning: 'Hôm nay trời nắng đẹp, hợp ra ngoài chụp ảnh.', fillTarget: '晴天', fillPinyin: 'qíngtiān', context: 'Rủ bạn đi chơi ngày nắng' },
      { hanzi: '刚才还是晴天，突然变成阴天了。', pinyin: 'Gāngcái háishì qíngtiān, tūrán biànchéng yīntiān le.', meaning: 'Lúc nãy còn nắng mà tự dưng chuyển âm u rồi.', fillTarget: '阴天', fillPinyin: 'yīntiān', context: 'Nhận xét thời tiết đổi đột ngột' },
      { hanzi: '越南的夏天比冬天热得多。', pinyin: 'Yuènán de xiàtiān bǐ dōngtiān rè de duō.', meaning: 'Mùa hè ở Việt Nam nóng hơn mùa đông nhiều.', fillTarget: '夏天', fillPinyin: 'xiàtiān', context: 'So sánh thời tiết hai mùa' },
      { hanzi: '今天温度下降了五度。', pinyin: 'Jīntiān wēndù xiàjiàng le wǔ dù.', meaning: 'Hôm nay nhiệt độ giảm 5 độ rồi.', fillTarget: '温度', fillPinyin: 'wēndù', context: 'Nói về việc trời trở lạnh' },
      { hanzi: '这种天气待在家里最舒服。', pinyin: 'Zhè zhǒng tiānqì dāi zài jiālǐ zuì shūfu.', meaning: 'Thời tiết này ở lì trong nhà là sướng nhất.', fillTarget: '舒服', fillPinyin: 'shūfu', context: 'Tâm sự ngày mưa' },
      { hanzi: '外边雨越下越大了。', pinyin: 'Wàibian yǔ yuè xià yuè dà le.', meaning: 'Ngoài trời mưa càng lúc càng to rồi.', fillTarget: '越下越大', fillPinyin: 'yuè xià yuè dà', context: 'Mô tả cơn mưa to dần' },
      { hanzi: '冬天我喜欢吃热腾腾的火锅。', pinyin: 'Dōngtiān wǒ xǐhuan chī rètēngtēng de huǒguō.', meaning: 'Mùa đông tôi thích ăn lẩu nóng hổi.', fillTarget: '冬天', fillPinyin: 'dōngtiān', context: 'Nói sở thích ăn uống theo mùa' }
    ],
    qas: [
      { questionHanzi: '今天外边天气怎么样？', questionPinyin: 'Jīntiān wàibian tiānqì zěnmeyàng?', questionMeaning: 'Ngoài trời hôm nay thời tiết thế nào?', answerHanzi: '晴天，有点儿热。', answerPinyin: 'Qíngtiān, yǒudiǎnr rè.', answerMeaning: 'Trời nắng đẹp, hơi nóng một chút.' },
      { questionHanzi: '明天会下雨吗？', questionPinyin: 'Míngtiān huì xiàyǔ ma?', questionMeaning: 'Ngày mai có mưa không?', answerHanzi: '天气预报说下午有小雨。', answerPinyin: 'Tiānqì yùbào shuō xiàwǔ yǒu xiǎoyǔ.', answerMeaning: 'Dự báo thời tiết bảo chiều có mưa nhỏ.' },
      { questionHanzi: '你最喜欢哪个季节？', questionPinyin: 'Nǐ zuì xǐhuan nǎge jìjié?', questionMeaning: 'Bạn thích mùa nào nhất?', answerHanzi: '我最喜欢凉快的秋天。', answerPinyin: 'Wǒ zuì xǐhuan liángkuai de qiūtiān.', answerMeaning: 'Tôi thích mùa thu mát mẻ nhất.' },
      { questionHanzi: '河内的冬天冷不冷？', questionPinyin: 'Hénèi de dōngtiān lěng bu lěng?', questionMeaning: 'Mùa đông ở Hà Nội có lạnh không?', answerHanzi: '挺冷的，有时候只有十度。', answerPinyin: 'Tǐng lěng de, yǒushíhou zhǐyǒu shí dù.', answerMeaning: 'Khá lạnh đấy, có lúc chỉ 10 độ thôi.' },
      { questionHanzi: '下雨了，你带伞了吗？', questionPinyin: 'Xiàyǔ le, nǐ dài sǎn le ma?', questionMeaning: 'Trời mưa rồi, bạn có mang ô không?', answerHanzi: '带了，我们一起打伞吧！', answerPinyin: 'Dài le, wǒmen yìqǐ dǎsǎn ba!', answerMeaning: 'Có mang, mình che chung ô nhé!' },
      { questionHanzi: '你看过下雪吗？', questionPinyin: 'Nǐ kànguò xiàxuě ma?', questionMeaning: 'Bạn đã từng thấy tuyết rơi chưa?', answerHanzi: '还没有，我很想去看雪。', answerPinyin: 'Hái méiyǒu, wǒ hěn xiǎng qù kàn xuě.', answerMeaning: 'Vẫn chưa, tôi rất muốn đi ngắm tuyết.' },
      { questionHanzi: '今天多少度？', questionPinyin: 'Jīntiān duōshao dù?', questionMeaning: 'Hôm nay bao nhiêu độ?', answerHanzi: '大概二十六度，很舒服。', answerPinyin: 'Dàgài èrshíliù dù, hěn shūfu.', answerMeaning: 'Khoảng 26 độ, rất dễ chịu.' },
      { questionHanzi: '风大吗，需要穿外套吗？', questionPinyin: 'Fēng dà ma, xūyào chuān wàitào ma?', questionMeaning: 'Gió có to không, cần mặc áo khoác không?', answerHanzi: '有点刮风，穿件薄外套吧。', answerPinyin: 'Yǒudiǎn guāfēng, chuān jiàn báo wàitào ba.', answerMeaning: 'Hơi có gió đấy, mặc thêm cái áo khoác mỏng đi.' }
    ]
  },

  // =========================================================================
  // ẢI 14: HOẠT ĐỘNG HẰNG NGÀY & THÓI QUEN
  // =========================================================================
  {
    levelNumber: 14,
    topicTitle: 'Hoạt động hằng ngày & Thói quen',
    words: [
      { hanzi: '起床', pinyin: 'qǐchuáng', hanViet: 'Khởi sàng', meaning: 'Thức dậy, rời khỏi giường', tips: 'Khởi (起 = đứng dậy) + Sàng (床 = cái giường).' },
      { hanzi: '刷牙', pinyin: 'shuāyá', hanViet: 'Xoát nha', meaning: 'Đánh răng', tips: 'Nha (牙) là răng — giống trong "nha sĩ".' },
      { hanzi: '洗脸', pinyin: 'xǐliǎn', hanViet: 'Tẩy kiểm', meaning: 'Rửa mặt', tips: '洗 (rửa) dùng cho 洗手 (rửa tay), 洗澡 (tắm).' },
      { hanzi: '早饭', pinyin: 'zǎofàn', hanViet: 'Tảo phạn', meaning: 'Bữa sáng', tips: '午饭 (bữa trưa), 晚饭 (bữa tối).' },
      { hanzi: '上班', pinyin: 'shàngbān', hanViet: 'Thượng ban', meaning: 'Đi làm', tips: '下班 (xiàbān) là tan làm.' },
      { hanzi: '下班', pinyin: 'xiàbān', hanViet: 'Hạ ban', meaning: 'Tan làm, hết ca', tips: 'Câu hỏi cửa miệng buổi chiều: 你下班了吗？' },
      { hanzi: '做饭', pinyin: 'zuòfàn', hanViet: 'Tác phạn', meaning: 'Nấu cơm, nấu ăn', tips: '做 (làm) + 饭 (cơm).' },
      { hanzi: '打扫', pinyin: 'dǎsǎo', hanViet: 'Đả tảo', meaning: 'Quét dọn, dọn dẹp', tips: '打扫房间 = dọn dẹp phòng.' },
      { hanzi: '洗衣服', pinyin: 'xǐ yīfu', hanViet: 'Tẩy y phục', meaning: 'Giặt quần áo', tips: '洗衣机 = máy giặt.' },
      { hanzi: '洗澡', pinyin: 'xǐzǎo', hanViet: 'Tẩy táo', meaning: 'Tắm rửa', tips: 'Cả hai chữ đều có bộ Thủy (氵 = nước).' },
      { hanzi: '睡觉', pinyin: 'shuìjiào', hanViet: 'Thụy giác', meaning: 'Đi ngủ', tips: 'Lưu ý chữ 觉 đọc là jiào (ngủ), khác với 觉得 (juéde = cảm thấy).' },
      { hanzi: '熬夜', pinyin: 'áoyè', hanViet: 'Ngao dạ', meaning: 'Thức khuya', tips: '别熬夜 = Đừng thức khuya nhé (câu cực hay dùng khi nhắn tin!).' },
      { hanzi: '刷手机', pinyin: 'shuā shǒujī', hanViet: 'Xoát thủ cơ', meaning: 'Lướt điện thoại', tips: 'Từ đời sống hiện đại cực kỳ phổ biến.' },
      { hanzi: '散步', pinyin: 'sànbù', hanViet: 'Tán bộ', meaning: 'Đi dạo', tips: 'Tán (散) + Bộ (步 = bước chân).' },
      { hanzi: '经常', pinyin: 'jīngcháng', hanViet: 'Kinh thường', meaning: 'Thường xuyên', tips: 'Đặt trước động từ để chỉ thói quen.' },
      { hanzi: '总是', pinyin: 'zǒngshì', hanViet: 'Tổng thị', meaning: 'Luôn luôn', tips: 'Mức độ cao hơn 经常.' },
      { hanzi: '偶尔', pinyin: 'ǒu’ěr', hanViet: 'Ngẫu nhĩ', meaning: 'Thỉnh thoảng, đôi khi', tips: 'Ngẫu nhiên đôi lúc mới làm.' },
      { hanzi: '习惯', pinyin: 'xíguàn', hanViet: 'Tập quán', meaning: 'Thói quen, quen với', tips: '我习惯早起 = Tôi quen dậy sớm rồi.' }
    ],
    sentences: [
      { hanzi: '我每天早上六点半起床。', pinyin: 'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng.', meaning: 'Mỗi sáng tôi thức dậy lúc 6 giờ rưỡi.', fillTarget: '起床', fillPinyin: 'qǐchuáng', context: 'Kể lịch sinh hoạt buổi sáng' },
      { hanzi: '起床以后我先刷牙洗脸。', pinyin: 'Qǐchuáng yǐhòu wǒ xiān shuāyá xǐliǎn.', meaning: 'Sau khi dậy tôi đánh răng rửa mặt trước.', fillTarget: '刷牙', fillPinyin: 'shuāyá', context: 'Mô tả việc làm buổi sáng' },
      { hanzi: '你今天吃早饭了吗？', pinyin: 'Nǐ jīntiān chī zǎofàn le ma?', meaning: 'Hôm nay bạn đã ăn sáng chưa?', fillTarget: '早饭', fillPinyin: 'zǎofàn', context: 'Hỏi thăm bạn bè buổi sáng' },
      { hanzi: '我八点出门去上班。', pinyin: 'Wǒ bā diǎn chūmén qù shàngbān.', meaning: '8 giờ tôi ra khỏi nhà đi làm.', fillTarget: '上班', fillPinyin: 'shàngbān', context: 'Nói giờ đi làm' },
      { hanzi: '你今天几点下班？', pinyin: 'Nǐ jīntiān jǐ diǎn xiàbān?', meaning: 'Hôm nay mấy giờ bạn tan làm?', fillTarget: '下班', fillPinyin: 'xiàbān', context: 'Hẹn bạn sau giờ làm' },
      { hanzi: '下班以后我喜欢自己做饭。', pinyin: 'Xiàbān yǐhòu wǒ xǐhuan zìjǐ zuòfàn.', meaning: 'Tan làm xong tôi thích tự nấu ăn.', fillTarget: '做饭', fillPinyin: 'zuòfàn', context: 'Chia sẻ thói quen buổi tối' },
      { hanzi: '周末我一般会打扫房间。', pinyin: 'Zhōumò wǒ yìbān huì dǎsǎo fángjiān.', meaning: 'Cuối tuần tôi thường dọn dẹp phòng.', fillTarget: '打扫', fillPinyin: 'dǎsǎo', context: 'Kể việc nhà cuối tuần' },
      { hanzi: '我把脏衣服放进洗衣机洗衣服。', pinyin: 'Wǒ bǎ zāng yīfu fàngjìn xǐyījī xǐ yīfu.', meaning: 'Tôi bỏ đồ bẩn vào máy giặt để giặt.', fillTarget: '洗衣服', fillPinyin: 'xǐ yīfu', context: 'Nói về việc giặt giũ' },
      { hanzi: '回家以后我想先洗个澡。', pinyin: 'Huíjiā yǐhòu wǒ xiǎng xiān xǐ gè zǎo.', meaning: 'Về đến nhà tôi muốn đi tắm trước một cái.', fillTarget: '洗个澡', fillPinyin: 'xǐ gè zǎo', context: 'Hội thoại khi vừa về nhà' },
      { hanzi: '晚上别总是刷手机，早点睡觉！', pinyin: 'Wǎnshang bié zǒngshì shuā shǒujī, zǎodiǎn shuìjiào!', meaning: 'Buổi tối đừng cứ lướt điện thoại mãi, đi ngủ sớm đi!', fillTarget: '刷手机', fillPinyin: 'shuā shǒujī', context: 'Nhắc nhở bạn bè hoặc người yêu' },
      { hanzi: '最近工作忙，我经常熬夜。', pinyin: 'Zuìjìn gōngzuò máng, wǒ jīngcháng áoyè.', meaning: 'Dạo này việc bận, tôi thường xuyên thức khuya.', fillTarget: '熬夜', fillPinyin: 'áoyè', context: 'Tâm sự về lịch sinh hoạt' },
      { hanzi: '吃完晚饭我们去楼下散步吧。', pinyin: 'Chīwán wǎnfàn wǒmen qù lóuxià sànbù ba.', meaning: 'Ăn tối xong mình xuống dưới nhà đi dạo nhé.', fillTarget: '散步', fillPinyin: 'sànbù', context: 'Rủ đi dạo sau bữa tối' },
      { hanzi: '我偶尔会叫外卖，不想做饭。', pinyin: 'Wǒ ǒu’ěr huì jiào wàimài, bù xiǎng zuòfàn.', meaning: 'Thỉnh thoảng tôi gọi đồ ship về, lười nấu ăn.', fillTarget: '偶尔', fillPinyin: 'ǒu’ěr', context: 'Nói thói quen ăn uống' },
      { hanzi: '每天学半小时已经成了我的习惯。', pinyin: 'Měitiān xué bàn xiǎoshí yǐjīng chéng le wǒ de xíguàn.', meaning: 'Học nửa tiếng mỗi ngày đã thành thói quen của tôi rồi.', fillTarget: '习惯', fillPinyin: 'xíguàn', context: 'Chia sẻ kỷ luật tự học' },
      { hanzi: '他总是第一个到办公室。', pinyin: 'Tā zǒngshì dì yī gè dào bàngōngshì.', meaning: 'Anh ấy luôn luôn là người đầu tiên đến văn phòng.', fillTarget: '总是', fillPinyin: 'zǒngshì', context: 'Nhận xét đồng nghiệp' },
      { hanzi: '你平时洗脸用冷水还是温水？', pinyin: 'Nǐ píngshí xǐliǎn yòng lěngshuǐ háishì wēnshuǐ?', meaning: 'Bình thường bạn rửa mặt bằng nước lạnh hay nước ấm?', fillTarget: '洗脸', fillPinyin: 'xǐliǎn', context: 'Trò chuyện đời thường' },
      { hanzi: '我经常在通勤路上听中文。', pinyin: 'Wǒ jīngcháng zài tōngqín lùshang tīng Zhōngwén.', meaning: 'Tôi thường nghe tiếng Trung trên đường đi làm.', fillTarget: '经常', fillPinyin: 'jīngcháng', context: 'Chia sẻ bí quyết học ngoại ngữ' },
      { hanzi: '太困了，我要去睡觉了。', pinyin: 'Tài kùn le, wǒ yào qù shuìjiào le.', meaning: 'Buồn ngủ quá rồi, tôi đi ngủ đây.', fillTarget: '睡觉', fillPinyin: 'shuìjiào', context: 'Chào đi ngủ khi chat buổi tối' }
    ],
    qas: [
      { questionHanzi: '你每天几点起床？', questionPinyin: 'Nǐ měitiān jǐ diǎn qǐchuáng?', questionMeaning: 'Mỗi ngày bạn dậy lúc mấy giờ?', answerHanzi: '平时七点起床，周末九点。', answerPinyin: 'Píngshí qī diǎn qǐchuáng, zhōumò jiǔ diǎn.', answerMeaning: 'Ngày thường dậy lúc 7 giờ, cuối tuần 9 giờ.' },
      { questionHanzi: '你下班后一般做什么？', questionPinyin: 'Nǐ xiàbān hòu yìbān zuò shénme?', questionMeaning: 'Sau khi tan làm bạn thường làm gì?', answerHanzi: '先做饭吃，然后学一个小时中文。', answerPinyin: 'Xiān zuòfàn chī, ránhòu xué yígè xiǎoshí Zhōngwén.', answerMeaning: 'Nấu cơm ăn trước, rồi học tiếng Trung 1 tiếng.' },
      { questionHanzi: '你经常熬夜吗？', questionPinyin: 'Nǐ jīngcháng áoyè ma?', questionMeaning: 'Bạn có hay thức khuya không?', answerHanzi: '偶尔会，但尽量十一点前睡。', answerPinyin: 'Ǒu’ěr huì, dàn jìnliàng shíyī diǎn qián shuì.', answerMeaning: 'Thỉnh thoảng thôi, nhưng cố ngủ trước 11 giờ.' },
      { questionHanzi: '你会自己做饭吗？', questionPinyin: 'Nǐ huì zìjǐ zuòfàn ma?', questionMeaning: 'Bạn có biết tự nấu ăn không?', answerHanzi: '会一点儿，简单的家常菜没问题。', answerPinyin: 'Huì yìdiǎnr, jiǎndān de jiāchángcài méi wèntí.', answerMeaning: 'Biết một chút, mấy món cơm nhà đơn giản thì ổn.' },
      { questionHanzi: '睡前你有什么习惯？', questionPinyin: 'Shuìqián nǐ yǒu shénme xíguàn?', questionMeaning: 'Trước khi ngủ bạn có thói quen gì?', answerHanzi: '我会复习一下今天学的生词。', answerPinyin: 'Wǒ huì fùxí yíxià jīntiān xué de shēngcí.', answerMeaning: 'Tôi sẽ ôn lại một chút từ mới học hôm nay.' },
      { questionHanzi: '你吃早饭了吗？', questionPinyin: 'Nǐ chī zǎofàn le ma?', questionMeaning: 'Bạn ăn sáng chưa?', answerHanzi: '吃了，吃了一碗面条。', answerPinyin: 'Chī le, chī le yì wǎn miàntiáo.', answerMeaning: 'Ăn rồi, tôi ăn một bát mì.' },
      { questionHanzi: '今天怎么这么晚还在刷手机？', questionPinyin: 'Jīntiān zěnme zhème wǎn hái zài shuā shǒujī?', questionMeaning: 'Hôm nay sao muộn thế này vẫn còn lướt điện thoại?', answerHanzi: '马上就放下手机睡觉了！', answerPinyin: 'Mǎshàng jiù fàngxià shǒujī shuìjiào le!', answerMeaning: 'Tôi đặt điện thoại xuống đi ngủ ngay đây!' },
      { questionHanzi: '晚饭后去散步好吗？', questionPinyin: 'Wǎnfàn hòu qù sànbù hǎo ma?', questionMeaning: 'Ăn tối xong đi dạo được không?', answerHanzi: '好啊，顺便聊聊天。', answerPinyin: 'Hǎo a, shùnbiàn liáoliaotiān.', answerMeaning: 'Được chứ, tiện thể trò chuyện luôn.' }
    ]
  },

  // =========================================================================
  // ẢI 15: NHẮN TIN WECHAT & GIAO TIẾP ONLINE
  // =========================================================================
  {
    levelNumber: 15,
    topicTitle: 'Nhắn tin WeChat & Giao tiếp Online',
    words: [
      { hanzi: '微信', pinyin: 'Wēixìn', hanViet: 'Vi Tín', meaning: 'WeChat (ứng dụng chat số 1 TQ)', tips: '加微信 = kết bạn WeChat.' },
      { hanzi: '发消息', pinyin: 'fā xiāoxi', hanViet: 'Phát tiêu tức', meaning: 'Gửi tin nhắn', tips: '发 (gửi) + 消息 (tin nhắn/thông tin).' },
      { hanzi: '回复', pinyin: 'huífù', hanViet: 'Hồi phục', meaning: 'Trả lời, phản hồi tin nhắn', tips: '看到请回复 = Xem xong xin phản hồi nhé.' },
      { hanzi: '语音', pinyin: 'yǔyīn', hanViet: 'Ngữ âm', meaning: 'Tin nhắn thoại (voice)', tips: '发语音 = gửi tin nhắn thoại.' },
      { hanzi: '视频', pinyin: 'shìpín', hanViet: 'Thị tần', meaning: 'Video, gọi video', tips: '打视频电话 = gọi video call.' },
      { hanzi: '朋友圈', pinyin: 'péngyouquān', hanViet: 'Bằng hữu quyển', meaning: 'Bảng tin (Moments trên WeChat)', tips: '发朋友圈 = đăng bài lên dòng thời gian.' },
      { hanzi: '二维码', pinyin: 'èrwéimǎ', hanViet: 'Nhị duy mã', meaning: 'Mã QR', tips: '扫二维码 = quét mã QR (dùng mọi nơi ở TQ).' },
      { hanzi: '扫一扫', pinyin: 'sǎo yì sǎo', hanViet: 'Tảo nhất tảo', meaning: 'Quét mã (Scan)', tips: 'Tính năng quen thuộc nhất để kết bạn và thanh toán.' },
      { hanzi: '表情包', pinyin: 'biǎoqíngbāo', hanViet: 'Biểu tình bao', meaning: 'Sticker, meme biểu cảm', tips: 'Người Trung cực thích gửi 表情包 khi chat.' },
      { hanzi: '截图', pinyin: 'jiétú', hanViet: 'Tiệt đồ', meaning: 'Ảnh chụp màn hình', tips: '发张截图给我 = gửi tôi tấm ảnh chụp màn hình.' },
      { hanzi: '群', pinyin: 'qún', hanViet: 'Quần', meaning: 'Nhóm chat (Group)', tips: '微信群 = nhóm WeChat, 群聊 = chat nhóm.' },
      { hanzi: '在吗', pinyin: 'zài ma', hanViet: 'Tại ma', meaning: 'Bạn có ở đó không? (Online không?)', tips: 'Câu mở đầu nhắn tin kinh điển.' },
      { hanzi: '稍等', pinyin: 'shāoděng', hanViet: 'Sảo đẳng', meaning: 'Đợi một chút', tips: 'Lịch sự và nhanh gọn khi đang bận tay.' },
      { hanzi: '收到', pinyin: 'shōudào', hanViet: 'Thu đáo', meaning: 'Đã nhận được (Roger!)', tips: 'Từ nhắn tin công việc phổ biến nhất trên WeChat.' },
      { hanzi: '哈哈哈', pinyin: 'hāhāhā', hanViet: 'Ha ha ha', meaning: 'Hahaha (cười khi nhắn tin)', tips: 'Gõ "hhh" trên bàn phím Pinyin sẽ ra ngay 哈哈哈!' },
      { hanzi: '拼音', pinyin: 'pīnyīn', hanViet: 'Phiên âm', meaning: 'Bính âm (Pinyin)', tips: '用拼音打字 = Gõ chữ bằng Pinyin.' },
      { hanzi: '网络', pinyin: 'wǎngluò', hanViet: 'Võng lạc', meaning: 'Mạng Internet', tips: '网络不好 = Mạng kém/chậm.' },
      { hanzi: '密码', pinyin: 'mìmǎ', hanViet: 'Mật mã', meaning: 'Mật khẩu', tips: 'Wi-Fi 密码 = mật khẩu Wi-Fi.' }
    ],
    sentences: [
      { hanzi: '方便加一下你的微信吗？', pinyin: 'Fāngbiàn jiā yíxià nǐ de Wēixìn ma?', meaning: 'Có tiện kết bạn WeChat của bạn không?', fillTarget: '微信', fillPinyin: 'Wēixìn', context: 'Xin kết bạn WeChat lịch sự' },
      { hanzi: '你扫一扫我的二维码吧。', pinyin: 'Nǐ sǎo yì sǎo wǒ de èrwéimǎ ba.', meaning: 'Bạn quét mã QR của tôi nhé.', fillTarget: '二维码', fillPinyin: 'èrwéimǎ', context: 'Đưa mã QR cho người khác quét' },
      { hanzi: '在吗？有点事想问你。', pinyin: 'Zài ma? Yǒudiǎn shì xiǎng wèn nǐ.', meaning: 'Online không? Mình có chút chuyện muốn hỏi.', fillTarget: '在吗', fillPinyin: 'zài ma', context: 'Mở đầu tin nhắn' },
      { hanzi: '不好意思，刚才在忙，现在才回复你。', pinyin: 'Bù hǎoyìsi, gāngcái zài máng, xiànzài cái huífù nǐ.', meaning: 'Ngại quá, nãy bận nên giờ mới trả lời bạn được.', fillTarget: '回复', fillPinyin: 'huífù', context: 'Xin lỗi vì rep tin nhắn trễ' },
      { hanzi: '我给你发消息了，你看到了吗？', pinyin: 'Wǒ gěi nǐ fā xiāoxi le, nǐ kàndào le ma?', meaning: 'Tôi nhắn tin cho bạn rồi, bạn thấy chưa?', fillTarget: '发消息', fillPinyin: 'fā xiāoxi', context: 'Hỏi đối phương đã đọc tin chưa' },
      { hanzi: '我现在不方便听语音，发文字吧。', pinyin: 'Wǒ xiànzài bù fāngbiàn tīng yǔyīn, fā wénzì ba.', meaning: 'Giờ tôi không tiện nghe voice, nhắn chữ nhé.', fillTarget: '语音', fillPinyin: 'yǔyīn', context: 'Nhờ đối phương gõ chữ thay vì gửi thoại' },
      { hanzi: '今晚有空打视频电话吗？', pinyin: 'Jīnwǎn yǒu kòng dǎ shìpín diànhuà ma?', meaning: 'Tối nay có rảnh gọi video không?', fillTarget: '视频', fillPinyin: 'shìpín', context: 'Hẹn gọi video với bạn/người thân' },
      { hanzi: '我刚看到你发的朋友圈，真漂亮！', pinyin: 'Wǒ gāng kàndào nǐ fā de péngyouquān, zhēn piàoliang!', meaning: 'Tôi vừa thấy bài bạn đăng trên Moments, đẹp quá!', fillTarget: '朋友圈', fillPinyin: 'péngyouquān', context: 'Khen ảnh bạn bè đăng' },
      { hanzi: '这个表情包太搞笑啦，哈哈哈！', pinyin: 'Zhège biǎoqíngbāo tài gǎoxiào la, hāhāhā!', meaning: 'Cái sticker này buồn cười quá, hahaha!', fillTarget: '表情包', fillPinyin: 'biǎoqíngbāo', context: 'Tương tác vui vẻ khi chat' },
      { hanzi: '麻烦把订单截图发给我。', pinyin: 'Máfan bǎ dìngdān jiétú fā gěi wǒ.', meaning: 'Phiền bạn gửi ảnh chụp màn hình đơn hàng cho tôi.', fillTarget: '截图', fillPinyin: 'jiétú', context: 'Trao đổi mua bán/công việc online' },
      { hanzi: '收到，谢谢！我马上处理。', pinyin: 'Shōudào, xièxie! Wǒ mǎshàng chǔlǐ.', meaning: 'Đã nhận được, cảm ơn! Tôi xử lý ngay.', fillTarget: '收到', fillPinyin: 'shōudào', context: 'Phản hồi công việc chuyên nghiệp' },
      { hanzi: '稍等一下，我正在查资料。', pinyin: 'Shāoděng yíxià, wǒ zhèngzài chá zīliào.', meaning: 'Đợi chút nhé, tôi đang tra tài liệu.', fillTarget: '稍等', fillPinyin: 'shāoděng', context: 'Bảo đối phương chờ vài giây' },
      { hanzi: '我把文件发到工作群里了。', pinyin: 'Wǒ bǎ wénjiàn fā dào gōngzuò qún lǐ le.', meaning: 'Tôi đã gửi tài liệu vào nhóm công việc rồi.', fillTarget: '群', fillPinyin: 'qún', context: 'Báo đã gửi file lên nhóm' },
      { hanzi: '我现在已经会用拼音打字聊天了。', pinyin: 'Wǒ xiànzài yǐjīng huì yòng pīnyīn dǎzì liáotiān le.', meaning: 'Giờ tôi đã biết dùng Pinyin gõ chữ trò chuyện rồi.', fillTarget: '拼音', fillPinyin: 'pīnyīn', context: 'Khoe tiến bộ nhắn tin tiếng Trung' },
      { hanzi: '这里网络不太好，声音有点卡。', pinyin: 'Zhèlǐ wǎngluò bú tài hǎo, shēngyīn yǒudiǎn kǎ.', meaning: 'Ở đây mạng không tốt lắm, tiếng hơi giật.', fillTarget: '网络', fillPinyin: 'wǎngluò', context: 'Nói khi gọi video bị lag' },
      { hanzi: '请问这里的无线网络密码是多少？', pinyin: 'Qǐngwèn zhèlǐ de wúxiàn wǎngluò mìmǎ shì duōshao?', meaning: 'Xin hỏi mật khẩu Wi-Fi ở đây là gì ạ?', fillTarget: '密码', fillPinyin: 'mìmǎ', context: 'Hỏi mật khẩu Wi-Fi ở quán/khách sạn' },
      { hanzi: '请用微信扫一扫付款。', pinyin: 'Qǐng yòng Wēixìn sǎo yì sǎo fùkuǎn.', meaning: 'Vui lòng dùng WeChat quét mã để thanh toán.', fillTarget: '扫一扫', fillPinyin: 'sǎo yì sǎo', context: 'Thanh toán điện tử' },
      { hanzi: '哈哈哈，你说话真幽默！', pinyin: 'Hāhāhā, nǐ shuōhuà zhēn yōumò!', meaning: 'Hahaha, bạn nói chuyện hài hước thật đấy!', fillTarget: '哈哈哈', fillPinyin: 'hāhāhā', context: 'Phản hồi vui vẻ qua tin nhắn' }
    ],
    qas: [
      { questionHanzi: '可以加你的微信吗？', questionPinyin: 'Kěyǐ jiā nǐ de Wēixìn ma?', questionMeaning: 'Có thể kết bạn WeChat của bạn không?', answerHanzi: '当然可以，你扫我的二维码吧。', answerPinyin: 'Dāngrán kěyǐ, nǐ sǎo wǒ de èrwéimǎ ba.', answerMeaning: 'Tất nhiên rồi, bạn quét mã QR của tôi đi.' },
      { questionHanzi: '在吗？有空聊两句吗？', questionPinyin: 'Zài ma? Yǒu kòng liáo liǎng jù ma?', questionMeaning: 'Có online không? Rảnh nói chuyện chút không?', answerHanzi: '在呢，什么事？你说吧。', answerPinyin: 'Zài ne, shénme shì? Nǐ shuō ba.', answerMeaning: 'Có đây, chuyện gì thế? Bạn nói đi.' },
      { questionHanzi: '文件发给你了，收到了吗？', questionPinyin: 'Wénjiàn fā gěi nǐ le, shōudào le ma?', questionMeaning: 'Gửi file cho bạn rồi, nhận được chưa?', answerHanzi: '收到了，非常感谢！', answerPinyin: 'Shōudào le, fēicháng gǎnxiè!', answerMeaning: 'Nhận được rồi, cảm ơn nhiều nhé!' },
      { questionHanzi: '为什么刚才没回复我？', questionPinyin: 'Wèishénme gāngcái méi huífù wǒ?', questionMeaning: 'Sao lúc nãy không trả lời mình?', answerHanzi: '不好意思，刚才开会没看手机。', answerPinyin: 'Bù hǎoyìsi, gāngcái kāihuì méi kàn shǒujī.', answerMeaning: 'Ngại quá, nãy họp không xem điện thoại.' },
      { questionHanzi: '现在方便打视频电话吗？', questionPinyin: 'Xiànzài fāngbiàn dǎ shìpín diànhuà ma?', questionMeaning: 'Giờ có tiện gọi video không?', answerHanzi: '稍等五分钟，我马上打给你。', answerPinyin: 'Shāoděng wǔ fēnzhōng, wǒ mǎshàng dǎ gěi nǐ.', answerMeaning: 'Đợi 5 phút nhé, tôi gọi lại ngay.' },
      { questionHanzi: '你打字怎么这么快？', questionPinyin: 'Nǐ dǎzì zěnme zhème kuài?', questionMeaning: 'Sao bạn gõ chữ nhanh thế?', answerHanzi: '我天天用拼音练习发消息。', answerPinyin: 'Wǒ tiāntiān yòng pīnyīn liànxí fā xiāoxi.', answerMeaning: 'Ngày nào tôi cũng luyện nhắn tin bằng Pinyin.' },
      { questionHanzi: '这里的Wi-Fi密码是什么？', questionPinyin: 'Zhèlǐ de Wi-Fi mìmǎ shì shénme?', questionMeaning: 'Mật khẩu Wi-Fi ở đây là gì?', answerHanzi: '密码是八个八。', answerPinyin: 'Mìmǎ shì bā gè bā.', answerMeaning: 'Mật khẩu là tám số 8.' },
      { questionHanzi: '能把地址发到群里吗？', questionPinyin: 'Néng bǎ dìzhǐ fā dào qún lǐ ma?', questionMeaning: 'Gửi địa chỉ vào nhóm được không?', answerHanzi: '没问题，我已经发好了。', answerPinyin: 'Méi wèntí, wǒ yǐjīng fāhǎo le.', answerMeaning: 'Không vấn đề, tôi gửi xong rồi.' }
    ]
  },

  // =========================================================================
  // ẢI 16: MUA SẮM ONLINE, TAOBAO & GIAO HÀNG
  // =========================================================================
  {
    levelNumber: 16,
    topicTitle: 'Mua sắm Online & Giao hàng',
    words: [
      { hanzi: '网购', pinyin: 'wǎnggòu', hanViet: 'Võng cấu', meaning: 'Mua sắm trực tuyến', tips: 'Võng (mạng) + Cấu (mua sắm).' },
      { hanzi: '快递', pinyin: 'kuàidì', hanViet: 'Khoái đệ', meaning: 'Chuyển phát nhanh, kiện hàng ship', tips: '收快递 = nhận hàng ship.' },
      { hanzi: '下单', pinyin: 'xiàdān', hanViet: 'Hạ đơn', meaning: 'Đặt đơn hàng', tips: '我已经下单了 = Tôi đã chốt đơn rồi.' },
      { hanzi: '发货', pinyin: 'fāhuò', hanViet: 'Phát hóa', meaning: 'Gửi hàng đi (shop xuất kho)', tips: '什么时候发货？= Bao giờ shop gửi hàng?' },
      { hanzi: '运费', pinyin: 'yùnfèi', hanViet: 'Vận phí', meaning: 'Phí vận chuyển (phí ship)', tips: '包邮 (bāoyóu) = miễn phí ship.' },
      { hanzi: '包邮', pinyin: 'bāoyóu', hanViet: 'Bao bưu', meaning: 'Miễn phí vận chuyển (Freeship)', tips: 'Từ vàng khi mua đồ trên Taobao/1688!' },
      { hanzi: '打折', pinyin: 'dǎzhé', hanViet: 'Đả chiết', meaning: 'Giảm giá', tips: 'Lưu ý: 打八折 là giảm 20% (trả 80%), KHÔNG phải giảm 80%!' },
      { hanzi: '优惠券', pinyin: 'yōuhuìquàn', hanViet: 'Ưu huệ khoán', meaning: 'Mã giảm giá (Voucher)', tips: '领优惠券 = lấy mã giảm giá.' },
      { hanzi: '尺码', pinyin: 'chǐmǎ', hanViet: 'Xích mã', meaning: 'Kích cỡ, size (quần áo/giày)', tips: '请问有L码吗？= Xin hỏi có size L không?' },
      { hanzi: '颜色', pinyin: 'yánsè', hanViet: 'Nhan sắc', meaning: 'Màu sắc', tips: '还有别的颜色吗？= Còn màu nào khác không?' },
      { hanzi: '质量', pinyin: 'zhìliàng', hanViet: 'Chất lượng', meaning: 'Chất lượng', tips: '质量很好 = chất lượng rất tốt.' },
      { hanzi: '退货', pinyin: 'tuìhuò', hanViet: 'Thoái hóa', meaning: 'Trả hàng hoàn tiền', tips: '七天无理由退货 = Đổi trả miễn lý do trong 7 ngày.' },
      { hanzi: '换货', pinyin: 'huànhuò', hanViet: 'Hoán hóa', meaning: 'Đổi hàng (đổi size/mẫu)', tips: '尺码不合适，想换货.' },
      { hanzi: '好评', pinyin: 'hǎopíng', hanViet: 'Hảo bình', meaning: 'Đánh giá tốt (5 sao)', tips: 'Đánh giá xấu là 差评 (chàpíng).' },
      { hanzi: '客服', pinyin: 'kèfú', hanViet: 'Khách phục', meaning: 'Chăm sóc khách hàng (CSKH)', tips: '联系客服 = liên hệ CSKH của shop.' },
      { hanzi: '现货', pinyin: 'xiànhuò', hanViet: 'Hiện hóa', meaning: 'Hàng có sẵn', tips: '请问这款有现货吗？= Mẫu này có sẵn không?' },
      { hanzi: '地址', pinyin: 'dìzhǐ', hanViet: 'Địa chỉ', meaning: 'Địa chỉ nhận hàng', tips: '收货地址 = địa chỉ nhận hàng.' },
      { hanzi: '付款', pinyin: 'fùkuǎn', hanViet: 'Phó khoản', meaning: 'Thanh toán', tips: 'Đã thanh toán: 已付款.' }
    ],
    sentences: [
      { hanzi: '你好，请问这件衣服有现货吗？', pinyin: 'Nǐ hǎo, qǐngwèn zhè jiàn yīfu yǒu xiànhuò ma?', meaning: 'Chào shop, xin hỏi chiếc áo này có sẵn không?', fillTarget: '现货', fillPinyin: 'xiànhuò', context: 'Nhắn tin hỏi shop trên Taobao' },
      { hanzi: '今天下单什么时候可以发货？', pinyin: 'Jīntiān xiàdān shénme shíhou kěyǐ fāhuò?', meaning: 'Hôm nay đặt hàng thì khi nào có thể gửi đi?', fillTarget: '发货', fillPinyin: 'fāhuò', context: 'Hỏi thời gian giao hàng' },
      { hanzi: '买两件可以包邮吗？', pinyin: 'Mǎi liǎng jiàn kěyǐ bāoyóu ma?', meaning: 'Mua 2 cái có được miễn phí ship không?', fillTarget: '包邮', fillPinyin: 'bāoyóu', context: 'Hỏi freeship' },
      { hanzi: '请问到广州的运费是多少？', pinyin: 'Qǐngwèn dào Guǎngzhōu de yùnfèi shì duōshao?', meaning: 'Xin hỏi phí ship đến Quảng Châu là bao nhiêu?', fillTarget: '运费', fillPinyin: 'yùnfèi', context: 'Hỏi cước vận chuyển' },
      { hanzi: '双十一网购打折非常划算。', pinyin: 'Shuāngshíyī wǎnggòu dǎzhé fēicháng huásuàn.', meaning: 'Ngày 11/11 mua online giảm giá cực kỳ hời.', fillTarget: '打折', fillPinyin: 'dǎzhé', context: 'Nói về dịp săn sale' },
      { hanzi: '记得先领优惠券再付款。', pinyin: 'Jìde xiān lǐng yōuhuìquàn zài fùkuǎn.', meaning: 'Nhớ lấy mã giảm giá trước rồi hãy thanh toán.', fillTarget: '优惠券', fillPinyin: 'yōuhuìquàn', context: 'Mẹo mua hàng online' },
      { hanzi: '这双鞋还有别的颜色和尺码吗？', pinyin: 'Zhè shuāng xié hái yǒu bié de yánsè hé chǐmǎ ma?', meaning: 'Đôi giày này còn màu và size khác không?', fillTarget: '尺码', fillPinyin: 'chǐmǎ', context: 'Hỏi chọn size và màu' },
      { hanzi: '东西收到了，质量非常不错！', pinyin: 'Dōngxi shōudào le, zhìliàng fēicháng búcuò!', meaning: 'Nhận được hàng rồi, chất lượng rất ổn!', fillTarget: '质量', fillPinyin: 'zhìliàng', context: 'Đánh giá sản phẩm sau khi nhận' },
      { hanzi: '您的快递到了，请下楼拿一下。', pinyin: 'Nín de kuàidì dào le, qǐng xiàlóu ná yíxià.', meaning: 'Hàng ship của bạn tới rồi, xuống lầu lấy giúp nhé.', fillTarget: '快递', fillPinyin: 'kuàidì', context: 'Shipper gọi điện giao hàng' },
      { hanzi: '尺码有点小，我想申请换货。', pinyin: 'Chǐmǎ yǒudiǎn xiǎo, wǒ xiǎng shēnqǐng huànhuò.', meaning: 'Size hơi nhỏ, tôi muốn yêu cầu đổi hàng.', fillTarget: '换货', fillPinyin: 'huànhuò', context: 'Nhắn CSKH đổi size' },
      { hanzi: '如果不满意支持七天退货。', pinyin: 'Rúguǒ bù mǎnyì zhīchí qī tiān tuìhuò.', meaning: 'Nếu không hài lòng hỗ trợ trả hàng trong 7 ngày.', fillTarget: '退货', fillPinyin: 'tuìhuò', context: 'Chính sách hoàn hàng' },
      { hanzi: '有问题可以随时联系客服。', pinyin: 'Yǒu wèntí kěyǐ suíshí liánxì kèfú.', meaning: 'Có vấn đề gì cứ liên hệ CSKH bất cứ lúc nào.', fillTarget: '客服', fillPinyin: 'kèfú', context: 'Lời nhắn của shop' },
      { hanzi: '麻烦帮我修改一下收货地址。', pinyin: 'Máfan bāng wǒ xiūgǎi yíxià shōuhuò dìzhǐ.', meaning: 'Phiền bạn sửa giúp tôi địa chỉ nhận hàng.', fillTarget: '地址', fillPinyin: 'dìzhǐ', context: 'Đổi địa chỉ giao hàng' },
      { hanzi: '我已经付款成功了，请尽快安排。', pinyin: 'Wǒ yǐjīng fùkuǎn chénggōng le, qǐng jǐnkuài ānpái.', meaning: 'Tôi đã thanh toán thành công, xin sắp xếp gửi sớm.', fillTarget: '付款', fillPinyin: 'fùkuǎn', context: 'Giục shop đóng đơn' },
      { hanzi: '东西很好，我会给你五星好评！', pinyin: 'Dōngxi hěn hǎo, wǒ huì gěi nǐ wǔxīng hǎopíng!', meaning: 'Đồ rất tốt, tôi sẽ đánh giá 5 sao cho shop!', fillTarget: '好评', fillPinyin: 'hǎopíng', context: 'Khen shop khi hài lòng' },
      { hanzi: '我喜欢白色的，那个颜色很百搭。', pinyin: 'Wǒ xǐhuan báisè de, nàge yánsè hěn bǎidā.', meaning: 'Tôi thích màu trắng, màu đó dễ phối đồ lắm.', fillTarget: '颜色', fillPinyin: 'yánsè', context: 'Chọn màu sản phẩm' },
      { hanzi: '现在大家越来越习惯网购了。', pinyin: 'Xiànzài dàjiā yuèláiyuè xíguàn wǎnggòu le.', meaning: 'Bây giờ mọi người càng lúc càng quen mua hàng online.', fillTarget: '网购', fillPinyin: 'wǎnggòu', context: 'Bàn về xu hướng mua sắm' },
      { hanzi: '刚下单就降价了，真可惜。', pinyin: 'Gāng xiàdān jiù jiàngjià le, zhēn kěxī.', meaning: 'Vừa đặt đơn xong thì nó giảm giá, tiếc ghê.', fillTarget: '下单', fillPinyin: 'xiàdān', context: 'Chuyện vui mua sắm' }
    ],
    qas: [
      { questionHanzi: '亲，这件有现货吗？', questionPinyin: 'Qīn, zhè jiàn yǒu xiànhuò ma?', questionMeaning: 'Shop ơi, mẫu này có sẵn không?', answerHanzi: '有的，现在下单明天就能发货。', answerPinyin: 'Yǒu de, xiànzài xiàdān míngtiān jiù néng fāhuò.', answerMeaning: 'Có ạ, đặt ngay bây giờ ngày mai gửi hàng luôn.' },
      { questionHanzi: '请问包邮吗？', questionPinyin: 'Qǐngwèn bāoyóu ma?', questionMeaning: 'Xin hỏi có freeship không?', answerHanzi: '满一百块就全国包邮。', answerPinyin: 'Mǎn yìbǎi kuài jiù quánguó bāoyóu.', answerMeaning: 'Đủ 100 tệ là miễn phí ship toàn quốc.' },
      { questionHanzi: '发什么快递，几天能到？', questionPinyin: 'Fā shénme kuàidì, jǐ tiān néng dào?', questionMeaning: 'Gửi hãng chuyển phát nào, mấy ngày tới?', answerHanzi: '发顺丰快递，大概三天到。', answerPinyin: 'Fā Shùnfēng kuàidì, dàgài sān tiān dào.', answerMeaning: 'Gửi chuyển phát Thuận Phong, khoảng 3 ngày tới.' },
      { questionHanzi: '我身高一米七，穿什么尺码？', questionPinyin: 'Wǒ shēngāo yì mǐ qī, chuān shénme chǐmǎ?', questionMeaning: 'Tôi cao 1m7, mặc size nào vừa?', answerHanzi: '建议您拍L码，比较宽松。', answerPinyin: 'Jiànyì nín pāi L mǎ, bǐjiào kuānsōng.', answerMeaning: 'Khuyên bạn đặt size L, mặc sẽ rộng rãi thoải mái.' },
      { questionHanzi: '衣服不合适可以退换吗？', questionPinyin: 'Yīfu bù héshì kěyǐ tuìhuàn ma?', questionMeaning: 'Áo không vừa có đổi trả được không?', answerHanzi: '可以，七天内无理由退换货。', answerPinyin: 'Kěyǐ, qī tiān nèi wú lǐyóu tuìhuànhuò.', answerMeaning: 'Được ạ, đổi trả không cần lý do trong 7 ngày.' },
      { questionHanzi: '现在有什么优惠吗？', questionPinyin: 'Xiànzài yǒu shénme yōuhuì ma?', questionMeaning: 'Hiện có khuyến mãi gì không?', answerHanzi: '店铺首页可以领二十块优惠券。', answerPinyin: 'Diànpù shǒuyè kěyǐ lǐng èrshí kuài yōuhuìquàn.', answerMeaning: 'Trang chủ shop có thể lấy voucher 20 tệ ạ.' },
      { questionHanzi: '快递到了你在家吗？', questionPinyin: 'Kuàidì dào le nǐ zài jiā ma?', questionMeaning: 'Hàng ship tới rồi bạn có ở nhà không?', answerHanzi: '不在家，麻烦放门口快递柜吧。', answerPinyin: 'Bú zài jiā, máfan fàng ménkǒu kuàidìguì ba.', answerMeaning: 'Không có nhà, phiền anh để vào tủ nhận hàng ngoài cổng nhé.' },
      { questionHanzi: '这件商品质量怎么样？', questionPinyin: 'Zhè jiàn shāngpǐn zhìliàng zěnmeyàng?', questionMeaning: 'Sản phẩm này chất lượng sao bạn?', answerHanzi: '质量特别好，全都是好评。', answerPinyin: 'Zhìliàng tèbié hǎo, quán dōu shì hǎopíng.', answerMeaning: 'Chất lượng cực tốt, toàn đánh giá 5 sao.' }
    ]
  },

  // =========================================================================
  // ẢI 17: GIAO THÔNG, TÀU ĐIỆN & SÂN BAY
  // =========================================================================
  {
    levelNumber: 17,
    topicTitle: 'Tàu điện, Cao tốc & Sân bay',
    words: [
      { hanzi: '机场', pinyin: 'jīchǎng', hanViet: 'Cơ trường', meaning: 'Sân bay', tips: 'Cơ (机 = máy bay) + Trường (场 = bãi/sân).' },
      { hanzi: '航班', pinyin: 'hángbān', hanViet: 'Hàng ban', meaning: 'Chuyến bay', tips: '您的航班号是多少？= Số hiệu chuyến bay của bạn là gì?' },
      { hanzi: '登机口', pinyin: 'dēngjīkǒu', hanViet: 'Đăng cơ khẩu', meaning: 'Cổng lên máy bay (Gate)', tips: '登机 = lên máy bay, 登机牌 = thẻ lên tàu bay.' },
      { hanzi: '护照', pinyin: 'hùzhào', hanViet: 'Hộ chiếu', meaning: 'Hộ chiếu (Passport)', tips: 'Âm Hán Việt giống hệt tiếng Việt!' },
      { hanzi: '行李', pinyin: 'xíngli', hanViet: 'Hành lý', meaning: 'Hành lý', tips: '托运行李 = ký gửi hành lý.' },
      { hanzi: '安检', pinyin: 'ānjiǎn', hanViet: 'An kiểm', meaning: 'Kiểm tra an ninh', tips: 'Viết tắt của 安全检查.' },
      { hanzi: '延误', pinyin: 'yánwù', hanViet: 'Diên ngộ', meaning: 'Bị trễ, bị hoãn (chuyến bay/tàu)', tips: '航班延误了 = Chuyến bay bị delay rồi.' },
      { hanzi: '高铁', pinyin: 'gāotiě', hanViet: 'Cao thiết', meaning: 'Tàu cao tốc Trung Quốc', tips: 'Phương tiện đi lại nhanh và tiện nhất tại Trung Quốc.' },
      { hanzi: '火车站', pinyin: 'huǒchēzhàn', hanViet: 'Hỏa xa trạm', meaning: 'Ga tàu hỏa', tips: '火车 = tàu hỏa.' },
      { hanzi: '车票', pinyin: 'chēpiào', hanViet: 'Xa phiếu', meaning: 'Vé tàu / vé xe', tips: '机票 (jīpiào) là vé máy bay.' },
      { hanzi: '换乘', pinyin: 'huànchéng', hanViet: 'Hoán thừa', meaning: 'Chuyển tuyến (tàu điện/xe buýt)', tips: 'Rất quan trọng khi đi Metro ở Trung Quốc.' },
      { hanzi: '出口', pinyin: 'chūkǒu', hanViet: 'Xuất khẩu', meaning: 'Lối ra (Exit)', tips: '入口 (rùkǒu) là lối vào.' },
      { hanzi: '堵车', pinyin: 'dǔchē', hanViet: 'Đổ xa', meaning: 'Tắc đường, kẹt xe', tips: 'Đổ (堵 = chặn nghẽn) + Xa (车 = xe cộ).' },
      { hanzi: '出发', pinyin: 'chūfā', hanViet: 'Xuất phát', meaning: 'Khởi hành, xuất phát', tips: '我们几点出发？= Mấy giờ mình xuất phát?' },
      { hanzi: '到达', pinyin: 'dàodá', hanViet: 'Đáo đạt', meaning: 'Đến nơi, hạ cánh/cập bến', tips: '预计下午三点到达 = Dự kiến 3 giờ chiều đến nơi.' },
      { hanzi: '座位', pinyin: 'zuòwèi', hanViet: 'Tọa vị', meaning: 'Chỗ ngồi, số ghế', tips: '靠窗的座位 = chỗ ngồi cạnh cửa sổ.' },
      { hanzi: '单程', pinyin: 'dānchéng', hanViet: 'Đơn trình', meaning: 'Một chiều (vé)', tips: 'Khứ hồi là 往返 (wǎngfǎn).' },
      { hanzi: '往返', pinyin: 'wǎngfǎn', hanViet: 'Vãng phản', meaning: 'Khứ hồi (đi và về)', tips: '买往返机票 = mua vé máy bay khứ hồi.' }
    ],
    sentences: [
      { hanzi: '请出示您的护照和机票。', pinyin: 'Qǐng chūshì nín de hùzhào hé jīpiào.', meaning: 'Xin vui lòng xuất trình hộ chiếu và vé máy bay.', fillTarget: '护照', fillPinyin: 'hùzhào', context: 'Làm thủ tục check-in tại sân bay' },
      { hanzi: '请问我的登机口在几号？', pinyin: 'Qǐngwèn wǒ de dēngjīkǒu zài jǐ hào?', meaning: 'Xin hỏi cổng lên máy bay của tôi là cổng số mấy?', fillTarget: '登机口', fillPinyin: 'dēngjīkǒu', context: 'Tìm cổng lên máy bay' },
      { hanzi: '我想托运这件大行李。', pinyin: 'Wǒ xiǎng tuōyùn zhè jiàn dà xíngli.', meaning: 'Tôi muốn ký gửi kiện hành lý lớn này.', fillTarget: '行李', fillPinyin: 'xíngli', context: 'Ký gửi hành lý tại quầy' },
      { hanzi: '因为天气原因，航班延误了一个小时。', pinyin: 'Yīnwèi tiānqì yuányīn, hángbān yánwù le yígè xiǎoshí.', meaning: 'Do thời tiết, chuyến bay bị trễ một tiếng.', fillTarget: '延误', fillPinyin: 'yánwù', context: 'Thông báo delay chuyến bay' },
      { hanzi: '过安检的时候要把电脑拿出来。', pinyin: 'Guò ānjiǎn de shíhou yào bǎ diànnǎo ná chūlái.', meaning: 'Khi qua kiểm tra an ninh phải lấy laptop ra.', fillTarget: '安检', fillPinyin: 'ānjiǎn', context: 'Hướng dẫn qua cổng an ninh' },
      { hanzi: '从上海坐高铁去北京只要四个半小时。', pinyin: 'Cóng Shànghǎi zuò gāotiě qù Běijīng zhǐyào sì gè bàn xiǎoshí.', meaning: 'Đi tàu cao tốc từ Thượng Hải tới Bắc Kinh chỉ mất 4 tiếng rưỡi.', fillTarget: '高铁', fillPinyin: 'gāotiě', context: 'Di chuyển liên tỉnh tại Trung Quốc' },
      { hanzi: '我在网上买好了往返车票。', pinyin: 'Wǒ zài wǎngshang mǎihǎo le wǎngfǎn chēpiào.', meaning: 'Tôi đã mua sẵn vé tàu khứ hồi trên mạng rồi.', fillTarget: '往返', fillPinyin: 'wǎngfǎn', context: 'Đặt vé tàu online' },
      { hanzi: '坐地铁二号线，在下一站换乘一号线。', pinyin: 'Zuò dìtiě èr hàoxiàn, zài xià yí zhàn huànchéng yī hàoxiàn.', meaning: 'Đi tàu điện tuyến số 2, tới ga sau chuyển sang tuyến số 1.', fillTarget: '换乘', fillPinyin: 'huànchéng', context: 'Hỏi cách chuyển tuyến Metro' },
      { hanzi: '请问B出口怎么走？', pinyin: 'Qǐngwèn B chūkǒu zěnme zǒu?', meaning: 'Xin hỏi lối ra B đi đường nào?', fillTarget: '出口', fillPinyin: 'chūkǒu', context: 'Tìm lối ra trong ga tàu điện ngầm' },
      { hanzi: '早高峰太堵车了，坐地铁更快。', pinyin: 'Zǎo gāofēng tài dǔchē le, zuò dìtiě gèng kuài.', meaning: 'Giờ cao điểm sáng tắc đường quá, đi tàu điện nhanh hơn.', fillTarget: '堵车', fillPinyin: 'dǔchē', context: 'Chọn phương tiện tránh kẹt xe' },
      { hanzi: '我想要一个靠窗的座位。', pinyin: 'Wǒ xiǎng yào yígè kàochuāng de zuòwèi.', meaning: 'Tôi muốn một chỗ ngồi cạnh cửa sổ.', fillTarget: '座位', fillPinyin: 'zuòwèi', context: 'Chọn ghế khi làm thủ tục' },
      { hanzi: '我们明天早上六点出发去机场。', pinyin: 'Wǒmen míngtiān zǎoshang liù diǎn chūfā qù jīchǎng.', meaning: 'Sáng mai 6 giờ chúng ta xuất phát ra sân bay.', fillTarget: '出发', fillPinyin: 'chūfā', context: 'Hẹn giờ ra sân bay' },
      { hanzi: '飞机已经安全到达河内了。', pinyin: 'Fēijī yǐjīng ānquán dàodá Hénèi le.', meaning: 'Máy bay đã hạ cánh an toàn xuống Hà Nội rồi.', fillTarget: '到达', fillPinyin: 'dàodá', context: 'Nhắn tin báo bình an' },
      { hanzi: '我只买单程票就可以了。', pinyin: 'Wǒ zhǐ mǎi dānchéng piào jiù kěyǐ le.', meaning: 'Tôi chỉ mua vé một chiều là được rồi.', fillTarget: '单程', fillPinyin: 'dānchéng', context: 'Mua vé tại quầy' },
      { hanzi: '火车站离市中心远不远？', pinyin: 'Huǒchēzhàn lí shìzhōngxīn yuǎn bu yuǎn?', meaning: 'Ga tàu hỏa cách trung tâm thành phố có xa không?', fillTarget: '火车站', fillPinyin: 'huǒchēzhàn', context: 'Hỏi khoảng cách đến ga' },
      { hanzi: '去机场要提前两个小时到。', pinyin: 'Qù jīchǎng yào tíqián liǎng gè xiǎoshí dào.', meaning: 'Ra sân bay phải đến sớm trước hai tiếng.', fillTarget: '机场', fillPinyin: 'jīchǎng', context: 'Kinh nghiệm đi máy bay' },
      { hanzi: '请保管好自己的车票。', pinyin: 'Qǐng bǎoguǎn hǎo zìjǐ de chēpiào.', meaning: 'Xin hãy giữ cẩn thận vé xe của mình.', fillTarget: '车票', fillPinyin: 'chēpiào', context: 'Lưu ý khi đi tàu' },
      { hanzi: '请问去广州的航班开始登机了吗？', pinyin: 'Qǐngwèn qù Guǎngzhōu de hángbān kāishǐ dēngjī le ma?', meaning: 'Xin hỏi chuyến bay đi Quảng Châu đã bắt đầu lên máy bay chưa?', fillTarget: '航班', fillPinyin: 'hángbān', context: 'Hỏi nhân viên sân bay' }
    ],
    qas: [
      { questionHanzi: '请问去机场坐几号线？', questionPinyin: 'Qǐngwèn qù jīchǎng zuò jǐ hàoxiàn?', questionMeaning: 'Xin hỏi đi sân bay đi tàu tuyến mấy?', answerHanzi: '坐三号线直达机场。', answerPinyin: 'Zuò sān hàoxiàn zhídá jīchǎng.', answerMeaning: 'Đi tuyến số 3 thẳng tới sân bay luôn.' },
      { questionHanzi: '您有行李需要托运吗？', questionPinyin: 'Nín yǒu xíngli xūyào tuōyùn ma?', questionMeaning: 'Quý khách có hành lý cần ký gửi không?', answerHanzi: '有一个大箱子要托运。', answerPinyin: 'Yǒu yígè dà xiāngzi yào tuōyùn.', answerMeaning: 'Có một chiếc vali lớn cần ký gửi.' },
      { questionHanzi: '您想要靠窗还是靠过道的座位？', questionPinyin: 'Nín xiǎng yào kàochuāng háishì kào guòdào de zuòwèi?', questionMeaning: 'Bạn muốn ghế cạnh cửa sổ hay cạnh lối đi?', answerHanzi: '请给我靠窗的座位，谢谢。', answerPinyin: 'Qǐng gěi wǒ kàochuāng de zuòwèi, xièxie.', answerMeaning: 'Cho tôi ghế cạnh cửa sổ, cảm ơn.' },
      { questionHanzi: '航班怎么还没起飞？', questionPinyin: 'Hángbān zěnme hái méi qǐfēi?', questionMeaning: 'Sao chuyến bay vẫn chưa cất cánh?', answerHanzi: '广播说延误三十分钟。', answerPinyin: 'Guǎngbō shuō yánwù sānshí fēnzhōng.', answerMeaning: 'Loa thông báo trễ 30 phút rồi.' },
      { questionHanzi: '请问在哪里换乘四号线？', questionPinyin: 'Qǐngwèn zài nǎlǐ huànchéng sì hàoxiàn?', questionMeaning: 'Xin hỏi chuyển sang tuyến 4 ở đâu?', answerHanzi: '坐两站在人民广场站换乘。', answerPinyin: 'Zuò liǎng zhàn zài Rénmín Guǎngchǎng zhàn huànchéng.', answerMeaning: 'Đi 2 trạm rồi chuyển ở ga Quảng trường Nhân dân.' },
      { questionHanzi: '路上堵车吗？', questionPinyin: 'Lùshang dǔchē ma?', questionMeaning: 'Trên đường có kẹt xe không?', answerHanzi: '有点堵，可能要晚十分钟到。', answerPinyin: 'Yǒudiǎn dǔ, kěnéng yào wǎn shí fēnzhōng dào.', answerMeaning: 'Hơi tắc một chút, chắc đến trễ 10 phút.' },
      { questionHanzi: '买单程票还是往返票？', questionPinyin: 'Mǎi dānchéng piào háishì wǎngfǎn piào?', questionMeaning: 'Mua vé một chiều hay vé khứ hồi?', answerHanzi: '买往返票比较便宜。', answerPinyin: 'Mǎi wǎngfǎn piào bǐjiào piányi.', answerMeaning: 'Mua vé khứ hồi rẻ hơn.' },
      { questionHanzi: '你安全到达了吗？', questionPinyin: 'Nǐ ānquán dàodá le ma?', questionMeaning: 'Bạn đã đến nơi an toàn chưa?', answerHanzi: '刚下飞机，一切顺利！', answerPinyin: 'Gāng xià fēijī, yíqiè shùnlì!', answerMeaning: 'Vừa xuống máy bay xong, mọi thứ đều suôn sẻ!' }
    ]
  }
];
