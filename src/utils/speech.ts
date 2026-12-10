// Utility for Native Chinese Speech Synthesis and Recognition

// Mapping pure Pinyin letters to their standard Chinese phonetic Hanzi characters
// In Chinese phonetic pedagogy, initials are taught with carrier vowels (b -> 玻 bō, zh -> 知 zhī, etc.)
// Passing Hanzi ensures the browser/iOS Safari never mistakes Latin letters for English!
const PINYIN_TO_HANZI_MAP: Record<string, string> = {
  // Thanh mẫu (Initials) - Standard Chinese carrier characters
  'b': '玻',   // bō
  'p': '坡',   // pō
  'm': '摸',   // mō
  'f': '佛',   // fó
  'd': '德',   // dé (avoids neutral-tone 'de' on 得)
  't': '特',   // tè
  'n': '讷',   // nè
  'l': '勒',   // lè
  'g': '哥',   // gē
  'k': '科',   // kē
  'h': '喝',   // hē
  'j': '基',   // jī
  'q': '七',   // qī
  'x': '西',   // xī
  'zh': '知',  // zhī
  'ch': '吃',  // chī
  'sh': '诗',  // shī
  'r': '日',   // rì
  'z': '资',   // zī
  'c': '雌',   // cí (clear standard Mandarin carrier vs archaic 疵)
  's': '思',   // sī
  'y': '衣',   // yī
  'w': '乌',   // wū

  // Vận mẫu đơn (Single Finals)
  'a': '啊',   // ā
  'o': '喔',   // ō
  'e': '鹅',   // é
  'i': '衣',   // yī
  'u': '乌',   // wū
  'ü': '迂',   // yū
  'v': '迂',   // yū

  // Vận mẫu kép (Compound Finals)
  'ai': '爱',  // ài
  'ei': '诶',  // ēi
  'ao': '奥',  // ào
  'ou': '欧',  // ōu
  'ia': '鸭',  // yā
  'ie': '椰',  // yē
  'iao': '腰', // yāo
  'iu': '优',  // yōu
  'ua': '蛙',  // wā
  'uo': '窝',  // wō
  'uai': '歪', // wāi
  'ui': '微',  // wēi
  'üe': '月',  // yuè
  've': '月',  // yuè

  // Vận mẫu mũi (Nasal Finals)
  'an': '安',  // ān
  'en': '恩',  // ēn
  'in': '因',  // yīn
  'un': '温',  // wēn
  'ün': '晕',  // yūn
  'vn': '晕',  // yūn
  'ian': '烟', // yān
  'uan': '弯', // wān
  'üan': '冤', // yuān
  'van': '冤', // yuān
  'ang': '昂', // áng
  'eng': '鞥', // ēng
  'ing': '英', // yīng
  'ong': '翁', // wēng
  'iang': '央',// yāng
  'iong': '雍',// yōng
  'uang': '汪',// wāng
  'ueng': '翁',// wēng
  'er': '二',  // èr

  // Thanh điệu (Tones on standard carriers)
  'ā': '啊',
  'á': '啊',
  'ǎ': '啊',
  'à': '啊',
  'mā': '妈',
  'má': '麻',
  'mǎ': '马',
  'mà': '骂'
};

// Cached voices for browsers (iOS / Chrome / Safari)
let cachedVoices: SpeechSynthesisVoice[] = [];
let needsMediaRouteReset = false;
let activeSpeechResolve: (() => void) | null = null;
let routeUnlockAudio: HTMLAudioElement | null = null;

