export type ChatScenarioId =
  | 'free'
  | 'restaurant'
  | 'shopping'
  | 'travel'
  | 'wechat'
  | 'business';

export interface ChatSuggestion {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface ChatScenario {
  id: ChatScenarioId;
  label: string;
  icon: string;
  partnerName: string;
  partnerAvatar: string;
  roleDesc: string;
  opening: {
    hanzi: string;
    pinyin: string;
    vietnamese: string;
    suggestions: ChatSuggestion[];
  };
}

export interface AiTurnReply {
  replyHanzi: string;
  replyPinyin: string;
  replyVietnamese: string;
  feedback?: string;
  userPinyin?: string;
  userVietnamese?: string;
  isUnclear?: boolean;
  suggestions: ChatSuggestion[];
  source: 'gemini' | 'builtin';
}

export const GEMINI_KEY_STORAGE = 'tiengtrung_gemini_api_key_v1';

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'free',
    label: 'Tự do',
    icon: '🌸',
    partnerName: 'Tiểu Mỹ (Bạn TQ)',
    partnerAvatar: '👩🏻',
    roleDesc: 'Bạn Trung Quốc thân thiện, nói chuyện tự nhiên HSK 1–3',
    opening: {
      hanzi: '你好呀！我是小美，很高兴认识你！你叫什么名字，学中文多久啦？',
      pinyin: 'Nǐ hǎo ya! Wǒ shì Xiǎoměi, hěn gāoxìng rènshi nǐ! Nǐ jiào shénme míngzi, xué Zhōngwén duōjiǔ la?',
      vietnamese: 'Chào bạn nha! Mình là Tiểu Mỹ, rất vui được làm quen! Bạn tên gì và học tiếng Trung lâu chưa?',
      suggestions: [
        { hanzi: '你好！我叫小灵，是越南人。', pinyin: 'Nǐ hǎo! Wǒ jiào Xiǎolíng, shì Yuènán rén.', meaning: 'Chào bạn! Mình tên Tiểu Linh, là người Việt Nam.' },
        { hanzi: '我刚学中文两个月，请多关照！', pinyin: 'Wǒ gāng xué Zhōngwén liǎng gè yuè, qǐng duō guānzhào!', meaning: 'Mình mới học tiếng Trung 2 tháng, mong bạn chỉ giáo!' }
      ]
    }
  },
  {
    id: 'restaurant',
    label: 'Gọi món',
    icon: '🍜',
    partnerName: 'Phục vụ quán',
    partnerAvatar: '👨🏻‍🍳',
    roleDesc: 'Nhân viên nhà hàng Trung Quốc',
    opening: {
      hanzi: '欢迎光临！请问几位？今天想吃点什么菜？',
      pinyin: 'Huānyíng guānglín! Qǐngwèn jǐ wèi? Jīntiān xiǎng chī diǎn shénme cài?',
      vietnamese: 'Chào mừng quý khách! Xin hỏi đi mấy người? Hôm nay bạn muốn ăn món gì?',
      suggestions: [
        { hanzi: '两位，请给我看一下菜单。', pinyin: 'Liǎng wèi, qǐng gěi wǒ kàn yíxià càidān.', meaning: 'Hai người, cho tôi xem thực đơn một chút.' },
        { hanzi: '我想吃牛肉面，不要放辣椒。', pinyin: 'Wǒ xiǎng chī niúròumiàn, búyào fàng làjiāo.', meaning: 'Tôi muốn ăn mì thịt bò, đừng bỏ ớt nhé.' }
      ]
    }
  },
  {
    id: 'shopping',
    label: 'Mua sắm',
    icon: '🛍️',
    partnerName: 'Chủ shop Taobao',
    partnerAvatar: '👩🏻‍💻',
    roleDesc: 'Chủ tiệm / CSKH bán quần áo & đồ dùng',
    opening: {
      hanzi: '亲，欢迎光临！请问看中哪一款？需要什么颜色和尺码？',
      pinyin: 'Qīn, huānyíng guānglín! Qǐngwèn kànzhòng nǎ yì kuǎn? Xūyào shénme yánsè hé chǐmǎ?',
      vietnamese: 'Bạn yêu ơi chào mừng đến shop! Bạn ưng mẫu nào? Cần màu gì và size mấy ạ?',
      suggestions: [
        { hanzi: '这件白色外套多少钱？有现货吗？', pinyin: 'Zhè jiàn báisè wàitào duōshao qián? Yǒu xiànhuò ma?', meaning: 'Áo khoác trắng này bao nhiêu tiền? Có sẵn không?' },
        { hanzi: '太贵了，能便宜一点并且包邮吗？', pinyin: 'Tài guì le, néng piányi yìdiǎn bìngqiě bāoyóu ma?', meaning: 'Đắt quá, bớt chút và freeship được không?' }
      ]
    }
  },
  {
    id: 'travel',
    label: 'Du lịch',
    icon: '✈️',
    partnerName: 'Người bản địa',
    partnerAvatar: '🧑🏻',
    roleDesc: 'Hỏi đường, đi tàu điện, sân bay & du lịch',
    opening: {
      hanzi: '你好！看你在找路，请问你想去哪里？需要帮忙吗？',
      pinyin: 'Nǐ hǎo! Kàn nǐ zài zhǎolù, qǐngwèn nǐ xiǎng qù nǎlǐ? Xūyào bāngmáng ma?',
      vietnamese: 'Chào bạn! Thấy bạn đang tìm đường, xin hỏi bạn muốn đi đâu? Cần giúp gì không?',
      suggestions: [
        { hanzi: '请问去地铁站怎么走？远不远？', pinyin: 'Qǐngwèn qù dìtiězhàn zěnme zǒu? Yuǎn bu yuǎn?', meaning: 'Xin hỏi ra ga tàu điện đi đường nào? Có xa không?' },
        { hanzi: '附近有什么好玩的地方和美食推荐吗？', pinyin: 'Fùjìn yǒu shénme hǎowán de dìfang hé měishí tuījiàn ma?', meaning: 'Quanh đây có chỗ chơi và món ngon nào gợi ý không?' }
      ]
    }
  },
  {
    id: 'wechat',
    label: 'WeChat',
    icon: '💬',
    partnerName: 'Bạn thân TQ',
    partnerAvatar: '👨🏻',
    roleDesc: 'Nhắn tin đời sống tự nhiên trên WeChat bằng Pinyin',
    opening: {
      hanzi: '在吗？好久不见！最近忙什么呢，周末有空一起吃饭吗？',
      pinyin: 'Zài ma? Hǎojiǔ bújiàn! Zuìjìn máng shénme ne, zhōumò yǒu kòng yìqǐ chīfàn ma?',
      vietnamese: 'Online không? Lâu rồi không gặp! Dạo này bận gì thế, cuối tuần rảnh đi ăn chung không?',
      suggestions: [
        { hanzi: '在呢！最近工作有点忙，周六下午有空！', pinyin: 'Zài ne! Zuìjìn gōngzuò yǒudiǎn máng, zhōuliù xiàwǔ yǒu kòng!', meaning: 'Có đây! Dạo này việc hơi bận, chiều thứ Bảy mình rảnh!' },
        { hanzi: '好呀！你想吃火锅还是喝奶茶？', pinyin: 'Hǎo ya! Nǐ xiǎng chī huǒguō háishì hē nǎichá?', meaning: 'Ok luôn! Bạn muốn ăn lẩu hay uống trà sữa?' }
      ]
    }
  },
  {
    id: 'business',
    label: 'Kinh doanh',
    icon: '🤝',
    partnerName: 'Đối tác xưởng TQ',
    partnerAvatar: '👨🏻‍💼',
    roleDesc: 'Hỏi báo giá sỉ, gửi mẫu, giao hàng & hợp tác',
    opening: {
      hanzi: '您好！感谢联系我们工厂。请问您对哪款产品感兴趣，预计采购多少数量？',
      pinyin: 'Nín hǎo! Gǎnxiè liánxì wǒmen gōngchǎng. Qǐngwèn nín duì nǎ kuǎn chǎnpǐn gǎn xìngqù, yùjì cǎigòu duōshao shùliàng?',
      vietnamese: 'Chào anh/chị! Cảm ơn đã liên hệ xưởng. Xin hỏi bên mình quan tâm mẫu nào và dự kiến nhập số lượng bao nhiêu?',
      suggestions: [
        { hanzi: '您好，请发一份最新的批发报价单。', pinyin: 'Nín hǎo, qǐng fā yí fèn zuìxīn de pīfā bàojiàdān.', meaning: 'Chào anh, vui lòng gửi một bản báo giá sỉ mới nhất.' },
        { hanzi: '如果订五百件，价格能再优惠吗？', pinyin: 'Rúguǒ dìng wǔbǎi jiàn, jiàgé néng zài yōuhuì ma?', meaning: 'Nếu đặt 500 chiếc, giá còn ưu đãi thêm được không?' }
      ]
    }
  }
];

