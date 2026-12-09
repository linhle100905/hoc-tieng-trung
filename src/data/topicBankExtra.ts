import type { LearningLevel } from './conversations';
import type { TopicBank } from './topicBankTypes';

/**
 * Core foundational Hanzi characters introduced in Level 0 (Nhập môn),
 * enabling Level 1+ learners to combine pronouns, numbers, particles,
 * basic verbs and newly learned topic words cleanly in sentence building.
 */
export const LEVEL_0_STARTER_CHARS = Array.from(
  '一二三四五六七八九十零两百千个我你他她它们这那哪谁什么怎么为什么多少几吗呢吧啊了的得地在是有没不很太真也都还就再先每只又更但想会要能可以去来和跟给把被对让从到往比用上前中后里外边大小人天口女子心手木水火日月明早晚好学说听看写做吃喝买卖走坐住找问请叫回'
);

export interface ConfusablePair {
  charA: string;
  pinyinA: string;
  meaningA: string;
  charB: string;
  pinyinB: string;
  meaningB: string;
  tip: string;
}

export const CONFUSABLE_HANZI_PAIRS: ConfusablePair[] = [
  { charA: '你', pinyinA: 'nǐ', meaningA: 'Bạn (ngang hàng)', charB: '您', pinyinB: 'nín', meaningB: 'Ngài (kính ngữ)', tip: 'Chữ 您 có thêm bộ Tâm (心 = trái tim) ở dưới để tỏ lòng kính trọng!' },
  { charA: '人', pinyinA: 'rén', meaningA: 'Con người', charB: '入', pinyinB: 'rù', meaningB: 'Đi vào', tip: '人 nét phẩy trùm lên nét mác; 入 nét mác đội lên nét phẩy.' },
  { charA: '大', pinyinA: 'dà', meaningA: 'To lớn', charB: '太', pinyinB: 'tài', meaningB: 'Quá, rất', tip: '太 là chữ 大 (người dang tay) có thêm dấu chấm 丶 ở dưới.' },
  { charA: '天', pinyinA: 'tiān', meaningA: 'Trời, ngày', charB: '夫', pinyinB: 'fū', meaningB: 'Chồng, người', tip: '天 nét sổ không thò lên trên nét ngang đầu; 夫 có đầu nhô lên.' },
  { charA: '买', pinyinA: 'mǎi', meaningA: 'Mua vào', charB: '卖', pinyinB: 'mài', meaningB: 'Bán ra', tip: '卖 (Bán) có thêm dấu thập 十 trên đầu (thêm lời mới bán!).' },
  { charA: '喝', pinyinA: 'hē', meaningA: 'Uống', charB: '渴', pinyinB: 'kě', meaningB: 'Khát nước', tip: '喝 (Uống) dùng miệng → bộ Khẩu 口; 渴 (Khát) cần nước → bộ Chấm thủy 氵.' },
  { charA: '请', pinyinA: 'qǐng', meaningA: 'Mời, xin', charB: '清', pinyinB: 'qīng', meaningB: 'Trong sạch, rõ', tip: '请 dùng lời nói → bộ Ngôn 讠; 清 liên quan nước → bộ Chấm thủy 氵.' },
  { charA: '午', pinyinA: 'wǔ', meaningA: 'Buổi trưa', charB: '牛', pinyinB: 'niú', meaningB: 'Con bò', tip: '午 (Trưa) đầu bằng không thò lên; 牛 (Bò) có sừng nhô lên trên nét ngang.' },
  { charA: '日', pinyinA: 'rì', meaningA: 'Mặt trời, ngày', charB: '目', pinyinB: 'mù', meaningB: 'Con mắt', tip: '日 chỉ có 1 nét ngang ở giữa; 目 (mắt) có 2 nét ngang bên trong.' },
  { charA: '早', pinyinA: 'zǎo', meaningA: 'Sáng sớm', charB: '草', pinyinB: 'cǎo', meaningB: 'Cỏ', tip: '早 là mặt trời (日) nhô lên trên cỏ (十); 草 có bộ Thảo 艹 trên đầu.' },
  { charA: '白', pinyinA: 'bái', meaningA: 'Màu trắng', charB: '百', pinyinB: 'bǎi', meaningB: 'Một trăm (100)', tip: '百 có thêm 1 nét ngang (一) ở trên chữ 白.' },
  { charA: '在', pinyinA: 'zài', meaningA: 'Ở tại, đang', charB: '再', pinyinB: 'zài', meaningB: 'Lại, thêm lần nữa', tip: '在 chỉ vị trí có bộ Thổ 土 (đất); 再 trong 再见 có khung đối xứng.' },
  { charA: '他', pinyinA: 'tā', meaningA: 'Anh ấy', charB: '她', pinyinB: 'tā', meaningB: 'Cô ấy', tip: '他 dùng bộ Nhân 亻 (nam/chung); 她 dùng bộ Nữ 女 (phái nữ).' },
  { charA: '几', pinyinA: 'jǐ', meaningA: 'Mấy, vài', charB: '儿', pinyinB: 'ér', meaningB: 'Con nhỏ', tip: '几 có nét ngang nối đầu; 儿 hai nét tách rời dưới.' },
  { charA: '见', pinyinA: 'jiàn', meaningA: 'Gặp, thấy', charB: '贝', pinyinB: 'bèi', meaningB: 'Vỏ sò, tiền', tip: '见 (Gặp) chân cong móc dài; 贝 (Tiền) chân là 2 nét phẩy–chấm.' },
  { charA: '点', pinyinA: 'diǎn', meaningA: 'Giờ, gọi món, chút', charB: '店', pinyinB: 'diàn', meaningB: 'Cửa hàng, quán', tip: '店 (Cửa hàng) có mái nhà bộ Nghiễm 广 che bên ngoài.' },
  { charA: '块', pinyinA: 'kuài', meaningA: 'Đồng (tệ), miếng', charB: '快', pinyinB: 'kuài', meaningB: 'Nhanh', tip: '块 (Tiền/khối) đi với bộ Thổ 土; 快 (Nhanh) đi với bộ Tâm đứng 忄.' },
  { charA: '休', pinyinA: 'xiū', meaningA: 'Nghỉ ngơi', charB: '体', pinyinB: 'tǐ', meaningB: 'Cơ thể', tip: '休 = Người 亻 tựa gốc Cây 木 (nghỉ ngơi); 体 = người + 本.' },
  { charA: '进', pinyinA: 'jìn', meaningA: 'Đi vào', charB: '近', pinyinB: 'jìn', meaningB: 'Gần', tip: 'Đều có bộ Sước 辶 (đi), nhưng 进 bên trong là 井, 近 là 斤.' },
  { charA: '坐', pinyinA: 'zuò', meaningA: 'Ngồi', charB: '座', pinyinB: 'zuò', meaningB: 'Chỗ ngồi', tip: '坐 là động từ (2 người ngồi trên đất 土); 座 thêm mái nhà 广 thành danh từ.' },
  { charA: '问', pinyinA: 'wèn', meaningA: 'Hỏi', charB: '间', pinyinB: 'jiān', meaningB: 'Phòng, khoảng', tip: '问 = Cửa 门 + Miệng 口 (mở miệng hỏi); 间 = Cửa + Mặt trời 日.' },
  { charA: '千', pinyinA: 'qiān', meaningA: 'Một nghìn', charB: '干', pinyinB: 'gān', meaningB: 'Khô, làm', tip: '千 nét đầu phẩy xiên sang trái; 干 nét đầu là gạch ngang thẳng.' },
  { charA: '车', pinyinA: 'chē', meaningA: 'Xe cộ', charB: '东', pinyinB: 'dōng', meaningB: 'Phía Đông, đồ vật', tip: '车 nét giữa là gạch ngang + sổ thẳng; 东 có 2 chấm hai bên.' },
  { charA: '名', pinyinA: 'míng', meaningA: 'Tên gọi', charB: '明', pinyinB: 'míng', meaningB: 'Sáng sủa, ngày mai', tip: '名 = Chiều tối 夕 + Miệng 口 (tối phải gọi tên mới nhận ra!); 明 = 日 + 月.' }
];

