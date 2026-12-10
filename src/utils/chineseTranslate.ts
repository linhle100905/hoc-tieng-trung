import { HSK1_VOCAB } from '../data/hsk1';
import { HSK2_VOCAB } from '../data/hsk2';
import { HSK3_VOCAB } from '../data/hsk3';
import { ALL_TOPIC_BANKS } from '../data/lessonChapters';
import { CHAT_SCENARIOS, GEMINI_KEY_STORAGE, detectGarbledChatInput } from './aiChatEngine';
import { evaluateChineseSpeech } from './speech';

export interface TranslatedChineseResult {
  pinyin: string;
  vietnamese: string;
  source: 'local' | 'gemini';
}

export interface QaEvaluationResult {
  isValid: boolean;
  reasonVi: string;
  pinyin: string;
  vietnamese: string;
  source: 'local' | 'gemini';
}

interface DictEntry {
  pinyin: string;
  meaning: string;
}

const BUILTIN_COMMON_PHRASES: Record<string, DictEntry> = {
  '你好': { pinyin: 'nǐ hǎo', meaning: 'xin chào' },
  '您好': { pinyin: 'nín hǎo', meaning: 'chào ngài' },
  '早上好': { pinyin: 'zǎoshang hǎo', meaning: 'chào buổi sáng' },
  '晚上好': { pinyin: 'wǎnshang hǎo', meaning: 'chào buổi tối' },
  '晚安': { pinyin: 'wǎn’ān', meaning: 'chúc ngủ ngon' },
  '再见': { pinyin: 'zàijiàn', meaning: 'tạm biệt' },
  '谢谢': { pinyin: 'xièxie', meaning: 'cảm ơn' },
  '谢谢你': { pinyin: 'xièxie nǐ', meaning: 'cảm ơn bạn' },
  '不客气': { pinyin: 'bú kèqi', meaning: 'đừng khách sáo' },
  '没关系': { pinyin: 'méi guānxi', meaning: 'không sao đâu' },
  '对不起': { pinyin: 'duìbuqǐ', meaning: 'xin lỗi' },
  '好久不见': { pinyin: 'hǎojiǔ bújiàn', meaning: 'lâu rồi không gặp' },
  '你呢': { pinyin: 'nǐ ne', meaning: 'còn bạn thì sao' },
  '我也是': { pinyin: 'wǒ yě shì', meaning: 'tôi cũng vậy' },
  '我很好': { pinyin: 'wǒ hěn hǎo', meaning: 'tôi rất khỏe' },
  '很好': { pinyin: 'hěn hǎo', meaning: 'rất tốt / rất khỏe' },
  '挺好的': { pinyin: 'tǐng hǎo de', meaning: 'khá tốt' },
  '还不错': { pinyin: 'hái búcuò', meaning: 'cũng khá ổn' },
  '不错': { pinyin: 'búcuò', meaning: 'khá tốt' },
  '还好': { pinyin: 'hái hǎo', meaning: 'cũng ổn' },
  '睡得好': { pinyin: 'shuì de hǎo', meaning: 'ngủ ngon' },
  '睡得很好': { pinyin: 'shuì de hěn hǎo', meaning: 'ngủ rất ngon' },
  '睡不着': { pinyin: 'shuì bu zháo', meaning: 'không ngủ được' },
  '有点累': { pinyin: 'yǒudiǎn lèi', meaning: 'hơi mệt' },
  '有点忙': { pinyin: 'yǒudiǎn máng', meaning: 'hơi bận' },
  '不忙': { pinyin: 'bù máng', meaning: 'không bận' },
  '没问题': { pinyin: 'méi wèntí', meaning: 'không vấn đề gì' },
  '不知道': { pinyin: 'bù zhīdào', meaning: 'không biết' },
  '多少钱': { pinyin: 'duōshao qián', meaning: 'bao nhiêu tiền' },
  '怎么走': { pinyin: 'zěnme zǒu', meaning: 'đi như thế nào' },
  '可以': { pinyin: 'kěyǐ', meaning: 'được / có thể' },
  '不可以': { pinyin: 'bù kěyǐ', meaning: 'không được' },
  '好呀': { pinyin: 'hǎo ya', meaning: 'được nha' },
  '好的': { pinyin: 'hǎo de', meaning: 'vâng / được ạ' },
  '是的': { pinyin: 'shì de', meaning: 'đúng vậy' },
  '不是': { pinyin: 'bú shì', meaning: 'không phải' },
  '当然': { pinyin: 'dāngrán', meaning: 'tất nhiên' },
  '真的吗': { pinyin: 'zhēn de ma', meaning: 'thật không' },
  '马马虎虎': { pinyin: 'mǎmahūhū', meaning: 'bình thường thôi' },
  '怎么了': { pinyin: 'zěnme le', meaning: 'sao vậy' },
  '什么': { pinyin: 'shénme', meaning: 'cái gì' },
  '哪里': { pinyin: 'nǎlǐ', meaning: 'ở đâu' },
  '为什么': { pinyin: 'wèishénme', meaning: 'tại sao' },
  '什么时候': { pinyin: 'shénme shíhou', meaning: 'khi nào' },
  '我': { pinyin: 'wǒ', meaning: 'tôi' },
  '你': { pinyin: 'nǐ', meaning: 'bạn' },
  '您': { pinyin: 'nín', meaning: 'ngài / bạn' },
  '他': { pinyin: 'tā', meaning: 'anh ấy' },
  '她': { pinyin: 'tā', meaning: 'cô ấy' },
  '我们': { pinyin: 'wǒmen', meaning: 'chúng tôi' },
  '你们': { pinyin: 'nǐmen', meaning: 'các bạn' },
  '很': { pinyin: 'hěn', meaning: 'rất' },
  '也': { pinyin: 'yě', meaning: 'cũng' },
  '都': { pinyin: 'dōu', meaning: 'đều' },
  '太': { pinyin: 'tài', meaning: 'quá' },
  '真': { pinyin: 'zhēn', meaning: 'thật' },
  '好': { pinyin: 'hǎo', meaning: 'tốt / khỏe' },
  '睡': { pinyin: 'shuì', meaning: 'ngủ' },
  '得': { pinyin: 'de', meaning: 'được' },
  '的': { pinyin: 'de', meaning: 'của' },
  '地': { pinyin: 'de', meaning: 'một cách' },
  '了': { pinyin: 'le', meaning: 'rồi' },
  '吗': { pinyin: 'ma', meaning: 'không?' },
  '呢': { pinyin: 'ne', meaning: 'thế / nhỉ' },
  '吧': { pinyin: 'ba', meaning: 'nhé / đi' },
  '呀': { pinyin: 'ya', meaning: 'nha' },
  '啊': { pinyin: 'a', meaning: 'à / nhé' },
  '不': { pinyin: 'bù', meaning: 'không' },
  '没': { pinyin: 'méi', meaning: 'không có / chưa' },
  '有': { pinyin: 'yǒu', meaning: 'có' },
  '是': { pinyin: 'shì', meaning: 'là' },
  '在': { pinyin: 'zài', meaning: 'ở / đang' },
  '去': { pinyin: 'qù', meaning: 'đi' },
  '来': { pinyin: 'lái', meaning: 'đến' },
  '想': { pinyin: 'xiǎng', meaning: 'muốn / nhớ' },
  '要': { pinyin: 'yào', meaning: 'muốn / cần' },
  '会': { pinyin: 'huì', meaning: 'biết / sẽ' },
  '能': { pinyin: 'néng', meaning: 'có thể' },
  '吃': { pinyin: 'chī', meaning: 'ăn' },
  '喝': { pinyin: 'hē', meaning: 'uống' },
  '看': { pinyin: 'kàn', meaning: 'xem' },
  '听': { pinyin: 'tīng', meaning: 'nghe' },
  '说': { pinyin: 'shuō', meaning: 'nói' },
  '非常': { pinyin: 'fēicháng', meaning: 'vô cùng' },
  '不用谢': { pinyin: 'bú yòng xiè', meaning: 'không cần cảm ơn' },
  '没事': { pinyin: 'méi shì', meaning: 'không sao' },
  '当然了': { pinyin: 'dāngrán le', meaning: 'tất nhiên rồi' },
  '拜拜': { pinyin: 'bàibai', meaning: 'tạm biệt' },
  '明天见': { pinyin: 'míngtiān jiàn', meaning: 'ngày mai gặp' },
  '还行': { pinyin: 'hái xíng', meaning: 'cũng tạm được' },
  '一般': { pinyin: 'yìbān', meaning: 'bình thường' },
  '亲': { pinyin: 'qīn', meaning: 'thân mật / bạn ơi' },
  '挺': { pinyin: 'tǐng', meaning: 'khá' },
  '行': { pinyin: 'xíng', meaning: 'được' },
  '咱': { pinyin: 'zán', meaning: 'chúng ta' },
  '咱们': { pinyin: 'zánmen', meaning: 'chúng ta' },
  '啥': { pinyin: 'shá', meaning: 'gì' },
  '嗯': { pinyin: 'ng', meaning: 'ừ' },
  '哇': { pinyin: 'wa', meaning: 'òa' },
  '哈': { pinyin: 'hā', meaning: 'ha' },
  '哎': { pinyin: 'āi', meaning: 'ối / này' },
  '谁': { pinyin: 'shéi', meaning: 'ai' },
  '这': { pinyin: 'zhè', meaning: 'này' },
  '那': { pinyin: 'nà', meaning: 'kia / vậy' },
  '几': { pinyin: 'jǐ', meaning: 'mấy' },
  '点': { pinyin: 'diǎn', meaning: 'giờ / chút' },
  '块': { pinyin: 'kuài', meaning: 'đồng / tệ' },
  '元': { pinyin: 'yuán', meaning: 'tệ' },
  '岁': { pinyin: 'suì', meaning: 'tuổi' },
  '年': { pinyin: 'nián', meaning: 'năm' },
  '月': { pinyin: 'yuè', meaning: 'tháng' },
  '号': { pinyin: 'hào', meaning: 'ngày / số' },
  '今天': { pinyin: 'jīntiān', meaning: 'hôm nay' },
  '明天': { pinyin: 'míngtiān', meaning: 'ngày mai' },
  '昨天': { pinyin: 'zuótiān', meaning: 'hôm qua' },
  '现在': { pinyin: 'xiànzài', meaning: 'bây giờ' },
  '喜欢': { pinyin: 'xǐhuan', meaning: 'thích' },
  '累': { pinyin: 'lèi', meaning: 'mệt' },
  '忙': { pinyin: 'máng', meaning: 'bận' },
  '对': { pinyin: 'duì', meaning: 'đúng' },
  '错': { pinyin: 'cuò', meaning: 'sai' },
  '多': { pinyin: 'duō', meaning: 'nhiều' },
  '少': { pinyin: 'shǎo', meaning: 'ít' },
  '大': { pinyin: 'dà', meaning: 'to / lớn' },
  '小': { pinyin: 'xiǎo', meaning: 'nhỏ' }
};

