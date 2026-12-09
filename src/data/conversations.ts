import { LEVEL_0_CONVERSATION } from './topicBankExtra';

export interface DialogueTurn {
  id: number;
  speaker: 'A' | 'B';
  speakerName: string;
  avatar: string;
  hanzi: string;
  pinyin: string;
  hanViet: string;
  vietnamese: string;
}

export interface LearningLevel {
  id: number;
  levelNumber: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string; // Tailwind color theme
  xpReward: number;
  description: string;
  dialogue: DialogueTurn[];
  keyVocab: { hanzi: string; pinyin: string; meaning: string }[];
}

const RAW_CONVERSATION_LEVELS: LearningLevel[] = [
  {
    id: 1,
    levelNumber: 1,
    title: "Chào hỏi & Làm quen",
    subtitle: "Bài học vỡ lòng căn bản nhất",
    icon: "👋",
    color: "from-emerald-500 to-teal-600",
    xpReward: 50,
    description: "Học cách chào hỏi lịch sự, hỏi thăm sức khỏe và cảm ơn người khác.",
    keyVocab: [
      { hanzi: "你好", pinyin: "Nǐ hǎo", meaning: "Xin chào" },
      { hanzi: "你好吗", pinyin: "Nǐ hǎo ma", meaning: "Bạn khỏe không?" },
      { hanzi: "谢谢", pinyin: "Xièxie", meaning: "Cảm ơn" },
      { hanzi: "再见", pinyin: "Zàijiàn", meaning: "Tạm biệt" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'A',
        speakerName: 'Lý Hoa',
        avatar: '👩🏻',
        hanzi: '你好！',
        pinyin: 'Nǐ hǎo!',
        hanViet: 'Nhĩ hảo!',
        vietnamese: 'Xin chào bạn!'
      },
      {
        id: 2,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '你好！',
        pinyin: 'Nǐ hǎo!',
        hanViet: 'Nhĩ hảo!',
        vietnamese: 'Chào bạn!'
      },
      {
        id: 3,
        speaker: 'A',
        speakerName: 'Lý Hoa',
        avatar: '👩🏻',
        hanzi: '你好吗？',
        pinyin: 'Nǐ hǎo ma?',
        hanViet: 'Nhĩ hảo ma?',
        vietnamese: 'Bạn có khỏe không?'
      },
      {
        id: 4,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我很好，谢谢！你呢？',
        pinyin: 'Wǒ hěn hǎo, xièxie! Nǐ ne?',
        hanViet: 'Ngã hấn hảo, tạ tạ! Nhĩ ni?',
        vietnamese: 'Tôi rất khỏe, cảm ơn bạn! Còn bạn?'
      },
      {
        id: 5,
        speaker: 'A',
        speakerName: 'Lý Hoa',
        avatar: '👩🏻',
        hanzi: '我也很好。再见！',
        pinyin: 'Wǒ yě hěn hǎo. Zàijiàn!',
        hanViet: 'Ngã dã hấn hảo. Tái kiến!',
        vietnamese: 'Tôi cũng rất khỏe. Tạm biệt nhé!'
      }
    ]
  },
  {
    id: 2,
    levelNumber: 2,
    title: "Giới thiệu Tên & Quốc tịch",
    subtitle: "Tôi là người Việt Nam",
    icon: "🌏",
    color: "from-blue-500 to-indigo-600",
    xpReward: 60,
    description: "Hỏi và trả lời về họ tên, bạn đến từ quốc gia nào.",
    keyVocab: [
      { hanzi: "叫", pinyin: "Jiào", meaning: "Tên là, gọi là" },
      { hanzi: "名字", pinyin: "Míngzi", meaning: "Tên gọi" },
      { hanzi: "越南人", pinyin: "Yuènán rén", meaning: "Người Việt Nam" },
      { hanzi: "中国人", pinyin: "Zhōngguó rén", meaning: "Người Trung Quốc" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'A',
        speakerName: 'Vương Vĩ',
        avatar: '👨🏻',
        hanzi: '请问，你叫什么名字？',
        pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
        hanViet: 'Thỉnh vấn, nhĩ khiếu thập ma danh tự?',
        vietnamese: 'Xin hỏi, bạn tên là gì vậy?'
      },
      {
        id: 2,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我叫李明。你呢？',
        pinyin: 'Wǒ jiào Lǐ Míng. Nǐ ne?',
        hanViet: 'Ngã khiếu Lý Minh. Nhĩ ni?',
        vietnamese: 'Tôi tên là Lý Minh. Còn bạn?'
      },
      {
        id: 3,
        speaker: 'A',
        speakerName: 'Vương Vĩ',
        avatar: '👨🏻',
        hanzi: '我叫王伟。你是哪国人？',
        pinyin: 'Wǒ jiào Wáng Wěi. Nǐ shì nǎ guó rén?',
        hanViet: 'Ngã khiếu Vương Vĩ. Nhĩ thị na quốc nhân?',
        vietnamese: 'Tôi tên là Vương Vĩ. Bạn là người nước nào?'
      },
      {
        id: 4,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我是越南人。你也是学生吗？',
        pinyin: 'Wǒ shì Yuènán rén. Nǐ yě shì xuésheng ma?',
        hanViet: 'Ngã thị Việt Nam nhân. Nhĩ dã thị học sinh ma?',
        vietnamese: 'Tôi là người Việt Nam. Bạn cũng là học sinh à?'
      },
      {
        id: 5,
        speaker: 'A',
        speakerName: 'Vương Vĩ',
        avatar: '👨🏻',
        hanzi: '是的，很高兴认识你！',
        pinyin: 'Shì de, hěn gāoxìng rènshi nǐ!',
        hanViet: 'Thị đích, hấn cao hứng nhận thức nhĩ!',
        vietnamese: 'Đúng vậy, rất vui được làm quen với bạn!'
      }
    ]
  },
  {
    id: 3,
    levelNumber: 3,
    title: "Đi ăn quán & Gọi món",
    subtitle: "Muốn ăn gì, muốn uống gì?",
    icon: "🍜",
    color: "from-amber-500 to-orange-600",
    xpReward: 70,
    description: "Giao tiếp với bồi bàn, gọi đồ ăn, gọi trà và nước ngọt.",
    keyVocab: [
      { hanzi: "服务员", pinyin: "Fúwùyuán", meaning: "Bồi bàn, phục vụ" },
      { hanzi: "想吃", pinyin: "Xiǎng chī", meaning: "Muốn ăn" },
      { hanzi: "米饭", pinyin: "Mǐfàn", meaning: "Cơm trắng" },
      { hanzi: "水", pinyin: "Shuǐ", meaning: "Nước uống" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'A',
        speakerName: 'Phục vụ quán',
        avatar: '👨🏻‍🍳',
        hanzi: '服务员来了！你想吃什么？',
        pinyin: 'Fúwùyuán lái le! Nǐ xiǎng chī shénme?',
        hanViet: 'Phục vụ viên lai liễu! Nhĩ tưởng ngật thập ma?',
        vietnamese: 'Phục vụ đây ạ! Bạn muốn ăn món gì?'
      },
      {
        id: 2,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我想吃牛肉和米饭。',
        pinyin: 'Wǒ xiǎng chī niúròu hé mǐfàn.',
        hanViet: 'Ngã tưởng ngật ngưu nhục hòa mễ phạn.',
        vietnamese: 'Tôi muốn ăn thịt bò và cơm trắng.'
      },
      {
        id: 3,
        speaker: 'A',
        speakerName: 'Phục vụ quán',
        avatar: '👨🏻‍🍳',
        hanzi: '好的，你想喝什么？',
        pinyin: 'Hǎo de, nǐ xiǎng hē shénme?',
        hanViet: 'Hảo đích, nhĩ tưởng hát thập ma?',
        vietnamese: 'Vâng ạ, bạn muốn uống đồ uống gì?'
      },
      {
        id: 4,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '请给我一杯茶，谢谢。',
        pinyin: 'Qǐng gěi wǒ yì bēi chá, xièxie.',
        hanViet: 'Thỉnh cấp ngã nhất bôi trà, tạ tạ.',
        vietnamese: 'Xin cho tôi một cốc trà, cảm ơn nhé.'
      }
    ]
  },
  {
    id: 4,
    levelNumber: 4,
    title: "Đi chợ & Hỏi giá tiền",
    subtitle: "Bao nhiêu tiền một cân?",
    icon: "🛍️",
    color: "from-rose-500 to-pink-600",
    xpReward: 80,
    description: "Hỏi giá, mặc cả đắt rẻ và thanh toán tiền.",
    keyVocab: [
      { hanzi: "多少钱", pinyin: "Duōshao qián", meaning: "Bao nhiêu tiền?" },
      { hanzi: "太贵了", pinyin: "Tài guì le", meaning: "Đắt quá rồi!" },
      { hanzi: "便宜", pinyin: "Piányi", meaning: "Rẻ, bớt giá" },
      { hanzi: "块", pinyin: "Kuài", meaning: "Đồng (Tệ)" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '老板，这个苹果多少钱一斤？',
        pinyin: 'Lǎobǎn, zhège píngguǒ duōshao qián yì jīn?',
        hanViet: 'Lão bản, giá cá bình quả đa thiểu tiền nhất cân?',
        vietnamese: 'Ông chủ ơi, táo này bao nhiêu tiền một cân vậy?'
      },
      {
        id: 2,
        speaker: 'A',
        speakerName: 'Chủ tiệm',
        avatar: '🧔🏻',
        hanzi: '五块钱一斤，很甜的！',
        pinyin: 'Wǔ kuài qián yì jīn, hěn tián de!',
        hanViet: 'Ngũ khối tiền nhất cân, hấn điềm đích!',
        vietnamese: '5 tệ một cân, ngọt lắm đấy!'
      },
      {
        id: 3,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '太贵了！四块可以吗？',
        pinyin: 'Tài guì le! Sì kuài kěyǐ ma?',
        hanViet: 'Thái quý liễu! Tứ khối khả dĩ ma?',
        vietnamese: 'Đắt quá! 4 tệ được không ông chủ?'
      },
      {
        id: 4,
        speaker: 'A',
        speakerName: 'Chủ tiệm',
        avatar: '🧔🏻',
        hanzi: '行吧，买两斤给你。',
        pinyin: 'Xíng ba, mǎi liǎng jīn gěi nǐ.',
        hanViet: 'Hành ba, mãi lưỡng cân cấp nhĩ.',
        vietnamese: 'Được rồi, mua hai cân thì bán cho bạn nhé.'
      }
    ]
  },
  {
    id: 5,
    levelNumber: 5,
    title: "Hỏi đường & Đi Taxi",
    subtitle: "Đi thẳng rồi rẽ phải",
    icon: "🚕",
    color: "from-purple-500 to-violet-600",
    xpReward: 100,
    description: "Hỏi đường người đi đường, chỉ dẫn phương hướng đi lại.",
    keyVocab: [
      { hanzi: "怎么走", pinyin: "Zěnme zǒu", meaning: "Đi như thế nào?" },
      { hanzi: "一直走", pinyin: "Yìzhí zǒu", meaning: "Đi thẳng" },
      { hanzi: "向右拐", pinyin: "Xiàng yòu guǎi", meaning: "Rẽ phải" },
      { hanzi: "远", pinyin: "Yuǎn", meaning: "Xa" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '请问，去故宫怎么走？',
        pinyin: 'Qǐngwèn, qù Gùgōng zěnme zǒu?',
        hanViet: 'Thỉnh vấn, khứ Cố Cung chẩm ma tẩu?',
        vietnamese: 'Xin hỏi, muốn đi đến Cố Cung thì đi như thế nào?'
      },
      {
        id: 2,
        speaker: 'A',
        speakerName: 'Người đi đường',
        avatar: '🚶🏻‍♂️',
        hanzi: '一直向前走，然后向右拐。',
        pinyin: 'Yìzhí xiàng qián zǒu, ránhòu xiàng yòu guǎi.',
        hanViet: 'Nhất trực hướng tiền tẩu, nhiên hậu hướng hữu quải.',
        vietnamese: 'Đi thẳng về phía trước, sau đó rẽ sang bên phải.'
      },
      {
        id: 3,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '离这里远不远？',
        pinyin: 'Lí zhèlǐ yuǎn bù yuǎn?',
        hanViet: 'Ly giá lý viễn bất viễn?',
        vietnamese: 'Có cách đây xa không ạ?'
      },
      {
        id: 4,
        speaker: 'A',
        speakerName: 'Người đi đường',
        avatar: '🚶🏻‍♂️',
        hanzi: '不远，走五分钟就到了。',
        pinyin: 'Bù yuǎn, zǒu wǔ fēnzhōng jiù dào le.',
        hanViet: 'Bất viễn, tẩu ngũ phân chung tựu đáo liễu.',
        vietnamese: 'Không xa đâu, đi bộ 5 phút là tới nơi rồi.'
      }
    ]
  },
  {
    id: 6,
    levelNumber: 6,
    title: "Đặt phòng & Khách sạn",
    subtitle: "Du lịch, nhận phòng & trả phòng",
    icon: "🏨",
    color: "from-blue-500 to-indigo-600",
    xpReward: 60,
    description: "Học cách hỏi phòng trống, giá phòng một đêm, đặt cọc và nhận thẻ phòng.",
    keyVocab: [
      { hanzi: "酒店", pinyin: "Jiǔdiàn", meaning: "Khách sạn" },
      { hanzi: "预订", pinyin: "Yùdìng", meaning: "Đặt trước" },
      { hanzi: "房间", pinyin: "Fángjiān", meaning: "Căn phòng" },
      { hanzi: "护照", pinyin: "Hùzhào", meaning: "Hộ chiếu" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'B',
        speakerName: 'Bạn (Khách du lịch)',
        avatar: '🙋🏻‍♂️',
        hanzi: '你好，我有预订房间。',
        pinyin: 'Nǐ hǎo, wǒ yǒu yùdìng fángjiān.',
        hanViet: 'Nhĩ hảo, ngã hữu dự đính phòng gian.',
        vietnamese: 'Xin chào, tôi có đặt phòng trước rồi.'
      },
      {
        id: 2,
        speaker: 'A',
        speakerName: 'Lễ tân khách sạn',
        avatar: '👩🏻‍💼',
        hanzi: '请给我看一下您的护照。',
        pinyin: 'Qǐng gěi wǒ kàn yíxià nín de hùzhào.',
        hanViet: 'Thỉnh cấp ngã khán nhất hạ nâm đích hộ chiếu.',
        vietnamese: 'Xin vui lòng cho tôi xem hộ chiếu của bạn một chút.'
      },
      {
        id: 3,
        speaker: 'B',
        speakerName: 'Bạn (Khách du lịch)',
        avatar: '🙋🏻‍♂️',
        hanzi: '这是我的护照。包含早餐吗？',
        pinyin: 'Zhè shì wǒ de hùzhào. Bāohán zǎocān ma?',
        hanViet: 'Giá thị ngã đích hộ chiếu. Bao hàm tảo xan ma?',
        vietnamese: 'Đây là hộ chiếu của tôi. Có bao gồm bữa sáng không?'
      },
      {
        id: 4,
        speaker: 'A',
        speakerName: 'Lễ tân khách sạn',
        avatar: '👩🏻‍💼',
        hanzi: '有的，早餐在二楼，这是房卡。',
        pinyin: 'Yǒu de, zǎocān zài èr lóu, zhè shì fángkǎ.',
        hanViet: 'Hữu đích, tảo xan tại nhị lâu, giá thị phòng tạp.',
        vietnamese: 'Có ạ, ăn sáng ở tầng 2, đây là thẻ từ phòng của bạn.'
      }
    ]
  },
  {
    id: 7,
    levelNumber: 7,
    title: "Khám bệnh & Hiệu thuốc",
    subtitle: "Sức khỏe, triệu chứng & mua thuốc",
    icon: "💊",
    color: "from-rose-500 to-pink-600",
    xpReward: 60,
    description: "Mô tả triệu chứng đau đầu, sốt, mua thuốc cảm sốt tại hiệu thuốc.",
    keyVocab: [
      { hanzi: "生病", pinyin: "Shēngbìng", meaning: "Bị ốm, bị bệnh" },
      { hanzi: "头疼", pinyin: "Tóuténg", meaning: "Đau đầu" },
      { hanzi: "发烧", pinyin: "Fāshāo", meaning: "Bị sốt" },
      { hanzi: "吃药", pinyin: "Chī yào", meaning: "Uống thuốc" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'A',
        speakerName: 'Bác sĩ / Dược sĩ',
        avatar: '👨🏻‍⚕️',
        hanzi: '你哪里不舒服？',
        pinyin: 'Nǐ nǎlǐ bù shūfu?',
        hanViet: 'Nhĩ nả lý bất thư phục?',
        vietnamese: 'Bạn cảm thấy không khỏe ở chỗ nào?'
      },
      {
        id: 2,
        speaker: 'B',
        speakerName: 'Bạn (Bệnh nhân)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我头疼，还有点儿发烧。',
        pinyin: 'Wǒ tóuténg, hái yǒudiǎnr fāshāo.',
        hanViet: 'Ngã đầu thống, hoàn hữu điểm nhi phát thiêu.',
        vietnamese: 'Tôi bị đau đầu, và còn hơi bị sốt nữa.'
      },
      {
        id: 3,
        speaker: 'A',
        speakerName: 'Bác sĩ / Dược sĩ',
        avatar: '👨🏻‍⚕️',
        hanzi: '这个药一天吃三次，每次两片。',
        pinyin: 'Zhège yào yì tiān chī sān cì, měi cì liǎng piàn.',
        hanViet: 'Giá cá dược nhất thiên ngật tam thứ, mỗi thứ lưỡng phiến.',
        vietnamese: 'Thuốc này mỗi ngày uống 3 lần, mỗi lần 2 viên.'
      },
      {
        id: 4,
        speaker: 'B',
        speakerName: 'Bạn (Bệnh nhân)',
        avatar: '🙋🏻‍♂️',
        hanzi: '好的，多谢医生！',
        pinyin: 'Hǎo de, duōxiè yīshēng!',
        hanViet: 'Hảo đích, đa tạ y sinh!',
        vietnamese: 'Vâng tôi hiểu rồi, cảm ơn bác sĩ nhiều!'
      }
    ]
  },
  {
    id: 8,
    levelNumber: 8,
    title: "Công việc & Văn phòng",
    subtitle: "Phỏng vấn & Giao tiếp công sở",
    icon: "💼",
    color: "from-cyan-500 to-blue-600",
    xpReward: 70,
    description: "Giao tiếp trong công việc, họp hành, gửi tài liệu báo cáo và email.",
    keyVocab: [
      { hanzi: "工作", pinyin: "Gōngzuò", meaning: "Làm việc, công việc" },
      { hanzi: "开会", pinyin: "Kāihuì", meaning: "Họp hành" },
      { hanzi: "准备", pinyin: "Zhǔnbèi", meaning: "Chuẩn bị" },
      { hanzi: "经理", pinyin: "Jīnglǐ", meaning: "Giám đốc / Quản lý" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'A',
        speakerName: 'Trưởng phòng Vương',
        avatar: '👨🏻‍💼',
        hanzi: '下午两点我们有一个重要会议。',
        pinyin: 'Xiàwǔ liǎng diǎn wǒmen yǒu yí gè zhòngyào huìyì.',
        hanViet: 'Hạ ngọ lưỡng điểm ngã môn hữu nhất cá trọng yếu hội nghị.',
        vietnamese: 'Chiều 2 giờ chúng ta có một cuộc họp quan trọng.'
      },
      {
        id: 2,
        speaker: 'B',
        speakerName: 'Bạn (Nhân viên)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我已经准备好汇报文件了。',
        pinyin: 'Wǒ yǐjīng zhǔnbèi hǎo huìbào wénjiàn le.',
        hanViet: 'Ngã dĩ kinh chuẩn bị hảo hội báo văn kiện liễu.',
        vietnamese: 'Tôi đã chuẩn bị xong xuôi tài liệu báo cáo rồi ạ.'
      },
      {
        id: 3,
        speaker: 'A',
        speakerName: 'Trưởng phòng Vương',
        avatar: '👨🏻‍💼',
        hanzi: '很好，顺便发一份到我的邮箱。',
        pinyin: 'Hěn hǎo, shùnbiàn fā yí fèn dào wǒ de yóuxiāng.',
        hanViet: 'Hẩn hảo, thuận tiện phát nhất phần đáo ngã đích bưu tương.',
        vietnamese: 'Rất tốt, tiện thể gửi một bản vào hòm thư điện tử của tôi nhé.'
      },
      {
        id: 4,
        speaker: 'B',
        speakerName: 'Bạn (Nhân viên)',
        avatar: '🙋🏻‍♂️',
        hanzi: '好的，王经理，我马上发！',
        pinyin: 'Hǎo de, Wáng jīnglǐ, wǒ mǎshàng fā!',
        hanViet: 'Hảo đích, Vương kinh lý, ngã mã thượng phát!',
        vietnamese: 'Vâng thưa Giám đốc Vương, tôi gửi ngay bây giờ ạ!'
      }
    ]
  },
  {
    id: 9,
    levelNumber: 9,
    title: "Hẹn hò & Sở thích",
    subtitle: "Kết bạn, cà phê & cuối tuần",
    icon: "☕",
    color: "from-amber-500 to-orange-600",
    xpReward: 70,
    description: "Hỏi thăm sở thích, mời bạn bè đi uống cà phê, trà sữa, xem phim cuối tuần.",
    keyVocab: [
      { hanzi: "周末", pinyin: "Zhōumò", meaning: "Cuối tuần" },
      { hanzi: "咖啡", pinyin: "Kāfēi", meaning: "Cà phê" },
      { hanzi: "电影", pinyin: "Diànyǐng", meaning: "Phim ảnh" },
      { hanzi: "打算", pinyin: "Dǎsuàn", meaning: "Dự định" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'A',
        speakerName: 'Tiểu Vũ',
        avatar: '👱🏻‍♀️',
        hanzi: '周末你打算做什么？',
        pinyin: 'Zhōumò nǐ dǎsuàn zuò shénme?',
        hanViet: 'Chu mạt nhĩ đả toán tác thập ma?',
        vietnamese: 'Cuối tuần này bạn dự định làm gì?'
      },
      {
        id: 2,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '我打算去喝咖啡，你有空吗？',
        pinyin: 'Wǒ dǎsuàn qù hē kāfēi, nǐ yǒu kòng ma?',
        hanViet: 'Ngã đả toán khứ hát gia phi, nhĩ hữu không ma?',
        vietnamese: 'Mình định đi uống cà phê, bạn có rảnh không?'
      },
      {
        id: 3,
        speaker: 'A',
        speakerName: 'Tiểu Vũ',
        avatar: '👱🏻‍♀️',
        hanzi: '有空啊，我知道一家很棒的咖啡馆！',
        pinyin: 'Yǒu kòng a, wǒ zhīdào yì jiā hěn bàng de kāfēiguǎn!',
        hanViet: 'Hữu không a, ngã tri đạo nhất gia hẩn bổng đích gia phi quán!',
        vietnamese: 'Mình rảnh chứ, mình biết một quán cà phê siêu xịn xò!'
      },
      {
        id: 4,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '太好了，那周六下午见！',
        pinyin: 'Tài hǎo le, nà zhōuliù xiàwǔ jiàn!',
        hanViet: 'Thái hảo liễu, na chu lục hạ ngọ kiến!',
        vietnamese: 'Tuyệt quá, vậy chiều thứ Bảy gặp nhau nhé!'
      }
    ]
  },
  {
    id: 10,
    levelNumber: 10,
    title: "Khẩn cấp & Đổi tiền",
    subtitle: "Giúp đỡ, mất đồ & ngân hàng",
    icon: "🚨",
    color: "from-purple-500 to-violet-600",
    xpReward: 80,
    description: "Xử lý tình huống mất đồ, nhờ cảnh sát hỗ trợ, đổi tiền tệ tại ngân hàng.",
    keyVocab: [
      { hanzi: "帮忙", pinyin: "Bāngmáng", meaning: "Giúp đỡ" },
      { hanzi: "钱包", pinyin: "Qiánbāo", meaning: "Ví tiền" },
      { hanzi: "丢了", pinyin: "Diū le", meaning: "Bị mất" },
      { hanzi: "银行", pinyin: "Yínháng", meaning: "Ngân hàng" }
    ],
    dialogue: [
      {
        id: 1,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '请帮帮我，我的钱包丢了！',
        pinyin: 'Qǐng bāngbang wǒ, wǒ de qiánbāo diū le!',
        hanViet: 'Thỉnh bang bang ngã, ngã đích tiền bao đao liễu!',
        vietnamese: 'Xin hãy giúp tôi với, ví tiền của tôi bị rơi mất rồi!'
      },
      {
        id: 2,
        speaker: 'A',
        speakerName: 'Cảnh sát / Nhân viên hỗ trợ',
        avatar: '👮🏻‍♂️',
        hanzi: '别着急，是在哪里丢的？',
        pinyin: 'Bié zháojí, shì zài nǎlǐ diū de?',
        hanViet: 'Biệt trước cấp, thị tại nả lý đao đích?',
        vietnamese: 'Đừng sốt ruột, bạn bị mất ở đâu vậy?'
      },
      {
        id: 3,
        speaker: 'B',
        speakerName: 'Bạn (Người học)',
        avatar: '🙋🏻‍♂️',
        hanzi: '可能在刚才的地铁站里。',
        pinyin: 'Kěnéng zài gāngcái de dìtiězhàn lǐ.',
        hanViet: 'Khả năng tại cương tài đích địa thiết trạm lý.',
        vietnamese: 'Có khả năng là ở trong ga tàu điện ngầm lúc nãy.'
      },
      {
        id: 4,
        speaker: 'A',
        speakerName: 'Cảnh sát / Nhân viên hỗ trợ',
        avatar: '👮🏻‍♂️',
        hanzi: '跟我来，我们去查监控。',
        pinyin: 'Gēn wǒ lái, wǒmen qù chá jiānkòng.',
        hanViet: 'Căn ngã lai, ngã môn khứ tra giam khống.',
        vietnamese: 'Đi theo tôi, chúng ta đi kiểm tra camera an ninh.'
      }
    ]
  },
  {
    id: 11,
    levelNumber: 11,
    title: "Số đếm, Giờ giấc & Ngày tháng",
    subtitle: "Hỏi giờ, chốt lịch hẹn chính xác",
    icon: "⏰",
    color: "from-cyan-500 to-blue-600",
    xpReward: 85,
    description: "Nắm vững cách nói giờ, thứ, ngày tháng và hẹn lịch chính xác như người bản xứ.",
    keyVocab: [
      { hanzi: "几点", pinyin: "Jǐ diǎn", meaning: "Mấy giờ" },
      { hanzi: "两点半", pinyin: "Liǎng diǎn bàn", meaning: "2 giờ rưỡi" },
      { hanzi: "星期五", pinyin: "Xīngqīwǔ", meaning: "Thứ Sáu" },
      { hanzi: "准时", pinyin: "Zhǔnshí", meaning: "Đúng giờ" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Tiểu Minh', avatar: '👨🏻', hanzi: '请问现在几点了？', pinyin: 'Qǐngwèn xiànzài jǐ diǎn le?', hanViet: 'Thỉnh vấn hiện tại kỷ điểm liễu?', vietnamese: 'Xin hỏi bây giờ mấy giờ rồi?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '现在差十分三点，今天星期五了！', pinyin: 'Xiànzài chà shí fēn sān diǎn, jīntiān xīngqīwǔ le!', hanViet: 'Hiện tại sai thập phân tam điểm, kim thiên tinh kỳ ngũ liễu!', vietnamese: 'Bây giờ 3 giờ kém 10, hôm nay thứ Sáu rồi đấy!' },
      { id: 3, speaker: 'A', speakerName: 'Tiểu Minh', avatar: '👨🏻', hanzi: '太好了！明天下午两点半我们见面吧？', pinyin: 'Tài hǎo le! Míngtiān xiàwǔ liǎng diǎn bàn wǒmen jiànmiàn ba?', hanViet: 'Thái hảo liễu! Minh thiên hạ ngọ lưỡng điểm bán ngã môn kiến diện ba?', vietnamese: 'Tuyệt quá! Chiều mai 2 giờ rưỡi mình gặp nhau nhé?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '没问题，我一定准时到！', pinyin: 'Méi wèntí, wǒ yídìng zhǔnshí dào!', hanViet: 'Một vấn đề, ngã nhất định chuẩn thời đáo!', vietnamese: 'Không vấn đề gì, tôi nhất định đến đúng giờ!' }
    ]
  },
  {
    id: 12,
    levelNumber: 12,
    title: "Gia đình & Người thân",
    subtitle: "Giới thiệu bố mẹ, anh chị em",
    icon: "🏡",
    color: "from-pink-500 to-rose-600",
    xpReward: 85,
    description: "Trò chuyện thân mật về gia đình, quê hương, tình trạng hôn nhân và người thân.",
    keyVocab: [
      { hanzi: "几口人", pinyin: "Jǐ kǒu rén", meaning: "Mấy người (gia đình)" },
      { hanzi: "父母", pinyin: "Fùmǔ", meaning: "Bố mẹ" },
      { hanzi: "老家", pinyin: "Lǎojiā", meaning: "Quê nhà" },
      { hanzi: "单身", pinyin: "Dānshēn", meaning: "Độc thân" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Lâm Na', avatar: '👩🏻', hanzi: '你家有几口人？都住在河内吗？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén? Dōu zhù zài Hénèi ma?', hanViet: 'Nhĩ gia hữu kỷ khẩu nhân? Đô trụ tại Hà Nội ma?', vietnamese: 'Nhà bạn có mấy người? Đều sống ở Hà Nội à?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我家有四口人，父母和一个妹妹。', pinyin: 'Wǒ jiā yǒu sì kǒu rén, fùmǔ hé yígè mèimei.', hanViet: 'Ngã gia hữu tứ khẩu nhân, phụ mẫu hòa nhất cá muội muội.', vietnamese: 'Nhà tôi có 4 người, bố mẹ và một em gái.' },
      { id: 3, speaker: 'A', speakerName: 'Lâm Na', avatar: '👩🏻', hanzi: '你父母身体都还好吧？', pinyin: 'Nǐ fùmǔ shēntǐ dōu hái hǎo ba?', hanViet: 'Nhĩ phụ mẫu thân thể đô hoàn hảo ba?', vietnamese: 'Sức khỏe bố mẹ bạn vẫn ổn cả chứ?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '他们身体很好，春节我要回老家看他们。', pinyin: 'Tāmen shēntǐ hěn hǎo, Chūnjié wǒ yào huí lǎojiā kàn tāmen.', hanViet: 'Tha môn thân thể hấn hảo, Xuân tiết ngã yếu hồi lão gia khán tha môn.', vietnamese: 'Bố mẹ tôi rất khỏe, Tết tôi sẽ về quê thăm ông bà.' }
    ]
  },
  {
    id: 13,
    levelNumber: 13,
    title: "Thời tiết & Bốn mùa",
    subtitle: "Nắng mưa, nóng lạnh & mang ô",
    icon: "🌦️",
    color: "from-sky-500 to-indigo-600",
    xpReward: 85,
    description: "Mở đầu câu chuyện tự nhiên về thời tiết, nhiệt độ, dự báo mưa nắng và các mùa.",
    keyVocab: [
      { hanzi: "天气预报", pinyin: "Tiānqì yùbào", meaning: "Dự báo thời tiết" },
      { hanzi: "下雨", pinyin: "Xiàyǔ", meaning: "Trời mưa" },
      { hanzi: "雨伞", pinyin: "Yǔsǎn", meaning: "Cái ô" },
      { hanzi: "凉快", pinyin: "Liángkuai", meaning: "Mát mẻ" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Bạn cùng phòng', avatar: '🧑🏻', hanzi: '今天外边天气怎么样？热不热？', pinyin: 'Jīntiān wàibian tiānqì zěnmeyàng? Rè bu rè?', hanViet: 'Kim thiên ngoại biên thiên khí chẩm ma dạng? Nhiệt bất nhiệt?', vietnamese: 'Thời tiết bên ngoài hôm nay thế nào? Có nóng không?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '有点刮风，很凉快，但是天气预报说下午会下雨。', pinyin: 'Yǒudiǎn guāfēng, hěn liángkuai, dànshì tiānqì yùbào shuō xiàwǔ huì xiàyǔ.', hanViet: 'Hữu điểm quát phong, hấn lương khoái, đãn thị thiên khí dự báo thuyết hạ ngọ hội hạ vũ.', vietnamese: 'Hơi có gió, mát lắm, nhưng dự báo bảo chiều sẽ mưa.' },
      { id: 3, speaker: 'A', speakerName: 'Bạn cùng phòng', avatar: '🧑🏻', hanzi: '幸亏你提醒我，那我带把雨伞吧。', pinyin: 'Xìngkuī nǐ tíxǐng wǒ, nà wǒ dài bǎ yǔsǎn ba.', hanViet: 'Hạnh khuy nhĩ đề tỉnh ngã, na ngã đới bả vũ tán ba.', vietnamese: 'May mà bạn nhắc, thế tôi mang theo cái ô.' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我也最喜欢秋天，不冷也不热很舒服。', pinyin: 'Wǒ yě zuì xǐhuan qiūtiān, bù lěng yě bú rè hěn shūfu.', hanViet: 'Ngã dã tối hỉ hoan thu thiên, bất lãnh dã bất nhiệt hấn thư phục.', vietnamese: 'Tôi cũng thích mùa thu nhất, không lạnh cũng chẳng nóng, dễ chịu lắm.' }
    ]
  },
  {
    id: 14,
    levelNumber: 14,
    title: "Hoạt động hằng ngày & Thói quen",
    subtitle: "Lịch trình từ sáng đến tối",
    icon: "☀️",
    color: "from-amber-500 to-yellow-600",
    xpReward: 90,
    description: "Kể mạch lạc lịch sinh hoạt hằng ngày: dậy sớm, đi làm, nấu ăn, học tập và ngủ nghỉ.",
    keyVocab: [
      { hanzi: "起床", pinyin: "Qǐchuáng", meaning: "Thức dậy" },
      { hanzi: "下班", pinyin: "Xiàbān", meaning: "Tan làm" },
      { hanzi: "熬夜", pinyin: "Áoyè", meaning: "Thức khuya" },
      { hanzi: "习惯", pinyin: "Xíguàn", meaning: "Thói quen" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Đồng nghiệp', avatar: '👩🏻‍💼', hanzi: '你每天几点起床？看起来很有精神！', pinyin: 'Nǐ měitiān jǐ diǎn qǐchuáng? Kàn qǐlái hěn yǒu jīngshén!', hanViet: 'Nhĩ mỗi thiên kỷ điểm khởi sàng? Khán khởi lai hấn hữu tinh thần!', vietnamese: 'Mỗi ngày bạn dậy lúc mấy giờ? Trông tràn đầy năng lượng thế!' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我六点半起床，吃完早饭就去上班。', pinyin: 'Wǒ liù diǎn bàn qǐchuáng, chīwán zǎofàn jiù qù shàngbān.', hanViet: 'Ngã lục điểm bán khởi sàng, ngật hoàn tảo phạn tựu khứ thượng ban.', vietnamese: 'Tôi dậy lúc 6 giờ rưỡi, ăn sáng xong là đi làm luôn.' },
      { id: 3, speaker: 'A', speakerName: 'Đồng nghiệp', avatar: '👩🏻‍💼', hanzi: '那你下班以后一般做什么？', pinyin: 'Nà nǐ xiàbān yǐhòu yìbān zuò shénme?', hanViet: 'Na nhĩ hạ ban dĩ hậu nhất ban tác thập ma?', vietnamese: 'Thế tan làm xong bạn thường làm gì?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我先做饭洗澡，然后学一小时中文，从不熬夜。', pinyin: 'Wǒ xiān zuòfàn xǐzǎo, ránhòu xué yì xiǎoshí Zhōngwén, cóng bù áoyè.', hanViet: 'Ngã tiên tác phạn tẩy táo, nhiên hậu học nhất tiểu thời Trung văn, tòng bất ngao dạ.', vietnamese: 'Tôi nấu cơm tắm rửa trước, rồi học tiếng Trung 1 tiếng, không bao giờ thức khuya.' }
    ]
  },
  {
    id: 15,
    levelNumber: 15,
    title: "Nhắn tin WeChat & Giao tiếp Online",
    subtitle: "Chat Pinyin, quét QR & gửi voice",
    icon: "💬",
    color: "from-emerald-500 to-green-600",
    xpReward: 95,
    description: "Thành thạo từ vựng chat WeChat, nhắn tin Pinyin tự nhiên, gửi ảnh, mã QR và gọi video.",
    keyVocab: [
      { hanzi: "微信", pinyin: "Wēixìn", meaning: "WeChat" },
      { hanzi: "二维码", pinyin: "Èrwéimǎ", meaning: "Mã QR" },
      { hanzi: "回复", pinyin: "Huífù", meaning: "Trả lời tin nhắn" },
      { hanzi: "收到", pinyin: "Shōudào", meaning: "Đã nhận được" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Bạn Trung Quốc', avatar: '👨🏻', hanzi: '在吗？不好意思刚才在忙，现在才回复你。', pinyin: 'Zài ma? Bù hǎoyìsi gāngcái zài máng, xiànzài cái huífù nǐ.', hanViet: 'Tại ma? Bất hảo ý tứ cương tài tại mang, hiện tại tài hồi phục nhĩ.', vietnamese: 'Online không? Ngại quá nãy bận nên giờ mới rep bạn.' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '没关系！我现在不方便听语音，发文字吧。', pinyin: 'Méi guānxi! Wǒ xiànzài bù fāngbiàn tīng yǔyīn, fā wénzì ba.', hanViet: 'Một quan hệ! Ngã hiện tại bất phương tiện thính ngữ âm, phát văn tự ba.', vietnamese: 'Không sao! Giờ mình không tiện nghe voice, nhắn chữ nhé.' },
      { id: 3, speaker: 'A', speakerName: 'Bạn Trung Quốc', avatar: '👨🏻', hanzi: '好的，我把地址截图发到微信群里了。', pinyin: 'Hǎo de, wǒ bǎ dìzhǐ jiétú fā dào Wēixìn qún lǐ le.', hanViet: 'Hảo đích, ngã bả địa chỉ tiệt đồ phát đáo Vi Tín quần lý liễu.', vietnamese: 'Ok, mình gửi ảnh chụp địa chỉ vào nhóm WeChat rồi đấy.' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '收到，谢谢！我现在已经会用拼音打字聊天了！', pinyin: 'Shōudào, xièxie! Wǒ xiànzài yǐjīng huì yòng pīnyīn dǎzì liáotiān le!', hanViet: 'Thu đáo, tạ tạ! Ngã hiện tại dĩ kinh hội dụng phiên âm đả tự liêu thiên liễu!', vietnamese: 'Đã nhận, cảm ơn! Giờ mình đã biết gõ Pinyin nhắn tin rồi đó!' }
    ]
  },
  {
    id: 16,
    levelNumber: 16,
    title: "Mua sắm Online & Giao hàng",
    subtitle: "Hỏi shop Taobao, freeship & đổi trả",
    icon: "📦",
    color: "from-orange-500 to-red-600",
    xpReward: 95,
    description: "Tự tin nhắn tin hỏi shop Taobao/1688: còn hàng không, phí ship, chọn size và đổi trả.",
    keyVocab: [
      { hanzi: "现货", pinyin: "Xiànhuò", meaning: "Hàng có sẵn" },
      { hanzi: "包邮", pinyin: "Bāoyóu", meaning: "Freeship" },
      { hanzi: "快递", pinyin: "Kuàidì", meaning: "Giao hàng nhanh" },
      { hanzi: "尺码", pinyin: "Chǐmǎ", meaning: "Size / kích cỡ" }
    ],
    dialogue: [
      { id: 1, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '你好，请问这件外套有现货吗？可以包邮吗？', pinyin: 'Nǐ hǎo, qǐngwèn zhè jiàn wàitào yǒu xiànhuò ma? Kěyǐ bāoyóu ma?', hanViet: 'Nhĩ hảo, thỉnh vấn giá kiện ngoại sáo hữu hiện hóa ma? Khả dĩ bao bưu ma?', vietnamese: 'Chào shop, áo khoác này có sẵn không? Có freeship không?' },
      { id: 2, speaker: 'A', speakerName: 'CSKH Shop Taobao', avatar: '👩🏻‍💻', hanzi: '亲，有现货的，今天下单明天发货，全国包邮哦！', pinyin: 'Qīn, yǒu xiànhuò de, jīntiān xiàdān míngtiān fāhuò, quánguó bāoyóu o!', hanViet: 'Thân, hữu hiện hóa đích, kim thiên hạ đơn minh thiên phát hóa, toàn quốc bao bưu ô!', vietnamese: 'Bạn yêu ơi có sẵn nha, hôm nay đặt mai gửi luôn, freeship toàn quốc!' },
      { id: 3, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '如果尺码不合适可以换货吗？', pinyin: 'Rúguǒ chǐmǎ bù héshì kěyǐ huànhuò ma?', hanViet: 'Như quả xích mã bất hợp thích khả dĩ hoán hóa ma?', vietnamese: 'Nếu size không vừa có đổi hàng được không?' },
      { id: 4, speaker: 'A', speakerName: 'CSKH Shop Taobao', avatar: '👩🏻‍💻', hanzi: '支持七天无理由退换货，记得先领优惠券再付款！', pinyin: 'Zhīchí qī tiān wú lǐyóu tuìhuànhuò, jìde xiān lǐng yōuhuìquàn zài fùkuǎn!', hanViet: 'Chi trì thất thiên vô lý do thoái hoán hóa, ký đắc tiên lĩnh ưu huệ khoán tái phó khoản!', vietnamese: 'Hỗ trợ đổi trả trong 7 ngày, nhớ lấy voucher trước khi thanh toán nhé!' }
    ]
  },
  {
    id: 17,
    levelNumber: 17,
    title: "Tàu điện, Cao tốc & Sân bay",
    subtitle: "Check-in, chuyển tuyến & đổi ghế",
    icon: "✈️",
    color: "from-indigo-500 to-sky-600",
    xpReward: 95,
    description: "Xử lý trơn tru mọi tình huống di chuyển tại sân bay, ga tàu cao tốc và tàu điện ngầm.",
    keyVocab: [
      { hanzi: "护照", pinyin: "Hùzhào", meaning: "Hộ chiếu" },
      { hanzi: "登机口", pinyin: "Dēngjīkǒu", meaning: "Cổng lên máy bay" },
      { hanzi: "高铁", pinyin: "Gāotiě", meaning: "Tàu cao tốc" },
      { hanzi: "换乘", pinyin: "Huànchéng", meaning: "Chuyển tuyến" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Nhân viên sân bay', avatar: '👩🏻‍✈️', hanzi: '您好，请出示您的护照，有行李要托运吗？', pinyin: 'Nín hǎo, qǐng chūshì nín de hùzhào, yǒu xíngli yào tuōyùn ma?', hanViet: 'Nẫm hảo, thỉnh xuất thị nẫm đích hộ chiếu, hữu hành lý yếu thác vận ma?', vietnamese: 'Chào quý khách, vui lòng đưa hộ chiếu, có hành lý ký gửi không ạ?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '有一个大箱子。请给我一个靠窗的座位。', pinyin: 'Yǒu yígè dà xiāngzi. Qǐng gěi wǒ yígè kàochuāng de zuòwèi.', hanViet: 'Hữu nhất cá đại tương tử. Thỉnh cấp ngã nhất cá kháo song đích tọa vị.', vietnamese: 'Có một vali lớn. Cho tôi xin một ghế cạnh cửa sổ.' },
      { id: 3, speaker: 'A', speakerName: 'Nhân viên sân bay', avatar: '👩🏻‍✈️', hanzi: '好的，这是您的登机牌，在十二号登机口。', pinyin: 'Hǎo de, zhè shì nín de dēngjīpái, zài shí’èr hào dēngjīkǒu.', hanViet: 'Hảo đích, giá thị nẫm đích đăng cơ bài, tại thập nhị hiệu đăng cơ khẩu.', vietnamese: 'Vâng, đây là thẻ lên tàu bay của bạn, ở cổng số 12.' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '谢谢！请问这趟航班会延误吗？', pinyin: 'Xièxie! Qǐngwèn zhè tàng hángbān huì yánwù ma?', hanViet: 'Tạ tạ! Thỉnh vấn giá tranh hàng ban hội diên ngộ ma?', vietnamese: 'Cảm ơn! Xin hỏi chuyến bay này có bị delay không?' }
    ]
  },
  {
    id: 18,
    levelNumber: 18,
    title: "Học tập & Luyện tiếng Trung",
    subtitle: "Nhờ nói chậm & trao đổi cách học",
    icon: "📚",
    color: "from-violet-500 to-purple-600",
    xpReward: 100,
    description: "Biết cách nhờ người bản xứ nói chậm lại, giải thích từ mới và thảo luận kinh nghiệm học.",
    keyVocab: [
      { hanzi: "听懂", pinyin: "Tīngdǒng", meaning: "Nghe hiểu" },
      { hanzi: "声调", pinyin: "Shēngdiào", meaning: "Thanh điệu" },
      { hanzi: "复习", pinyin: "Fùxí", meaning: "Ôn tập" },
      { hanzi: "流利", pinyin: "Liúlì", meaning: "Lưu loát" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Cô giáo Vương', avatar: '👩🏻‍🏫', hanzi: '你学中文多长时间了？发音越来越标准了！', pinyin: 'Nǐ xué Zhōngwén duō cháng shíjiān le? Fāyīn yuèláiyuè biāozhǔn le!', hanViet: 'Nhĩ học Trung văn đa trường thời gian liễu? Phát âm việt lai việt tiêu chuẩn liễu!', vietnamese: 'Bạn học tiếng Trung bao lâu rồi? Phát âm ngày càng chuẩn đấy!' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我才学了两个多月，刚才那句请说慢一点，我没听懂。', pinyin: 'Wǒ cái xué le liǎng gè duō yuè, gāngcái nà jù qǐng shuō màn yìdiǎn, wǒ méi tīngdǒng.', hanViet: 'Ngã tài học liễu lưỡng cá đa nguyệt, cương tài na cú thỉnh thuyết mạn nhất điểm, ngã một thính đổng.', vietnamese: 'Tôi mới học hơn 2 tháng, câu vừa rồi xin nói chậm chút, tôi nghe chưa hiểu.' },
      { id: 3, speaker: 'A', speakerName: 'Cô giáo Vương', avatar: '👩🏻‍🏫', hanzi: '你每天是怎么复习生词和语法的？', pinyin: 'Nǐ měitiān shì zěnme fùxí shēngcí hé yǔfǎ de?', hanViet: 'Nhĩ mỗi thiên thị chẩm ma phục tập sinh từ hòa ngữ pháp đích?', vietnamese: 'Mỗi ngày bạn ôn từ mới và ngữ pháp thế nào?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我坚持每天练习听力和开口说，希望很快能说流利！', pinyin: 'Wǒ jiānchí měitiān liànxí tīnglì hé kāikǒu shuō, xīwàng hěn kuài néng shuō liúlì!', hanViet: 'Ngã kiên trì mỗi thiên luyện tập thính lực hòa khai khẩu thuyết, hy vọng hấn khoái năng thuyết lưu lợi!', vietnamese: 'Tôi kiên trì luyện nghe và mở miệng nói mỗi ngày, hy vọng sớm nói trôi chảy!' }
    ]
  },
  {
    id: 19,
    levelNumber: 19,
    title: "Nhà cửa, Thuê phòng & Sửa chữa",
    subtitle: "Hỏi tiền thuê, cọc & báo hỏng đồ",
    icon: "🔑",
    color: "from-teal-500 to-emerald-600",
    xpReward: 100,
    description: "Giao tiếp khi đi xem phòng trọ, hỏi giá điện nước, tiền cọc và báo chủ nhà sửa thiết bị.",
    keyVocab: [
      { hanzi: "房租", pinyin: "Fángzū", meaning: "Tiền thuê nhà" },
      { hanzi: "押金", pinyin: "Yājīn", meaning: "Tiền đặt cọc" },
      { hanzi: "空调", pinyin: "Kōngtiáo", meaning: "Điều hòa" },
      { hanzi: "修理", pinyin: "Xiūlǐ", meaning: "Sửa chữa" }
    ],
    dialogue: [
      { id: 1, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '房东您好，这套房子一个月房租多少？包水电费吗？', pinyin: 'Fángdōng nín hǎo, zhè tào fángzi yígè yuè fángzū duōshao? Bāo shuǐdiànfèi ma?', hanViet: 'Phòng đông nẫm hảo, giá sáo phòng tử nhất cá nguyệt phòng tô đa thiểu? Bao thủy điện phí ma?', vietnamese: 'Chào chủ nhà, căn này thuê 1 tháng bao nhiêu? Có bao điện nước không?' },
      { id: 2, speaker: 'A', speakerName: 'Chủ nhà', avatar: '🧔🏻', hanzi: '一个月三千块，押一付三，水电费按月自己交。', pinyin: 'Yígè yuè sānqiān kuài, yā yī fù sān, shuǐdiànfèi àn yuè zìjǐ jiāo.', hanViet: 'Nhất cá nguyệt tam thiên khối, áp nhất phó tam, thủy điện phí án nguyệt tự kỷ giao.', vietnamese: '3000 tệ một tháng, cọc 1 đóng 3, điện nước tự trả hàng tháng.' },
      { id: 3, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '卧室很安静，不过空调好像坏了，能找人修理吗？', pinyin: 'Wòshì hěn ānjìng, búguò kōngtiáo hǎoxiàng huài le, néng zhǎo rén xiūlǐ ma?', hanViet: 'Ngọa thất hấn an tĩnh, bất quá không điều hảo tượng hoại liễu, năng trảo nhân tu lý ma?', vietnamese: 'Phòng ngủ rất yên tĩnh, nhưng điều hòa có vẻ hỏng rồi, gọi thợ sửa được không?' },
      { id: 4, speaker: 'A', speakerName: 'Chủ nhà', avatar: '🧔🏻', hanzi: '没问题，明天上午我马上让师傅来修好。', pinyin: 'Méi wèntí, míngtiān shàngwǔ wǒ mǎshàng ràng shīfu lái xiūhǎo.', hanViet: 'Một vấn đề, minh thiên thượng ngọ ngã mã thượng nhượng sư phụ lai tu hảo.', vietnamese: 'Không vấn đề, sáng mai tôi gọi thợ qua sửa ngay.' }
    ]
  },
  {
    id: 20,
    levelNumber: 20,
    title: "Cảm xúc, Tính cách & Khen ngợi",
    subtitle: "Tâm sự, an ủi & khen ngợi tự nhiên",
    icon: "✨",
    color: "from-fuchsia-500 to-pink-600",
    xpReward: 100,
    description: "Diễn đạt tâm trạng vui buồn, hồi hộp, động viên bạn bè và khen ngợi khéo léo.",
    keyVocab: [
      { hanzi: "开心", pinyin: "Kāixīn", meaning: "Vui vẻ" },
      { hanzi: "紧张", pinyin: "Jǐnzhāng", meaning: "Hồi hộp" },
      { hanzi: "放心", pinyin: "Fàngxīn", meaning: "Yên tâm" },
      { hanzi: "厉害", pinyin: "Lìhai", meaning: "Giỏi / Đỉnh quá" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Bạn thân', avatar: '👩🏻', hanzi: '明天要和客户开会，我有点紧张怎么办？', pinyin: 'Míngtiān yào hé kèhù kāihuì, wǒ yǒudiǎn jǐnzhāng zěnme bàn?', hanViet: 'Minh thiên yếu hòa khách hộ khai hội, ngã hữu điểm khẩn trương chẩm ma bạn?', vietnamese: 'Mai phải họp với khách hàng, mình hơi hồi hộp biết làm sao giờ?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '别担心，你平时工作这么认真，一定没问题！', pinyin: 'Bié dānxīn, nǐ píngshí gōngzuò zhème rènzhēn, yídìng méi wèntí!', hanViet: 'Biệt đam tâm, nhĩ bình thời công tác giá ma nhận chân, nhất định một vấn đề!', vietnamese: 'Đừng lo lắng, bình thường bạn làm việc nghiêm túc thế, chắc chắn ổn thôi!' },
      { id: 3, speaker: 'A', speakerName: 'Bạn thân', avatar: '👩🏻', hanzi: '谢谢你的鼓励，听你这么说我放心多了！', pinyin: 'Xièxie nǐ de gǔlì, tīng nǐ zhème shuō wǒ fàngxīn duō le!', hanViet: 'Tạ tạ nhĩ đích cổ lệ, thính nhĩ giá ma thuyết ngã phóng tâm đa liễu!', vietnamese: 'Cảm ơn lời động viên của bạn, nghe bạn nói vậy mình yên tâm hơn nhiều!' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '自信一点，你真的很厉害！', pinyin: 'Zìxìn yìdiǎn, nǐ zhēn de hěn lìhai!', hanViet: 'Tự tín nhất điểm, nhĩ chân đích hấn lợi hại!', vietnamese: 'Tự tin lên chút đi, bạn giỏi thật sự luôn đó!' }
    ]
  },
  {
    id: 21,
    levelNumber: 21,
    title: "Thể thao, Sức khỏe & Lối sống",
    subtitle: "Rủ tập gym, cầu lông & giữ dáng",
    icon: "🏸",
    color: "from-lime-500 to-emerald-600",
    xpReward: 105,
    description: "Trò chuyện về tập luyện, môn thể thao yêu thích, chế độ ăn uống và lối sống lành mạnh.",
    keyVocab: [
      { hanzi: "健身", pinyin: "Jiànshēn", meaning: "Tập gym" },
      { hanzi: "羽毛球", pinyin: "Yǔmáoqiú", meaning: "Cầu lông" },
      { hanzi: "减肥", pinyin: "Jiǎnféi", meaning: "Giảm cân" },
      { hanzi: "健康", pinyin: "Jiànkāng", meaning: "Sức khỏe" }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Bạn thể thao', avatar: '🏃🏻‍♂️', hanzi: '你最近气色真好，是不是一直在健身？', pinyin: 'Nǐ zuìjìn qìsè zhēn hǎo, shì bu shì yìzhí zài jiànshēn?', hanViet: 'Nhĩ tối cận khí sắc chân hảo, thị bất thị nhất trực tại kiện thân?', vietnamese: 'Dạo này sắc mặt bạn đẹp quá, có phải vẫn đang tập gym không?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '对呀，我每周跑步三次，平时多吃蔬菜水果。', pinyin: 'Duì ya, wǒ měizhōu pǎobù sāncì, píngshí duō chī shūcài shuǐguǒ.', hanViet: 'Đối nha, ngã mỗi chu bào bộ tam thứ, bình thời đa ngật sơ thái thủy quả.', vietnamese: 'Đúng rồi, tôi chạy bộ 3 buổi/tuần, ngày thường ăn nhiều rau củ quả.' },
      { id: 3, speaker: 'A', speakerName: 'Bạn thể thao', avatar: '🏃🏻‍♂️', hanzi: '周末我们一起去打羽毛球放松一下吧？', pinyin: 'Zhōumò wǒmen yìqǐ qù dǎ yǔmáoqiú fàngsōng yíxià ba?', hanViet: 'Chu mạt ngã môn nhất khởi khứ đả vũ mao cầu phóng tùng nhất hạ ba?', vietnamese: 'Cuối tuần chúng mình đi đánh cầu lông thư giãn nhé?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '太好了，出出汗对身体健康特别好！', pinyin: 'Tài hǎo le, chūchu hàn duì shēntǐ jiànkāng tèbié hǎo!', hanViet: 'Thái hảo liễu, xuất xuất hãn đối thân thể kiện khang đặc biệt hảo!', vietnamese: 'Tuyệt quá, ra mồ hôi cực kỳ tốt cho sức khỏe!' }
    ]
  },
  {
    id: 22,
    levelNumber: 22,
    title: "Du lịch, Danh thắng & Chụp ảnh",
    subtitle: "Đặt vé, review địa điểm & chụp ảnh",
    icon: "📸",
    color: "from-sky-500 to-cyan-600",
    xpReward: 105,
    description: "Tự túc du lịch Trung Quốc: đặt vé trước, hỏi gợi ý địa điểm, mua đặc sản và nhờ chụp ảnh.",
    keyVocab: [
      { hanzi: "景点", pinyin: "Jǐngdiǎn", meaning: "Điểm tham quan" },
      { hanzi: "预约", pinyin: "Yùyuē", meaning: "Đặt trước" },
      { hanzi: "拍照", pinyin: "Pāizhào", meaning: "Chụp ảnh" },
      { hanzi: "特产", pinyin: "Tèchǎn", meaning: "Đặc sản" }
    ],
    dialogue: [
      { id: 1, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '你好，请问这个景点需要提前预约买门票吗？', pinyin: 'Nǐ hǎo, qǐngwèn zhège jǐngdiǎn xūyào tíqián yùyuē mǎi ménpiào ma?', hanViet: 'Nhĩ hảo, thỉnh vấn giá cá cảnh điểm nhu yếu đề tiền dự ước mãi môn phiếu ma?', vietnamese: 'Chào bạn, điểm tham quan này có cần đặt vé trước không?' },
      { id: 2, speaker: 'A', speakerName: 'Người địa phương', avatar: '🧑🏻', hanzi: '不需要，直接扫码买票就行，里面风景特别美！', pinyin: 'Bù xūyào, zhíjiē sǎomǎ mǎipiào jiù xíng, lǐmiàn fēngjǐng tèbié měi!', hanViet: 'Bất nhu yếu, trực tiếp tảo mã mãi phiếu tựu hành, lý diện phong cảnh đặc biệt mỹ!', vietnamese: 'Không cần đâu, quét mã mua vé trực tiếp là được, bên trong cảnh đẹp lắm!' },
      { id: 3, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '不好意思，能帮我在这里拍张照吗？', pinyin: 'Bù hǎoyìsi, néng bāng wǒ zài zhèlǐ pāi zhāng zhào ma?', hanViet: 'Bất hảo ý tứ, năng bang ngã tại giá lý phách trương chiếu ma?', vietnamese: 'Xin lỗi, bạn có thể chụp giúp tôi một tấm ảnh ở đây không?' },
      { id: 4, speaker: 'A', speakerName: 'Người địa phương', avatar: '🧑🏻', hanzi: '当然可以！附近还有卖当地特产的夜市，我推荐你去逛逛。', pinyin: 'Dāngrán kěyǐ! Fùjìn hái yǒu mài dāngdì tèchǎn de yèshì, wǒ tuījiàn nǐ qù guàngguang.', hanViet: 'Đương nhiên khả dĩ! Phụ cận hoàn hữu mại đương địa đặc sản đích dạ thị, ngã thôi tiến nhĩ khứ cuống cuống.', vietnamese: 'Tất nhiên rồi! Gần đây còn có chợ đêm bán đặc sản địa phương, tôi gợi ý bạn qua dạo nhé.' }
    ]
  },
  {
    id: 23,
    levelNumber: 23,
    title: "Kinh doanh, Hợp tác & Thương lượng",
    subtitle: "Báo giá, gửi mẫu & chốt đơn hàng",
    icon: "🤝",
    color: "from-amber-600 to-orange-700",
    xpReward: 110,
    description: "Giao tiếp thực chiến với xưởng và đối tác Trung Quốc: hỏi báo giá sỉ, gửi mẫu, cọc và ký hợp đồng.",
    keyVocab: [
      { hanzi: "报价", pinyin: "Bàojià", meaning: "Báo giá" },
      { hanzi: "样品", pinyin: "Yàngpǐn", meaning: "Hàng mẫu" },
      { hanzi: "交货", pinyin: "Jiāohuò", meaning: "Giao hàng" },
      { hanzi: "合作", pinyin: "Hézuò", meaning: "Hợp tác" }
    ],
    dialogue: [
      { id: 1, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '您好，如果我们订五百件，批发价还能商量吗？', pinyin: 'Nín hǎo, rúguǒ wǒmen dìng wǔbǎi jiàn, pīfā jià hái néng shāngliang ma?', hanViet: 'Nẫm hảo, như quả ngã môn đính ngũ bách kiện, phê phát giá hoàn năng thương lượng ma?', vietnamese: 'Chào anh, nếu bên tôi đặt 500 chiếc thì giá sỉ có thương lượng thêm được không?' },
      { id: 2, speaker: 'A', speakerName: 'Giám đốc xưởng TQ', avatar: '👨🏻‍💼', hanzi: '数量大的话可以给您打九折，而且我们保证质量。', pinyin: 'Shùliàng dà de huà kěyǐ gěi nín dǎ jiǔ zhé, érqiě wǒmen bǎozhèng zhìliàng.', hanViet: 'Số lượng đại đích thoại khả dĩ cấp nẫm đả cửu chiết, nhi thả ngã môn bảo chứng chất lượng.', vietnamese: 'Số lượng lớn thì giảm thêm 10% cho anh, hơn nữa bên tôi đảm bảo chất lượng.' },
      { id: 3, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '太好了，请先寄两个样品看看，满意的话马上签合同。', pinyin: 'Tài hǎo le, qǐng xiān jì liǎng gè yàngpǐn kànkan, mǎnyì de huà mǎshàng qiān hétong.', hanViet: 'Thái hảo liễu, thỉnh tiên ký lưỡng cá dạng phẩm khán khán, mãn ý đích thoại mã thượng thiêm hợp đồng.', vietnamese: 'Tuyệt quá, xin gửi trước 2 mẫu xem thử, hài lòng là ký hợp đồng ngay.' },
      { id: 4, speaker: 'A', speakerName: 'Giám đốc xưởng TQ', avatar: '👨🏻‍💼', hanzi: '没问题，明天寄出，预祝我们合作愉快！', pinyin: 'Méi wèntí, míngtiān jìchū, yùzhù wǒmen hézuò yúkuài!', hanViet: 'Một vấn đề, minh thiên ký xuất, dự chúc ngã môn hợp tác du khoái!', vietnamese: 'Không vấn đề, mai tôi gửi đi, chúc chúng ta hợp tác vui vẻ!' }
    ]
  },
  {
    id: 24,
    levelNumber: 24,
    title: "Kể chuyện, Trải nghiệm & Tương lai",
    subtitle: "Chốt chặng 90 ngày giao tiếp tự tin",
    icon: "🏆",
    color: "from-yellow-500 to-amber-600",
    xpReward: 120,
    description: "Tổng hợp ngữ pháp HSK 3 (虽然…但是…, 因为…所以…) để kể câu chuyện và kế hoạch tương lai.",
    keyVocab: [
      { hanzi: "经历", pinyin: "Jīnglì", meaning: "Trải nghiệm" },
      { hanzi: "终于", pinyin: "Zhōngyú", meaning: "Cuối cùng thì" },
      { hanzi: "目标", pinyin: "Mùbiāo", meaning: "Mục tiêu" },
      { hanzi: "虽然…但是…", pinyin: "Suīrán... dànshì...", meaning: "Tuy... nhưng..." }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Bạn Trung Quốc', avatar: '👩🏻', hanzi: '你学了三个月中文，现在最大的改变是什么？', pinyin: 'Nǐ xué le sān gè yuè Zhōngwén, xiànzài zuìdà de gǎibiàn shì shénme?', hanViet: 'Nhĩ học liễu tam cá nguyệt Trung văn, hiện tại tối đại đích cải biến thị thập ma?', vietnamese: 'Bạn học tiếng Trung 3 tháng rồi, thay đổi lớn nhất hiện tại là gì?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '虽然刚开始声调很难，但是坚持练习后我终于敢开口交流了！', pinyin: 'Suīrán gāng kāishǐ shēngdiào hěn nán, dànshì jiānchí liànxí hòu wǒ zhōngyú gǎn kāikǒu jiāoliú le!', hanViet: 'Tuy nhiên cương khai thủy thanh điệu hấn nan, đãn thị kiên trì luyện tập hậu ngã chung vu cảm khai khẩu giao lưu liễu!', vietnamese: 'Tuy ban đầu thanh điệu rất khó, nhưng sau khi kiên trì luyện tập cuối cùng tôi đã dám mở miệng giao tiếp!' },
      { id: 3, speaker: 'A', speakerName: 'Bạn Trung Quốc', avatar: '👩🏻', hanzi: '真为你高兴！那你以后的计划是什么？', pinyin: 'Zhēn wèi nǐ gāoxìng! Nà nǐ yǐhòu de jìhuà shì shénme?', hanViet: 'Chân vị nhĩ cao hứng! Na nhĩ dĩ hậu đích kế hoạch thị thập ma?', vietnamese: 'Thật vui cho bạn! Vậy kế hoạch sắp tới của bạn là gì?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '因为学会中文给了我很多机会，我的下一个目标是去中国旅游和工作！', pinyin: 'Yīnwèi xuéhuì Zhōngwén gěi le wǒ hěn duō jīhuì, wǒ de xià yígè mùbiāo shì qù Zhōngguó lǚyóu hé gōngzuò!', hanViet: 'Nhân vị học hội Trung văn cấp liễu ngã hấn đa cơ hội, ngã đích hạ nhất cá mục tiêu thị khứ Trung Quốc lữ du hòa công tác!', vietnamese: 'Vì biết tiếng Trung mang lại nhiều cơ hội, mục tiêu tiếp theo của tôi là sang Trung Quốc du lịch và làm việc!' }
    ]
  }
];

const EXTRA_CONVERSATION_LEVELS_25_TO_28: LearningLevel[] = [
  {
    id: 25,
    levelNumber: 25,
    title: 'Thanh toán Alipay/WeChat & Ngân hàng',
    subtitle: 'Quét mã QR, liên kết thẻ & mở tài khoản',
    icon: '💳',
    color: 'from-cyan-500 to-blue-600',
    xpReward: 120,
    description: 'Làm chủ mọi tình huống chi tiêu không tiền mặt ở Trung Quốc: quét mã QR Alipay/WeChat, kiểm tra số dư và giao dịch tại ngân hàng.',
    keyVocab: [
      { hanzi: '支付宝', pinyin: 'Zhīfùbǎo', meaning: 'Ví Alipay' },
      { hanzi: '扫码', pinyin: 'sǎomǎ', meaning: 'Quét mã QR' },
      { hanzi: '转账', pinyin: 'zhuǎnzhàng', meaning: 'Chuyển khoản' },
      { hanzi: '绑定', pinyin: 'bǎngdìng', meaning: 'Liên kết thẻ' }
    ],
    dialogue: [
      { id: 1, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '请问，可以用支付宝扫码付款吗？', pinyin: 'Qǐngwèn, kěyǐ yòng Zhīfùbǎo sǎomǎ fùkuǎn ma?', hanViet: 'Thỉnh vấn, khả dĩ dụng Chi Phù Bảo tảo mã phó khoản ma?', vietnamese: 'Xin hỏi, có thể quét mã thanh toán bằng Alipay không ạ?' },
      { id: 2, speaker: 'A', speakerName: 'Nhân viên thu ngân', avatar: '👩🏻‍💼', hanzi: '可以，请扫这边的二维码，一共八十五块。', pinyin: 'Kěyǐ, qǐng sǎo zhèbiān de èrwéimǎ, yígòng bāshíwǔ kuài.', hanViet: 'Khả dĩ, thỉnh tảo giá biên đích nhị duy mã, nhất cộng bát thập ngũ khối.', vietnamese: 'Được ạ, mời quét mã QR bên này, tổng cộng 85 tệ.' },
      { id: 3, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '刚才绑定的银行卡转账成功了，请给我小票！', pinyin: 'Gāngcái bǎngdìng de yínhángkǎ zhuǎnzhàng chénggōng le, qǐng gěi wǒ xiǎopiào!', hanViet: 'Cương tài bảng định đích ngân hàng tạp chuyển trướng thành công liễu, thỉnh cấp ngã tiểu phiếu!', vietnamese: 'Thẻ ngân hàng vừa liên kết chuyển khoản thành công rồi, cho tôi xin hóa đơn nhé!' },
      { id: 4, speaker: 'A', speakerName: 'Nhân viên thu ngân', avatar: '👩🏻‍💼', hanzi: '收款成功！这是您的小票，请收好。', pinyin: 'Shōukuǎn chénggōng! Zhè shì nín de xiǎopiào, qǐng shōuhǎo.', hanViet: 'Thu khoản thành công! Giá thị nẫm đích tiểu phiếu, thỉnh thu hảo.', vietnamese: 'Đã nhận tiền thành công! Đây là hóa đơn của anh/chị, xin giữ cẩn thận.' }
    ]
  },
  {
    id: 26,
    levelNumber: 26,
    title: 'Hải quan, Visa & Giấy tờ',
    subtitle: 'Nhập cảnh, khai báo & đóng dấu hộ chiếu',
    icon: '🛂',
    color: 'from-slate-500 to-indigo-600',
    xpReward: 120,
    description: 'Tự tin đối đáp tại quầy hải quan sân bay, điền tờ khai nhập cảnh, lấy dấu vân tay và xử lý thủ tục gia hạn giấy tờ.',
    keyVocab: [
      { hanzi: '海关', pinyin: 'hǎiguān', meaning: 'Hải quan' },
      { hanzi: '签证', pinyin: 'qiānzhèng', meaning: 'Visa / Thị thực' },
      { hanzi: '入境', pinyin: 'rùjìng', meaning: 'Nhập cảnh' },
      { hanzi: '填写', pinyin: 'tiánxiě', meaning: 'Điền thông tin' }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Cán bộ hải quan', avatar: '👮🏻', hanzi: '请出示护照，你来中国的目的是什么？', pinyin: 'Qǐng chūshì hùzhào, nǐ lái Zhōngguó de mùdì shì shénme?', hanViet: 'Thỉnh xuất thị hộ chiếu, nhĩ lai Trung Quốc đích mục đích thị thập ma?', vietnamese: 'Xin xuất trình hộ chiếu, mục đích bạn đến Trung Quốc là gì?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我来旅游，入境表格已经填写并签名了。', pinyin: 'Wǒ lái lǚyóu, rùjìng biǎogé yǐjīng tiánxiě bìng qiānmíng le.', hanViet: 'Ngã lai lữ du, nhập cảnh biểu cách dĩ kinh điền tả tịnh thiêm danh liễu.', vietnamese: 'Tôi đến du lịch, tờ khai nhập cảnh đã điền và ký tên rồi ạ.' },
      { id: 3, speaker: 'A', speakerName: 'Cán bộ hải quan', avatar: '👮🏻', hanzi: '你打算停留几天？请在这里按一下指纹。', pinyin: 'Nǐ dǎsuàn tíngliú jǐ tiān? Qǐng zài zhèlǐ àn yíxià zhǐwén.', hanViet: 'Nhĩ đả toán đình lưu kỷ thiên? Thỉnh tại giá lý án nhất hạ chỉ văn.', vietnamese: 'Bạn dự định lưu lại mấy ngày? Xin bấm dấu vân tay ở đây nhé.' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '停留十天，请问检查通过盖章了吗？谢谢您！', pinyin: 'Tíngliú shí tiān, qǐngwèn jiǎnchá tōngguò gàizhāng le ma? Xièxie nín!', hanViet: 'Đình lưu thập thiên, thỉnh vấn kiểm tra thông quá cái chương liễu ma? Tạ tạ nẫm!', vietnamese: 'Lưu lại 10 ngày ạ, xin hỏi kiểm tra xong và đóng dấu rồi phải không? Cảm ơn ngài!' }
    ]
  },
  {
    id: 27,
    levelNumber: 27,
    title: 'Văn hóa bàn ăn & Kết bạn',
    subtitle: 'Tiệc tùng, mời rượu & giao lưu bản xứ',
    icon: '🍻',
    color: 'from-amber-500 to-rose-500',
    xpReward: 120,
    description: 'Giao tiếp tự nhiên trên bàn tiệc kiểu Trung Quốc: gọi món đặc sản, cụng ly chúc mừng, chọn khẩu vị và chia tiền (AA制).',
    keyVocab: [
      { hanzi: '干杯', pinyin: 'gānbēi', meaning: 'Cạn ly!' },
      { hanzi: '请客', pinyin: 'qǐngkè', meaning: 'Mời khách, khao' },
      { hanzi: 'AA制', pinyin: 'AA zhì', meaning: 'Chia đều tiền' },
      { hanzi: '特色菜', pinyin: 'tèsècài', meaning: 'Món đặc sản' }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Bạn Trung Quốc', avatar: '🧑🏻', hanzi: '今天大家聚会真热闹，先看看菜单点特色菜吧！', pinyin: 'Jīntiān dàjiā jùhuì zhēn rènao, xiān kànkan càidān diǎn tèsècài ba!', hanViet: 'Kim thiên đại gia tụ hội chân nhiệt náo, tiên khán khán thái đơn điểm đặc sắc thái ba!', vietnamese: 'Hôm nay mọi người tụ họp đông vui quá, xem menu gọi vài món đặc sản trước đi!' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我平时习惯用筷子了，你喜欢什么口味？今天我请客！', pinyin: 'Wǒ píngshí xíguàn yòng kuàizi le, nǐ xǐhuan shénme kǒuwèi? Jīntiān wǒ qǐngkè!', hanViet: 'Ngã bình thời tập quán dụng khoái tử liễu, nhĩ hỉ hoan thập ma khẩu vị? Kim thiên ngã thỉnh khách!', vietnamese: 'Bình thường tôi quen dùng đũa rồi, bạn thích khẩu vị gì? Hôm nay tôi khao nhé!' },
      { id: 3, speaker: 'A', speakerName: 'Bạn Trung Quốc', avatar: '🧑🏻', hanzi: '不用客气，咱们AA制吧！来，大家一起举杯祝贺一下！', pinyin: 'Búyòng kèqi, zánmen AA zhì ba! Lái, dàjiā yìqǐ jǔbēi zhùhè yíxià!', hanViet: 'Bất dụng khách khí, tàm môn AA chế ba! Lai, đại gia nhất khởi cử bôi chúc hạ nhất hạ!', vietnamese: 'Đừng khách sáo, tụi mình chia đều (AA) nhé! Nào, mọi người nâng ly chúc mừng nào!' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '太开心了，很高兴交到新朋友，大家干杯！', pinyin: 'Tài kāixīn le, hěn gāoxìng jiāodào xīn péngyou, dàjiā gānbēi!', hanViet: 'Thái khai tâm liễu, hấn cao hứng giao đáo tân bằng hữu, đại gia can bôi!', vietnamese: 'Vui quá đi, rất hân hạnh kết thêm bạn mới, mọi người cạn ly!' }
    ]
  },
  {
    id: 28,
    levelNumber: 28,
    title: 'Phỏng vấn & Xử lý sự cố',
    subtitle: 'Trình bày năng lực & giải quyết khiếu nại',
    icon: '🎖️',
    color: 'from-fuchsia-500 to-purple-600',
    xpReward: 150,
    description: 'Cấp độ cao nhất chặng 3 tháng: giới thiệu thế mạnh trong phỏng vấn, đàm phán lương và bình tĩnh xử lý sự cố/bồi thường.',
    keyVocab: [
      { hanzi: '负责', pinyin: 'fùzé', meaning: 'Phụ trách' },
      { hanzi: '优势', pinyin: 'yōushì', meaning: 'Thế mạnh' },
      { hanzi: '解决', pinyin: 'jiějué', meaning: 'Giải quyết' },
      { hanzi: '道歉', pinyin: 'dàoqiàn', meaning: 'Xin lỗi' }
    ],
    dialogue: [
      { id: 1, speaker: 'A', speakerName: 'Trưởng phòng nhân sự', avatar: '👩🏻‍💼', hanzi: '看过你的简历了，在中文沟通和专业能力上你有什么优势？', pinyin: 'Kànguò nǐ de jiǎnlì le, zài Zhōngwén gōutōng hé zhuānyè nénglì shàng nǐ yǒu shénme yōushì?', hanViet: 'Khán quá nhĩ đích giản lịch liễu, tại Trung văn câu thông hòa chuyên nghiệp năng lực thượng nhĩ hữu thập ma ưu thế?', vietnamese: 'Tôi đã xem CV của bạn rồi, về giao tiếp tiếng Trung và năng lực chuyên môn bạn có thế mạnh gì?' },
      { id: 2, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我负责过客户项目，如果遇到投诉或故障，能立即确认并解决。', pinyin: 'Wǒ fùzé guò kèhù xiàngmù, rúguǒ yùdào tóusù huò gùzhàng, néng lìjí quèrèn bìng jiějué.', hanViet: 'Ngã phụ trách quá khách hộ hạng mục, như quả ngộ đáo đầu tố hoặc cố chướng, năng lập tức xác nhận tịnh giải quyết.', vietnamese: 'Tôi từng phụ trách dự án khách hàng, nếu gặp khiếu nại hay sự cố đều có thể xác nhận và giải quyết ngay.' },
      { id: 3, speaker: 'A', speakerName: 'Trưởng phòng nhân sự', avatar: '👩🏻‍💼', hanzi: '非常好！那如果货物延误，需要向客户道歉和赔偿呢？', pinyin: 'Fēicháng hǎo! Nà rúguǒ huòwù yánwù, xūyào xiàng kèhù dàoqiàn hé péicháng ne?', hanViet: 'Phi thường hảo! Na như quả hóa vật diên ngộ, nhu yếu hướng khách hộ đạo khiểm hòa bồi thường ni?', vietnamese: 'Tuyệt lắm! Vậy nếu hàng bị trễ cần xin lỗi và bồi thường cho khách thì sao?' },
      { id: 4, speaker: 'B', speakerName: 'Bạn (Người học)', avatar: '🙋🏻‍♂️', hanzi: '我们会先真诚道歉并按合同赔偿，保证继续长期合作！', pinyin: 'Wǒmen huì xiān zhēnchéng dàoqiàn bìng àn hétong péicháng, bǎozhèng jìxù chángqī hézuò!', hanViet: 'Ngã môn hội tiên chân thành đạo khiểm tịnh án hợp đồng bồi thường, bảo chứng kế tục trường kỳ hợp tác!', vietnamese: 'Chúng tôi sẽ xin lỗi chân thành trước rồi bồi thường theo hợp đồng, đảm bảo tiếp tục hợp tác lâu dài!' }
    ]
  }
];

const REORDERED_BASE_LEVELS: LearningLevel[] = [
  RAW_CONVERSATION_LEVELS[0],
  RAW_CONVERSATION_LEVELS[1],
  RAW_CONVERSATION_LEVELS[10],
  ...RAW_CONVERSATION_LEVELS.slice(2, 10),
  ...RAW_CONVERSATION_LEVELS.slice(11),
  ...EXTRA_CONVERSATION_LEVELS_25_TO_28
].map((lvl, idx) => ({
  ...lvl,
  id: idx + 1,
  levelNumber: idx + 1
}));

export const CONVERSATION_LEVELS: LearningLevel[] = [
  LEVEL_0_CONVERSATION,
  ...REORDERED_BASE_LEVELS
];
