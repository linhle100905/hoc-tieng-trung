import { TopicBank } from './topicBankTypes';

export const TOPIC_BANK_1_TO_5: TopicBank[] = [
  // =========================================================================
  // ẢI 1: CHÀO HỎI & LÀM QUEN
  // =========================================================================
  {
    levelNumber: 1,
    topicTitle: 'Chào hỏi & Làm quen',
    words: [
      { hanzi: '你好', pinyin: 'nǐ hǎo', hanViet: 'Nhĩ hảo', meaning: 'Xin chào', tips: 'Câu chào phổ thông nhất khi gặp bạn bè hoặc người ngang hàng.' },
      { hanzi: '您好', pinyin: 'nín hǎo', hanViet: 'Nẫm hảo', meaning: 'Chào ngài / Chào anh chị (kính ngữ)', tips: 'Thêm bộ Tâm (心) dưới chữ 你 để thể hiện sự tôn trọng người lớn tuổi, cấp trên.' },
      { hanzi: '早上好', pinyin: 'zǎoshang hǎo', hanViet: 'Tảo thượng hảo', meaning: 'Chào buổi sáng', tips: 'Tảo (早) là sớm. Dùng khi gặp nhau vào buổi sáng.' },
      { hanzi: '晚上好', pinyin: 'wǎnshang hǎo', hanViet: 'Vãn thượng hảo', meaning: 'Chào buổi tối', tips: 'Vãn (晚) là buổi tối. Dùng khi chào hỏi vào ban đêm.' },
      { hanzi: '谢谢', pinyin: 'xièxie', hanViet: 'Tạ tạ', meaning: 'Cảm ơn', tips: 'Có bộ Ngôn (讠) bên trái vì lời cảm ơn xuất phát từ lời nói.' },
      { hanzi: '不客气', pinyin: 'bú kèqi', hanViet: 'Bất khách khí', meaning: 'Không có chi, đừng khách sáo', tips: 'Bất (không) + Khách khí (khách sáo) = Đừng ngại nhé!' },
      { hanzi: '对不起', pinyin: 'duìbuqǐ', hanViet: 'Đối bất khởi', meaning: 'Xin lỗi', tips: 'Dùng khi mình làm phiền hoặc gây ra lỗi với người khác.' },
      { hanzi: '没关系', pinyin: 'méi guānxi', hanViet: 'Một quan hệ', meaning: 'Không sao đâu', tips: 'Câu đáp lại lịch sự khi có ai đó nói xin lỗi bạn.' },
      { hanzi: '再见', pinyin: 'zàijiàn', hanViet: 'Tái kiến', meaning: 'Tạm biệt (Hẹn gặp lại)', tips: 'Tái (再 = lại) + Kiến (见 = gặp).' },
      { hanzi: '晚安', pinyin: 'wǎn’ān', hanViet: 'Vãn an', meaning: 'Chúc ngủ ngon', tips: 'Chúc một buổi tối bình yên trước khi đi ngủ.' },
      { hanzi: '好久不见', pinyin: 'hǎojiǔ bújiàn', hanViet: 'Hảo cửu bất kiến', meaning: 'Lâu rồi không gặp', tips: 'Câu cửa miệng siêu tự nhiên khi gặp lại bạn cũ.' },
      { hanzi: '最近', pinyin: 'zuìjìn', hanViet: 'Tối cận', meaning: 'Dạo này, gần đây', tips: 'Dùng để hỏi thăm tình hình gần đây của ai đó.' },
      { hanzi: '马马虎虎', pinyin: 'mǎmǎhūhū', hanViet: 'Mã mã hổ hổ', meaning: 'Bình thường thôi, tàm tạm', tips: 'Thành ngữ vui miệng khi muốn nói mọi thứ bình thường.' },
      { hanzi: '打扰一下', pinyin: 'dǎrǎo yíxià', hanViet: 'Đả nhiễu nhất hạ', meaning: 'Xin phép làm phiền một chút', tips: 'Dùng mở đầu cực kỳ lịch sự trước khi hỏi ai điều gì.' },
      { hanzi: '麻烦你', pinyin: 'máfan nǐ', hanViet: 'Ma phiền nhĩ', meaning: 'Làm phiền bạn rồi', tips: 'Thể hiện sự cảm kích khi nhờ ai giúp một việc.' },
      { hanzi: '请进', pinyin: 'qǐng jìn', hanViet: 'Thỉnh tiến', meaning: 'Mời vào', tips: 'Dùng khi có khách gõ cửa bước vào nhà hoặc phòng.' },
      { hanzi: '请坐', pinyin: 'qǐng zuò', hanViet: 'Thỉnh tọa', meaning: 'Mời ngồi', tips: 'Từ Tọa (坐) có hai chữ Nhân (人) ngồi trên chữ Thổ (土).' },
      { hanzi: '明天见', pinyin: 'míngtiān jiàn', hanViet: 'Minh thiên kiến', meaning: 'Ngày mai gặp nhé', tips: 'Thay cho "Tạm biệt" khi biết ngày mai sẽ gặp lại.' }
    ],
    sentences: [
      { hanzi: '你好吗？', pinyin: 'Nǐ hǎo ma?', meaning: 'Bạn có khỏe không?', fillTarget: '吗', fillPinyin: 'ma', context: 'Hỏi thăm sức khỏe bạn bè' },
      { hanzi: '我很好，谢谢！', pinyin: 'Wǒ hěn hǎo, xièxie!', meaning: 'Tôi rất khỏe, cảm ơn!', fillTarget: '很好', fillPinyin: 'hěn hǎo', context: 'Trả lời khi được hỏi thăm sức khỏe' },
      { hanzi: '我也很好。', pinyin: 'Wǒ yě hěn hǎo.', meaning: 'Tôi cũng rất khỏe.', fillTarget: '也', fillPinyin: 'yě', context: 'Đáp lại khi đối phương nói họ khỏe' },
      { hanzi: '早上好，老师！', pinyin: 'Zǎoshang hǎo, lǎoshī!', meaning: 'Chào buổi sáng, thầy cô!', fillTarget: '早上好', fillPinyin: 'zǎoshang hǎo', context: 'Chào giáo viên vào buổi sáng' },
      { hanzi: '您好，请进！', pinyin: 'Nín hǎo, qǐng jìn!', meaning: 'Chào ngài, mời vào ạ!', fillTarget: '请进', fillPinyin: 'qǐng jìn', context: 'Đón tiếp khách quý đến văn phòng' },
      { hanzi: '请坐，喝茶吧。', pinyin: 'Qǐng zuò, hē chá ba.', meaning: 'Mời ngồi, uống trà đi ạ.', fillTarget: '请坐', fillPinyin: 'qǐng zuò', context: 'Mời khách ngồi xuống' },
      { hanzi: '好久不见，你好吗？', pinyin: 'Hǎojiǔ bújiàn, nǐ hǎo ma?', meaning: 'Lâu rồi không gặp, bạn khỏe không?', fillTarget: '不见', fillPinyin: 'bújiàn', context: 'Gặp lại bạn lâu ngày' },
      { hanzi: '你最近怎么样？', pinyin: 'Nǐ zuìjìn zěnmeyàng?', meaning: 'Dạo này bạn thế nào rồi?', fillTarget: '最近', fillPinyin: 'zuìjìn', context: 'Hỏi thăm tình hình gần đây' },
      { hanzi: '最近还可以，你呢？', pinyin: 'Zuìjìn hái kěyǐ, nǐ ne?', meaning: 'Dạo này cũng ổn, còn bạn?', fillTarget: '你呢', fillPinyin: 'nǐ ne', context: 'Hỏi ngược lại bạn mình' },
      { hanzi: '非常感谢你的帮助！', pinyin: 'Fēicháng gǎnxiè nǐ de bāngzhù!', meaning: 'Vô cùng cảm ơn sự giúp đỡ của bạn!', fillTarget: '感谢', fillPinyin: 'gǎnxiè', context: 'Cảm ơn trang trọng' },
      { hanzi: '不客气，应该的。', pinyin: 'Bú kèqi, yīnggāi de.', meaning: 'Đừng khách sáo, việc nên làm mà.', fillTarget: '不客气', fillPinyin: 'bú kèqi', context: 'Đáp lại lời cảm ơn' },
      { hanzi: '真不好意思，让你久等了。', pinyin: 'Zhēn bù hǎoyìsi, ràng nǐ jiǔděng le.', meaning: 'Thật ngại quá, để bạn đợi lâu rồi.', fillTarget: '不好意思', fillPinyin: 'bù hǎoyìsi', context: 'Xin lỗi lịch sự khi đến trễ' },
      { hanzi: '没关系，我也刚到。', pinyin: 'Méi guānxi, wǒ yě gāng dào.', meaning: 'Không sao đâu, tôi cũng mới tới thôi.', fillTarget: '没关系', fillPinyin: 'méi guānxi', context: 'An ủi bạn đến muộn' },
      { hanzi: '打扰一下，现在有空吗？', pinyin: 'Dǎrǎo yíxià, xiànzài yǒu kòng ma?', meaning: 'Xin phép làm phiền chút, giờ bạn có rảnh không?', fillTarget: '打扰', fillPinyin: 'dǎrǎo', context: 'Mở lời nhờ việc' },
      { hanzi: '麻烦你帮我一下。', pinyin: 'Máfan nǐ bāng wǒ yíxià.', meaning: 'Làm phiền bạn giúp tôi một chút.', fillTarget: '麻烦', fillPinyin: 'máfan', context: 'Nhờ người khác hỗ trợ' },
      { hanzi: '今天谢谢你，明天见！', pinyin: 'Jīntiān xièxie nǐ, míngtiān jiàn!', meaning: 'Hôm nay cảm ơn bạn, mai gặp nhé!', fillTarget: '明天见', fillPinyin: 'míngtiān jiàn', context: 'Chào tạm biệt đồng nghiệp cuối ngày' },
      { hanzi: '路上小心，回头见！', pinyin: 'Lùshang xiǎoxīn, huítóu jiàn!', meaning: 'Đi đường cẩn thận, lát gặp lại nhé!', fillTarget: '回头见', fillPinyin: 'huítóu jiàn', context: 'Tiễn bạn ra về' },
      { hanzi: '时间不早了，晚安！', pinyin: 'Shíjiān bù zǎo le, wǎn’ān!', meaning: 'Khuya rồi đấy, chúc ngủ ngon!', fillTarget: '晚安', fillPinyin: 'wǎn’ān', context: 'Chúc ngủ ngon buổi tối' }
    ],
    qas: [
      { questionHanzi: '好久不见，最近怎么样？', questionPinyin: 'Hǎojiǔ bújiàn, zuìjìn zěnmeyàng?', questionMeaning: 'Lâu rồi không gặp, dạo này thế nào?', answerHanzi: '挺好的，你呢？', answerPinyin: 'Tǐng hǎo de, nǐ ne?', answerMeaning: 'Khá ổn bạn ạ, còn bạn?' },
      { questionHanzi: '早上好！昨晚睡得好吗？', questionPinyin: 'Zǎoshang hǎo! Zuówǎn shuì de hǎo ma?', questionMeaning: 'Chào buổi sáng! Tối qua ngủ ngon không?', answerHanzi: '睡得很好，谢谢！', answerPinyin: 'Shuì de hěn hǎo, xièxie!', answerMeaning: 'Ngủ ngon lắm, cảm ơn nhé!' },
      { questionHanzi: '真对不起，我迟到了！', questionPinyin: 'Zhēn duìbuqǐ, wǒ chídào le!', questionMeaning: 'Thật xin lỗi, tôi đến trễ rồi!', answerHanzi: '没关系，我也刚到！', answerPinyin: 'Méi guānxi, wǒ yě gāng dào!', answerMeaning: 'Không sao đâu, mình cũng vừa mới tới!' },
      { questionHanzi: '太感谢你的帮忙了！', questionPinyin: 'Tài gǎnxiè nǐ de bāngmáng le!', questionMeaning: 'Cảm ơn sự giúp đỡ của bạn rất nhiều!', answerHanzi: '不用谢，别客气！', answerPinyin: 'Búyòng xiè, bié kèqi!', answerMeaning: 'Không cần cảm ơn, đừng khách sáo!' },
      { questionHanzi: '打扰一下，我可以进来吗？', questionPinyin: 'Dǎrǎo yíxià, wǒ kěyǐ jìnlái ma?', questionMeaning: 'Xin phép làm phiền, tôi có thể vào không?', answerHanzi: '当然可以，请进请坐！', answerPinyin: 'Dāngrán kěyǐ, qǐng jìn qǐng zuò!', answerMeaning: 'Tất nhiên rồi, mời vào mời ngồi!' },
      { questionHanzi: '那我先回去了，再见！', questionPinyin: 'Nà wǒ xiān huíqù le, zàijiàn!', questionMeaning: 'Vậy tôi về trước đây, tạm biệt!', answerHanzi: '慢走，明天见！', answerPinyin: 'Mànzǒu, míngtiān jiàn!', answerMeaning: 'Đi thong thả nhé, mai gặp!' },
      { questionHanzi: '晚安，祝你好梦！', questionPinyin: 'Wǎn’ān, zhù nǐ hǎomèng!', questionMeaning: 'Ngủ ngon, chúc bạn mơ đẹp!', answerHanzi: '晚安，明天见！', answerPinyin: 'Wǎn’ān, míngtiān jiàn!', answerMeaning: 'Ngủ ngon, mai gặp nhé!' },
      { questionHanzi: '你好！你现在忙吗？', questionPinyin: 'Nǐ hǎo! Nǐ xiànzài máng ma?', questionMeaning: 'Xin chào! Bây giờ bạn có bận không?', answerHanzi: '不忙，有什么事吗？', answerPinyin: 'Bù máng, yǒu shénme shì ma?', answerMeaning: 'Không bận đâu, có việc gì thế?' }
    ]
  },

  // =========================================================================
  // ẢI 2: GIỚI THIỆU TÊN & QUỐC TỊCH
  // =========================================================================
  {
    levelNumber: 2,
    topicTitle: 'Giới thiệu Tên & Quốc tịch',
    words: [
      { hanzi: '名字', pinyin: 'míngzi', hanViet: 'Danh tự', meaning: 'Tên gọi', tips: 'Danh (名) là tên, Tự (字) là chữ viết.' },
      { hanzi: '姓', pinyin: 'xìng', hanViet: 'Tính', meaning: 'Họ (trong họ tên)', tips: 'Người Trung Quốc rất lịch sự khi hỏi: "您贵姓？" (Quý tính của ngài là gì?).' },
      { hanzi: '叫', pinyin: 'jiào', hanViet: 'Khiếu', meaning: 'Gọi là, tên là', tips: 'Dùng trong mẫu câu: 我叫... (Tôi tên là...).' },
      { hanzi: '越南', pinyin: 'Yuènán', hanViet: 'Việt Nam', meaning: 'Nước Việt Nam', tips: 'Việt (越) + Nam (南).' },
      { hanzi: '中国', pinyin: 'Zhōngguó', hanViet: 'Trung Quốc', meaning: 'Nước Trung Quốc', tips: 'Trung (中 = giữa) + Quốc (国 = đất nước).' },
      { hanzi: '美国', pinyin: 'Měiguó', hanViet: 'Mỹ Quốc', meaning: 'Nước Mỹ (Hoa Kỳ)', tips: 'Chữ Mỹ (美) nghĩa gốc là đẹp đẽ.' },
      { hanzi: '日本', pinyin: 'Rìběn', hanViet: 'Nhật Bản', meaning: 'Nước Nhật Bản', tips: 'Nhật (日 = mặt trời) + Bản (本 = gốc) — xứ sở mặt trời mọc.' },
      { hanzi: '韩国', pinyin: 'Hánguó', hanViet: 'Hàn Quốc', meaning: 'Nước Hàn Quốc', tips: 'Hàn (韩) + Quốc (国).' },
      { hanzi: '哪国人', pinyin: 'nǎ guó rén', hanViet: 'Na quốc nhân', meaning: 'Người nước nào', tips: 'Chữ 哪 (nǎ = nào) đặt trước 国人 (người nước).' },
      { hanzi: '认识', pinyin: 'rènshi', hanViet: 'Nhận thức', meaning: 'Quen biết', tips: '很高兴认识你 = Rất vui được làm quen với bạn.' },
      { hanzi: '高兴', pinyin: 'gāoxìng', hanViet: 'Cao hứng', meaning: 'Vui vẻ, hân hạnh', tips: 'Cao (高) + Hứng (兴) = Rất vui sướng.' },
      { hanzi: '来自', pinyin: 'láizì', hanViet: 'Lai tự', meaning: 'Đến từ (địa phương/quốc gia)', tips: 'Dùng trong câu trang trọng: 我来自越南.' },
      { hanzi: '河内', pinyin: 'Hénèi', hanViet: 'Hà Nội', meaning: 'Thủ đô Hà Nội', tips: 'Hà (河 = sông) + Nội (内 = bên trong).' },
      { hanzi: '胡志明市', pinyin: 'Húzhìmíng shì', hanViet: 'Hồ Chí Minh thị', meaning: 'Thành phố Hồ Chí Minh', tips: 'Thị (市) nghĩa là thành phố.' },
      { hanzi: '学生', pinyin: 'xuésheng', hanViet: 'Học sinh', meaning: 'Học sinh, sinh viên', tips: 'Học (学) + Sinh (生).' },
      { hanzi: '老师', pinyin: 'lǎoshī', hanViet: 'Lão sư', meaning: 'Thầy cô giáo', tips: 'Từ tôn kính gọi người dạy học.' },
      { hanzi: '工程师', pinyin: 'gōngchéngshī', hanViet: 'Công trình sư', meaning: 'Kỹ sư', tips: 'Sư (师) chỉ người có chuyên môn cao.' },
      { hanzi: '介绍', pinyin: 'jièshào', hanViet: 'Giới thiệu', meaning: 'Giới thiệu', tips: '自我介绍 = Tự giới thiệu bản thân.' }
    ],
    sentences: [
      { hanzi: '请问，你叫什么名字？', pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?', meaning: 'Xin hỏi, bạn tên là gì?', fillTarget: '名字', fillPinyin: 'míngzi', context: 'Hỏi tên người mới gặp' },
      { hanzi: '我叫李明。', pinyin: 'Wǒ jiào Lǐ Míng.', meaning: 'Tôi tên là Lý Minh.', fillTarget: '叫', fillPinyin: 'jiào', context: 'Tự giới thiệu tên' },
      { hanzi: '请问，您贵姓？', pinyin: 'Qǐngwèn, nín guìxìng?', meaning: 'Xin hỏi, quý danh/họ của ngài là gì?', fillTarget: '贵姓', fillPinyin: 'guìxìng', context: 'Hỏi họ một cách lịch sự' },
      { hanzi: '我姓陈，叫陈兰。', pinyin: 'Wǒ xìng Chén, jiào Chén Lán.', meaning: 'Tôi họ Trần, tên là Trần Lan.', fillTarget: '姓', fillPinyin: 'xìng', context: 'Giới thiệu cả họ và tên' },
      { hanzi: '你是哪国人？', pinyin: 'Nǐ shì nǎ guó rén?', meaning: 'Bạn là người nước nào?', fillTarget: '哪国', fillPinyin: 'nǎ guó', context: 'Hỏi quốc tịch đối phương' },
      { hanzi: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', meaning: 'Tôi là người Việt Nam.', fillTarget: '越南', fillPinyin: 'Yuènán', context: 'Trả lời quốc tịch Việt Nam' },
      { hanzi: '他是中国人，会说越南语。', pinyin: 'Tā shì Zhōngguó rén, huì shuō Yuènányǔ.', meaning: 'Anh ấy là người Trung Quốc, biết nói tiếng Việt.', fillTarget: '中国', fillPinyin: 'Zhōngguó', context: 'Giới thiệu quốc tịch bạn bè' },
      { hanzi: '我来自越南河内。', pinyin: 'Wǒ láizì Yuènán Hénèi.', meaning: 'Tôi đến từ Hà Nội, Việt Nam.', fillTarget: '来自', fillPinyin: 'láizì', context: 'Nói quê quán hoặc thành phố' },
      { hanzi: '我住在胡志明市。', pinyin: 'Wǒ zhù zài Húzhìmíng shì.', meaning: 'Tôi sống ở Thành phố Hồ Chí Minh.', fillTarget: '住在', fillPinyin: 'zhù zài', context: 'Giới thiệu nơi đang sinh sống' },
      { hanzi: '认识你很高兴！', pinyin: 'Rènshi nǐ hěn gāoxìng!', meaning: 'Rất vui được làm quen với bạn!', fillTarget: '认识', fillPinyin: 'rènshi', context: 'Thể hiện thiện chí khi mới quen' },
      { hanzi: '我也是越南留学生。', pinyin: 'Wǒ yě shì Yuènán liúxuéshēng.', meaning: 'Tôi cũng là du học sinh Việt Nam.', fillTarget: '也是', fillPinyin: 'yě shì', context: 'Tìm điểm chung khi trò chuyện' },
      { hanzi: '你现在是学生吗？', pinyin: 'Nǐ xiànzài shì xuésheng ma?', meaning: 'Bây giờ bạn là sinh viên phải không?', fillTarget: '学生', fillPinyin: 'xuésheng', context: 'Hỏi nghề nghiệp/vai trò' },
      { hanzi: '不是，我是中文老师。', pinyin: 'Bú shì, wǒ shì Zhōngwén lǎoshī.', meaning: 'Không phải, tôi là giáo viên tiếng Trung.', fillTarget: '老师', fillPinyin: 'lǎoshī', context: 'Đính chính nghề nghiệp' },
      { hanzi: '我的朋友是韩国人。', pinyin: 'Wǒ de péngyou shì Hánguó rén.', meaning: 'Bạn của tôi là người Hàn Quốc.', fillTarget: '韩国', fillPinyin: 'Hánguó', context: 'Giới thiệu bạn quốc tế' },
      { hanzi: '她是日本人，住在东京。', pinyin: 'Tā shì Rìběn rén, zhù zài Dōngjīng.', meaning: 'Cô ấy là người Nhật Bản, sống ở Tokyo.', fillTarget: '日本', fillPinyin: 'Rìběn', context: 'Giới thiệu bạn người Nhật' },
      { hanzi: '请允许我自我介绍一下。', pinyin: 'Qǐng yǔnxǔ wǒ zìwǒ jièshào yíxià.', meaning: 'Xin phép cho tôi tự giới thiệu bản thân một chút.', fillTarget: '介绍', fillPinyin: 'jièshào', context: 'Mở đầu bài giới thiệu trang trọng' },
      { hanzi: '我是一名软件工程师。', pinyin: 'Wǒ shì yì míng ruǎnjiàn gōngchéngshī.', meaning: 'Tôi là một kỹ sư phần mềm.', fillTarget: '工程师', fillPinyin: 'gōngchéngshī', context: 'Giới thiệu nghề nghiệp cụ thể' },
      { hanzi: '我们可以交换微信吗？', pinyin: 'Wǒmen kěyǐ jiāohuàn Wēixìn ma?', meaning: 'Chúng ta có thể kết bạn WeChat không?', fillTarget: '微信', fillPinyin: 'Wēixìn', context: 'Xin liên hệ sau khi làm quen' }
    ],
    qas: [
      { questionHanzi: '你好，请问你叫什么名字？', questionPinyin: 'Nǐ hǎo, qǐngwèn nǐ jiào shénme míngzi?', questionMeaning: 'Xin chào, cho hỏi bạn tên là gì?', answerHanzi: '你好，我叫阿敏！', answerPinyin: 'Nǐ hǎo, wǒ jiào Ā Mǐn!', answerMeaning: 'Chào bạn, tôi tên là A Mẫn!' },
      { questionHanzi: '你好，请问您贵姓？', questionPinyin: 'Nǐ hǎo, qǐngwèn nín guìxìng?', questionMeaning: 'Chào bạn, xin hỏi quý họ của bạn là gì?', answerHanzi: '免贵姓阮，叫阮华。', answerPinyin: 'Miǎnguì xìng Ruǎn, jiào Ruǎn Huá.', answerMeaning: 'Tôi họ Nguyễn, tên là Nguyễn Hoa.' },
      { questionHanzi: '请问，您来自哪个国家？', questionPinyin: 'Qǐngwèn, nín láizì nǎge guójiā?', questionMeaning: 'Xin hỏi, bạn đến từ quốc gia nào vậy?', answerHanzi: '我是越南人，我来自河内。', answerPinyin: 'Wǒ shì Yuènán rén, wǒ láizì Hénèi.', answerMeaning: 'Tôi là người Việt Nam, đến từ Hà Nội.' },
      { questionHanzi: '很高兴认识你！', questionPinyin: 'Hěn gāoxìng rènshi nǐ!', questionMeaning: 'Rất vui được quen biết bạn!', answerHanzi: '认识你我也很高兴！', answerPinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng!', answerMeaning: 'Quen biết bạn tôi cũng rất vui!' },
      { questionHanzi: '你在越南做什么工作？', questionPinyin: 'Nǐ zài Yuènán zuò shénme gōngzuò?', questionMeaning: 'Bạn làm công việc gì ở Việt Nam?', answerHanzi: '我是一名工程师。', answerPinyin: 'Wǒ shì yì míng gōngchéngshī.', answerMeaning: 'Tôi là một kỹ sư.' },
      { questionHanzi: '这位是你的中国朋友吗？', questionPinyin: 'Zhè wèi shì nǐ de Zhōngguó péngyou ma?', questionMeaning: 'Vị này là bạn Trung Quốc của bạn à?', answerHanzi: '是的，他叫王伟。', answerPinyin: 'Shì de, tā jiào Wáng Wěi.', answerMeaning: 'Đúng vậy, anh ấy tên Vương Vĩ.' },
      { questionHanzi: '你也是大学生吗？', questionPinyin: 'Nǐ yě shì dàxuéshēng ma?', questionMeaning: 'Bạn cũng là sinh viên đại học à?', answerHanzi: '是的，我在学中文。', answerPinyin: 'Shì de, wǒ zài xué Zhōngwén.', answerMeaning: 'Đúng rồi, tôi đang học tiếng Trung.' },
      { questionHanzi: '可以加你的微信吗？', questionPinyin: 'Kěyǐ jiā nǐ de Wēixìn ma?', questionMeaning: 'Mình kết bạn WeChat với bạn được không?', answerHanzi: '可以啊，这是我的二维码。', answerPinyin: 'Kěyǐ a, zhè shì wǒ de èrwéimǎ.', answerMeaning: 'Được chứ, đây là mã QR của mình.' }
    ]
  },

  // =========================================================================
  // ẢI 3: ĐI ĂN QUÁN & GỌI MÓN
  // =========================================================================
  {
    levelNumber: 3,
    topicTitle: 'Đi ăn quán & Gọi món',
    words: [
      { hanzi: '服务员', pinyin: 'fúwùyuán', hanViet: 'Phục vụ viên', meaning: 'Nhân viên phục vụ, bồi bàn', tips: 'Gọi nhân viên ở nhà hàng Trung Quốc hãy hô: "服务员！" (Fúwùyuán!).' },
      { hanzi: '菜单', pinyin: 'càidān', hanViet: 'Thái đơn', meaning: 'Thực đơn (Menu)', tips: 'Thái (菜 = món ăn) + Đơn (单 = danh sách).' },
      { hanzi: '点菜', pinyin: 'diǎncài', hanViet: 'Điểm thái', meaning: 'Gọi món ăn', tips: 'Điểm (点 = chọn/chấm) + Thái (菜 = món).' },
      { hanzi: '位子', pinyin: 'wèizi', hanViet: 'Vị tử', meaning: 'Chỗ ngồi, bàn trống', tips: 'Vào quán đông người thường hỏi: "请问有位子吗？".' },
      { hanzi: '米饭', pinyin: 'mǐfàn', hanViet: 'Mễ phạn', meaning: 'Cơm trắng', tips: 'Mễ (米 = gạo) + Phạn (饭 = cơm).' },
      { hanzi: '牛肉面', pinyin: 'niúròu miàn', hanViet: 'Ngưu nhục miến', meaning: 'Mì thịt bò', tips: 'Ngưu (牛 = bò) + Nhục (肉 = thịt) + Miến (面 = mì).' },
      { hanzi: '饺子', pinyin: 'jiǎozi', hanViet: 'Giáo tử', meaning: 'Bánh sủi cảo', tips: 'Món ăn truyền thống nổi tiếng của Trung Quốc.' },
      { hanzi: '汤', pinyin: 'tāng', hanViet: 'Thang', meaning: 'Canh, súp, nước dùng', tips: 'Có bộ Thủy (氵) bên trái chỉ chất lỏng.' },
      { hanzi: '水', pinyin: 'shuǐ', hanViet: 'Thủy', meaning: 'Nước uống', tips: '白开水 (báikāishuǐ) là nước lọc đun sôi để nguội.' },
      { hanzi: '奶茶', pinyin: 'nǎichá', hanViet: 'Nãi trà', meaning: 'Trà sữa', tips: 'Nãi (奶 = sữa) + Trà (茶 = trà).' },
      { hanzi: '冰块', pinyin: 'bīngkuài', hanViet: 'Băng khối', meaning: 'Đá viên (bỏ đồ uống)', tips: '加冰 (thêm đá), 去冰 (không đá).' },
      { hanzi: '辣', pinyin: 'là', hanViet: 'Lạt', meaning: 'Cay', tips: 'Không ăn được cay hãy dặn đầu bếp: 不要辣 (búyào là).' },
      { hanzi: '香菜', pinyin: 'xiāngcài', hanViet: 'Hương thái', meaning: 'Rau mùi (ngò rí)', tips: 'Nếu bạn không ăn rau mùi: 不要放香菜.' },
      { hanzi: '筷子', pinyin: 'kuàizi', hanViet: 'Khoái tử', meaning: 'Đôi đũa', tips: 'Có bộ Trúc (竹) ở trên vì ngày xưa đũa làm bằng tre.' },
      { hanzi: '勺子', pinyin: 'sháozi', hanViet: 'Thược tử', meaning: 'Cái thìa / muỗng', tips: 'Dùng để múc canh hoặc ăn cơm.' },
      { hanzi: '好吃', pinyin: 'hǎochī', hanViet: 'Hảo ngật', meaning: 'Ngon miệng (đồ ăn)', tips: 'Đồ uống ngon dùng Hảo hát (好喝 - hǎohē).' },
      { hanzi: '打包', pinyin: 'dǎbāo', hanViet: 'Đả bao', meaning: 'Gói mang về', tips: 'Ăn không hết hoặc mua mang đi dùng chữ 打包.' },
      { hanzi: '买单', pinyin: 'mǎidān', hanViet: 'Mãi đơn', meaning: 'Tính tiền, thanh toán hóa đơn', tips: 'Câu cửa miệng khi ăn xong ở quán!' }
    ],
    sentences: [
      { hanzi: '请问，现在有位子吗？', pinyin: 'Qǐngwèn, xiànzài yǒu wèizi ma?', meaning: 'Xin hỏi, bây giờ còn bàn trống không?', fillTarget: '位子', fillPinyin: 'wèizi', context: 'Vừa bước vào quán ăn' },
      { hanzi: '我们一共有三位。', pinyin: 'Wǒmen yígòng yǒu sān wèi.', meaning: 'Nhóm chúng tôi có tổng cộng 3 người.', fillTarget: '三位', fillPinyin: 'sān wèi', context: 'Báo số lượng khách cho phục vụ' },
      { hanzi: '服务员，请给我菜单！', pinyin: 'Fúwùyuán, qǐng gěi wǒ càidān!', meaning: 'Phục vụ ơi, cho tôi xem thực đơn!', fillTarget: '菜单', fillPinyin: 'càidān', context: 'Xin menu để chọn món' },
      { hanzi: '我现在可以点菜吗？', pinyin: 'Wǒ xiànzài kěyǐ diǎncài ma?', meaning: 'Bây giờ tôi có thể gọi món chưa?', fillTarget: '点菜', fillPinyin: 'diǎncài', context: 'Gọi nhân viên đến ghi món' },
      { hanzi: '我想吃一碗牛肉面。', pinyin: 'Wǒ xiǎng chī yì wǎn niúròu miàn.', meaning: 'Tôi muốn ăn một tô mì bò.', fillTarget: '想吃', fillPinyin: 'xiǎng chī', context: 'Gọi món chính' },
      { hanzi: '请给我来一盘饺子和两碗米饭。', pinyin: 'Qǐng gěi wǒ lái yì pán jiǎozi hé liǎng wǎn mǐfàn.', meaning: 'Cho tôi một đĩa sủi cảo và hai bát cơm.', fillTarget: '米饭', fillPinyin: 'mǐfàn', context: 'Gọi thêm cơm và sủi cảo' },
      { hanzi: '你们这儿有什么招牌菜？', pinyin: 'Nǐmen zhèr yǒu shénme zhāopái cài?', meaning: 'Quán mình có món đặc sản nổi tiếng nào?', fillTarget: '招牌', fillPinyin: 'zhāopái', context: 'Hỏi món ngon nhất của quán' },
      { hanzi: '我不能吃辣，请不要放辣。', pinyin: 'Wǒ bù néng chī là, qǐng búyào fàng là.', meaning: 'Tôi không ăn được cay, đừng bỏ ớt nhé.', fillTarget: '吃辣', fillPinyin: 'chī là', context: 'Dặn đầu bếp độ cay' },
      { hanzi: '请不要放香菜，谢谢！', pinyin: 'Qǐng búyào fàng xiāngcài, xièxie!', meaning: 'Làm ơn đừng bỏ rau mùi nhé, cảm ơn!', fillTarget: '香菜', fillPinyin: 'xiāngcài', context: 'Dặn không bỏ rau thơm' },
      { hanzi: '我想喝一杯少糖的奶茶。', pinyin: 'Wǒ xiǎng hē yì bēi shǎo táng de nǎichá.', meaning: 'Tôi muốn uống một ly trà sữa ít đường.', fillTarget: '奶茶', fillPinyin: 'nǎichá', context: 'Gọi đồ uống tùy chỉnh' },
      { hanzi: '请帮我加一点儿冰块。', pinyin: 'Qǐng bāng wǒ jiā yìdiǎnr bīngkuài.', meaning: 'Giúp tôi thêm một chút đá viên nhé.', fillTarget: '冰块', fillPinyin: 'bīngkuài', context: 'Xin thêm đá lạnh' },
      { hanzi: '请给我一双筷子和勺子。', pinyin: 'Qǐng gěi wǒ yì shuāng kuàizi hé sháozi.', meaning: 'Cho tôi xin một đôi đũa và cái thìa.', fillTarget: '筷子', fillPinyin: 'kuàizi', context: 'Xin thêm dụng cụ ăn' },
      { hanzi: '请问，我们的菜好了吗？', pinyin: 'Qǐngwèn, wǒmen de cài hǎo le ma?', meaning: 'Cho hỏi, món ăn của bọn tôi xong chưa?', fillTarget: '好了', fillPinyin: 'hǎo le', context: 'Nhắc nhẹ khi đợi món hơi lâu' },
      { hanzi: '这道菜非常好吃！', pinyin: 'Zhè dào cài fēicháng hǎochī!', meaning: 'Món ăn này ngon tuyệt vời!', fillTarget: '好吃', fillPinyin: 'hǎochī', context: 'Khen món ăn ngon' },
      { hanzi: '这杯果汁真好喝！', pinyin: 'Zhè bēi guǒzhī zhēn hǎohē!', meaning: 'Ly nước ép này uống ngon thật!', fillTarget: '好喝', fillPinyin: 'hǎohē', context: 'Khen đồ uống ngon' },
      { hanzi: '吃不完，请帮我打包。', pinyin: 'Chī bù wán, qǐng bāng wǒ dǎbāo.', meaning: 'Ăn không hết rồi, gói mang về giúp tôi nhé.', fillTarget: '打包', fillPinyin: 'dǎbāo', context: 'Xin hộp mang thức ăn thừa về' },
      { hanzi: '服务员，麻烦买单！', pinyin: 'Fúwùyuán, máfan mǎidān!', meaning: 'Phục vụ ơi, làm phiền tính tiền giúp!', fillTarget: '买单', fillPinyin: 'mǎidān', context: 'Gọi thanh toán khi ăn xong' },
      { hanzi: '可以扫码支付吗？', pinyin: 'Kěyǐ sǎomǎ zhīfù ma?', meaning: 'Có thể quét mã QR thanh toán không?', fillTarget: '扫码', fillPinyin: 'sǎomǎ', context: 'Hỏi hình thức trả tiền' }
    ],
    qas: [
      { questionHanzi: '欢迎光临！请问几位？', questionPinyin: 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', questionMeaning: 'Hoan nghênh quý khách! Xin hỏi đi mấy người ạ?', answerHanzi: '两位，有靠窗的位子吗？', answerPinyin: 'Liǎng wèi, yǒu kào chuāng de wèizi ma?', answerMeaning: 'Hai người ạ, có bàn cạnh cửa sổ không?' },
      { questionHanzi: '请问您想点什么菜？', questionPinyin: 'Qǐngwèn nín xiǎng diǎn shénme cài?', questionMeaning: 'Xin hỏi quý khách muốn gọi món gì?', answerHanzi: '我要一碗牛肉面，不要辣。', answerPinyin: 'Wǒ yào yì wǎn niúròu miàn, búyào là.', answerMeaning: 'Tôi lấy một tô mì bò, không cay nhé.' },
      { questionHanzi: '您要喝点什么吗？', questionPinyin: 'Nín yào hē diǎn shénme ma?', questionMeaning: 'Bạn có muốn uống chút gì không?', answerHanzi: '给我一杯冰水就行了。', answerPinyin: 'Gěi wǒ yì bēi bīngshuǐ jiù xíng le.', answerMeaning: 'Cho tôi một cốc nước đá là được rồi.' },
      { questionHanzi: '这个汤还可以吗？', questionPinyin: 'Zhège tāng hái kěyǐ ma?', questionMeaning: 'Món canh này ăn được không ạ?', answerHanzi: '味道很好，非常好吃！', answerPinyin: 'Wèidào hěn hǎo, fēicháng hǎochī!', answerMeaning: 'Hương vị rất ngon, tuyệt vời!' },
      { questionHanzi: '您还要加别的菜吗？', questionPinyin: 'Nín hái yào jiā biéde cài ma?', questionMeaning: 'Bạn có muốn gọi thêm món khác không?', answerHanzi: '够了，请先买单吧。', answerPinyin: 'Gòu le, qǐng xiān mǎidān ba.', answerMeaning: 'Đủ rồi, tính tiền giúp tôi trước nhé.' },
      { questionHanzi: '请问一共多少钱？', questionPinyin: 'Qǐngwèn yígòng duōshao qián?', questionMeaning: 'Cho hỏi tổng cộng hết bao nhiêu tiền?', answerHanzi: '一共八十五块钱。', answerPinyin: 'Yígòng bāshíwǔ kuài qián.', answerMeaning: 'Tổng cộng là 85 tệ ạ.' },
      { questionHanzi: '您刷卡还是扫码？', questionPinyin: 'Nín shuākǎ háishi sǎomǎ?', questionMeaning: 'Bạn quẹt thẻ hay quét mã QR?', answerHanzi: '我用支付宝扫码。', answerPinyin: 'Wǒ yòng Zhīfùbǎo sǎomǎ.', answerMeaning: 'Tôi dùng Alipay để quét mã.' },
      { questionHanzi: '吃不完需要打包盒吗？', questionPinyin: 'Chī bù wán xūyào dǎbāohé ma?', questionMeaning: 'Ăn không hết có cần hộp gói mang về không ạ?', answerHanzi: '好的，麻烦给我一个盒子。', answerPinyin: 'Hǎo de, máfan gěi wǒ yí gè hézi.', answerMeaning: 'Vâng, phiền cho tôi xin một cái hộp.' }
    ]
  },

  // =========================================================================
  // ẢI 4: ĐI CHỢ & HỎI GIÁ TIỀN
  // =========================================================================
  {
    levelNumber: 4,
    topicTitle: 'Đi chợ & Hỏi giá tiền',
    words: [
      { hanzi: '多少钱', pinyin: 'duōshao qián', hanViet: 'Đa thiểu tiền', meaning: 'Bao nhiêu tiền', tips: 'Câu hỏi giá tiền kinh điển nhất khi đi mua sắm.' },
      { hanzi: '太贵了', pinyin: 'tài guì le', hanViet: 'Thái quý liễu', meaning: 'Đắt quá rồi', tips: 'Cấu trúc 太...了 dùng để cảm thán mức độ cao (quá đắt!).' },
      { hanzi: '便宜', pinyin: 'piányi', hanViet: 'Tiện nghi', meaning: 'Rẻ, giá hời', tips: 'Chú ý phát âm là piányi chứ không phải biànyi.' },
      { hanzi: '打折', pinyin: 'dǎzhé', hanViet: 'Đả chiết', meaning: 'Giảm giá, khuyến mãi', tips: '打八折 (giảm còn 80% = giảm 20%).' },
      { hanzi: '块', pinyin: 'kuài', hanViet: 'Khối', meaning: 'Đồng / Tệ (khẩu ngữ)', tips: 'Văn viết là 元 (yuán), văn nói người Trung nói 块 (kuài).' },
      { hanzi: '斤', pinyin: 'jīn', hanViet: 'Cân', meaning: 'Cân Trung Quốc (500 gram)', tips: '1 cân (斤) Trung Quốc chỉ nặng bằng nửa kg Việt Nam.' },
      { hanzi: '水果', pinyin: 'shuǐguǒ', hanViet: 'Thủy quả', meaning: 'Hoa quả, trái cây', tips: 'Thủy (nước) + Quả (trái cây mọng nước).' },
      { hanzi: '苹果', pinyin: 'píngguǒ', hanViet: 'Bình quả', meaning: 'Quả táo', tips: 'Điện thoại iPhone tiếng Trung cũng gọi là 苹果手机.' },
      { hanzi: '衣服', pinyin: 'yīfu', hanViet: 'Y phục', meaning: 'Quần áo', tips: 'Chữ Y (衣) là áo, Phục (服) là trang phục.' },
      { hanzi: '试穿', pinyin: 'shìchuān', hanViet: 'Thí xuyên', meaning: 'Mặc thử (quần áo)', tips: 'Thí (试 = thử) + Xuyên (穿 = mặc).' },
      { hanzi: '大号', pinyin: 'dàhào', hanViet: 'Đại hiệu', meaning: 'Cỡ lớn (Size L)', tips: 'Tiểu hiệu (小号 = size S), Trung hiệu (中号 = size M).' },
      { hanzi: '颜色', pinyin: 'yánsè', hanViet: 'Nhan sắc', meaning: 'Màu sắc', tips: 'Chữ Sắc (色) chỉ màu sắc của sản phẩm.' },
      { hanzi: '现金', pinyin: 'xiànjīn', hanViet: 'Hiện kim', meaning: 'Tiền mặt', tips: 'Hiện (hiện tại) + Kim (tiền vàng).' },
      { hanzi: '找零', pinyin: 'zhǎolíng', hanViet: 'Trảo linh', meaning: 'Tiền thừa / Thối lại tiền lẻ', tips: 'Dùng khi bạn đưa tờ tiền lớn trả tiền mặt.' },
      { hanzi: '收据', pinyin: 'shōujù', hanViet: 'Thu cứ', meaning: 'Biên lai / Hóa đơn mua hàng', tips: 'Cần lấy để bảo hành hoặc đổi trả đồ.' },
      { hanzi: '退换', pinyin: 'tuìhuàn', hanViet: 'Thoái hoán', meaning: 'Đổi trả hàng', tips: 'Thoái (trả lại) + Hoán (đổi cái khác).' },
      { hanzi: '划算', pinyin: 'huásuàn', hanViet: 'Hoạch toán', meaning: 'Đáng tiền, hời', tips: 'Khen món đồ giá hợp lý, rất đáng mua.' },
      { hanzi: '付款', pinyin: 'fùkuǎn', hanViet: 'Phó khoản', meaning: 'Thanh toán / Trả tiền', tips: 'Phó (trả) + Khoản (số tiền).' }
    ],
    sentences: [
      { hanzi: '请问，这个多少钱？', pinyin: 'Qǐngwèn, zhège duōshao qián?', meaning: 'Cho hỏi, cái này bao nhiêu tiền?', fillTarget: '多少', fillPinyin: 'duōshao', context: 'Hỏi giá món đồ ở chợ' },
      { hanzi: '苹果怎么卖？多少钱一斤？', pinyin: 'Píngguǒ zěnme mài? Duōshao qián yì jīn?', meaning: 'Táo bán thế nào? Bao nhiêu tiền một cân?', fillTarget: '一斤', fillPinyin: 'yì jīn', context: 'Hỏi giá trái cây theo cân' },
      { hanzi: '太贵了，能便宜一点儿吗？', pinyin: 'Tài guì le, néng piányi yìdiǎnr ma?', meaning: 'Đắt quá rồi, có thể rẻ hơn chút được không?', fillTarget: '便宜', fillPinyin: 'piányi', context: 'Mặc cả giảm giá khi đi chợ' },
      { hanzi: '这件衣服可以打折吗？', pinyin: 'Zhè jiàn yīfu kěyǐ dǎzhé ma?', meaning: 'Bộ quần áo này có được giảm giá không?', fillTarget: '打折', fillPinyin: 'dǎzhé', context: 'Hỏi chương trình khuyến mãi' },
      { hanzi: '今天全场打八折！', pinyin: 'Jīntiān quánchǎng dǎ bā zhé!', meaning: 'Hôm nay toàn cửa hàng giảm giá 20%!', fillTarget: '八折', fillPinyin: 'bā zhé', context: 'Người bán thông báo mức giảm' },
      { hanzi: '我要买两斤香蕉和三个苹果。', pinyin: 'Wǒ yào mǎi liǎng jīn xiāngjiāo hé sān gè píngguǒ.', meaning: 'Tôi muốn mua 2 cân chuối và 3 quả táo.', fillTarget: '苹果', fillPinyin: 'píngguǒ', context: 'Chọn số lượng hoa quả muốn mua' },
      { hanzi: '请问，这件我可以试穿吗？', pinyin: 'Qǐngwèn, zhè jiàn wǒ kěyǐ shìchuān ma?', meaning: 'Xin hỏi, chiếc này tôi thử mặc được không?', fillTarget: '试穿', fillPinyin: 'shìchuān', context: 'Xin thử đồ ở shop quần áo' },
      { hanzi: '大号有点大，有中号吗？', pinyin: 'Dàhào yǒudiǎn dà, yǒu zhōnghào ma?', meaning: 'Cỡ L hơi rộng, có cỡ M không?', fillTarget: '中号', fillPinyin: 'zhōnghào', context: 'Đổi kích cỡ vừa người hơn' },
      { hanzi: '还有别的颜色吗？我想看黑色的。', pinyin: 'Hái yǒu biéde yánsè ma? Wǒ xiǎng kàn hēisè de.', meaning: 'Còn màu khác không? Tôi muốn xem màu đen.', fillTarget: '颜色', fillPinyin: 'yánsè', context: 'Hỏi màu sắc khác của sản phẩm' },
      { hanzi: '这个质量不错，很划算！', pinyin: 'Zhège zhìliàng búcuò, hěn huásuàn!', meaning: 'Cái này chất lượng tốt, rất đáng tiền!', fillTarget: '划算', fillPinyin: 'huásuàn', context: 'Đánh giá món đồ giá hời' },
      { hanzi: '一共一百二十块钱。', pinyin: 'Yígòng yìbǎi èrshí kuài qián.', meaning: 'Tổng cộng hết 120 tệ ạ.', fillTarget: '一共', fillPinyin: 'yígòng', context: 'Tính tổng giá các món' },
      { hanzi: '给你一百块，请找零。', pinyin: 'Gěi nǐ yìbǎi kuài, qǐng zhǎolíng.', meaning: 'Gửi bạn 100 tệ, xin thối lại tiền thừa.', fillTarget: '找零', fillPinyin: 'zhǎolíng', context: 'Thanh toán bằng tiền mặt' },
      { hanzi: '我没有现金，可以微信支付吗？', pinyin: 'Wǒ méiyǒu xiànjīn, kěyǐ Wēixìn zhīfù ma?', meaning: 'Tôi không mang tiền mặt, trả qua WeChat được không?', fillTarget: '现金', fillPinyin: 'xiànjīn', context: 'Xin trả tiền bằng ví điện tử' },
      { hanzi: '请问在哪里付款？', pinyin: 'Qǐngwèn zài nǎlǐ fùkuǎn?', meaning: 'Xin hỏi thanh toán tiền ở quầy nào ạ?', fillTarget: '付款', fillPinyin: 'fùkuǎn', context: 'Tìm quầy thu ngân' },
      { hanzi: '请给我一张收据，谢谢！', pinyin: 'Qǐng gěi wǒ yì zhāng shōujù, xièxie!', meaning: 'Vui lòng cho tôi xin một tờ hóa đơn, cảm ơn!', fillTarget: '收据', fillPinyin: 'shōujù', context: 'Xin hóa đơn mua hàng' },
      { hanzi: '如果尺码不合适，可以退换吗？', pinyin: 'Rúguǒ chǐmǎ bù héshì, kěyǐ tuìhuàn ma?', meaning: 'Nếu kích cỡ không vừa, có đổi trả được không?', fillTarget: '退换', fillPinyin: 'tuìhuàn', context: 'Hỏi chính sách đổi hàng' },
      { hanzi: '太好了，就买这个吧！', pinyin: 'Tài hǎo le, jiù mǎi zhège ba!', meaning: 'Tuyệt quá, chốt mua cái này đi!', fillTarget: '买这', fillPinyin: 'mǎi zhè', context: 'Quyết định mua sản phẩm' },
      { hanzi: '麻烦帮我装进袋子里。', pinyin: 'Máfan bāng wǒ zhuāng jìn dàizi lǐ.', meaning: 'Phiền giúp tôi bỏ đồ vào trong túi nhé.', fillTarget: '袋子', fillPinyin: 'dàizi', context: 'Xin túi đựng hàng hóa' }
    ],
    qas: [
      { questionHanzi: '老板，这个草莓多少钱一斤？', questionPinyin: 'Lǎobǎn, zhège cǎoméi duōshao qián yì jīn?', questionMeaning: 'Ông chủ ơi, dâu tây này bao nhiêu tiền một cân?', answerHanzi: '二十块钱一斤，很甜！', answerPinyin: 'Èrshí kuài qián yì jīn, hěn tián!', answerMeaning: '20 tệ một cân, ngọt lắm đấy!' },
      { questionHanzi: '有点贵，十五块行吗？', questionPinyin: 'Yǒudiǎn guì, shíwǔ kuài xíng ma?', questionMeaning: 'Hơi đắt nhỉ, 15 tệ được không?', answerHanzi: '好吧，算你便宜一点！', answerPinyin: 'Hǎo ba, suàn nǐ piányi yìdiǎn!', answerMeaning: 'Thôi được, tính rẻ cho bạn một chút đấy!' },
      { questionHanzi: '这件衬衫还有别的颜色吗？', questionPinyin: 'Zhè jiàn chènshān hái yǒu biéde yánsè ma?', questionMeaning: 'Chiếc áo sơ mi này còn màu khác không?', answerHanzi: '还有白色和蓝色的。', answerPinyin: 'Hái yǒu báisè hé lánsè de.', answerMeaning: 'Còn màu trắng và màu xanh dương nữa ạ.' },
      { questionHanzi: '我可以试穿一下大号吗？', questionPinyin: 'Wǒ kěyǐ shìchuān yíxià dàhào ma?', questionMeaning: 'Tôi thử mặc thử cỡ L chút được không?', answerHanzi: '没问题，试衣间在右边。', answerPinyin: 'Méi wèntí, shìyījiān zài yòubiān.', answerMeaning: 'Không vấn đề, phòng thử đồ ở bên phải ạ.' },
      { questionHanzi: '这个包打折以后多少钱？', questionPinyin: 'Zhège bāo dǎzhé yǐhòu duōshao qián?', questionMeaning: 'Cái túi này sau khi giảm giá là bao nhiêu tiền?', answerHanzi: '打八折后只要一百六。', answerPinyin: 'Dǎ bā zhé hòu zhǐyào yìbǎi liù.', answerMeaning: 'Giảm 20% xong chỉ còn 160 tệ thôi.' },
      { questionHanzi: '我买这两样，一共多少钱？', questionPinyin: 'Wǒ mǎi zhè liǎng yàng, yígòng duōshao qián?', questionMeaning: 'Tôi mua hai món này, tổng cộng hết bao nhiêu?', answerHanzi: '一共九十八块钱。', answerPinyin: 'Yígòng jiǔshíbā kuài qián.', answerMeaning: 'Tổng cộng 98 tệ ạ.' },
      { questionHanzi: '这里支持支付宝付款吗？', questionPinyin: 'Zhèlǐ zhīchí Zhīfùbǎo fùkuǎn ma?', questionMeaning: 'Ở đây có hỗ trợ trả qua Alipay không?', answerHanzi: '支持的，请扫这个二维码。', answerPinyin: 'Zhīchí de, qǐng sǎo zhège èrwéimǎ.', answerMeaning: 'Có ạ, bạn quét mã QR này nhé.' },
      { questionHanzi: '七天内如果不合适能退换吗？', questionPinyin: 'Qī tiān nèi rúguǒ bù héshì néng tuìhuàn ma?', questionMeaning: 'Trong 7 ngày nếu không vừa có đổi trả được không?', answerHanzi: '保留小票就可以换。', answerPinyin: 'Bǎoliú xiǎopiào jiù kěyǐ huàn.', answerMeaning: 'Giữ lại hóa đơn là có thể đổi được ạ.' }
    ]
  },

  // =========================================================================
  // ẢI 5: HỎI ĐƯỜNG & ĐI TAXI
  // =========================================================================
  {
    levelNumber: 5,
    topicTitle: 'Hỏi đường & Đi Taxi',
    words: [
      { hanzi: '怎么走', pinyin: 'zěnme zǒu', hanViet: 'Chẩm ma tẩu', meaning: 'Đi như thế nào', tips: 'Mẫu câu hỏi đường chuẩn nhất: "...怎么走？".' },
      { hanzi: '在哪儿', pinyin: 'zài nǎr', hanViet: 'Tại nả nhi', meaning: 'Ở chỗ nào, ở đâu', tips: 'Người miền Bắc TQ hay thêm âm uốn lưỡi "儿" thành nǎr.' },
      { hanzi: '一直走', pinyin: 'yìzhí zǒu', hanViet: 'Nhất trực tẩu', meaning: 'Đi thẳng', tips: 'Nhất trực (一直) nghĩa là thẳng một mạch.' },
      { hanzi: '向左拐', pinyin: 'xiàng zuǒ guǎi', hanViet: 'Hướng tả quải', meaning: 'Rẽ sang trái', tips: 'Tả (左) là bên trái, Quải (拐) là rẽ/quẹo.' },
      { hanzi: '向右拐', pinyin: 'xiàng yòu guǎi', hanViet: 'Hướng hữu quải', meaning: 'Rẽ sang phải', tips: 'Hữu (右) là bên phải.' },
      { hanzi: '过马路', pinyin: 'guò mǎlù', hanViet: 'Quá mã lộ', meaning: 'Qua đường', tips: 'Mã lộ (马路) là đường cái lớn dành cho xe cộ.' },
      { hanzi: '十字路口', pinyin: 'shízì lùkǒu', hanViet: 'Thập tự lộ khẩu', meaning: 'Ngã tư đường', tips: 'Hình chữ Thập (十) giao cắt tạo thành ngã tư.' },
      { hanzi: '红绿灯', pinyin: 'hónglǜdēng', hanViet: 'Hồng lục đăng', meaning: 'Đèn xanh đèn đỏ', tips: 'Hồng (đỏ) + Lục (xanh lá) + Đăng (đèn).' },
      { hanzi: '对面', pinyin: 'duìmiàn', hanViet: 'Đối diện', meaning: 'Phía đối diện', tips: 'Cửa hàng ở phía đối diện bên đường.' },
      { hanzi: '附近', pinyin: 'fùjìn', hanViet: 'Phụ cận', meaning: 'Gần đây, khu lân cận', tips: '附近有地铁站吗？(Gần đây có ga tàu điện ngầm không?).' },
      { hanzi: '地铁站', pinyin: 'dìtiězhàn', hanViet: 'Địa thiết trạm', meaning: 'Ga tàu điện ngầm', tips: 'Địa (đất) + Thiết (sắt) = Đường sắt ngầm.' },
      { hanzi: '公交车', pinyin: 'gōngjiāochē', hanViet: 'Công giao xa', meaning: 'Xe buýt công cộng', tips: 'Phương tiện công cộng tiết kiệm ở thành phố.' },
      { hanzi: '出租车', pinyin: 'chūzūchē', hanViet: 'Xuất tô xa', meaning: 'Xe Taxi', tips: 'Gọi tắt là 打车 (dǎchē - bắt xe taxi).' },
      { hanzi: '机场', pinyin: 'jīchǎng', hanViet: 'Cơ trường', meaning: 'Sân bay', tips: 'Phi cơ (飞机) hạ cánh ở Cơ trường (机场).' },
      { hanzi: '火车站', pinyin: 'huǒchēzhàn', hanViet: 'Hỏa xa trạm', meaning: 'Nhà ga xe lửa / Tàu cao tốc', tips: 'Hỏa xa (火车) là tàu hỏa.' },
      { hanzi: '分钟', pinyin: 'fēnzhōng', hanViet: 'Phân chung', meaning: 'Phút (thời gian)', tips: 'Đi bộ 5 phút: 走五分钟.' },
      { hanzi: '堵车', pinyin: 'dǔchē', hanViet: 'Đổ xa', meaning: 'Tắc đường, kẹt xe', tips: 'Giờ cao điểm rất hay bị kẹt xe (堵车).' },
      { hanzi: '到了', pinyin: 'dào le', hanViet: 'Đáo liễu', meaning: 'Đến nơi rồi', tips: 'Bác tài báo khách khi tới điểm đến.' }
    ],
    sentences: [
      { hanzi: '请问，去地铁站怎么走？', pinyin: 'Qǐngwèn, qù dìtiězhàn zěnme zǒu?', meaning: 'Xin hỏi, đi đến ga tàu điện ngầm đi đường nào?', fillTarget: '怎么走', fillPinyin: 'zěnme zǒu', context: 'Hỏi đường đi ga tàu điện' },
      { hanzi: '请问，洗手间在哪儿？', pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎr?', meaning: 'Cho hỏi, nhà vệ sinh ở chỗ nào ạ?', fillTarget: '在哪儿', fillPinyin: 'zài nǎr', context: 'Hỏi vị trí nhà vệ sinh' },
      { hanzi: '从这儿一直往前走两百米。', pinyin: 'Cóng zhèr yìzhí wǎng qián zǒu liǎngbǎi mǐ.', meaning: 'Từ đây cứ đi thẳng về phía trước 200 mét.', fillTarget: '一直', fillPinyin: 'yìzhí', context: 'Chỉ đường đi thẳng' },
      { hanzi: '在前面十字路口向左拐。', pinyin: 'Zài qiánmiàn shízì lùkǒu xiàng zuǒ guǎi.', meaning: 'Ở ngã tư phía trước thì rẽ sang trái.', fillTarget: '左拐', fillPinyin: 'zuǒ guǎi', context: 'Hướng dẫn rẽ trái ở ngã tư' },
      { hanzi: '过了红绿灯再向右拐。', pinyin: 'Guò le hónglǜdēng zài xiàng yòu guǎi.', meaning: 'Qua đèn đỏ rồi rẽ sang bên phải.', fillTarget: '右拐', fillPinyin: 'yòu guǎi', context: 'Hướng dẫn rẽ phải sau đèn tín hiệu' },
      { hanzi: '银行就在超市的对面。', pinyin: 'Yínháng jiù zài chāoshì de duìmiàn.', meaning: 'Ngân hàng nằm ngay phía đối diện siêu thị.', fillTarget: '对面', fillPinyin: 'duìmiàn', context: 'Mô tả vị trí đối diện' },
      { hanzi: '离这里不远，走路五分钟。', pinyin: 'Lí zhèlǐ bù yuǎn, zǒulù wǔ fēnzhōng.', meaning: 'Cách đây không xa, đi bộ mất 5 phút.', fillTarget: '分钟', fillPinyin: 'fēnzhōng', context: 'Ước lượng thời gian đi bộ' },
      { hanzi: '过马路的时候要小心车辆。', pinyin: 'Guò mǎlù de shíhou yào xiǎoxīn chēliàng.', meaning: 'Khi sang đường phải cẩn thận xe cộ.', fillTarget: '过马路', fillPinyin: 'guò mǎlù', context: 'Nhắc nhở an toàn khi sang đường' },
      { hanzi: '请问附近有公交车站吗？', pinyin: 'Qǐngwèn fùjìn yǒu gōngjiāochē zhàn ma?', meaning: 'Xin hỏi gần đây có trạm xe buýt không?', fillTarget: '附近', fillPinyin: 'fùjìn', context: 'Tìm trạm xe buýt gần nhất' },
      { hanzi: '坐地铁二号线可以直达机场。', pinyin: 'Zuò dìtiě èr hào xiàn kěyǐ zhídá jīchǎng.', meaning: 'Đi tàu điện ngầm tuyến số 2 là tới thẳng sân bay.', fillTarget: '机场', fillPinyin: 'jīchǎng', context: 'Chỉ tuyến tàu ra sân bay' },
      { hanzi: '太远了，我们打出租车去吧。', pinyin: 'Tài yuǎn le, wǒmen dǎ chūzūchē qù ba.', meaning: 'Xa quá rồi, chúng ta bắt taxi đi nhé.', fillTarget: '出租车', fillPinyin: 'chūzūchē', context: 'Quyết định bắt xe taxi' },
      { hanzi: '师傅，请问去火车站吗？', pinyin: 'Shīfu, qǐngwèn qù huǒchēzhàn ma?', meaning: 'Bác tài ơi, xe có đi đến ga tàu hỏa không?', fillTarget: '火车站', fillPinyin: 'huǒchēzhàn', context: 'Lên xe hỏi bác tài xế' },
      { hanzi: '请系好安全带，准备出发！', pinyin: 'Qǐng jì hǎo ānquándài, zhǔnbèi chūfā!', meaning: 'Xin thắt dây an toàn vào, chuẩn bị xuất phát!', fillTarget: '安全带', fillPinyin: 'ānquándài', context: 'Tài xế nhắc khách thắt dây' },
      { hanzi: '这条路早高峰经常堵车。', pinyin: 'Zhè tiáo lù zǎo gāofēng jīngcháng dǔchē.', meaning: 'Con đường này giờ cao điểm sáng hay kẹt xe lắm.', fillTarget: '堵车', fillPinyin: 'dǔchē', context: 'Nói chuyện về tình trạng giao thông' },
      { hanzi: '到机场大概需要半个小时。', pinyin: 'Dào jīchǎng dàgài xūyào bàn gè xiǎoshí.', meaning: 'Đến sân bay mất khoảng nửa tiếng đồng hồ.', fillTarget: '半个', fillPinyin: 'bàn gè', context: 'Hỏi thời gian di chuyển' },
      { hanzi: '师傅，就在前面那个路口停吧！', pinyin: 'Shīfu, jiù zài qiánmiàn nàge lùkǒu tíng ba!', meaning: 'Bác tài ơi, dừng ngay ngã tư phía trước nhé!', fillTarget: '路口', fillPinyin: 'lùkǒu', context: 'Bảo tài xế dừng xe đúng điểm' },
      { hanzi: '火车站到了，请带好行李！', pinyin: 'Huǒchēzhàn dào le, qǐng dài hǎo xíngli!', meaning: 'Đến ga tàu rồi, nhớ mang đủ hành lý nhé!', fillTarget: '到了', fillPinyin: 'dào le', context: 'Xuống xe kiểm tra hành lý' },
      { hanzi: '不好意思，我迷路了。', pinyin: 'Bù hǎoyìsi, wǒ mílù le.', meaning: 'Ngại quá, tôi bị lạc đường mất rồi.', fillTarget: '迷路', fillPinyin: 'mílù', context: 'Báo với người dân khi bị lạc' }
    ],
    qas: [
      { questionHanzi: '请问，去天安门怎么走？', questionPinyin: 'Qǐngwèn, qù Tiān’ānmén zěnme zǒu?', questionMeaning: 'Xin hỏi, đi Thiên An Môn đi thế nào ạ?', answerHanzi: '一直向前走，在红绿灯向右拐。', answerPinyin: 'Yìzhí xiàng qián zǒu, zài hónglǜdēng xiàng yòu guǎi.', answerMeaning: 'Đi thẳng về phía trước, tới đèn đỏ rẽ phải.' },
      { questionHanzi: '地铁站离这里远不远？', questionPinyin: 'Dìtiězhàn lí zhèlǐ yuǎn bù yuǎn?', questionMeaning: 'Ga tàu điện ngầm cách đây có xa không?', answerHanzi: '不远，走路五分钟就到了。', answerPinyin: 'Bù yuǎn, zǒulù wǔ fēnzhōng jiù dào le.', answerMeaning: 'Không xa đâu, đi bộ 5 phút là tới.' },
      { questionHanzi: '师傅，麻烦去国际机场！', questionPinyin: 'Shīfu, máfan qù guójì jīchǎng!', questionMeaning: 'Bác tài ơi, phiền chở tôi ra sân bay quốc tế!', answerHanzi: '好的，请坐稳，我们出发！', answerPinyin: 'Hǎo de, qǐng zuòwěn, wǒmen chūfā!', answerMeaning: 'Vâng, ngồi vững nhé, mình xuất phát!' },
      { questionHanzi: '前面是不是很堵车？', questionPinyin: 'Qiánmiàn shì bú shì hěn dǔchē?', questionMeaning: 'Phía trước có phải đang kẹt xe lắm không?', answerHanzi: '是的，我们换一条路走吧。', answerPinyin: 'Shì de, wǒmen huàn yì tiáo lù zǒu ba.', answerMeaning: 'Đúng rồi, ta rẽ sang con đường khác đi nhé.' },
      { questionHanzi: '请问，您要在哪里下车？', questionPinyin: 'Qǐngwèn, nín yào zài nǎlǐ xiàchē?', questionMeaning: 'Xin hỏi, bạn muốn xuống xe ở chỗ nào?', answerHanzi: '就在前面酒店门口停吧。', answerPinyin: 'Jiù zài qiánmiàn jiǔdiàn ménkǒu tíng ba.', answerMeaning: 'Dừng ngay trước cổng khách sạn phía trước nhé.' },
      { questionHanzi: '从这儿坐几路公交车？', questionPinyin: 'Cóng zhèr zuò jǐ lù gōngjiāochē?', questionMeaning: 'Từ đây bắt xe buýt tuyến số mấy ạ?', answerHanzi: '坐十路车在第三站下。', answerPinyin: 'Zuò shí lù chē zài dì sān zhàn xià.', answerMeaning: 'Đi xe tuyến số 10 rồi xuống ở trạm thứ 3.' },
      { questionHanzi: '打车大概需要多少钱？', questionPinyin: 'Dǎchē dàgài xūyào duōshao qián?', questionMeaning: 'Đi taxi tốn khoảng bao nhiêu tiền ạ?', answerHanzi: '大概三十块钱左右。', answerPinyin: 'Dàgài sānshí kuài qián zuǒyòu.', answerMeaning: 'Khoảng chừng 30 tệ thôi.' },
      { questionHanzi: '银行是在马路对面吗？', questionPinyin: 'Yínháng shì zài mǎlù duìmiàn ma?', questionMeaning: 'Ngân hàng có phải ở phía bên kia đường không?', answerHanzi: '对，过马路向左走就看到。', answerPinyin: 'Duì, guò mǎlù xiàng zuǒ zǒu jiù kàndào.', answerMeaning: 'Đúng rồi, sang đường đi về bên trái là thấy.' }
    ]
  }
];