function detectCommonVietnameseMistakes(text: string): string | undefined {
  const t = text.trim();
  if (/不有/.test(t)) {
    return '💡 Góp ý ngữ pháp: Phủ định của 有 phải dùng 没有 (méiyǒu), không nói 不有 nhé!';
  }
  if (/我是(很高|高|累|忙|热|冷|开心|漂亮|好|饿)/.test(t)) {
    return '💡 Góp ý ngữ pháp: Trước tính từ dùng 很 (vd: 我很累 / 我很开心), không dùng 是 nhé!';
  }
  if (/没[^过吗？?!！。]*了/.test(t) && !/没有了/.test(t)) {
    return '💡 Góp ý ngữ pháp: Khi phủ định quá khứ bằng 没, nhớ bỏ chữ 了 ở cuối động từ (vd: 我没去 thay vì 我没去了)!';
  }
  if (/比.{1,8}很/.test(t)) {
    return '💡 Góp ý ngữ pháp: Trong câu so sánh chữ 比 không dùng 很 — thay bằng 更 hoặc 得多 nhé!';
  }
  return undefined;
}

const VALID_SINGLE_CHAR_REPLIES = new Set([
  '好', '行', '是', '对', '嗯', '哦', '早', '买', '要', '吃', '喝', '去', '来', '谢', '不', '没'
]);

/**
 * Detect speech-recognition glitches, mixed non-Chinese tokens inside Hanzi,
 * AI prompt echoes, or incoherent run-on fragments so the chat does not blindly praise them.
 */
