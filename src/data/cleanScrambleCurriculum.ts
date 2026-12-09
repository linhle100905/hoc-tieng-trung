export interface CleanScrambleItem {
  hanzi: string;
  pinyin: string;
  meaning: string;
  hanziBlocks: string[];
  pinyinBlocks: string[];
  tier: 1 | 2 | 3; // 1 = Dễ & Ngắn (2–4 tiếng), 2 = Trung bình (5–7 tiếng), 3 = Nâng cao (8+ tiếng)
}

function item(
  tier: 1 | 2 | 3,
  hanziBlocks: string[],
  pinyinBlocks: string[],
  meaning: string
): CleanScrambleItem {
  return {
    hanzi: hanziBlocks.join(''),
    pinyin: pinyinBlocks.join(' '),
    meaning,
    hanziBlocks,
    pinyinBlocks,
    tier
  };
}

/**
 * 18 graded scramble sentences per Level (Levels 1–28 = 504 sentences):
 * - Tier 1 (0..5): Easy & Short (2–4 chars, Hanzi tile assembly)
 * - Tier 2 (6..11): Medium (4–7 chars, Hanzi & Pinyin assembly)
 * - Tier 3 (12..17): Advanced / Longer (7+ chars or multi-clause)
 * Every single character belongs strictly to LEVEL_0_STARTER_CHARS + cumulative bank.words[1..L].
 */
