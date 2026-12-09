import { normalizeChineseForMatch } from './speech';

export interface SyllableFeedback {
  char: string;
  pinyin: string;
  tone: 1 | 2 | 3 | 4 | 5;
  initial: string;
  final: string;
  matched: boolean | null; // null = chưa kiểm tra, true = khớp, false = cần chỉnh
  toneLabelVi: string;
  toneLabelZh: string;
}

export interface PronunciationTip {
  id: string;
  badge: string;
  titleVi: string;
  titleZh: string;
  detailVi: string;
  detailZh: string;
}

export interface PronunciationAnalysis {
  syllables: SyllableFeedback[];
  tips: PronunciationTip[];
  hasMismatch: boolean;
  toneSandhiNoteVi?: string;
  toneSandhiNoteZh?: string;
}

const TONE_CHAR_MAP: Record<string, { base: string; tone: 1 | 2 | 3 | 4 }> = {
  'ā': { base: 'a', tone: 1 }, 'á': { base: 'a', tone: 2 }, 'ǎ': { base: 'a', tone: 3 }, 'à': { base: 'a', tone: 4 },
  'ē': { base: 'e', tone: 1 }, 'é': { base: 'e', tone: 2 }, 'ě': { base: 'e', tone: 3 }, 'è': { base: 'e', tone: 4 },
  'ī': { base: 'i', tone: 1 }, 'í': { base: 'i', tone: 2 }, 'ǐ': { base: 'i', tone: 3 }, 'ì': { base: 'i', tone: 4 },
  'ō': { base: 'o', tone: 1 }, 'ó': { base: 'o', tone: 2 }, 'ǒ': { base: 'o', tone: 3 }, 'ò': { base: 'o', tone: 4 },
  'ū': { base: 'u', tone: 1 }, 'ú': { base: 'u', tone: 2 }, 'ǔ': { base: 'u', tone: 3 }, 'ù': { base: 'u', tone: 4 },
  'ǖ': { base: 'ü', tone: 1 }, 'ǘ': { base: 'ü', tone: 2 }, 'ǚ': { base: 'ü', tone: 3 }, 'ǜ': { base: 'ü', tone: 4 }
};

function stripToneMarks(syllable: string): { plain: string; tone: 1 | 2 | 3 | 4 | 5 } {
  let tone: 1 | 2 | 3 | 4 | 5 = 5;
  let plain = '';
  for (const ch of syllable.toLowerCase()) {
    const mapped = TONE_CHAR_MAP[ch];
    if (mapped) {
      tone = mapped.tone;
      plain += mapped.base;
    } else if (ch === 'v') {
      plain += 'ü';
    } else {
      plain += ch;
    }
  }
  return { plain, tone };
}

const PINYIN_SYLLABLE_RE =
  /^(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|iao|uai|ian|uan|üan|ang|eng|ing|ong|ai|ei|ao|ou|ia|ie|iu|ua|uo|ui|üe|an|en|in|un|ün|er|[aoeiuü])(?:r(?![aoeiuü]))?/i;

/**
 * Split concatenated Pinyin tokens like "Zhōngwén" -> ["Zhōng", "wén"]
 * cleanly so each Hanzi character aligns with its own syllable.
 */