export const LEVEL_0_CONVERSATION: LearningLevel = {
  id: 0,
  levelNumber: 0,
  title: 'Nhập môn: Pinyin, Bút thuận & Bộ thủ',
  subtitle: 'Nền tảng số 0 — Phát âm, Nét viết & Mặt chữ',
  icon: '🌱',
  color: 'from-pink-400 to-rose-500',
  xpReward: 40,
  description:
    'Bước vỡ lòng cho người mới bắt đầu từ số 0: luyện nghe thanh điệu bản xứ, tập viết 8 nét chữ Hán căn bản, 12 bộ thủ hay gặp nhất và đại từ nền tảng.',
  keyVocab: [
    { hanzi: '一', pinyin: 'yī', meaning: 'Số 1 (nét ngang)' },
    { hanzi: '人', pinyin: 'rén', meaning: 'Con người' },
    { hanzi: '口', pinyin: 'kǒu', meaning: 'Cái miệng (bộ Khẩu)' },
    { hanzi: '好', pinyin: 'hǎo', meaning: 'Tốt (bộ Nữ 女 + Tử 子)' }
  ],
  dialogue: [
    {
      id: 1,
      speaker: 'A',
      speakerName: 'Thầy giáo',
      avatar: '👨🏻‍🏫',
      hanzi: '你好！学中文，声调很重要！',
      pinyin: 'Nǐ hǎo! Xué Zhōngwén, shēngdiào hěn zhòngyào!',
      hanViet: 'Nhĩ hảo! Học Trung văn, thanh điệu hẩn trọng yếu!',
      vietnamese: 'Chào bạn! Học tiếng Trung, thanh điệu rất quan trọng!'
    },
    {
      id: 2,
      speaker: 'B',
      speakerName: 'Bạn (Người học)',
      avatar: '🙋🏻‍♂️',
      hanzi: '我从拼音和汉字部首开始学。',
      pinyin: 'Wǒ cóng pīnyīn hé Hànzì bùshǒu kāishǐ xué.',
      hanViet: 'Ngã tòng phiên âm hòa Hán tự bộ thủ khai thủy học.',
      vietnamese: 'Tôi bắt đầu học từ Pinyin và bộ thủ chữ Hán.'
    },
    {
      id: 3,
      speaker: 'A',
      speakerName: 'Thầy giáo',
      avatar: '👨🏻‍🏫',
      hanzi: '很好！先认字，再造句，你会进步很快！',
      pinyin: 'Hěn hǎo! Xiān rèn zì, zài zàojù, nǐ huì jìnbù hěn kuài!',
      hanViet: 'Hẩn hảo! Tiên nhận tự, tái tạo cú, nhĩ hội tiến bộ hẩn khoái!',
      vietnamese: 'Rất tốt! Nhận mặt chữ trước rồi mới ghép câu, bạn sẽ tiến bộ rất nhanh!'
    }
  ]
};

