import { HSK1_VOCAB } from '../data/hsk1';
import { HSK2_VOCAB } from '../data/hsk2';
import { HSK3_VOCAB } from '../data/hsk3';
import { ALL_TOPIC_BANKS } from '../data/lessonChapters';
import { CHAT_SCENARIOS, GEMINI_KEY_STORAGE } from './aiChatEngine';

export interface TranslatedChineseResult {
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
