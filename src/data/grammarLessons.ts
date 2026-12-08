export interface GrammarBlock {
  hanzi: string;
  pinyin: string;
}

export interface GrammarExercise {
  id: string;
  vietnamesePrompt: string;
  targetHanzi: string;
  targetPinyin: string;
  blocks: GrammarBlock[]; // Correct order blocks
  distractor?: GrammarBlock; // Optional distractor block
  hint: string;
}

export interface GrammarLesson {
  id: number;
  level: 'HSK 1' | 'HSK 2' | 'HSK 3';
  month: 1 | 2 | 3;
  title: string;
  formula: string;
  explanation: string;
  vietnameseTrap: string;
  examples: { hanzi: string; pinyin: string; meaning: string }[];
  exercises: GrammarExercise[];
}

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: 1,
    level: 'HSK 1',
    month: 1,
    title: 'Câu chữ 是 & Phủ định 不是',
    formula: 'Chủ ngữ + 是 / 不是 + Danh từ',
    explanation: 'Dùng 是 để khẳng định "là...", dùng 不是 để phủ định "không phải là...". Lưu ý không dùng 是 trực tiếp trước tính từ.',
    vietnameseTrap: 'Người Việt hay nói "我很高" thành "我是高" (SAI). Trước tính từ dùng 很 chứ không dùng 是!',
    examples: [
      { hanzi: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', meaning: 'Tôi là người Việt Nam.' },
      { hanzi: '他不是老师，他是工程师。', pinyin: 'Tā bú shì lǎoshī, tā shì gōngchéngshī.', meaning: 'Anh ấy không phải giáo viên, anh ấy là kỹ sư.' }
    ],
    exercises: [
      {
        id: 'g1-1',
        vietnamesePrompt: 'Tôi là người Việt Nam.',
        targetHanzi: '我是越南人',
        targetPinyin: 'Wǒ shì Yuènán rén',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '越南人', pinyin: 'Yuènán rén' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'Chủ ngữ + 是 + Quốc tịch'
      },
      {
        id: 'g1-2',
        vietnamesePrompt: 'Cô ấy không phải là học sinh.',
        targetHanzi: '她不是学生',
        targetPinyin: 'Tā bú shì xuésheng',
        blocks: [
          { hanzi: '她', pinyin: 'tā' },
          { hanzi: '不是', pinyin: 'bú shì' },
          { hanzi: '学生', pinyin: 'xuésheng' }
        ],
        distractor: { hanzi: '没有', pinyin: 'méiyǒu' },
        hint: 'Phủ định của 是 là 不是'
      },
      {
        id: 'g1-3',
        vietnamesePrompt: 'Đây là điện thoại của tôi.',
        targetHanzi: '这是我的手机',
        targetPinyin: 'Zhè shì wǒ de shǒujī',
        blocks: [
          { hanzi: '这', pinyin: 'zhè' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '我的', pinyin: 'wǒ de' },
          { hanzi: '手机', pinyin: 'shǒujī' }
        ],
        hint: '这 + 是 + 我的 + Danh từ'
      },
      {
        id: 'g1-4',
        vietnamesePrompt: 'Anh ấy là thầy giáo tiếng Trung của tôi.',
        targetHanzi: '他是我的中文老师',
        targetPinyin: 'Tā shì wǒ de Zhōngwén lǎoshī',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '我的', pinyin: 'wǒ de' },
          { hanzi: '中文老师', pinyin: 'Zhōngwén lǎoshī' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'Chủ ngữ + 是 + Sở hữu + Nghề nghiệp'
      },
      {
        id: 'g1-5',
        vietnamesePrompt: 'Tôi không phải là người Bắc Kinh.',
        targetHanzi: '我不是北京人',
        targetPinyin: 'Wǒ bú shì Běijīng rén',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '不是', pinyin: 'bú shì' },
          { hanzi: '北京人', pinyin: 'Běijīng rén' }
        ],
        distractor: { hanzi: '没有', pinyin: 'méiyǒu' },
        hint: 'Phủ định danh từ/quê quán dùng 不是'
      },
      {
        id: 'g1-6',
        vietnamesePrompt: 'Kia là bệnh viện.',
        targetHanzi: '那是医院',
        targetPinyin: 'Nà shì yīyuàn',
        blocks: [
          { hanzi: '那', pinyin: 'nà' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '医院', pinyin: 'yīyuàn' }
        ],
        distractor: { hanzi: '在', pinyin: 'zài' },
        hint: '那 (kia) + 是 + Địa điểm/Danh từ'
      },
      {
        id: 'g1-7',
        vietnamesePrompt: 'Anh trai tôi là bác sĩ.',
        targetHanzi: '我哥哥是医生',
        targetPinyin: 'Wǒ gēge shì yīshēng',
        blocks: [
          { hanzi: '我哥哥', pinyin: 'wǒ gēge' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '医生', pinyin: 'yīshēng' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'Chủ ngữ + 是 + Nghề nghiệp'
      },
      {
        id: 'g1-8',
        vietnamesePrompt: 'Đây không phải là trà của bạn.',
        targetHanzi: '这不是你的茶',
        targetPinyin: 'Zhè bú shì nǐ de chá',
        blocks: [
          { hanzi: '这', pinyin: 'zhè' },
          { hanzi: '不是', pinyin: 'bú shì' },
          { hanzi: '你的', pinyin: 'nǐ de' },
          { hanzi: '茶', pinyin: 'chá' }
        ],
        distractor: { hanzi: '不有', pinyin: 'bù yǒu' },
        hint: '这 + 不是 + 你的 + Danh từ'
      },
      {
        id: 'g1-9',
        vietnamesePrompt: 'Bọn họ đều là bạn tốt của tôi.',
        targetHanzi: '他们都是我的好朋友',
        targetPinyin: 'Tāmen dōu shì wǒ de hǎo péngyou',
        blocks: [
          { hanzi: '他们', pinyin: 'tāmen' },
          { hanzi: '都是', pinyin: 'dōu shì' },
          { hanzi: '我的', pinyin: 'wǒ de' },
          { hanzi: '好朋友', pinyin: 'hǎo péngyou' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'Số nhiều dùng 都 đứng trước 是'
      },
      {
        id: 'g1-10',
        vietnamesePrompt: 'Hôm nay là thứ Hai.',
        targetHanzi: '今天是星期一',
        targetPinyin: 'Jīntiān shì xīngqīyī',
        blocks: [
          { hanzi: '今天', pinyin: 'jīntiān' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '星期一', pinyin: 'xīngqīyī' }
        ],
        distractor: { hanzi: '在', pinyin: 'zài' },
        hint: 'Thời gian + 是 + Thứ'
      }
    ]
  },
  {
    id: 2,
    level: 'HSK 1',
    month: 1,
    title: 'Định ngữ với 的 (Ngược với tiếng Việt!)',
    formula: 'Người sở hữu / Tính từ + 的 + Danh từ chính',
    explanation: 'Trong tiếng Trung, thành phần bổ nghĩa (của ai, màu gì, loại nào) luôn đứng TRƯỚC 的 và danh từ chính đứng SAU CÙNG.',
    vietnameseTrap: 'Tiếng Việt nói "Sách của tôi / Áo màu đỏ", nhưng tiếng Trung phải đảo ngược: "Tôi + 的 + Sách", "Màu đỏ + 的 + Áo".',
    examples: [
      { hanzi: '这是我的微信二维码。', pinyin: 'Zhè shì wǒ de Wēixìn èrwéimǎ.', meaning: 'Đây là mã QR WeChat của tôi.' },
      { hanzi: '我喜欢凉快的秋天。', pinyin: 'Wǒ xǐhuan liángkuai de qiūtiān.', meaning: 'Tôi thích mùa thu mát mẻ.' }
    ],
    exercises: [
      {
        id: 'g2-1',
        vietnamesePrompt: 'Bạn Trung Quốc của tôi',
        targetHanzi: '我的中国朋友',
        targetPinyin: 'Wǒ de Zhōngguó péngyou',
        blocks: [
          { hanzi: '我的', pinyin: 'wǒ de' },
          { hanzi: '中国', pinyin: 'Zhōngguó' },
          { hanzi: '朋友', pinyin: 'péngyou' }
        ],
        hint: 'Danh từ chính "朋友" luôn đặt ở cuối cùng!'
      },
      {
        id: 'g2-2',
        vietnamesePrompt: 'Tôi muốn mua bộ quần áo màu trắng.',
        targetHanzi: '我想买白色的衣服',
        targetPinyin: 'Wǒ xiǎng mǎi báisè de yīfu',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '想买', pinyin: 'xiǎng mǎi' },
          { hanzi: '白色的', pinyin: 'báisè de' },
          { hanzi: '衣服', pinyin: 'yīfu' }
        ],
        hint: 'Màu trắng (白色的) đứng trước quần áo (衣服).'
      },
      {
        id: 'g2-3',
        vietnamesePrompt: 'Món ăn mẹ nấu rất ngon.',
        targetHanzi: '妈妈做的菜很好吃',
        targetPinyin: 'Māma zuò de cài hěn hǎochī',
        blocks: [
          { hanzi: '妈妈做的', pinyin: 'māma zuò de' },
          { hanzi: '菜', pinyin: 'cài' },
          { hanzi: '很好吃', pinyin: 'hěn hǎochī' }
        ],
        hint: 'Mẹ nấu (妈妈做的) bổ nghĩa cho món ăn (菜).'
      },
      {
        id: 'g2-4',
        vietnamesePrompt: 'Đây là sách tiếng Trung của anh ấy.',
        targetHanzi: '这是他的中文书',
        targetPinyin: 'Zhè shì tā de Zhōngwén shū',
        blocks: [
          { hanzi: '这是', pinyin: 'zhè shì' },
          { hanzi: '他的', pinyin: 'tā de' },
          { hanzi: '中文书', pinyin: 'Zhōngwén shū' }
        ],
        distractor: { hanzi: '朋友', pinyin: 'péngyou' },
        hint: 'Người sở hữu (他的) đứng trước danh từ (中文书).'
      },
      {
        id: 'g2-5',
        vietnamesePrompt: 'Tôi thích uống cà phê nóng.',
        targetHanzi: '我喜欢喝热的咖啡',
        targetPinyin: 'Wǒ xǐhuan hē rè de kāfēi',
        blocks: [
          { hanzi: '我喜欢', pinyin: 'wǒ xǐhuan' },
          { hanzi: '喝', pinyin: 'hē' },
          { hanzi: '热的', pinyin: 'rè de' },
          { hanzi: '咖啡', pinyin: 'kāfēi' }
        ],
        distractor: { hanzi: '冷', pinyin: 'lěng' },
        hint: 'Tính từ nóng (热的) đặt trước cà phê (咖啡).'
      },
      {
        id: 'g2-6',
        vietnamesePrompt: 'Con mèo nhỏ màu đen thật đáng yêu.',
        targetHanzi: '黑色的小猫很可爱',
        targetPinyin: 'Hēisè de xiǎomāo hěn kě’ài',
        blocks: [
          { hanzi: '黑色的', pinyin: 'hēisè de' },
          { hanzi: '小猫', pinyin: 'xiǎomāo' },
          { hanzi: '很可爱', pinyin: 'hěn kě’ài' }
        ],
        hint: 'Màu sắc (黑色的) + Danh từ (小猫) + 很可爱'
      },
      {
        id: 'g2-7',
        vietnamesePrompt: 'Người mặc áo đỏ là chị gái tôi.',
        targetHanzi: '穿红衣服的是我姐姐',
        targetPinyin: 'Chuān hóng yīfu de shì wǒ jiějie',
        blocks: [
          { hanzi: '穿红衣服的', pinyin: 'chuān hóng yīfu de' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '我姐姐', pinyin: 'wǒ jiějie' }
        ],
        hint: 'Cụm hành động + 的 (穿红衣服的) chỉ người.'
      },
      {
        id: 'g2-8',
        vietnamesePrompt: 'Quả táo hôm nay mua rất ngọt.',
        targetHanzi: '今天买的苹果很甜',
        targetPinyin: 'Jīntiān mǎi de píngguǒ hěn tián',
        blocks: [
          { hanzi: '今天买的', pinyin: 'jīntiān mǎi de' },
          { hanzi: '苹果', pinyin: 'píngguǒ' },
          { hanzi: '很甜', pinyin: 'hěn tián' }
        ],
        hint: '今天买的 đứng trước 苹果.'
      },
      {
        id: 'g2-9',
        vietnamesePrompt: 'Tôi muốn xem bộ phim mới nhất.',
        targetHanzi: '我想看最新的电影',
        targetPinyin: 'Wǒ xiǎng kàn zuì xīn de diànyǐng',
        blocks: [
          { hanzi: '我想看', pinyin: 'wǒ xiǎng kàn' },
          { hanzi: '最新的', pinyin: 'zuì xīn de' },
          { hanzi: '电影', pinyin: 'diànyǐng' }
        ],
        hint: 'Mới nhất (最新的) đặt trước phim (电影).'
      },
      {
        id: 'g2-10',
        vietnamesePrompt: 'Đây là tên công ty của chúng tôi.',
        targetHanzi: '这是我们公司的名字',
        targetPinyin: 'Zhè shì wǒmen gōngsī de míngzi',
        blocks: [
          { hanzi: '这是', pinyin: 'zhè shì' },
          { hanzi: '我们公司的', pinyin: 'wǒmen gōngsī de' },
          { hanzi: '名字', pinyin: 'míngzi' }
        ],
        hint: 'Công ty chúng tôi (我们公司的) + Tên (名字).'
      }
    ]
  },
  {
    id: 3,
    level: 'HSK 1',
    month: 1,
    title: 'Đặt câu hỏi: 吗, 什么, 哪, 谁, 多少',
    formula: 'Câu trần thuật + 吗？ | Chủ ngữ + Động từ + Từ để hỏi?',
    explanation: 'Trật tự câu hỏi tiếng Trung GIỮ NGUYÊN như câu trả lời — chỉ cần thay chỗ muốn hỏi bằng từ để hỏi (什么/谁/哪儿/多少钱).',
    vietnameseTrap: 'Không cần đảo trợ động từ như tiếng Anh. Trả lời chỗ nào, đặt từ hỏi đúng chỗ đó!',
    examples: [
      { hanzi: '你想喝什么？', pinyin: 'Nǐ xiǎng hē shénme?', meaning: 'Bạn muốn uống gì?' },
      { hanzi: '这件衣服多少钱？', pinyin: 'Zhè jiàn yīfu duōshao qián?', meaning: 'Chiếc áo này bao nhiêu tiền?' }
    ],
    exercises: [
      {
        id: 'g3-1',
        vietnamesePrompt: 'Xin hỏi, bạn tên là gì?',
        targetHanzi: '请问你叫什么名字',
        targetPinyin: 'Qǐngwèn nǐ jiào shénme míngzi',
        blocks: [
          { hanzi: '请问', pinyin: 'qǐngwèn' },
          { hanzi: '你叫', pinyin: 'nǐ jiào' },
          { hanzi: '什么', pinyin: 'shénme' },
          { hanzi: '名字', pinyin: 'míngzi' }
        ],
        hint: '请问 + 你叫 + 什么 + 名字'
      },
      {
        id: 'g3-2',
        vietnamesePrompt: 'Hôm nay bạn có bận không?',
        targetHanzi: '你今天忙吗',
        targetPinyin: 'Nǐ jīntiān máng ma',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '今天', pinyin: 'jīntiān' },
          { hanzi: '忙', pinyin: 'máng' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        distractor: { hanzi: '什么', pinyin: 'shénme' },
        hint: 'Đặt 吗 ở cuối câu để hỏi Có... không?'
      },
      {
        id: 'g3-3',
        vietnamesePrompt: 'Cái này bao nhiêu tiền một cân?',
        targetHanzi: '这个多少钱一斤',
        targetPinyin: 'Zhège duōshao qián yì jīn',
        blocks: [
          { hanzi: '这个', pinyin: 'zhège' },
          { hanzi: '多少钱', pinyin: 'duōshao qián' },
          { hanzi: '一斤', pinyin: 'yì jīn' }
        ],
        hint: '这个 + 多少钱 + đơn vị'
      },
      {
        id: 'g3-4',
        vietnamesePrompt: 'Bạn là người nước nào?',
        targetHanzi: '你是哪国人',
        targetPinyin: 'Nǐ shì nǎ guó rén',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '哪', pinyin: 'nǎ' },
          { hanzi: '国人', pinyin: 'guó rén' }
        ],
        distractor: { hanzi: '吗', pinyin: 'ma' },
        hint: 'Nước nào dùng 哪国, không thêm 吗 ở cuối!'
      },
      {
        id: 'g3-5',
        vietnamesePrompt: 'Người kia là ai vậy?',
        targetHanzi: '那个人是谁',
        targetPinyin: 'Nàge rén shì shéi',
        blocks: [
          { hanzi: '那个人', pinyin: 'nàge rén' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '谁', pinyin: 'shéi' }
        ],
        distractor: { hanzi: '什么', pinyin: 'shénme' },
        hint: 'Hỏi người dùng 谁 (shéi).'
      },
      {
        id: 'g3-6',
        vietnamesePrompt: 'Nhà vệ sinh ở đâu?',
        targetHanzi: '洗手间在哪儿',
        targetPinyin: 'Xǐshǒujiān zài nǎr',
        blocks: [
          { hanzi: '洗手间', pinyin: 'xǐshǒujiān' },
          { hanzi: '在', pinyin: 'zài' },
          { hanzi: '哪儿', pinyin: 'nǎr' }
        ],
        distractor: { hanzi: '吗', pinyin: 'ma' },
        hint: 'Ở đâu dùng 在哪儿!'
      },
      {
        id: 'g3-7',
        vietnamesePrompt: 'Bạn muốn ăn món gì?',
        targetHanzi: '你想吃什么菜',
        targetPinyin: 'Nǐ xiǎng chī shénme cài',
        blocks: [
          { hanzi: '你想', pinyin: 'nǐ xiǎng' },
          { hanzi: '吃', pinyin: 'chī' },
          { hanzi: '什么菜', pinyin: 'shénme cài' }
        ],
        hint: 'Chủ ngữ + Động từ + 什么 + Danh từ'
      },
      {
        id: 'g3-8',
        vietnamesePrompt: 'Bạn thích uống cà phê không?',
        targetHanzi: '你喜欢喝咖啡吗',
        targetPinyin: 'Nǐ xǐhuan hē kāfēi ma',
        blocks: [
          { hanzi: '你喜欢', pinyin: 'nǐ xǐhuan' },
          { hanzi: '喝咖啡', pinyin: 'hē kāfēi' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        distractor: { hanzi: '谁', pinyin: 'shéi' },
        hint: 'Câu hỏi Có/Không đặt 吗 ở cuối câu.'
      },
      {
        id: 'g3-9',
        vietnamesePrompt: 'Nhà bạn có mấy người?',
        targetHanzi: '你家有几口人',
        targetPinyin: 'Nǐ jiā yǒu jǐ kǒu rén',
        blocks: [
          { hanzi: '你家', pinyin: 'nǐ jiā' },
          { hanzi: '有', pinyin: 'yǒu' },
          { hanzi: '几口人', pinyin: 'jǐ kǒu rén' }
        ],
        hint: 'Hỏi số lượng ít (dưới 10) dùng 几 + lượng từ.'
      },
      {
        id: 'g3-10',
        vietnamesePrompt: 'Số điện thoại của bạn là bao nhiêu?',
        targetHanzi: '你的电话号码是多少',
        targetPinyin: 'Nǐ de diànhuà hàomǎ shì duōshao',
        blocks: [
          { hanzi: '你的', pinyin: 'nǐ de' },
          { hanzi: '电话号码', pinyin: 'diànhuà hàomǎ' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '多少', pinyin: 'duōshao' }
        ],
        hint: 'Hỏi số điện thoại dùng 多少.'
      }
    ]
  },
  {
    id: 4,
    level: 'HSK 1',
    month: 1,
    title: 'Trạng ngữ Thời gian & Địa điểm (Cực quan trọng!)',
    formula: 'Ai + Khi nào + Ở đâu + Làm gì',
    explanation: 'Đây là khung xương của 80% câu tiếng Trung: Thời gian và Nơi chốn (在 + địa điểm) luôn đặt TRƯỚC động từ!',
    vietnameseTrap: 'Tiếng Việt nói "Tôi ăn cơm ở nhà hàng lúc 7 giờ", tiếng Trung PHẢI nói: "Tôi + 7 giờ + ở nhà hàng + ăn cơm"!',
    examples: [
      { hanzi: '我明天上午在公司开会。', pinyin: 'Wǒ míngtiān shàngwǔ zài gōngsī kāihuì.', meaning: 'Sáng mai tôi họp ở công ty.' },
      { hanzi: '他每天晚上在家学中文。', pinyin: 'Tā měitiān wǎnshang zài jiā xué Zhōngwén.', meaning: 'Tối nào anh ấy cũng học tiếng Trung ở nhà.' }
    ],
    exercises: [
      {
        id: 'g4-1',
        vietnamesePrompt: 'Hôm nay tôi học tiếng Trung ở nhà.',
        targetHanzi: '我今天在家学中文',
        targetPinyin: 'Wǒ jīntiān zài jiā xué Zhōngwén',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '今天', pinyin: 'jīntiān' },
          { hanzi: '在家', pinyin: 'zài jiā' },
          { hanzi: '学中文', pinyin: 'xué Zhōngwén' }
        ],
        hint: 'Ai (我) + Khi nào (今天) + Ở đâu (在家) + Làm gì (学中文)'
      },
      {
        id: 'g4-2',
        vietnamesePrompt: 'Ngày mai 3 giờ chiều chúng ta gặp nhau ở quán cà phê.',
        targetHanzi: '我们明天下午三点在咖啡店见面',
        targetPinyin: 'Wǒmen míngtiān xiàwǔ sān diǎn zài kāfēidiàn jiànmiàn',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '明天下午三点', pinyin: 'míngtiān xiàwǔ sān diǎn' },
          { hanzi: '在咖啡店', pinyin: 'zài kāfēidiàn' },
          { hanzi: '见面', pinyin: 'jiànmiàn' }
        ],
        hint: 'Thời gian → Địa điểm (在...) → Động từ (见面)'
      },
      {
        id: 'g4-3',
        vietnamesePrompt: 'Anh ấy làm việc tại Bắc Kinh.',
        targetHanzi: '他在北京工作',
        targetPinyin: 'Tā zài Běijīng gōngzuò',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '在北京', pinyin: 'zài Běijīng' },
          { hanzi: '工作', pinyin: 'gōngzuò' }
        ],
        distractor: { hanzi: '是', pinyin: 'shì' },
        hint: 'Đặt 在北京 trước động từ 工作!'
      },
      {
        id: 'g4-4',
        vietnamesePrompt: 'Sáng mai tôi họp ở công ty.',
        targetHanzi: '我明天上午在公司开会',
        targetPinyin: 'Wǒ míngtiān shàngwǔ zài gōngsī kāihuì',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '明天上午', pinyin: 'míngtiān shàngwǔ' },
          { hanzi: '在公司', pinyin: 'zài gōngsī' },
          { hanzi: '开会', pinyin: 'kāihuì' }
        ],
        hint: 'Ai → Thời gian → Ở đâu → Làm gì'
      },
      {
        id: 'g4-5',
        vietnamesePrompt: 'Tối qua tôi ăn cơm ở nhà bạn.',
        targetHanzi: '我昨天晚上在朋友家吃饭',
        targetPinyin: 'Wǒ zuótiān wǎnshang zài péngyou jiā chīfàn',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '昨天晚上', pinyin: 'zuótiān wǎnshang' },
          { hanzi: '在朋友家', pinyin: 'zài péngyou jiā' },
          { hanzi: '吃饭', pinyin: 'chīfàn' }
        ],
        hint: 'Đặt 昨天晚上 và 在朋友家 trước 吃饭!'
      },
      {
        id: 'g4-6',
        vietnamesePrompt: 'Mẹ tôi đang mua trái cây ở siêu thị.',
        targetHanzi: '我妈妈在超市买水果',
        targetPinyin: 'Wǒ māma zài chāoshì mǎi shuǐguǒ',
        blocks: [
          { hanzi: '我妈妈', pinyin: 'wǒ māma' },
          { hanzi: '在超市', pinyin: 'zài chāoshì' },
          { hanzi: '买水果', pinyin: 'mǎi shuǐguǒ' }
        ],
        distractor: { hanzi: '去', pinyin: 'qù' },
        hint: 'Chủ ngữ + 在 + Địa điểm + Động từ'
      },
      {
        id: 'g4-7',
        vietnamesePrompt: '8 giờ sáng thứ Hai chúng ta đi Thượng Hải.',
        targetHanzi: '我们星期一早上八点去上海',
        targetPinyin: 'Wǒmen xīngqīyī zǎoshang bā diǎn qù Shànghǎi',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '星期一早上', pinyin: 'xīngqīyī zǎoshang' },
          { hanzi: '八点', pinyin: 'bā diǎn' },
          { hanzi: '去上海', pinyin: 'qù Shànghǎi' }
        ],
        hint: 'Thời gian lớn (星期一) trước, thời gian nhỏ (八点) sau!'
      },
      {
        id: 'g4-8',
        vietnamesePrompt: 'Cô ấy đọc sách trong thư viện.',
        targetHanzi: '她在图书馆看书',
        targetPinyin: 'Tā zài túshūguǎn kànshū',
        blocks: [
          { hanzi: '她', pinyin: 'tā' },
          { hanzi: '在图书馆', pinyin: 'zài túshūguǎn' },
          { hanzi: '看书', pinyin: 'kànshū' }
        ],
        distractor: { hanzi: '里', pinyin: 'lǐ' },
        hint: '在图书馆 đặt trước 看书.'
      },
      {
        id: 'g4-9',
        vietnamesePrompt: 'Cuối tuần tôi nghỉ ngơi ở khách sạn.',
        targetHanzi: '我周末在酒店休息',
        targetPinyin: 'Wǒ zhōumò zài jiǔdiàn xiūxi',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '周末', pinyin: 'zhōumò' },
          { hanzi: '在酒店', pinyin: 'zài jiǔdiàn' },
          { hanzi: '休息', pinyin: 'xiūxi' }
        ],
        hint: 'Tôi + cuối tuần + ở khách sạn + nghỉ ngơi.'
      },
      {
        id: 'g4-10',
        vietnamesePrompt: '12 giờ trưa tôi ăn trưa ở căng tin.',
        targetHanzi: '我中午十二点在食堂吃午饭',
        targetPinyin: 'Wǒ zhōngwǔ shí’èr diǎn zài shítáng chī wǔfàn',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '中午十二点', pinyin: 'zhōngwǔ shí’èr diǎn' },
          { hanzi: '在食堂', pinyin: 'zài shítáng' },
          { hanzi: '吃午饭', pinyin: 'chī wǔfàn' }
        ],
        hint: '我 + Thời gian + 在食堂 + 吃午饭'
      }
    ]
  },
  {
    id: 5,
    level: 'HSK 1',
    month: 1,
    title: 'Phân biệt Phủ định 不 vs 没(有)',
    formula: '不 + Thói quen / Hiện tại / Tương lai | 没(有) + Quá khứ / 有',
    explanation: '不 dùng cho tính từ, thói quen, ý muốn hiện tại/tương lai. 没(有) dùng để phủ định hành động ĐÃ XẢY RA trong quá khứ hoặc phủ định chữ 有.',
    vietnameseTrap: 'Không bao giờ nói "不有" (PHẢI nói 没有). Nói "Hôm qua tôi không đi" phải dùng 没去, không dùng 不去!',
    examples: [
      { hanzi: '我不喝咖啡，我喜欢喝茶。', pinyin: 'Wǒ bù hē kāfēi, wǒ xǐhuan hē chá.', meaning: 'Tôi không uống cà phê (thói quen), tôi thích uống trà.' },
      { hanzi: '昨天我没去上班。', pinyin: 'Zuótiān wǒ méi qù shàngbān.', meaning: 'Hôm qua tôi không đi làm (quá khứ).' }
    ],
    exercises: [
      {
        id: 'g5-1',
        vietnamesePrompt: 'Tôi không có thời gian.',
        targetHanzi: '我没有时间',
        targetPinyin: 'Wǒ méiyǒu shíjiān',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '没有', pinyin: 'méiyǒu' },
          { hanzi: '时间', pinyin: 'shíjiān' }
        ],
        distractor: { hanzi: '不有', pinyin: 'bù yǒu' },
        hint: 'Phủ định của 有 luôn là 没有!'
      },
      {
        id: 'g5-2',
        vietnamesePrompt: 'Hôm qua trời không mưa.',
        targetHanzi: '昨天没下雨',
        targetPinyin: 'Zuótiān méi xiàyǔ',
        blocks: [
          { hanzi: '昨天', pinyin: 'zuótiān' },
          { hanzi: '没', pinyin: 'méi' },
          { hanzi: '下雨', pinyin: 'xiàyǔ' }
        ],
        distractor: { hanzi: '不', pinyin: 'bù' },
        hint: 'Hôm qua (quá khứ) phải dùng 没!'
      },
      {
        id: 'g5-3',
        vietnamesePrompt: 'Tôi không ăn đồ cay.',
        targetHanzi: '我不吃辣的菜',
        targetPinyin: 'Wǒ bù chī là de cài',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '不吃', pinyin: 'bù chī' },
          { hanzi: '辣的', pinyin: 'là de' },
          { hanzi: '菜', pinyin: 'cài' }
        ],
        hint: 'Thói quen ăn uống dùng 不.'
      },
      {
        id: 'g5-4',
        vietnamesePrompt: 'Sáng nay anh ấy không đi làm.',
        targetHanzi: '今天早上他没去上班',
        targetPinyin: 'Jīntiān zǎoshang tā méi qù shàngbān',
        blocks: [
          { hanzi: '今天早上', pinyin: 'jīntiān zǎoshang' },
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '没去', pinyin: 'méi qù' },
          { hanzi: '上班', pinyin: 'shàngbān' }
        ],
        distractor: { hanzi: '不去', pinyin: 'bú qù' },
        hint: 'Sáng nay (đã qua) dùng 没去!'
      },
      {
        id: 'g5-5',
        vietnamesePrompt: 'Bây giờ tôi không đói.',
        targetHanzi: '我现在不饿',
        targetPinyin: 'Wǒ xiànzài bú è',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '现在', pinyin: 'xiànzài' },
          { hanzi: '不饿', pinyin: 'bú è' }
        ],
        distractor: { hanzi: '没饿', pinyin: 'méi è' },
        hint: 'Trước tính từ (饿) dùng 不.'
      },
      {
        id: 'g5-6',
        vietnamesePrompt: 'Tuần trước tôi không gặp cô ấy.',
        targetHanzi: '上周我没见到她',
        targetPinyin: 'Shàngzhōu wǒ méi jiàndào tā',
        blocks: [
          { hanzi: '上周', pinyin: 'shàngzhōu' },
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '没见到', pinyin: 'méi jiàndào' },
          { hanzi: '她', pinyin: 'tā' }
        ],
        distractor: { hanzi: '不见', pinyin: 'bú jiàn' },
        hint: 'Quá khứ không làm gì dùng 没!'
      },
      {
        id: 'g5-7',
        vietnamesePrompt: 'Trong nhà không có nước khoáng.',
        targetHanzi: '家里没有矿泉水',
        targetPinyin: 'Jiālǐ méiyǒu kuàngquánshuǐ',
        blocks: [
          { hanzi: '家里', pinyin: 'jiālǐ' },
          { hanzi: '没有', pinyin: 'méiyǒu' },
          { hanzi: '矿泉水', pinyin: 'kuàngquánshuǐ' }
        ],
        distractor: { hanzi: '不有', pinyin: 'bù yǒu' },
        hint: 'Phủ định chữ 有 luôn là 没有!'
      },
      {
        id: 'g5-8',
        vietnamesePrompt: 'Ngày mai tôi không đi Bắc Kinh.',
        targetHanzi: '明天我不去北京',
        targetPinyin: 'Míngtiān wǒ bú qù Běijīng',
        blocks: [
          { hanzi: '明天', pinyin: 'míngtiān' },
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '不去', pinyin: 'bú qù' },
          { hanzi: '北京', pinyin: 'Běijīng' }
        ],
        distractor: { hanzi: '没去', pinyin: 'méi qù' },
        hint: 'Ý định tương lai (ngày mai) dùng 不!'
      },
      {
        id: 'g5-9',
        vietnamesePrompt: 'Tôi không hiểu câu này lắm.',
        targetHanzi: '我不太懂这句话',
        targetPinyin: 'Wǒ bú tài dǒng zhè jù huà',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '不太懂', pinyin: 'bú tài dǒng' },
          { hanzi: '这句话', pinyin: 'zhè jù huà' }
        ],
        distractor: { hanzi: '没太', pinyin: 'méi tài' },
        hint: '不太 + Động từ/Tính từ = không ... lắm'
      },
      {
        id: 'g5-10',
        vietnamesePrompt: 'Tối qua bạn có xem trận bóng không?',
        targetHanzi: '昨晚你没看比赛吗',
        targetPinyin: 'Zuówǎn nǐ méi kàn bǐsài ma',
        blocks: [
          { hanzi: '昨晚', pinyin: 'zuówǎn' },
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '没看', pinyin: 'méi kàn' },
          { hanzi: '比赛吗', pinyin: 'bǐsài ma' }
        ],
        distractor: { hanzi: '不看', pinyin: 'bú kàn' },
        hint: 'Tối qua (quá khứ) dùng 没看!'
      }
    ]
  },
  {
    id: 6,
    level: 'HSK 1',
    month: 1,
    title: 'Động từ năng nguyện: 想 / 要 / 会 / 可以',
    formula: 'Chủ ngữ + 想(muốn) / 要(cần) / 会(biết làm) / 可以(được phép) + Động từ',
    explanation: '想 = mong muốn nhẹ nhàng; 要 = quyết tâm hoặc gọi món; 会 = kỹ năng đã học được; 可以 = xin phép lịch sự.',
    vietnameseTrap: 'Biết thông tin dùng 知道, còn biết kỹ năng (nói tiếng Trung, lái xe, gõ Pinyin) phải dùng 会!',
    examples: [
      { hanzi: '我会用拼音发消息。', pinyin: 'Wǒ huì yòng pīnyīn fā xiāoxi.', meaning: 'Tôi biết dùng Pinyin để nhắn tin.' },
      { hanzi: '请问我可以刷卡吗？', pinyin: 'Qǐngwèn wǒ kěyǐ shuākǎ ma?', meaning: 'Xin hỏi tôi có thể quẹt thẻ không?' }
    ],
    exercises: [
      {
        id: 'g6-1',
        vietnamesePrompt: 'Tôi biết nói một chút tiếng Trung.',
        targetHanzi: '我会说一点中文',
        targetPinyin: 'Wǒ huì shuō yìdiǎn Zhōngwén',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '会说', pinyin: 'huì shuō' },
          { hanzi: '一点', pinyin: 'yìdiǎn' },
          { hanzi: '中文', pinyin: 'Zhōngwén' }
        ],
        distractor: { hanzi: '知道', pinyin: 'zhīdao' },
        hint: 'Kỹ năng nói ngoại ngữ dùng 会.'
      },
      {
        id: 'g6-2',
        vietnamesePrompt: 'Tôi có thể kết bạn WeChat của bạn không?',
        targetHanzi: '我可以加你的微信吗',
        targetPinyin: 'Wǒ kěyǐ jiā nǐ de Wēixìn ma',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '可以', pinyin: 'kěyǐ' },
          { hanzi: '加', pinyin: 'jiā' },
          { hanzi: '你的微信', pinyin: 'nǐ de Wēixìn' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        hint: 'Xin phép lịch sự dùng 可以...吗?'
      },
      {
        id: 'g6-3',
        vietnamesePrompt: 'Tôi muốn uống một ly trà đá.',
        targetHanzi: '我想喝一杯冰茶',
        targetPinyin: 'Wǒ xiǎng hē yì bēi bīngchá',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '想喝', pinyin: 'xiǎng hē' },
          { hanzi: '一杯', pinyin: 'yì bēi' },
          { hanzi: '冰茶', pinyin: 'bīngchá' }
        ],
        hint: '想 + 喝 + lượng từ + đồ uống'
      },
      {
        id: 'g6-4',
        vietnamesePrompt: 'Anh ấy biết lái xe ô tô.',
        targetHanzi: '他会开车',
        targetPinyin: 'Tā huì kāichē',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '会', pinyin: 'huì' },
          { hanzi: '开车', pinyin: 'kāichē' }
        ],
        distractor: { hanzi: '知道', pinyin: 'zhīdao' },
        hint: 'Kỹ năng lái xe dùng 会.'
      },
      {
        id: 'g6-5',
        vietnamesePrompt: 'Xin hỏi tôi có thể ngồi đây không?',
        targetHanzi: '请问我可以坐这儿吗',
        targetPinyin: 'Qǐngwèn wǒ kěyǐ zuò zhèr ma',
        blocks: [
          { hanzi: '请问', pinyin: 'qǐngwèn' },
          { hanzi: '我可以', pinyin: 'wǒ kěyǐ' },
          { hanzi: '坐这儿', pinyin: 'zuò zhèr' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        hint: 'Xin phép lịch sự dùng 可以...吗?'
      },
      {
        id: 'g6-6',
        vietnamesePrompt: 'Tôi cần gọi một bát mì bò.',
        targetHanzi: '我要一碗牛肉面',
        targetPinyin: 'Wǒ yào yì wǎn niúròumiàn',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '要', pinyin: 'yào' },
          { hanzi: '一碗', pinyin: 'yì wǎn' },
          { hanzi: '牛肉面', pinyin: 'niúròumiàn' }
        ],
        hint: 'Gọi món ăn trực tiếp dùng 要.'
      },
      {
        id: 'g6-7',
        vietnamesePrompt: 'Tôi biết viết chữ Hán.',
        targetHanzi: '我会写汉字',
        targetPinyin: 'Wǒ huì xiě Hànzì',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '会', pinyin: 'huì' },
          { hanzi: '写汉字', pinyin: 'xiě Hànzì' }
        ],
        distractor: { hanzi: '可以', pinyin: 'kěyǐ' },
        hint: 'Kỹ năng học được dùng 会.'
      },
      {
        id: 'g6-8',
        vietnamesePrompt: 'Bạn có thể nói chậm một chút không?',
        targetHanzi: '你可以说慢一点吗',
        targetPinyin: 'Nǐ kěyǐ shuō màn yìdiǎn ma',
        blocks: [
          { hanzi: '你可以', pinyin: 'nǐ kěyǐ' },
          { hanzi: '说', pinyin: 'shuō' },
          { hanzi: '慢一点', pinyin: 'màn yìdiǎn' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        hint: 'Nhờ vả lịch sự: 你可以...吗?'
      },
      {
        id: 'g6-9',
        vietnamesePrompt: 'Cuối tuần tôi muốn đi du lịch.',
        targetHanzi: '周末我想去旅游',
        targetPinyin: 'Zhōumò wǒ xiǎng qù lǚyóu',
        blocks: [
          { hanzi: '周末', pinyin: 'zhōumò' },
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '想去', pinyin: 'xiǎng qù' },
          { hanzi: '旅游', pinyin: 'lǚyóu' }
        ],
        hint: 'Mong muốn nhẹ nhàng dùng 想.'
      },
      {
        id: 'g6-10',
        vietnamesePrompt: 'Ngày mai trời có mưa không?',
        targetHanzi: '明天会下雨吗',
        targetPinyin: 'Míngtiān huì xiàyǔ ma',
        blocks: [
          { hanzi: '明天', pinyin: 'míngtiān' },
          { hanzi: '会', pinyin: 'huì' },
          { hanzi: '下雨吗', pinyin: 'xiàyǔ ma' }
        ],
        distractor: { hanzi: '想', pinyin: 'xiǎng' },
        hint: 'Dự đoán khả năng (sẽ mưa) dùng 会.'
      }
    ]
  },
  {
    id: 7,
    level: 'HSK 1',
    month: 1,
    title: 'Hành động đang diễn ra: 正在 / 在…呢',
    formula: 'Chủ ngữ + (正)在 + Động từ + Tân ngữ + (呢)',
    explanation: 'Diễn tả hành động đang xảy ra ngay tại thời điểm nói (tương đương V-ing trong tiếng Anh).',
    vietnameseTrap: 'Phủ định hành động không đang diễn ra phải dùng 没在, KHÔNG dùng 不在!',
    examples: [
      { hanzi: '我正在开会，一会儿回复你。', pinyin: 'Wǒ zhèngzài kāihuì, yíhuìr huífù nǐ.', meaning: 'Tôi đang họp, lát nữa trả lời bạn nhé.' },
      { hanzi: '你在做什么呢？', pinyin: 'Nǐ zài zuò shénme ne?', meaning: 'Bạn đang làm gì thế?' }
    ],
    exercises: [
      {
        id: 'g7-1',
        vietnamesePrompt: 'Tôi đang luyện nói tiếng Trung.',
        targetHanzi: '我正在练习说中文',
        targetPinyin: 'Wǒ zhèngzài liànxí shuō Zhōngwén',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '正在', pinyin: 'zhèngzài' },
          { hanzi: '练习', pinyin: 'liànxí' },
          { hanzi: '说中文', pinyin: 'shuō Zhōngwén' }
        ],
        hint: 'Chủ ngữ + 正在 + Động từ'
      },
      {
        id: 'g7-2',
        vietnamesePrompt: 'Bên ngoài đang mưa đấy.',
        targetHanzi: '外边在下雨呢',
        targetPinyin: 'Wàibian zài xiàyǔ ne',
        blocks: [
          { hanzi: '外边', pinyin: 'wàibian' },
          { hanzi: '在', pinyin: 'zài' },
          { hanzi: '下雨', pinyin: 'xiàyǔ' },
          { hanzi: '呢', pinyin: 'ne' }
        ],
        hint: '在 + Động từ + 呢 ở cuối câu tạo sắc thái tự nhiên.'
      },
      {
        id: 'g7-3',
        vietnamesePrompt: 'Tôi đang trên đường đến rồi.',
        targetHanzi: '我正在路上呢',
        targetPinyin: 'Wǒ zhèngzài lùshang ne',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '正在', pinyin: 'zhèngzài' },
          { hanzi: '路上', pinyin: 'lùshang' },
          { hanzi: '呢', pinyin: 'ne' }
        ],
        hint: 'Câu nhắn tin cực hay dùng khi đang đi tới điểm hẹn!'
      },
      {
        id: 'g7-4',
        vietnamesePrompt: 'Bạn đang làm gì thế?',
        targetHanzi: '你在做什么呢',
        targetPinyin: 'Nǐ zài zuò shénme ne',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '在做', pinyin: 'zài zuò' },
          { hanzi: '什么', pinyin: 'shénme' },
          { hanzi: '呢', pinyin: 'ne' }
        ],
        hint: '在 + Động từ + 什么 + 呢'
      },
      {
        id: 'g7-5',
        vietnamesePrompt: 'Anh ấy đang gọi điện thoại.',
        targetHanzi: '他正在打电话',
        targetPinyin: 'Tā zhèngzài dǎ diànhuà',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '正在', pinyin: 'zhèngzài' },
          { hanzi: '打电话', pinyin: 'dǎ diànhuà' }
        ],
        distractor: { hanzi: '了', pinyin: 'le' },
        hint: 'Đang diễn ra dùng 正在 + V, không thêm 了!'
      },
      {
        id: 'g7-6',
        vietnamesePrompt: 'Bọn họ đang ăn lẩu ở nhà hàng.',
        targetHanzi: '他们在餐厅吃火锅呢',
        targetPinyin: 'Tāmen zài cāntīng chī huǒguō ne',
        blocks: [
          { hanzi: '他们', pinyin: 'tāmen' },
          { hanzi: '在餐厅', pinyin: 'zài cāntīng' },
          { hanzi: '吃火锅', pinyin: 'chī huǒguō' },
          { hanzi: '呢', pinyin: 'ne' }
        ],
        hint: '在 + Địa điểm + Động từ + 呢'
      },
      {
        id: 'g7-7',
        vietnamesePrompt: 'Em trai đang ngủ, đừng nói to.',
        targetHanzi: '弟弟正在睡觉呢',
        targetPinyin: 'Dìdi zhèngzài shuìjiào ne',
        blocks: [
          { hanzi: '弟弟', pinyin: 'dìdi' },
          { hanzi: '正在', pinyin: 'zhèngzài' },
          { hanzi: '睡觉', pinyin: 'shuìjiào' },
          { hanzi: '呢', pinyin: 'ne' }
        ],
        hint: '正在 + 睡觉 + 呢'
      },
      {
        id: 'g7-8',
        vietnamesePrompt: 'Tôi không đang xem tivi, tôi đang đọc sách.',
        targetHanzi: '我没在看电视我在看书',
        targetPinyin: 'Wǒ méi zài kàn diànshì wǒ zài kànshū',
        blocks: [
          { hanzi: '我没在', pinyin: 'wǒ méi zài' },
          { hanzi: '看电视', pinyin: 'kàn diànshì' },
          { hanzi: '我在', pinyin: 'wǒ zài' },
          { hanzi: '看书', pinyin: 'kànshū' }
        ],
        distractor: { hanzi: '不在', pinyin: 'bú zài' },
        hint: 'Phủ định đang làm dùng 没在!'
      },
      {
        id: 'g7-9',
        vietnamesePrompt: 'Mẹ đang nấu cơm trong bếp.',
        targetHanzi: '妈妈在厨房做饭呢',
        targetPinyin: 'Māma zài chúfáng zuòfàn ne',
        blocks: [
          { hanzi: '妈妈', pinyin: 'māma' },
          { hanzi: '在厨房', pinyin: 'zài chúfáng' },
          { hanzi: '做饭呢', pinyin: 'zuòfàn ne' }
        ],
        hint: 'Chủ ngữ + 在 + Nơi chốn + Làm gì + 呢'
      },
      {
        id: 'g7-10',
        vietnamesePrompt: 'Giáo viên đang giảng bài.',
        targetHanzi: '老师正在讲课呢',
        targetPinyin: 'Lǎoshī zhèngzài jiǎngkè ne',
        blocks: [
          { hanzi: '老师', pinyin: 'lǎoshī' },
          { hanzi: '正在', pinyin: 'zhèngzài' },
          { hanzi: '讲课', pinyin: 'jiǎngkè' },
          { hanzi: '呢', pinyin: 'ne' }
        ],
        hint: '正在 + 讲课 + 呢'
      }
    ]
  },
  {
    id: 8,
    level: 'HSK 2',
    month: 2,
    title: 'Hoàn thành & Thay đổi trạng thái với 了',
    formula: 'Động từ + 了 + (Số lượng) + Tân ngữ | Câu + 了 (thay đổi trạng thái)',
    explanation: '了 ngay sau động từ nhấn mạnh hành động đã hoàn thành. 了 ở cuối câu diễn tả tình huống mới thay đổi ("...rồi").',
    vietnameseTrap: 'Khi phủ định quá khứ bằng 没, PHẢI BỎ 了 đi! (Nói 我没买, tuyệt đối không nói 我没买了).',
    examples: [
      { hanzi: '我买了一部新手机。', pinyin: 'Wǒ mǎi le yí bù xīn shǒujī.', meaning: 'Tôi đã mua một chiếc điện thoại mới.' },
      { hanzi: '天冷了，多穿点衣服。', pinyin: 'Tiān lěng le, duō chuān diǎn yīfu.', meaning: 'Trời lạnh rồi, mặc thêm áo nhé.' }
    ],
    exercises: [
      {
        id: 'g8-1',
        vietnamesePrompt: 'Tôi đã đặt xong vé máy bay rồi.',
        targetHanzi: '我订好机票了',
        targetPinyin: 'Wǒ dìnghǎo jīpiào le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '订好', pinyin: 'dìnghǎo' },
          { hanzi: '机票', pinyin: 'jīpiào' },
          { hanzi: '了', pinyin: 'le' }
        ],
        hint: '订好 (đặt xong) + 机票 + 了'
      },
      {
        id: 'g8-2',
        vietnamesePrompt: 'Tôi học tiếng Trung được ba tháng rồi.',
        targetHanzi: '我学了三个月中文了',
        targetPinyin: 'Wǒ xué le sān gè yuè Zhōngwén le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '学了', pinyin: 'xué le' },
          { hanzi: '三个月', pinyin: 'sān gè yuè' },
          { hanzi: '中文了', pinyin: 'Zhōngwén le' }
        ],
        hint: 'Hai chữ 了 diễn tả đã học được 3 tháng và hiện vẫn tiếp tục.'
      },
      {
        id: 'g8-3',
        vietnamesePrompt: 'Đắt quá rồi, bớt chút được không?',
        targetHanzi: '太贵了便宜点吧',
        targetPinyin: 'Tài guì le piányi diǎn ba',
        blocks: [
          { hanzi: '太贵了', pinyin: 'tài guì le' },
          { hanzi: '便宜点', pinyin: 'piányi diǎn' },
          { hanzi: '吧', pinyin: 'ba' }
        ],
        hint: 'Cấu trúc cảm thán 太 + Tính từ + 了'
      },
      {
        id: 'g8-4',
        vietnamesePrompt: 'Tôi đã mua một chiếc áo khoác mới.',
        targetHanzi: '我买了一件新衣服',
        targetPinyin: 'Wǒ mǎi le yí jiàn xīn yīfu',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '买了', pinyin: 'mǎi le' },
          { hanzi: '一件', pinyin: 'yí jiàn' },
          { hanzi: '新衣服', pinyin: 'xīn yīfu' }
        ],
        hint: 'Động từ + 了 + Lượng từ + Tân ngữ'
      },
      {
        id: 'g8-5',
        vietnamesePrompt: 'Trời lạnh rồi, nhớ mặc thêm áo nhé.',
        targetHanzi: '天冷了多穿点衣服',
        targetPinyin: 'Tiān lěng le duō chuān diǎn yīfu',
        blocks: [
          { hanzi: '天冷了', pinyin: 'tiān lěng le' },
          { hanzi: '多穿点', pinyin: 'duō chuān diǎn' },
          { hanzi: '衣服', pinyin: 'yīfu' }
        ],
        hint: 'Thay đổi trạng thái (lạnh rồi) dùng Tính từ + 了'
      },
      {
        id: 'g8-6',
        vietnamesePrompt: 'Hôm qua tôi không mua cà phê.',
        targetHanzi: '昨天我没买咖啡',
        targetPinyin: 'Zuótiān wǒ méi mǎi kāfēi',
        blocks: [
          { hanzi: '昨天', pinyin: 'zuótiān' },
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '没买', pinyin: 'méi mǎi' },
          { hanzi: '咖啡', pinyin: 'kāfēi' }
        ],
        distractor: { hanzi: '了', pinyin: 'le' },
        hint: 'Phủ định bằng 没 tuyệt đối KHÔNG thêm 了!'
      },
      {
        id: 'g8-7',
        vietnamesePrompt: 'Chúng tôi đến sân bay rồi.',
        targetHanzi: '我们到机场了',
        targetPinyin: 'Wǒmen dào jīchǎng le',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '到', pinyin: 'dào' },
          { hanzi: '机场了', pinyin: 'jīchǎng le' }
        ],
        hint: 'Động từ + Địa điểm + 了'
      },
      {
        id: 'g8-8',
        vietnamesePrompt: 'Hết giờ rồi, chúng ta tan làm thôi!',
        targetHanzi: '下班时间到了我们走吧',
        targetPinyin: 'Xiàbān shíjiān dào le wǒmen zǒu ba',
        blocks: [
          { hanzi: '下班时间', pinyin: 'xiàbān shíjiān' },
          { hanzi: '到了', pinyin: 'dào le' },
          { hanzi: '我们走吧', pinyin: 'wǒmen zǒu ba' }
        ],
        hint: '到了 = đến rồi'
      },
      {
        id: 'g8-9',
        vietnamesePrompt: 'Tôi uống hết hai tách trà rồi.',
        targetHanzi: '我喝了两杯茶了',
        targetPinyin: 'Wǒ hē le liǎng bēi chá le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '喝了', pinyin: 'hē le' },
          { hanzi: '两杯茶', pinyin: 'liǎng bēi chá' },
          { hanzi: '了', pinyin: 'le' }
        ],
        hint: 'Động từ + 了 + Số lượng + Tân ngữ + 了'
      },
      {
        id: 'g8-10',
        vietnamesePrompt: 'Bệnh của anh ấy khỏi hẳn rồi.',
        targetHanzi: '他的病已经好了',
        targetPinyin: 'Tā de bìng yǐjīng hǎo le',
        blocks: [
          { hanzi: '他的病', pinyin: 'tā de bìng' },
          { hanzi: '已经', pinyin: 'yǐjīng' },
          { hanzi: '好了', pinyin: 'hǎo le' }
        ],
        hint: '已经 + Tính từ + 了 (đã ... rồi)'
      }
    ]
  },
  {
    id: 9,
    level: 'HSK 2',
    month: 2,
    title: 'Trải nghiệm quá khứ với 过 (Đã từng)',
    formula: 'Chủ ngữ + Động từ + 过 + Tân ngữ | Phủ định: 没 + Động từ + 过',
    explanation: 'Dùng 过 sau động từ để nói đã từng có trải nghiệm nào đó trong đời (khác với 了: khi phủ định bằng 没, vẫn GIỮ LẠI chữ 过!).',
    vietnameseTrap: 'Phủ định 了 thì bỏ 了, nhưng phủ định 过 thì GIỮ 过: 我没去过北京 (Tôi chưa từng đi Bắc Kinh).',
    examples: [
      { hanzi: '我去过两次上海。', pinyin: 'Wǒ qùguò liǎng cì Shànghǎi.', meaning: 'Tôi đã từng đi Thượng Hải hai lần.' },
      { hanzi: '你吃过四川火锅吗？', pinyin: 'Nǐ chīguò Sìchuān huǒguō ma?', meaning: 'Bạn đã từng ăn lẩu Tứ Xuyên chưa?' }
    ],
    exercises: [
      {
        id: 'g9-1',
        vietnamesePrompt: 'Bạn đã từng đi Trung Quốc chưa?',
        targetHanzi: '你去过中国吗',
        targetPinyin: 'Nǐ qùguò Zhōngguó ma',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '去过', pinyin: 'qùguò' },
          { hanzi: '中国', pinyin: 'Zhōngguó' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        hint: 'Động từ + 过 + Địa điểm + 吗'
      },
      {
        id: 'g9-2',
        vietnamesePrompt: 'Tôi chưa từng xem bộ phim này.',
        targetHanzi: '我没看过这部电影',
        targetPinyin: 'Wǒ méi kànguò zhè bù diànyǐng',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '没看过', pinyin: 'méi kànguò' },
          { hanzi: '这部', pinyin: 'zhè bù' },
          { hanzi: '电影', pinyin: 'diànyǐng' }
        ],
        distractor: { hanzi: '不看过', pinyin: 'bú kànguò' },
        hint: 'Phủ định trải nghiệm dùng 没 + V + 过.'
      },
      {
        id: 'g9-3',
        vietnamesePrompt: 'Tôi đã từng ăn vịt quay Bắc Kinh.',
        targetHanzi: '我吃过北京烤鸭',
        targetPinyin: 'Wǒ chīguò Běijīng kǎoyā',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '吃过', pinyin: 'chīguò' },
          { hanzi: '北京烤鸭', pinyin: 'Běijīng kǎoyā' }
        ],
        hint: '我 + 吃过 + Món ăn'
      },
      {
        id: 'g9-4',
        vietnamesePrompt: 'Tôi đã từng đi Thượng Hải hai lần.',
        targetHanzi: '我去过两次上海',
        targetPinyin: 'Wǒ qùguò liǎng cì Shànghǎi',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '去过', pinyin: 'qùguò' },
          { hanzi: '两次', pinyin: 'liǎng cì' },
          { hanzi: '上海', pinyin: 'Shànghǎi' }
        ],
        hint: 'Số lần (两次) đứng giữa 去过 và Địa điểm.'
      },
      {
        id: 'g9-5',
        vietnamesePrompt: 'Bạn đã từng uống trà sữa Trung Quốc chưa?',
        targetHanzi: '你喝过中国奶茶吗',
        targetPinyin: 'Nǐ hēguò Zhōngguó nǎichá ma',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '喝过', pinyin: 'hēguò' },
          { hanzi: '中国奶茶', pinyin: 'Zhōngguó nǎichá' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        hint: 'Động từ + 过 + Tân ngữ + 吗'
      },
      {
        id: 'g9-6',
        vietnamesePrompt: 'Tôi chưa từng ngồi tàu cao tốc.',
        targetHanzi: '我没坐过高铁',
        targetPinyin: 'Wǒ méi zuòguò gāotiě',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '没坐过', pinyin: 'méi zuòguò' },
          { hanzi: '高铁', pinyin: 'gāotiě' }
        ],
        distractor: { hanzi: '没坐', pinyin: 'méi zuò' },
        hint: 'Phủ định trải nghiệm vẫn giữ lại chữ 过!'
      },
      {
        id: 'g9-7',
        vietnamesePrompt: 'Trước đây anh ấy từng học tiếng Việt.',
        targetHanzi: '他以前学过越南语',
        targetPinyin: 'Tā yǐqián xuéguò Yuènányǔ',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '以前', pinyin: 'yǐqián' },
          { hanzi: '学过', pinyin: 'xuéguò' },
          { hanzi: '越南语', pinyin: 'Yuènányǔ' }
        ],
        hint: 'Chủ ngữ + 以前 + Động từ + 过'
      },
      {
        id: 'g9-8',
        vietnamesePrompt: 'Chúng tôi từng gặp mặt một lần rồi.',
        targetHanzi: '我们见过一次面',
        targetPinyin: 'Wǒmen jiànguò yí cì miàn',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '见过', pinyin: 'jiànguò' },
          { hanzi: '一次', pinyin: 'yí cì' },
          { hanzi: '面', pinyin: 'miàn' }
        ],
        hint: '见面 tách ra thành 见过 + số lần + 面.'
      },
      {
        id: 'g9-9',
        vietnamesePrompt: 'Tôi chưa từng đến nhà hàng kia.',
        targetHanzi: '我没去过那家餐厅',
        targetPinyin: 'Wǒ méi qùguò nà jiā cāntīng',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '没去过', pinyin: 'méi qùguò' },
          { hanzi: '那家餐厅', pinyin: 'nà jiā cāntīng' }
        ],
        distractor: { hanzi: '不去过', pinyin: 'bú qùguò' },
        hint: 'Luôn dùng 没 + V + 过.'
      },
      {
        id: 'g9-10',
        vietnamesePrompt: 'Bạn từng nghe bài hát này chưa?',
        targetHanzi: '你听过这首歌吗',
        targetPinyin: 'Nǐ tīngguò zhè shǒu gē ma',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '听过', pinyin: 'tīngguò' },
          { hanzi: '这首歌', pinyin: 'zhè shǒu gē' },
          { hanzi: '吗', pinyin: 'ma' }
        ],
        hint: 'Lượng từ của bài hát (歌) là 首.'
      }
    ]
  },
  {
    id: 10,
    level: 'HSK 2',
    month: 2,
    title: 'Câu so sánh hơn với 比',
    formula: 'A + 比 + B + Tính từ + (一点儿 / 得多 / Cụ thể)',
    explanation: 'Để nói A hơn B, đặt 比 ở giữa A và B, tính từ đặt ở cuối. Phủ định so sánh dùng 没有 (A 没有 B + Tính từ).',
    vietnameseTrap: 'TUYỆT ĐỐI KHÔNG dùng 很 trong câu chữ 比! Sai: 今天比昨天很热 -> Đúng: 今天比昨天热得多 / 热一点儿.',
    examples: [
      { hanzi: '坐地铁比打车快得多。', pinyin: 'Zuò dìtiě bǐ dǎchē kuài de duō.', meaning: 'Đi tàu điện nhanh hơn bắt taxi nhiều.' },
      { hanzi: '这家店比那家店便宜。', pinyin: 'Zhè jiā diàn bǐ nà jiā diàn piányi.', meaning: 'Quán này rẻ hơn quán kia.' }
    ],
    exercises: [
      {
        id: 'g10-1',
        vietnamesePrompt: 'Hôm nay nóng hơn hôm qua.',
        targetHanzi: '今天比昨天热',
        targetPinyin: 'Jīntiān bǐ zuótiān rè',
        blocks: [
          { hanzi: '今天', pinyin: 'jīntiān' },
          { hanzi: '比', pinyin: 'bǐ' },
          { hanzi: '昨天', pinyin: 'zuótiān' },
          { hanzi: '热', pinyin: 'rè' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'Không được thêm 很 trước 热!'
      },
      {
        id: 'g10-2',
        vietnamesePrompt: 'Sức khỏe quan trọng hơn tiền bạc.',
        targetHanzi: '健康比钱更重要',
        targetPinyin: 'Jiànkāng bǐ qián gèng zhòngyào',
        blocks: [
          { hanzi: '健康', pinyin: 'jiànkāng' },
          { hanzi: '比', pinyin: 'bǐ' },
          { hanzi: '钱', pinyin: 'qián' },
          { hanzi: '更重要', pinyin: 'gèng zhòngyào' }
        ],
        hint: 'A + 比 + B + 更 + Tính từ'
      },
      {
        id: 'g10-3',
        vietnamesePrompt: 'Đi tàu điện nhanh hơn đi taxi nhiều.',
        targetHanzi: '坐地铁比打车快得多',
        targetPinyin: 'Zuò dìtiě bǐ dǎchē kuài de duō',
        blocks: [
          { hanzi: '坐地铁', pinyin: 'zuò dìtiě' },
          { hanzi: '比', pinyin: 'bǐ' },
          { hanzi: '打车', pinyin: 'dǎchē' },
          { hanzi: '快得多', pinyin: 'kuài de duō' }
        ],
        hint: '快得多 = nhanh hơn nhiều'
      },
      {
        id: 'g10-4',
        vietnamesePrompt: 'Quán này rẻ hơn quán kia.',
        targetHanzi: '这家店比那家便宜',
        targetPinyin: 'Zhè jiā diàn bǐ nà jiā piányi',
        blocks: [
          { hanzi: '这家店', pinyin: 'zhè jiā diàn' },
          { hanzi: '比', pinyin: 'bǐ' },
          { hanzi: '那家', pinyin: 'nà jiā' },
          { hanzi: '便宜', pinyin: 'piányi' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'A + 比 + B + Tính từ'
      },
      {
        id: 'g10-5',
        vietnamesePrompt: 'Anh trai cao hơn tôi một chút.',
        targetHanzi: '哥哥比我高一点儿',
        targetPinyin: 'Gēge bǐ wǒ gāo yìdiǎnr',
        blocks: [
          { hanzi: '哥哥', pinyin: 'gēge' },
          { hanzi: '比我', pinyin: 'bǐ wǒ' },
          { hanzi: '高', pinyin: 'gāo' },
          { hanzi: '一点儿', pinyin: 'yìdiǎnr' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'Tính từ + 一点儿 = ...hơn một chút'
      },
      {
        id: 'g10-6',
        vietnamesePrompt: 'Tiếng Trung của cô ấy tốt hơn tôi.',
        targetHanzi: '她的中文比我好',
        targetPinyin: 'Tā de Zhōngwén bǐ wǒ hǎo',
        blocks: [
          { hanzi: '她的中文', pinyin: 'tā de Zhōngwén' },
          { hanzi: '比', pinyin: 'bǐ' },
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '好', pinyin: 'hǎo' }
        ],
        distractor: { hanzi: '很好', pinyin: 'hěn hǎo' },
        hint: 'Không thêm 很 trong câu chữ 比!'
      },
      {
        id: 'g10-7',
        vietnamesePrompt: 'Mùa đông năm nay không lạnh bằng năm ngoái.',
        targetHanzi: '今年冬天没有去年冷',
        targetPinyin: 'Jīnniān dōngtiān méiyǒu qùnián lěng',
        blocks: [
          { hanzi: '今年冬天', pinyin: 'jīnniān dōngtiān' },
          { hanzi: '没有', pinyin: 'méiyǒu' },
          { hanzi: '去年', pinyin: 'qùnián' },
          { hanzi: '冷', pinyin: 'lěng' }
        ],
        distractor: { hanzi: '不比', pinyin: 'bù bǐ' },
        hint: 'So sánh không bằng dùng A + 没有 + B + Tính từ.'
      },
      {
        id: 'g10-8',
        vietnamesePrompt: 'Hôm nay tôi đến sớm hơn anh ấy 10 phút.',
        targetHanzi: '我今天比他早十分钟',
        targetPinyin: 'Wǒ jīntiān bǐ tā zǎo shí fēnzhōng',
        blocks: [
          { hanzi: '我今天', pinyin: 'wǒ jīntiān' },
          { hanzi: '比他', pinyin: 'bǐ tā' },
          { hanzi: '早', pinyin: 'zǎo' },
          { hanzi: '十分钟', pinyin: 'shí fēnzhōng' }
        ],
        hint: 'Mức chênh lệch cụ thể (十分钟) đặt cuối câu.'
      },
      {
        id: 'g10-9',
        vietnamesePrompt: 'Máy tính mới chạy nhanh hơn máy cũ nhiều.',
        targetHanzi: '新电脑比旧的快多了',
        targetPinyin: 'Xīn diànnǎo bǐ jiù de kuài duō le',
        blocks: [
          { hanzi: '新电脑', pinyin: 'xīn diànnǎo' },
          { hanzi: '比旧的', pinyin: 'bǐ jiù de' },
          { hanzi: '快多了', pinyin: 'kuài duō le' }
        ],
        hint: 'Tính từ + 多了 = hơn rất nhiều'
      },
      {
        id: 'g10-10',
        vietnamesePrompt: 'Chữ Hán khó viết hơn Pinyin.',
        targetHanzi: '汉字比拼音难写',
        targetPinyin: 'Hànzì bǐ pīnyīn nán xiě',
        blocks: [
          { hanzi: '汉字', pinyin: 'Hànzì' },
          { hanzi: '比', pinyin: 'bǐ' },
          { hanzi: '拼音', pinyin: 'pīnyīn' },
          { hanzi: '难写', pinyin: 'nán xiě' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: 'A + 比 + B + 难写'
      }
    ]
  },
  {
    id: 11,
    level: 'HSK 2',
    month: 2,
    title: 'Bổ ngữ trình độ với 得 (Nói hay, làm nhanh)',
    formula: 'Động từ + 得 + 很 / 非常 + Tính từ',
    explanation: 'Đánh giá mức độ của một hành động (nói trôi chảy, chạy nhanh, ngủ ngon, nấu ăn ngon). Nếu có tân ngữ thì lặp lại động từ.',
    vietnameseTrap: 'Phải có chữ 得 (de) nối giữa động từ và đánh giá: 说得很好 (nói rất tốt), không nói 说很好.',
    examples: [
      { hanzi: '你的中文说得非常流利！', pinyin: 'Nǐ de Zhōngwén shuō de fēicháng liúlì!', meaning: 'Tiếng Trung của bạn nói cực kỳ trôi chảy!' },
      { hanzi: '昨晚我睡得很香。', pinyin: 'Zuówǎn wǒ shuì de hěn xiāng.', meaning: 'Tối qua tôi ngủ rất ngon giấc.' }
    ],
    exercises: [
      {
        id: 'g11-1',
        vietnamesePrompt: 'Bạn nói tiếng Trung rất chuẩn.',
        targetHanzi: '你中文说得很标准',
        targetPinyin: 'Nǐ Zhōngwén shuō de hěn biāozhǔn',
        blocks: [
          { hanzi: '你中文', pinyin: 'nǐ Zhōngwén' },
          { hanzi: '说得', pinyin: 'shuō de' },
          { hanzi: '很标准', pinyin: 'hěn biāozhǔn' }
        ],
        hint: 'Động từ (说) + 得 + 很标准'
      },
      {
        id: 'g11-2',
        vietnamesePrompt: 'Hôm nay bạn đến thật sớm.',
        targetHanzi: '你今天来得真早',
        targetPinyin: 'Nǐ jīntiān lái de zhēn zǎo',
        blocks: [
          { hanzi: '你今天', pinyin: 'nǐ jīntiān' },
          { hanzi: '来得', pinyin: 'lái de' },
          { hanzi: '真早', pinyin: 'zhēn zǎo' }
        ],
        hint: '来 + 得 + 真早'
      },
      {
        id: 'g11-3',
        vietnamesePrompt: 'Cô ấy hát rất hay.',
        targetHanzi: '她唱歌唱得很好听',
        targetPinyin: 'Tā chànggē chàng de hěn hǎotīng',
        blocks: [
          { hanzi: '她唱歌', pinyin: 'tā chànggē' },
          { hanzi: '唱得', pinyin: 'chàng de' },
          { hanzi: '很好听', pinyin: 'hěn hǎotīng' }
        ],
        hint: 'Động từ ly hợp 唱歌 cần lặp lại chữ 唱 trước 得.'
      },
      {
        id: 'g11-4',
        vietnamesePrompt: 'Tối qua tôi ngủ rất ngon giấc.',
        targetHanzi: '昨晚我睡得很香',
        targetPinyin: 'Zuówǎn wǒ shuì de hěn xiāng',
        blocks: [
          { hanzi: '昨晚', pinyin: 'zuówǎn' },
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '睡得', pinyin: 'shuì de' },
          { hanzi: '很香', pinyin: 'hěn xiāng' }
        ],
        hint: '睡 + 得 + 很香'
      },
      {
        id: 'g11-5',
        vietnamesePrompt: 'Anh ấy viết chữ Hán rất đẹp.',
        targetHanzi: '他写汉字写得很好看',
        targetPinyin: 'Tā xiě Hànzì xiě de hěn hǎokàn',
        blocks: [
          { hanzi: '他写汉字', pinyin: 'tā xiě Hànzì' },
          { hanzi: '写得', pinyin: 'xiě de' },
          { hanzi: '很好看', pinyin: 'hěn hǎokàn' }
        ],
        hint: 'Có tân ngữ (汉字) nên lặp lại động từ 写 trước 得.'
      },
      {
        id: 'g11-6',
        vietnamesePrompt: 'Mẹ nấu cơm rất ngon.',
        targetHanzi: '妈妈做饭做得很好吃',
        targetPinyin: 'Māma zuòfàn zuò de hěn hǎochī',
        blocks: [
          { hanzi: '妈妈做饭', pinyin: 'māma zuòfàn' },
          { hanzi: '做得', pinyin: 'zuò de' },
          { hanzi: '很好吃', pinyin: 'hěn hǎochī' }
        ],
        hint: 'Làm cơm (做饭) + 做得 + 很好吃.'
      },
      {
        id: 'g11-7',
        vietnamesePrompt: 'Thầy giáo nói quá nhanh, tôi nghe không hiểu.',
        targetHanzi: '老师说得太快了',
        targetPinyin: 'Lǎoshī shuō de tài kuài le',
        blocks: [
          { hanzi: '老师', pinyin: 'lǎoshī' },
          { hanzi: '说得', pinyin: 'shuō de' },
          { hanzi: '太快了', pinyin: 'tài kuài le' }
        ],
        distractor: { hanzi: '的', pinyin: 'de' },
        hint: 'Phải dùng chữ 得 (nhân đôi) chứ không dùng 的!'
      },
      {
        id: 'g11-8',
        vietnamesePrompt: 'Anh ấy chạy bộ chạy rất nhanh.',
        targetHanzi: '他跑步跑得很快',
        targetPinyin: 'Tā pǎobù pǎo de hěn kuài',
        blocks: [
          { hanzi: '他跑步', pinyin: 'tā pǎobù' },
          { hanzi: '跑得', pinyin: 'pǎo de' },
          { hanzi: '很快', pinyin: 'hěn kuài' }
        ],
        hint: 'Lặp lại 跑 trước 得.'
      },
      {
        id: 'g11-9',
        vietnamesePrompt: 'Bạn gõ chữ nhanh quá!',
        targetHanzi: '你打字打得真快',
        targetPinyin: 'Nǐ dǎzì dǎ de zhēn kuài',
        blocks: [
          { hanzi: '你打字', pinyin: 'nǐ dǎzì' },
          { hanzi: '打得', pinyin: 'dǎ de' },
          { hanzi: '真快', pinyin: 'zhēn kuài' }
        ],
        hint: '打字 + 打得 + 真快'
      },
      {
        id: 'g11-10',
        vietnamesePrompt: 'Hôm nay tôi chơi rất vui.',
        targetHanzi: '今天我玩得很开心',
        targetPinyin: 'Jīntiān wǒ wán de hěn kāixīn',
        blocks: [
          { hanzi: '今天我', pinyin: 'jīntiān wǒ' },
          { hanzi: '玩得', pinyin: 'wán de' },
          { hanzi: '很开心', pinyin: 'hěn kāixīn' }
        ],
        hint: '玩 + 得 + 很开心'
      }
    ]
  },
  {
    id: 12,
    level: 'HSK 2',
    month: 2,
    title: 'Lựa chọn: 还是 (Hỏi) vs 或者 (Trần thuật)',
    formula: 'Câu hỏi: A + 还是 + B？ | Câu kể: A + 或者 + B',
    explanation: 'Cả hai đều có nghĩa "hoặc / hay là", nhưng 还是 dùng trong câu HỎI lựa chọn, còn 或者 dùng trong câu KHẲNG ĐỊNH.',
    vietnameseTrap: 'Đừng dùng 或者 để hỏi "Bạn uống trà hay cà phê?" — PHẢI dùng 还是!',
    examples: [
      { hanzi: '你喝热茶还是冰咖啡？', pinyin: 'Nǐ hē rèchá háishì bīng kāfēi?', meaning: 'Bạn uống trà nóng hay cà phê đá?' },
      { hanzi: '我们可以坐地铁或者打车去。', pinyin: 'Wǒmen kěyǐ zuò dìtiě huòzhě dǎchē qù.', meaning: 'Chúng ta có thể đi tàu điện hoặc bắt taxi.' }
    ],
    exercises: [
      {
        id: 'g12-1',
        vietnamesePrompt: 'Bạn muốn uống trà hay uống cà phê?',
        targetHanzi: '你想喝茶还是喝咖啡',
        targetPinyin: 'Nǐ xiǎng hē chá háishì hē kāfēi',
        blocks: [
          { hanzi: '你想', pinyin: 'nǐ xiǎng' },
          { hanzi: '喝茶', pinyin: 'hē chá' },
          { hanzi: '还是', pinyin: 'háishì' },
          { hanzi: '喝咖啡', pinyin: 'hē kāfēi' }
        ],
        distractor: { hanzi: '或者', pinyin: 'huòzhě' },
        hint: 'Câu hỏi lựa chọn phải dùng 还是!'
      },
      {
        id: 'g12-2',
        vietnamesePrompt: 'Thứ Bảy hoặc Chủ nhật tôi đều rảnh.',
        targetHanzi: '周六或者周日我都有空',
        targetPinyin: 'Zhōuliù huòzhě zhōurì wǒ dōu yǒu kòng',
        blocks: [
          { hanzi: '周六', pinyin: 'zhōuliù' },
          { hanzi: '或者', pinyin: 'huòzhě' },
          { hanzi: '周日', pinyin: 'zhōurì' },
          { hanzi: '我都有空', pinyin: 'wǒ dōu yǒu kòng' }
        ],
        distractor: { hanzi: '还是', pinyin: 'háishì' },
        hint: 'Câu khẳng định dùng 或者.'
      },
      {
        id: 'g12-3',
        vietnamesePrompt: 'Mua vé một chiều hay vé khứ hồi?',
        targetHanzi: '买单程票还是往返票',
        targetPinyin: 'Mǎi dānchéng piào háishì wǎngfǎn piào',
        blocks: [
          { hanzi: '买', pinyin: 'mǎi' },
          { hanzi: '单程票', pinyin: 'dānchéng piào' },
          { hanzi: '还是', pinyin: 'háishì' },
          { hanzi: '往返票', pinyin: 'wǎngfǎn piào' }
        ],
        hint: 'Hỏi lựa chọn: A + 还是 + B'
      },
      {
        id: 'g12-4',
        vietnamesePrompt: 'Chúng ta đi tàu điện hay bắt taxi?',
        targetHanzi: '我们坐地铁还是打车',
        targetPinyin: 'Wǒmen zuò dìtiě háishì dǎchē',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '坐地铁', pinyin: 'zuò dìtiě' },
          { hanzi: '还是', pinyin: 'háishì' },
          { hanzi: '打车', pinyin: 'dǎchē' }
        ],
        distractor: { hanzi: '或者', pinyin: 'huòzhě' },
        hint: 'Câu hỏi dùng 还是!'
      },
      {
        id: 'g12-5',
        vietnamesePrompt: 'Bạn có thể thanh toán bằng WeChat hoặc Alipay.',
        targetHanzi: '你可以用微信或者支付宝',
        targetPinyin: 'Nǐ kěyǐ yòng Wēixìn huòzhě Zhīfùbǎo',
        blocks: [
          { hanzi: '你可以用', pinyin: 'nǐ kěyǐ yòng' },
          { hanzi: '微信', pinyin: 'Wēixìn' },
          { hanzi: '或者', pinyin: 'huòzhě' },
          { hanzi: '支付宝', pinyin: 'Zhīfùbǎo' }
        ],
        distractor: { hanzi: '还是', pinyin: 'háishì' },
        hint: 'Câu trần thuật nêu lựa chọn dùng 或者.'
      },
      {
        id: 'g12-6',
        vietnamesePrompt: 'Bạn thích màu đỏ hay màu xanh lam?',
        targetHanzi: '你喜欢红色还是蓝色',
        targetPinyin: 'Nǐ xǐhuan hóngsè háishì lánsè',
        blocks: [
          { hanzi: '你喜欢', pinyin: 'nǐ xǐhuan' },
          { hanzi: '红色', pinyin: 'hóngsè' },
          { hanzi: '还是', pinyin: 'háishì' },
          { hanzi: '蓝色', pinyin: 'lánsè' }
        ],
        distractor: { hanzi: '或者', pinyin: 'huòzhě' },
        hint: 'Hỏi sở thích giữa 2 lựa chọn dùng 还是.'
      },
      {
        id: 'g12-7',
        vietnamesePrompt: 'Tối nay tôi ăn mì hoặc ăn cơm chiên.',
        targetHanzi: '今晚我吃面条或者炒饭',
        targetPinyin: 'Jīnwǎn wǒ chī miàntiáo huòzhě chǎofàn',
        blocks: [
          { hanzi: '今晚我吃', pinyin: 'jīnwǎn wǒ chī' },
          { hanzi: '面条', pinyin: 'miàntiáo' },
          { hanzi: '或者', pinyin: 'huòzhě' },
          { hanzi: '炒饭', pinyin: 'chǎofàn' }
        ],
        distractor: { hanzi: '还是', pinyin: 'háishì' },
        hint: 'Câu kể bình thường dùng 或者!'
      },
      {
        id: 'g12-8',
        vietnamesePrompt: 'Ngày mai đi buổi sáng hay buổi chiều?',
        targetHanzi: '明天上午去还是下午去',
        targetPinyin: 'Míngtiān shàngwǔ qù háishì xiàwǔ qù',
        blocks: [
          { hanzi: '明天', pinyin: 'míngtiān' },
          { hanzi: '上午去', pinyin: 'shàngwǔ qù' },
          { hanzi: '还是', pinyin: 'háishì' },
          { hanzi: '下午去', pinyin: 'xiàwǔ qù' }
        ],
        hint: 'Hỏi lịch hẹn: 上午去 + 还是 + 下午去.'
      },
      {
        id: 'g12-9',
        vietnamesePrompt: 'Khi rảnh tôi thường nghe nhạc hoặc xem phim.',
        targetHanzi: '有空时我常听歌或者看电影',
        targetPinyin: 'Yǒu kòng shí wǒ cháng tīnggē huòzhě kàn diànyǐng',
        blocks: [
          { hanzi: '有空时', pinyin: 'yǒu kòng shí' },
          { hanzi: '我常听歌', pinyin: 'wǒ cháng tīnggē' },
          { hanzi: '或者', pinyin: 'huòzhě' },
          { hanzi: '看电影', pinyin: 'kàn diànyǐng' }
        ],
        hint: 'Kể thói quen dùng 或者.'
      },
      {
        id: 'g12-10',
        vietnamesePrompt: 'Bạn là người Việt Nam hay người Trung Quốc?',
        targetHanzi: '你是越南人还是中国人',
        targetPinyin: 'Nǐ shì Yuènán rén háishì Zhōngguó rén',
        blocks: [
          { hanzi: '你是', pinyin: 'nǐ shì' },
          { hanzi: '越南人', pinyin: 'Yuènán rén' },
          { hanzi: '还是', pinyin: 'háishì' },
          { hanzi: '中国人', pinyin: 'Zhōngguó rén' }
        ],
        hint: 'Câu hỏi lựa chọn quốc tịch dùng 还是.'
      }
    ]
  },
  {
    id: 13,
    level: 'HSK 2',
    month: 2,
    title: 'Nhấn mạnh thời gian/nơi chốn/cách thức với 是…的',
    formula: 'Chủ ngữ + 是 + [Khi nào / Ở đâu / Bằng cách nào] + Động từ + 的',
    explanation: 'Dùng khi sự việc ĐÃ xảy ra và bạn muốn hỏi hoặc nhấn mạnh chi tiết: đi bằng gì, đến khi nào, mua ở đâu, đi cùng ai.',
    vietnameseTrap: 'Ví dụ hỏi "Bạn đến đây bằng gì?" dùng 你是怎么来的？ sẽ tự nhiên hơn hẳn người mới học.',
    examples: [
      { hanzi: '我是坐高铁来北京的。', pinyin: 'Wǒ shì zuò gāotiě lái Běijīng de.', meaning: 'Tôi đi tàu cao tốc đến Bắc Kinh (nhấn mạnh phương tiện).' },
      { hanzi: '这件衣服是在网上买的。', pinyin: 'Zhè jiàn yīfu shì zài wǎngshang mǎi de.', meaning: 'Chiếc áo này là mua trên mạng đấy.' }
    ],
    exercises: [
      {
        id: 'g13-1',
        vietnamesePrompt: 'Bạn đến đây bằng phương tiện gì vậy?',
        targetHanzi: '你是怎么来的',
        targetPinyin: 'Nǐ shì zěnme lái de',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '怎么', pinyin: 'zěnme' },
          { hanzi: '来的', pinyin: 'lái de' }
        ],
        hint: '是 + 怎么 + Động từ + 的'
      },
      {
        id: 'g13-2',
        vietnamesePrompt: 'Đôi giày này mua ở trên mạng đấy.',
        targetHanzi: '这双鞋是在网上买的',
        targetPinyin: 'Zhè shuāng xié shì zài wǎngshang mǎi de',
        blocks: [
          { hanzi: '这双鞋', pinyin: 'zhè shuāng xié' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '在网上', pinyin: 'zài wǎngshang' },
          { hanzi: '买的', pinyin: 'mǎi de' }
        ],
        hint: 'Nhấn mạnh nơi mua: 是 + 在网上 + 买的'
      },
      {
        id: 'g13-3',
        vietnamesePrompt: 'Chúng tôi quen nhau vào năm ngoái.',
        targetHanzi: '我们是去年认识的',
        targetPinyin: 'Wǒmen shì qùnián rènshi de',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '去年', pinyin: 'qùnián' },
          { hanzi: '认识的', pinyin: 'rènshi de' }
        ],
        hint: 'Nhấn mạnh thời điểm: 是 + 去年 + 认识的'
      },
      {
        id: 'g13-4',
        vietnamesePrompt: 'Tôi đi tàu cao tốc đến Bắc Kinh.',
        targetHanzi: '我是坐高铁来北京的',
        targetPinyin: 'Wǒ shì zuò gāotiě lái Běijīng de',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '是坐高铁', pinyin: 'shì zuò gāotiě' },
          { hanzi: '来北京', pinyin: 'lái Běijīng' },
          { hanzi: '的', pinyin: 'de' }
        ],
        hint: 'Nhấn mạnh phương tiện đã đi: 是 + 坐高铁 + ... + 的.'
      },
      {
        id: 'g13-5',
        vietnamesePrompt: 'Bức ảnh này là tôi chụp ở Thượng Hải đấy.',
        targetHanzi: '这张照片是我在上海拍的',
        targetPinyin: 'Zhè zhāng zhàopiàn shì wǒ zài Shànghǎi pāi de',
        blocks: [
          { hanzi: '这张照片', pinyin: 'zhè zhāng zhàopiàn' },
          { hanzi: '是我', pinyin: 'shì wǒ' },
          { hanzi: '在上海', pinyin: 'zài Shànghǎi' },
          { hanzi: '拍的', pinyin: 'pāi de' }
        ],
        hint: '是 + Người/Nơi chốn + Động từ + 的'
      },
      {
        id: 'g13-6',
        vietnamesePrompt: 'Bạn đến Trung Quốc vào tháng mấy vậy?',
        targetHanzi: '你是几月来中国的',
        targetPinyin: 'Nǐ shì jǐ yuè lái Zhōngguó de',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '是几月', pinyin: 'shì jǐ yuè' },
          { hanzi: '来中国', pinyin: 'lái Zhōngguó' },
          { hanzi: '的', pinyin: 'de' }
        ],
        hint: 'Hỏi thời điểm trong quá khứ dùng 是...的.'
      },
      {
        id: 'g13-7',
        vietnamesePrompt: 'Món ăn này do chính tay mẹ tôi nấu đấy.',
        targetHanzi: '这个菜是我妈妈做的',
        targetPinyin: 'Zhège cài shì wǒ māma zuò de',
        blocks: [
          { hanzi: '这个菜', pinyin: 'zhège cài' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '我妈妈', pinyin: 'wǒ māma' },
          { hanzi: '做的', pinyin: 'zuò de' }
        ],
        hint: 'Nhấn mạnh người thực hiện: 是 + 我妈妈 + 做的.'
      },
      {
        id: 'g13-8',
        vietnamesePrompt: 'Anh ấy đi cùng với bạn đến đây.',
        targetHanzi: '他是跟朋友一起来的',
        targetPinyin: 'Tā shì gēn péngyou yìqǐ lái de',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '是跟朋友', pinyin: 'shì gēn péngyou' },
          { hanzi: '一起', pinyin: 'yìqǐ' },
          { hanzi: '来的', pinyin: 'lái de' }
        ],
        hint: 'Nhấn mạnh đi cùng ai: 是 + 跟... + 来的.'
      },
      {
        id: 'g13-9',
        vietnamesePrompt: 'Chiếc điện thoại này bạn mua ở đâu thế?',
        targetHanzi: '这个手机是在哪儿买的',
        targetPinyin: 'Zhège shǒujī shì zài nǎr mǎi de',
        blocks: [
          { hanzi: '这个手机', pinyin: 'zhège shǒujī' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '在哪儿', pinyin: 'zài nǎr' },
          { hanzi: '买的', pinyin: 'mǎi de' }
        ],
        hint: 'Hỏi địa điểm đã mua: 是 + 在哪儿 + 买的.'
      },
      {
        id: 'g13-10',
        vietnamesePrompt: 'Tôi sáng nay 7 giờ thức dậy đấy.',
        targetHanzi: '我今天早上是七点起床的',
        targetPinyin: 'Wǒ jīntiān zǎoshang shì qī diǎn qǐchuáng de',
        blocks: [
          { hanzi: '我今天早上', pinyin: 'wǒ jīntiān zǎoshang' },
          { hanzi: '是', pinyin: 'shì' },
          { hanzi: '七点', pinyin: 'qī diǎn' },
          { hanzi: '起床的', pinyin: 'qǐchuáng de' }
        ],
        hint: '是 + 七点 + 起床的'
      }
    ]
  },
  {
    id: 14,
    level: 'HSK 3',
    month: 3,
    title: 'Câu chữ 把 (Xử lý đối tượng — Cực hay dùng!)',
    formula: 'Chủ ngữ + 把 + Đối tượng + Động từ + Kết quả/Vị trí',
    explanation: 'Nhấn mạnh tác động làm thay đổi vị trí hoặc trạng thái của một vật/việc cụ thể (gửi file cho ai, đặt đồ ở đâu, bật điều hòa lên...).',
    vietnameseTrap: 'Sau động từ trong câu chữ 把 PHẢI có thành phần kết quả (给/到/好/完/打开...), không đứng trơ một chữ động từ!',
    examples: [
      { hanzi: '请把地址发给我。', pinyin: 'Qǐng bǎ dìzhǐ fā gěi wǒ.', meaning: 'Xin hãy gửi địa chỉ cho tôi.' },
      { hanzi: '热死了，把空调打开吧！', pinyin: 'Rè sǐ le, bǎ kōngtiáo dǎkāi ba!', meaning: 'Nóng chết mất, bật điều hòa lên đi!' }
    ],
    exercises: [
      {
        id: 'g14-1',
        vietnamesePrompt: 'Xin hãy gửi ảnh chụp màn hình cho tôi.',
        targetHanzi: '请把截图发给我',
        targetPinyin: 'Qǐng bǎ jiétú fā gěi wǒ',
        blocks: [
          { hanzi: '请', pinyin: 'qǐng' },
          { hanzi: '把截图', pinyin: 'bǎ jiétú' },
          { hanzi: '发给', pinyin: 'fā gěi' },
          { hanzi: '我', pinyin: 'wǒ' }
        ],
        hint: '请 + 把 + Vật + Động từ + 给 + Ai'
      },
      {
        id: 'g14-2',
        vietnamesePrompt: 'Tôi đã làm xong bài tập rồi.',
        targetHanzi: '我把作业做完了',
        targetPinyin: 'Wǒ bǎ zuòyè zuòwán le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '把作业', pinyin: 'bǎ zuòyè' },
          { hanzi: '做完了', pinyin: 'zuòwán le' }
        ],
        hint: '把 + 作业 + 做完了 (có kết quả 完)'
      },
      {
        id: 'g14-3',
        vietnamesePrompt: 'Hãy để hành lý ở đây nhé.',
        targetHanzi: '请把行李放在这里',
        targetPinyin: 'Qǐng bǎ xíngli fàng zài zhèlǐ',
        blocks: [
          { hanzi: '请', pinyin: 'qǐng' },
          { hanzi: '把行李', pinyin: 'bǎ xíngli' },
          { hanzi: '放在', pinyin: 'fàng zài' },
          { hanzi: '这里', pinyin: 'zhèlǐ' }
        ],
        hint: '把 + Hành lý + 放在 + Vị trí'
      },
      {
        id: 'g14-4',
        vietnamesePrompt: 'Nóng quá, hãy bật điều hòa lên đi!',
        targetHanzi: '请把空调打开吧',
        targetPinyin: 'Qǐng bǎ kōngtiáo dǎkāi ba',
        blocks: [
          { hanzi: '请', pinyin: 'qǐng' },
          { hanzi: '把空调', pinyin: 'bǎ kōngtiáo' },
          { hanzi: '打开', pinyin: 'dǎkāi' },
          { hanzi: '吧', pinyin: 'ba' }
        ],
        hint: '把 + Điều hòa + 打开 (bật lên)'
      },
      {
        id: 'g14-5',
        vietnamesePrompt: 'Xin hãy gửi địa chỉ cho tôi.',
        targetHanzi: '请把地址发给我',
        targetPinyin: 'Qǐng bǎ dìzhǐ fā gěi wǒ',
        blocks: [
          { hanzi: '请', pinyin: 'qǐng' },
          { hanzi: '把地址', pinyin: 'bǎ dìzhǐ' },
          { hanzi: '发给', pinyin: 'fā gěi' },
          { hanzi: '我', pinyin: 'wǒ' }
        ],
        hint: '把 + Địa chỉ + 发给 + Tôi'
      },
      {
        id: 'g14-6',
        vietnamesePrompt: 'Tôi đã uống hết cốc sữa này rồi.',
        targetHanzi: '我把这杯牛奶喝完了',
        targetPinyin: 'Wǒ bǎ zhè bēi niúnǎi hēwán le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '把这杯牛奶', pinyin: 'bǎ zhè bēi niúnǎi' },
          { hanzi: '喝完了', pinyin: 'hēwán le' }
        ],
        distractor: { hanzi: '喝', pinyin: 'hē' },
        hint: 'Phải có bổ ngữ kết quả 完了 sau 喝!'
      },
      {
        id: 'g14-7',
        vietnamesePrompt: 'Khi ra ngoài nhớ đóng cửa lại nhé.',
        targetHanzi: '出去时请把门关上',
        targetPinyin: 'Chūqù shí qǐng bǎ mén guānshàng',
        blocks: [
          { hanzi: '出去时', pinyin: 'chūqù shí' },
          { hanzi: '请把门', pinyin: 'qǐng bǎ mén' },
          { hanzi: '关上', pinyin: 'guānshàng' }
        ],
        hint: '把门 + 关上 (đóng cửa lại)'
      },
      {
        id: 'g14-8',
        vietnamesePrompt: 'Bạn đặt hộ chiếu vào trong túi chưa?',
        targetHanzi: '你把护照放进包里了吗',
        targetPinyin: 'Nǐ bǎ hùzhào fàng jìn bāo lǐ le ma',
        blocks: [
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '把护照', pinyin: 'bǎ hùzhào' },
          { hanzi: '放进包里', pinyin: 'fàng jìn bāo lǐ' },
          { hanzi: '了吗', pinyin: 'le ma' }
        ],
        hint: '把 + Hộ chiếu + 放进 + Túi + 了吗'
      },
      {
        id: 'g14-9',
        vietnamesePrompt: 'Tôi quên mang chìa khóa rồi.',
        targetHanzi: '我把钥匙忘在家了',
        targetPinyin: 'Wǒ bǎ yàoshi wàng zài jiā le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '把钥匙', pinyin: 'bǎ yàoshi' },
          { hanzi: '忘在家', pinyin: 'wàng zài jiā' },
          { hanzi: '了', pinyin: 'le' }
        ],
        hint: 'Quên đồ ở nhà: 把 + Đồ + 忘在家了.'
      },
      {
        id: 'g14-10',
        vietnamesePrompt: 'Phiền bạn dọn dẹp phòng cho sạch nhé.',
        targetHanzi: '请把房间打扫干净',
        targetPinyin: 'Qǐng bǎ fángjiān dǎsǎo gānjìng',
        blocks: [
          { hanzi: '请', pinyin: 'qǐng' },
          { hanzi: '把房间', pinyin: 'bǎ fángjiān' },
          { hanzi: '打扫', pinyin: 'dǎsǎo' },
          { hanzi: '干净', pinyin: 'gānjìng' }
        ],
        hint: '把 + Phòng + Dọn dẹp + Sạch sẽ'
      }
    ]
  },
  {
    id: 15,
    level: 'HSK 3',
    month: 3,
    title: 'Câu bị động với 被',
    formula: 'Đối tượng chịu tác động + 被 + (Người gây ra) + Động từ + Kết quả',
    explanation: 'Diễn đạt việc ai/cái gì bị (hoặc được) tác động. Có thể lược bỏ người gây ra hành động nếu không biết là ai.',
    vietnameseTrap: 'Giống câu chữ 把, động từ sau 被 cần đi kèm kết quả (走/坏/吃掉/拿走...).',
    examples: [
      { hanzi: '我的手机被人拿走了。', pinyin: 'Wǒ de shǒujī bèi rén názǒu le.', meaning: 'Điện thoại của tôi bị người ta lấy mất rồi.' },
      { hanzi: '蛋糕被弟弟吃完了。', pinyin: 'Dàngāo bèi dìdi chīwán le.', meaning: 'Bánh kem bị em trai ăn hết rồi.' }
    ],
    exercises: [
      {
        id: 'g15-1',
        vietnamesePrompt: 'Ví tiền của tôi bị mất trộm rồi.',
        targetHanzi: '我的钱包被偷走了',
        targetPinyin: 'Wǒ de qiánbāo bèi tōuzǒu le',
        blocks: [
          { hanzi: '我的钱包', pinyin: 'wǒ de qiánbāo' },
          { hanzi: '被', pinyin: 'bèi' },
          { hanzi: '偷走了', pinyin: 'tōuzǒu le' }
        ],
        hint: 'Đối tượng + 被 + 偷走了'
      },
      {
        id: 'g15-2',
        vietnamesePrompt: 'Cái cốc bị mèo làm vỡ rồi.',
        targetHanzi: '杯子被猫打破了',
        targetPinyin: 'Bēizi bèi māo dǎpò le',
        blocks: [
          { hanzi: '杯子', pinyin: 'bēizi' },
          { hanzi: '被猫', pinyin: 'bèi māo' },
          { hanzi: '打破了', pinyin: 'dǎpò le' }
        ],
        hint: 'Cốc (杯子) + 被猫 + 打破了'
      },
      {
        id: 'g15-3',
        vietnamesePrompt: 'Chiếc áo đó đã bị người khác mua mất rồi.',
        targetHanzi: '那件衣服被别人买走了',
        targetPinyin: 'Nà jiàn yīfu bèi biérén mǎizǒu le',
        blocks: [
          { hanzi: '那件衣服', pinyin: 'nà jiàn yīfu' },
          { hanzi: '被别人', pinyin: 'bèi biérén' },
          { hanzi: '买走了', pinyin: 'mǎizǒu le' }
        ],
        hint: 'Đối tượng + 被别人 + 买走了'
      },
      {
        id: 'g15-4',
        vietnamesePrompt: 'Bánh kem bị em trai ăn hết rồi.',
        targetHanzi: '蛋糕被弟弟吃完了',
        targetPinyin: 'Dàngāo bèi dìdi chīwán le',
        blocks: [
          { hanzi: '蛋糕', pinyin: 'dàngāo' },
          { hanzi: '被弟弟', pinyin: 'bèi dìdi' },
          { hanzi: '吃完了', pinyin: 'chīwán le' }
        ],
        hint: 'Bánh kem + 被 + Em trai + 吃完了'
      },
      {
        id: 'g15-5',
        vietnamesePrompt: 'Điện thoại của tôi bị ai đó cầm nhầm rồi.',
        targetHanzi: '我的手机被人拿走了',
        targetPinyin: 'Wǒ de shǒujī bèi rén názǒu le',
        blocks: [
          { hanzi: '我的手机', pinyin: 'wǒ de shǒujī' },
          { hanzi: '被人', pinyin: 'bèi rén' },
          { hanzi: '拿走了', pinyin: 'názǒu le' }
        ],
        hint: '我的手机 + 被人 + 拿走了'
      },
      {
        id: 'g15-6',
        vietnamesePrompt: 'Quần áo bị mưa làm ướt hết rồi.',
        targetHanzi: '衣服被雨淋湿了',
        targetPinyin: 'Yīfu bèi yǔ línshī le',
        blocks: [
          { hanzi: '衣服', pinyin: 'yīfu' },
          { hanzi: '被雨', pinyin: 'bèi yǔ' },
          { hanzi: '淋湿了', pinyin: 'línshī le' }
        ],
        hint: '衣服 + 被雨 + 淋湿了 (bị mưa làm ướt)'
      },
      {
        id: 'g15-7',
        vietnamesePrompt: 'Anh ấy được thầy giáo khen ngợi.',
        targetHanzi: '他被老师表扬了',
        targetPinyin: 'Tā bèi lǎoshī biǎoyáng le',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '被老师', pinyin: 'bèi lǎoshī' },
          { hanzi: '表扬了', pinyin: 'biǎoyáng le' }
        ],
        hint: '被 cũng dùng được cho việc tốt (được khen).'
      },
      {
        id: 'g15-8',
        vietnamesePrompt: 'Chỗ ngồi của tôi bị người khác ngồi mất rồi.',
        targetHanzi: '我的座位被人坐了',
        targetPinyin: 'Wǒ de zuòwèi bèi rén zuò le',
        blocks: [
          { hanzi: '我的座位', pinyin: 'wǒ de zuòwèi' },
          { hanzi: '被人', pinyin: 'bèi rén' },
          { hanzi: '坐了', pinyin: 'zuò le' }
        ],
        hint: 'Chỗ ngồi + 被人 + 坐了'
      },
      {
        id: 'g15-9',
        vietnamesePrompt: 'Bức thư đó bị gió thổi bay mất rồi.',
        targetHanzi: '那封信被风吹走了',
        targetPinyin: 'Nà fēng xìn bèi fēng chuīzǒu le',
        blocks: [
          { hanzi: '那封信', pinyin: 'nà fēng xìn' },
          { hanzi: '被风', pinyin: 'bèi fēng' },
          { hanzi: '吹走了', pinyin: 'chuīzǒu le' }
        ],
        hint: '那封信 + 被风 + 吹走了'
      },
      {
        id: 'g15-10',
        vietnamesePrompt: 'Máy tính của tôi bị hỏng rồi.',
        targetHanzi: '我的电脑被弄坏了',
        targetPinyin: 'Wǒ de diànnǎo bèi nònghuài le',
        blocks: [
          { hanzi: '我的电脑', pinyin: 'wǒ de diànnǎo' },
          { hanzi: '被', pinyin: 'bèi' },
          { hanzi: '弄坏了', pinyin: 'nònghuài le' }
        ],
        hint: 'Không rõ ai làm hỏng có thể lược chủ thể sau 被.'
      }
    ]
  },
  {
    id: 16,
    level: 'HSK 3',
    month: 3,
    title: 'Cấu trúc "Vừa… vừa…": 一边…一边…',
    formula: 'Chủ ngữ + 一边 + Hành động 1 + 一边 + Hành động 2',
    explanation: 'Diễn tả hai hành động diễn ra đồng thời cùng lúc (vừa ăn vừa nói chuyện, vừa nghe nhạc vừa học).',
    vietnameseTrap: 'Chủ ngữ đặt TRƯỚC 一边 đầu tiên. Hai hành động phải là hành động có thể làm song song cùng lúc.',
    examples: [
      { hanzi: '我们一边喝茶一边聊天吧。', pinyin: 'Wǒmen yìbiān hē chá yìbiān liáotiān ba.', meaning: 'Mình vừa uống trà vừa trò chuyện nhé.' },
      { hanzi: '他喜欢一边跑步一边听中文。', pinyin: 'Tā xǐhuan yìbiān pǎobù yìbiān tīng Zhōngwén.', meaning: 'Anh ấy thích vừa chạy bộ vừa nghe tiếng Trung.' }
    ],
    exercises: [
      {
        id: 'g16-1',
        vietnamesePrompt: 'Chúng ta vừa ăn cơm vừa nói chuyện nhé.',
        targetHanzi: '我们一边吃饭一边聊天吧',
        targetPinyin: 'Wǒmen yìbiān chīfàn yìbiān liáotiān ba',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '一边吃饭', pinyin: 'yìbiān chīfàn' },
          { hanzi: '一边聊天', pinyin: 'yìbiān liáotiān' },
          { hanzi: '吧', pinyin: 'ba' }
        ],
        hint: 'Chủ ngữ + 一边 V1 + 一边 V2'
      },
      {
        id: 'g16-2',
        vietnamesePrompt: 'Tôi vừa xem phim vừa học tiếng Trung.',
        targetHanzi: '我一边看电影一边学中文',
        targetPinyin: 'Wǒ yìbiān kàn diànyǐng yìbiān xué Zhōngwén',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '一边看电影', pinyin: 'yìbiān kàn diànyǐng' },
          { hanzi: '一边学中文', pinyin: 'yìbiān xué Zhōngwén' }
        ],
        hint: '我 + 一边看电影 + 一边学中文'
      },
      {
        id: 'g16-3',
        vietnamesePrompt: 'Đừng vừa lái xe vừa xem điện thoại!',
        targetHanzi: '别一边开车一边看手机',
        targetPinyin: 'Bié yìbiān kāichē yìbiān kàn shǒujī',
        blocks: [
          { hanzi: '别', pinyin: 'bié' },
          { hanzi: '一边开车', pinyin: 'yìbiān kāichē' },
          { hanzi: '一边看手机', pinyin: 'yìbiān kàn shǒujī' }
        ],
        hint: '别 (đừng) đặt ở đầu câu!'
      },
      {
        id: 'g16-4',
        vietnamesePrompt: 'Anh ấy thích vừa chạy bộ vừa nghe tiếng Trung.',
        targetHanzi: '他喜欢一边跑步一边听中文',
        targetPinyin: 'Tā xǐhuan yìbiān pǎobù yìbiān tīng Zhōngwén',
        blocks: [
          { hanzi: '他喜欢', pinyin: 'tā xǐhuan' },
          { hanzi: '一边跑步', pinyin: 'yìbiān pǎobù' },
          { hanzi: '一边听中文', pinyin: 'yìbiān tīng Zhōngwén' }
        ],
        hint: '他喜欢 + 一边 V1 + 一边 V2'
      },
      {
        id: 'g16-5',
        vietnamesePrompt: 'Chúng tôi vừa uống trà vừa nói chuyện.',
        targetHanzi: '我们一边喝茶一边聊天',
        targetPinyin: 'Wǒmen yìbiān hē chá yìbiān liáotiān',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '一边喝茶', pinyin: 'yìbiān hē chá' },
          { hanzi: '一边聊天', pinyin: 'yìbiān liáotiān' }
        ],
        hint: 'Chủ ngữ đặt trước 一边 đầu tiên!'
      },
      {
        id: 'g16-6',
        vietnamesePrompt: 'Mẹ vừa nấu cơm vừa nghe nhạc.',
        targetHanzi: '妈妈一边做饭一边听音乐',
        targetPinyin: 'Māma yìbiān zuòfàn yìbiān tīng yīnyuè',
        blocks: [
          { hanzi: '妈妈', pinyin: 'māma' },
          { hanzi: '一边做饭', pinyin: 'yìbiān zuòfàn' },
          { hanzi: '一边听音乐', pinyin: 'yìbiān tīng yīnyuè' }
        ],
        hint: '妈妈 + 一边做饭 + 一边听音乐'
      },
      {
        id: 'g16-7',
        vietnamesePrompt: 'Cô ấy vừa cười vừa nói cảm ơn.',
        targetHanzi: '她一边笑一边说谢谢',
        targetPinyin: 'Tā yìbiān xiào yìbiān shuō xièxie',
        blocks: [
          { hanzi: '她', pinyin: 'tā' },
          { hanzi: '一边笑', pinyin: 'yìbiān xiào' },
          { hanzi: '一边说谢谢', pinyin: 'yìbiān shuō xièxie' }
        ],
        hint: 'Hai động tác song song: 一边笑 + 一边说谢谢'
      },
      {
        id: 'g16-8',
        vietnamesePrompt: 'Đừng vừa ăn cơm vừa xem tivi.',
        targetHanzi: '别一边吃饭一边看电视',
        targetPinyin: 'Bié yìbiān chīfàn yìbiān kàn diànshì',
        blocks: [
          { hanzi: '别', pinyin: 'bié' },
          { hanzi: '一边吃饭', pinyin: 'yìbiān chīfàn' },
          { hanzi: '一边看电视', pinyin: 'yìbiān kàn diànshì' }
        ],
        hint: '别 + 一边吃饭 + 一边看电视'
      },
      {
        id: 'g16-9',
        vietnamesePrompt: 'Tôi thường vừa đi dạo vừa ngắm cảnh.',
        targetHanzi: '我常一边散步一边看风景',
        targetPinyin: 'Wǒ cháng yìbiān sànbù yìbiān kàn fēngjǐng',
        blocks: [
          { hanzi: '我常', pinyin: 'wǒ cháng' },
          { hanzi: '一边散步', pinyin: 'yìbiān sànbù' },
          { hanzi: '一边看风景', pinyin: 'yìbiān kàn fēngjǐng' }
        ],
        hint: 'Phó từ 常 đứng trước 一边.'
      },
      {
        id: 'g16-10',
        vietnamesePrompt: 'Chúng ta vừa đi bộ vừa bàn chuyện này nhé.',
        targetHanzi: '我们一边走一边谈这件事吧',
        targetPinyin: 'Wǒmen yìbiān zǒu yìbiān tán zhè jiàn shì ba',
        blocks: [
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '一边走', pinyin: 'yìbiān zǒu' },
          { hanzi: '一边谈这件事', pinyin: 'yìbiān tán zhè jiàn shì' },
          { hanzi: '吧', pinyin: 'ba' }
        ],
        hint: '我们 + 一边走 + 一边谈这件事 + 吧'
      }
    ]
  },
  {
    id: 17,
    level: 'HSK 3',
    month: 3,
    title: 'Cấu trúc "Tuy… nhưng…": 虽然…但是…',
    formula: '虽然 + Vế 1，但是 + Vế 2',
    explanation: 'Liên kết hai vế đối lập nhau. Rất cần thiết để nói chuyện có chiều sâu và giải thích lý do mềm mại.',
    vietnameseTrap: 'Trong tiếng Anh không dùng "Although... but..." chung câu, nhưng tiếng Trung LẠI THƯỜNG DÙNG cả cặp 虽然…但是… cùng lúc!',
    examples: [
      { hanzi: '虽然汉字有点难，但是很有意思。', pinyin: 'Suīrán Hànzì yǒudiǎn nán, dànshì hěn yǒuyìsi.', meaning: 'Tuy chữ Hán hơi khó nhưng rất thú vị.' },
      { hanzi: '这家店虽然远，但是菜特别好吃。', pinyin: 'Zhè jiā diàn suīrán yuǎn, dànshì cài tèbié hǎochī.', meaning: 'Quán này tuy xa nhưng đồ ăn cực ngon.' }
    ],
    exercises: [
      {
        id: 'g17-1',
        vietnamesePrompt: 'Tuy rất mệt nhưng tôi rất vui.',
        targetHanzi: '虽然很累但是我很开心',
        targetPinyin: 'Suīrán hěn lèi dànshì wǒ hěn kāixīn',
        blocks: [
          { hanzi: '虽然', pinyin: 'suīrán' },
          { hanzi: '很累', pinyin: 'hěn lèi' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '我很开心', pinyin: 'wǒ hěn kāixīn' }
        ],
        hint: '虽然 + Vế 1 + 但是 + Vế 2'
      },
      {
        id: 'g17-2',
        vietnamesePrompt: 'Tuy đắt một chút nhưng chất lượng rất tốt.',
        targetHanzi: '虽然有点贵但是质量很好',
        targetPinyin: 'Suīrán yǒudiǎn guì dànshì zhìliàng hěn hǎo',
        blocks: [
          { hanzi: '虽然', pinyin: 'suīrán' },
          { hanzi: '有点贵', pinyin: 'yǒudiǎn guì' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '质量很好', pinyin: 'zhìliàng hěn hǎo' }
        ],
        hint: 'Câu cực hay dùng khi mua hàng!'
      },
      {
        id: 'g17-3',
        vietnamesePrompt: 'Tuy trời mưa nhưng chúng tôi vẫn đi.',
        targetHanzi: '虽然下雨但是我们还是去',
        targetPinyin: 'Suīrán xiàyǔ dànshì wǒmen háishì qù',
        blocks: [
          { hanzi: '虽然下雨', pinyin: 'suīrán xiàyǔ' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '还是去', pinyin: 'háishì qù' }
        ],
        hint: '还是 (vẫn cứ) đi rất hợp với 虽然…但是…'
      },
      {
        id: 'g17-4',
        vietnamesePrompt: 'Tuy chữ Hán hơi khó nhưng rất thú vị.',
        targetHanzi: '虽然汉字有点难但是很有意思',
        targetPinyin: 'Suīrán Hànzì yǒudiǎn nán dànshì hěn yǒuyìsi',
        blocks: [
          { hanzi: '虽然', pinyin: 'suīrán' },
          { hanzi: '汉字有点难', pinyin: 'Hànzì yǒudiǎn nán' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '很有意思', pinyin: 'hěn yǒuyìsi' }
        ],
        hint: 'Dùng đủ cặp 虽然... 但是...'
      },
      {
        id: 'g17-5',
        vietnamesePrompt: 'Quán này tuy xa nhưng đồ ăn rất ngon.',
        targetHanzi: '这家店虽然远但是菜很好吃',
        targetPinyin: 'Zhè jiā diàn suīrán yuǎn dànshì cài hěn hǎochī',
        blocks: [
          { hanzi: '这家店', pinyin: 'zhè jiā diàn' },
          { hanzi: '虽然远', pinyin: 'suīrán yuǎn' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '菜很好吃', pinyin: 'cài hěn hǎochī' }
        ],
        hint: 'Chủ ngữ (这家店) có thể đặt trước 虽然.'
      },
      {
        id: 'g17-6',
        vietnamesePrompt: 'Tuy tôi mới học 3 tháng nhưng biết nói khá nhiều rồi.',
        targetHanzi: '虽然才学了三个月但是会说不少了',
        targetPinyin: 'Suīrán cái xué le sān gè yuè dànshì huì shuō bùshǎo le',
        blocks: [
          { hanzi: '虽然', pinyin: 'suīrán' },
          { hanzi: '才学了三个月', pinyin: 'cái xué le sān gè yuè' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '会说不少了', pinyin: 'huì shuō bùshǎo le' }
        ],
        hint: '虽然 + Thời gian mới học + 但是 + Kết quả'
      },
      {
        id: 'g17-7',
        vietnamesePrompt: 'Tuy công việc rất bận nhưng anh ấy ngày nào cũng tập thể dục.',
        targetHanzi: '虽然工作很忙但是他每天都锻炼',
        targetPinyin: 'Suīrán gōngzuò hěn máng dànshì tā měitiān dōu duànliàn',
        blocks: [
          { hanzi: '虽然工作很忙', pinyin: 'suīrán gōngzuò hěn máng' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '他每天都', pinyin: 'tā měitiān dōu' },
          { hanzi: '锻炼', pinyin: 'duànliàn' }
        ],
        hint: '虽然 + Vế 1 + 但是 + Vế 2'
      },
      {
        id: 'g17-8',
        vietnamesePrompt: 'Tuy hôm nay hơi lạnh nhưng trời nắng rất đẹp.',
        targetHanzi: '虽然今天有点冷但是阳光很好',
        targetPinyin: 'Suīrán jīntiān yǒudiǎn lěng dànshì yángguāng hěn hǎo',
        blocks: [
          { hanzi: '虽然今天', pinyin: 'suīrán jīntiān' },
          { hanzi: '有点冷', pinyin: 'yǒudiǎn lěng' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '阳光很好', pinyin: 'yángguāng hěn hǎo' }
        ],
        hint: 'Cấu trúc đối lập hai vế thời tiết.'
      },
      {
        id: 'g17-9',
        vietnamesePrompt: 'Tuy căn phòng không lớn nhưng rất sạch sẽ.',
        targetHanzi: '虽然房间不大但是很干净',
        targetPinyin: 'Suīrán fángjiān bú dà dànshì hěn gānjìng',
        blocks: [
          { hanzi: '虽然', pinyin: 'suīrán' },
          { hanzi: '房间不大', pinyin: 'fángjiān bú dà' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '很干净', pinyin: 'hěn gānjìng' }
        ],
        hint: '虽然 + 房间不大 + 但是 + 很干净'
      },
      {
        id: 'g17-10',
        vietnamesePrompt: 'Tuy đường rất xa nhưng chúng tôi đi rất nhanh.',
        targetHanzi: '虽然路很远但是我们走得很快',
        targetPinyin: 'Suīrán lù hěn yuǎn dànshì wǒmen zǒu de hěn kuài',
        blocks: [
          { hanzi: '虽然路很远', pinyin: 'suīrán lù hěn yuǎn' },
          { hanzi: '但是', pinyin: 'dànshì' },
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '走得很快', pinyin: 'zǒu de hěn kuài' }
        ],
        hint: 'Kết hợp 虽然…但是… và 走得很快.'
      }
    ]
  },
  {
    id: 18,
    level: 'HSK 3',
    month: 3,
    title: 'Cấu trúc "Vì… nên…": 因为…所以…',
    formula: '因为 + Nguyên nhân，所以 + Kết quả',
    explanation: 'Trình bày lý do và hệ quả rõ ràng trong công việc lẫn đời sống.',
    vietnameseTrap: 'Giống cặp 虽然…但是…, tiếng Trung dùng đầy đủ cả 因为 và 所以 trong cùng một câu là hoàn toàn chuẩn!',
    examples: [
      { hanzi: '因为今天堵车，所以我迟到了。', pinyin: 'Yīnwèi jīntiān dǔchē, suǒyǐ wǒ chídào le.', meaning: 'Vì hôm nay tắc đường nên tôi đến muộn.' },
      { hanzi: '因为每天练习，所以我进步很快。', pinyin: 'Yīnwèi měitiān liànxí, suǒyǐ wǒ jìnbù hěn kuài.', meaning: 'Vì luyện tập mỗi ngày nên tôi tiến bộ rất nhanh.' }
    ],
    exercises: [
      {
        id: 'g18-1',
        vietnamesePrompt: 'Vì trời mưa nên tôi bắt taxi về nhà.',
        targetHanzi: '因为下雨所以我打车回家',
        targetPinyin: 'Yīnwèi xiàyǔ suǒyǐ wǒ dǎchē huíjiā',
        blocks: [
          { hanzi: '因为下雨', pinyin: 'yīnwèi xiàyǔ' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '我打车', pinyin: 'wǒ dǎchē' },
          { hanzi: '回家', pinyin: 'huíjiā' }
        ],
        hint: '因为 + Nguyên nhân + 所以 + Kết quả'
      },
      {
        id: 'g18-2',
        vietnamesePrompt: 'Vì anh ấy rất nhiệt tình nên ai cũng thích anh ấy.',
        targetHanzi: '因为他很热情所以大家都喜欢他',
        targetPinyin: 'Yīnwèi tā hěn rèqíng suǒyǐ dàjiā dōu xǐhuan tā',
        blocks: [
          { hanzi: '因为他很热情', pinyin: 'yīnwèi tā hěn rèqíng' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '大家都', pinyin: 'dàjiā dōu' },
          { hanzi: '喜欢他', pinyin: 'xǐhuan tā' }
        ],
        hint: '因为 + 他很热情 + 所以 + 大家都喜欢他'
      },
      {
        id: 'g18-3',
        vietnamesePrompt: 'Vì bị ốm nên hôm nay tôi xin nghỉ phép.',
        targetHanzi: '因为生病所以今天我请假了',
        targetPinyin: 'Yīnwèi shēngbìng suǒyǐ jīntiān wǒ qǐngjià le',
        blocks: [
          { hanzi: '因为生病', pinyin: 'yīnwèi shēngbìng' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '今天我', pinyin: 'jīntiān wǒ' },
          { hanzi: '请假了', pinyin: 'qǐngjià le' }
        ],
        hint: 'Câu nhắn tin xin nghỉ phép cực thực tế!'
      },
      {
        id: 'g18-4',
        vietnamesePrompt: 'Vì hôm nay tắc đường nên tôi đến muộn.',
        targetHanzi: '因为今天堵车所以我迟到了',
        targetPinyin: 'Yīnwèi jīntiān dǔchē suǒyǐ wǒ chídào le',
        blocks: [
          { hanzi: '因为今天', pinyin: 'yīnwèi jīntiān' },
          { hanzi: '堵车', pinyin: 'dǔchē' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '我迟到了', pinyin: 'wǒ chídào le' }
        ],
        hint: '因为 + Nguyên nhân + 所以 + Kết quả'
      },
      {
        id: 'g18-5',
        vietnamesePrompt: 'Vì ngày mai có bài thi nên tối nay tôi phải ôn tập.',
        targetHanzi: '因为明天考试所以今晚我要复习',
        targetPinyin: 'Yīnwèi míngtiān kǎoshì suǒyǐ jīnwǎn wǒ yào fùxí',
        blocks: [
          { hanzi: '因为明天考试', pinyin: 'yīnwèi míngtiān kǎoshì' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '今晚我', pinyin: 'jīnwǎn wǒ' },
          { hanzi: '要复习', pinyin: 'yào fùxí' }
        ],
        hint: '因为 + 明天考试 + 所以 + 今晚我要复习'
      },
      {
        id: 'g18-6',
        vietnamesePrompt: 'Vì món này quá cay nên tôi không ăn được.',
        targetHanzi: '因为太辣了所以我吃不了',
        targetPinyin: 'Yīnwèi tài là le suǒyǐ wǒ chī bù liǎo',
        blocks: [
          { hanzi: '因为', pinyin: 'yīnwèi' },
          { hanzi: '太辣了', pinyin: 'tài là le' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '我吃不了', pinyin: 'wǒ chī bù liǎo' }
        ],
        hint: '吃不了 = không ăn nổi'
      },
      {
        id: 'g18-7',
        vietnamesePrompt: 'Vì luyện tập mỗi ngày nên tôi tiến bộ rất nhanh.',
        targetHanzi: '因为每天练习所以我进步很快',
        targetPinyin: 'Yīnwèi měitiān liànxí suǒyǐ wǒ jìnbù hěn kuài',
        blocks: [
          { hanzi: '因为每天练习', pinyin: 'yīnwèi měitiān liànxí' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '我进步', pinyin: 'wǒ jìnbù' },
          { hanzi: '很快', pinyin: 'hěn kuài' }
        ],
        hint: '因为 + Nguyên nhân + 所以 + Kết quả'
      },
      {
        id: 'g18-8',
        vietnamesePrompt: 'Vì vé đã bán hết rồi nên chúng ta đổi ngày khác nhé.',
        targetHanzi: '因为票卖完了所以我们改天吧',
        targetPinyin: 'Yīnwèi piào màiwán le suǒyǐ wǒmen gǎitiān ba',
        blocks: [
          { hanzi: '因为票卖完了', pinyin: 'yīnwèi piào màiwán le' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '我们改天', pinyin: 'wǒmen gǎitiān' },
          { hanzi: '吧', pinyin: 'ba' }
        ],
        hint: '改天 = đổi sang hôm khác'
      },
      {
        id: 'g18-9',
        vietnamesePrompt: 'Vì giá rẻ lại đẹp nên tôi mua hai cái.',
        targetHanzi: '因为便宜又好看所以我买了两个',
        targetPinyin: 'Yīnwèi piányi yòu hǎokàn suǒyǐ wǒ mǎi le liǎng gè',
        blocks: [
          { hanzi: '因为便宜又好看', pinyin: 'yīnwèi piányi yòu hǎokàn' },
          { hanzi: '所以', pinyin: 'suǒyǐ' },
          { hanzi: '我买了', pinyin: 'wǒ mǎi le' },
          { hanzi: '两个', pinyin: 'liǎng gè' }
        ],
        hint: '因为 + A又B + 所以 + Kết quả'
      },
      {
        id: 'g18-10',
        vietnamesePrompt: 'Vì quá mệt nên tối qua tôi ngủ rất sớm.',
        targetHanzi: '因为太累了所以昨晚我睡得很早',
        targetPinyin: 'Yīnwèi tài lèi le suǒyǐ zuówǎn wǒ shuì de hěn zǎo',
        blocks: [
          { hanzi: '因为太累了', pinyin: 'yīnwèi tài lèi le' },
          { hanzi: '所以昨晚', pinyin: 'suǒyǐ zuówǎn' },
          { hanzi: '我睡得', pinyin: 'wǒ shuì de' },
          { hanzi: '很早', pinyin: 'hěn zǎo' }
        ],
        hint: '因为 + 太累了 + 所以 + 昨晚我睡得很早'
      }
    ]
  },
  {
    id: 19,
    level: 'HSK 3',
    month: 3,
    title: 'Điều kiện: 如果…就… & Chỉ cần: 只要…就…',
    formula: '如果 / 只要 + Điều kiện，Chủ ngữ + 就 + Kết quả',
    explanation: '如果…就… = Nếu... thì...; 只要…就… = Chỉ cần... là... Lưu ý chữ 就 luôn đứng SAU chủ ngữ vế 2!',
    vietnameseTrap: 'Sai: 如果你有空，就我们吃饭 -> Đúng: 如果你有空，我们就一起吃饭 (Chủ ngữ 我们 đứng TRƯỚC 就!).',
    examples: [
      { hanzi: '如果有问题，就随时给我发微信。', pinyin: 'Rúguǒ yǒu wèntí, jiù suíshí gěi wǒ fā Wēixìn.', meaning: 'Nếu có vấn đề gì thì cứ nhắn WeChat cho tôi bất cứ lúc nào.' },
      { hanzi: '只要坚持三个月，你就能流利交流。', pinyin: 'Zhǐyào jiānchí sān gè yuè, nǐ jiù néng liúlì jiāoliú.', meaning: 'Chỉ cần kiên trì 3 tháng là bạn có thể giao tiếp trôi chảy.' }
    ],
    exercises: [
      {
        id: 'g19-1',
        vietnamesePrompt: 'Nếu ngày mai không mưa thì chúng ta đi leo núi.',
        targetHanzi: '如果明天不下雨我们就去爬山',
        targetPinyin: 'Rúguǒ míngtiān bú xiàyǔ wǒmen jiù qù páshān',
        blocks: [
          { hanzi: '如果', pinyin: 'rúguǒ' },
          { hanzi: '明天不下雨', pinyin: 'míngtiān bú xiàyǔ' },
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '就去爬山', pinyin: 'jiù qù páshān' }
        ],
        hint: 'Nhớ đặt 我们 trước 就!'
      },
      {
        id: 'g19-2',
        vietnamesePrompt: 'Chỉ cần nỗ lực là bạn nhất định sẽ thành công.',
        targetHanzi: '只要努力你就会成功',
        targetPinyin: 'Zhǐyào nǔlì nǐ jiù huì chénggōng',
        blocks: [
          { hanzi: '只要努力', pinyin: 'zhǐyào nǔlì' },
          { hanzi: '你', pinyin: 'nǐ' },
          { hanzi: '就会', pinyin: 'jiù huì' },
          { hanzi: '成功', pinyin: 'chénggōng' }
        ],
        hint: '只要 + Điều kiện + Chủ ngữ + 就会 + Kết quả'
      },
      {
        id: 'g19-3',
        vietnamesePrompt: 'Nếu size không vừa thì có thể đổi hàng.',
        targetHanzi: '如果尺码不合适就可以换货',
        targetPinyin: 'Rúguǒ chǐmǎ bù héshì jiù kěyǐ huànhuò',
        blocks: [
          { hanzi: '如果', pinyin: 'rúguǒ' },
          { hanzi: '尺码不合适', pinyin: 'chǐmǎ bù héshì' },
          { hanzi: '就可以', pinyin: 'jiù kěyǐ' },
          { hanzi: '换货', pinyin: 'huànhuò' }
        ],
        hint: '如果 + 尺码不合适 + 就可以 + 换货'
      },
      {
        id: 'g19-4',
        vietnamesePrompt: 'Nếu bạn có thời gian rảnh thì chúng ta cùng đi ăn cơm.',
        targetHanzi: '如果你有空我们就一起吃饭',
        targetPinyin: 'Rúguǒ nǐ yǒu kòng wǒmen jiù yìqǐ chīfàn',
        blocks: [
          { hanzi: '如果你有空', pinyin: 'rúguǒ nǐ yǒu kòng' },
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '就一起', pinyin: 'jiù yìqǐ' },
          { hanzi: '吃饭', pinyin: 'chīfàn' }
        ],
        hint: 'Chủ ngữ vế 2 (我们) đứng trước 就!'
      },
      {
        id: 'g19-5',
        vietnamesePrompt: 'Nếu có vấn đề gì thì cứ gọi điện cho tôi.',
        targetHanzi: '如果有问题就给我打电话',
        targetPinyin: 'Rúguǒ yǒu wèntí jiù gěi wǒ dǎ diànhuà',
        blocks: [
          { hanzi: '如果有问题', pinyin: 'rúguǒ yǒu wèntí' },
          { hanzi: '就', pinyin: 'jiù' },
          { hanzi: '给我', pinyin: 'gěi wǒ' },
          { hanzi: '打电话', pinyin: 'dǎ diànhuà' }
        ],
        hint: 'Nếu có vấn đề → 就 + Gọi cho tôi'
      },
      {
        id: 'g19-6',
        vietnamesePrompt: 'Chỉ cần kiên trì 3 tháng là bạn có thể nói trôi chảy.',
        targetHanzi: '只要坚持三个月你就能流利说',
        targetPinyin: 'Zhǐyào jiānchí sān gè yuè nǐ jiù néng liúlì shuō',
        blocks: [
          { hanzi: '只要坚持', pinyin: 'zhǐyào jiānchí' },
          { hanzi: '三个月', pinyin: 'sān gè yuè' },
          { hanzi: '你就能', pinyin: 'nǐ jiù néng' },
          { hanzi: '流利说', pinyin: 'liúlì shuō' }
        ],
        hint: '只要 + Điều kiện + Chủ ngữ + 就 + Kết quả'
      },
      {
        id: 'g19-7',
        vietnamesePrompt: 'Nếu ngày mai trời không lạnh thì tôi mặc váy.',
        targetHanzi: '如果明天不冷我就穿裙子',
        targetPinyin: 'Rúguǒ míngtiān bù lěng wǒ jiù chuān qúnzi',
        blocks: [
          { hanzi: '如果', pinyin: 'rúguǒ' },
          { hanzi: '明天不冷', pinyin: 'míngtiān bù lěng' },
          { hanzi: '我就', pinyin: 'wǒ jiù' },
          { hanzi: '穿裙子', pinyin: 'chuān qúnzi' }
        ],
        hint: 'Chú ý 我 đứng trước 就!'
      },
      {
        id: 'g19-8',
        vietnamesePrompt: 'Chỉ cần bạn thích là chúng ta mua luôn.',
        targetHanzi: '只要你喜欢我们就买',
        targetPinyin: 'Zhǐyào nǐ xǐhuan wǒmen jiù mǎi',
        blocks: [
          { hanzi: '只要', pinyin: 'zhǐyào' },
          { hanzi: '你喜欢', pinyin: 'nǐ xǐhuan' },
          { hanzi: '我们', pinyin: 'wǒmen' },
          { hanzi: '就买', pinyin: 'jiù mǎi' }
        ],
        hint: '只要 + 你喜欢 + 我们 + 就买'
      },
      {
        id: 'g19-9',
        vietnamesePrompt: 'Nếu bạn không thích ăn cay thì nói trước với nhân viên.',
        targetHanzi: '如果你不吃辣就提前说一声',
        targetPinyin: 'Rúguǒ nǐ bù chī là jiù tíqián shuō yì shēng',
        blocks: [
          { hanzi: '如果你不吃辣', pinyin: 'rúguǒ nǐ bù chī là' },
          { hanzi: '就提前', pinyin: 'jiù tíqián' },
          { hanzi: '说一声', pinyin: 'shuō yì shēng' }
        ],
        hint: '提前说一声 = nói trước một tiếng'
      },
      {
        id: 'g19-10',
        vietnamesePrompt: 'Chỉ cần có Wi-Fi là tôi có thể làm việc.',
        targetHanzi: '只要有网络我就可以工作',
        targetPinyin: 'Zhǐyào yǒu wǎngluò wǒ jiù kěyǐ gōngzuò',
        blocks: [
          { hanzi: '只要', pinyin: 'zhǐyào' },
          { hanzi: '有网络', pinyin: 'yǒu wǎngluò' },
          { hanzi: '我就可以', pinyin: 'wǒ jiù kěyǐ' },
          { hanzi: '工作', pinyin: 'gōngzuò' }
        ],
        hint: '只要 + Điều kiện + Chủ ngữ + 就可以 + Hành động'
      }
    ]
  },
  {
    id: 20,
    level: 'HSK 3',
    month: 3,
    title: 'Tiến triển: 越来越… & Tức thì: 一…就…',
    formula: 'Chủ ngữ + 越来越 + Tính từ | Chủ ngữ + 一 + V1 + 就 + V2',
    explanation: '越来越 = càng ngày càng... (khắc họa sự tiến bộ/thay đổi). 一…就… = hễ / vừa mới làm V1 là lập tức V2.',
    vietnameseTrap: 'Không thêm 很 sau 越来越! Sai: 越来越很好 -> Đúng: 越来越好.',
    examples: [
      { hanzi: '你的发音越来越标准了！', pinyin: 'Nǐ de fāyīn yuèláiyuè biāozhǔn le!', meaning: 'Phát âm của bạn ngày càng chuẩn rồi!' },
      { hanzi: '我一下班就回家做饭。', pinyin: 'Wǒ yí xiàbān jiù huíjiā zuòfàn.', meaning: 'Tôi vừa tan làm là về nhà nấu cơm ngay.' }
    ],
    exercises: [
      {
        id: 'g20-1',
        vietnamesePrompt: 'Tiếng Trung của bạn ngày càng giỏi rồi!',
        targetHanzi: '你的中文越来越好了',
        targetPinyin: 'Nǐ de Zhōngwén yuèláiyuè hǎo le',
        blocks: [
          { hanzi: '你的中文', pinyin: 'nǐ de Zhōngwén' },
          { hanzi: '越来越', pinyin: 'yuèláiyuè' },
          { hanzi: '好了', pinyin: 'hǎo le' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: '越来越 + Tính từ + 了 (không dùng 很)'
      },
      {
        id: 'g20-2',
        vietnamesePrompt: 'Tôi vừa về đến nhà là đi tắm ngay.',
        targetHanzi: '我一到家就去洗澡',
        targetPinyin: 'Wǒ yí dàojiā jiù qù xǐzǎo',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '一到家', pinyin: 'yí dàojiā' },
          { hanzi: '就去', pinyin: 'jiù qù' },
          { hanzi: '洗澡', pinyin: 'xǐzǎo' }
        ],
        hint: 'Chủ ngữ + 一 V1 + 就 V2'
      },
      {
        id: 'g20-3',
        vietnamesePrompt: 'Thời tiết ngày càng lạnh rồi.',
        targetHanzi: '天气越来越冷了',
        targetPinyin: 'Tiānqì yuèláiyuè lěng le',
        blocks: [
          { hanzi: '天气', pinyin: 'tiānqì' },
          { hanzi: '越来越', pinyin: 'yuèláiyuè' },
          { hanzi: '冷了', pinyin: 'lěng le' }
        ],
        hint: '天气 + 越来越 + 冷了'
      },
      {
        id: 'g20-4',
        vietnamesePrompt: 'Phát âm của bạn ngày càng chuẩn rồi.',
        targetHanzi: '你的发音越来越标准了',
        targetPinyin: 'Nǐ de fāyīn yuèláiyuè biāozhǔn le',
        blocks: [
          { hanzi: '你的发音', pinyin: 'nǐ de fāyīn' },
          { hanzi: '越来越', pinyin: 'yuèláiyuè' },
          { hanzi: '标准了', pinyin: 'biāozhǔn le' }
        ],
        distractor: { hanzi: '很', pinyin: 'hěn' },
        hint: '越来越 + Tính từ + 了 (không kèm 很)'
      },
      {
        id: 'g20-5',
        vietnamesePrompt: 'Tôi vừa tan làm là về nhà ngay.',
        targetHanzi: '我一下班就回家',
        targetPinyin: 'Wǒ yí xiàbān jiù huíjiā',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '一下班', pinyin: 'yí xiàbān' },
          { hanzi: '就', pinyin: 'jiù' },
          { hanzi: '回家', pinyin: 'huíjiā' }
        ],
        hint: 'Chủ ngữ + 一 + V1 + 就 + V2'
      },
      {
        id: 'g20-6',
        vietnamesePrompt: 'Giá nhà ở thành phố lớn ngày càng đắt.',
        targetHanzi: '大城市的房价越来越贵了',
        targetPinyin: 'Dà chéngshì de fángjià yuèláiyuè guì le',
        blocks: [
          { hanzi: '大城市的房价', pinyin: 'dà chéngshì de fángjià' },
          { hanzi: '越来越', pinyin: 'yuèláiyuè' },
          { hanzi: '贵了', pinyin: 'guì le' }
        ],
        distractor: { hanzi: '太', pinyin: 'tài' },
        hint: '越来越 + Tính từ + 了'
      },
      {
        id: 'g20-7',
        vietnamesePrompt: 'Cậu ấy vừa nhìn thấy mẹ là khóc òa lên.',
        targetHanzi: '他一看到妈妈就哭了',
        targetPinyin: 'Tā yí kàndào māma jiù kū le',
        blocks: [
          { hanzi: '他', pinyin: 'tā' },
          { hanzi: '一看到妈妈', pinyin: 'yí kàndào māma' },
          { hanzi: '就哭了', pinyin: 'jiù kū le' }
        ],
        hint: 'Vừa nhìn thấy (一看到) → Lập tức (就)'
      },
      {
        id: 'g20-8',
        vietnamesePrompt: 'Tôi càng ngày càng thích học tiếng Trung.',
        targetHanzi: '我越来越喜欢学中文了',
        targetPinyin: 'Wǒ yuèláiyuè xǐhuan xué Zhōngwén le',
        blocks: [
          { hanzi: '我', pinyin: 'wǒ' },
          { hanzi: '越来越', pinyin: 'yuèláiyuè' },
          { hanzi: '喜欢学中文', pinyin: 'xǐhuan xué Zhōngwén' },
          { hanzi: '了', pinyin: 'le' }
        ],
        hint: '越来越 cũng dùng được với động từ tâm lý (喜欢)!'
      },
      {
        id: 'g20-9',
        vietnamesePrompt: 'Tôi hễ uống cà phê buổi tối là không ngủ được.',
        targetHanzi: '我晚上一喝咖啡就睡不着',
        targetPinyin: 'Wǒ wǎnshang yì hē kāfēi jiù shuìbuzháo',
        blocks: [
          { hanzi: '我晚上', pinyin: 'wǒ wǎnshang' },
          { hanzi: '一喝咖啡', pinyin: 'yì hē kāfēi' },
          { hanzi: '就睡不着', pinyin: 'jiù shuìbuzháo' }
        ],
        hint: '一喝咖啡 + 就睡不着!'
      },
      {
        id: 'g20-10',
        vietnamesePrompt: 'Cuộc sống của chúng tôi ngày càng tốt đẹp hơn.',
        targetHanzi: '我们的生活越来越好了',
        targetPinyin: 'Wǒmen de shēnghuó yuèláiyuè hǎo le',
        blocks: [
          { hanzi: '我们的生活', pinyin: 'wǒmen de shēnghuó' },
          { hanzi: '越来越', pinyin: 'yuèláiyuè' },
          { hanzi: '好了', pinyin: 'hǎo le' }
        ],
        hint: '我们的生活 + 越来越 + 好了'
      }
    ]
  }
];