export function detectGarbledChatInput(text: string, lastAiText?: string): string | undefined {
  const trimmed = text.trim();
  if (!trimmed) return 'Bạn chưa nhập hoặc nói nội dung nào.';

  const hasHanzi = /[\u4e00-\u9fa5]/.test(trimmed);
  if (hasHanzi) {
    // Strip legitimate size/tech/exam ASCII tokens before checking stray Latin letters mixed into Hanzi
    const withoutAllowedAscii = trimmed
      .replace(/([SMLsml])\s*码/g, '')
      .replace(/\b(HSK|VIP|APP|AI|ATM|WIFI|WC|OK|RMB|KFC|XL|XXL)\b/gi, '');
    const strayLatinMatches = withoutAllowedAscii.match(/[a-zA-Z]+/g);
    if (strayLatinMatches && strayLatinMatches.length > 0) {
      return `Máy nghe bị lẫn ký tự lạ (${strayLatinMatches.join(', ')}) trong câu tiếng Trung. Bạn hãy bấm micro nói chậm, rõ lại câu trả lời nhé!`;
    }

    const hanziOnly = (trimmed.match(/[\u4e00-\u9fa5]/g) || []).join('');
    if (hanziOnly.length === 1 && !VALID_SINGLE_CHAR_REPLIES.has(hanziOnly)) {
      return `Máy chỉ nghe được một chữ "${hanziOnly}" chưa đủ ý — bạn nói nguyên câu dài hơn nhé!`;
    }

    // Catch echoing the AI's own prompt back through speaker bleed using ordered 3-char chunks
    if (lastAiText) {
      const aiOnly = (lastAiText.match(/[\u4e00-\u9fa5]/g) || []).join('');
      if (aiOnly.length >= 8 && hanziOnly.length >= 6) {
        let matchedTrigrams = 0;
        const totalTrigrams = Math.max(1, hanziOnly.length - 2);
        for (let i = 0; i <= hanziOnly.length - 3; i++) {
          if (aiOnly.includes(hanziOnly.slice(i, i + 3))) {
            matchedTrigrams++;
          }
        }
        if (hanziOnly === aiOnly || matchedTrigrams / totalTrigrams >= 0.55) {
          return 'Có vẻ micro thu lại chính câu AI vừa đọc — bạn đợi AI đọc xong rồi bấm micro trả lời nhé!';
        }
      }
    }

    // Catch unpunctuated incoherent run-on STT combining self-intro directly into unrelated question fragments
    if (
      !/[，。！？,.!?]/.test(trimmed) &&
      hanziOnly.length >= 11 &&
      /(我是|我叫).*(要什么|买什么|多少钱)/.test(hanziOnly)
    ) {
      return 'Câu bạn nói đang bị dính liền nhiều ý không khớp nhau (do máy nghe nhầm). Bạn ngắt nhịp rõ từng câu ngắn nhé!';
    }
  } else {
    // Pure non-Hanzi input (expected Pinyin or short Latin greeting)
    const cleanAlpha = trimmed.replace(/[^a-zA-Z0-9\s?!.,'’\-]/g, '').trim();
    if (!cleanAlpha || cleanAlpha.length < 2) {
      return 'Nội dung chưa rõ ràng — bạn hãy nói tiếng Trung hoặc gõ Pinyin/chữ Hán đầy đủ nhé!';
    }
  }

  return undefined;
}

function getContextualSuggestions(scenarioId: ChatScenarioId): ChatSuggestion[] {
  switch (scenarioId) {
    case 'restaurant':
      return [
        { hanzi: '我想点一份牛肉面和一杯冰茶。', pinyin: 'Wǒ xiǎng diǎn yí fèn niúròumiàn hé yì bēi bīngchá.', meaning: 'Tôi muốn gọi một phần mì bò và một ly trà đá.' },
        { hanzi: '请给我菜单看一下，谢谢！', pinyin: 'Qǐng gěi wǒ càidān kàn yíxià, xièxie!', meaning: 'Cho tôi xem thực đơn một chút, cảm ơn!' }
      ];
    case 'shopping':
      return [
        { hanzi: '请问这件白色的多少钱？', pinyin: 'Qǐngwèn zhè jiàn báisè de duōshao qián?', meaning: 'Xin hỏi chiếc màu trắng này bao nhiêu tiền?' },
        { hanzi: '有没有M码？可以便宜一点吗？', pinyin: 'Yǒu méiyǒu M mǎ? Kěyǐ piányi yìdiǎn ma?', meaning: 'Có size M không? Có thể bớt chút được không?' }
      ];
    case 'travel':
      return [
        { hanzi: '请问地铁站怎么走？', pinyin: 'Qǐngwèn dìtiězhàn zěnme zǒu?', meaning: 'Xin hỏi ga tàu điện đi đường nào?' },
        { hanzi: '去机场要多长时间？', pinyin: 'Qù jīchǎng yào duō cháng shíjiān?', meaning: 'Đi sân bay mất bao lâu?' }
      ];
    case 'wechat':
      return [
        { hanzi: '我周末有空，一起喝咖啡吧！', pinyin: 'Wǒ zhōumò yǒu kòng, yìqǐ hē kāfēi ba!', meaning: 'Cuối tuần mình rảnh, đi uống cà phê nhé!' },
        { hanzi: '我今天在家里学习中文。', pinyin: 'Wǒ jīntiān zài jiālǐ xuéxí Zhōngwén.', meaning: 'Hôm nay mình học tiếng Trung ở nhà.' }
      ];
    case 'business':
      return [
        { hanzi: '请问五百件的批发价是多少？', pinyin: 'Qǐngwèn wǔbǎi jiàn de pīfā jià shì duōshao?', meaning: 'Xin hỏi giá sỉ cho 500 chiếc là bao nhiêu?' },
        { hanzi: '我们可以先看两个样品吗？', pinyin: 'Wǒmen kěyǐ xiān kàn liǎng gè yàngpǐn ma?', meaning: 'Chúng tôi có thể xem trước 2 mẫu không?' }
      ];
    default:
      return [
        { hanzi: '你好！我叫林，来自越南。', pinyin: 'Nǐ hǎo! Wǒ jiào Lín, láizì Yuènán.', meaning: 'Xin chào! Mình tên là Lâm, đến từ Việt Nam.' },
        { hanzi: '我学中文三个月了，很高兴认识你！', pinyin: 'Wǒ xué Zhōngwén sān gè yuè le, hěn gāoxìng rènshi nǐ!', meaning: 'Mình học tiếng Trung được 3 tháng rồi, rất vui được làm quen!' }
      ];
  }
}

function buildBuiltinReply(
  userText: string,
  scenarioId: ChatScenarioId,
  lastAiText?: string
): AiTurnReply {
  const unclearFeedback = detectGarbledChatInput(userText, lastAiText);
  if (unclearFeedback) {
    return {
      replyHanzi: '不好意思，刚才好像没听清楚你的意思，你可以再说一遍吗？',
      replyPinyin: 'Bù hǎoyìsi, gāngcái hǎoxiàng méi tīng qīngchu nǐ de yìsi, nǐ kěyǐ zài shuō yí biàn ma?',
      replyVietnamese: 'Xin lỗi, vừa rồi mình chưa nghe rõ ý bạn lắm, bạn có thể nói chậm lại một lần nữa không?',
      feedback: unclearFeedback,
      isUnclear: true,
      suggestions: getContextualSuggestions(scenarioId),
      source: 'builtin'
    };
  }

  const lower = userText.toLowerCase();
  const feedback = detectCommonVietnameseMistakes(userText);

  const has = (...keys: string[]) => keys.some((k) => userText.includes(k) || lower.includes(k));

  // Name / nationality / Vietnam (check before generic greeting so "你好，我是李林" gets a real name response!)
  if (has('叫', '我是', '名字', '越南', '来自', '哪国', 'wo jiao', 'wo shi', 'yuenan')) {
    return {
      replyHanzi: '你好呀，很高兴认识你！你学中文多久了，平时觉得口语难不难？',
      replyPinyin: 'Nǐ hǎo ya, hěn gāoxìng rènshi nǐ! Nǐ xué Zhōngwén duōjiǔ le, píngshí juéde kǒuyǔ nán bu nán?',
      replyVietnamese: 'Chào bạn nha, rất vui được làm quen! Bạn học tiếng Trung bao lâu rồi, thấy nói có khó không?',
      feedback,
      suggestions: [
        { hanzi: '我来自越南，学中文快两个月了。', pinyin: 'Wǒ láizì Yuènán, xué Zhōngwén kuài liǎng gè yuè le.', meaning: 'Mình đến từ Việt Nam, học tiếng Trung gần 2 tháng rồi.' },
        { hanzi: '我住在胡志明市，平时每天都练习说话。', pinyin: 'Wǒ zhù zài Húzhìmíng shì, píngshí měitiān dōu liànxí shuōhuà.', meaning: 'Mình sống ở TP.HCM, ngày nào cũng luyện nói.' }
      ],
      source: 'builtin'
    };
  }

  // Greeting / intro
  if (has('你好', '您好', '早', 'ni hao', 'nin hao', 'hello', 'chào', 'hi')) {
    return {
      replyHanzi: '你好呀！今天过得怎么样？你叫什么名字呢？',
      replyPinyin: 'Nǐ hǎo ya! Jīntiān guò de zěnmeyàng? Nǐ jiào shénme míngzi ne?',
      replyVietnamese: 'Chào bạn nha! Hôm nay của bạn thế nào? Bạn tên là gì thế?',
      feedback,
      suggestions: [
        { hanzi: '我今天很开心，我叫小红！', pinyin: 'Wǒ jīntiān hěn kāixīn, wǒ jiào Xiǎohóng!', meaning: 'Hôm nay mình rất vui, mình tên là Tiểu Hồng!' },
        { hanzi: '我来自越南，正在练习说中文。', pinyin: 'Wǒ láizì Yuènán, zhèngzài liànxí shuō Zhōngwén.', meaning: 'Mình đến từ Việt Nam, đang luyện nói tiếng Trung.' }
      ],
      source: 'builtin'
    };
  }

  // Price / bargaining / shipping
  if (has('多少钱', '便宜', '贵', '包邮', '打折', '优惠', 'duoshao', 'pianyi', 'gui', 'baoyou')) {
    return {
      replyHanzi: '这件质量特别好！既然你这么爽快，我给你打九折，而且包邮，怎么样？',
      replyPinyin: 'Zhè jiàn zhìliàng tèbié hǎo! Jìrán nǐ zhème shuǎngkuai, wǒ gěi nǐ dǎ jiǔ zhé, érqiě bāoyóu, zěnmeyàng?',
      replyVietnamese: 'Mẫu này chất lượng tốt lắm! Vì bạn dễ thương nên mình giảm 10% và freeship luôn, thấy sao?',
      feedback,
      suggestions: [
        { hanzi: '太好了！那我要一件白色的M码。', pinyin: 'Tài hǎo le! Nà wǒ yào yí jiàn báisè de M mǎ.', meaning: 'Tuyệt quá! Thế cho tôi 1 chiếc màu trắng size M.' },
        { hanzi: '今天下单什么时候能发货？', pinyin: 'Jīntiān xiàdān shénme shíhou néng fāhuò?', meaning: 'Hôm nay đặt đơn khi nào gửi hàng được?' }
      ],
      source: 'builtin'
    };
  }

  // Food / ordering / bill
  if (has('吃', '喝', '菜单', '辣', '面', '米饭', '火锅', '奶茶', '茶', '咖啡', '买单', 'chi', 'he', 'caidan', 'maidan')) {
    if (has('买单', '结账', '付钱', 'maidan')) {
      return {
        replyHanzi: '好的，一共一百二十块。请问您用微信扫码还是现金付款？',
        replyPinyin: 'Hǎo de, yígòng yìbǎi èrshí kuài. Qǐngwèn nín yòng Wēixìn sǎomǎ háishì xiànjīn fùkuǎn?',
        replyVietnamese: 'Vâng ạ, tổng cộng 120 tệ. Xin hỏi bạn quét mã WeChat hay trả tiền mặt?',
        feedback,
        suggestions: [
          { hanzi: '我用微信扫一扫付款。', pinyin: 'Wǒ yòng Wēixìn sǎo yì sǎo fùkuǎn.', meaning: 'Tôi dùng WeChat quét mã thanh toán.' },
          { hanzi: '菜很好吃，谢谢！', pinyin: 'Cài hěn hǎochī, xièxie!', meaning: 'Món ăn rất ngon, cảm ơn nhé!' }
        ],
        source: 'builtin'
      };
    }
    return {
      replyHanzi: '好的，记下来了！请问还要点一杯冰茶或者果汁吗？忌不忌口？',
      replyPinyin: 'Hǎo de, jì xiàlái le! Qǐngwèn hái yào diǎn yì bēi bīngchá huòzhě guǒzhī ma? Jì bu jìkǒu?',
      replyVietnamese: 'Vâng tôi ghi lại rồi! Bạn có muốn gọi thêm trà đá hay nước ép không? Có kiêng món gì không?',
      feedback,
      suggestions: [
        { hanzi: '请给我一杯少糖奶茶，不要太辣。', pinyin: 'Qǐng gěi wǒ yì bēi shǎotáng nǎichá, búyào tài là.', meaning: 'Cho tôi một ly trà sữa ít đường, đừng cay quá.' },
        { hanzi: '够了，请尽快上菜，谢谢！', pinyin: 'Gòu le, qǐng jǐnkuài shàngcài, xièxie!', meaning: 'Đủ rồi, xin lên món sớm giúp tôi, cảm ơn!' }
      ],
      source: 'builtin'
    };
  }

  // Directions / travel / metro / airport
  if (has('怎么走', '地铁', '机场', '远', '近', '推荐', '旅游', '打车', 'zenme zou', 'ditie', 'jichang')) {
    return {
      replyHanzi: '不远哦！从这里一直往前走两百米，在红绿灯往左拐就看到地铁站了，坐三站就到！',
      replyPinyin: 'Bù yuǎn o! Cóng zhèlǐ yìzhí wǎng qián zǒu liǎngbǎi mǐ, zài hónglǜdēng wǎng zuǒ guǎi jiù kàndào dìtiězhàn le, zuò sān zhàn jiù dào!',
      replyVietnamese: 'Không xa đâu! Từ đây đi thẳng 200m, tới đèn đỏ rẽ trái là thấy ga tàu điện, đi 3 trạm là tới!',
      feedback,
      suggestions: [
        { hanzi: '太感谢你了，请问需要换乘吗？', pinyin: 'Tài gǎnxiè nǐ le, qǐngwèn xūyào huànchéng ma?', meaning: 'Cảm ơn nhiều lắm, xin hỏi có cần chuyển tuyến không?' },
        { hanzi: '我明白了，祝你今天愉快！', pinyin: 'Wǒ míngbai le, zhù nǐ jīntiān yúkuài!', meaning: 'Mình hiểu rồi, chúc bạn một ngày vui vẻ!' }
      ],
      source: 'builtin'
    };
  }

  // Business / quote / sample / order
  if (has('报价', '样品', '数量', '批发', '合同', '交货', '工厂', '合作', 'baojia', 'yangpin', 'pifa')) {
    return {
      replyHanzi: '没问题！五百件以上我们可以按批发价算，而且先寄两个样品给您确认质量，七天内交货。',
      replyPinyin: 'Méi wèntí! Wǔbǎi jiàn yǐshàng wǒmen kěyǐ àn pīfā jià suàn, érqiě xiān jì liǎng gè yàngpǐn gěi nín quèrèn zhìliàng, qī tiān nèi jiāohuò.',
      replyVietnamese: 'Không vấn đề! Từ 500 chiếc trở lên bên tôi tính giá sỉ, gửi trước 2 mẫu kiểm chất lượng, giao hàng trong 7 ngày.',
      feedback,
      suggestions: [
        { hanzi: '好，我把收货地址发到你微信。', pinyin: 'Hǎo, wǒ bǎ shōuhuò dìzhǐ fā dào nǐ Wēixìn.', meaning: 'Ok, tôi gửi địa chỉ nhận hàng sang WeChat của anh.' },
        { hanzi: '请问定金需要付百分之多少？', pinyin: 'Qǐngwèn dìngjīn xūyào fù bǎifēnzhī duōshao?', meaning: 'Xin hỏi tiền cọc cần thanh toán bao nhiêu phần trăm?' }
      ],
      source: 'builtin'
    };
  }

  // Time / weekend / WeChat / busy
  if (has('几点', '周末', '有空', '忙', '在吗', '微信', '时间', 'jidian', 'zhoumo', 'youkong', 'weixin')) {
    return {
      replyHanzi: '太巧了，我周六下午也有空！那咱们三点在市中心咖啡店见面，边喝边聊吧！',
      replyPinyin: 'Tài qiǎo le, wǒ zhōuliù xiàwǔ yě yǒu kòng! Nà zánmen sān diǎn zài shìzhōngxīn kāfēidiàn jiànmiàn, biān hē biān liáo ba!',
      replyVietnamese: 'Trùng hợp quá, chiều thứ Bảy mình cũng rảnh! Vậy 3 giờ mình gặp ở quán cà phê trung tâm, vừa uống vừa tâm sự nhé!',
      feedback,
      suggestions: [
        { hanzi: '一言为定！到时候不见不散。', pinyin: 'Yìyán wéidìng! Dàoshíhou bújiàn búsàn.', meaning: 'Chốt kèo nhé! Tới lúc đó không gặp không về.' },
        { hanzi: '好的，你把位置发给我吧！', pinyin: 'Hǎo de, nǐ bǎ wèizhi fā gěi wǒ ba!', meaning: 'Ok, bạn gửi vị trí quán cho mình nhé!' }
      ],
      source: 'builtin'
    };
  }

  // Thanks / Sorry / Bye
  if (has('谢谢', '感谢', 'xiexie', 'ganxie')) {
    return {
      replyHanzi: '不客气呀，应该的！以后有任何问题随时用中文找我聊天哦！',
      replyPinyin: 'Bú kèqi ya, yīnggāi de! Yǐhòu yǒu rènhé wèntí suíshí yòng Zhōngwén zhǎo wǒ liáotiān o!',
      replyVietnamese: 'Đừng khách sáo nha, việc nên làm mà! Sau này có gì cứ nhắn tiếng Trung nói chuyện với mình nhé!',
      feedback,
      suggestions: [
        { hanzi: '你人真好，那我们明天继续聊！', pinyin: 'Nǐ rén zhēn hǎo, nà wǒmen míngtiān jìxù liáo!', meaning: 'Bạn tốt bụng quá, mai mình nói chuyện tiếp nhé!' },
        { hanzi: '再见，祝你晚安！', pinyin: 'Zàijiàn, zhù nǐ wǎn’ān!', meaning: 'Tạm biệt, chúc bạn ngủ ngon!' }
      ],
      source: 'builtin'
    };
  }

  if (has('再见', '拜拜', '晚安', '回头见', 'zaijian', 'wanan')) {
    return {
      replyHanzi: '再见啦！今天聊得很开心，记得每天坚持练习中文哦，明天见！',
      replyPinyin: 'Zàijiàn la! Jīntiān liáo de hěn kāixīn, jìde měitiān jiānchí liànxí Zhōngwén o, míngtiān jiàn!',
      replyVietnamese: 'Tạm biệt nha! Hôm nay nói chuyện vui lắm, nhớ kiên trì luyện tiếng Trung mỗi ngày nhé, mai gặp!',
      feedback,
      suggestions: [
        { hanzi: '明天见，拜拜！', pinyin: 'Míngtiān jiàn, bàibai!', meaning: 'Mai gặp nhé, bye bye!' }
      ],
      source: 'builtin'
    };
  }

  // Sleep / rest / chill at home
  if (has('睡觉', '睡懒觉', '休息', '在家', '躺', '困', 'shuijiao', 'xiuxi', 'zai jia')) {
    return {
      replyHanzi: '哈哈哈太真实了！平时那么忙，周末在家好好睡觉最舒服了！你一般早上几点起床呀？',
      replyPinyin: 'Hāhāhā tài zhēnshí le! Píngshí nàme máng, zhōumò zài jiā hǎohāo shuìjiào zuì shūfu le! Nǐ yìbān zǎoshang jǐ diǎn qǐchuáng ya?',
      replyVietnamese: 'Hahaha chân thật quá! Ngày thường bận thế, cuối tuần ở nhà ngủ nghỉ là sướng nhất rồi! Sáng bạn hay dậy lúc mấy giờ thế?',
      feedback,
      suggestions: [
        { hanzi: '周末我一般九点才起床。', pinyin: 'Zhōumò wǒ yìbān jiǔ diǎn cái qǐchuáng.', meaning: 'Cuối tuần thường 9 giờ mình mới dậy.' },
        { hanzi: '我喜欢睡到十点，然后喝杯咖啡。', pinyin: 'Wǒ xǐhuan shuì dào shí diǎn, ránhòu hē bēi kāfēi.', meaning: 'Mình thích ngủ đến 10 giờ rồi uống một ly cà phê.' }
      ],
      source: 'builtin'
    };
  }

  // Hobbies / free time / study / work / activities
  if (
    has(
      '喜欢', '看电影', '电影', '听音乐', '音乐', '看书', '读书', '游戏', '运动', '跑步', '游泳',
      '逛街', '散步', '学中文', '学习', '工作', '上班', '做饭', '唱歌', '拍照',
      'xihuan', 'dianying', 'yinyue', 'xuexi', 'gongzuo'
    )
  ) {
    return {
      replyHanzi: '哇，听起来好棒呀！我也挺喜欢的，平时既放松又有意思！那你每天大概学中文多长时间呢？',
      replyPinyin: 'Wa, tīng qǐlái hǎo bàng ya! Wǒ yě tǐng xǐhuan de, píngshí jì fàngsōng yòu yǒuyìsi! Nà nǐ měitiān dàgài xué Zhōngwén duō cháng shíjiān ne?',
      replyVietnamese: 'Oa, nghe hay ghê! Mình cũng thích lắm, vừa thư giãn vừa thú vị! Thế mỗi ngày bạn học tiếng Trung khoảng bao lâu?',
      feedback,
      suggestions: [
        { hanzi: '我每天学中文半个小时左右。', pinyin: 'Wǒ měitiān xué Zhōngwén bàn gè xiǎoshí zuǒyòu.', meaning: 'Mỗi ngày mình học tiếng Trung khoảng nửa tiếng.' },
        { hanzi: '有空我就用手机练习口语。', pinyin: 'Yǒu kòng wǒ jiù yòng shǒujī liànxí kǒuyǔ.', meaning: 'Rảnh là mình dùng điện thoại luyện nói.' }
      ],
      source: 'builtin'
    };
  }

  // Feelings / states / well-being
  if (has('很好', '挺好', '不错', '开心', '高兴', '还行', '还好', '一般', '太累', '好累', '难', '容易', 'hen hao', 'kaixin', 'bu cuo')) {
    return {
      replyHanzi: '哈哈那就太好了！保持好心情学中文会进步特别快，你最近在学哪一课呀？',
      replyPinyin: 'Hāhā nà jiù tài hǎo le! Bǎochí hǎo xīnqíng xué Zhōngwén huì jìnbù tèbié kuài, nǐ zuìjìn zài xué nǎ yí kè ya?',
      replyVietnamese: 'Haha thế thì tuyệt quá! Giữ tâm trạng vui vẻ học tiếng Trung tiến bộ nhanh lắm, dạo này bạn đang học bài nào thế?',
      feedback,
      suggestions: [
        { hanzi: '我在练习日常对话和问路。', pinyin: 'Wǒ zài liànxí rìcháng duìhuà hé wènlù.', meaning: 'Mình đang luyện hội thoại hằng ngày và hỏi đường.' },
        { hanzi: '我觉得汉语很有意思！', pinyin: 'Wǒ juéde Hànyǔ hěn yǒuyìsi!', meaning: 'Mình thấy tiếng Trung rất thú vị!' }
      ],
      source: 'builtin'
    };
  }

  // Smart contextual continuation by scenario (avoid repeating lastAiText!)
  if (scenarioId === 'free' && lastAiText && lastAiText.includes('平时周末最喜欢做什么')) {
    return {
      replyHanzi: '原来是这样！那你除了平时忙的时候，最近有没有想去哪里旅游或者吃什么美食？',
      replyPinyin: 'Yuánlái shì zhèyàng! Nà nǐ chúle píngshí máng de shíhou, zuìjìn yǒu méiyǒu xiǎng qù nǎlǐ lǚyóu huòzhě chī shénme měishí?',
      replyVietnamese: 'À ra thế! Ngoài lúc bận ra, dạo này bạn có muốn đi du lịch đâu hay ăn món ngon gì không?',
      feedback,
      suggestions: [
        { hanzi: '我想去中国吃火锅和看风景！', pinyin: 'Wǒ xiǎng qù Zhōngguó chī huǒguō hé kàn fēngjǐng!', meaning: 'Mình muốn đi Trung Quốc ăn lẩu và ngắm cảnh!' },
        { hanzi: '我周末想和朋友去喝奶茶。', pinyin: 'Wǒ zhōumò xiǎng hé péngyou qù hē nǎichá.', meaning: 'Cuối tuần mình muốn đi uống trà sữa với bạn.' }
      ],
      source: 'builtin'
    };
  }

  const fallbacks: Record<ChatScenarioId, AiTurnReply> = {
    free: {
      replyHanzi: '说得很有意思！你的中文越来越自然了，那你平时周末最喜欢做什么呢？',
      replyPinyin: 'Shuō de hěn yǒuyìsi! Nǐ de Zhōngwén yuèláiyuè zìrán le, nà nǐ píngshí zhōumò zuì xǐhuan zuò shénme ne?',
      replyVietnamese: 'Nói thú vị ghê! Tiếng Trung của bạn ngày càng tự nhiên rồi, bình thường cuối tuần bạn thích làm gì nhất?',
      feedback,
      suggestions: [
        { hanzi: '我喜欢看电影和喝咖啡。', pinyin: 'Wǒ xǐhuan kàn diànyǐng hé hē kāfēi.', meaning: 'Mình thích xem phim và uống cà phê.' },
        { hanzi: '我经常在家学习中文和听音乐。', pinyin: 'Wǒ jīngcháng zài jiā xuéxí Zhōngwén hé tīng yīnyuè.', meaning: 'Mình thường học tiếng Trung và nghe nhạc ở nhà.' }
      ],
      source: 'builtin'
    },
    restaurant: {
      replyHanzi: '明白！我们的招牌菜是番茄炒蛋和牛肉面，您要不要也来一份尝尝？',
      replyPinyin: 'Míngbai! Wǒmen de zhāopáicài shì fānqié chǎodàn hé niúròumiàn, nín yào bu yào yě lái yí fèn chángchang?',
      replyVietnamese: 'Đã rõ! Món đặc sản quán em là trứng xào cà chua và mì bò, anh/chị gọi thử một phần không ạ?',
      feedback,
      suggestions: [
        { hanzi: '好，请给我来一份番茄炒蛋和米饭。', pinyin: 'Hǎo, qǐng gěi wǒ lái yí fèn fānqié chǎodàn hé mǐfàn.', meaning: 'Được, cho tôi một phần trứng xào cà chua và cơm.' },
        { hanzi: '服务员，请问一共多少钱？我要买单。', pinyin: 'Fúwùyuán, qǐngwèn yígòng duōshao qián? Wǒ yào mǎidān.', meaning: 'Phục vụ ơi tổng cộng bao nhiêu tiền? Tôi tính tiền.' }
      ],
      source: 'builtin'
    },
    shopping: {
      replyHanzi: '这款现在非常受欢迎，有白色、粉色和黑色，现在买两件还可以立减三十块哦！',
      replyPinyin: 'Zhè kuǎn xiànzài fēicháng shòu huānyíng, yǒu báisè, fěnsè hé hēisè, xiànzài mǎi liǎng jiàn hái kěyǐ lìjiǎn sānshí kuài o!',
      replyVietnamese: 'Mẫu này đang cực hot, có trắng, hồng và đen, mua 2 cái được giảm thẳng 30 tệ luôn ạ!',
      feedback,
      suggestions: [
        { hanzi: '我要粉色的，请问可以包邮吗？', pinyin: 'Wǒ yào fěnsè de, qǐngwèn kěyǐ bāoyóu ma?', meaning: 'Mình lấy màu hồng, xin hỏi có freeship không?' },
        { hanzi: '如果不合适可以退换货吗？', pinyin: 'Rúguǒ bù héshì kěyǐ tuìhuànhuò ma?', meaning: 'Nếu không vừa có đổi trả được không?' }
      ],
      source: 'builtin'
    },
    travel: {
      replyHanzi: '放心吧，这里交通非常方便，用手机地图或者坐地铁几分钟就能到达！你还需要问什么路吗？',
      replyPinyin: 'Fàngxīn ba, zhèlǐ jiāotōng fēicháng fāngbiàn, yòng shǒujī dìtú huòzhě zuò dìtiě jǐ fēnzhōng jiù néng dàodá! Nǐ hái xūyào wèn shénme lù ma?',
      replyVietnamese: 'Yên tâm nha, giao thông ở đây rất tiện, xem bản đồ hoặc đi tàu điện mấy phút là tới! Bạn còn cần hỏi đường nào nữa không?',
      feedback,
      suggestions: [
        { hanzi: '请问去机场坐几号线地铁？', pinyin: 'Qǐngwèn qù jīchǎng zuò jǐ hàoxiàn dìtiě?', meaning: 'Xin hỏi đi sân bay đi tàu điện tuyến mấy?' },
        { hanzi: '谢谢你的帮助，祝你开心！', pinyin: 'Xièxie nǐ de bāngzhù, zhù nǐ kāixīn!', meaning: 'Cảm ơn sự giúp đỡ của bạn, chúc bạn vui vẻ!' }
      ],
      source: 'builtin'
    },
    wechat: {
      replyHanzi: '哈哈哈收到啦！那你下班以后给我发消息，我们再约具体时间哈！',
      replyPinyin: 'Hāhāhā shōudào la! Nà nǐ xiàbān yǐhòu gěi wǒ fā xiāoxi, wǒmen zài yuē jùtǐ shíjiān ha!',
      replyVietnamese: 'Hahaha đã nhận nha! Thế tan làm bạn nhắn tin cho mình, rồi mình chốt giờ cụ thể nhé!',
      feedback,
      suggestions: [
        { hanzi: '好呀，我六点下班就回复你！', pinyin: 'Hǎo ya, wǒ liù diǎn xiàbān jiù huífù nǐ!', meaning: 'Ok nha, 6 giờ tan làm mình rep bạn ngay!' },
        { hanzi: '我现在不方便听语音，咱们打字聊吧。', pinyin: 'Wǒ xiànzài bù fāngbiàn tīng yǔyīn, zánmen dǎzì liáo ba.', meaning: 'Giờ mình không tiện nghe voice, mình nhắn chữ nhé.' }
      ],
      source: 'builtin'
    },
    business: {
      replyHanzi: '好的，我们非常重视长期合作。请告诉我您的具体需求，我马上为您准备详细报价和交货方案。',
      replyPinyin: 'Hǎo de, wǒmen fēicháng zhòngshì chángqī hézuò. Qǐng gàosu wǒ nín de jùtǐ xūqiú, wǒ mǎshàng wèi nín zhǔnbèi xiángxì bàojià hé jiāohuò fāng’àn.',
      replyVietnamese: 'Vâng, bên tôi rất coi trọng hợp tác lâu dài. Xin cho biết nhu cầu cụ thể, tôi sẽ gửi báo giá và lịch giao hàng ngay.',
      feedback,
      suggestions: [
        { hanzi: '请先寄两个样品检查质量。', pinyin: 'Qǐng xiān jì liǎng gè yàngpǐn jiǎnchá zhìliàng.', meaning: 'Xin gửi trước 2 mẫu kiểm tra chất lượng.' },
        { hanzi: '没问题的话，下周我们签合同！', pinyin: 'Méi wèntí de huà, xiàzhōu wǒmen qiān hétong!', meaning: 'Nếu ổn hết thì tuần sau mình ký hợp đồng!' }
      ],
      source: 'builtin'
    }
  };

  return fallbacks[scenarioId];
}

export async function generateAiChatReply(
  userText: string,
  scenario: ChatScenario,
  history: { role: 'user' | 'ai'; text: string }[]
): Promise<AiTurnReply> {
  const lastAiText = [...history].reverse().find((m) => m.role === 'ai')?.text;
  const apiKey =
    typeof localStorage !== 'undefined' ? localStorage.getItem(GEMINI_KEY_STORAGE)?.trim() : undefined;
  if (!apiKey) {
    return buildBuiltinReply(userText, scenario.id, lastAiText);
  }

  try {
    const recentHistory = history
      .slice(-6)
      .map((m) => `${m.role === 'user' ? 'Học viên' : scenario.partnerName}: ${m.text}`)
      .join('\n');

    const systemPrompt = `Bạn là ${scenario.partnerName} (${scenario.roleDesc}), đang trò chuyện tự nhiên bằng tiếng Trung giản thể (trình độ HSK 1-3, ngắn gọn 1-2 câu) với một người Việt Nam đang học tiếng Trung.
Lịch sử gần đây:
${recentHistory}

Học viên vừa nói/nhắn: "${userText}"

QUY TẮC QUAN TRỌNG:
1. Nếu câu học viên bị lỗi nhận diện giọng nói (lẫn chữ cái lạ như Lt, từ ghép vô nghĩa), lạc đề hoàn toàn so với câu hỏi trước, hoặc sai ngữ pháp: TUYỆT ĐỐI KHÔNG khen "phát âm tốt/nói hay". Hãy đặt "isUnclear": true (nếu vô nghĩa/lẫn tạp âm/lạc đề), trả lời lịch sự bằng tiếng Trung mời nói rõ lại, và góp ý thẳng thắn, dễ hiểu bằng tiếng Việt trong "feedback".
2. Luôn trả về "userPinyin" (Pinyin có dấu thanh điệu cho câu của học viên) và "userVietnamese" (dịch nghĩa tiếng Việt sát với những gì học viên vừa nói/nhắn).

Hãy trả lời DUY NHẤT dưới dạng JSON hợp lệ (không bọc markdown):
{
  "userPinyin": "Pinyin có dấu thanh điệu chuẩn cho câu học viên vừa nói/nhắn",
  "userVietnamese": "Nghĩa tiếng Việt của câu học viên vừa nói/nhắn",
  "isUnclear": false,
  "replyHanzi": "Câu trả lời tự nhiên bằng chữ Hán giản thể (1-2 câu)",
  "replyPinyin": "Pinyin có dấu thanh điệu chuẩn cho replyHanzi",
  "replyVietnamese": "Dịch nghĩa tiếng Việt tự nhiên cho replyHanzi",
  "feedback": "Nếu học viên có lỗi ngữ pháp/từ vựng/lẫn ký tự lạ/lạc đề thì góp ý ngắn 1 câu bằng tiếng Việt, nếu câu tự nhiên thì để chuỗi rỗng",
  "suggestions": [
    { "hanzi": "Gợi ý 1 học viên có thể đáp lại", "pinyin": "Pinyin gợi ý 1", "meaning": "Nghĩa Việt gợi ý 1" },
    { "hanzi": "Gợi ý 2 học viên có thể đáp lại", "pinyin": "Pinyin gợi ý 2", "meaning": "Nghĩa Việt gợi ý 2" }
  ]
}`;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller?.signal,
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: systemPrompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.5 }
        })
      }
    );
    if (timeoutId) clearTimeout(timeoutId);

    if (!res.ok) {
      return buildBuiltinReply(userText, scenario.id, lastAiText);
    }

    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(rawText);

    if (parsed.replyHanzi && parsed.replyPinyin && parsed.replyVietnamese) {
      const unclearFromRule = detectGarbledChatInput(userText, lastAiText);
      const isUnclear = Boolean(parsed.isUnclear || unclearFromRule);
      return {
        replyHanzi: parsed.replyHanzi,
        replyPinyin: parsed.replyPinyin,
        replyVietnamese: parsed.replyVietnamese,
        feedback: parsed.feedback || unclearFromRule || undefined,
        userPinyin: parsed.userPinyin || undefined,
        userVietnamese: parsed.userVietnamese || undefined,
        isUnclear,
        suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, 3) : [],
        source: 'gemini'
      };
    }
  } catch {
    // Graceful fallback to built-in bilingual partner
  }

  return buildBuiltinReply(userText, scenario.id, lastAiText);
}