// Tiny 44-byte silent PCM WAV to nudge iOS Safari hardware mixer back to Media Playback after Mic usage
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export const ensurePlaybackAudioSession = (forceRouteNudge: boolean = false): void => {
  if (typeof window === 'undefined') return;
  try {
    const nav = navigator as any;
    if (nav?.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // AudioSession API not supported on this browser; continue safely
  }

  if ((needsMediaRouteReset || forceRouteNudge) && typeof Audio !== 'undefined') {
    needsMediaRouteReset = false;
    try {
      if (!routeUnlockAudio) {
        routeUnlockAudio = new Audio(SILENT_WAV_DATA_URI);
        routeUnlockAudio.setAttribute('playsinline', 'true');
        routeUnlockAudio.volume = 0.01;
      }
      routeUnlockAudio.currentTime = 0;
      const p = routeUnlockAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } catch {
      // Ignore autoplay restriction errors when called outside user gesture
    }
  }
};

const setRecordAudioSession = (): void => {
  if (typeof window === 'undefined') return;
  needsMediaRouteReset = true;
  try {
    const nav = navigator as any;
    if (nav?.audioSession) {
      nav.audioSession.type = 'play-and-record';
    }
  } catch {
    // Ignore on unsupported browsers
  }
};

const selectBestChineseVoice = (voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined => {
  if (!voices || voices.length === 0) return undefined;

  const isMandarinMainland = (v: SpeechSynthesisVoice) =>
    v.lang === 'zh-CN' ||
    v.lang === 'cmn-Hans-CN' ||
    v.lang === 'zh_CN' ||
    v.lang === 'zh-Hans-CN' ||
    v.lang === 'zh-Hans';

  const isCantonese = (v: SpeechSynthesisVoice) => {
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    return (
      lang.includes('hk') ||
      lang.includes('yue') ||
      name.includes('cantonese') ||
      name.includes('sinji') ||
      name.includes('sin-ji') ||
      name.includes('hong kong')
    );
  };

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    let score = 0;

    if (isCantonese(v)) return -500; // Never select Cantonese as Standard Putonghua

    if (isMandarinMainland(v)) score += 200;
    else if (lang === 'zh-tw' || lang === 'cmn-hant-tw' || lang === 'zh-hant-tw') score += 60;
    else if (lang.startsWith('zh') || lang.startsWith('cmn')) score += 45;
    else if (name.includes('chinese') || name.includes('mandarin') || name.includes('putonghua')) score += 35;
    else return -1;

    // Prefer natural, high-fidelity native Putonghua voices
    if (name.includes('tingting') || name.includes('ting-ting')) score += 50;
    if (name.includes('xiaoxiao') || name.includes('yunxi') || name.includes('yunjian') || name.includes('yunyang')) {
      score += 48;
    }
    if (name.includes('google') && (lang.includes('cn') || name.includes('普通话'))) score += 45;
    if (name.includes('yaoyao') || name.includes('kangkang') || name.includes('huihui') || name.includes('xiaoyi')) {
      score += 38;
    }
    if (name.includes('natural') || name.includes('neural') || name.includes('enhanced') || name.includes('premium')) {
      score += 32;
    }
    if (name.includes('meijia') || name.includes('mei-jia')) score += 12;
    if (name.includes('compact')) score -= 25;
    if (name.includes('espeak')) score -= 60;

    return score;
  };

  let best: SpeechSynthesisVoice | undefined;
  let bestScore = -1;
  for (const v of voices) {
    const s = scoreVoice(v);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return best;
};

if (typeof window !== 'undefined') {
  ensurePlaybackAudioSession(false);
  const unlockOnFirstGesture = () => ensurePlaybackAudioSession(true);
  window.addEventListener('pointerdown', unlockOnFirstGesture, { once: true, passive: true });
  window.addEventListener('touchstart', unlockOnFirstGesture, { once: true, passive: true });

  if ('speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices();
    };
  }
}

export interface SpeechPhrase {
  text: string;
  pitch: number;
  pauseAfterMs: number;
}

let speechSessionCounter = 0;
let activePhraseTimer: number | null = null;

export const extractChineseSpeechText = (input: string): string => {
  const trimmed = input.trim();
  if (!trimmed) return '';

  // Normalize ASCII punctuation inside Chinese text to Chinese punctuation for natural TTS phrasing
  const normalized = trimmed
    .replace(/,/g, '，')
    .replace(/;/g, '；')
    .replace(/:/g, '：')
    .replace(/\?/g, '？')
    .replace(/!/g, '！')
    .replace(/\./g, '。');

  const hasHanzi = /[\u4e00-\u9fa5]/.test(normalized);
  if (hasHanzi) {
    // Keep Hanzi, digits, and Chinese punctuation; strip explanatory Latin/Vietnamese glosses
    const pieces = normalized.match(/[\u4e00-\u9fa50-9，、；：。？！]+/g);
    if (pieces && pieces.length > 0) {
      return pieces.join('').replace(/([，、；：。？！])\1+/g, '$1');
    }
  }

  const cleanKey = trimmed.toLowerCase();
  return PINYIN_TO_HANZI_MAP[cleanKey] || trimmed;
};

export const splitChineseSpeechPhrases = (text: string, rate: number = 0.85): SpeechPhrase[] => {
  const cleanText = extractChineseSpeechText(text);
  if (!cleanText) return [];

  // Split into natural clauses while keeping trailing punctuation for prosody
  const rawClauses = cleanText.match(/[^，、；：。？！]+[，、；：。？！]*/g) || [cleanText];
  const clauses = rawClauses.map((c) => c.trim()).filter(Boolean);
  const rateScale = Math.min(1.35, Math.max(0.85, 0.85 / Math.max(0.3, rate)));

  return clauses.map((clause, idx) => {
    const isLast = idx === clauses.length - 1;
    const lastChar = clause[clause.length - 1];
    let pitch = 1.0;
    let basePause = 240;

    if (lastChar === '？') {
      pitch = 1.05;
      basePause = 320;
    } else if (lastChar === '！') {
      pitch = 1.04;
      basePause = 280;
    } else if (lastChar === '。') {
      pitch = 0.99;
      basePause = 340;
    } else if (lastChar === '，' || lastChar === '、' || lastChar === '；' || lastChar === '：') {
      pitch = 1.0;
      basePause = 240;
    }

    return {
      text: clause,
      pitch,
      pauseAfterMs: isLast ? 0 : Math.round(basePause * rateScale)
    };
  });
};

export const speakChinese = (text: string, rate: number = 0.85): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('Trình duyệt không hỗ trợ Web Speech Synthesis');
      resolve();
      return;
    }

    // Ensure mobile speaker output uses full-volume Media Playback route & obeys phone volume buttons
    ensurePlaybackAudioSession();

    const mySessionId = ++speechSessionCounter;
    if (activePhraseTimer !== null) {
      window.clearTimeout(activePhraseTimer);
      activePhraseTimer = null;
    }

    // Settle any previous pending promise before cancelling queued speech
    if (activeSpeechResolve) {
      const prevResolve = activeSpeechResolve;
      activeSpeechResolve = null;
      prevResolve();
    }

    // Cancel any ongoing speech and unpause if stuck on iOS/Chrome
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const phrases = splitChineseSpeechPhrases(text, rate);
    if (phrases.length === 0) {
      resolve();
      return;
    }

    // Force clearest Native Mainland Putonghua Voice (always query fresh list in case OS loaded late)
    const freshVoices = window.speechSynthesis.getVoices();
    if (freshVoices.length > 0) {
      cachedVoices = freshVoices;
    }
    const voices = cachedVoices;
    const zhVoice = selectBestChineseVoice(voices);

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (activePhraseTimer !== null && speechSessionCounter === mySessionId) {
        window.clearTimeout(activePhraseTimer);
        activePhraseTimer = null;
      }
      if (activeSpeechResolve === finish) {
        activeSpeechResolve = null;
      }
      resolve();
    };

    activeSpeechResolve = finish;

    const speakClauseAt = (idx: number) => {
      if (settled || speechSessionCounter !== mySessionId) {
        finish();
        return;
      }
      if (idx >= phrases.length) {
        finish();
        return;
      }

      const phrase = phrases[idx];
      const utterance = new SpeechSynthesisUtterance(phrase.text);
      utterance.lang = 'zh-CN';
      utterance.rate = rate;
      utterance.volume = 1; // Maximum synthesis output (scaled directly by device media volume)
      utterance.pitch = phrase.pitch;

      if (zhVoice) {
        utterance.voice = zhVoice;
      }

      const advanceToNext = () => {
        if (settled || speechSessionCounter !== mySessionId) {
          finish();
          return;
        }
        if (idx >= phrases.length - 1) {
          finish();
          return;
        }
        if (phrase.pauseAfterMs > 0) {
          activePhraseTimer = window.setTimeout(() => {
            activePhraseTimer = null;
            speakClauseAt(idx + 1);
          }, phrase.pauseAfterMs);
        } else {
          speakClauseAt(idx + 1);
        }
      };

      utterance.onend = advanceToNext;
      utterance.onerror = advanceToNext;
      window.speechSynthesis.speak(utterance);
    };

    speakClauseAt(0);
  });
};