export const EXTRA_TOPIC_BANKS_25_TO_28: TopicBank[] = [
  // =========================================================================
  // ẢI 25: THANH TOÁN ALIPAY / WECHAT PAY & NGÂN HÀNG
  // =========================================================================
  {
    levelNumber: 25,
    topicTitle: 'Thanh toán Alipay, WeChat & Ngân hàng',
    words: [
      { hanzi: '支付宝', pinyin: 'Zhīfùbǎo', hanViet: 'Chi phó bảo', meaning: 'Ví Alipay', tips: 'Ứng dụng thanh toán quét mã phổ biến nhất Trung Quốc.' },
      { hanzi: '二维码', pinyin: 'èrwéimǎ', hanViet: 'Nhị duy mã', meaning: 'Mã QR', tips: 'Nhị (2) + Duy (chiều) = Mã 2 chiều QR.' },
      { hanzi: '扫码', pinyin: 'sǎomǎ', hanViet: 'Tảo mã', meaning: 'Quét mã', tips: 'Tảo (扫 = quét bằng tay 扌) + Mã (码).' },
      { hanzi: '付款', pinyin: 'fùkuǎn', hanViet: 'Phó khoản', meaning: 'Thanh toán, trả tiền', tips: 'Phó (付 = giao trả) + Khoản (款 = tiền).' },
      { hanzi: '收款', pinyin: 'shōukuǎn', hanViet: 'Thu khoản', meaning: 'Nhận tiền, thu tiền', tips: '收 (thu vào) đối lập với 付 (chi ra).' },
      { hanzi: '转账', pinyin: 'zhuǎnzhàng', hanViet: 'Chuyển trướng', meaning: 'Chuyển khoản', tips: 'Chuyển (转) từ tài khoản này sang tài khoản khác.' },
      { hanzi: '银行卡', pinyin: 'yínhángkǎ', hanViet: 'Ngân hàng tạp', meaning: 'Thẻ ngân hàng', tips: 'Ngân (银) + Hàng (行) + Thẻ (卡).' },
      { hanzi: '余额', pinyin: 'yú’é', hanViet: 'Dư ngạch', meaning: 'Số dư tài khoản', tips: 'Dư (余 = còn thừa) + Ngạch (额 = mức tiền).' },
      { hanzi: '密码', pinyin: 'mìmǎ', hanViet: 'Mật mã', meaning: 'Mật khẩu, mã PIN', tips: 'Thanh toán cần nhập mật khẩu 6 số.' },
      { hanzi: '手续费', pinyin: 'shǒuxùfèi', hanViet: 'Thủ tục phí', meaning: 'Phí giao dịch / phí thủ tục', tips: 'Phí rút tiền mặt hoặc chuyển tiền quốc tế.' },
      { hanzi: '现金', pinyin: 'xiànjīn', hanViet: 'Hiện kim', meaning: 'Tiền mặt', tips: 'Hiện (现) + Kim (金 = vàng/tiền).' },
      { hanzi: '找零', pinyin: 'zhǎolíng', hanViet: 'Trảo linh', meaning: 'Trả tiền thừa (thối tiền)', tips: 'Khi đưa tiền mặt tờ lớn, nhân viên 找零 cho bạn.' },
      { hanzi: '小票', pinyin: 'xiǎopiào', hanViet: 'Tiểu phiếu', meaning: 'Hóa đơn bán lẻ / biên lai', tips: 'Tờ giấy in sau khi thanh toán ở siêu thị.' },
      { hanzi: '开户', pinyin: 'kāihù', hanViet: 'Khai hộ', meaning: 'Mở tài khoản ngân hàng', tips: 'Khai (开 = mở) + Hộ (户 = tài khoản).' },
      { hanzi: '取款', pinyin: 'qǔkuǎn', hanViet: 'Thủ khoản', meaning: 'Rút tiền mặt', tips: 'Thủ (取 = lấy ra) + Khoản (tiền).' },
      { hanzi: '成功', pinyin: 'chénggōng', hanViet: 'Thành công', meaning: 'Thành công', tips: '付款成功 = Thanh toán thành công.' },
      { hanzi: '失败', pinyin: 'shībài', hanViet: 'Thất bại', meaning: 'Thất bại, lỗi', tips: 'Dùng khi giao dịch lỗi hoặc sai mật khẩu.' },
      { hanzi: '绑定', pinyin: 'bǎngdìng', hanViet: 'Bảng định', meaning: 'Liên kết (thẻ vào ví)', tips: 'Liên kết thẻ ngân hàng vào WeChat/Alipay.' }
    ],
    sentences: [
      { hanzi: '请扫码付款。', pinyin: 'Qǐng sǎomǎ fùkuǎn.', meaning: 'Xin mời quét mã thanh toán.', fillTarget: '扫码', fillPinyin: 'sǎomǎ', context: 'Thanh toán tại quầy' },
      { hanzi: '可以用支付宝吗？', pinyin: 'Kěyǐ yòng Zhīfùbǎo ma?', meaning: 'Có thể dùng Alipay không?', fillTarget: '支付宝', fillPinyin: 'Zhīfùbǎo', context: 'Hỏi phương thức thanh toán' },
      { hanzi: '我已经转账给你了。', pinyin: 'Wǒ yǐjīng zhuǎnzhàng gěi nǐ le.', meaning: 'Tôi đã chuyển khoản cho bạn rồi.', fillTarget: '转账', fillPinyin: 'zhuǎnzhàng', context: 'Báo đã chuyển tiền' },
      { hanzi: '请给我看你的二维码。', pinyin: 'Qǐng gěi wǒ kàn nǐ de èrwéimǎ.', meaning: 'Cho tôi xem mã QR của bạn nhé.', fillTarget: '二维码', fillPinyin: 'èrwéimǎ', context: 'Quét mã thu tiền' },
      { hanzi: '付款成功了，请拿小票。', pinyin: 'Fùkuǎn chénggōng le, qǐng ná xiǎopiào.', meaning: 'Thanh toán thành công rồi, mời lấy hóa đơn.', fillTarget: '小票', fillPinyin: 'xiǎopiào', context: 'Nhân viên thu ngân đưa hóa đơn' },
      { hanzi: '我想用银行卡绑定支付宝。', pinyin: 'Wǒ xiǎng yòng yínhángkǎ bǎngdìng Zhīfùbǎo.', meaning: 'Tôi muốn dùng thẻ ngân hàng liên kết Alipay.', fillTarget: '绑定', fillPinyin: 'bǎngdìng', context: 'Cài đặt ví điện tử' },
      { hanzi: '卡里的余额还够吗？', pinyin: 'Kǎ lǐ de yú’é hái gòu ma?', meaning: 'Số dư trong thẻ còn đủ không?', fillTarget: '余额', fillPinyin: 'yú’é', context: 'Kiểm tra tiền trước khi trả' },
      { hanzi: '请输入六位数字密码。', pinyin: 'Qǐng shūrù liù wèi shùzì mìmǎ.', meaning: 'Vui lòng nhập mật khẩu 6 chữ số.', fillTarget: '密码', fillPinyin: 'mìmǎ', context: 'Nhập PIN thanh toán' },
      { hanzi: '请问转账需要手续费吗？', pinyin: 'Qǐngwèn zhuǎnzhàng xūyào shǒuxùfèi ma?', meaning: 'Xin hỏi chuyển khoản có mất phí không?', fillTarget: '手续费', fillPinyin: 'shǒuxùfèi', context: 'Hỏi phí ở ngân hàng' },
      { hanzi: '这里只收现金，不能扫码。', pinyin: 'Zhèlǐ zhǐ shōu xiànjīn, bù néng sǎomǎ.', meaning: 'Ở đây chỉ nhận tiền mặt, không quét mã được.', fillTarget: '现金', fillPinyin: 'xiànjīn', context: 'Trả tiền mặt' },
      { hanzi: '我来银行办理开户手续。', pinyin: 'Wǒ lái yínháng bànlǐ kāihù shǒuxù.', meaning: 'Tôi đến ngân hàng làm thủ tục mở tài khoản.', fillTarget: '开户', fillPinyin: 'kāihù', context: 'Tại quầy giao dịch ngân hàng' },
      { hanzi: '不好意思，这次付款失败了。', pinyin: 'Bù hǎoyìsi, zhè cì fùkuǎn shībài le.', meaning: 'Xin lỗi, lần thanh toán này bị lỗi rồi.', fillTarget: '失败', fillPinyin: 'shībài', context: 'Báo lỗi giao dịch' },
      { hanzi: '给我看看你的收款码吧。', pinyin: 'Gěi wǒ kànkan nǐ de shōukuǎnmǎ ba.', meaning: 'Cho tôi xem mã nhận tiền của bạn nhé.', fillTarget: '收款', fillPinyin: 'shōukuǎn', context: 'Chuyển tiền cho bạn bè' },
      { hanzi: '我要去银行取款两千元。', pinyin: 'Wǒ yào qù yínháng qǔkuǎn liǎng qiān yuán.', meaning: 'Tôi cần ra ngân hàng rút 2000 tệ.', fillTarget: '取款', fillPinyin: 'qǔkuǎn', context: 'Rút tiền mặt' },
      { hanzi: '这是找零，请您点一下。', pinyin: 'Zhè shì zhǎolíng, qǐng nín diǎn yíxià.', meaning: 'Đây là tiền thừa, mời anh kiểm tra lại.', fillTarget: '找零', fillPinyin: 'zhǎolíng', context: 'Nhận tiền thối' },
      { hanzi: '微信和支付宝我们都支持。', pinyin: 'Wēixìn hé Zhīfùbǎo wǒmen dōu zhīchí.', meaning: 'WeChat và Alipay bên tôi đều hỗ trợ.', fillTarget: '支持', fillPinyin: 'zhīchí', context: 'Cửa hàng chấp nhận cả 2 ví' },
      { hanzi: '请别告诉别人你的银行密码。', pinyin: 'Qǐng bié gàosu biérén nǐ de yínháng mìmǎ.', meaning: 'Xin đừng nói cho người khác mật khẩu ngân hàng của bạn.', fillTarget: '银行', fillPinyin: 'yínháng', context: 'Lưu ý bảo mật' },
      { hanzi: '手机没电了，只能用现金付款。', pinyin: 'Shǒujī méi diàn le, zhǐ néng yòng xiànjīn fùkuǎn.', meaning: 'Điện thoại hết pin rồi, chỉ dùng được tiền mặt thôi.', fillTarget: '付款', fillPinyin: 'fùkuǎn', context: 'Tình huống hết pin ngoài phố' }
    ],
    qas: [
      { questionHanzi: '请问您用微信还是支付宝付款？', questionPinyin: 'Qǐngwèn nín yòng Wēixìn háishì Zhīfùbǎo fùkuǎn?', questionMeaning: 'Xin hỏi bạn trả bằng WeChat hay Alipay?', answerHanzi: '我用支付宝扫码付款。', answerPinyin: 'Wǒ yòng Zhīfùbǎo sǎomǎ fùkuǎn.', answerMeaning: 'Tôi quét mã Alipay để trả.' },
      { questionHanzi: '付款成功了吗？', questionPinyin: 'Fùkuǎn chénggōng le ma?', questionMeaning: 'Thanh toán thành công chưa ạ?', answerHanzi: '成功了，不用小票，谢谢！', answerPinyin: 'Chénggōng le, búyòng xiǎopiào, xièxie!', answerMeaning: 'Thành công rồi, không cần hóa đơn đâu, cảm ơn!' },
      { questionHanzi: '怎么支付失败了呢？', questionPinyin: 'Zěnme zhīfù shībài le ne?', questionMeaning: 'Sao thanh toán bị lỗi thế nhỉ?', answerHanzi: '可能是余额不够或者网络慢。', answerPinyin: 'Kěnéng shì yú’é búgòu huòzhě wǎngluò màn.', answerMeaning: 'Có thể do số dư không đủ hoặc mạng chậm.' },
      { questionHanzi: '你去银行办什么业务？', questionPinyin: 'Nǐ qù yínháng bàn shénme yèwù?', questionMeaning: 'Bạn ra ngân hàng làm nghiệp vụ gì thế?', answerHanzi: '我去开户并绑定银行卡。', answerPinyin: 'Wǒ qù kāihù bìng bǎngdìng yínhángkǎ.', answerMeaning: 'Tôi đi mở tài khoản và liên kết thẻ ngân hàng.' },
      { questionHanzi: '我可以转微信给你吗？', questionPinyin: 'Wǒ kěyǐ zhuǎn Wēixìn gěi nǐ ma?', questionMeaning: 'Tôi chuyển WeChat cho bạn được không?', answerHanzi: '可以，我把二维码发给你。', answerPinyin: 'Kěyǐ, wǒ bǎ èrwéimǎ fā gěi nǐ.', answerMeaning: 'Được, tôi gửi mã QR cho bạn nhé.' },
      { questionHanzi: '跨行转账收手续费吗？', questionPinyin: 'Kuàháng zhuǎnzhàng shōu shǒuxùfèi ma?', questionMeaning: 'Chuyển liên ngân hàng có thu phí không?', answerHanzi: '用手机银行转账免手续费。', answerPinyin: 'Yòng shǒujī yínháng zhuǎnzhàng miǎn shǒuxùfèi.', answerMeaning: 'Dùng app ngân hàng trên điện thoại được miễn phí.' },
      { questionHanzi: '现金一共一百元，找零二十。', questionPinyin: 'Xiànjīn yígòng yìbǎi yuán, zhǎolíng èrshí.', questionMeaning: 'Tiền mặt tổng 100 tệ, trả lại bạn 20 tệ.', answerHanzi: '收到，谢谢你的找零！', answerPinyin: 'Shōudào, xièxie nǐ de zhǎolíng!', answerMeaning: 'Đã nhận đủ, cảm ơn bạn nhé!' },
      { questionHanzi: '你经常带现金出门吗？', questionPinyin: 'Nǐ jīngcháng dài xiànjīn chūmén ma?', questionMeaning: 'Bạn có hay mang tiền mặt ra đường không?', answerHanzi: '很少带，大家都在扫码付款。', answerPinyin: 'Hěn shǎo dài, dàjiā dōu zài sǎomǎ fùkuǎn.', answerMeaning: 'Ít mang lắm, mọi người đều quét mã trả tiền hết.' }
    ]
  },

  // =========================================================================
  // ẢI 26: HẢI QUAN, VISA, GIẤY TỜ & THỦ TỤC NHẬP CẢNH
  // =========================================================================
  {
    levelNumber: 26,
    topicTitle: 'Hải quan, Visa & Giấy tờ nhập cảnh',
    words: [
      { hanzi: '签证', pinyin: 'qiānzhèng', hanViet: 'Thiêm chứng', meaning: 'Thị thực (Visa)', tips: 'Bắt buộc khi nhập cảnh sang Trung Quốc.' },
      { hanzi: '海关', pinyin: 'hǎiguān', hanViet: 'Hải quan', meaning: 'Hải quan', tips: 'Hải (海 = biển) + Quan (关 = cửa ải).' },
      { hanzi: '入境', pinyin: 'rùjìng', hanViet: 'Nhập cảnh', meaning: 'Nhập cảnh', tips: 'Đối lập với 出境 (xuất cảnh).' },
      { hanzi: '出境', pinyin: 'chūjìng', hanViet: 'Xuất cảnh', meaning: 'Xuất cảnh', tips: 'Xuất (出 = đi ra) + Cảnh (境 = biên giới).' },
      { hanzi: '表格', pinyin: 'biǎogé', hanViet: 'Biểu cách', meaning: 'Tờ khai, biểu mẫu', tips: 'Nhập cảnh cần 填表格 (điền tờ khai).' },
      { hanzi: '填写', pinyin: 'tiánxiě', hanViet: 'Điền tả', meaning: 'Điền thông tin', tips: 'Điền (填) + Viết (写).' },
      { hanzi: '签名', pinyin: 'qiānmíng', hanViet: 'Thiêm danh', meaning: 'Ký tên', tips: 'Thiêm (签) + Danh (名 = tên).' },
      { hanzi: '盖章', pinyin: 'gàizhāng', hanViet: 'Cái chương', meaning: 'Đóng dấu (cộp dấu hộ chiếu)', tips: 'Hải quan sẽ đóng dấu vào hộ chiếu.' },
      { hanzi: '有效期', pinyin: 'yǒuxiàoqī', hanViet: 'Hữu hiệu kỳ', meaning: 'Thời hạn hiệu lực', tips: 'Kiểm tra hạn visa/hộ chiếu còn bao lâu.' },
      { hanzi: '目的', pinyin: 'mùdì', hanViet: 'Mục đích', meaning: 'Mục đích', tips: 'Câu hải quan hay hỏi: 来中国的目的是什么？' },
      { hanzi: '停留', pinyin: 'tíngliú', hanViet: 'Đình lưu', meaning: 'Lưu lại, ở lại (mấy ngày)', tips: 'Đình (停 = dừng) + Lưu (留 = ở lại).' },
      { hanzi: '申报', pinyin: 'shēnbào', hanViet: 'Thân báo', meaning: 'Khai báo (hàng hóa/hải quan)', tips: 'Chọn cửa khai báo hay không khai báo ở sân bay.' },
      { hanzi: '证件', pinyin: 'zhèngjiàn', hanViet: 'Chứng kiện', meaning: 'Giấy tờ tùy thân', tips: 'Hộ chiếu, CCCD, thẻ sinh viên đều gọi là 证件.' },
      { hanzi: '指纹', pinyin: 'zhǐwén', hanViet: 'Chỉ văn', meaning: 'Dấu vân tay', tips: 'Quét vân tay tại quầy nhập cảnh sân bay.' },
      { hanzi: '排队', pinyin: 'páiduì', hanViet: 'Bài đội', meaning: 'Xếp hàng', tips: 'Bài (排 = xếp) + Đội (队 = hàng).' },
      { hanzi: '通过', pinyin: 'tōngguò', hanViet: 'Thông quá', meaning: 'Đi qua, thông qua, đậu', tips: 'Qua cửa kiểm tra hải quan hoặc thi đỗ.' },
      { hanzi: '延长', pinyin: 'yáncháng', hanViet: 'Diên trường', meaning: 'Gia hạn, kéo dài', tips: 'Gia hạn visa: 延长签证.' },
      { hanzi: '检查', pinyin: 'jiǎnchá', hanViet: 'Kiểm tra', meaning: 'Kiểm tra', tips: 'Kiểm tra hành lý và giấy tờ.' }
    ],
    sentences: [
      { hanzi: '请排队办理入境。', pinyin: 'Qǐng páiduì bànlǐ rùjìng.', meaning: 'Xin vui lòng xếp hàng làm thủ tục nhập cảnh.', fillTarget: '入境', fillPinyin: 'rùjìng', context: 'Ở khu vực nhập cảnh sân bay' },
      { hanzi: '请填写这张入境表格。', pinyin: 'Qǐng tiánxiě zhè zhāng rùjìng biǎogé.', meaning: 'Xin vui lòng điền tờ khai nhập cảnh này.', fillTarget: '填写', fillPinyin: 'tiánxiě', context: 'Nhận tờ khai hải quan' },
      { hanzi: '您这次来中国的目的是什么？', pinyin: 'Nín zhè cì lái Zhōngguó de mùdì shì shénme?', meaning: 'Mục đích lần này bạn đến Trung Quốc là gì?', fillTarget: '目的', fillPinyin: 'mùdì', context: 'Câu hỏi phổ biến của hải quan' },
      { hanzi: '请在最下面签名。', pinyin: 'Qǐng zài zuì xiàmiàn qiānmíng.', meaning: 'Xin ký tên ở dòng dưới cùng.', fillTarget: '签名', fillPinyin: 'qiānmíng', context: 'Ký xác nhận tờ khai' },
      { hanzi: '您打算在中国停留几天？', pinyin: 'Nín dǎsuàn zài Zhōngguó tíngliú jǐ tiān?', meaning: 'Bạn dự định lưu lại Trung Quốc mấy ngày?', fillTarget: '停留', fillPinyin: 'tíngliú', context: 'Hải quan hỏi số ngày lưu trú' },
      { hanzi: '我的签证有效期还有两个月。', pinyin: 'Wǒ de qiānzhèng yǒuxiàoqī hái yǒu liǎng gè yuè.', meaning: 'Visa của tôi còn hạn 2 tháng nữa.', fillTarget: '有效期', fillPinyin: 'yǒuxiàoqī', context: 'Kiểm tra hạn thị thực' },
      { hanzi: '海关已经帮我盖章了。', pinyin: 'Hǎiguān yǐjīng bāng wǒ gàizhāng le.', meaning: 'Hải quan đã đóng dấu hộ chiếu cho tôi rồi.', fillTarget: '盖章', fillPinyin: 'gàizhāng', context: 'Hoàn tất đóng dấu nhập cảnh' },
      { hanzi: '请出示您的护照和签证。', pinyin: 'Qǐng chūshì nín de hùzhào hé qiānzhèng.', meaning: 'Xin xuất trình hộ chiếu và visa của bạn.', fillTarget: '签证', fillPinyin: 'qiānzhèng', context: 'Kiểm tra tại quầy hải quan' },
      { hanzi: '请将手指放在这里录指纹。', pinyin: 'Qǐng jiāng shǒuzhǐ fàng zài zhèlǐ lù zhǐwén.', meaning: 'Xin đặt ngón tay vào đây để lấy dấu vân tay.', fillTarget: '指纹', fillPinyin: 'zhǐwén', context: 'Lấy vân tay máy tự động' },
      { hanzi: '我有需要申报的物品。', pinyin: 'Wǒ yǒu xūyào shēnbào de wùpǐn.', meaning: 'Tôi có đồ vật cần khai báo hải quan.', fillTarget: '申报', fillPinyin: 'shēnbào', context: 'Đi cửa khai báo hàng hóa' },
      { hanzi: '所有证件我都带齐了。', pinyin: 'Suǒyǒu zhèngjiàn wǒ dōu dài qí le.', meaning: 'Tất cả giấy tờ tôi đều mang đầy đủ rồi.', fillTarget: '证件', fillPinyin: 'zhèngjiàn', context: 'Kiểm tra hồ sơ' },
      { hanzi: '我们要去出境口坐飞机回国。', pinyin: 'Wǒmen yào qù chūjìngkǒu zuò fēijī huíguó.', meaning: 'Chúng tôi ra cửa xuất cảnh để bay về nước.', fillTarget: '出境', fillPinyin: 'chūjìng', context: 'Ngày về nước tại sân bay' },
      { hanzi: '我想申请延长旅游签证。', pinyin: 'Wǒ xiǎng shēnqǐng yáncháng lǚyóu qiānzhèng.', meaning: 'Tôi muốn xin gia hạn visa du lịch.', fillTarget: '延长', fillPinyin: 'yáncháng', context: 'Làm thủ tục gia hạn lưu trú' },
      { hanzi: '顺利通过海关检查了！', pinyin: 'Shùnlì tōngguò hǎiguān jiǎnchá le!', meaning: 'Đã thông qua kiểm tra hải quan thuận lợi rồi!', fillTarget: '通过', fillPinyin: 'tōngguò', context: 'Qua cửa kiểm soát' },
      { hanzi: '行李需要再检查一下吗？', pinyin: 'Xíngli xūyào zài jiǎnchá yíxià ma?', meaning: 'Hành lý có cần kiểm tra lại một chút không?', fillTarget: '检查', fillPinyin: 'jiǎnchá', context: 'Qua máy soi hành lý' },
      { hanzi: '表格上每一项都要填写清楚。', pinyin: 'Biǎogé shàng měi yí xiàng dōu yào tiánxiě qīngchu.', meaning: 'Mỗi mục trên tờ khai đều phải điền rõ ràng.', fillTarget: '表格', fillPinyin: 'biǎogé', context: 'Hướng dẫn điền đơn' },
      { hanzi: '请站在这里看摄像头，不要紧张。', pinyin: 'Qǐng zhàn zài zhèlǐ kàn shèxiàngtóu, búyào jǐnzhāng.', meaning: 'Xin đứng ở đây nhìn máy ảnh, đừng căng thẳng.', fillTarget: '不要', fillPinyin: 'búyào', context: 'Chụp ảnh đối chiếu hải quan' },
      { hanzi: '记得把重要的证件放进随身包。', pinyin: 'Jìde bǎ zhòngyào de zhèngjiàn fàngjìn suíshēnbāo.', meaning: 'Nhớ cất giấy tờ quan trọng vào túi xách tay nhé.', fillTarget: '重要', fillPinyin: 'zhòngyào', context: 'Nhắc nhở trước chuyến bay' }
    ],
    qas: [
      { questionHanzi: '请问您来中国的目的是什么？', questionPinyin: 'Qǐngwèn nín lái Zhōngguó de mùdì shì shénme?', questionMeaning: 'Xin hỏi mục đích bạn đến Trung Quốc là gì?', answerHanzi: '我来这里旅游和出差。', answerPinyin: 'Wǒ lái zhèlǐ lǚyóu hé chūchāi.', answerMeaning: 'Tôi sang đây du lịch và công tác.' },
      { questionHanzi: '您计划在中国停留多久？', questionPinyin: 'Nín jìhuà zài Zhōngguó tíngliú duōjiǔ?', questionMeaning: 'Bạn dự định lưu lại Trung Quốc bao lâu?', answerHanzi: '我打算停留十天左右。', answerPinyin: 'Wǒ dǎsuàn tíngliú shí tiān zuǒyòu.', answerMeaning: 'Tôi dự định ở lại khoảng 10 ngày.' },
      { questionHanzi: '入境表格填写好了吗？', questionPinyin: 'Rùjìng biǎogé tiánxiě hǎo le ma?', questionMeaning: 'Tờ khai nhập cảnh điền xong chưa ạ?', answerHanzi: '填写好了，也已经签名了。', answerPinyin: 'Tiánxiě hǎo le, yě yǐjīng qiānmíng le.', answerMeaning: 'Điền xong rồi, tôi cũng ký tên rồi ạ.' },
      { questionHanzi: '您有需要海关申报的物品吗？', questionPinyin: 'Nín yǒu xūyào hǎiguān shēnbào de wùpǐn ma?', questionMeaning: 'Bạn có đồ gì cần khai báo hải quan không?', answerHanzi: '没有，只是个人行李。', answerPinyin: 'Méiyǒu, zhǐshì gèrén xíngli.', answerMeaning: 'Không có, chỉ là hành lý cá nhân thôi.' },
      { questionHanzi: '你的签证有效期到什么时候？', questionPinyin: 'Nǐ de qiānzhèng yǒuxiàoqī dào shénme shíhou?', questionMeaning: 'Visa của bạn có hạn đến bao giờ?', answerHanzi: '到今年十二月底才到期。', answerPinyin: 'Dào jīnnián shí’èr yuèdǐ cái dàoqī.', answerMeaning: 'Đến cuối tháng 12 năm nay mới hết hạn.' },
      { questionHanzi: '前面排队的人多吗？', questionPinyin: 'Qiánmiàn páiduì de rén duō ma?', questionMeaning: 'Phía trước người xếp hàng có đông không?', answerHanzi: '人不多，很快就通过检查了。', answerPinyin: 'Rén bù duō, hěn kuài jiù tōngguò jiǎnchá le.', answerMeaning: 'Không đông lắm, qua kiểm tra rất nhanh.' },
      { questionHanzi: '护照上盖章了吗？', questionPinyin: 'Hùzhào shàng gàizhāng le ma?', questionMeaning: 'Hộ chiếu đã đóng dấu chưa?', answerHanzi: '盖章了，我们可以去取行李了。', answerPinyin: 'Gàizhāng le, wǒmen kěyǐ qù qǔ xíngli le.', answerMeaning: 'Đóng rồi, mình đi lấy hành lý được rồi.' },
      { questionHanzi: '出境时需要带哪些证件？', questionPinyin: 'Chūjìng shí xūyào dài nǎxiē zhèngjiàn?', questionMeaning: 'Khi xuất cảnh cần mang những giấy tờ gì?', answerHanzi: '带上护照、签证和登机牌就行。', answerPinyin: 'Dàishàng hùzhào, qiānzhèng hé dēngjīpái jiù xíng.', answerMeaning: 'Mang hộ chiếu, visa và thẻ lên máy bay là được.' }
    ]
  },

  // =========================================================================
  // ẢI 27: VĂN HÓA BÀN ĂN, MỜI KHÁCH & KẾT BẠN GIAO LƯU
  // =========================================================================
  {
    levelNumber: 27,
    topicTitle: 'Văn hóa bàn ăn & Kết bạn giao lưu',
    words: [
      { hanzi: '聚会', pinyin: 'jùhuì', hanViet: 'Tụ hội', meaning: 'Tụ họp, tiệc tùng', tips: 'Bạn bè lâu ngày tụ họp ăn uống.' },
      { hanzi: '干杯', pinyin: 'gānbēi', hanViet: 'Can bôi', meaning: 'Cạn ly! (Nâng ly chúc mừng)', tips: 'Can (干 = khô cạn) + Bôi (杯 = chén/ly).' },
      { hanzi: '敬酒', pinyin: 'jìngjiǔ', hanViet: 'Kính tửu', meaning: 'Mời rượu / nâng ly kính khách', tips: 'Nghi thức tôn trọng đối tác hoặc người lớn trên bàn tiệc.' },
      { hanzi: '请客', pinyin: 'qǐngkè', hanViet: 'Thỉnh khách', meaning: 'Mời khách, khao (bao tiền ăn)', tips: '今天我请客 = Hôm nay tôi mời/trả tiền!' },
      { hanzi: 'AA制', pinyin: 'AA zhì', hanViet: 'AA chế', meaning: 'Chia đều tiền (campuchia)', tips: 'Bạn bè trẻ đi ăn chia tiền đều nhau gọi là AA.' },
      { hanzi: '举杯', pinyin: 'jǔbēi', hanViet: 'Cử bôi', meaning: 'Nâng ly lên', tips: 'Người mời thường nói 大家一起举杯!' },
      { hanzi: '祝贺', pinyin: 'zhùhè', hanViet: 'Chúc hạ', meaning: 'Chúc mừng', tips: 'Chúc mừng thăng chức, sinh nhật hoặc thành công.' },
      { hanzi: '热闹', pinyin: 'rènao', hanViet: 'Nhiệt náo', meaning: 'Náo nhiệt, đông vui', tips: 'Tiệc đông vui rất hay khen 真热闹!' },
      { hanzi: '礼貌', pinyin: 'lǐmào', hanViet: 'Lễ mạo', meaning: 'Lễ phép, lịch sự', tips: 'Có văn hóa ứng xử lịch sự là 有礼貌.' },
      { hanzi: '习惯', pinyin: 'xíguàn', hanViet: 'Tập quán', meaning: 'Thói quen, quen thuộc', tips: 'Tôi đã quen ăn cay rồi: 我习惯吃辣了.' },
      { hanzi: '口味', pinyin: 'kǒuwèi', hanViet: 'Khẩu vị', meaning: 'Khẩu vị ăn uống', tips: 'Khẩu (口) + Vị (味).' },
      { hanzi: '筷子', pinyin: 'kuàizi', hanViet: 'Khoái tử', meaning: 'Đôi đũa', tips: 'Trên đầu có bộ Trúc ⺮ vì đũa làm từ tre.' },
      { hanzi: '菜单', pinyin: 'càidān', hanViet: 'Thái đơn', meaning: 'Thực đơn (Menu)', tips: 'Xem thực đơn: 看菜单.' },
      { hanzi: '特色菜', pinyin: 'tèsècài', hanViet: 'Đặc sắc thái', meaning: 'Món đặc sản của quán', tips: 'Gọi món ngon nổi tiếng nhất quán.' },
      { hanzi: '陪', pinyin: 'péi', hanViet: 'Bồi', meaning: 'Đi cùng, tiếp đón', tips: 'Hôm nay tôi tiếp/uống cùng bạn: 今天我陪你.' },
      { hanzi: '交朋友', pinyin: 'jiāo péngyou', hanViet: 'Giao bằng hữu', meaning: 'Kết bạn', tips: 'Giao lưu kết bạn khắp nơi.' },
      { hanzi: '气氛', pinyin: 'qìfēn', hanViet: 'Khí phân', meaning: 'Bầu không khí (tiệc/họp)', tips: 'Không khí bàn tiệc rất vui: 气氛很好.' },
      { hanzi: '难忘', pinyin: 'nánwàng', hanViet: 'Nan vong', meaning: 'Khó quên, đáng nhớ', tips: 'Bữa tiệc đáng nhớ: 难忘的聚会.' }
    ],
    sentences: [
      { hanzi: '今天我请客，大家别客气！', pinyin: 'Jīntiān wǒ qǐngkè, dàjiā bié kèqi!', meaning: 'Hôm nay tôi mời, mọi người đừng khách sáo!', fillTarget: '请客', fillPinyin: 'qǐngkè', context: 'Chủ bữa tiệc phát biểu mở đầu' },
      { hanzi: '为了我们的友谊，干杯！', pinyin: 'Wèile wǒmen de yǒuyì, gānbēi!', meaning: 'Vì tình bạn của chúng ta, cạn ly!', fillTarget: '干杯', fillPinyin: 'gānbēi', context: 'Nâng ly chúc mừng trên bàn ăn' },
      { hanzi: '这场聚会真热闹啊！', pinyin: 'Zhè chǎng jùhuì zhēn rènao a!', meaning: 'Buổi tụ họp này thật náo nhiệt quá đi!', fillTarget: '热闹', fillPinyin: 'rènao', context: 'Khen không khí buổi tiệc' },
      { hanzi: '这些菜合您的口味吗？', pinyin: 'Zhèxiē cài hé nín de kǒuwèi ma?', meaning: 'Những món này có hợp khẩu vị của bạn không?', fillTarget: '口味', fillPinyin: 'kǒuwèi', context: 'Hỏi thăm khách ăn có vừa miệng không' },
      { hanzi: '请用筷子，别拘束。', pinyin: 'Qǐng yòng kuàizi, bié jūshù.', meaning: 'Mời dùng đũa tự nhiên nhé, đừng ngại.', fillTarget: '筷子', fillPinyin: 'kuàizi', context: 'Mời khách gắp thức ăn' },
      { hanzi: '我们点的都是本地特色菜。', pinyin: 'Wǒmen diǎn de dōu shì běndì tèsècài.', meaning: 'Những món mình gọi đều là đặc sản địa phương.', fillTarget: '特色菜', fillPinyin: 'tèsècài', context: 'Giới thiệu món ngon' },
      { hanzi: '我们今天还是AA制吧。', pinyin: 'Wǒmen jīntiān háishì AA zhì ba.', meaning: 'Hôm nay chúng mình cứ chia đều tiền nhé.', fillTarget: 'AA制', fillPinyin: 'AA zhì', context: 'Bạn bè rủ chia tiền ăn' },
      { hanzi: '我来敬您一杯茶！', pinyin: 'Wǒ lái jìng nín yì bēi chá!', meaning: 'Tôi xin kính anh một ly trà!', fillTarget: '敬', fillPinyin: 'jìng', context: 'Dùng trà thay rượu rất phổ biến' },
      { hanzi: '祝贺你顺利拿到新工作！', pinyin: 'Zhùhè nǐ shùnlì nádào xīn gōngzuò!', meaning: 'Chúc mừng bạn nhận được công việc mới!', fillTarget: '祝贺', fillPinyin: 'zhùhè', context: 'Nâng ly chúc mừng bạn' },
      { hanzi: '我很喜欢和中国朋友交朋友。', pinyin: 'Wǒ hěn xǐhuan hé Zhōngguó péngyou jiāo péngyou.', meaning: 'Tôi rất thích kết bạn với người Trung Quốc.', fillTarget: '交朋友', fillPinyin: 'jiāo péngyou', context: 'Giao lưu văn hóa' },
      { hanzi: '今晚的气氛真的太好了！', pinyin: 'Jīnwǎn de qìfēn zhēnde tài hǎo le!', meaning: 'Không khí tối nay thật sự tuyệt vời quá!', fillTarget: '气氛', fillPinyin: 'qìfēn', context: 'Cảm nhận bữa tiệc' },
      { hanzi: '大家一起举杯祝大家健康！', pinyin: 'Dàjiā yìqǐ jǔbēi zhù dàjiā jiànkāng!', meaning: 'Mọi người cùng nâng ly chúc sức khỏe!', fillTarget: '举杯', fillPinyin: 'jǔbēi', context: 'Chúc sức khỏe mọi người' },
      { hanzi: '谢谢你今天陪我吃饭聊天。', pinyin: 'Xièxie nǐ jīntiān péi wǒ chīfàn liáotiān.', meaning: 'Cảm ơn hôm nay bạn đã đi ăn trò chuyện cùng tôi.', fillTarget: '陪', fillPinyin: 'péi', context: 'Cảm ơn cuối buổi hẹn' },
      { hanzi: '他说话非常有礼貌。', pinyin: 'Tā shuōhuà fēicháng yǒu lǐmào.', meaning: 'Anh ấy nói chuyện cực kỳ lịch sự.', fillTarget: '礼貌', fillPinyin: 'lǐmào', context: 'Nhận xét ấn tượng tốt' },
      { hanzi: '我已经习惯用筷子吃饭了。', pinyin: 'Wǒ yǐjīng xíguàn yòng kuàizi chīfàn le.', meaning: 'Tôi đã quen dùng đũa ăn cơm rồi.', fillTarget: '习惯', fillPinyin: 'xíguàn', context: 'Nói về thói quen ăn uống' },
      { hanzi: '这是一顿让人难忘的晚餐。', pinyin: 'Zhè shì yí dùn ràng rén nánwàng de wǎncān.', meaning: 'Đây là một bữa tối thật đáng nhớ.', fillTarget: '难忘', fillPinyin: 'nánwàng', context: 'Kết thúc buổi tiệc' },
      { hanzi: '来看看菜单上还有什么好吃的。', pinyin: 'Lái kànkan càidān shàng hái yǒu shénme hǎochī de.', meaning: 'Xem thử trên thực đơn còn món gì ngon nữa nào.', fillTarget: '菜单', fillPinyin: 'càidān', context: 'Gọi thêm món' },
      { hanzi: '下次一定要来越南，换我请客！', pinyin: 'Xià cì yídìng yào lái Yuènán, huàn wǒ qǐngkè!', meaning: 'Lần sau nhất định sang Việt Nam nhé, đến lượt tôi mời!', fillTarget: '一定', fillPinyin: 'yídìng', context: 'Hẹn kèo giao lưu lại' }
    ],
    qas: [
      { questionHanzi: '今天这顿饭由我来请客，行吗？', questionPinyin: 'Jīntiān zhè dùn fàn yóu wǒ lái qǐngkè, xíng ma?', questionMeaning: 'Bữa hôm nay để tôi mời được không?', answerHanzi: '怎么好意思，我们AA制吧！', answerPinyin: 'Zěnme hǎoyìsi, wǒmen AA zhì ba!', answerMeaning: 'Ngại quá, tụi mình chia đều đi!' },
      { questionHanzi: '这些特色菜合你的口味吗？', questionPinyin: 'Zhèxiē tèsècài hé nǐ de kǒuwèi ma?', questionMeaning: 'Mấy món đặc sản này hợp khẩu vị bạn không?', answerHanzi: '非常好吃，我很喜欢！', answerPinyin: 'Fēicháng hǎochī, wǒ hěn xǐhuan!', answerMeaning: 'Ngon lắm luôn, tôi thích cực kỳ!' },
      { questionHanzi: '大家准备好干杯了吗？', questionPinyin: 'Dàjiā zhǔnbèi hǎo gānbēi le ma?', questionMeaning: 'Mọi người sẵn sàng cạn ly chưa?', answerHanzi: '准备好了，干杯，祝大家开心！', answerPinyin: 'Zhǔnbèi hǎo le, gānbēi, zhù dàjiā kāixīn!', answerMeaning: 'Sẵn sàng rồi, cạn ly, chúc mọi người vui vẻ!' },
      { questionHanzi: '今晚聚会的气氛怎么样？', questionPinyin: 'Jīnwǎn jùhuì de qìfēn zěnmeyàng?', questionMeaning: 'Không khí buổi tụ họp tối nay thế nào?', answerHanzi: '特别热闹，令人非常难忘！', answerPinyin: 'Tèbié rènao, lìng rén fēicháng nánwàng!', answerMeaning: 'Náo nhiệt lắm, thực sự rất đáng nhớ!' },
      { questionHanzi: '你会用筷子吃面条吗？', questionPinyin: 'Nǐ huì yòng kuàizi chī miàntiáo ma?', questionMeaning: 'Bạn biết dùng đũa ăn mì không?', answerHanzi: '会啊，我从小就习惯用筷子。', answerPinyin: 'Huì a, wǒ cóngxiǎo jiù xíguàn yòng kuàizi.', answerMeaning: 'Biết chứ, từ nhỏ tôi đã quen dùng đũa rồi.' },
      { questionHanzi: '你觉得他这个人怎么样？', questionPinyin: 'Nǐ juéde tā zhège rén zěnmeyàng?', questionMeaning: 'Bạn thấy anh ấy là người thế nào?', answerHanzi: '他很有礼貌，值得交朋友。', answerPinyin: 'Tā hěn yǒu lǐmào, zhídé jiāo péngyou.', answerMeaning: 'Anh ấy rất lịch sự, rất đáng kết bạn.' },
      { questionHanzi: '今天不能喝酒，我喝茶可以吗？', questionPinyin: 'Jīntiān bù néng hē jiǔ, wǒ hē chá kěyǐ ma?', questionMeaning: 'Hôm nay tôi không uống rượu, uống trà được không?', answerHanzi: '没问题，以茶代酒我也一样开心！', answerPinyin: 'Méi wèntí, yǐ chá dài jiǔ wǒ yě yíyàng kāixīn!', answerMeaning: 'Không sao, lấy trà thay rượu tôi vẫn vui như thường!' },
      { questionHanzi: '周末我们再聚会一次好不好？', questionPinyin: 'Zhōumò wǒmen zài jùhuì yí cì hǎo bù hǎo?', questionMeaning: 'Cuối tuần tụ họp thêm lần nữa được không?', answerHanzi: '太棒了，我一定准时参加！', answerPinyin: 'Tài bàng le, wǒ yídìng zhǔnshí cānjiā!', answerMeaning: 'Tuyệt quá, tôi nhất định đến đúng giờ!' }
    ]
  },

  // =========================================================================
  // ẢI 28: PHỎNG VẤN XIN VIỆC & XỬ LÝ SỰ CỐ THƯỜNG GẶP
  // =========================================================================
  {
    levelNumber: 28,
    topicTitle: 'Phỏng vấn & Xử lý sự cố thường gặp',
    words: [
      { hanzi: '简历', pinyin: 'jiǎnlì', hanViet: 'Giản lịch', meaning: 'CV xin việc, sơ yếu lý lịch', tips: 'Nộp CV khi ứng tuyển: 投简历.' },
      { hanzi: '专业', pinyin: 'zhuānyè', hanViet: 'Chuyên nghiệp', meaning: 'Chuyên ngành, chuyên nghiệp', tips: 'Nghĩa vừa là chuyên ngành đại học vừa là tác phong chuyên nghiệp.' },
      { hanzi: '优势', pinyin: 'yōushì', hanViet: 'Ưu thế', meaning: 'Thế mạnh, điểm mạnh', tips: 'Phỏng vấn hay hỏi: 你的优势是什么？' },
      { hanzi: '薪资', pinyin: 'xīnzī', hanViet: 'Tân tư', meaning: 'Mức lương, tiền lương', tips: 'Mức lương mong muốn: 期望薪资.' },
      { hanzi: '录用', pinyin: 'lùyòng', hanViet: 'Lục dụng', meaning: 'Tuyển dụng, nhận vào làm', tips: 'Được nhận vào làm: 被录用了.' },
      { hanzi: '能力', pinyin: 'nénglì', hanViet: 'Năng lực', meaning: 'Năng lực, khả năng', tips: 'Năng lực giao tiếp: 沟通能力.' },
      { hanzi: '沟通', pinyin: 'gōutōng', hanViet: 'Câu thông', meaning: 'Giao tiếp, trao đổi', tips: 'Từ cốt lõi trong môi trường công ty Trung Quốc.' },
      { hanzi: '负责', pinyin: 'fùzé', hanViet: 'Phụ trách', meaning: 'Chịu trách nhiệm, phụ trách', tips: 'Phụ trách công việc cụ thể.' },
      { hanzi: '处理', pinyin: 'chǔlǐ', hanViet: 'Xử lý', meaning: 'Xử lý, giải quyết', tips: 'Xử lý vấn đề: 处理问题.' },
      { hanzi: '解决', pinyin: 'jiějué', hanViet: 'Giải quyết', meaning: 'Giải quyết xong', tips: 'Giải quyết sự cố: 解决问题.' },
      { hanzi: '投诉', pinyin: 'tóusù', hanViet: 'Đầu tố', meaning: 'Khiếu nại, phản ánh', tips: 'Khách hàng khiếu nại khi hàng/dịch vụ có lỗi.' },
      { hanzi: '故障', pinyin: 'gùzhàng', hanViet: 'Cố chướng', meaning: 'Sự cố kỹ thuật, hỏng hóc', tips: 'Máy móc hoặc mạng bị lỗi là 故障.' },
      { hanzi: '道歉', pinyin: 'dàoqiàn', hanViet: 'Đạo khiếm', meaning: 'Xin lỗi trang trọng', tips: 'Dùng trong công việc/chăm sóc khách hàng.' },
      { hanzi: '赔偿', pinyin: 'péicháng', hanViet: 'Bồi thường', meaning: 'Bồi thường, đền bù', tips: 'Đền bù thiệt hại khi có sai sót.' },
      { hanzi: '确认', pinyin: 'quèrèn', hanViet: 'Xác nhận', meaning: 'Xác nhận lại', tips: 'Xác nhận lại thông tin hoặc đơn hàng.' },
      { hanzi: '立即', pinyin: 'lìjí', hanViet: 'Lập tức', meaning: 'Ngay lập tức', tips: 'Giống 马上 nhưng văn phong chuyên nghiệp hơn.' },
      { hanzi: '保证', pinyin: 'bǎozhèng', hanViet: 'Bảo chứng', meaning: 'Đảm bảo, cam kết', tips: 'Cam kết đúng tiến độ và chất lượng.' },
      { hanzi: '合作', pinyin: 'hézuò', hanViet: 'Hợp tác', meaning: 'Hợp tác làm việc', tips: 'Kết hợp làm việc nhóm hoặc đối tác.' }
    ],
    sentences: [
      { hanzi: '请先做个自我介绍，说说你的优势。', pinyin: 'Qǐng xiān zuò gè zìwǒ jièshào, shuōshuo nǐ de yōushì.', meaning: 'Hãy tự giới thiệu bản thân và nêu điểm mạnh của bạn.', fillTarget: '优势', fillPinyin: 'yōushì', context: 'Mở đầu buổi phỏng vấn' },
      { hanzi: '我大学学的是中文专业。', pinyin: 'Wǒ dàxué xué de shì Zhōngwén zhuānyè.', meaning: 'Chuyên ngành đại học của tôi là tiếng Trung.', fillTarget: '专业', fillPinyin: 'zhuānyè', context: 'Trả lời về học vấn' },
      { hanzi: '我的沟通和解决问题的能力很强。', pinyin: 'Wǒ de gōutōng hé jiějué wèntí de nénglì hěn qiáng.', meaning: 'Khả năng giao tiếp và giải quyết vấn đề của tôi rất tốt.', fillTarget: '沟通', fillPinyin: 'gōutōng', context: 'Nêu năng lực bản thân' },
      { hanzi: '请问您的期望薪资是多少？', pinyin: 'Qǐngwèn nín de qīwàng xīnzī shì duōshao?', meaning: 'Xin hỏi mức lương mong muốn của bạn là bao nhiêu?', fillTarget: '薪资', fillPinyin: 'xīnzī', context: 'Nhà tuyển dụng hỏi về lương' },
      { hanzi: '我已经把简历发到您的邮箱了。', pinyin: 'Wǒ yǐjīng bǎ jiǎnlì fā dào nín de yóuxiāng le.', meaning: 'Tôi đã gửi CV vào email của anh chị rồi ạ.', fillTarget: '简历', fillPinyin: 'jiǎnlì', context: 'Ứng tuyển việc làm' },
      { hanzi: '恭喜您，您被我们公司录用了！', pinyin: 'Gōngxǐ nín, nín bèi wǒmen gōngsī lùyòng le!', meaning: 'Chúc mừng bạn, bạn đã được công ty chúng tôi nhận rồi!', fillTarget: '录用', fillPinyin: 'lùyòng', context: 'Thông báo trúng tuyển' },
      { hanzi: '这个问题由我来负责处理。', pinyin: 'Zhège wèntí yóu wǒ lái fùzé chǔlǐ.', meaning: 'Vấn đề này để tôi chịu trách nhiệm xử lý.', fillTarget: '负责', fillPinyin: 'fùzé', context: 'Nhận trách nhiệm trong nhóm' },
      { hanzi: '非常抱歉，系统刚才出了点故障。', pinyin: 'Fēicháng bàoqiàn, xìtǒng gāngcái chū le diǎn gùzhàng.', meaning: 'Vô cùng xin lỗi, hệ thống vừa gặp chút sự cố.', fillTarget: '故障', fillPinyin: 'gùzhàng', context: 'Giải thích lỗi kỹ thuật' },
      { hanzi: '我们会立即帮您解决这个困难。', pinyin: 'Wǒmen huì lìjí bāng nín jiějué zhège kùnnan.', meaning: 'Chúng tôi sẽ lập tức giúp bạn giải quyết khó khăn này.', fillTarget: '立即', fillPinyin: 'lìjí', context: 'Trấn an khách hàng' },
      { hanzi: '请再确认一遍您的收货地址。', pinyin: 'Qǐng zài quèrèn yíbiàn nín de shōuhuò dìzhǐ.', meaning: 'Xin vui lòng xác nhận lại một lần nữa địa chỉ nhận hàng.', fillTarget: '确认', fillPinyin: 'quèrèn', context: 'Xác minh thông tin' },
      { hanzi: '因为我们工作失误，向您正式道歉。', pinyin: 'Yīnwèi wǒmen gōngzuò shīwù, xiàng nín zhèngshì dàoqiàn.', meaning: 'Vì sai sót trong công việc, xin chính thức xin lỗi quý khách.', fillTarget: '道歉', fillPinyin: 'dàoqiàn', context: 'Xin lỗi chuyên nghiệp' },
      { hanzi: '如果损坏，公司会按规定赔偿。', pinyin: 'Rúguǒ sǔnhuài, gōngsī huì àn guīdìng péicháng.', meaning: 'Nếu bị hư hỏng, công ty sẽ bồi thường theo quy định.', fillTarget: '赔偿', fillPinyin: 'péicháng', context: 'Xử lý đền bù đơn hàng' },
      { hanzi: '客户打来电话投诉发货太慢了。', pinyin: 'Kèhù dǎlái diànhuà tóusù fāhuò tài màn le.', meaning: 'Khách hàng gọi điện khiếu nại giao hàng chậm quá.', fillTarget: '投诉', fillPinyin: 'tóusù', context: 'Báo cáo phản ánh của khách' },
      { hanzi: '我保证明天上午之前处理好。', pinyin: 'Wǒ bǎozhèng míngtiān shàngwǔ zhīqián chǔlǐ hǎo.', meaning: 'Tôi cam kết sẽ xử lý xong trước sáng mai.', fillTarget: '保证', fillPinyin: 'bǎozhèng', context: 'Cam kết thời hạn hoàn thành' },
      { hanzi: '很高兴能和这么专业的团队合作。', pinyin: 'Hěn gāoxìng néng hé zhème zhuānyè de tuánduì hézuò.', meaning: 'Rất vui được hợp tác với đội ngũ chuyên nghiệp như vậy.', fillTarget: '合作', fillPinyin: 'hézuò', context: 'Cảm ơn đồng nghiệp/đối tác' },
      { hanzi: '遇到突发情况时一定要冷静处理。', pinyin: 'Yùdào tūfā qíngkuàng shí yídìng yào lěngjìng chǔlǐ.', meaning: 'Khi gặp tình huống bất ngờ nhất định phải bình tĩnh xử lý.', fillTarget: '处理', fillPinyin: 'chǔlǐ', context: 'Kinh nghiệm làm việc' },
      { hanzi: '你的工作能力大家都看得见。', pinyin: 'Nǐ de gōngzuò nénglì dàjiā dōu kàn de jiàn.', meaning: 'Năng lực làm việc của bạn mọi người đều thấy rõ.', fillTarget: '能力', fillPinyin: 'nénglì', context: 'Khen ngợi nhân viên' },
      { hanzi: '有问题随时沟通，别自己扛着。', pinyin: 'Yǒu wèntí suíshí gōutōng, bié zìjǐ kángzhe.', meaning: 'Có vấn đề cứ trao đổi bất cứ lúc nào, đừng tự gánh một mình.', fillTarget: '随时', fillPinyin: 'suíshí', context: 'Sếp động viên nhân viên' }
    ],
    qas: [
      { questionHanzi: '你觉得自己最大的优势是什么？', questionPinyin: 'Nǐ juéde zìjǐ zuìdà de yōushì shì shénme?', questionMeaning: 'Bạn thấy điểm mạnh lớn nhất của mình là gì?', answerHanzi: '我会说中文，沟通能力也比较强。', answerPinyin: 'Wǒ huì shuō Zhōngwén, gōutōng nénglì yě bǐjiào qiáng.', answerMeaning: 'Tôi biết nói tiếng Trung, khả năng giao tiếp cũng khá tốt.' },
      { questionHanzi: '系统故障什么时候能解决好？', questionPinyin: 'Xìtǒng gùzhàng shénme shíhou néng jiějué hǎo?', questionMeaning: 'Sự cố hệ thống khi nào giải quyết xong?', answerHanzi: '我们已经开始处理了，马上就好。', answerPinyin: 'Wǒmen yǐjīng kāishǐ chǔlǐ le, mǎshàng jiù hǎo.', answerMeaning: 'Bên tôi bắt đầu xử lý rồi, sắp xong ngay đây.' },
      { questionHanzi: '如果客户投诉该怎么处理？', questionPinyin: 'Rúguǒ kèhù tóusù gāi zěnme chǔlǐ?', questionMeaning: 'Nếu khách hàng khiếu nại thì nên xử lý sao?', answerHanzi: '先真诚道歉，再立即解决问题。', answerPinyin: 'Xiān zhēnchéng dàoqiàn, zài lìjí jiějué wèntí.', answerMeaning: 'Trước tiên xin lỗi chân thành, rồi giải quyết ngay vấn đề.' },
      { questionHanzi: '你什么时候可以来上班？', questionPinyin: 'Nǐ shénme shíhou kěyǐ lái shàngbān?', questionMeaning: 'Khi nào bạn có thể bắt đầu đi làm?', answerHanzi: '下周一我可以正式来公司报到。', answerPinyin: 'Xià zhōuyī wǒ kěyǐ zhèngshì lái gōngsī bàodào.', answerMeaning: 'Thứ Hai tuần tới tôi có thể đến công ty nhận việc chính thức.' },
      { questionHanzi: '这份工作需要负责哪些内容？', questionPinyin: 'Zhè fèn gōngzuò xūyào fùzé nǎxiē nèiróng?', questionMeaning: 'Công việc này cần phụ trách những mảng nào?', answerHanzi: '主要负责联系客户和确认订单。', answerPinyin: 'Zhǔyào fùzé liánxì kèhù hé quèrèn dìngdān.', answerMeaning: 'Chủ yếu phụ trách liên hệ khách và xác nhận đơn hàng.' },
      { questionHanzi: '我们再确认一下合作细节好吗？', questionPinyin: 'Wǒmen zài quèrèn yíxià hézuò xìjié hǎo ma?', questionMeaning: 'Mình xác nhận lại chi tiết hợp tác nhé?', answerHanzi: '好的，我马上去看你的简历和方案。', answerPinyin: 'Hǎo de, wǒ mǎshàng qù kàn nǐ de jiǎnlì hé fāng’àn.', answerMeaning: 'Vâng, tôi xem ngay hồ sơ và phương án của bạn đây.' },
      { questionHanzi: '快递丢了，怎么赔偿呢？', questionPinyin: 'Kuàidì diū le, zěnme péicháng ne?', questionMeaning: 'Kiện hàng bị mất rồi, đền bù thế nào ạ?', answerHanzi: '核对后我们会保证全额赔偿给您。', answerPinyin: 'Héduì hòu wǒmen huì bǎozhèng quán’é péicháng gěi nín.', answerMeaning: 'Sau khi đối chiếu chúng tôi cam kết đền bù đủ 100% cho bạn.' },
      { questionHanzi: '祝贺你顺利通过面试！', questionPinyin: 'Zhùhè nǐ shùnlì tōngguò miànshì!', questionMeaning: 'Chúc mừng bạn đã vượt qua vòng phỏng vấn!', answerHanzi: '非常感谢，我会努力认真工作的！', answerPinyin: 'Fēicháng gǎnxiè, wǒ huì nǔlì rènzhēn gōngzuò de!', answerMeaning: 'Cảm ơn nhiều lắm, tôi sẽ cố gắng làm việc chăm chỉ!' }
    ]
  }
];