export const CLEAN_SCRAMBLE_BY_LEVEL: Record<number, CleanScrambleItem[]> = {
  1: [
    item(1, ['你', '好'], ['nǐ', 'hǎo'], 'Xin chào bạn!'),
    item(1, ['您', '好'], ['nín', 'hǎo'], 'Chào ngài / Chào anh chị!'),
    item(1, ['请', '进'], ['qǐng', 'jìn'], 'Mời vào!'),
    item(1, ['请', '坐'], ['qǐng', 'zuò'], 'Mời ngồi!'),
    item(1, ['晚', '安'], ['wǎn', 'ān'], 'Chúc ngủ ngon!'),
    item(1, ['再', '见'], ['zài', 'jiàn'], 'Tạm biệt!'),

    item(2, ['我', '很', '好'], ['wǒ', 'hěn', 'hǎo'], 'Tôi rất khỏe!'),
    item(2, ['你', '好', '吗'], ['nǐ', 'hǎo', 'ma'], 'Bạn có khỏe không?'),
    item(2, ['谢', '谢', '你'], ['xiè', 'xie', 'nǐ'], 'Cảm ơn bạn!'),
    item(2, ['不', '客', '气'], ['bú', 'kè', 'qi'], 'Không có chi / Đừng khách sáo!'),
    item(2, ['没', '关', '系'], ['méi', 'guān', 'xi'], 'Không sao đâu!'),
    item(2, ['好', '久', '不', '见'], ['hǎo', 'jiǔ', 'bú', 'jiàn'], 'Lâu rồi không gặp!'),

    item(3, ['早', '上', '好', '，', '我', '很', '好'], ['zǎo', 'shang', 'hǎo', 'wǒ', 'hěn', 'hǎo'], 'Chào buổi sáng, tôi rất khỏe!'),
    item(3, ['打', '扰', '一', '下', '，', '您', '好'], ['dǎ', 'rǎo', 'yí', 'xià', 'nín', 'hǎo'], 'Xin làm phiền chút, chào ngài!'),
    item(3, ['对', '不', '起', '，', '麻', '烦', '你', '了'], ['duì', 'bu', 'qǐ', 'má', 'fan', 'nǐ', 'le'], 'Xin lỗi, làm phiền bạn rồi!'),
    item(3, ['我', '最', '近', '马', '马', '虎', '虎'], ['wǒ', 'zuì', 'jìn', 'mǎ', 'ma', 'hū', 'hū'], 'Dạo này tôi bình thường thôi!'),
    item(3, ['没', '关', '系', '，', '请', '进', '请', '坐'], ['méi', 'guān', 'xi', 'qǐng', 'jìn', 'qǐng', 'zuò'], 'Không sao đâu, mời vào mời ngồi!'),
    item(3, ['明', '天', '见', '，', '晚', '上', '好'], ['míng', 'tiān', 'jiàn', 'wǎn', 'shang', 'hǎo'], 'Mai gặp nhé, chúc buổi tối vui!')
  ],
  2: [
    item(1, ['我', '姓', '胡'], ['wǒ', 'xìng', 'Hú'], 'Tôi họ Hồ.'),
    item(1, ['你', '叫', '什', '么'], ['nǐ', 'jiào', 'shén', 'me'], 'Bạn tên gì?'),
    item(1, ['我', '是', '学', '生'], ['wǒ', 'shì', 'xué', 'sheng'], 'Tôi là học sinh.'),
    item(1, ['他', '是', '老', '师'], ['tā', 'shì', 'lǎo', 'shī'], 'Anh ấy là thầy giáo.'),
    item(1, ['我', '在', '河', '内'], ['wǒ', 'zài', 'Hé', 'nèi'], 'Tôi đang ở Hà Nội.'),
    item(1, ['认', '识', '你', '很', '好'], ['rèn', 'shi', 'nǐ', 'hěn', 'hǎo'], 'Làm quen với bạn thật tốt!'),

    item(2, ['我', '是', '越', '南', '人'], ['wǒ', 'shì', 'Yuè', 'nán', 'rén'], 'Tôi là người Việt Nam.'),
    item(2, ['你', '是', '哪', '国', '人'], ['nǐ', 'shì', 'nǎ', 'guó', 'rén'], 'Bạn là người nước nào?'),
    item(2, ['我', '来', '自', '越', '南'], ['wǒ', 'lái', 'zì', 'Yuè', 'nán'], 'Tôi đến từ Việt Nam.'),
    item(2, ['认', '识', '你', '很', '高', '兴'], ['rèn', 'shi', 'nǐ', 'hěn', 'gāo', 'xìng'], 'Rất vui được làm quen với bạn!'),
    item(2, ['他', '是', '中', '国', '老', '师'], ['tā', 'shì', 'Zhōng', 'guó', 'lǎo', 'shī'], 'Anh ấy là giáo viên Trung Quốc.'),
    item(2, ['我', '不', '是', '美', '国', '人'], ['wǒ', 'bú', 'shì', 'Měi', 'guó', 'rén'], 'Tôi không phải người Mỹ.'),

    item(3, ['我', '来', '自', '越', '南', '河', '内'], ['wǒ', 'lái', 'zì', 'Yuè', 'nán', 'Hé', 'nèi'], 'Tôi đến từ Hà Nội, Việt Nam.'),
    item(3, ['我', '住', '在', '胡', '志', '明', '市'], ['wǒ', 'zhù', 'zài', 'Hú', 'zhì', 'míng', 'shì'], 'Tôi sống ở Thành phố Hồ Chí Minh.'),
    item(3, ['他', '是', '中', '国', '工', '程', '师'], ['tā', 'shì', 'Zhōng', 'guó', 'gōng', 'chéng', 'shī'], 'Anh ấy là kỹ sư Trung Quốc.'),
    item(3, ['我', '介', '绍', '我', '的', '老', '师'], ['wǒ', 'jiè', 'shào', 'wǒ', 'de', 'lǎo', 'shī'], 'Tôi giới thiệu thầy giáo của tôi.'),
    item(3, ['你', '认', '识', '日', '本', '学', '生', '吗'], ['nǐ', 'rèn', 'shi', 'Rì', 'běn', 'xué', 'sheng', 'ma'], 'Bạn có quen học sinh Nhật Bản không?'),
    item(3, ['她', '来', '自', '韩', '国', '，', '叫', '小', '美'], ['tā', 'lái', 'zì', 'Hán', 'guó', 'jiào', 'Xiǎo', 'měi'], 'Cô ấy đến từ Hàn Quốc, tên Tiểu Mỹ.')
  ],
  3: [
    item(1, ['现', '在', '几', '点'], ['xiàn', 'zài', 'jǐ', 'diǎn'], 'Bây giờ mấy giờ?'),
    item(1, ['今', '天', '几', '号'], ['jīn', 'tiān', 'jǐ', 'hào'], 'Hôm nay mùng mấy?'),
    item(1, ['两', '点', '半'], ['liǎng', 'diǎn', 'bàn'], '2 giờ rưỡi'),
    item(1, ['星', '期', '五'], ['xīng', 'qī', 'wǔ'], 'Thứ Sáu'),
    item(1, ['下', '午', '见'], ['xià', 'wǔ', 'jiàn'], 'Chiều gặp nhé!'),
    item(1, ['我', '很', '准', '时'], ['wǒ', 'hěn', 'zhǔn', 'shí'], 'Tôi rất đúng giờ.'),

    item(2, ['现', '在', '八', '点', '半'], ['xiàn', 'zài', 'bā', 'diǎn', 'bàn'], 'Bây giờ 8 giờ rưỡi.'),
    item(2, ['今', '天', '星', '期', '几'], ['jīn', 'tiān', 'xīng', 'qī', 'jǐ'], 'Hôm nay thứ mấy?'),
    item(2, ['明', '天', '是', '周', '末'], ['míng', 'tiān', 'shì', 'zhōu', 'mò'], 'Ngày mai là cuối tuần.'),
    item(2, ['今', '天', '十', '月', '一', '号'], ['jīn', 'tiān', 'shí', 'yuè', 'yī', 'hào'], 'Hôm nay mùng 1 tháng 10.'),
    item(2, ['我', '的', '生', '日', '在', '五', '月'], ['wǒ', 'de', 'shēng', 'rì', 'zài', 'wǔ', 'yuè'], 'Sinh nhật tôi vào tháng Năm.'),
    item(2, ['昨', '天', '上', '午', '九', '点'], ['zuó', 'tiān', 'shàng', 'wǔ', 'jiǔ', 'diǎn'], '9 giờ sáng hôm qua.'),

    item(3, ['我', '们', '明', '天', '下', '午', '三', '点', '见'], ['wǒ', 'men', 'míng', 'tiān', 'xià', 'wǔ', 'sān', 'diǎn', 'jiàn'], 'Chiều mai 3 giờ chúng ta gặp nhau.'),
    item(3, ['现', '在', '九', '点', '一', '刻', '，', '很', '早'], ['xiàn', 'zài', 'jiǔ', 'diǎn', 'yí', 'kè', 'hěn', 'zǎo'], 'Bây giờ 9 giờ 15 phút, còn rất sớm.'),
    item(3, ['上', '午', '十', '点', '半', '见', '，', '请', '准', '时'], ['shàng', 'wǔ', 'shí', 'diǎn', 'bàn', 'jiàn', 'qǐng', 'zhǔn', 'shí'], '10 giờ rưỡi sáng gặp, xin hãy đúng giờ.'),
    item(3, ['我', '明', '天', '学', '两', '个', '小', '时'], ['wǒ', 'míng', 'tiān', 'xué', 'liǎng', 'gè', 'xiǎo', 'shí'], 'Ngày mai tôi học hai tiếng.'),
    item(3, ['这', '个', '星', '期', '日', '是', '我', '生', '日'], ['zhè', 'gè', 'xīng', 'qī', 'rì', 'shì', 'wǒ', 'shēng', 'rì'], 'Chủ nhật tuần này là sinh nhật tôi.'),
    item(3, ['明', '年', '十', '二', '月', '我', '去', '中', '国'], ['míng', 'nián', 'shí', 'èr', 'yuè', 'wǒ', 'qù', 'Zhōng', 'guó'], 'Tháng 12 năm sau tôi đi Trung Quốc.')
  ],
  4: [
    item(1, ['请', '点', '菜'], ['qǐng', 'diǎn', 'cài'], 'Mời gọi món!'),
    item(1, ['给', '我', '水'], ['gěi', 'wǒ', 'shuǐ'], 'Cho tôi nước.'),
    item(1, ['很', '好', '吃'], ['hěn', 'hǎo', 'chī'], 'Rất ngon!'),
    item(1, ['我', '要', '汤'], ['wǒ', 'yào', 'tāng'], 'Tôi lấy canh.'),
    item(1, ['请', '打', '包'], ['qǐng', 'dǎ', 'bāo'], 'Xin gói mang về!'),
    item(1, ['要', '买', '单'], ['yào', 'mǎi', 'dān'], 'Muốn thanh toán!'),

    item(2, ['我', '想', '看', '菜', '单'], ['wǒ', 'xiǎng', 'kàn', 'cài', 'dān'], 'Tôi muốn xem thực đơn.'),
    item(2, ['我', '要', '一', '个', '位', '子'], ['wǒ', 'yào', 'yí', 'gè', 'wèi', 'zi'], 'Tôi cần một chỗ ngồi.'),
    item(2, ['我', '想', '喝', '奶', '茶'], ['wǒ', 'xiǎng', 'hē', 'nǎi', 'chá'], 'Tôi muốn uống trà sữa.'),
    item(2, ['我', '不', '要', '冰', '块'], ['wǒ', 'bú', 'yào', 'bīng', 'kuài'], 'Tôi không lấy đá viên.'),
    item(2, ['我', '不', '太', '吃', '辣'], ['wǒ', 'bú', 'tài', 'chī', 'là'], 'Tôi không ăn được cay lắm.'),
    item(2, ['这', '个', '饺', '子', '好', '吃'], ['zhè', 'gè', 'jiǎo', 'zi', 'hǎo', 'chī'], 'Món sủi cảo này rất ngon.'),

    item(3, ['服', '务', '员', '，', '请', '给', '我', '菜', '单'], ['fú', 'wù', 'yuán', 'qǐng', 'gěi', 'wǒ', 'cài', 'dān'], 'Phục vụ ơi, cho tôi xin thực đơn!'),
    item(3, ['我', '想', '吃', '牛', '肉', '面', '和', '米', '饭'], ['wǒ', 'xiǎng', 'chī', 'niú', 'ròu', 'miàn', 'hé', 'mǐ', 'fàn'], 'Tôi muốn ăn mì bò và cơm trắng.'),
    item(3, ['请', '给', '我', '一', '个', '勺', '子', '和', '筷', '子'], ['qǐng', 'gěi', 'wǒ', 'yí', 'gè', 'sháo', 'zi', 'hé', 'kuài', 'zi'], 'Xin cho tôi một cái thìa và đôi đũa.'),
    item(3, ['我', '不', '要', '香', '菜', '，', '谢', '谢', '你'], ['wǒ', 'bú', 'yào', 'xiāng', 'cài', 'xiè', 'xie', 'nǐ'], 'Tôi không lấy rau mùi, cảm ơn bạn!'),
    item(3, ['服', '务', '员', '，', '我', '们', '现', '在', '买', '单'], ['fú', 'wù', 'yuán', 'wǒ', 'men', 'xiàn', 'zài', 'mǎi', 'dān'], 'Phục vụ ơi, chúng tôi thanh toán bây giờ!'),
    item(3, ['这', '个', '菜', '太', '好', '吃', '了', '，', '打', '包', '吧'], ['zhè', 'gè', 'cài', 'tài', 'hǎo', 'chī', 'le', 'dǎ', 'bāo', 'ba'], 'Món này ngon quá, gói mang về nhé!')
  ],
  5: [
    item(1, ['太', '贵', '了'], ['tài', 'guì', 'le'], 'Đắt quá rồi!'),
    item(1, ['多', '少', '钱'], ['duō', 'shao', 'qián'], 'Bao nhiêu tiền?'),
    item(1, ['能', '打', '折', '吗'], ['néng', 'dǎ', 'zhé', 'ma'], 'Có giảm giá không?'),
    item(1, ['买', '水', '果'], ['mǎi', 'shuǐ', 'guǒ'], 'Mua trái cây'),
    item(1, ['大', '号', '的'], ['dà', 'hào', 'de'], 'Size lớn'),
    item(1, ['很', '划', '算'], ['hěn', 'huá', 'suàn'], 'Rất hời / rất đáng tiền!'),

    item(2, ['这', '个', '多', '少', '钱'], ['zhè', 'gè', 'duō', 'shao', 'qián'], 'Cái này bao nhiêu tiền?'),
    item(2, ['苹', '果', '十', '块', '一', '斤'], ['píng', 'guǒ', 'shí', 'kuài', 'yì', 'jīn'], 'Táo 10 tệ một cân.'),
    item(2, ['可', '以', '便', '宜', '点', '吗'], ['kě', 'yǐ', 'pián', 'yi', 'diǎn', 'ma'], 'Có thể rẻ hơn chút không?'),
    item(2, ['我', '想', '试', '穿', '衣', '服'], ['wǒ', 'xiǎng', 'shì', 'chuān', 'yī', 'fu'], 'Tôi muốn mặc thử quần áo.'),
    item(2, ['有', '大', '号', '的', '衣', '服', '吗'], ['yǒu', 'dà', 'hào', 'de', 'yī', 'fu', 'ma'], 'Có quần áo size lớn không?'),
    item(2, ['我', '用', '现', '金', '付', '款'], ['wǒ', 'yòng', 'xiàn', 'jīn', 'fù', 'kuǎn'], 'Tôi trả bằng tiền mặt.'),

    item(3, ['这', '个', '衣', '服', '太', '贵', '了', '，', '便', '宜', '点', '吧'], ['zhè', 'gè', 'yī', 'fu', 'tài', 'guì', 'le', 'pián', 'yi', 'diǎn', 'ba'], 'Áo này đắt quá, bớt chút đi!'),
    item(3, ['我', '买', '两', '斤', '苹', '果', '，', '多', '少', '钱'], ['wǒ', 'mǎi', 'liǎng', 'jīn', 'píng', 'guǒ', 'duō', 'shao', 'qián'], 'Tôi mua hai cân táo, bao nhiêu tiền?'),
    item(3, ['请', '问', '这', '个', '颜', '色', '有', '大', '号', '吗'], ['qǐng', 'wèn', 'zhè', 'gè', 'yán', 'sè', 'yǒu', 'dà', 'hào', 'ma'], 'Xin hỏi màu này có size L không?'),
    item(3, ['这', '是', '找', '零', '和', '收', '据', '，', '谢', '谢'], ['zhè', 'shì', 'zhǎo', 'líng', 'hé', 'shōu', 'jù', 'xiè', 'xie'], 'Đây là tiền thừa và biên lai, cảm ơn!'),
    item(3, ['今', '天', '水', '果', '打', '折', '，', '真', '划', '算'], ['jīn', 'tiān', 'shuǐ', 'guǒ', 'dǎ', 'zhé', 'zhēn', 'huá', 'suàn'], 'Hôm nay trái cây giảm giá, thật hời quá!'),
    item(3, ['请', '问', '这', '个', '可', '以', '退', '换', '吗'], ['qǐng', 'wèn', 'zhè', 'gè', 'kě', 'yǐ', 'tuì', 'huàn', 'ma'], 'Xin hỏi món này có đổi trả được không?')
  ],
  6: [
    item(1, ['怎', '么', '走'], ['zěn', 'me', 'zǒu'], 'Đi như thế nào?'),
    item(1, ['在', '哪儿'], ['zài', 'nǎr'], 'Ở đâu?'),
    item(1, ['一', '直', '走'], ['yì', 'zhí', 'zǒu'], 'Đi thẳng.'),
    item(1, ['向', '左', '拐'], ['xiàng', 'zuǒ', 'guǎi'], 'Rẽ trái.'),
    item(1, ['向', '右', '拐'], ['xiàng', 'yòu', 'guǎi'], 'Rẽ phải.'),
    item(1, ['到', '了', '吗'], ['dào', 'le', 'ma'], 'Tới nơi chưa?'),

    item(2, ['地', '铁', '站', '在', '哪儿'], ['dì', 'tiě', 'zhàn', 'zài', 'nǎr'], 'Ga tàu điện ngầm ở đâu?'),
    item(2, ['公', '交', '车', '站', '在', '对', '面'], ['gōng', 'jiāo', 'chē', 'zhàn', 'zài', 'duì', 'miàn'], 'Trạm xe buýt ở đối diện.'),
    item(2, ['一', '直', '走', '，', '过', '马', '路'], ['yì', 'zhí', 'zǒu', 'guò', 'mǎ', 'lù'], 'Đi thẳng rồi băng qua đường.'),
    item(2, ['十', '字', '路', '口', '向', '左', '拐'], ['shí', 'zì', 'lù', 'kǒu', 'xiàng', 'zuǒ', 'guǎi'], 'Đến ngã tư thì rẽ trái.'),
    item(2, ['我', '坐', '出', '租', '车', '去', '机', '场'], ['wǒ', 'zuò', 'chū', 'zū', 'chē', 'qù', 'jī', 'chǎng'], 'Tôi đi taxi ra sân bay.'),
    item(2, ['今', '天', '早', '上', '有', '点', '堵', '车'], ['jīn', 'tiān', 'zǎo', 'shang', 'yǒu', 'diǎn', 'dǔ', 'chē'], 'Sáng nay hơi tắc đường một chút.'),

    item(3, ['请', '问', '去', '火', '车', '站', '怎', '么', '走'], ['qǐng', 'wèn', 'qù', 'huǒ', 'chē', 'zhàn', 'zěn', 'me', 'zǒu'], 'Xin hỏi đường tới ga tàu hỏa đi thế nào?'),
    item(3, ['附', '近', '有', '地', '铁', '站', '吗', '，', '在', '哪儿'], ['fù', 'jìn', 'yǒu', 'dì', 'tiě', 'zhàn', 'ma', 'zài', 'nǎr'], 'Gần đây có ga tàu điện ngầm không, ở đâu thế?'),
    item(3, ['过', '了', '红', '绿', '灯', '再', '向', '右', '拐', '就', '到', '了'], ['guò', 'le', 'hóng', 'lǜ', 'dēng', 'zài', 'xiàng', 'yòu', 'guǎi', 'jiù', 'dào', 'le'], 'Qua đèn xanh đèn đỏ rồi rẽ phải là tới.'),
    item(3, ['从', '这儿', '走', '去', '地', '铁', '站', '要', '十', '分', '钟'], ['cóng', 'zhèr', 'zǒu', 'qù', 'dì', 'tiě', 'zhàn', 'yào', 'shí', 'fēn', 'zhōng'], 'Từ đây đi bộ tới ga tàu điện hết 10 phút.'),
    item(3, ['去', '机', '场', '坐', '地', '铁', '不', '堵', '车', '，', '很', '好'], ['qù', 'jī', 'chǎng', 'zuò', 'dì', 'tiě', 'bù', 'dǔ', 'chē', 'hěn', 'hǎo'], 'Đi sân bay bằng tàu điện không tắc đường, rất tốt.'),
    item(3, ['十', '字', '路', '口', '对', '面', '有', '水', '果', '和', '奶', '茶'], ['shí', 'zì', 'lù', 'kǒu', 'duì', 'miàn', 'yǒu', 'shuǐ', 'guǒ', 'hé', 'nǎi', 'chá'], 'Đối diện ngã tư có trái cây và trà sữa.')
  ],
  7: [
    item(1, ['我', '要', '退', '房'], ['wǒ', 'yào', 'tuì', 'fáng'], 'Tôi muốn trả phòng.'),
    item(1, ['请', '给', '房', '卡'], ['qǐng', 'gěi', 'fáng', 'kǎ'], 'Xin đưa thẻ phòng.'),
    item(1, ['电', '梯', '在', '这'], ['diàn', 'tī', 'zài', 'zhè'], 'Thang máy ở đây.'),
    item(1, ['有', '热', '水', '吗'], ['yǒu', 'rè', 'shuǐ', 'ma'], 'Có nước nóng không?'),
    item(1, ['请', '打', '扫'], ['qǐng', 'dǎ', 'sǎo'], 'Xin dọn phòng giúp.'),
    item(1, ['早', '餐', '几', '点'], ['zǎo', 'cān', 'jǐ', 'diǎn'], 'Bữa sáng mấy giờ?'),

    item(2, ['我', '预', '订', '了', '酒', '店'], ['wǒ', 'yù', 'dìng', 'le', 'jiǔ', 'diàn'], 'Tôi đã đặt trước khách sạn.'),
    item(2, ['我', '要', '一', '个', '单', '人', '间'], ['wǒ', 'yào', 'yí', 'gè', 'dān', 'rén', 'jiān'], 'Tôi cần một phòng đơn.'),
    item(2, ['请', '办', '理', '入', '住', '吧'], ['qǐng', 'bàn', 'lǐ', 'rù', 'zhù', 'ba'], 'Xin làm thủ tục nhận phòng!'),
    item(2, ['这', '是', '我', '的', '护', '照'], ['zhè', 'shì', 'wǒ', 'de', 'hù', 'zhào'], 'Đây là hộ chiếu của tôi.'),
    item(2, ['空', '调', '密', '码', '是', '什', '么'], ['kōng', 'tiáo', 'mì', 'mǎ', 'shì', 'shén', 'me'], 'Mật khẩu / điều khiển là gì?'),
    item(2, ['请', '给', '我', '酒', '店', '的', '发', '票'], ['qǐng', 'gěi', 'wǒ', 'jiǔ', 'diàn', 'de', 'fā', 'piào'], 'Xin cho tôi hóa đơn của khách sạn.'),

    item(3, ['我', '预', '订', '了', '一', '个', '双', '人', '间', '，', '两', '天'], ['wǒ', 'yù', 'dìng', 'le', 'yí', 'gè', 'shuāng', 'rén', 'jiān', 'liǎng', 'tiān'], 'Tôi đã đặt một phòng đôi, hai ngày.'),
    item(3, ['请', '问', '早', '餐', '上', '午', '几', '点', '到', '几', '点'], ['qǐng', 'wèn', 'zǎo', 'cān', 'shàng', 'wǔ', 'jǐ', 'diǎn', 'dào', 'jǐ', 'diǎn'], 'Xin hỏi bữa sáng phục vụ từ mấy giờ đến mấy giờ?'),
    item(3, ['我', '的', '房', '间', '没', '有', '热', '水', '，', '请', '看', '看'], ['wǒ', 'de', 'fáng', 'jiān', 'méi', 'yǒu', 'rè', 'shuǐ', 'qǐng', 'kàn', 'kan'], 'Phòng tôi không có nước nóng, xin kiểm tra giúp.'),
    item(3, ['行', '李', '可', '以', '在', '酒', '店', '前', '面', '吗'], ['xíng', 'li', 'kě', 'yǐ', 'zài', 'jiǔ', 'diàn', 'qián', 'miàn', 'ma'], 'Hành lý có để ở phía trước khách sạn được không?'),
    item(3, ['我', '明', '天', '十', '二', '点', '退', '房', '，', '要', '退', '押', '金'], ['wǒ', 'míng', 'tiān', 'shí', 'èr', 'diǎn', 'tuì', 'fáng', 'yào', 'tuì', 'yā', 'jīn'], 'Ngày mai 12 giờ tôi trả phòng, cần lấy lại tiền cọc.'),
    item(3, ['请', '问', '电', '梯', '在', '哪儿', '，', '我', '有', '大', '行', '李'], ['qǐng', 'wèn', 'diàn', 'tī', 'zài', 'nǎr', 'wǒ', 'yǒu', 'dà', 'xíng', 'li'], 'Xin hỏi thang máy ở đâu, tôi có hành lý to.')
  ],
  8: [
    item(1, ['我', '生', '病', '了'], ['wǒ', 'shēng', 'bìng', 'le'], 'Tôi bị ốm rồi.'),
    item(1, ['我', '头', '疼'], ['wǒ', 'tóu', 'téng'], 'Tôi bị đau đầu.'),
    item(1, ['我', '发', '烧', '了'], ['wǒ', 'fā', 'shāo', 'le'], 'Tôi bị sốt rồi.'),
    item(1, ['我', '感', '冒', '了'], ['wǒ', 'gǎn', 'mào', 'le'], 'Tôi bị cảm cúm rồi.'),
    item(1, ['多', '吃', '药'], ['duō', 'chī', 'yào'], 'Uống thuốc đầy đủ.'),
    item(1, ['多', '休', '息'], ['duō', 'xiū', 'xi'], 'Nghỉ ngơi nhiều nhé!'),

    item(2, ['我', '不', '太', '舒', '服'], ['wǒ', 'bú', 'tài', 'shū', 'fu'], 'Tôi thấy không khỏe lắm.'),
    item(2, ['我', '肚', '子', '很', '疼'], ['wǒ', 'dù', 'zi', 'hěn', 'téng'], 'Tôi đau bụng quá.'),
    item(2, ['我', '要', '去', '医', '院'], ['wǒ', 'yào', 'qù', 'yī', 'yuàn'], 'Tôi phải đi bệnh viện.'),
    item(2, ['医', '生', '，', '我', '咳', '嗽'], ['yī', 'shēng', 'wǒ', 'ké', 'sou'], 'Bác sĩ ơi, tôi bị ho.'),
    item(2, ['现', '在', '去', '药', '店', '买', '药'], ['xiàn', 'zài', 'qù', 'yào', 'diàn', 'mǎi', 'yào'], 'Bây giờ ra hiệu thuốc mua thuốc.'),
    item(2, ['请', '多', '喝', '热', '水', '休', '息'], ['qǐng', 'duō', 'hē', 'rè', 'shuǐ', 'xiū', 'xi'], 'Hãy uống nhiều nước nóng và nghỉ ngơi.'),

    item(3, ['我', '感', '冒', '发', '烧', '了', '，', '先', '去', '挂', '号'], ['wǒ', 'gǎn', 'mào', 'fā', 'shāo', 'le', 'xiān', 'qù', 'guà', 'hào'], 'Tôi bị cảm sốt rồi, đi lấy số khám trước.'),
    item(3, ['医', '生', '说', '多', '喝', '热', '水', '，', '不', '要', '打', '针'], ['yī', 'shēng', 'shuō', 'duō', 'hē', 'rè', 'shuǐ', 'bú', 'yào', 'dǎ', 'zhēn'], 'Bác sĩ bảo uống nhiều nước ấm, không cần tiêm.'),
    item(3, ['我', '对', '这', '个', '药', '片', '过', '敏', '，', '不', '能', '吃'], ['wǒ', 'duì', 'zhè', 'gè', 'yào', 'piàn', 'guò', 'mǐn', 'bù', 'néng', 'chī'], 'Tôi bị dị ứng với viên thuốc này, không uống được.'),
    item(3, ['今', '天', '医', '生', '看', '我', '的', '体', '温', '，', '有', '点', '高'], ['jīn', 'tiān', 'yī', 'shēng', 'kàn', 'wǒ', 'de', 'tǐ', 'wēn', 'yǒu', 'diǎn', 'gāo'], 'Hôm nay bác sĩ đo thân nhiệt của tôi, hơi cao một chút.'),
    item(3, ['休', '息', '两', '天', '吃', '药', '就', '会', '康', '复', '了'], ['xiū', 'xi', 'liǎng', 'tiān', 'chī', 'yào', 'jiù', 'huì', 'kāng', 'fù', 'le'], 'Nghỉ ngơi hai ngày uống thuốc sẽ bình phục thôi.'),
    item(3, ['请', '问', '附', '近', '哪儿', '有', '好', '的', '药', '店'], ['qǐng', 'wèn', 'fù', 'jìn', 'nǎr', 'yǒu', 'hǎo', 'de', 'yào', 'diàn'], 'Xin hỏi gần đây chỗ nào có hiệu thuốc tốt?')
  ],
  9: [
    item(1, ['去', '上', '班'], ['qù', 'shàng', 'bān'], 'Đi làm.'),
    item(1, ['下', '班', '了'], ['xià', 'bān', 'le'], 'Tan làm rồi.'),
    item(1, ['在', '开', '会'], ['zài', 'kāi', 'huì'], 'Đang họp.'),
    item(1, ['要', '加', '班'], ['yào', 'jiā', 'bān'], 'Phải tăng ca.'),
    item(1, ['打', '印', '文', '件'], ['dǎ', 'yìn', 'wén', 'jiàn'], 'In tài liệu.'),
    item(1, ['准', '备', '好', '了'], ['zhǔn', 'bèi', 'hǎo', 'le'], 'Chuẩn bị xong rồi.'),

    item(2, ['我', '去', '公', '司', '面', '试'], ['wǒ', 'qù', 'gōng', 'sī', 'miàn', 'shì'], 'Tôi đến công ty phỏng vấn.'),
    item(2, ['他', '是', '我', '的', '同', '事'], ['tā', 'shì', 'wǒ', 'de', 'tóng', 'shì'], 'Anh ấy là đồng nghiệp của tôi.'),
    item(2, ['经', '理', '在', '看', '合', '同'], ['jīng', 'lǐ', 'zài', 'kàn', 'hé', 'tong'], 'Giám đốc đang xem hợp đồng.'),
    item(2, ['我', '想', '明', '天', '请', '假'], ['wǒ', 'xiǎng', 'míng', 'tiān', 'qǐng', 'jià'], 'Tôi muốn xin nghỉ phép ngày mai.'),
    item(2, ['下', '午', '两', '点', '要', '开', '会'], ['xià', 'wǔ', 'liǎng', 'diǎn', 'yào', 'kāi', 'huì'], '2 giờ chiều phải họp.'),
    item(2, ['我', '用', '邮', '箱', '发', '文', '件'], ['wǒ', 'yòng', 'yóu', 'xiāng', 'fā', 'wén', 'jiàn'], 'Tôi dùng email gửi tài liệu.'),

    item(3, ['我', '在', '这', '个', '部', '门', '有', '两', '年', '经', '验'], ['wǒ', 'zài', 'zhè', 'gè', 'bù', 'mén', 'yǒu', 'liǎng', 'nián', 'jīng', 'yàn'], 'Tôi có hai năm kinh nghiệm ở phòng ban này.'),
    item(3, ['明', '天', '上', '午', '我', '向', '经', '理', '汇', '报', '项', '目'], ['míng', 'tiān', 'shàng', 'wǔ', 'wǒ', 'xiàng', 'jīng', 'lǐ', 'huì', 'bào', 'xiàng', 'mù'], 'Sáng mai tôi báo cáo dự án với giám đốc.'),
    item(3, ['请', '打', '印', '这', '个', '合', '同', '，', '我', '们', '现', '在', '看'], ['qǐng', 'dǎ', 'yìn', 'zhè', 'gè', 'hé', 'tong', 'wǒ', 'men', 'xiàn', 'zài', 'kàn'], 'Xin hãy in bản hợp đồng này để chúng ta xem ngay.'),
    item(3, ['今', '天', '同', '事', '都', '加', '班', '准', '备', '这', '个', '项', '目'], ['jīn', 'tiān', 'tóng', 'shì', 'dōu', 'jiā', 'bān', 'zhǔn', 'bèi', 'zhè', 'gè', 'xiàng', 'mù'], 'Hôm nay đồng nghiệp đều tăng ca chuẩn bị dự án này.'),
    item(3, ['我', '早', '上', '八', '点', '上', '班', '，', '下', '午', '五', '点', '下', '班'], ['wǒ', 'zǎo', 'shang', 'bā', 'diǎn', 'shàng', 'bān', 'xià', 'wǔ', 'wǔ', 'diǎn', 'xià', 'bān'], 'Tôi đi làm lúc 8 giờ sáng, tan làm lúc 5 giờ chiều.'),
    item(3, ['请', '看', '一', '下', '你', '的', '邮', '箱', '，', '文', '件', '发', '了'], ['qǐng', 'kàn', 'yí', 'xià', 'nǐ', 'de', 'yóu', 'xiāng', 'wén', 'jiàn', 'fā', 'le'], 'Xin xem qua hòm thư của bạn, tài liệu gửi rồi.')
  ],
  10: [
    item(1, ['你', '有', '空', '吗'], ['nǐ', 'yǒu', 'kòng', 'ma'], 'Bạn có rảnh không?'),
    item(1, ['太', '棒', '了'], ['tài', 'bàng', 'le'], 'Quá tuyệt vời!'),
    item(1, ['一', '起', '去', '吧'], ['yì', 'qǐ', 'qù', 'ba'], 'Cùng đi nhé!'),
    item(1, ['喝', '咖', '啡'], ['hē', 'kā', 'fēi'], 'Uống cà phê.'),
    item(1, ['看', '电', '影'], ['kàn', 'diàn', 'yǐng'], 'Xem phim.'),
    item(1, ['很', '开', '心'], ['hěn', 'kāi', 'xīn'], 'Rất vui vẻ.'),

    item(2, ['周', '末', '你', '有', '什', '么', '打', '算'], ['zhōu', 'mò', 'nǐ', 'yǒu', 'shén', 'me', 'dǎ', 'suàn'], 'Cuối tuần bạn có dự định gì?'),
    item(2, ['我', '的', '爱', '好', '是', '听', '音', '乐'], ['wǒ', 'de', 'ài', 'hào', 'shì', 'tīng', 'yīn', 'yuè'], 'Sở thích của tôi là nghe nhạc.'),
    item(2, ['这', '个', '电', '影', '真', '好', '看'], ['zhè', 'gè', 'diàn', 'yǐng', 'zhēn', 'hǎo', 'kàn'], 'Bộ phim này thật hay!'),
    item(2, ['我', '们', '去', '老', '地', '方', '约', '会'], ['wǒ', 'men', 'qù', 'lǎo', 'dì', 'fang', 'yuē', 'huì'], 'Chúng ta ra chỗ cũ hẹn hò nhé.'),
    item(2, ['我', '周', '末', '想', '去', '运', '动', '和', '旅', '游'], ['wǒ', 'zhōu', 'mò', 'xiǎng', 'qù', 'yùn', 'dòng', 'hé', 'lǚ', 'yóu'], 'Cuối tuần tôi muốn đi vận động và du lịch.'),
    item(2, ['今', '天', '逛', '街', '拍', '照', '很', '开', '心'], ['jīn', 'tiān', 'guàng', 'jiē', 'pāi', 'zhào', 'hěn', 'kāi', 'xīn'], 'Hôm nay đi dạo phố chụp ảnh rất vui!'),

    item(3, ['下', '午', '有', '空', '吗', '，', '一', '起', '去', '喝', '咖', '啡', '吧'], ['xià', 'wǔ', 'yǒu', 'kòng', 'ma', 'yì', 'qǐ', 'qù', 'hē', 'kā', 'fēi', 'ba'], 'Chiều nay có rảnh không, cùng đi uống cà phê nhé!'),
    item(3, ['周', '末', '我', '打', '算', '和', '同', '事', '去', '看', '电', '影'], ['zhōu', 'mò', 'wǒ', 'dǎ', 'suàn', 'hé', 'tóng', 'shì', 'qù', 'kàn', 'diàn', 'yǐng'], 'Cuối tuần tôi định cùng đồng nghiệp đi xem phim.'),
    item(3, ['老', '地', '方', '见', '面', '，', '我', '们', '一', '起', '去', '逛', '街'], ['lǎo', 'dì', 'fang', 'jiàn', 'miàn', 'wǒ', 'men', 'yì', 'qǐ', 'qù', 'guàng', 'jiē'], 'Gặp ở chỗ hẹn cũ nhé, chúng ta cùng đi dạo phố.'),
    item(3, ['这儿', '很', '浪', '漫', '，', '我', '给', '你', '拍', '照', '吧'], ['zhèr', 'hěn', 'làng', 'màn', 'wǒ', 'gěi', 'nǐ', 'pāi', 'zhào', 'ba'], 'Chỗ này lãng mạn quá, để tôi chụp ảnh cho bạn nhé!'),
    item(3, ['我', '们', '都', '很', '开', '心', '，', '今', '天', '太', '棒', '了'], ['wǒ', 'men', 'dōu', 'hěn', 'kāi', 'xīn', 'jīn', 'tiān', 'tài', 'bàng', 'le'], 'Chúng ta đều rất vui, hôm nay quá tuyệt vời!'),
    item(3, ['你', '最', '近', '去', '哪', '国', '旅', '游', '，', '好', '看', '吗'], ['nǐ', 'zuì', 'jìn', 'qù', 'nǎ', 'guó', 'lǚ', 'yóu', 'hǎo', 'kàn', 'ma'], 'Dạo này bạn đi nước nào du lịch thế, đẹp không?')
  ],
  11: [
    item(1, ['请', '帮', '忙'], ['qǐng', 'bāng', 'máng'], 'Xin giúp với!'),
    item(1, ['去', '报', '警'], ['qù', 'bào', 'jǐng'], 'Đi báo cảnh sát!'),
    item(1, ['别', '着', '急'], ['bié', 'zháo', 'jí'], 'Đừng vội / Cứ bình tĩnh!'),
    item(1, ['去', '银', '行'], ['qù', 'yín', 'háng'], 'Đi ngân hàng.'),
    item(1, ['换', '点', '钱'], ['huàn', 'diǎn', 'qián'], 'Đổi ít tiền.'),
    item(1, ['人', '民', '币'], ['rén', 'mín', 'bì'], 'Nhân dân tệ.'),

    item(2, ['我', '的', '手', '机', '丢', '了'], ['wǒ', 'de', 'shǒu', 'jī', 'diū', 'le'], 'Điện thoại của tôi bị mất rồi!'),
    item(2, ['我', '的', '钱', '包', '不', '见', '了'], ['wǒ', 'de', 'qián', 'bāo', 'bú', 'jiàn', 'le'], 'Ví tiền của tôi mất tiêu rồi!'),
    item(2, ['请', '帮', '我', '叫', '救', '护', '车'], ['qǐng', 'bāng', 'wǒ', 'jiào', 'jiù', 'hù', 'chē'], 'Xin giúp tôi gọi xe cấp cứu!'),
    item(2, ['附', '近', '有', '派', '出', '所', '吗'], ['fù', 'jìn', 'yǒu', 'pài', 'chū', 'suǒ', 'ma'], 'Gần đây có đồn công an không?'),
    item(2, ['我', '想', '把', '美', '元', '换', '人', '民', '币'], ['wǒ', 'xiǎng', 'bǎ', 'Měi', 'yuán', 'huàn', 'rén', 'mín', 'bì'], 'Tôi muốn đổi đô la Mỹ sang Nhân dân tệ.'),
    item(2, ['请', '问', '取', '款', '机', '在', '哪儿'], ['qǐng', 'wèn', 'qǔ', 'kuǎn', 'jī', 'zài', 'nǎr'], 'Xin hỏi cây ATM ở đâu?'),

    item(3, ['警', '察', '，', '我', '的', '钱', '包', '和', '护', '照', '丢', '了'], ['jǐng', 'chá', 'wǒ', 'de', 'qián', 'bāo', 'hé', 'hù', 'zhào', 'diū', 'le'], 'Cảnh sát ơi, ví tiền và hộ chiếu của tôi mất rồi!'),
    item(3, ['请', '帮', '我', '看', '一', '下', '监', '控', '，', '麻', '烦', '您', '了'], ['qǐng', 'bāng', 'wǒ', 'kàn', 'yí', 'xià', 'jiān', 'kòng', 'má', 'fan', 'nín', 'le'], 'Xin giúp tôi xem lại camera giám sát, làm phiền ngài!'),
    item(3, ['银', '行', '可', '以', '先', '冻', '结', '我', '的', '卡', '吗'], ['yín', 'háng', 'kě', 'yǐ', 'xiān', 'dòng', 'jié', 'wǒ', 'de', 'kǎ', 'ma'], 'Ngân hàng có thể tạm khóa thẻ của tôi trước được không?'),
    item(3, ['今', '天', '美', '元', '换', '人', '民', '币', '的', '汇', '率', '多', '少'], ['jīn', 'tiān', 'Měi', 'yuán', 'huàn', 'rén', 'mín', 'bì', 'de', 'huì', 'lǜ', 'duō', 'shao'], 'Hôm nay tỷ giá đổi USD sang tệ là bao nhiêu?'),
    item(3, ['别', '着', '急', '，', '我', '们', '去', '派', '出', '所', '找', '警', '察'], ['bié', 'zháo', 'jí', 'wǒ', 'men', 'qù', 'pài', 'chū', 'suǒ', 'zhǎo', 'jǐng', 'chá'], 'Đừng lo, chúng ta ra đồn công an nhờ cảnh sát.'),
    item(3, ['请', '问', '这', '个', '取', '款', '机', '可', '以', '取', '人', '民', '币', '吗'], ['qǐng', 'wèn', 'zhè', 'gè', 'qǔ', 'kuǎn', 'jī', 'kě', 'yǐ', 'qǔ', 'rén', 'mín', 'bì', 'ma'], 'Xin hỏi cây ATM này rút được Nhân dân tệ không?')
  ],
  12: [
    item(1, ['我', '的', '家'], ['wǒ', 'de', 'jiā'], 'Gia đình tôi.'),
    item(1, ['爸', '爸', '妈', '妈'], ['bà', 'ba', 'mā', 'ma'], 'Bố và mẹ.'),
    item(1, ['哥', '哥', '姐', '姐'], ['gē', 'ge', 'jiě', 'jie'], 'Anh trai chị gái.'),
    item(1, ['爷', '爷', '奶', '奶'], ['yé', 'ye', 'nǎi', 'nai'], 'Ông nội bà nội.'),
    item(1, ['我', '单', '身'], ['wǒ', 'dān', 'shēn'], 'Tôi còn độc thân.'),
    item(1, ['很', '幸', '福'], ['hěn', 'xìng', 'fú'], 'Rất hạnh phúc!'),

    item(2, ['我', '家', '有', '四', '口', '人'], ['wǒ', 'jiā', 'yǒu', 'sì', 'kǒu', 'rén'], 'Nhà tôi có 4 người.'),
    item(2, ['我', '有', '弟', '弟', '和', '妹', '妹'], ['wǒ', 'yǒu', 'dì', 'di', 'hé', 'mèi', 'mei'], 'Tôi có em trai và em gái.'),
    item(2, ['他', '的', '孩', '子', '很', '好', '看'], ['tā', 'de', 'hái', 'zi', 'hěn', 'hǎo', 'kàn'], 'Con của anh ấy rất dễ thương.'),
    item(2, ['你', '结', '婚', '了', '吗'], ['nǐ', 'jié', 'hūn', 'le', 'ma'], 'Bạn kết hôn chưa?'),
    item(2, ['我', '想', '回', '老', '家', '看', '父', '母'], ['wǒ', 'xiǎng', 'huí', 'lǎo', 'jiā', 'kàn', 'fù', 'mǔ'], 'Tôi muốn về quê thăm bố mẹ.'),
    item(2, ['妈', '妈', '在', '家', '照', '顾', '爷', '爷'], ['mā', 'ma', 'zài', 'jiā', 'zhào', 'gù', 'yé', 'ye'], 'Mẹ ở nhà chăm sóc ông nội.'),

    item(3, ['我', '家', '有', '爸', '爸', '、', '妈', '妈', '、', '哥', '哥', '和', '我'], ['wǒ', 'jiā', 'yǒu', 'bà', 'ba', 'mā', 'ma', 'gē', 'ge', 'hé', 'wǒ'], 'Nhà tôi có bố, mẹ, anh trai và tôi.'),
    item(3, ['他', '是', '我', '丈', '夫', '，', '我', '是', '他', '的', '妻', '子'], ['tā', 'shì', 'wǒ', 'zhàng', 'fu', 'wǒ', 'shì', 'tā', 'de', 'qī', 'zi'], 'Anh ấy là chồng tôi, tôi là vợ anh ấy.'),
    item(3, ['周', '末', '我', '和', '孩', '子', '回', '老', '家', '看', '奶', '奶'], ['zhōu', 'mò', 'wǒ', 'hé', 'hái', 'zi', 'huí', 'lǎo', 'jiā', 'kàn', 'nǎi', 'nai'], 'Cuối tuần tôi cùng con về quê thăm bà nội.'),
    item(3, ['父', '母', '身', '体', '很', '好', '，', '我', '们', '很', '幸', '福'], ['fù', 'mǔ', 'shēn', 'tǐ', 'hěn', 'hǎo', 'wǒ', 'men', 'hěn', 'xìng', 'fú'], 'Bố mẹ khỏe mạnh, chúng tôi rất hạnh phúc.'),
    item(3, ['我', '姐', '姐', '去', '年', '结', '婚', '了', '，', '现', '在', '有', '一', '个', '孩', '子'], ['wǒ', 'jiě', 'jie', 'qù', 'nián', 'jié', 'hūn', 'le', 'xiàn', 'zài', 'yǒu', 'yí', 'gè', 'hái', 'zi'], 'Chị gái tôi cưới năm ngoái, giờ có một em bé.'),
    item(3, ['我', '现', '在', '还', '单', '身', '，', '打', '算', '明', '年', '再', '结', '婚'], ['wǒ', 'xiàn', 'zài', 'hái', 'dān', 'shēn', 'dǎ', 'suàn', 'míng', 'nián', 'zài', 'jié', 'hūn'], 'Hiện giờ tôi vẫn độc thân, định năm sau mới cưới.')
  ],
  13: [
    item(1, ['今', '天', '很', '热'], ['jīn', 'tiān', 'hěn', 'rè'], 'Hôm nay rất nóng.'),
    item(1, ['外', '面', '下', '雨'], ['wài', 'miàn', 'xià', 'yǔ'], 'Ngoài trời đang mưa.'),
    item(1, ['今', '天', '晴', '天'], ['jīn', 'tiān', 'qíng', 'tiān'], 'Hôm nay trời nắng đẹp.'),
    item(1, ['冬', '天', '很', '冷'], ['dōng', 'tiān', 'hěn', 'lěng'], 'Mùa đông rất lạnh.'),
    item(1, ['秋', '天', '凉', '快'], ['qiū', 'tiān', 'liáng', 'kuai'], 'Mùa thu mát mẻ.'),
    item(1, ['春', '天', '暖', '和'], ['chūn', 'tiān', 'nuǎn', 'huo'], 'Mùa xuân ấm áp.'),

    item(2, ['今', '天', '天', '气', '真', '舒', '服'], ['jīn', 'tiān', 'tiān', 'qì', 'zhēn', 'shū', 'fu'], 'Thời tiết hôm nay thật dễ chịu!'),
    item(2, ['夏', '天', '太', '热', '了'], ['xià', 'tiān', 'tài', 'rè', 'le'], 'Mùa hè nóng quá đi.'),
    item(2, ['昨', '天', '下', '雨', '又', '刮', '风'], ['zuó', 'tiān', 'xià', 'yǔ', 'yòu', 'guā', 'fēng'], 'Hôm qua vừa mưa vừa gió.'),
    item(2, ['这儿', '冬', '天', '会', '下', '雪'], ['zhèr', 'dōng', 'tiān', 'huì', 'xià', 'xuě'], 'Ở đây mùa đông sẽ có tuyết rơi.'),
    item(2, ['下', '雨', '了', '，', '我', '要', '买', '雨', '伞'], ['xià', 'yǔ', 'le', 'wǒ', 'yào', 'mǎi', 'yǔ', 'sǎn'], 'Trời mưa rồi, tôi cần mua một cái ô.'),
    item(2, ['今', '天', '是', '阴', '天', '，', '不', '冷'], ['jīn', 'tiān', 'shì', 'yīn', 'tiān', 'bù', 'lěng'], 'Hôm nay trời râm, không lạnh.'),

    item(3, ['天', '气', '预', '报', '说', '明', '天', '下', '雨', '，', '要', '有', '雨', '伞'], ['tiān', 'qì', 'yù', 'bào', 'shuō', 'míng', 'tiān', 'xià', 'yǔ', 'yào', 'yǒu', 'yǔ', 'sǎn'], 'Dự báo thời tiết nói mai mưa, phải có ô nhé.'),
    item(3, ['秋', '天', '天', '气', '凉', '快', '，', '比', '夏', '天', '舒', '服', '多', '了'], ['qiū', 'tiān', 'tiān', 'qì', 'liáng', 'kuai', 'bǐ', 'xià', 'tiān', 'shū', 'fu', 'duō', 'le'], 'Thời tiết mùa thu mát mẻ, dễ chịu hơn mùa hè nhiều.'),
    item(3, ['今', '天', '温', '度', '很', '高', '，', '夏', '天', '真', '热'], ['jīn', 'tiān', 'wēn', 'dù', 'hěn', 'gāo', 'xià', 'tiān', 'zhēn', 'rè'], 'Hôm nay nhiệt độ rất cao, mùa hè thật nóng.'),
    item(3, ['这儿', '冬', '天', '很', '冷', '，', '又', '刮', '风', '又', '下', '雪'], ['zhèr', 'dōng', 'tiān', 'hěn', 'lěng', 'yòu', 'guā', 'fēng', 'yòu', 'xià', 'xuě'], 'Ở đây mùa đông rất lạnh, vừa gió lớn vừa tuyết rơi.'),
    item(3, ['春', '天', '暖', '和', '了', '，', '我', '们', '一', '起', '去', '旅', '游', '吧'], ['chūn', 'tiān', 'nuǎn', 'huo', 'le', 'wǒ', 'men', 'yì', 'qǐ', 'qù', 'lǚ', 'yóu', 'ba'], 'Mùa xuân ấm áp rồi, chúng ta cùng đi du lịch nhé!'),
    item(3, ['明', '天', '晴', '天', '，', '温', '度', '二', '十', '度', '，', '很', '舒', '服'], ['míng', 'tiān', 'qíng', 'tiān', 'wēn', 'dù', 'èr', 'shí', 'dù', 'hěn', 'shū', 'fu'], 'Mai trời nắng đẹp, nhiệt độ 20 độ, rất dễ chịu.')
  ],
  14: [
    item(1, ['我', '起', '床', '了'], ['wǒ', 'qǐ', 'chuáng', 'le'], 'Tôi thức dậy rồi.'),
    item(1, ['吃', '早', '饭'], ['chī', 'zǎo', 'fàn'], 'Ăn sáng.'),
    item(1, ['去', '散', '步'], ['qù', 'sàn', 'bù'], 'Đi dạo.'),
    item(1, ['洗', '澡', '睡', '觉'], ['xǐ', 'zǎo', 'shuì', 'jiào'], 'Tắm rửa đi ngủ.'),
    item(1, ['别', '熬', '夜'], ['bié', 'áo', 'yè'], 'Đừng thức khuya!'),
    item(1, ['刷', '牙', '洗', '脸'], ['shuā', 'yá', 'xǐ', 'liǎn'], 'Đánh răng rửa mặt.'),

    item(2, ['我', '七', '点', '起', '床'], ['wǒ', 'qī', 'diǎn', 'qǐ', 'chuáng'], 'Tôi dậy lúc 7 giờ.'),
    item(2, ['下', '班', '后', '我', '回', '家', '做', '饭'], ['xià', 'bān', 'hòu', 'wǒ', 'huí', 'jiā', 'zuò', 'fàn'], 'Tan làm xong tôi về nhà nấu cơm.'),
    item(2, ['我', '经', '常', '出', '去', '散', '步'], ['wǒ', 'jīng', 'cháng', 'chū', 'qù', 'sàn', 'bù'], 'Tôi thường ra ngoài đi dạo.'),
    item(2, ['他', '总', '是', '很', '晚', '睡', '觉'], ['tā', 'zǒng', 'shì', 'hěn', 'wǎn', 'shuì', 'jiào'], 'Anh ấy luôn ngủ rất muộn.'),
    item(2, ['周', '末', '我', '洗', '衣', '服', '打', '扫'], ['zhōu', 'mò', 'wǒ', 'xǐ', 'yī', 'fu', 'dǎ', 'sǎo'], 'Cuối tuần tôi giặt đồ và dọn dẹp.'),
    item(2, ['睡', '前', '别', '一', '直', '刷', '手', '机'], ['shuì', 'qián', 'bié', 'yì', 'zhí', 'shuā', 'shǒu', 'jī'], 'Trước khi ngủ đừng lướt điện thoại mãi.'),

    item(3, ['我', '每', '天', '早', '上', '刷', '牙', '洗', '脸', '，', '再', '去', '吃', '早', '饭'], ['wǒ', 'měi', 'tiān', 'zǎo', 'shang', 'shuā', 'yá', 'xǐ', 'liǎn', 'zài', 'qù', 'chī', 'zǎo', 'fàn'], 'Sáng nào tôi cũng đánh răng rửa mặt rồi ăn sáng.'),
    item(3, ['我', '八', '点', '上', '班', '，', '下', '午', '五', '点', '下', '班', '回', '家'], ['wǒ', 'bā', 'diǎn', 'shàng', 'bān', 'xià', 'wǔ', 'wǔ', 'diǎn', 'xià', 'bān', 'huí', 'jiā'], 'Tôi 8 giờ đi làm, 5 giờ chiều tan làm về nhà.'),
    item(3, ['我', '偶', '尔', '会', '熬', '夜', '，', '但', '总', '是', '早', '上', '起', '床'], ['wǒ', 'ǒu', 'ěr', 'huì', 'áo', 'yè', 'dàn', 'zǒng', 'shì', 'zǎo', 'shang', 'qǐ', 'chuáng'], 'Thỉnh thoảng tôi thức khuya nhưng sáng vẫn dậy.'),
    item(3, ['我', '现', '在', '习', '惯', '每', '天', '晚', '上', '出', '去', '散', '步', '了'], ['wǒ', 'xiàn', 'zài', 'xí', 'guàn', 'měi', 'tiān', 'wǎn', 'shang', 'chū', 'qù', 'sàn', 'bù', 'le'], 'Bây giờ tôi quen với việc tối nào cũng ra ngoài đi dạo rồi.'),
    item(3, ['今', '天', '太', '热', '了', '，', '回', '家', '先', '洗', '澡', '再', '吃', '饭'], ['jīn', 'tiān', 'tài', 'rè', 'le', 'huí', 'jiā', 'xiān', 'xǐ', 'zǎo', 'zài', 'chī', 'fàn'], 'Hôm nay nóng quá, về nhà tắm trước rồi ăn cơm sau.'),
    item(3, ['周', '末', '我', '很', '高', '兴', '在', '家', '做', '饭', '，', '休', '息', '一', '下'], ['zhōu', 'mò', 'wǒ', 'hěn', 'gāo', 'xìng', 'zài', 'jiā', 'zuò', 'fàn', 'xiū', 'xi', 'yí', 'xià'], 'Cuối tuần tôi rất vui ở nhà nấu cơm và nghỉ ngơi.')
  ],
  15: [
    item(1, ['加', '微', '信', '吧'], ['jiā', 'Wēi', 'xìn', 'ba'], 'Kết bạn WeChat nhé!'),
    item(1, ['在', '吗', '？'], ['zài', 'ma'], 'Bạn online không?'),
    item(1, ['请', '稍', '等'], ['qǐng', 'shāo', 'děng'], 'Xin đợi một lát.'),
    item(1, ['收', '到', '了'], ['shōu', 'dào', 'le'], 'Đã nhận được rồi!'),
    item(1, ['扫', '一', '扫'], ['sǎo', 'yì', 'sǎo'], 'Quét mã nhé!'),
    item(1, ['发', '消', '息'], ['fā', 'xiāo', 'xi'], 'Gửi tin nhắn.'),

    item(2, ['我', '用', '微', '信', '发', '消', '息'], ['wǒ', 'yòng', 'Wēi', 'xìn', 'fā', 'xiāo', 'xi'], 'Tôi dùng WeChat gửi tin nhắn.'),
    item(2, ['你', '扫', '我', '的', '二', '维', '码'], ['nǐ', 'sǎo', 'wǒ', 'de', 'èr', 'wéi', 'mǎ'], 'Bạn quét mã QR của tôi đi.'),
    item(2, ['请', '看', '一', '下', '这', '个', '截', '图'], ['qǐng', 'kàn', 'yí', 'xià', 'zhè', 'gè', 'jié', 'tú'], 'Hãy xem qua ảnh chụp màn hình này.'),
    item(2, ['我', '给', '你', '发', '语', '音', '消', '息'], ['wǒ', 'gěi', 'nǐ', 'fā', 'yǔ', 'yīn', 'xiāo', 'xi'], 'Tôi gửi tin nhắn thoại cho bạn.'),
    item(2, ['今', '天', '网', '络', '不', '太', '好'], ['jīn', 'tiān', 'wǎng', 'luò', 'bú', 'tài', 'hǎo'], 'Hôm nay mạng không tốt lắm.'),
    item(2, ['快', '回', '复', '我', '的', '微', '信'], ['kuài', 'huí', 'fù', 'wǒ', 'de', 'Wēi', 'xìn'], 'Mau trả lời WeChat của tôi đi!'),

    item(3, ['我', '们', '加', '一', '个', '微', '信', '群', '，', '有', '事', '发', '消', '息'], ['wǒ', 'men', 'jiā', 'yí', 'gè', 'Wēi', 'xìn', 'qún', 'yǒu', 'shì', 'fā', 'xiāo', 'xi'], 'Chúng ta vào chung nhóm WeChat, có việc thì nhắn tin.'),
    item(3, ['我', '发', '了', '照', '片', '在', '朋', '友', '圈', '，', '你', '看', '了', '吗'], ['wǒ', 'fā', 'le', 'zhào', 'piàn', 'zài', 'péng', 'you', 'quān', 'nǐ', 'kàn', 'le', 'ma'], 'Tôi đăng ảnh lên bảng tin rồi, bạn xem chưa?'),
    item(3, ['现', '在', '网', '络', '不', '好', '，', '我', '们', '不', '打', '视', '频', '了'], ['xiàn', 'zài', 'wǎng', 'luò', 'bù', 'hǎo', 'wǒ', 'men', 'bù', 'dǎ', 'shì', 'pín', 'le'], 'Giờ mạng yếu, mình đừng gọi video nữa.'),
    item(3, ['你', '的', '表', '情', '包', '哈', '哈', '哈', '真', '好', '看'], ['nǐ', 'de', 'biǎo', 'qíng', 'bāo', 'hā', 'hā', 'hā', 'zhēn', 'hǎo', 'kàn'], 'Sticker của bạn haha thật đẹp quá!'),
    item(3, ['我', '在', '学', '用', '拼', '音', '写', '字', '回', '复', '同', '事'], ['wǒ', 'zài', 'xué', 'yòng', 'pīn', 'yīn', 'xiě', 'zì', 'huí', 'fù', 'tóng', 'shì'], 'Tôi đang tập gõ Pinyin trả lời đồng nghiệp.'),
    item(3, ['微', '信', '密', '码', '在', '这儿', '，', '我', '稍', '等', '再', '看'], ['Wēi', 'xìn', 'mì', 'mǎ', 'zài', 'zhèr', 'wǒ', 'shāo', 'děng', 'zài', 'kàn'], 'Mật khẩu WeChat ở đây, đợi tôi xem lại chút.')
  ],
  16: [
    item(1, ['我', '爱', '网', '购'], ['wǒ', 'ài', 'wǎng', 'gòu'], 'Tôi thích mua sắm online.'),
    item(1, ['今', '天', '包', '邮'], ['jīn', 'tiān', 'bāo', 'yóu'], 'Hôm nay freeship!'),
    item(1, ['快', '递', '到', '了'], ['kuài', 'dì', 'dào', 'le'], 'Hàng ship tới rồi!'),
    item(1, ['有', '现', '货', '吗'], ['yǒu', 'xiàn', 'huò', 'ma'], 'Có hàng sẵn không?'),
    item(1, ['质', '量', '很', '好'], ['zhì', 'liàng', 'hěn', 'hǎo'], 'Chất lượng rất tốt!'),
    item(1, ['发', '货', '了'], ['fā', 'huò', 'le'], 'Đã gửi hàng đi rồi.'),

    item(2, ['我', '现', '在', '下', '单', '付', '款', '了'], ['wǒ', 'xiàn', 'zài', 'xià', 'dān', 'fù', 'kuǎn', 'le'], 'Tôi vừa đặt đơn và thanh toán xong.'),
    item(2, ['这', '个', '有', '优', '惠', '券', '吗'], ['zhè', 'gè', 'yǒu', 'yōu', 'huì', 'quàn', 'ma'], 'Món này có mã giảm giá không?'),
    item(2, ['请', '问', '运', '费', '多', '少', '钱'], ['qǐng', 'wèn', 'yùn', 'fèi', 'duō', 'shao', 'qián'], 'Xin hỏi phí vận chuyển bao nhiêu tiền?'),
    item(2, ['我', '想', '问', '客', '服', '尺', '码'], ['wǒ', 'xiǎng', 'wèn', 'kè', 'fú', 'chǐ', 'mǎ'], 'Tôi muốn hỏi CSKH về kích cỡ.'),
    item(2, ['颜', '色', '不', '对', '，', '要', '换', '货'], ['yán', 'sè', 'bú', 'duì', 'yào', 'huàn', 'huò'], 'Sai màu rồi, muốn đổi hàng.'),
    item(2, ['请', '给', '我', '写', '个', '好', '评'], ['qǐng', 'gěi', 'wǒ', 'xiě', 'gè', 'hǎo', 'píng'], 'Xin hãy viết cho tôi đánh giá tốt nhé!'),

    item(3, ['这', '个', '衣', '服', '有', '现', '货', '，', '下', '单', '明', '天', '发', '货'], ['zhè', 'gè', 'yī', 'fu', 'yǒu', 'xiàn', 'huò', 'xià', 'dān', 'míng', 'tiān', 'fā', 'huò'], 'Áo này có sẵn, đặt đơn là mai giao hàng luôn.'),
    item(3, ['请', '用', '这', '个', '优', '惠', '券', '，', '今', '天', '打', '折', '又', '包', '邮'], ['qǐng', 'yòng', 'zhè', 'gè', 'yōu', 'huì', 'quàn', 'jīn', 'tiān', 'dǎ', 'zhé', 'yòu', 'bāo', 'yóu'], 'Hãy dùng mã giảm giá này, hôm nay vừa giảm giá vừa freeship.'),
    item(3, ['我', '要', '换', '一', '下', '地', '址', '，', '快', '递', '还', '没', '发', '货'], ['wǒ', 'yào', 'huàn', 'yí', 'xià', 'dì', 'zhǐ', 'kuài', 'dì', 'hái', 'méi', 'fā', 'huò'], 'Tôi muốn đổi địa chỉ nhận hàng, shop chưa gửi đi.'),
    item(3, ['质', '量', '不', '太', '好', '，', '我', '想', '找', '客', '服', '退', '货'], ['zhì', 'liàng', 'bú', 'tài', 'hǎo', 'wǒ', 'xiǎng', 'zhǎo', 'kè', 'fú', 'tuì', 'huò'], 'Chất lượng không tốt lắm, tôi muốn tìm CSKH trả hàng.'),
    item(3, ['尺', '码', '太', '小', '了', '，', '可', '以', '给', '我', '换', '大', '号', '吗'], ['chǐ', 'mǎ', 'tài', 'xiǎo', 'le', 'kě', 'yǐ', 'gěi', 'wǒ', 'huàn', 'dà', 'hào', 'ma'], 'Size chật quá, có đổi sang cỡ lớn giúp tôi được không?'),
    item(3, ['今', '天', '快', '递', '到', '了', '，', '衣', '服', '很', '好', '看', '，', '给', '好', '评'], ['jīn', 'tiān', 'kuài', 'dì', 'dào', 'le', 'yī', 'fu', 'hěn', 'hǎo', 'kàn', 'gěi', 'hǎo', 'píng'], 'Nay shipper giao tới rồi, áo rất đẹp, tặng 5 sao!')
  ],
  17: [
    item(1, ['去', '机', '场'], ['qù', 'jī', 'chǎng'], 'Ra sân bay.'),
    item(1, ['买', '车', '票'], ['mǎi', 'chē', 'piào'], 'Mua vé tàu/xe.'),
    item(1, ['坐', '高', '铁'], ['zuò', 'gāo', 'tiě'], 'Đi tàu cao tốc.'),
    item(1, ['要', '安', '检'], ['yào', 'ān', 'jiǎn'], 'Phải kiểm tra an ninh.'),
    item(1, ['往', '返', '票'], ['wǎng', 'fǎn', 'piào'], 'Vé khứ hồi.'),
    item(1, ['出', '发', '了'], ['chū', 'fā', 'le'], 'Xuất phát rồi!'),

    item(2, ['我', '的', '航', '班', '延', '误', '了'], ['wǒ', 'de', 'háng', 'bān', 'yán', 'wù', 'le'], 'Chuyến bay của tôi bị trễ rồi.'),
    item(2, ['登', '机', '口', '在', '哪儿'], ['dēng', 'jī', 'kǒu', 'zài', 'nǎr'], 'Cổng lên máy bay ở đâu?'),
    item(2, ['我', '买', '了', '高', '铁', '车', '票'], ['wǒ', 'mǎi', 'le', 'gāo', 'tiě', 'chē', 'piào'], 'Tôi đã mua vé tàu cao tốc.'),
    item(2, ['地', '铁', '在', '这儿', '换', '乘'], ['dì', 'tiě', 'zài', 'zhèr', 'huàn', 'chéng'], 'Tàu điện chuyển tuyến ở chỗ này.'),
    item(2, ['请', '问', '出', '口', '怎', '么', '走'], ['qǐng', 'wèn', 'chū', 'kǒu', 'zěn', 'me', 'zǒu'], 'Xin hỏi lối ra đi hướng nào?'),
    item(2, ['我', '要', '单', '程', '车', '票'], ['wǒ', 'yào', 'dān', 'chéng', 'chē', 'piào'], 'Tôi lấy vé một chiều.'),

    item(3, ['请', '用', '护', '照', '和', '行', '李', '去', '办', '理', '安', '检'], ['qǐng', 'yòng', 'hù', 'zhào', 'hé', 'xíng', 'li', 'qù', 'bàn', 'lǐ', 'ān', 'jiǎn'], 'Xin mang hộ chiếu và hành lý đi làm thủ tục an ninh.'),
    item(3, ['早', '上', '路', '上', '堵', '车', '，', '早', '点', '出', '发', '去', '机', '场'], ['zǎo', 'shang', 'lù', 'shang', 'dǔ', 'chē', 'zǎo', 'diǎn', 'chū', 'fā', 'qù', 'jī', 'chǎng'], 'Buổi sáng đường tắc, xuất phát sớm ra sân bay đi.'),
    item(3, ['我', '买', '了', '两', '个', '往', '返', '高', '铁', '座', '位', '车', '票'], ['wǒ', 'mǎi', 'le', 'liǎng', 'gè', 'wǎng', 'fǎn', 'gāo', 'tiě', 'zuò', 'wèi', 'chē', 'piào'], 'Tôi đã mua hai vé khứ hồi tàu cao tốc.'),
    item(3, ['火', '车', '站', '出', '口', '太', '多', '了', '，', '我', '找', '不', '到'], ['huǒ', 'chē', 'zhàn', 'chū', 'kǒu', 'tài', 'duō', 'le', 'wǒ', 'zhǎo', 'bu', 'dào'], 'Ga tàu nhiều lối ra quá, tôi tìm không thấy.'),
    item(3, ['请', '问', '这', '个', '航', '班', '几', '点', '到', '达', '河', '内'], ['qǐng', 'wèn', 'zhè', 'gè', 'háng', 'bān', 'jǐ', 'diǎn', 'dào', 'dá', 'Hé', 'nèi'], 'Xin hỏi chuyến bay này mấy giờ hạ cánh ở Hà Nội?'),
    item(3, ['从', '这儿', '坐', '地', '铁', '到', '火', '车', '站', '不', '用', '换', '乘'], ['cóng', 'zhèr', 'zuò', 'dì', 'tiě', 'dào', 'huǒ', 'chē', 'zhàn', 'bú', 'yòng', 'huàn', 'chéng'], 'Từ đây đi tàu điện đến ga tàu không cần chuyển tuyến.')
  ],
  18: [
    item(1, ['学', '习', '汉', '字'], ['xué', 'xí', 'Hàn', 'zì'], 'Học chữ Hán.'),
    item(1, ['复', '习', '生', '词'], ['fù', 'xí', 'shēng', 'cí'], 'Ôn tập từ mới.'),
    item(1, ['听', '懂', '了', '吗'], ['tīng', 'dǒng', 'le', 'ma'], 'Nghe hiểu chưa?'),
    item(1, ['很', '流', '利'], ['hěn', 'liú', 'lì'], 'Rất lưu loát!'),
    item(1, ['多', '练', '习'], ['duō', 'liàn', 'xí'], 'Luyện tập nhiều nhé.'),
    item(1, ['有', '进', '步'], ['yǒu', 'jìn', 'bù'], 'Có tiến bộ rồi!'),

    item(2, ['我', '每', '天', '学', '习', '十', '个', '生', '词'], ['wǒ', 'měi', 'tiān', 'xué', 'xí', 'shí', 'gè', 'shēng', 'cí'], 'Mỗi ngày tôi học 10 từ mới.'),
    item(2, ['中', '文', '发', '音', '和', '声', '调', '很', '好', '学'], ['Zhōng', 'wén', 'fā', 'yīn', 'hé', 'shēng', 'diào', 'hěn', 'hǎo', 'xué'], 'Phát âm và thanh điệu tiếng Trung rất dễ học.'),
    item(2, ['请', '帮', '我', '翻', '译', '这', '个', '句', '子'], ['qǐng', 'bāng', 'wǒ', 'fān', 'yì', 'zhè', 'gè', 'jù', 'zi'], 'Xin giúp tôi dịch câu này.'),
    item(2, ['下', '周', '考', '试', '，', '我', '要', '预', '习'], ['xià', 'zhōu', 'kǎo', 'shì', 'wǒ', 'yào', 'yù', 'xí'], 'Tuần sau thi, tôi phải xem trước bài.'),
    item(2, ['多', '看', '词', '典', '会', '学', '得', '更', '好'], ['duō', 'kàn', 'cí', 'diǎn', 'huì', 'xué', 'de', 'gèng', 'hǎo'], 'Tra từ điển nhiều sẽ học tốt hơn.'),
    item(2, ['你', '的', '发', '音', '进', '步', '真', '大'], ['nǐ', 'de', 'fā', 'yīn', 'jìn', 'bù', 'zhēn', 'dà'], 'Phát âm của bạn tiến bộ thật lớn!'),

    item(3, ['只', '要', '坚', '持', '练', '习', '，', '你', '也', '能', '听', '懂'], ['zhǐ', 'yào', 'jiān', 'chí', 'liàn', 'xí', 'nǐ', 'yě', 'néng', 'tīng', 'dǒng'], 'Chỉ cần kiên trì luyện tập, bạn cũng sẽ nghe hiểu.'),
    item(3, ['我', '复', '习', '了', '语', '法', '和', '句', '子', '，', '考', '试', '成', '绩', '很', '好'], ['wǒ', 'fù', 'xí', 'le', 'yǔ', 'fǎ', 'hé', 'jù', 'zi', 'kǎo', 'shì', 'chéng', 'jì', 'hěn', 'hǎo'], 'Tôi đã ôn lại ngữ pháp và câu, điểm thi rất cao.'),
    item(3, ['现', '在', '我', '的', '中', '文', '和', '发', '音', '很', '流', '利', '了'], ['xiàn', 'zài', 'wǒ', 'de', 'Zhōng', 'wén', 'hé', 'fā', 'yīn', 'hěn', 'liú', 'lì', 'le'], 'Giờ tiếng Trung và phát âm của tôi rất trôi chảy rồi.'),
    item(3, ['认', '识', '汉', '字', '很', '多', '，', '但', '写', '好', '要', '多', '练', '习'], ['rèn', 'shi', 'Hàn', 'zì', 'hěn', 'duō', 'dàn', 'xiě', 'hǎo', 'yào', 'duō', 'liàn', 'xí'], 'Nhận mặt chữ Hán rất nhiều rồi, nhưng viết đẹp phải luyện nhiều.'),
    item(3, ['老', '师', '说', '学', '习', '汉', '字', '要', '多', '听', '多', '写', '多', '练', '习'], ['lǎo', 'shī', 'shuō', 'xué', 'xí', 'Hàn', 'zì', 'yào', 'duō', 'tīng', 'duō', 'xiě', 'duō', 'liàn', 'xí'], 'Thầy bảo học chữ Hán phải nghe nhiều viết nhiều luyện nhiều.'),
    item(3, ['请', '你', '帮', '我', '听', '一', '下', '，', '我', '的', '发', '音', '准', '不', '准'], ['qǐng', 'nǐ', 'bāng', 'wǒ', 'tīng', 'yí', 'xià', 'wǒ', 'de', 'fā', 'yīn', 'zhǔn', 'bu', 'zhǔn'], 'Bạn nghe giúp tôi xem phát âm của tôi chuẩn chưa nhé.')
  ],
  19: [
    item(1, ['我', '要', '租', '房'], ['wǒ', 'yào', 'zū', 'fáng'], 'Tôi muốn thuê nhà.'),
    item(1, ['去', '看', '房', '间'], ['qù', 'kàn', 'fáng', 'jiān'], 'Đi xem phòng.'),
    item(1, ['有', '阳', '台', '吗'], ['yǒu', 'yáng', 'tái', 'ma'], 'Có ban công không?'),
    item(1, ['很', '安', '静'], ['hěn', 'ān', 'jìng'], 'Rất yên tĩnh!'),
    item(1, ['要', '搬', '家', '了'], ['yào', 'bān', 'jiā', 'le'], 'Sắp chuyển nhà rồi.'),
    item(1, ['找', '房', '东'], ['zhǎo', 'fáng', 'dōng'], 'Tìm chủ nhà.'),

    item(2, ['这', '个', '月', '房', '租', '多', '少', '钱'], ['zhè', 'gè', 'yuè', 'fáng', 'zū', 'duō', 'shao', 'qián'], 'Tháng này tiền thuê nhà bao nhiêu?'),
    item(2, ['客', '厅', '和', '卧', '室', '很', '大'], ['kè', 'tīng', 'hé', 'wò', 'shì', 'hěn', 'dà'], 'Phòng khách và phòng ngủ rất rộng.'),
    item(2, ['空', '调', '坏', '了', '，', '请', '来', '修', '理'], ['kōng', 'tiáo', 'huài', 'le', 'qǐng', 'lái', 'xiū', 'lǐ'], 'Điều hòa hỏng rồi, xin qua sửa giúp.'),
    item(2, ['我', '想', '租', '有', '厨', '房', '的', '房', '间'], ['wǒ', 'xiǎng', 'zū', 'yǒu', 'chú', 'fáng', 'de', 'fáng', 'jiān'], 'Tôi muốn thuê phòng có nhà bếp.'),
    item(2, ['邻', '居', '很', '好', '，', '房', '间', '安', '静'], ['lín', 'jū', 'hěn', 'hǎo', 'fáng', 'jiān', 'ān', 'jìng'], 'Hàng xóm rất tốt, phòng yên tĩnh.'),
    item(2, ['水', '电', '费', '怎', '么', '算', '钱'], ['shuǐ', 'diàn', 'fèi', 'zěn', 'me', 'suàn', 'qián'], 'Tiền điện nước tính thế nào?'),

    item(3, ['房', '东', '，', '这', '个', '房', '间', '的', '押', '金', '要', '多', '少', '钱'], ['fáng', 'dōng', 'zhè', 'gè', 'fáng', 'jiān', 'de', 'yā', 'jīn', 'yào', 'duō', 'shao', 'qián'], 'Chủ nhà ơi, tiền cọc phòng này bao nhiêu thế?'),
    item(3, ['我', '们', '的', '冰', '箱', '和', '洗', '手', '间', '家', '具', '都', '很', '好'], ['wǒ', 'men', 'de', 'bīng', 'xiāng', 'hé', 'xǐ', 'shǒu', 'jiān', 'jiā', 'jù', 'dōu', 'hěn', 'hǎo'], 'Tủ lạnh và nội thất nhà vệ sinh của chúng tôi đều tốt.'),
    item(3, ['周', '末', '我', '要', '搬', '家', '，', '麻', '烦', '同', '事', '帮', '一', '下', '忙'], ['zhōu', 'mò', 'wǒ', 'yào', 'bān', 'jiā', 'má', 'fan', 'tóng', 'shì', 'bāng', 'yí', 'xià', 'máng'], 'Cuối tuần tôi chuyển nhà, nhờ đồng nghiệp giúp một tay.'),
    item(3, ['我', '想', '租', '地', '铁', '站', '附', '近', '的', '安', '静', '卧', '室'], ['wǒ', 'xiǎng', 'zū', 'dì', 'tiě', 'zhàn', 'fù', 'jìn', 'de', 'ān', 'jìng', 'wò', 'shì'], 'Tôi muốn thuê một phòng ngủ yên tĩnh gần ga tàu điện.'),
    item(3, ['阳', '台', '可', '以', '洗', '衣', '服', '，', '外', '面', '天', '气', '也', '好'], ['yáng', 'tái', 'kě', 'yǐ', 'xǐ', 'yī', 'fu', 'wài', 'miàn', 'tiān', 'qì', 'yě', 'hǎo'], 'Ban công phơi được quần áo, bên ngoài thời tiết cũng đẹp.'),
    item(3, ['这', '个', '月', '水', '电', '费', '和', '房', '租', '我', '用', '微', '信', '付', '给', '你'], ['zhè', 'gè', 'yuè', 'shuǐ', 'diàn', 'fèi', 'hé', 'fáng', 'zū', 'wǒ', 'yòng', 'Wēi', 'xìn', 'fù', 'gěi', 'nǐ'], 'Tiền điện nước và tiền nhà tháng này tôi trả WeChat cho bạn.')
  ],
  20: [
    item(1, ['别', '生', '气'], ['bié', 'shēng', 'qì'], 'Đừng giận nữa!'),
    item(1, ['别', '担', '心'], ['bié', 'dān', 'xīn'], 'Đừng lo lắng!'),
    item(1, ['放', '心', '吧'], ['fàng', 'xīn', 'ba'], 'Cứ yên tâm đi!'),
    item(1, ['很', '感', '动'], ['hěn', 'gǎn', 'dòng'], 'Rất cảm động!'),
    item(1, ['真', '厉', '害'], ['zhēn', 'lì', 'hai'], 'Đỉnh quá / Giỏi thật!'),
    item(1, ['要', '自', '信'], ['yào', 'zì', 'xìn'], 'Phải tự tin lên!'),

    item(2, ['面', '试', '前', '我', '有', '点', '紧', '张'], ['miàn', 'shì', 'qián', 'wǒ', 'yǒu', 'diǎn', 'jǐn', 'zhāng'], 'Trước buổi phỏng vấn tôi hơi hồi hộp.'),
    item(2, ['老', '师', '对', '学', '生', '很', '耐', '心'], ['lǎo', 'shī', 'duì', 'xué', 'sheng', 'hěn', 'nài', 'xīn'], 'Thầy giáo rất kiên nhẫn với học sinh.'),
    item(2, ['这', '个', '学', '生', '真', '聪', '明'], ['zhè', 'gè', 'xué', 'sheng', 'zhēn', 'cōng', 'ming'], 'Bạn học sinh này thông minh thật.'),
    item(2, ['我', '现', '在', '上', '班', '压', '力', '大'], ['wǒ', 'xiàn', 'zài', 'shàng', 'bān', 'yā', 'lì', 'dà'], 'Bây giờ áp lực đi làm của tôi lớn.'),
    item(2, ['在', '家', '好', '无', '聊', '，', '出', '去', '散', '步'], ['zài', 'jiā', 'hěn', 'wú', 'liáo', 'chū', 'qù', 'sàn', 'bù'], 'Ở nhà chán quá, ra ngoài đi dạo thôi.'),
    item(2, ['他', '跟', '同', '事', '很', '温', '柔', '又', '幽', '默'], ['tā', 'gēn', 'tóng', 'shì', 'hěn', 'wēn', 'róu', 'yòu', 'yōu', 'mò'], 'Anh ấy rất dịu dàng lại hài hước với đồng nghiệp.'),

    item(3, ['她', '对', '朋', '友', '很', '热', '情', '，', '我', '很', '感', '动'], ['tā', 'duì', 'péng', 'you', 'hěn', 'rè', 'qíng', 'wǒ', 'hěn', 'gǎn', 'dòng'], 'Cô ấy rất nhiệt tình với bạn bè, tôi thấy rất cảm động.'),
    item(3, ['别', '难', '过', '了', '，', '我', '们', '都', '鼓', '励', '你', '，', '要', '自', '信'], ['bié', 'nán', 'guò', 'le', 'wǒ', 'men', 'dōu', 'gǔ', 'lì', 'nǐ', 'yào', 'zì', 'xìn'], 'Đừng buồn nữa, tụi mình đều động viên bạn, tự tin lên!'),
    item(3, ['你', '学', '得', '很', '认', '真', '，', '明', '年', '会', '更', '厉', '害'], ['nǐ', 'xué', 'de', 'hěn', 'rèn', 'zhēn', 'míng', 'nián', 'huì', 'gèng', 'lì', 'hai'], 'Bạn học chăm chỉ thế này, năm sau sẽ càng giỏi.'),
    item(3, ['有', '什', '么', '压', '力', '别', '生', '气', '，', '说', '出', '来', '就', '好', '了'], ['yǒu', 'shén', 'me', 'yā', 'lì', 'bié', 'shēng', 'qì', 'shuō', 'chū', 'lái', 'jiù', 'hǎo', 'le'], 'Có áp lực gì đừng nổi nóng, nói ra là nhẹ lòng ngay.'),
    item(3, ['你', '听', '我', '的', '，', '放', '心', '吧', '，', '今', '天', '考', '试', '不', '多'], ['nǐ', 'tīng', 'wǒ', 'de', 'fàng', 'xīn', 'ba', 'jīn', 'tiān', 'kǎo', 'shì', 'bù', 'duō'], 'Nghe tôi đi, yên tâm nhé, kỳ thi hôm nay không nhiều câu đâu.'),
    item(3, ['我', '想', '和', '幽', '默', '又', '聪', '明', '的', '同', '事', '一', '起', '上', '班'], ['wǒ', 'xiǎng', 'hé', 'yōu', 'mò', 'yòu', 'cōng', 'ming', 'de', 'tóng', 'shì', 'yì', 'qǐ', 'shàng', 'bān'], 'Tôi muốn đi làm cùng những đồng nghiệp hài hước và thông minh.')
  ],
  21: [
    item(1, ['去', '跑', '步'], ['qù', 'pǎo', 'bù'], 'Đi chạy bộ.'),
    item(1, ['去', '游', '泳'], ['qù', 'yóu', 'yǒng'], 'Đi bơi.'),
    item(1, ['打', '篮', '球'], ['dǎ', 'lán', 'qiú'], 'Chơi bóng rổ.'),
    item(1, ['看', '足', '球'], ['kàn', 'zú', 'qiú'], 'Xem bóng đá.'),
    item(1, ['多', '吃', '菜'], ['duō', 'chī', 'cài'], 'Ăn nhiều rau.'),
    item(1, ['很', '健', '康'], ['hěn', 'jiàn', 'kāng'], 'Rất khỏe mạnh!'),

    item(2, ['我', '早', '上', '去', '老', '地', '方', '跑', '步'], ['wǒ', 'zǎo', 'shang', 'qù', 'lǎo', 'dì', 'fang', 'pǎo', 'bù'], 'Sáng tôi ra chỗ quen cũ chạy bộ.'),
    item(2, ['周', '末', '我', '们', '打', '羽', '毛', '球'], ['zhōu', 'mò', 'wǒ', 'men', 'dǎ', 'yǔ', 'máo', 'qiú'], 'Cuối tuần chúng tôi đánh cầu lông.'),
    item(2, ['去', '健', '身', '很', '能', '减', '肥'], ['qù', 'jiàn', 'shēn', 'hěn', 'néng', 'jiǎn', 'féi'], 'Đi tập gym rất giúp giảm cân.'),
    item(2, ['出', '汗', '以', '后', '要', '多', '喝', '水'], ['chū', 'hàn', 'yǐ', 'hòu', 'yào', 'duō', 'hē', 'shuǐ'], 'Ra mồ hôi xong phải uống nhiều nước.'),
    item(2, ['多', '吃', '蔬', '菜', '和', '水', '果'], ['duō', 'chī', 'shū', 'cài', 'hé', 'shuǐ', 'guǒ'], 'Ăn nhiều rau xanh và hoa quả.'),
    item(2, ['早', '睡', '早', '起', '精', '神', '好'], ['zǎo', 'shuì', 'zǎo', 'qǐ', 'jīng', 'shén', 'hǎo'], 'Ngủ sớm dậy sớm tinh thần phấn chấn.'),

    item(3, ['我', '每', '周', '健', '身', '三', '天', '，', '身', '体', '很', '健', '康'], ['wǒ', 'měi', 'zhōu', 'jiàn', 'shēn', 'sān', 'tiān', 'shēn', 'tǐ', 'hěn', 'jiàn', 'kāng'], 'Mỗi tuần tôi tập gym 3 ngày, cơ thể rất khỏe mạnh.'),
    item(3, ['今', '天', '下', '午', '有', '足', '球', '比', '赛', '，', '我', '们', '去', '看', '吧'], ['jīn', 'tiān', 'xià', 'wǔ', 'yǒu', 'zú', 'qiú', 'bǐ', 'sài', 'wǒ', 'men', 'qù', 'kàn', 'ba'], 'Chiều nay có trận bóng đá, chúng ta đi xem nhé!'),
    item(3, ['每', '天', '好', '好', '饮', '食', '、', '少', '喝', '奶', '茶', '，', '就', '能', '减', '肥'], ['měi', 'tiān', 'hǎo', 'hǎo', 'yǐn', 'shí', 'shǎo', 'hē', 'nǎi', 'chá', 'jiù', 'néng', 'jiǎn', 'féi'], 'Mỗi ngày ăn uống điều độ, bớt uống trà sữa là giảm cân được.'),
    item(3, ['下', '班', '后', '听', '音', '乐', '、', '游', '泳', '让', '我', '很', '放', '松'], ['xià', 'bān', 'hòu', 'tīng', 'yīn', 'yuè', 'yóu', 'yǒng', 'ràng', 'wǒ', 'hěn', 'fàng', 'sōng'], 'Sau giờ làm nghe nhạc và bơi lội giúp tôi rất thư giãn.'),
    item(3, ['运', '动', '出', '汗', '后', '身', '体', '很', '舒', '服', '，', '精', '神', '也', '好'], ['yùn', 'dòng', 'chū', 'hàn', 'hòu', 'shēn', 'tǐ', 'hěn', 'shū', 'fu', 'jīng', 'shén', 'yě', 'hǎo'], 'Vận động ra mồ hôi xong người rất khoan khoái, tinh thần cũng tốt.'),
    item(3, ['我', '跟', '同', '事', '预', '约', '了', '周', '六', '去', '打', '羽', '毛', '球', '比', '赛'], ['wǒ', 'gēn', 'tóng', 'shì', 'yù', 'yuē', 'le', 'zhōu', 'liù', 'qù', 'dǎ', 'yǔ', 'máo', 'qiú', 'bǐ', 'sài'], 'Tôi hẹn đồng nghiệp thứ Bảy đi thi đấu cầu lông.')
  ],
  22: [
    item(1, ['去', '旅', '游'], ['qù', 'lǚ', 'yóu'], 'Đi du lịch.'),
    item(1, ['买', '门', '票'], ['mǎi', 'mén', 'piào'], 'Mua vé vào cổng.'),
    item(1, ['看', '地', '图'], ['kàn', 'dì', 'tú'], 'Xem bản đồ.'),
    item(1, ['去', '海', '边'], ['qù', 'hǎi', 'biān'], 'Ra bờ biển.'),
    item(1, ['去', '爬', '山'], ['qù', 'pá', 'shān'], 'Đi leo núi.'),
    item(1, ['拍', '照', '片'], ['pāi', 'zhào', 'piàn'], 'Chụp ảnh.'),

    item(2, ['这儿', '的', '风', '景', '真', '美'], ['zhèr', 'de', 'fēng', 'jǐng', 'zhēn', 'měi'], 'Phong cảnh ở đây đẹp thật!'),
    item(2, ['我', '们', '要', '先', '预', '约', '门', '票'], ['wǒ', 'men', 'yào', 'xiān', 'yù', 'yuē', 'mén', 'piào'], 'Chúng ta phải đặt vé trước.'),
    item(2, ['排', '队', '的', '人', '太', '多', '了'], ['pái', 'duì', 'de', 'rén', 'tài', 'duō', 'le'], 'Người xếp hàng đông quá!'),
    item(2, ['我', '想', '去', '自', '由', '行', '旅', '游'], ['wǒ', 'xiǎng', 'qù', 'zì', 'yóu', 'xíng', 'lǚ', 'yóu'], 'Tôi muốn đi du lịch tự túc.'),
    item(2, ['买', '一', '点', '这儿', '的', '特', '产'], ['mǎi', 'yì', 'diǎn', 'zhèr', 'de', 'tè', 'chǎn'], 'Mua một ít đặc sản ở đây.'),
    item(2, ['请', '推', '荐', '好', '看', '的', '景', '点'], ['qǐng', 'tuī', 'jiàn', 'hǎo', 'kàn', 'de', 'jǐng', 'diàn'], 'Xin giới thiệu điểm tham quan đẹp!'),

    item(3, ['我', '看', '了', '旅', '游', '攻', '略', '，', '先', '去', '买', '景', '点', '门', '票'], ['wǒ', 'kàn', 'le', 'lǚ', 'yóu', 'gōng', 'lüè', 'xiān', 'qù', 'mǎi', 'jǐng', 'diàn', 'mén', 'piào'], 'Tôi đã xem review du lịch, đi mua vé tham quan trước.'),
    item(3, ['在', '网', '上', '预', '约', '好', '门', '票', '，', '就', '不', '用', '排', '队', '了'], ['zài', 'wǎng', 'shang', 'yù', 'yuē', 'hǎo', 'mén', 'piào', 'jiù', 'bú', 'yòng', 'pái', 'duì', 'le'], 'Đặt vé online xong rồi thì không cần xếp hàng nữa.'),
    item(3, ['迷', '路', '了', '，', '可', '以', '看', '手', '机', '地', '图', '问', '导', '游'], ['mí', 'lù', 'le', 'kě', 'yǐ', 'kàn', 'shǒu', 'jī', 'dì', 'tú', 'wèn', 'dǎo', 'yóu'], 'Bị lạc đường rồi thì xem bản đồ điện thoại hoặc hỏi HDV.'),
    item(3, ['夏', '天', '去', '海', '边', '看', '风', '景', '、', '秋', '天', '去', '爬', '山', '真', '舒', '服'], ['xià', 'tiān', 'qù', 'hǎi', 'biān', 'kàn', 'fēng', 'jǐng', 'qiū', 'tiān', 'qù', 'pá', 'shān', 'zhēn', 'shū', 'fu'], 'Mùa hè ra biển ngắm cảnh, mùa thu đi leo núi thật thoải mái.'),
    item(3, ['我', '办', '好', '了', '中', '国', '签', '证', '，', '打', '算', '下', '周', '自', '由', '行'], ['wǒ', 'bàn', 'hǎo', 'le', 'Zhōng', 'guó', 'qiān', 'zhèng', 'dǎ', 'suàn', 'xià', 'zhōu', 'zì', 'yóu', 'xíng'], 'Tôi làm xong visa Trung Quốc rồi, tuần sau định đi tự túc.'),
    item(3, ['我', '买', '了', '纪', '念', '品', '和', '特', '产', '，', '回', '国', '给', '朋', '友'], ['wǒ', 'mǎi', 'le', 'jì', 'niàn', 'pǐn', 'hé', 'tè', 'chǎn', 'huí', 'guó', 'gěi', 'péng', 'you'], 'Tôi mua quà lưu niệm và đặc sản để về nước tặng bạn bè.')
  ],
  23: [
    item(1, ['做', '合', '作'], ['zuò', 'hé', 'zuò'], 'Làm hợp tác.'),
    item(1, ['看', '样', '品'], ['kàn', 'yàng', 'pǐn'], 'Xem hàng mẫu.'),
    item(1, ['签', '合', '同'], ['qiān', 'hé', 'tong'], 'Ký hợp đồng.'),
    item(1, ['下', '订', '单'], ['xià', 'dìng', 'dān'], 'Đặt đơn hàng.'),
    item(1, ['要', '交', '货'], ['yào', 'jiāo', 'huò'], 'Phải giao hàng.'),
    item(1, ['很', '满', '意'], ['hěn', 'mǎn', 'yì'], 'Rất hài lòng!'),

    item(2, ['请', '发', '一', '个', '报', '价'], ['qǐng', 'fā', 'yí', 'gè', 'bào', 'jià'], 'Xin gửi một báo giá.'),
    item(2, ['这', '个', '数', '量', '价', '格', '便', '宜'], ['zhè', 'gè', 'shù', 'liàng', 'jià', 'gé', 'pián', 'yi'], 'Số lượng này thì giá sẽ rẻ hơn.'),
    item(2, ['我', '们', '工', '厂', '做', '批', '发'], ['wǒ', 'men', 'gōng', 'chǎng', 'zuò', 'pī', 'fā'], 'Nhà máy chúng tôi chuyên bán sỉ.'),
    item(2, ['客', '户', '对', '样', '品', '很', '满', '意'], ['kè', 'hù', 'duì', 'yàng', 'pǐn', 'hěn', 'mǎn', 'yì'], 'Khách hàng rất hài lòng với hàng mẫu.'),
    item(2, ['定', '金', '打', '过', '来', '了', '吗'], ['dìng', 'jīn', 'dǎ', 'guò', 'lái', 'le', 'ma'], 'Tiền đặt cọc đã chuyển qua chưa?'),
    item(2, ['我', '们', '合', '作', '真', '愉', '快'], ['wǒ', 'men', 'hé', 'zuò', 'zhēn', 'yú', 'kuài'], 'Chúng ta hợp tác thật vui vẻ!'),

    item(3, ['订', '单', '数', '量', '大', '，', '工', '厂', '批', '发', '价', '格', '更', '便', '宜'], ['dìng', 'dān', 'shù', 'liàng', 'dà', 'gōng', 'chǎng', 'pī', 'fā', 'jià', 'gé', 'gèng', 'pián', 'yi'], 'Số lượng đơn lớn thì giá sỉ tại xưởng sẽ rẻ hơn nữa.'),
    item(3, ['我', '们', '保', '证', '准', '时', '交', '货', '，', '质', '量', '让', '客', '户', '放', '心'], ['wǒ', 'men', 'bǎo', 'zhèng', 'zhǔn', 'shí', 'jiāo', 'huò', 'zhì', 'liàng', 'ràng', 'kè', 'hù', 'fàng', 'xīn'], 'Chúng tôi cam kết giao đúng hẹn, chất lượng khiến khách yên tâm.'),
    item(3, ['合', '同', '的', '条', '件', '我', '们', '商', '量', '好', '了', '，', '可', '以', '签'], ['hé', 'tong', 'de', 'tiáo', 'jiàn', 'wǒ', 'men', 'shāng', 'liang', 'hǎo', 'le', 'kě', 'yǐ', 'qiān'], 'Điều khoản hợp đồng chúng ta bàn xong rồi, có thể ký.'),
    item(3, ['收', '到', '定', '金', '后', '，', '工', '厂', '下', '周', '做', '这', '个', '订', '单'], ['shōu', 'dào', 'dìng', 'jīn', 'hòu', 'gōng', 'chǎng', 'xià', 'zhōu', 'zuò', 'zhè', 'gè', 'dìng', 'dān'], 'Sau khi nhận cọc, tuần tới nhà máy làm đơn này.'),
    item(3, ['请', '在', '合', '同', '里', '写', '好', '报', '价', '、', '数', '量', '和', '发', '票'], ['qǐng', 'zài', 'hé', 'tong', 'lǐ', 'xiě', 'hǎo', 'bào', 'jià', 'shù', 'liàng', 'hé', 'fā', 'piào'], 'Xin ghi rõ trong hợp đồng mức báo giá, số lượng và hóa đơn.'),
    item(3, ['今', '天', '商', '量', '得', '很', '愉', '快', '，', '以', '后', '好', '好', '合', '作'], ['jīn', 'tiān', 'shāng', 'liang', 'de', 'hěn', 'yú', 'kuài', 'yǐ', 'hòu', 'hǎo', 'hǎo', 'hé', 'zuò'], 'Hôm nay thương lượng rất vui vẻ, sau này hợp tác tốt nhé!')
  ],
  24: [
    item(1, ['我', '的', '梦', '想'], ['wǒ', 'de', 'mèng', 'xiǎng'], 'Ước mơ của tôi.'),
    item(1, ['好', '机', '会'], ['hǎo', 'jī', 'huì'], 'Cơ hội tốt!'),
    item(1, ['要', '努', '力'], ['yào', 'nǔ', 'lì'], 'Phải cố gắng lên.'),
    item(1, ['成', '功', '了'], ['chéng', 'gōng', 'le'], 'Thành công rồi!'),
    item(1, ['有', '希', '望'], ['yǒu', 'xī', 'wàng'], 'Có hy vọng!'),
    item(1, ['很', '难', '忘'], ['hěn', 'nán', 'wàng'], 'Thật khó quên!'),

    item(2, ['我', '以', '前', '去', '过', '中', '国'], ['wǒ', 'yǐ', 'qián', 'qù', 'guò', 'Zhōng', 'guó'], 'Trước đây tôi từng đi Trung Quốc.'),
    item(2, ['我', '决', '定', '改', '变', '学', '习', '计', '划'], ['wǒ', 'jué', 'dìng', 'gǎi', 'biàn', 'xué', 'xí', 'jì', 'huà'], 'Tôi quyết định thay đổi kế hoạch học tập.'),
    item(2, ['这', '个', '经', '历', '让', '我', '很', '难', '忘'], ['zhè', 'gè', 'jīng', 'lì', 'ràng', 'wǒ', 'hěn', 'nán', 'wàng'], 'Trải nghiệm này khiến tôi rất khó quên.'),
    item(2, ['今', '年', '我', '有', '一', '个', '大', '目', '标'], ['jīn', 'nián', 'wǒ', 'yǒu', 'yí', 'gè', 'dà', 'mù', 'biāo'], 'Năm nay tôi có một mục tiêu lớn.'),
    item(2, ['只', '要', '努', '力', '，', '就', '有', '希', '望'], ['zhǐ', 'yào', 'nǔ', 'lì', 'jiù', 'yǒu', 'xī', 'wàng'], 'Chỉ cần nỗ lực thì sẽ có hy vọng.'),
    item(2, ['他', '终', '于', '成', '功', '找', '到', '工', '作'], ['tā', 'zhōng', 'yú', 'chéng', 'gōng', 'zhǎo', 'dào', 'gōng', 'zuò'], 'Cuối cùng anh ấy cũng tìm được việc thành công.'),

    item(3, ['虽', '然', '汉', '字', '很', '多', '，', '但', '是', '我', '们', '要', '努', '力', '学'], ['suī', 'rán', 'Hàn', 'zì', 'hěn', 'duō', 'dàn', 'shì', 'wǒ', 'men', 'yào', 'nǔ', 'lì', 'xué'], 'Tuy chữ Hán rất nhiều, nhưng chúng ta phải nỗ lực học.'),
    item(3, ['因', '为', '她', '每', '天', '努', '力', '复', '习', '，', '所', '以', '进', '步', '很', '快'], ['yīn', 'wèi', 'tā', 'měi', 'tiān', 'nǔ', 'lì', 'fù', 'xí', 'suǒ', 'yǐ', 'jìn', 'bù', 'hěn', 'kuài'], 'Vì cô ấy ngày nào cũng chăm chỉ ôn tập nên tiến bộ rất nhanh.'),
    item(3, ['这', '个', '面', '试', '是', '很', '好', '的', '机', '会', '，', '我', '想', '努', '力', '试', '一', '下'], ['zhè', 'gè', 'miàn', 'shì', 'shì', 'hěn', 'hǎo', 'de', 'jī', 'huì', 'wǒ', 'xiǎng', 'nǔ', 'lì', 'shì', 'yí', 'xià'], 'Buổi phỏng vấn này là cơ hội tốt, tôi muốn nỗ lực thử sức.'),
    item(3, ['以', '后', '我', '的', '梦', '想', '是', '开', '一', '个', '大', '公', '司'], ['yǐ', 'hòu', 'wǒ', 'de', 'mèng', 'xiǎng', 'shì', 'kāi', 'yí', 'gè', 'dà', 'gōng', 'sī'], 'Ước mơ sau này của tôi là mở một công ty lớn.'),
    item(3, ['经', '过', '三', '个', '月', '的', '努', '力', '，', '我', '终', '于', '能', '听', '懂', '中', '文'], ['jīng', 'guò', 'sān', 'gè', 'yuè', 'de', 'nǔ', 'lì', 'wǒ', 'zhōng', 'yú', 'néng', 'tīng', 'dǒng', 'Zhōng', 'wén'], 'Sau 3 tháng nỗ lực, cuối cùng tôi cũng nghe hiểu tiếng Trung.'),
    item(3, ['有', '目', '标', '有', '计', '划', '，', '你', '的', '人', '生', '一', '定', '会', '改', '变'], ['yǒu', 'mù', 'biāo', 'yǒu', 'jì', 'huà', 'nǐ', 'de', 'rén', 'shēng', 'yí', 'dìng', 'huì', 'gǎi', 'biàn'], 'Có mục tiêu và kế hoạch, cuộc sống của bạn chắc chắn sẽ thay đổi.')
  ],
  25: [
    item(1, ['扫', '码', '付', '款'], ['sǎo', 'mǎ', 'fù', 'kuǎn'], 'Quét mã thanh toán.'),
    item(1, ['用', '支', '付', '宝'], ['yòng', 'Zhī', 'fù', 'bǎo'], 'Dùng Alipay.'),
    item(1, ['密', '码', '对', '了'], ['mì', 'mǎ', 'duì', 'le'], 'Mật khẩu đúng rồi.'),
    item(1, ['付', '款', '成', '功'], ['fù', 'kuǎn', 'chéng', 'gōng'], 'Thanh toán thành công!'),
    item(1, ['银', '行', '取', '款'], ['yín', 'háng', 'qǔ', 'kuǎn'], 'Rút tiền ngân hàng.'),
    item(1, ['给', '我', '小', '票'], ['gěi', 'wǒ', 'xiǎo', 'piào'], 'Cho tôi biên lai.'),

    item(2, ['我', '用', '支', '付', '宝', '扫', '二', '维', '码'], ['wǒ', 'yòng', 'Zhī', 'fù', 'bǎo', 'sǎo', 'èr', 'wéi', 'mǎ'], 'Tôi dùng Alipay quét mã QR.'),
    item(2, ['请', '问', '这儿', '支', '持', '现', '金', '吗'], ['qǐng', 'wèn', 'zhèr', 'zhī', 'chí', 'xiàn', 'jīn', 'ma'], 'Xin hỏi ở đây có nhận tiền mặt không?'),
    item(2, ['卡', '里', '的', '余', '额', '太', '少', '了'], ['kǎ', 'lǐ', 'de', 'yú', 'é', 'tài', 'shǎo', 'le'], 'Số dư trong thẻ ít quá rồi.'),
    item(2, ['我', '想', '去', '银', '行', '办', '理', '开', '户'], ['wǒ', 'xiǎng', 'qù', 'yín', 'háng', 'bàn', 'lǐ', 'kāi', 'hù'], 'Tôi muốn ra ngân hàng mở tài khoản.'),
    item(2, ['银', '行', '卡', '绑', '定', '支', '付', '宝', '很', '方', '便'], ['yín', 'háng', 'kǎ', 'bǎng', 'dìng', 'Zhī', 'fù', 'bǎo', 'hěn', 'fāng', 'biàn'], 'Liên kết thẻ ngân hàng vào Alipay rất tiện.'),
    item(2, ['转', '账', '失', '败', '了', '，', '请', '看', '看'], ['zhuǎn', 'zhàng', 'shī', 'bài', 'le', 'qǐng', 'kàn', 'kan'], 'Chuyển khoản thất bại rồi, xin xem giúp.'),

    item(3, ['我', '用', '手', '机', '绑', '定', '了', '银', '行', '卡', '，', '扫', '码', '付', '款', '很', '快'], ['wǒ', 'yòng', 'shǒu', 'jī', 'bǎng', 'dìng', 'le', 'yín', 'háng', 'kǎ', 'sǎo', 'mǎ', 'fù', 'kuǎn', 'hěn', 'kuài'], 'Tôi liên kết thẻ ngân hàng trên điện thoại rồi, quét mã trả tiền rất nhanh.'),
    item(3, ['用', '这', '张', '卡', '取', '款', '有', '没', '有', '手', '续', '费', '，', '多', '少', '钱'], ['yòng', 'zhè', 'zhāng', 'kǎ', 'qǔ', 'kuǎn', 'yǒu', 'méi', 'yǒu', 'shǒu', 'xù', 'fèi', 'duō', 'shao', 'qián'], 'Dùng thẻ này rút tiền có mất phí giao dịch không, bao nhiêu tiền?'),
    item(3, ['经', '理', '，', '我', '微', '信', '转', '账', '成', '功', '了', '，', '请', '给', '我', '小', '票'], ['jīng', 'lǐ', 'wǒ', 'Wēi', 'xìn', 'zhuǎn', 'zhàng', 'chéng', 'gōng', 'le', 'qǐng', 'gěi', 'wǒ', 'xiǎo', 'piào'], 'Quản lý ơi, tôi chuyển khoản WeChat thành công rồi, cho tôi hóa đơn nhé.'),
    item(3, ['这', '张', '一', '百', '块', '的', '现', '金', '给', '您', '，', '请', '找', '零', '钱', '吧'], ['zhè', 'zhāng', 'yì', 'bǎi', 'kuài', 'de', 'xiàn', 'jīn', 'gěi', 'nín', 'qǐng', 'zhǎo', 'líng', 'qián', 'ba'], 'Tờ 100 tệ tiền mặt gửi ngài, xin thối lại tiền thừa ạ.'),
    item(3, ['密', '码', '不', '对', '，', '卡', '被', '冻', '结', '了', '怎', '么', '办'], ['mì', 'mǎ', 'bú', 'duì', 'kǎ', 'bèi', 'dòng', 'jié', 'le', 'zěn', 'me', 'bàn'], 'Mật khẩu không đúng, thẻ bị khóa rồi làm sao bây giờ?'),
    item(3, ['收', '款', '二', '维', '码', '在', '这儿', '，', '你', '用', '支', '付', '宝', '扫', '一', '下'], ['shōu', 'kuǎn', 'èr', 'wéi', 'mǎ', 'zài', 'zhèr', 'nǐ', 'yòng', 'Zhī', 'fù', 'bǎo', 'sǎo', 'yí', 'xià'], 'Mã QR nhận tiền ở đây, bạn dùng Alipay quét một cái nhé.')
  ],
  26: [
    item(1, ['过', '海', '关'], ['guò', 'hǎi', 'guān'], 'Qua hải quan.'),
    item(1, ['填', '表', '格'], ['tián', 'biǎo', 'gé'], 'Điền tờ khai.'),
    item(1, ['请', '签', '名'], ['qǐng', 'qiān', 'míng'], 'Xin ký tên.'),
    item(1, ['去', '排', '队'], ['qù', 'pái', 'duì'], 'Đi xếp hàng.'),
    item(1, ['要', '盖', '章'], ['yào', 'gài', 'zhāng'], 'Cần đóng dấu.'),
    item(1, ['通', '过', '了'], ['tōng', 'guò', 'le'], 'Thông qua rồi!'),

    item(2, ['请', '填', '写', '入', '境', '表', '格'], ['qǐng', 'tián', 'xiě', 'rù', 'jìng', 'biǎo', 'gé'], 'Xin hãy điền tờ khai nhập cảnh.'),
    item(2, ['请', '问', '你', '的', '目', '的', '是', '什', '么'], ['qǐng', 'wèn', 'nǐ', 'de', 'mù', 'dì', 'shì', 'shén', 'me'], 'Xin hỏi mục đích nhập cảnh của bạn là gì?'),
    item(2, ['我', '打', '算', '停', '留', '十', '五', '天'], ['wǒ', 'dǎ', 'suàn', 'tíng', 'liú', 'shí', 'wǔ', 'tiān'], 'Tôi dự định lưu lại 15 ngày.'),
    item(2, ['请', '给', '我', '看', '护', '照', '和', '证', '件'], ['qǐng', 'gěi', 'wǒ', 'kàn', 'hù', 'zhào', 'hé', 'zhèng', 'jiàn'], 'Xin cho tôi xem hộ chiếu và giấy tờ.'),
    item(2, ['海', '关', '要', '检', '查', '行', '李', '吗'], ['hǎi', 'guān', 'yào', 'jiǎn', 'chá', 'xíng', 'li', 'ma'], 'Hải quan có cần kiểm tra hành lý không?'),
    item(2, ['签', '证', '可', '以', '延', '长', '一', '个', '月', '吗'], ['qiān', 'zhèng', 'kě', 'yǐ', 'yán', 'cháng', 'yí', 'gè', 'yuè', 'ma'], 'Visa có thể gia hạn thêm 1 tháng không?'),

    item(3, ['入', '境', '前', '先', '排', '队', '，', '再', '打', '指', '纹', '和', '检', '查', '护', '照'], ['rù', 'jìng', 'qián', 'xiān', 'pái', 'duì', 'zài', 'dǎ', 'zhǐ', 'wén', 'hé', 'jiǎn', 'chá', 'hù', 'zhào'], 'Trước khi nhập cảnh hãy xếp hàng, rồi lấy vân tay và kiểm tra hộ chiếu.'),
    item(3, ['请', '看', '这', '个', '签', '证', '的', '有', '效', '期', '到', '哪', '天', '几', '号'], ['qǐng', 'kàn', 'zhè', 'gè', 'qiān', 'zhèng', 'de', 'yǒu', 'xiào', 'qī', 'dào', 'nǎ', 'tiān', 'jǐ', 'hào'], 'Xin xem giúp thời hạn hiệu lực của visa này đến ngày nào?'),
    item(3, ['有', '很', '多', '现', '金', '出', '境', '、', '入', '境', '要', '申', '报', '吗'], ['yǒu', 'hěn', 'duō', 'xiàn', 'jīn', 'chū', 'jìng', 'rù', 'jìng', 'yào', 'shēn', 'bào', 'ma'], 'Có nhiều tiền mặt xuất nhập cảnh có phải khai báo không?'),
    item(3, ['海', '关', '检', '查', '通', '过', '、', '盖', '章', '了', '，', '现', '在', '去', '找', '行', '李'], ['hǎi', 'guān', 'jiǎn', 'chá', 'tōng', 'guò', 'gài', 'zhāng', 'le', 'xiàn', 'zài', 'qù', 'zhǎo', 'xíng', 'li'], 'Hải quan kiểm tra thông qua, đóng dấu rồi, giờ đi lấy hành lý thôi.'),
    item(3, ['表', '格', '填', '写', '好', '了', '，', '请', '在', '下', '面', '签', '名', '写', '日', '期'], ['biǎo', 'gé', 'tián', 'xiě', 'hǎo', 'le', 'qǐng', 'zài', 'xià', 'miàn', 'qiān', 'míng', 'xiě', 'rì', 'qī'], 'Tờ khai đã điền xong, xin hãy ký tên và ghi ngày ở phía dưới.'),
    item(3, ['我', '来', '中', '国', '的', '目', '的', '是', '旅', '游', '，', '下', '周', '坐', '高', '铁', '回', '国'], ['wǒ', 'lái', 'Zhōng', 'guó', 'de', 'mù', 'dì', 'shì', 'lǚ', 'yóu', 'xià', 'zhōu', 'zuò', 'gāo', 'tiě', 'huí', 'guó'], 'Mục đích tôi đến Trung Quốc là du lịch, tuần sau đi tàu cao tốc về nước.')
  ],
  27: [
    item(1, ['大', '家', '干', '杯'], ['dà', 'jiā', 'gān', 'bēi'], 'Mọi người cạn ly!'),
    item(1, ['今', '天', '我', '请', '客'], ['jīn', 'tiān', 'wǒ', 'qǐng', 'kè'], 'Hôm nay tôi mời!'),
    item(1, ['特', '别', '热', '闹'], ['tè', 'bié', 'rè', 'nao'], 'Đặc biệt náo nhiệt!'),
    item(1, ['很', '有', '礼', '貌'], ['hěn', 'yǒu', 'lǐ', 'mào'], 'Rất lịch sự!'),
    item(1, ['交', '个', '朋', '友'], ['jiāo', 'gè', 'péng', 'you'], 'Kết bạn nhé!'),
    item(1, ['气', '氛', '真', '好'], ['qì', 'fēn', 'zhēn', 'hǎo'], 'Không khí thật tuyệt!'),

    item(2, ['周', '末', '我', '们', '开', '聚', '会', '吧'], ['zhōu', 'mò', 'wǒ', 'men', 'kāi', 'jù', 'huì', 'ba'], 'Cuối tuần chúng ta tổ chức tiệc tụ họp nhé.'),
    item(2, ['我', '敬', '你', '一', '杯', '，', '祝', '贺', '你'], ['wǒ', 'jìng', 'nǐ', 'yì', 'bēi', 'zhù', 'hè', 'nǐ'], 'Tôi kính bạn một ly, chúc mừng bạn!'),
    item(2, ['我', '们', '用', 'AA', '制', '买', '单', '吧'], ['wǒ', 'men', 'yòng', 'AA', 'zhì', 'mǎi', 'dān', 'ba'], 'Mình chia đều tiền (campuchia) trả nhé!'),
    item(2, ['这', '个', '店', '的', '特', '色', '菜', '真', '香'], ['zhè', 'gè', 'diàn', 'de', 'tè', 'sè', 'cài', 'zhēn', 'xiāng'], 'Món đặc sản của quán này thơm thật!'),
    item(2, ['我', '现', '在', '习', '惯', '用', '筷', '子', '了'], ['wǒ', 'xiàn', 'zài', 'xí', 'guàn', 'yòng', 'kuài', 'zi', 'le'], 'Giờ tôi đã quen dùng đũa rồi.'),
    item(2, ['你', '要', '吃', '什', '么', '口', '味', '的', '菜'], ['nǐ', 'yào', 'chī', 'shén', 'me', 'kǒu', 'wèi', 'de', 'cài'], 'Bạn muốn ăn món khẩu vị thế nào?'),

    item(3, ['大', '家', '一', '起', '举', '杯', '，', '祝', '贺', '我', '们', '合', '作', '成', '功'], ['dà', 'jiā', 'yì', 'qǐ', 'jǔ', 'bēi', 'zhù', 'hè', 'wǒ', 'men', 'hé', 'zuò', 'chéng', 'gōng'], 'Mọi người cùng nâng ly, chúc mừng chúng ta hợp tác thành công!'),
    item(3, ['今', '天', '聚', '会', '气', '氛', '热', '闹', '又', '开', '心', '，', '真', '难', '忘'], ['jīn', 'tiān', 'jù', 'huì', 'qì', 'fēn', 'rè', 'nao', 'yòu', 'kāi', 'xīn', 'zhēn', 'nán', 'wàng'], 'Buổi tụ họp hôm nay không khí vừa náo nhiệt vừa vui, thật khó quên!'),
    item(3, ['老', '同', '事', '陪', '我', '们', '吃', '饭', '，', '还', '介', '绍', '了', '特', '色', '菜'], ['lǎo', 'tóng', 'shì', 'péi', 'wǒ', 'men', 'chī', 'fàn', 'hái', 'jiè', 'shào', 'le', 'tè', 'sè', 'cài'], 'Đồng nghiệp cũ tiếp đón chúng tôi ăn cơm, còn giới thiệu món đặc sản.'),
    item(3, ['在', '中', '国', '吃', '饭', '要', '有', '礼', '貌', '，', '大', '家', '先', '给', '老', '师', '敬', '酒'], ['zài', 'Zhōng', 'guó', 'chī', 'fàn', 'yào', 'yǒu', 'lǐ', 'mào', 'dà', 'jiā', 'xiān', 'gěi', 'lǎo', 'shī', 'jìng', 'jiǔ'], 'Ăn cơm ở Trung Quốc phải lịch sự, mọi người mời thầy uống trước.'),
    item(3, ['请', '看', '菜', '单', '点', '几', '个', '你', '们', '口', '味', '想', '吃', '的', '好', '菜'], ['qǐng', 'kàn', 'cài', 'dān', 'diǎn', 'jǐ', 'gè', 'nǐ', 'men', 'kǒu', 'wèi', 'xiǎng', 'chī', 'de', 'hǎo', 'cài'], 'Xin xem thực đơn và gọi vài món hợp khẩu vị các bạn thích nhé.'),
    item(3, ['来', '中', '国', '我', '交', '了', '很', '多', '热', '情', '的', '中', '国', '朋', '友'], ['lái', 'Zhōng', 'guó', 'wǒ', 'jiāo', 'le', 'hěn', 'duō', 'rè', 'qíng', 'de', 'Zhōng', 'guó', 'péng', 'you'], 'Sang Trung Quốc tôi kết được rất nhiều bạn Trung Quốc nhiệt tình.')
  ],
  28: [
    item(1, ['看', '我', '简', '历'], ['kàn', 'wǒ', 'jiǎn', 'lì'], 'Xem CV của tôi.'),
    item(1, ['立', '即', '处', '理'], ['lì', 'jí', 'chǔ', 'lǐ'], 'Xử lý ngay lập tức.'),
    item(1, ['故', '障', '解', '决'], ['gù', 'zhàng', 'jiě', 'jué'], 'Đã giải quyết sự cố.'),
    item(1, ['向', '您', '道', '歉'], ['xiàng', 'nín', 'dào', 'qiàn'], 'Xin lỗi quý khách.'),
    item(1, ['请', '再', '确', '认'], ['qǐng', 'zài', 'què', 'rèn'], 'Xin xác nhận lại.'),
    item(1, ['能', '力', '很', '好'], ['néng', 'lì', 'hěn', 'hǎo'], 'Năng lực rất tốt!'),

    item(2, ['我', '的', '专', '业', '是', '中', '文', '翻', '译'], ['wǒ', 'de', 'zhuān', 'yè', 'shì', 'Zhōng', 'wén', 'fān', 'yì'], 'Chuyên ngành của tôi là biên phiên dịch tiếng Trung.'),
    item(2, ['沟', '通', '能', '力', '是', '我', '的', '优', '势'], ['gōu', 'tōng', 'néng', 'lì', 'shì', 'wǒ', 'de', 'yōu', 'shì'], 'Khả năng giao tiếp là thế mạnh của tôi.'),
    item(2, ['这', '个', '大', '项', '目', '由', '我', '负', '责'], ['zhè', 'gè', 'dà', 'xiàng', 'mù', 'yóu', 'wǒ', 'fù', 'zé'], 'Dự án lớn này do tôi phụ trách.'),
    item(2, ['公', '司', '对', '这', '个', '薪', '资', '同', '意', '了'], ['gōng', 'sī', 'duì', 'zhè', 'gè', 'xīn', 'zī', 'tóng', 'yì', 'le'], 'Công ty đã đồng ý mức lương này.'),
    item(2, ['我', '们', '收', '到', '了', '客', '户', '的', '投', '诉'], ['wǒ', 'men', 'shōu', 'dào', 'le', 'kè', 'hù', 'de', 'tóu', 'sù'], 'Chúng tôi đã nhận được phản ánh của khách hàng.'),
    item(2, ['电', '梯', '出', '了', '故', '障', '，', '立', '即', '修', '理'], ['diàn', 'tī', 'chū', 'le', 'gù', 'zhàng', 'lì', 'jí', 'xiū', 'lǐ'], 'Thang máy gặp sự cố, sửa ngay lập tức!'),

    item(3, ['被', '公', '司', '录', '用', '了', '，', '我', '一', '定', '会', '认', '真', '负', '责'], ['bèi', 'gōng', 'sī', 'lù', 'yòng', 'le', 'wǒ', 'yí', 'dìng', 'huì', 'rèn', 'zhēn', 'fù', 'zé'], 'Được công ty tuyển dụng rồi, tôi nhất định sẽ nghiêm túc chịu trách nhiệm.'),
    item(3, ['对', '不', '起', '，', '这', '个', '发', '货', '故', '障', '我', '们', '立', '即', '处', '理', '解', '决'], ['duì', 'bu', 'qǐ', 'zhè', 'gè', 'fā', 'huò', 'gù', 'zhàng', 'wǒ', 'men', 'lì', 'jí', 'chǔ', 'lǐ', 'jiě', 'jué'], 'Xin lỗi, sự cố giao hàng này chúng tôi xử lý giải quyết ngay.'),
    item(3, ['经', '理', '向', '客', '户', '道', '歉', '，', '保', '证', '给', '赔', '偿'], ['jīng', 'lǐ', 'xiàng', 'kè', 'hù', 'dào', 'qiàn', 'bǎo', 'zhèng', 'gěi', 'péi', 'cháng'], 'Giám đốc xin lỗi khách hàng và cam kết sẽ bồi thường.'),
    item(3, ['请', '把', '简', '历', '发', '到', '我', '邮', '箱', '，', '我', '们', '好', '沟', '通', '薪', '资'], ['qǐng', 'bǎ', 'jiǎn', 'lì', 'fā', 'dào', 'wǒ', 'yóu', 'xiāng', 'wǒ', 'men', 'hǎo', 'gōu', 'tōng', 'xīn', 'zī'], 'Xin gửi CV vào hòm thư của tôi để chúng ta trao đổi về mức lương.'),
    item(3, ['客', '户', '确', '认', '收', '到', '赔', '偿', '后', '，', '对', '我', '们', '很', '满', '意'], ['kè', 'hù', 'què', 'rèn', 'shōu', 'dào', 'péi', 'cháng', 'hòu', 'duì', 'wǒ', 'men', 'hěn', 'mǎn', 'yì'], 'Sau khi khách hàng xác nhận nhận được bồi thường, họ rất hài lòng với chúng tôi.'),
    item(3, ['谢', '谢', '大', '家', '的', '帮', '忙', '，', '希', '望', '我', '们', '能', '一', '起', '合', '作'], ['xiè', 'xie', 'dà', 'jiā', 'de', 'bāng', 'máng', 'xī', 'wàng', 'wǒ', 'men', 'néng', 'yì', 'qǐ', 'hé', 'zuò'], 'Cảm ơn sự giúp đỡ của mọi người, hy vọng chúng ta cùng hợp tác.')
  ]
};

export function getCleanScrambleItemsForLevel(
  levelNumber: number,
  learnedCharsUpToLevel?: Set<string>
): CleanScrambleItem[] {
  const items = CLEAN_SCRAMBLE_BY_LEVEL[levelNumber] || [];
  if (!learnedCharsUpToLevel) return items;
  return items.filter((it) =>
    (it.hanzi.match(/[\u4e00-\u9fa5]/g) || []).every((ch) => learnedCharsUpToLevel.has(ch))
  );
}