// Check if browser/device supports Speech Recognition (Luyện nói)
export const isSpeechRecognitionSupported = (): boolean => {
  return typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
};

// Normalize spoken/target Chinese text for resilient matching on mobile ASR
export const normalizeChineseForMatch = (input: string): string => {
  const digitMap: Record<string, string> = {
    '0': '零',
    '1': '一',
    '2': '二',
    '3': '三',
    '4': '四',
    '5': '五',
    '6': '六',
    '7': '七',
    '8': '八',
    '9': '九'
  };

  const homophoneMap: Record<string, string> = {
    '她': '他',
    '它': '他',
    '作': '做',
    '地': '的',
    '得': '的',
    '再': '在',
    '座': '坐',
    '象': '像',
    '〇': '零',
    '嘛': '吗'
  };

  return input
    .replace(/[0-9]/g, (d) => digitMap[d] || d)
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、；：“”‘’（）\s]/g, '')
    .replace(/[她它作地得再座象〇嘛]/g, (ch) => homophoneMap[ch] || ch)
    .trim();
};

const computeOrderedLcsLength = (spoken: string, target: string): number => {
  const m = spoken.length;
  const n = target.length;
  if (m === 0 || n === 0) return 0;
  let prev = new Array<number>(n + 1).fill(0);
  let curr = new Array<number>(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (spoken[i - 1] === target[j - 1]) {
        curr[j] = prev[j - 1] + 1;
      } else {
        curr[j] = prev[j] >= curr[j - 1] ? prev[j] : curr[j - 1];
      }
    }
    [prev, curr] = [curr, prev];
    curr.fill(0);
  }

  return prev[n];
};