let exactSentenceCache: Map<string, DictEntry> | null = null;
let wordDictCache: Map<string, DictEntry> | null = null;

function cleanVietnameseGloss(raw: string): string {
  if (!raw) return '';
  const stripped = raw
    .replace(/\([^)]*\)/g, '')
    .split(/[;\/]|(?:\s+-\s+)/)[0]
    .split(',')[0]
    .trim();
  return stripped || raw.trim();
}

function stripPunctKey(s: string): string {
  return s.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、；：“”‘’（）\s]/g, '').trim();
}

function ensureCaches() {
  if (exactSentenceCache && wordDictCache) return;
  exactSentenceCache = new Map<string, DictEntry>();
  wordDictCache = new Map<string, DictEntry>();

  // 1. Seed high-frequency conversational phrases & particles first (prioritized for crisp glosses)
  Object.entries(BUILTIN_COMMON_PHRASES).forEach(([k, v]) => {
    wordDictCache!.set(k, v);
  });

  // 2. Load HSK 1-3 vocab
  for (const v of [...HSK1_VOCAB, ...HSK2_VOCAB, ...HSK3_VOCAB]) {
    if (!v.hanzi || !v.pinyin) continue;
    if (!wordDictCache.has(v.hanzi)) {
      wordDictCache.set(v.hanzi, {
        pinyin: v.pinyin,
        meaning: cleanVietnameseGloss(v.meaning)
      });
    }
  }

  // 3. Load Topic Banks (words + full sentences + Q&A) and Chat suggestions
  for (const bank of ALL_TOPIC_BANKS) {
    for (const w of bank.words) {
      if (w.hanzi && w.pinyin && !wordDictCache.has(w.hanzi)) {
        wordDictCache.set(w.hanzi, {
          pinyin: w.pinyin,
          meaning: cleanVietnameseGloss(w.meaning)
        });
      }
    }
    for (const s of bank.sentences) {
      const key = stripPunctKey(s.hanzi);
      if (key && s.pinyin && s.meaning && !exactSentenceCache.has(key)) {
        exactSentenceCache.set(key, { pinyin: s.pinyin, meaning: s.meaning });
      }
    }
    for (const qa of bank.qas) {
      const qKey = stripPunctKey(qa.questionHanzi);
      if (qKey && qa.questionPinyin && qa.questionMeaning) {
        exactSentenceCache.set(qKey, { pinyin: qa.questionPinyin, meaning: qa.questionMeaning });
      }
      const aKey = stripPunctKey(qa.answerHanzi);
      if (aKey && qa.answerPinyin && qa.answerMeaning) {
        exactSentenceCache.set(aKey, { pinyin: qa.answerPinyin, meaning: qa.answerMeaning });
      }
    }
  }

  for (const sc of CHAT_SCENARIOS) {
    for (const sug of sc.opening.suggestions) {
      const key = stripPunctKey(sug.hanzi);
      if (key && sug.pinyin && sug.meaning && !exactSentenceCache.has(key)) {
        exactSentenceCache.set(key, { pinyin: sug.pinyin, meaning: sug.meaning });
      }
    }
  }
}

