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
        id: 3 + '-1',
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
      }
    ]
  }
];
