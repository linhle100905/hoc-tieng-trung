import { VocabWord } from './hsk1';
import { HSK2_EXTRA_VOCAB } from './hsk2Extra';

const HSK2_CORE_VOCAB: VocabWord[] = [
  {
    id: 101,
    hanzi: "帮助",
    pinyin: "bāngzhù",
    hanViet: "Bang trợ",
    meaning: "Giúp đỡ, viện trợ",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "谢谢你的帮助。",
    examplePinyin: "Xièxie nǐ de bāngzhù.",
    exampleMeaning: "Cảm ơn sự giúp đỡ của bạn.",
    tips: "Bang (giúp) + Trợ (hỗ trợ) = Bang trợ / Giúp đỡ."
  },
  {
    id: 102,
    hanzi: "便宜",
    pinyin: "piányi",
    hanViet: "Tiện nghi",
    meaning: "Rẻ, bớt giá",
    category: "Tính từ",
    level: "HSK 2",
    exampleHanzi: "这个手机很便宜。",
    examplePinyin: "Zhège shǒujī hěn piányi.",
    exampleMeaning: "Chiếc điện thoại này rất rẻ.",
    tips: "Trong tiếng Trung 便宜 là giá rẻ, tiết kiệm tiền."
  },
  {
    id: 103,
    hanzi: "贵",
    pinyin: "guì",
    hanViet: "Quý",
    meaning: "Đắt, quý giá",
    category: "Tính từ",
    level: "HSK 2",
    exampleHanzi: "太贵了，可以便宜一点吗？",
    examplePinyin: "Tài guì le, kěyǐ piányi yìdiǎn ma?",
    exampleMeaning: "Đắt quá, có thể rẻ hơn một chút không?",
    tips: "Âm Hán Việt: Quý (quý giá, quý phái, đồ đắt giá)."
  },
  {
    id: 104,
    hanzi: "时间",
    pinyin: "shíjiān",
    hanViet: "Thời gian",
    meaning: "Thời gian, lúc",
    category: "Danh từ",
    level: "HSK 2",
    exampleHanzi: "你什么时候有时间？",
    examplePinyin: "Nǐ shénme shíhou yǒu shíjiān?",
    exampleMeaning: "Khi nào bạn có thời gian?",
    tips: "Thời (giờ giấc) + Gian (khoảng trống) = Thời gian."
  },
  {
    id: 105,
    hanzi: "懂",
    pinyin: "dǒng",
    hanViet: "Đổng",
    meaning: "Hiểu, nắm rõ",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "我听懂了。",
    examplePinyin: "Wǒ tīng dǒng le.",
    exampleMeaning: "Tôi nghe hiểu rồi.",
    radical: "忄(Tâm đứng - hiểu từ trong lòng)",
    tips: "Có bộ Tâm đứng bên trái vì 'hiểu' là hoạt động của trí não và con tim."
  },
  {
    id: 106,
    hanzi: "非常",
    pinyin: "fēicháng",
    hanViet: "Phi thường",
    meaning: "Vô cùng, hết sức, rất",
    category: "Phó từ",
    level: "HSK 2",
    exampleHanzi: "我非常喜欢学中文。",
    examplePinyin: "Wǒ fēicháng xǐhuan xué Zhōngwén.",
    exampleMeaning: "Tôi vô cùng thích học tiếng Trung.",
    tips: "Phi (không) + Thường (bình thường) = Phi thường / Khác thường / Vô cùng."
  },
  {
    id: 107,
    hanzi: "唱歌",
    pinyin: "chànggē",
    hanViet: "Xướng ca",
    meaning: "Hát, ca hát",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "她唱歌唱得很好。",
    examplePinyin: "Tā chànggē chàng de hěn hǎo.",
    exampleMeaning: "Cô ấy hát rất hay.",
    tips: "Xướng (cất tiếng) + Ca (bài hát) = Xướng ca / Hát hò."
  },
  {
    id: 108,
    hanzi: "穿",
    pinyin: "chuān",
    hanViet: "Xuyên",
    meaning: "Mặc (quần áo), đi (giày dép)",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "今天很冷，多穿点衣服。",
    examplePinyin: "Jīntiān hěn lěng, duō chuān diǎn yīfu.",
    exampleMeaning: "Hôm nay rất lạnh, mặc nhiều áo vào nhé.",
    radical: "穴 (Huyệt - hang lỗ)",
    tips: "Xuyên (luồn qua) = xỏ tay chân qua quần áo."
  },
  {
    id: 109,
    hanzi: "错",
    pinyin: "cuò",
    hanViet: "Thác",
    meaning: "Sai, lỗi sai, nhầm lẫn",
    category: "Tính từ",
    level: "HSK 2",
    exampleHanzi: "这个题你做错了。",
    examplePinyin: "Zhège tí nǐ zuò cuò le.",
    exampleMeaning: "Câu này bạn làm sai rồi.",
    tips: "Trong tiếng Việt có câu 'sai sót, thác loạn' (thác là sai)."
  },
  {
    id: 110,
    hanzi: "希望",
    pinyin: "xīwàng",
    hanViet: "Hy vọng",
    meaning: "Hy vọng, mong muốn",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "我希望明天不下雨。",
    examplePinyin: "Wǒ xīwàng míngtiān bú xiàyǔ.",
    exampleMeaning: "Tôi hy vọng ngày mai trời không mưa.",
    tips: "Trùng hoàn toàn 100% âm Hán Việt: Hy vọng!"
  },
  {
    id: 111,
    hanzi: "找",
    pinyin: "zhǎo",
    hanViet: "Trảo",
    meaning: "Tìm kiếm / Thối lại tiền",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "找你两块钱。",
    examplePinyin: "Zhǎo nǐ liǎng kuài qián.",
    exampleMeaning: "Thối lại cho bạn 2 tệ.",
    radical: "扌(Thủ - bàn tay)",
    tips: "Dùng bàn tay (bộ Thủ) để tìm kiếm hoặc đếm tiền thối."
  },
  {
    id: 112,
    hanzi: "快",
    pinyin: "kuài",
    hanViet: "Khoái",
    meaning: "Nhanh, sắp sửa",
    category: "Tính từ",
    level: "HSK 2",
    exampleHanzi: "快点走吧！",
    examplePinyin: "Kuài diǎn zǒu ba!",
    exampleMeaning: "Đi nhanh lên chút đi!",
    tips: "Trong tiếng Việt có câu 'khoái trá, nhanh khoái'."
  },
  {
    id: 113,
    hanzi: "慢",
    pinyin: "màn",
    hanViet: "Mạn",
    meaning: "Chậm, từ từ",
    category: "Tính từ",
    level: "HSK 2",
    exampleHanzi: "请说慢一点。",
    examplePinyin: "Qǐng shuō màn yìdiǎn.",
    exampleMeaning: "Xin hãy nói chậm một chút.",
    tips: "Âm Hán Việt: Mạn tính (bệnh kéo dài chậm chạp)."
  },
  {
    id: 114,
    hanzi: "准备",
    pinyin: "zhǔnbèi",
    hanViet: "Chuẩn bị",
    meaning: "Chuẩn bị, sẵn sàng",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "你准备好了吗？",
    examplePinyin: "Nǐ zhǔnbèi hǎo le ma?",
    exampleMeaning: "Bạn đã chuẩn bị xong chưa?",
    tips: "Hoàn toàn trùng khớp âm Hán Việt: Chuẩn bị!"
  },
  {
    id: 115,
    hanzi: "旅游",
    pinyin: "lǚyóu",
    hanViet: "Lữ du",
    meaning: "Du lịch, đi chơi",
    category: "Động từ",
    level: "HSK 2",
    exampleHanzi: "我想去北京旅游。",
    examplePinyin: "Wǒ xiǎng qù Běijīng lǚyóu.",
    exampleMeaning: "Tôi muốn đi Bắc Kinh du lịch.",
    tips: "Lữ (đi xa) + Du (du ngoạn) = Du lịch."
  }
];

const _hsk2Seen = new Set(HSK2_CORE_VOCAB.map((w) => w.hanzi));
export const HSK2_VOCAB: VocabWord[] = [
  ...HSK2_CORE_VOCAB,
  ...HSK2_EXTRA_VOCAB.filter((w) => {
    if (_hsk2Seen.has(w.hanzi)) return false;
    _hsk2Seen.add(w.hanzi);
    return true;
  })
];