/**
 * Instant offline Pinyin + Vietnamese gloss for arbitrary spoken Mandarin text.
 */
export function translateChineseLocally(hanziText: string): TranslatedChineseResult {
  const trimmed = hanziText.trim();
  if (!trimmed) return { pinyin: '', vietnamese: '', source: 'local' };

  ensureCaches();

  const cleanFull = stripPunctKey(trimmed);
  const exact = exactSentenceCache!.get(cleanFull) || wordDictCache!.get(cleanFull);
  if (exact) {
    return {
      pinyin: exact.pinyin,
      vietnamese: exact.meaning,
      source: 'local'
    };
  }

  const chars = Array.from(trimmed);
  const pinyinParts: string[] = [];
  const meaningParts: string[] = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];
    if (!/[\u4e00-\u9fa5]/.test(ch)) {
      i++;
      continue;
    }

    let matchedWord = '';
    let matchedEntry: DictEntry | undefined;
    const maxLen = Math.min(6, chars.length - i);
    for (let len = maxLen; len >= 1; len--) {
      const sub = chars.slice(i, i + len).join('');
      const hit = wordDictCache!.get(sub) || exactSentenceCache!.get(sub);
      if (hit) {
        matchedWord = sub;
        matchedEntry = hit;
        break;
      }
    }

    if (matchedEntry) {
      pinyinParts.push(matchedEntry.pinyin);
      if (matchedEntry.meaning) {
        // Make structural "得" smoother inline when translating phrases like 睡得好
        if (matchedWord === '得' && pinyinParts.length > 1) {
          // Omit redundant literal "được" particle when adjacent to adj/verb so Vietnamese reads naturally
        } else {
          meaningParts.push(matchedEntry.meaning.toLowerCase());
        }
      }
      i += Array.from(matchedWord).length;
    } else {
      i += 1;
    }
  }

  const rawVi = meaningParts.join(' ').trim();
  const formattedVi = rawVi ? rawVi.charAt(0).toUpperCase() + rawVi.slice(1) : '';

  return {
    pinyin: pinyinParts.join(' '),
    vietnamese: formattedVi,
    source: 'local'
  };
}

