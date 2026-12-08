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
  'd': '得',   // dé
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
  'c': '疵',   // cī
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
    v.lang === 'zh-CN' || v.lang === 'cmn-Hans-CN' || v.lang === 'zh_CN' || v.lang === 'zh-Hans-CN';

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    let score = 0;

    if (isMandarinMainland(v)) score += 100;
    else if (lang.startsWith('zh') || lang.startsWith('cmn')) score += 50;
    else if (name.includes('chinese') || name.includes('mandarin')) score += 30;
    else return -1;

    // Prefer crisp, full-volume standard / enhanced voices
    if (name.includes('tingting') || name.includes('ting-ting')) score += 40;
    if (name.includes('xiaoxiao') || name.includes('yunxi') || name.includes('google')) score += 35;
    if (name.includes('natural') || name.includes('enhanced') || name.includes('premium')) score += 25;
    if (name.includes('meijia') || name.includes('mei-jia')) score += 15;
    // Slightly deprioritize compact/novelty voices if clearer ones exist
    if (name.includes('compact')) score -= 10;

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

export const speakChinese = (text: string, rate: number = 0.85): Promise<void> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('Trình duyệt không hỗ trợ Web Speech Synthesis');
      resolve();
      return;
    }

    // Ensure mobile speaker output uses full-volume Media Playback route & obeys phone volume buttons
    ensurePlaybackAudioSession();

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

    // 1. If text contains Chinese characters (Hanzi), extract ONLY the Chinese characters
    // This avoids iOS reading brackets, hyphens or Vietnamese text as English/gibberish
    const hanziMatches = text.match(/[\u4e00-\u9fa5]+/g);
    let speechText = text.trim();

    if (hanziMatches && hanziMatches.length > 0) {
      speechText = hanziMatches.join('');
    } else {
      // 2. If it's a pure Latin Pinyin symbol (e.g. "b", "zh", "ai", "ang"), map to authentic phonetic Hanzi
      const cleanKey = speechText.toLowerCase();
      speechText = PINYIN_TO_HANZI_MAP[cleanKey] || speechText;
    }

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;
    utterance.volume = 1; // Maximum synthesis output (scaled directly by device media volume)
    utterance.pitch = 1;

    // Force clearest Chinese Voice on iOS Safari / macOS / Android / Windows
    const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
    const zhVoice = selectBestChineseVoice(voices);

    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (activeSpeechResolve === finish) {
        activeSpeechResolve = null;
      }
      resolve();
    };

    activeSpeechResolve = finish;
    utterance.onend = finish;
    utterance.onerror = finish;

    window.speechSynthesis.speak(utterance);
  });
};

// Check if browser/device supports Speech Recognition (Luyện nói)
export const isSpeechRecognitionSupported = (): boolean => {
  return typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
};

// Normalize spoken/target Chinese text for resilient matching on mobile ASR
const normalizeChineseForMatch = (input: string): string => {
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

  return input
    .replace(/[0-9]/g, (d) => digitMap[d] || d)
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、；：“”‘’（）\s]/g, '')
    .trim();
};

export const evaluateChineseSpeech = (spoken: string, target: string): boolean => {
  const cleanSpoken = normalizeChineseForMatch(spoken);
  const cleanTarget = normalizeChineseForMatch(target);

  if (!cleanSpoken || !cleanTarget) return false;
  if (cleanSpoken.includes(cleanTarget) || cleanTarget.includes(cleanSpoken)) {
    return true;
  }

  // Character overlap check (handles slight mobile ASR differences like 儿化音 or single missed words)
  const spokenChars = cleanSpoken.split('');
  let matchedCount = 0;
  for (const ch of cleanTarget) {
    const idx = spokenChars.indexOf(ch);
    if (idx !== -1) {
      matchedCount++;
      spokenChars.splice(idx, 1);
    }
  }

  const ratio = matchedCount / cleanTarget.length;
  return ratio >= 0.6;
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

// Speech Recognition helper
export class ChineseSpeechRecognizer {
  private recognition: any = null;
  private latestTranscript = '';
  private hasFinalized = false;
  private hasError = false;
  private silenceTimer: number | null = null;

  private clearSilenceTimer() {
    if (this.silenceTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }

  constructor(
    private onResult: (text: string, isFinal: boolean) => void,
    private onError: (error: string) => void,
    private onEnd: () => void
  ) {
    if (isSpeechRecognitionSupported()) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.lang = 'zh-CN';
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 3;

      this.recognition.onresult = (event: any) => {
        let fullTranscript = '';
        let isAnyFinal = false;

        for (let i = 0; i < event.results.length; ++i) {
          fullTranscript += event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            isAnyFinal = true;
          }
        }

        const clean = fullTranscript.trim();
        this.latestTranscript = clean;
        this.clearSilenceTimer();

        if (isAnyFinal) {
          this.hasFinalized = true;
        } else if (clean && typeof window !== 'undefined') {
          // Auto-finalize shortly after speaker pauses so mobile Safari doesn't hang before grading
          this.silenceTimer = window.setTimeout(() => {
            if (!this.hasFinalized && this.latestTranscript && !this.hasError) {
              try {
                this.recognition.stop();
              } catch {
                // ignore if already stopped
              }
            }
          }, 1100);
        }
        this.onResult(clean, isAnyFinal);
      };

      this.recognition.onerror = (event: any) => {
        this.clearSilenceTimer();
        this.hasError = true;
        ensurePlaybackAudioSession();
        const friendlyMsg = formatSpeechError(event.error || 'unknown');
        if (friendlyMsg) {
          this.onError(friendlyMsg);
        }
      };

      this.recognition.onend = () => {
        this.clearSilenceTimer();
        ensurePlaybackAudioSession();
        // On iOS Safari / some mobile browsers, onend fires with only interim results and never emits isFinal=true
        if (!this.hasFinalized && this.latestTranscript && !this.hasError) {
          this.hasFinalized = true;
          this.onResult(this.latestTranscript, true);
        } else if (!this.hasFinalized && !this.latestTranscript && !this.hasError) {
          this.onError('Chưa thu được giọng nói. Hãy nói ngay sau khi bấm Micro hoặc bấm "Bỏ qua câu nói".');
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
        setRecordAudioSession();
        this.latestTranscript = '';
        this.hasFinalized = false;
        this.hasError = false;
        this.recognition.start();
      } catch (e) {
        console.warn('Speech recognition already started or error', e);
        this.clearSilenceTimer();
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
    this.clearSilenceTimer();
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