export const evaluateChineseSpeech = (spoken: string, target: string): boolean => {
  const cleanSpoken = normalizeChineseForMatch(spoken);
  const cleanTarget = normalizeChineseForMatch(target);

  if (!cleanSpoken || !cleanTarget) return false;

  // Must contain the full target sentence (never allow half-sentence cleanTarget.includes(cleanSpoken))
  if (cleanSpoken.includes(cleanTarget)) {
    return true;
  }

  const lcs = computeOrderedLcsLength(cleanSpoken, cleanTarget);
  return cleanSpoken.length >= cleanTarget.length && lcs === cleanTarget.length;
};

const stripPunctAndSpaces = (input: string): string =>
  input.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、；：“”‘’（）\s]/g, '').trim();

/**
 * Align spoken characters in order to target character indices via LCS (matching rightmost
 * spoken occurrence of repeated chars first) so we can isolate right chars vs noise.
 */
const alignSpokenToTargetSlots = (
  spoken: string,
  target: string
): { matchedSlots: Map<number, string>; cleanMatchedText: string; rawLen: number } => {
  const sRaw = Array.from(stripPunctAndSpaces(spoken));
  const sNorm = sRaw.map((c) => normalizeChineseForMatch(c));
  const tNorm = Array.from(normalizeChineseForMatch(target));
  const m = sNorm.length;
  const n = tNorm.length;
  const matchedSlots = new Map<number, string>();
  if (m === 0 || n === 0) {
    return { matchedSlots, cleanMatchedText: '', rawLen: m };
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (sNorm[i - 1] === tNorm[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = dp[i - 1][j] >= dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
      }
    }
  }

  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (sNorm[i - 1] === tNorm[j - 1]) {
      if (!matchedSlots.has(j - 1)) {
        matchedSlots.set(j - 1, sRaw[i - 1]);
      }
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  const orderedText = Array.from(matchedSlots.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([, ch]) => ch)
    .join('');

  return { matchedSlots, cleanMatchedText: orderedText, rawLen: m };
};

/**
 * Extract clean matched Chinese text without trailing/leading noise or misspoken words.
 * When `spoken` already satisfies `target`, returns ONLY the cleanest matched characters
 * in target order (drops earlier/interleaved mistakes like "爬" or "去").
 */
export const extractCleanMatchedSpeech = (spoken: string, target: string): string => {
  const trimmed = spoken.trim();
  if (!trimmed || !target?.trim()) return trimmed;
  if (!evaluateChineseSpeech(trimmed, target)) return trimmed;

  const cleanTarget = normalizeChineseForMatch(target);
  const chars = Array.from(trimmed);
  let bestCandidate = '';
  let bestScore = -Infinity;

  for (let start = chars.length - 1; start >= 0; start--) {
    const candidate = chars.slice(start).join('').trim();
    if (!candidate || !evaluateChineseSpeech(candidate, target)) continue;
    const cleanCand = normalizeChineseForMatch(candidate);
    const lcs = cleanCand.includes(cleanTarget)
      ? cleanTarget.length
      : computeOrderedLcsLength(cleanCand, cleanTarget);
    const extraChars = Math.max(0, cleanCand.length - lcs);
    const score = lcs * 10 - extraChars * 3;

    if (score > bestScore) {
      bestScore = score;
      bestCandidate = candidate;
    }
  }

  const chosen = bestCandidate || trimmed;
  const aligned = alignSpokenToTargetSlots(chosen, target);
  if (aligned.cleanMatchedText && evaluateChineseSpeech(aligned.cleanMatchedText, target)) {
    return aligned.cleanMatchedText;
  }
  return chosen;
};

const VALID_REDUPLICATED_CHARS = new Set([
  '妈', '爸', '哥', '姐', '弟', '妹', '奶', '爷', '叔', '宝',
  '谢', '看', '试', '听', '说', '走', '想', '问', '聊', '笑',
  '慢', '好', '少', '多', '大', '小', '高', '长', '早', '快',
  '星', '虎', '马', '哈', '嘻', '啦', '呀', '个', '天', '年', '人', '常'
]);

/**
 * Deduplicate overlapping recognition segments and unintended stutter repeats
 * in free-speech mode (e.g. "我睡" + "我睡得好" -> "我睡得好", "我我" -> "我"),
 * while keeping legitimate Chinese reduplication like 妈妈, 谢谢, 看看.
 */
export const mergeFreeSpokenSegments = (segments: string[]): string => {
  const clean = segments.map((s) => s.trim()).filter(Boolean);
  if (clean.length === 0) return '';

  let merged = clean[0];
  for (let i = 1; i < clean.length; i++) {
    const next = clean[i];
    if (!next) continue;
    if (merged.endsWith(next)) continue;
    if (next.startsWith(merged)) {
      merged = next;
      continue;
    }

    const maxOverlap = Math.min(merged.length, next.length);
    let overlapLen = 0;
    for (let len = maxOverlap; len >= 1; len--) {
      if (merged.slice(-len) === next.slice(0, len)) {
        // Avoid merging legitimate 1-char reduplication like 妈 + 妈 across pause unless >= 2 chars or non-reduplicated char
        if (len >= 2 || !VALID_REDUPLICATED_CHARS.has(next[0])) {
          overlapLen = len;
          break;
        }
      }
    }
    merged = overlapLen > 0 ? merged + next.slice(overlapLen) : merged + next;
  }

  // Collapse repeated multi-char phrases back-to-back (e.g. 睡得好睡得好 -> 睡得好)
  let prev: string;
  do {
    prev = merged;
    merged = merged.replace(/([\u4e00-\u9fa5]{2,12})\1+/g, '$1');
  } while (merged !== prev);

  // Collapse consecutive duplicate single Hanzi unless it is a natural Chinese reduplicated char
  const chars = Array.from(merged);
  const out: string[] = [];
  for (const ch of chars) {
    const last = out[out.length - 1];
    if (
      last === ch &&
      /[\u4e00-\u9fa5]/.test(ch) &&
      !VALID_REDUPLICATED_CHARS.has(ch)
    ) {
      continue;
    }
    out.push(ch);
  }
  return out.join('');
};

/**
 * Merge chronological spoken segments against `target`:
 * - Keeps all previously matched/right characters in order.
 * - Drops misspoken/wrong words from earlier segments (or once corrected in the latest turn).
 * - Replaces wrong words immediately when the learner reads the right word(s).
 */
export const mergeSpokenSegmentsWithTarget = (segments: string[], target?: string): string => {
  const cleanSegments = segments.map((s) => s.trim()).filter(Boolean);
  if (cleanSegments.length === 0) return '';
  if (!target || !target.trim()) {
    return mergeFreeSpokenSegments(cleanSegments);
  }

  // 1. If the latest segment on its own already satisfies the target cleanly, return it directly
  const latestSeg = cleanSegments[cleanSegments.length - 1];
  if (evaluateChineseSpeech(latestSeg, target)) {
    return extractCleanMatchedSpeech(latestSeg, target);
  }

  // 2. Otherwise merge character-by-character slots across segments:
  //    - Keep right chars from earlier segments (including filling missing middle/end words)
  //    - Drop wrong chars from earlier segments
  const mergedSlots = new Map<number, string>();
  for (let idx = 0; idx < cleanSegments.length - 1; idx++) {
    const { matchedSlots } = alignSpokenToTargetSlots(cleanSegments[idx], target);
    for (const [slot, ch] of matchedSlots.entries()) {
      mergedSlots.set(slot, ch);
    }
  }

  const latestAlign = alignSpokenToTargetSlots(latestSeg, target);
  for (const [slot, ch] of latestAlign.matchedSlots.entries()) {
    mergedSlots.set(slot, ch);
  }

  const keptRightText = Array.from(mergedSlots.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([, ch]) => ch)
    .join('');

  if (keptRightText && evaluateChineseSpeech(keptRightText, target)) {
    return keptRightText;
  }

  // If no target char has matched anywhere yet, return only the latest heard attempt (drop old wrong turns)
  if (mergedSlots.size === 0) {
    return latestSeg;
  }

  // If latest segment contained only un-matched/wrong chars while user previously had some right chars,
  // keep the previously matched chars + show latest wrong token cleanly until they correct it
  if (latestAlign.matchedSlots.size === 0) {
    return `${keptRightText} ${latestSeg}`;
  }

  // Latest segment already fixed/added right chars -> show cleanly merged matched words only
  return keptRightText;
};

const formatSpeechError = (errorCode: string): string => {
  switch (errorCode) {
    case 'not-allowed':
    case 'permission-denied':
      return 'Chưa cấp quyền Micro. Hãy vào Cài đặt trình duyệt/iPhone để cho phép Micro hoặc bấm "Bỏ qua câu nói".';
    case 'service-not-allowed':
      return 'iPhone đang chặn nhận diện giọng nói trong chế độ App màn hình chính (hoặc chưa bật "Đọc chính tả" trong Cài đặt > Bàn phím). Bạn có thể mở bằng Safari hoặc bấm "Bỏ qua câu nói".';
    case 'no-speech':
      return 'Không nghe thấy giọng nói. Hãy ghé sát Micro, nói to rõ hơn hoặc bấm "Bỏ qua câu nói".';
    case 'audio-capture':
      return 'Không tìm thấy Micro trên thiết bị hoặc Micro đang bị ứng dụng khác chiếm dụng.';
    case 'network':
      return 'Lỗi kết nối mạng khi nhận diện giọng nói. Kiểm tra Wi-Fi/4G hoặc bấm "Bỏ qua câu nói".';
    case 'aborted':
      return '';
    default:
      return `Không thể nhận diện giọng nói (${errorCode}). Bạn có thể thử lại hoặc bấm "Bỏ qua câu nói".`;
  }
};

export interface SpeechRecognizerOptions {
  onLevelChange?: (level: number) => void;
}

const MATCHED_SETTLE_MS = 1150;
const FREE_SPEECH_SETTLE_MS = 2200;
const INITIAL_NO_SPEECH_PATIENCE_MS = 5200;

// Speech Recognition helper with adaptive timing & live mic clarity monitoring
export class ChineseSpeechRecognizer {
  private recognition: any = null;
  private accumulatedSegments: string[] = [];
  private currentSessionSegments: string[] = [];
  private latestTranscript = '';
  private hasFinalized = false;
  private hasError = false;
  private isStoppedByUser = false;
  private silenceTimer: number | null = null;
  private startedAt = 0;
  private lastSpeechAt = 0;
  private emptyNoSpeechRetries = 0;
  private audioCaptureRetried = false;

  // Optional Web Audio pre-conditioning & live amplitude monitor
  private audioStream: MediaStream | null = null;
  private audioCtx: AudioContext | null = null;
  private levelRafTimer: number | null = null;

  private clearSilenceTimer() {
    if (this.silenceTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }

  private emitLevel(level: number) {
    try {
      this.options?.onLevelChange?.(Math.max(0, Math.min(1, level)));
    } catch {
      // ignore listener errors
    }
  }

  private async startAudioMonitor() {
    if (typeof window === 'undefined' || !navigator?.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      if (this.isStoppedByUser || this.hasFinalized || this.hasError) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      this.audioStream = stream;
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      this.audioCtx = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 85;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.6;

      source.connect(highpass);
      highpass.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      this.levelRafTimer = window.setInterval(() => {
        if (this.isStoppedByUser || this.hasFinalized || this.hasError) {
          this.stopAudioMonitor();
          return;
        }
        analyser.getByteTimeDomainData(data);
        let sumSq = 0;
        for (let i = 0; i < data.length; i++) {
          const norm = (data[i] - 128) / 128;
          sumSq += norm * norm;
        }
        const rms = Math.sqrt(sumSq / data.length);
        const level = Math.min(1, rms * 6.5);
        this.emitLevel(level);

        // If learner is still actively voicing sounds while waiting to settle, extend window fluidly
        if (rms > 0.032 && this.latestTranscript && !this.isFullMatchSoFar(this.latestTranscript)) {
          this.lastSpeechAt = Date.now();
          this.scheduleFinalizeCheck(this.latestTranscript);
        }
      }, 75);
    } catch {
      // Browser/iOS may block parallel getUserMedia + SpeechRecognition; SpeechRecognition continues independently
    }
  }

  private stopAudioMonitor() {
    if (this.levelRafTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.levelRafTimer);
      this.levelRafTimer = null;
    }
    if (this.audioStream) {
      this.audioStream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      this.audioStream = null;
    }
    if (this.audioCtx) {
      try {
        void this.audioCtx.close();
      } catch {
        // ignore
      }
      this.audioCtx = null;
    }
    this.emitLevel(0);
  }

  private isFullMatchSoFar(transcript: string): boolean {
    if (!this.targetText) return false;
    return evaluateChineseSpeech(transcript, this.targetText);
  }

  private pickBestSegmentTranscript(result: any): string {
    const primary = (result?.[0]?.transcript || '').trim();
    if (!this.targetText || !result) return primary;

    let bestText = primary;
    let bestScore = -Infinity;
    for (let k = 0; k < result.length; k++) {
      const altText = (result[k]?.transcript || '').trim();
      if (!altText) continue;
      if (evaluateChineseSpeech(altText, this.targetText)) {
        return extractCleanMatchedSpeech(altText, this.targetText);
      }
      const aligned = alignSpokenToTargetSlots(altText, this.targetText);
      const extra = Math.max(0, aligned.rawLen - aligned.matchedSlots.size);
      const score = aligned.matchedSlots.size * 10 - extra * 2 - k * 0.5;
      if (score > bestScore) {
        bestScore = score;
        bestText = altText;
      }
    }
    return bestText;
  }

  private getTargetCleanLength(): number {
    return this.targetText ? normalizeChineseForMatch(this.targetText).length : 0;
  }

  /**
   * Adaptive waiting duration tailored to natural breathing & speaking progress,
   * rather than rigid instant cutoffs.
   */
  private getAdaptiveWaitMs(transcript: string): number {
    const cleanSpokenLen = normalizeChineseForMatch(transcript).length;

    if (!this.targetText) {
      // Free-form mode (AI Chat / Q&A): extra comfort for longer thoughts
      const extraClauseWait = Math.min(1400, cleanSpokenLen * 110);
      return FREE_SPEECH_SETTLE_MS + extraClauseWait;
    }

    if (this.isFullMatchSoFar(transcript)) {
      // Already matched -> give a comfortable pause before locking in pass
      return MATCHED_SETTLE_MS;
    }

    const targetLen = this.getTargetCleanLength();
    if (targetLen <= 3) {
      // Short word: give plenty of room to finish or repeat clearly
      return cleanSpokenLen === 0 ? 3600 : 2600;
    }

    // Multi-character sentence: base patience + flexible allowance per remaining character
    const remainingChars = Math.max(1, targetLen - Math.min(targetLen, cleanSpokenLen));
    return Math.min(7600, 3400 + remainingChars * 480);
  }

  private scheduleFinalizeCheck(transcript: string) {
    this.clearSilenceTimer();
    if (typeof window === 'undefined' || this.hasFinalized || this.hasError) return;

    const waitMs = this.getAdaptiveWaitMs(transcript);
    this.silenceTimer = window.setTimeout(() => {
      if (!this.hasFinalized && !this.hasError) {
        this.isStoppedByUser = true;
        try {
          this.recognition?.stop();
        } catch {
          // ignore if already stopped
        }
      }
    }, waitMs);
  }

  constructor(
    private onResult: (text: string, isFinal: boolean) => void,
    private onError: (error: string) => void,
    private onEnd: () => void,
    private targetText?: string,
    private options?: SpeechRecognizerOptions
  ) {
    if (isSpeechRecognitionSupported()) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.lang = 'zh-CN';
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 5;

      this.recognition.onsoundstart = () => {
        this.lastSpeechAt = Date.now();
        this.emitLevel(0.45);
        if (this.latestTranscript) {
          this.scheduleFinalizeCheck(this.latestTranscript);
        }
      };

      this.recognition.onspeechstart = () => {
        this.lastSpeechAt = Date.now();
        this.emitLevel(0.7);
        if (this.latestTranscript) {
          this.scheduleFinalizeCheck(this.latestTranscript);
        }
      };

      this.recognition.onresult = (event: any) => {
        const sessionSegments: string[] = [];
        let isLatestSegmentFinal = false;

        for (let i = 0; i < event.results.length; ++i) {
          const result = event.results[i];
          const chosen = this.pickBestSegmentTranscript(result);
          if (chosen) {
            sessionSegments.push(chosen);
          }
          if (i === event.results.length - 1 && result.isFinal) {
            isLatestSegmentFinal = true;
          }
        }

        const allSegments = [...this.accumulatedSegments, ...sessionSegments];
        const nextText = mergeSpokenSegmentsWithTarget(allSegments, this.targetText);

        this.currentSessionSegments = sessionSegments;
        this.latestTranscript = nextText;
        this.lastSpeechAt = Date.now();
        this.emitLevel(0.75);
        this.clearSilenceTimer();

        if (isLatestSegmentFinal && this.isStoppedByUser) {
          this.hasFinalized = true;
          this.stopAudioMonitor();
          this.onResult(nextText, true);
          return;
        }

        if (nextText) {
          this.scheduleFinalizeCheck(nextText);
        }
        this.onResult(nextText, false);
      };

      this.recognition.onerror = (event: any) => {
        const errCode = event?.error || 'unknown';

        // If hardware conflict between audio monitor & recognition occurs, release monitor and retry cleanly once
        if (errCode === 'audio-capture' && this.audioStream && !this.audioCaptureRetried && !this.isStoppedByUser) {
          this.audioCaptureRetried = true;
          this.stopAudioMonitor();
          try {
            this.recognition.start();
            return;
          } catch {
            // Fall through if unable to restart
          }
        }

        // Patiently ignore early no-speech if user just tapped Mic or is pausing mid-sentence
        const now = Date.now();
        const withinInitialPatience = !this.latestTranscript && now - this.startedAt < INITIAL_NO_SPEECH_PATIENCE_MS;
        const withinMidSentenceGrace =
          Boolean(this.latestTranscript) && now - this.lastSpeechAt < this.getAdaptiveWaitMs(this.latestTranscript);

        if (errCode === 'no-speech' && !this.isStoppedByUser && (withinInitialPatience || withinMidSentenceGrace)) {
          if (withinInitialPatience && this.emptyNoSpeechRetries < 2) {
            this.emptyNoSpeechRetries += 1;
            try {
              this.recognition.stop();
            } catch {
              // ignore
            }
          }
          return;
        }

        this.clearSilenceTimer();
        this.stopAudioMonitor();
        this.hasError = true;
        ensurePlaybackAudioSession();
        const friendlyMsg = formatSpeechError(errCode);
        if (friendlyMsg) {
          this.onError(friendlyMsg);
        }
      };

      this.recognition.onend = () => {
        const now = Date.now();
        const currentWait = this.getAdaptiveWaitMs(this.latestTranscript);
        const shouldContinueEarlyStop =
          !this.isStoppedByUser &&
          !this.hasFinalized &&
          !this.hasError &&
          ((this.latestTranscript &&
            (!this.targetText || !this.isFullMatchSoFar(this.latestTranscript)) &&
            now - this.lastSpeechAt < currentWait - 250) ||
            (!this.latestTranscript && now - this.startedAt < INITIAL_NO_SPEECH_PATIENCE_MS - 300));

        if (shouldContinueEarlyStop) {
          if (this.currentSessionSegments.length > 0) {
            this.accumulatedSegments = [...this.accumulatedSegments, ...this.currentSessionSegments];
            this.currentSessionSegments = [];
          }
          try {
            this.recognition.start();
            return;
          } catch {
            // Fall through and finalize cleanly if browser disallows immediate restart
          }
        }

        this.clearSilenceTimer();
        this.stopAudioMonitor();
        ensurePlaybackAudioSession();
        if (!this.hasFinalized && this.latestTranscript && !this.hasError) {
          this.hasFinalized = true;
          const finalOut =
            this.targetText && evaluateChineseSpeech(this.latestTranscript, this.targetText)
              ? extractCleanMatchedSpeech(this.latestTranscript, this.targetText)
              : this.latestTranscript;
          this.onResult(finalOut, true);
        } else if (!this.hasFinalized && !this.latestTranscript && !this.hasError) {
          this.onError('Chưa thu được giọng nói. Hãy nói rõ sau khi bấm Micro hoặc bấm "Bỏ qua câu nói".');
        }
        this.onEnd();
      };
    }
  }

  public start() {
    if (this.recognition) {
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        this.clearSilenceTimer();
        this.stopAudioMonitor();
        setRecordAudioSession();
        this.accumulatedSegments = [];
        this.currentSessionSegments = [];
        this.latestTranscript = '';
        this.hasFinalized = false;
        this.hasError = false;
        this.isStoppedByUser = false;
        this.emptyNoSpeechRetries = 0;
        this.audioCaptureRetried = false;
        const now = Date.now();
        this.startedAt = now;
        this.lastSpeechAt = now;
        this.recognition.start();
        void this.startAudioMonitor();
      } catch (e) {
        console.warn('Speech recognition already started or error', e);
        this.clearSilenceTimer();
        this.stopAudioMonitor();
        ensurePlaybackAudioSession();
        this.onError('Không thể bật Micro lúc này. Hãy thử lại hoặc bấm "Bỏ qua câu nói".');
        this.onEnd();
      }
    } else {
      this.onError('Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy bấm "Bỏ qua câu nói" để học tiếp.');
      this.onEnd();
    }
  }

  public stop() {
    this.isStoppedByUser = true;
    this.clearSilenceTimer();
    this.stopAudioMonitor();
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
    }
    ensurePlaybackAudioSession();
  }
}

export const SPEECH_SPEEDS = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.5] as const;
export type SpeechSpeed = (typeof SPEECH_SPEEDS)[number];

export function getNextSpeechSpeed(current: SpeechSpeed): SpeechSpeed {
  const idx = SPEECH_SPEEDS.indexOf(current);
  if (idx === -1) return 0.7;
  return SPEECH_SPEEDS[(idx + 1) % SPEECH_SPEEDS.length];
}

export function formatSpeedLabel(speed: number): string {
  return speed === 1 ? '1.0x' : `${speed}x`;
}