/**
 * Optional smooth translation using Gemini if the user configured their free API key.
 * Returns null if unavailable so UI stays cleanly on local translation.
 */
export async function translateChineseWithGeminiIfConfigured(
  hanziText: string,
  questionContext?: string
): Promise<TranslatedChineseResult | null> {
  if (typeof window === 'undefined') return null;
  const apiKey = localStorage.getItem(GEMINI_KEY_STORAGE)?.trim();
  if (!apiKey || !hanziText.trim()) return null;

  try {
    const prompt = `Người học tiếng Trung vừa nói câu: "${hanziText}"${
      questionContext ? ` (trả lời cho câu hỏi: "${questionContext}")` : ''
    }.
Hãy xuất DUY NHẤT JSON hợp lệ (không markdown):
{
  "pinyin": "Pinyin có dấu thanh điệu chuẩn cho câu người học nói",
  "vietnamese": "Dịch nghĩa tiếng Việt ngắn gọn, tự nhiên câu người học vừa nói"
}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
        })
      }
    );
    if (!res.ok) return null;
    const json = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw);
    if (parsed?.pinyin && parsed?.vietnamese) {
      return {
        pinyin: String(parsed.pinyin).trim(),
        vietnamese: String(parsed.vietnamese).trim(),
        source: 'gemini'
      };
    }
  } catch {
    // Fallback cleanly to local translation
  }
  return null;
}

function getHanziChars(s: string): string[] {
  return s.match(/[\u4e00-\u9fa5]/g) || [];
}

function isEchoingQuestion(spoken: string, questionHanzi: string, sampleAnswerHanzi: string): boolean {
  const spokenChars = getHanziChars(spoken);
  const questionChars = getHanziChars(questionHanzi);
  if (spokenChars.length === 0 || questionChars.length === 0) return false;

  // Symmetric greetings like 早上好 -> 早上好 should never be flagged as question echo
  if (evaluateChineseSpeech(spoken, sampleAnswerHanzi)) return false;

  const qSet = new Set(questionChars);
  const sSet = new Set(spokenChars);
  const sampleSet = new Set(getHanziChars(sampleAnswerHanzi));

  const spokenInQ = spokenChars.filter((c) => qSet.has(c)).length;
  const qCoveredBySpoken = questionChars.filter((c) => sSet.has(c)).length;
  const spokenRatioInQ = spokenInQ / spokenChars.length;
  const qCoverageRatio = qCoveredBySpoken / questionChars.length;

  // Check if sample answer naturally overlaps heavily with question (e.g. symmetric greeting)
  const sampleOverlapWithQ =
    sampleSet.size > 0
      ? [...sampleSet].filter((c) => qSet.has(c)).length / sampleSet.size
      : 0;

  if (sampleOverlapWithQ < 0.7 && spokenRatioInQ >= 0.58 && qCoverageRatio >= 0.45) {
    return true;
  }

  // Also reject repeating typical interrogative tail of the question without answering
  const questionInterrogatives = ['怎么样', '怎么走', '多少钱', '叫什么', '姓什么', '几点', '哪国'];
  for (const iq of questionInterrogatives) {
    if (questionHanzi.includes(iq) && spoken.includes(iq)) {
      return true;
    }
  }
  return false;
}

/**
 * Local heuristic semantic validator for Hỏi–Đáp (allows free-form answers
 * as long as they genuinely address the question and do not repeat the question).
 */
export function evaluateQaReplyLocally(
  spoken: string,
  questionHanzi: string,
  sampleAnswerHanzi: string
): QaEvaluationResult {
  const trans = translateChineseLocally(spoken);
  const spokenChars = getHanziChars(spoken);

  if (spokenChars.length === 0) {
    return {
      isValid: false,
      reasonVi: 'Máy chưa nghe rõ tiếng Trung của bạn. Hãy nói lại rõ hơn nhé.',
      pinyin: trans.pinyin,
      vietnamese: trans.vietnamese,
      source: 'local'
    };
  }

  // 0. Catch garbled speech (stray non-Chinese letters like Lt, unpunctuated broken run-ons, etc.)
  const garbledReason = detectGarbledChatInput(spoken);
  if (garbledReason) {
    return {
      isValid: false,
      reasonVi: garbledReason,
      pinyin: trans.pinyin,
      vietnamese: trans.vietnamese,
      source: 'local'
    };
  }

  // 1. Exact/complete match to sample answer is always valid
  if (evaluateChineseSpeech(spoken, sampleAnswerHanzi)) {
    return {
      isValid: true,
      reasonVi: '',
      pinyin: trans.pinyin,
      vietnamese: trans.vietnamese,
      source: 'local'
    };
  }

  // 2. Reject echoing/repeating the question back
  if (isEchoingQuestion(spoken, questionHanzi, sampleAnswerHanzi)) {
    return {
      isValid: false,
      reasonVi: 'Bạn đang đọc lặp lại câu hỏi chứ chưa trả lời (hãy nói câu đáp lại nhé!).',
      pinyin: trans.pinyin,
      vietnamese: trans.vietnamese,
      source: 'local'
    };
  }

  const singleValidTokens = new Set(['好', '行', '对', '是', '有', '没', '忙', '累', '饿', '渴', '买', '吃', '喝', '去', '来']);
  const uniqueChars = new Set(spokenChars);
  if (spokenChars.length < 2 && !singleValidTokens.has(spokenChars[0])) {
    return {
      isValid: false,
      reasonVi: 'Câu trả lời hơi ngắn, bạn hãy nói thành cụm tự nhiên (từ 2 chữ trở lên) nhé.',
      pinyin: trans.pinyin,
      vietnamese: trans.vietnamese,
      source: 'local'
    };
  }

  // 3. Intent-based relevance check for real-life communication
  const q = questionHanzi;

  // Polite formulas (Thanks / Sorry / Bye / Goodnight)
  if (/谢谢|感谢|对不起|不好意思|麻烦|打扰|再见|晚安|拜拜/.test(q)) {
    const politeOk = /不客气|不用|没事|没关系|别客气|应该|哪里|没啥|再见|拜拜|明天|晚安|谢|客气|麻烦|好的|好呀|好啊|还好|好说|^好$/.test(spoken.trim());
    return politeOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu này nên đáp lịch sự phù hợp tình huống (vd: 不客气, 没关系, 再见...).',
          ...trans
        };
  }

  // Location / Direction questions (在哪里 / 怎么走 / 去哪里)
  if (/在哪里|去哪|哪儿|怎么走|远不远|什么地方|到哪/.test(q)) {
    const placeOk = /在|去|到|往|左|右|前|后|里|外|上|下|旁|对面|近|远|米|分钟|路|街|站|地铁|机场|酒店|公司|学校|医院|超市|家|店|馆|楼|层|越南|河内|胡志明|中国|北京|上海|这|那|不知道|不清|没|不/.test(spoken);
    return placeOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu hỏi về địa điểm/chỉ đường: hãy nói tên nơi chốn, hướng đi hoặc khoảng cách nhé (vd: 在前面, 坐地铁去...).',
          ...trans
        };
  }

  // Food / Drink / Buying / Preference questions (吃什么 / 喝什么 / 喜欢什么 / 买什么 / 要什么)
  if (/吃什么|喝什么|喜欢什么|买什么|要什么|点什么|爱吃|想吃|想喝/.test(q)) {
    const itemOk = /吃|喝|喜欢|爱|想|要|点|买|来|给|茶|咖啡|水|汁|奶|面|饭|菜|蛋|肉|鱼|果|酒|包|书|衣|鞋|手机|都|随便|不|没|可以|行|好/.test(spoken);
    return itemOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Hãy trả lời món ăn, đồ uống hoặc thứ bạn thích/muốn mua nhé (vd: 我想喝茶, 我喜欢吃牛肉面...).',
          ...trans
        };
  }

  // Time / Date / Weather questions (什么时候 / 星期几 / 几月 / 天气)
  if (/什么时候|星期几|几月|几号|哪天|天气|冷吗|热吗|冷不冷|热不热/.test(q)) {
    const timeWeatherOk = /天|点|分|半|早|晚|周|星期|礼拜|月|号|年|今|明|昨|后|现|刚|快|要|热|冷|雨|晴|暖|凉|风|阴|雪|舒服|不错|好|还|不|没/.test(spoken);
    return timeWeatherOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu hỏi về thời gian/thời tiết: hãy nêu thời điểm, thứ ngày hoặc cảm nhận thời tiết nhé.',
          ...trans
        };
  }

  // Why / Situation questions (为什么 / 怎么了)
  if (/为什么|怎么了/.test(q)) {
    const reasonOk = /因为|所以|太|有点|没|不|想|要|忙|累|病|痛|饿|渴|困|难|好|坏|忘|迟|堵|觉得|喜欢|工作|学习|睡|事/.test(spoken);
    return reasonOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu hỏi lý do/tình huống: hãy giải thích ngắn gọn nguyên nhân hoặc tình trạng (vd: 因为我很忙 / 没事...).',
          ...trans
        };
  }

  // Status / Well-being questions (怎么样 / 好吗 / 忙吗 / 累吗)
  if (/怎么样|好吗|忙吗|累吗|还好吗|好不好/.test(q)) {
    const statusOk = /好|挺|很|不错|还行|一般|马虎|忙|累|开心|高兴|快乐|困|饿|渴|睡|没|不|还|行|谢|可以|差不多|槽|糟/.test(spoken);
    return statusOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu hỏi thăm trạng thái/ý kiến: bạn hãy nói tình trạng của mình (vd: 很好, 不错, 有点忙...).',
          ...trans
        };
  }

  // Price / Number / Time / Age / Quantity
  if (/多少钱|几|多少|几点|多大|几岁/.test(q)) {
    const numOrRefusalOk = /[零一二两三四五六七八九十百千万亿0-9块元毛点分半岁个天月年号]|免费|便宜|贵|不知道|没|不要|不用|太|可以|刚|还没|多/.test(spoken);
    return numOrRefusalOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu hỏi về số lượng/giá/giờ: trong câu trả lời cần có số, giờ, giá tiền hoặc từ phủ định/ước lượng.',
          ...trans
        };
  }

  // Name / Origin / Job
  if (/叫什么|姓什么|哪国|哪里人|做什么|什么工作/.test(q)) {
    const identityOk = /我|叫|姓|是|来自|越南|中国|河内|胡志明|学生|老师|工作|做|医生|老板|工程师|名字|不/.test(spoken) && uniqueChars.size >= 2;
    return identityOk
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Hãy trả lời trực tiếp tên, quốc tịch hoặc nghề nghiệp của bạn nhé.',
          ...trans
        };
  }

  // Yes / No or A-or-B Choice
  if (/吗|还是|有没有|好不好|行不行|能不能|可以吗/.test(q)) {
    const qContentSet = new Set(getHanziChars(q).filter((c) => !'吗呢吧啊呀什么哪谁怎么'.includes(c)));
    const aContentSet = new Set(getHanziChars(sampleAnswerHanzi));
    const hasYesNoWord = /是|对|有|没|不|好|行|可以|能|会|想|要|喜欢|爱|都|随便|已经|刚|谢|吃|喝|去|来|买|看|住|知道|清楚|明白/.test(spoken);
    const sharesContextWord = spokenChars.some((c) => qContentSet.has(c) || aContentSet.has(c));
    return hasYesNoWord || sharesContextWord
      ? { isValid: true, reasonVi: '', ...trans }
      : {
          isValid: false,
          reasonVi: 'Câu trả lời chưa khớp với câu hỏi Có/Không hoặc lựa chọn vừa nghe.',
          ...trans
        };
  }

  // General open questions: must be a coherent communicative phrase (not bare question fragment)
  if (
    uniqueChars.size >= 2 &&
    !/^(什么|哪里|谁|为什么|这个|那个)[啊呢吗呀]?$/.test(spokenChars.join(''))
  ) {
    return { isValid: true, reasonVi: '', ...trans };
  }

  return {
    isValid: false,
    reasonVi: 'Câu trả lời chưa rõ nghĩa hoặc chưa khớp câu hỏi. Bạn thử nói lại nhé!',
    ...trans
  };
}

/**
 * Evaluates a free-form Hỏi–Đáp reply cleanly: uses Gemini AI if configured for
 * true semantic understanding (+ exact Pinyin & Vietnamese), falling back seamlessly
 * to `evaluateQaReplyLocally`.
 */
export async function evaluateQaReply(
  spoken: string,
  questionHanzi: string,
  questionMeaning: string,
  sampleAnswerHanzi: string,
  sampleAnswerMeaning: string
): Promise<QaEvaluationResult> {
  const localRes = evaluateQaReplyLocally(spoken, questionHanzi, sampleAnswerHanzi);

  if (typeof window === 'undefined') return localRes;
  const apiKey = localStorage.getItem(GEMINI_KEY_STORAGE)?.trim();
  if (!apiKey || !spoken.trim()) return localRes;

  // Instant shortcuts: exact sample match passes; clear question echo rejects immediately without waiting on network
  if (evaluateChineseSpeech(spoken, sampleAnswerHanzi)) {
    const gemTrans = await translateChineseWithGeminiIfConfigured(spoken, questionHanzi);
    return gemTrans ? { ...localRes, pinyin: gemTrans.pinyin, vietnamese: gemTrans.vietnamese, source: 'gemini' } : localRes;
  }
  if (isEchoingQuestion(spoken, questionHanzi, sampleAnswerHanzi)) {
    return localRes;
  }

  try {
    const prompt = `Bạn là giáo viên tiếng Trung giao tiếp. Học viên vừa luyện phản xạ Hỏi–Đáp:
- Câu hỏi: "${questionHanzi}" (${questionMeaning})
- Câu đáp mẫu tham khảo: "${sampleAnswerHanzi}" (${sampleAnswerMeaning})
- Câu học viên tự nói: "${spoken}"

Quy tắc chấm:
- Học viên KHÔNG cần nói giống câu mẫu; chỉ cần trả lời tự nhiên, hợp ngữ cảnh câu hỏi (chấp nhận sai nhẹ chính tả do nhận diện giọng nói như đồng âm) là isValid = true.
- Nếu học viên đọc lặp lại câu hỏi, nói từ vô nghĩa, hoặc trả lời trật hoàn toàn chủ đề câu hỏi -> isValid = false và viết reasonVi ngắn gọn (1 câu tiếng Việt) chỉ ra cần đáp thế nào.

Xuất DUY NHẤT JSON hợp lệ (không markdown):
{
  "isValid": true,
  "reasonVi": "",
  "pinyin": "Pinyin có dấu thanh điệu chuẩn cho câu học viên vừa nói",
  "vietnamese": "Dịch nghĩa tiếng Việt tự nhiên cho câu học viên vừa nói"
}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
        })
      }
    );
    if (!res.ok) return localRes;
    const json = await res.json();
    const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw);
    if (typeof parsed?.isValid === 'boolean') {
      return {
        isValid: parsed.isValid,
        reasonVi: typeof parsed.reasonVi === 'string' ? parsed.reasonVi.trim() : localRes.reasonVi,
        pinyin: parsed.pinyin ? String(parsed.pinyin).trim() : localRes.pinyin,
        vietnamese: parsed.vietnamese ? String(parsed.vietnamese).trim() : localRes.vietnamese,
        source: 'gemini'
      };
    }
  } catch {
    // Graceful fallback to local QA validator
  }

  return localRes;
}