export function splitPinyinSyllables(pinyin: string): string[] {
  if (!pinyin) return [];
  const words = pinyin
    .replace(/[.,!?;:"'()（）【】《》—–\-，。！？、；：“”‘’]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const result: string[] = [];
  for (const word of words) {
    let remaining = word;
    let safety = 0;
    while (remaining.length > 0 && safety < 20) {
      safety++;
      const { plain } = stripToneMarks(remaining);
      const match = plain.match(PINYIN_SYLLABLE_RE);
      if (match && match[0].length > 0) {
        const len = match[0].length;
        // Avoid leaving dangling consonant (e.g. "n" at boundary of "dànshì" is already valid "dan",
        // but for "fēngjǐng" ensure "ng" isn't split from trailing vowel like "nán'gǎo" vs "cháng'ān").
        const nextChar = plain[len];
        if (
          len >= 2 &&
          match[0].endsWith('g') &&
          plain.endsWith('ng') === false &&
          nextChar &&
          /[aoeiuü]/.test(nextChar) &&
          match[0].endsWith('ng')
        ) {
          // e.g. "zhōngg..." wouldn't match vowel after g, whereas "rénge..." splits as ren + ge
          const altLen = len - 1;
          result.push(remaining.slice(0, altLen));
          remaining = remaining.slice(altLen);
        } else if (
          len >= 2 &&
          match[0].endsWith('n') &&
          !match[0].endsWith('ng') &&
          nextChar &&
          /[aoeiuü]/.test(nextChar) &&
          match[0].slice(0, -1).match(PINYIN_SYLLABLE_RE)?.[0].length === len - 1
        ) {
          // Wait: "qǐngwèn" -> "qǐng" + "wèn" ('w' not vowel); "xiànzài" -> 'z' not vowel; "jīnnián" -> 'n' not vowel;
          // For "tiāné" or "fāngàn" without apostrophe: "fāng" + "àn" vs "fān" + "gàn"
          result.push(remaining.slice(0, len - 1));
          remaining = remaining.slice(len - 1);
        } else {
          result.push(remaining.slice(0, len));
          remaining = remaining.slice(len);
        }
      } else {
        result.push(remaining);
        break;
      }
    }
  }
  return result;
}

function parseInitialAndFinal(plainSyllable: string): { initial: string; final: string } {
  const twoCharInitials = ['zh', 'ch', 'sh'];
  for (const ini of twoCharInitials) {
    if (plainSyllable.startsWith(ini)) {
      return { initial: ini, final: plainSyllable.slice(2) };
    }
  }
  const oneCharInitials = 'bpmfdtnlgkhjqxrzcsyw';
  if (plainSyllable.length > 1 && oneCharInitials.includes(plainSyllable[0])) {
    return { initial: plainSyllable[0], final: plainSyllable.slice(1) };
  }
  return { initial: '', final: plainSyllable };
}

function getToneDescription(tone: 1 | 2 | 3 | 4 | 5): { vi: string; zh: string } {
  switch (tone) {
    case 1:
      return { vi: 'Thanh 1 (ˉ): ngân cao, phẳng đều', zh: '第一声 (ˉ)：高平拖长' };
    case 2:
      return { vi: 'Thanh 2 (ˊ): kéo lên cao dứt khoát', zh: '第二声 (ˊ)：由中升高' };
    case 3:
      return { vi: 'Thanh 3 (ˇ): hạ trầm xuống đáy cổ', zh: '第三声 (ˇ)：先降到底再微扬' };
    case 4:
      return { vi: 'Thanh 4 (ˋ): dằn mạnh từ cao xuống thấp', zh: '第四声 (ˋ)：干脆由高急降' };
    default:
      return { vi: 'Thanh nhẹ: đọc lướt ngắn và nhẹ', zh: '轻声：轻短带过' };
  }
}

/**
 * Compute LCS matched indices of `targetChars` against `spokenChars`
 * using the same normalization/homophone equivalence as `evaluateChineseSpeech`.
 */
function findMatchedTargetIndices(targetChars: string[], spokenRaw: string): Set<number> {
  const cleanSpoken = normalizeChineseForMatch(spokenRaw);
  const cleanTargets = targetChars.map((c) => normalizeChineseForMatch(c));
  const m = cleanSpoken.length;
  const n = cleanTargets.length;
  const matched = new Set<number>();
  if (m === 0 || n === 0) return matched;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (cleanSpoken[i - 1] === cleanTargets[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = dp[i - 1][j] >= dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
      }
    }
  }

  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (cleanSpoken[i - 1] === cleanTargets[j - 1]) {
      matched.add(j - 1);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  return matched;
}

export function analyzePronunciation(
  targetHanzi: string,
  targetPinyin?: string,
  spokenText?: string
): PronunciationAnalysis {
  const hanziChars = (targetHanzi.match(/[\u4e00-\u9fa5]/g) || []);
  let rawSyllables = splitPinyinSyllables(targetPinyin || '');

  // Handle trailing '儿' erhua when Pinyin attaches 'r' to the previous syllable (e.g. "yìdiǎnr" -> "一点儿")
  if (rawSyllables.length < hanziChars.length) {
    const expanded: string[] = [];
    for (let i = 0; i < rawSyllables.length; i++) {
      const syl = rawSyllables[i];
      if (syl.length > 2 && syl.endsWith('r') && !syl.endsWith('er') && expanded.length + (rawSyllables.length - i) < hanziChars.length) {
        expanded.push(syl.slice(0, -1), 'er');
      } else {
        expanded.push(syl);
      }
    }
    rawSyllables = expanded;
  }

  const hasSpoken = Boolean(spokenText && spokenText.trim().length > 0);
  const matchedIdx = hasSpoken ? findMatchedTargetIndices(hanziChars, spokenText!) : new Set<number>();

  const syllables: SyllableFeedback[] = hanziChars.map((ch, idx) => {
    const py = rawSyllables[idx] || '';
    const { plain, tone } = stripToneMarks(py);
    const { initial, final } = parseInitialAndFinal(plain);
    const desc = getToneDescription(tone);
    return {
      char: ch,
      pinyin: py,
      tone,
      initial,
      final,
      matched: hasSpoken ? matchedIdx.has(idx) : null,
      toneLabelVi: desc.vi,
      toneLabelZh: desc.zh
    };
  });

  const hasMismatch = hasSpoken && syllables.some((s) => s.matched === false);

  // Detect native Mandarin tone sandhi: 3 + 3 -> 2 + 3, 不 + 4 -> bú, 一 + tone -> yí/yì
  let toneSandhiNoteVi: string | undefined;
  let toneSandhiNoteZh: string | undefined;
  for (let i = 0; i < syllables.length - 1; i++) {
    const cur = syllables[i];
    const next = syllables[i + 1];
    if (cur.tone === 3 && next.tone === 3) {
      const pairHanzi = `${cur.char}${next.char}`;
      toneSandhiNoteVi = `Biến điệu chuẩn bản xứ ở "${pairHanzi}": hai thanh 3 đi liền → chữ đầu (${cur.char}) đọc lên giọng thành thanh 2, chữ sau giữ thanh 3 trầm.`;
      toneSandhiNoteZh = `三声变调 “${pairHanzi}”：前字读近二声，后字保持三声。`;
      break;
    }
    if (cur.char === '不' && next.tone === 4) {
      toneSandhiNoteVi = `Biến điệu chuẩn bản xứ ở "不${next.char}": trước thanh 4 (${next.pinyin}), chữ "不" phải đọc lên giọng thành "bú"!`;
      toneSandhiNoteZh = `“不”字变调：在第四声（${next.pinyin}）前需读成第二声 bú！`;
      break;
    }
    if (cur.char === '一' && next.tone >= 1 && next.tone <= 4 && (i === 0 || syllables[i - 1].char !== '第')) {
      const targetToneDesc = next.tone === 4 ? 'yí (thanh 2)' : 'yì (thanh 4)';
      const targetToneZh = next.tone === 4 ? '第二声 yí' : '第四声 yì';
      toneSandhiNoteVi = `Biến điệu chuẩn bản xứ ở "一${next.char}": trước "${next.pinyin}", chữ "一" đọc thành ${targetToneDesc}.`;
      toneSandhiNoteZh = `“一”字变调：在（${next.pinyin}）前读作${targetToneZh}。`;
      break;
    }
  }

  // Prioritize tips for mismatched syllables first (if any), else inspect full phrase
  const focusSyllables = hasMismatch
    ? syllables.filter((s) => s.matched === false)
    : syllables;

  const tipsMap = new Map<string, PronunciationTip>();
  const addTip = (tip: PronunciationTip) => {
    if (!tipsMap.has(tip.id)) tipsMap.set(tip.id, tip);
  };

  for (const s of focusSyllables) {
    // 1. Aspirated stops & affricates
    if (['p', 't', 'k', 'q', 'ch', 'c'].includes(s.initial)) {
      addTip({
        id: 'aspirated',
        badge: s.pinyin || s.initial,
        titleVi: `Bật hơi mạnh ở "${s.char}" (${s.pinyin})`,
        titleZh: `送气音 “${s.char}” (${s.pinyin})`,
        detailVi: `Âm đầu "${s.initial}" phải đẩy luồng hơi mạnh bật ra khỏi miệng (khác hoàn toàn b, d, g, j, zh, z không bật hơi).`,
        detailZh: `声母 “${s.initial}” 需强力送气，切勿发成不送气音。`
      });
    }

    // 2. Retroflex initials
    if (['zh', 'ch', 'sh', 'r'].includes(s.initial)) {
      addTip({
        id: 'retroflex',
        badge: s.pinyin || s.initial,
        titleVi: `Uốn đầu lưỡi ở "${s.char}" (${s.pinyin})`,
        titleZh: `翘舌音 “${s.char}” (${s.pinyin})`,
        detailVi:
          s.initial === 'r'
            ? 'Cong đầu lưỡi chạm gần vòm trên, đọc nhẹ giữa "r" và "d" (không rung lưỡi).'
            : `Cuộn đầu lưỡi chạm nhẹ lên vòm họng trên khi phát âm "${s.initial}" (tránh đọc bẹt thành z, c, s).`,
        detailZh: `发 “${s.initial}” 时舌尖向上翘起贴近硬腭前部。`
      });
    }

    // 3. Dental sibilants z, c, s
    if (['z', 'c', 's'].includes(s.initial)) {
      addTip({
        id: 'dental',
        badge: s.pinyin || s.initial,
        titleVi: `Đầu lưỡi thẳng ở "${s.char}" (${s.pinyin})`,
        titleZh: `平舌音 “${s.char}” (${s.pinyin})`,
        detailVi: `Đặt đầu lưỡi thẳng chạm sau kẽ răng trên ("z" ~ dz, "c" ~ ts bật hơi, "s" xì hơi rõ).`,
        detailZh: `发 “${s.initial}” 时舌尖平伸抵住上齿背。`
      });
    }

    // 4. Palatal j, q, x
    if (['j', 'q', 'x'].includes(s.initial)) {
      addTip({
        id: 'palatal',
        badge: s.pinyin || s.initial,
        titleVi: `Mặt lưỡi & kéo môi nhẹ ở "${s.char}" (${s.pinyin})`,
        titleZh: `舌面音 “${s.char}” (${s.pinyin})`,
        detailVi: `Khóe miệng hơi kéo ngang như đang cười, mặt lưỡi nâng chạm vòm cứng ("j" ~ ch nhẹ, "q" ~ ch bật hơi mạnh, "x" ~ xì mềm).`,
        detailZh: `发 “${s.initial}” 时嘴角微展，舌面前部抬起贴近硬腭。`
      });
    }

    // 5. Rounded ü vowel (written u after j/q/x/y, or ü after l/n)
    const isUmlaut =
      s.final.includes('ü') ||
      (['j', 'q', 'x', 'y'].includes(s.initial) && s.final.startsWith('u'));
    if (isUmlaut) {
      addTip({
        id: 'umlaut',
        badge: s.pinyin || s.final,
        titleVi: `Chu môi tròn âm "ü" ở "${s.char}" (${s.pinyin})`,
        titleZh: `圆唇音 “${s.char}” (${s.pinyin})`,
        detailVi: `Chu môi tròn cố định rồi phát âm gần chữ "uy" (giữ nguyên khẩu hình tròn môi đến hết chữ, không đọc thành "u").`,
        detailZh: `发 ü 音时双唇撮圆保持不变，不要发成 u。`
      });
    }

    // 6. Nasal -ng vs -n / erhua / standalone e
    if (s.final.endsWith('ng')) {
      addTip({
        id: 'nasal-ng',
        badge: s.pinyin || s.final,
        titleVi: `Âm mũi sâu "-ng" ở "${s.char}" (${s.pinyin})`,
        titleZh: `后鼻音 “${s.char}” (${s.pinyin})`,
        detailVi: `Mở khoang miệng sau và kéo âm vang ra mũi cho đầy chữ (rõ hơn đuôi "-n").`,
        detailZh: `发后鼻音 “${s.final}” 时舌根后缩抬起，声音沉厚。`
      });
    } else if (s.final === 'er') {
      addTip({
        id: 'er',
        badge: s.pinyin || 'er',
        titleVi: `Cuộn lưỡi âm "er" ở "${s.char}" (${s.pinyin})`,
        titleZh: `卷舌韵母 “${s.char}” (${s.pinyin})`,
        detailVi: `Vừa đọc âm "ơ" vừa cuộn cong đầu lưỡi nhẹ vào trong.`,
        detailZh: `发 “er” 时边发央元音边轻轻卷舌。`
      });
    } else if (s.final === 'e' && s.initial) {
      addTip({
        id: 'vowel-e',
        badge: s.pinyin || 'e',
        titleVi: `Âm "e" đọc gần "ưa/ơ" ở "${s.char}" (${s.pinyin})`,
        titleZh: `单韵母 e “${s.char}” (${s.pinyin})`,
        detailVi: `Mở miệng vừa phải đọc sâu trong họng giữa "ưa" và "ơ" (không đọc tròn thành "ê").`,
        detailZh: `“e” 音口半开、舌位靠后，接近“呃/鹅”的韵腹。`
      });
    } else if (s.final === 'o' && ['b', 'p', 'm', 'f', 'w'].includes(s.initial)) {
      addTip({
        id: 'labial-o',
        badge: s.pinyin || 'o',
        titleVi: `Vần "o" chuẩn Bắc Kinh ở "${s.char}" (${s.pinyin})`,
        titleZh: `唇音+o “${s.char}” (${s.pinyin})`,
        detailVi: `Sau b/p/m/f, người bản xứ đọc âm "o" lướt nhẹ như "uô" (vd ${s.pinyin} nghe gần uô), tránh đọc "ô" cứng.`,
        detailZh: `声母 b/p/m/f 拼 o 时带有轻微合口过渡，接近 uo 音。`
      });
    } else if (s.final === 'iu' || s.final === 'ui') {
      addTip({
        id: 'reduced-diphthong',
        badge: s.pinyin || s.final,
        titleVi: `Đủ âm giữa cho "${s.char}" (${s.pinyin})`,
        titleZh: `复韵母省写 “${s.char}” (${s.pinyin})`,
        detailVi:
          s.final === 'iu'
            ? `Viết tắt "iu" nhưng đọc đầy đủ như "i-âu" (iou), kéo tròn âm khi xuống/lên thanh điệu.`
            : `Viết tắt "ui" nhưng đọc đầy đủ như "u-ây" (uei), giữ tròn âm để nghe chuẩn bản xứ.`,
        detailZh: `“${s.final}” 在实际拼读中应保留中间过渡音（iou / uei）。`
      });
    }
  }

  // Always include tone coaching for top focus syllables (especially tone 3 or tone 4 or when mismatched)
  const toneFocus = focusSyllables.find((s) => s.tone === 3 || s.tone === 4) || focusSyllables[0];
  if (toneFocus && toneFocus.pinyin) {
    addTip({
      id: `tone-${toneFocus.tone}`,
      badge: toneFocus.pinyin,
      titleVi: `Thanh điệu chữ "${toneFocus.char}" (${toneFocus.pinyin})`,
      titleZh: `声调提醒 “${toneFocus.char}” (${toneFocus.pinyin})`,
      detailVi: toneFocus.toneLabelVi,
      detailZh: toneFocus.toneLabelZh
    });
  }

  return {
    syllables,
    tips: Array.from(tipsMap.values()).slice(0, 3),
    hasMismatch,
    toneSandhiNoteVi,
    toneSandhiNoteZh
  };
}
