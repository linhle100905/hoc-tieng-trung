import { VocabWord } from './hsk1';
import { HSK3_EXTRA_VOCAB } from './hsk3Extra';

const HSK3_CORE_VOCAB: VocabWord[] = [
  {
    id: 201,
    hanzi: "安静",
    pinyin: "ānjìng",
    hanViet: "An tĩnh",
    meaning: "Yên tĩnh, thanh bình",
    category: "Tính từ",
    level: "HSK 3",
    exampleHanzi: "图书馆里很安静。",
    examplePinyin: "Túshūguǎn lǐ hěn ānjìng.",
    exampleMeaning: "Trong thư viện rất yên tĩnh.",
    tips: "An (an ổn) + Tĩnh (lặng lẽ) = An tĩnh / Yên tĩnh."
  },
  {
    id: 202,
    hanzi: "办法",
    pinyin: "bànfǎ",
    hanViet: "Biện pháp",
    meaning: "Biện pháp, cách thức, phương pháp",
    category: "Danh từ",
    level: "HSK 3",
    exampleHanzi: "你有什么好办法吗？",
    examplePinyin: "Nǐ yǒu shénme hǎo bànfǎ ma?",
    exampleMeaning: "Bạn có cách gì hay không?",
    tips: "Biện (xử lý) + Pháp (cách thức) = Biện pháp."
  },
  {
    id: 203,
    hanzi: "必须",
    pinyin: "bìxū",
    hanViet: "Tất tu",
    meaning: "Nhất định phải, bắt buộc",
    category: "Phó từ",
    level: "HSK 3",
    exampleHanzi: "你今天必须完成作业。",
    examplePinyin: "Nǐ jīntiān bìxū wánchéng zuòyè.",
    exampleMeaning: "Hôm nay bạn nhất định phải làm xong bài tập.",
    tips: "Tất (tất yếu) + Tu (cần thiết) = Bắt buộc phải làm."
  },
  {
    id: 204,
    hanzi: "参加",
    pinyin: "cānjiā",
    hanViet: "Tham gia",
    meaning: "Tham gia, dự họp, góp mặt",
    category: "Động từ",
    level: "HSK 3",
    exampleHanzi: "我想参加HSK考试。",
    examplePinyin: "Wǒ xiǎng cānjiā HSK kǎoshì.",
    exampleMeaning: "Tôi muốn tham gia kỳ thi HSK.",
    tips: "Trùng 100% âm Hán Việt: Tham gia!"
  },
  {
    id: 205,
    hanzi: "健康",
    pinyin: "jiànkāng",
    hanViet: "Kiện khang",
    meaning: "Sức khỏe, khỏe mạnh",
    category: "Tính từ",
    level: "HSK 3",
    exampleHanzi: "祝你身体健康！",
    examplePinyin: "Zhù nǐ shēntǐ jiànkāng!",
    exampleMeaning: "Chúc bạn sức khỏe dồi dào!",
    tips: "Kiện (tráng kiện) + Khang (khang an) = Khỏe mạnh."
  },
  {
    id: 206,
    hanzi: "聪明",
    pinyin: "cōngming",
    hanViet: "Thông minh",
    meaning: "Thông minh, sáng dạ",
    category: "Tính từ",
    level: "HSK 3",
    exampleHanzi: "这个孩子非常聪明。",
    examplePinyin: "Zhège háizi fēicháng cōngming.",
    exampleMeaning: "Đứa bé này vô cùng thông minh.",
    tips: "Thông (thính tai) + Minh (sáng mắt) = Thông minh."
  },
  {
    id: 207,
    hanzi: "简单",
    pinyin: "jiǎndān",
    hanViet: "Giản đơn",
    meaning: "Đơn giản, dễ dàng",
    category: "Tính từ",
    level: "HSK 3",
    exampleHanzi: "这个问题很简单。",
    examplePinyin: "Zhège wèntí hěn jiǎndān.",
    exampleMeaning: "Câu hỏi này rất đơn giản.",
    tips: "Trùng 100% âm Hán Việt: Giản đơn!"
  },
  {
    id: 208,
    hanzi: "努力",
    pinyin: "nǔlì",
    hanViet: "Nỗ lực",
    meaning: "Nỗ lực, cố gắng, chăm chỉ",
    category: "Động từ",
    level: "HSK 3",
    exampleHanzi: "努力学习汉语。",
    examplePinyin: "Nǔlì xuéxí Hànyǔ.",
    exampleMeaning: "Cố gắng nỗ lực học tiếng Hán.",
    tips: "Có bộ Lực (力 = sức mạnh) bên phải."
  },
  {
    id: 209,
    hanzi: "热情",
    pinyin: "rèqíng",
    hanViet: "Nhiệt tình",
    meaning: "Nhiệt tình, niềm nở, hiếu khách",
    category: "Tính từ",
    level: "HSK 3",
    exampleHanzi: "中国人都很热情。",
    examplePinyin: "Zhōngguó rén dōu hěn rèqíng.",
    exampleMeaning: "Người Trung Quốc đều rất nhiệt tình.",
    tips: "Nhiệt (nóng bỏng) + Tình (tình cảm) = Nhiệt tình."
  },
  {
    id: 210,
    hanzi: "重要",
    pinyin: "zhòngyào",
    hanViet: "Trọng yếu",
    meaning: "Quan trọng, cốt lõi",
    category: "Tính từ",
    level: "HSK 3",
    exampleHanzi: "健康比金钱更重要。",
    examplePinyin: "Jiànkāng bǐ jīnqián gèng zhòngyào.",
    exampleMeaning: "Sức khỏe quan trọng hơn tiền bạc.",
    tips: "Trọng (nặng, quý) + Yếu (cần thiết) = Trọng yếu / Quan trọng."
  }
];

const _hsk3Seen = new Set(HSK3_CORE_VOCAB.map((w) => w.hanzi));
export const HSK3_VOCAB: VocabWord[] = [
  ...HSK3_CORE_VOCAB,
  ...HSK3_EXTRA_VOCAB.filter((w) => {
    if (_hsk3Seen.has(w.hanzi)) return false;
    _hsk3Seen.add(w.hanzi);
    return true;
  })
];
