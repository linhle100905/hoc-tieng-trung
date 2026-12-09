import { Exercise, InteractiveLesson } from './lessonExercises';
import { TopicBank, TopicSentence, TopicWord } from './topicBankTypes';
import { TOPIC_BANK_1_TO_5 } from './topicBank1to5';
import { TOPIC_BANK_6_TO_10 } from './topicBank6to10';
import { TOPIC_BANK_11_TO_17 } from './topicBank11to17';
import { TOPIC_BANK_18_TO_24 } from './topicBank18to24';
import {
  CONFUSABLE_HANZI_PAIRS,
  EXTRA_TOPIC_BANKS_25_TO_28,
  LEVEL_0_STARTER_CHARS
} from './topicBankExtra';
import { CLEAN_SCRAMBLE_BY_LEVEL, CleanScrambleItem } from './cleanScrambleCurriculum';

export interface LessonSubUnit {
  levelNumber: number;
  chapterNumber: 1 | 2 | 3 | 4 | 5 | 6;
  subUnitId: string; // e.g. '1.1', '2.3', '4.2'
  title: string;
  difficultyLabel: string;
  description: string;
  xpReward: number;
  lesson: InteractiveLesson;
}

export interface LessonChapter {
  levelNumber: number;
  chapterNumber: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  difficultyLabel: string;
  badgeColor: string;
  description: string;
  xpReward: number;
  subUnits: LessonSubUnit[];
  lesson: InteractiveLesson;
}

const RAW_TOPIC_BANKS: TopicBank[] = [
  ...TOPIC_BANK_1_TO_5,
  ...TOPIC_BANK_6_TO_10,
  ...TOPIC_BANK_11_TO_17,
  ...TOPIC_BANK_18_TO_24
];

// Đưa "Số đếm, Giờ giấc & Ngày tháng" (cũ là Ải 11 -> index 10) lên Ải 3,
// đồng thời nối thêm 4 ải thực chiến cuối khóa (25–28) thành tổng cộng 28 ải chủ đề (+ Ải 0 Nhập môn).
export const ALL_TOPIC_BANKS: TopicBank[] = [
  RAW_TOPIC_BANKS[0],
  RAW_TOPIC_BANKS[1],
  RAW_TOPIC_BANKS[10],
  ...RAW_TOPIC_BANKS.slice(2, 10),
  ...RAW_TOPIC_BANKS.slice(11),
  ...EXTRA_TOPIC_BANKS_25_TO_28
].map((bank, idx) => ({
  ...bank,
  levelNumber: idx + 1
}));

const CHAPTER_TEMPLATES: Record<
  1 | 2 | 3 | 4 | 5 | 6,
  {
    title: string;
    difficultyLabel: string;
    badgeColor: string;
    description: string;
    xpReward: number;
  }
> = {
  1: {
    title: 'Từ mới Nhóm 1 (6 từ đầu)',
    difficultyLabel: 'Chương 1 • Vỡ lòng từ mới',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-300',
    description: '3 phần (1.1 → 1.3): Học phát âm 6 từ đầu, phân biệt chữ dễ nhầm, tập viết nét & gõ Pinyin.',
    xpReward: 45
  },
  2: {
    title: 'Từ mới Nhóm 2 (6 từ tiếp theo)',
    difficultyLabel: 'Chương 2 • Mở rộng vốn từ',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-300',
    description: '4 phần (2.1 → 2.4): Nạp sâu 6 từ giữa, lặp củng cố từ khó 2–3×, tập viết & đọc chữ trần.',
    xpReward: 55
  },
  3: {
    title: 'Từ mới Nhóm 3 & Chắc 18 từ',
    difficultyLabel: 'Chương 3 • Thành thạo mặt chữ',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-300',
    description: '4 phần (3.1 → 3.4): Học nốt 6 từ cuối, đối chiếu cặp chữ Hán gần giống & phản xạ 18 từ.',
    xpReward: 65
  },
  4: {
    title: 'Ghép câu Dễ → Trung bình → Nâng cao',
    difficultyLabel: 'Chương 4 • Ghép câu 100% từ đã học',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-300',
    description: '3 phần (4.1 → 4.3): Tăng dần từ câu ngắn 2–4 tiếng lên câu ghép dài, có Loa nghe từng câu.',
    xpReward: 75
  },
  5: {
    title: 'Nghe hiểu, Điền khuyết & Shadowing',
    difficultyLabel: 'Chương 5 • Nghe nói tự nhiên',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-300',
    description: '3 phần (5.1 → 5.3): Điền từ vào chỗ trống, nghe hội thoại bản xứ & đọc đuổi tốc độ chuẩn.',
    xpReward: 85
  },
  6: {
    title: 'Thực chiến: Dịch, Nhắn tin & Hỏi–Đáp',
    difficultyLabel: 'Chương 6 • Phản xạ giao tiếp',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-300',
    description: '3 phần (6.1 → 6.3): Gõ tin nhắn Hán tự, ghép câu trả lời sạch & bật miệng phản xạ Micro Q&A.',
    xpReward: 100
  }
};

function rotateList<T>(list: T[], offset: number): T[] {
  if (list.length === 0) return [];
  const n = ((offset % list.length) + list.length) % list.length;
  return [...list.slice(n), ...list.slice(0, n)];
}

function buildOptions<T>(
  correctItem: T,
  pool: T[],
  getKey: (item: T) => string,
  toOption: (item: T, isCorrect: boolean, id: string) => {
    id: string;
    text: string;
    subText?: string;
    isCorrect: boolean;
  },
  seed: number,
  maxDistractors = 3
) {
  const correctKey = getKey(correctItem);
  const rotatedPool = rotateList(pool, seed);
  const distractors: T[] = [];
  const seenKeys = new Set<string>([correctKey]);

  for (const cand of rotatedPool) {
    const k = getKey(cand);
    if (!seenKeys.has(k)) {
      seenKeys.add(k);
      distractors.push(cand);
      if (distractors.length >= maxDistractors) break;
    }
  }

  const combined = [
    toOption(correctItem, true, 'opt_correct'),
    ...distractors.map((d, idx) => toOption(d, false, `opt_d_${idx}`))
  ];

  const pos = seed % combined.length;
  if (pos > 0) {
    const tmp = combined[0];
    combined[0] = combined[pos];
    combined[pos] = tmp;
  }
  return combined;
}

function buildPinyinScrambleFromStrings(
  pinyin: string,
  meaning: string,
  hanzi: string,
  distractorPinyins: string[],
  seed: number
): Exercise {
  const cleanPinyin = pinyin.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、]/g, '').trim();
  const tokens = cleanPinyin.split(/\s+/).filter(Boolean);

  let finalTokens = tokens;
  if (tokens.length > 8) {
    const clauses = pinyin
      .split(/[,，.!！？?]/)
      .map((c) => c.trim().split(/\s+/).filter(Boolean))
      .filter((arr) => arr.length >= 2);
    if (clauses.length > 0) {
      finalTokens = clauses.sort((a, b) => b.length - a.length)[0].slice(0, 8);
    } else {
      finalTokens = tokens.slice(0, 8);
    }
  }

  const extraTokens: string[] = [];
  for (const dp of rotateList(distractorPinyins, seed)) {
    const candTokens = dp
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、]/g, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    for (const ct of candTokens) {
      if (
        !finalTokens.some((t) => t.toLowerCase() === ct.toLowerCase()) &&
        !extraTokens.includes(ct)
      ) {
        extraTokens.push(ct);
        if (extraTokens.length >= 2) break;
      }
    }
    if (extraTokens.length >= 2) break;
  }

  const combined = [...finalTokens, ...extraTokens];
  const scrambled = [...combined].sort(
    (a, b) => ((a.charCodeAt(0) * 17 + seed) % 31) - ((b.charCodeAt(0) * 17 + seed) % 31)
  );

  return {
    id: 0,
    type: 'scramble',
    prompt: 'Nghe Loa và ghép thứ tự Pinyin hoàn chỉnh cho câu:',
    targetVietnamese: meaning,
    correctOrder: finalTokens,
    scrambleWords: scrambled,
    audioText: hanzi
  };
}

function buildHanziTileScrambleFromClean(
  item: CleanScrambleItem,
  allCleanItems: CleanScrambleItem[],
  seed: number,
  distractorCount = 1
): Exercise {
  const cleanBlocks = item.hanziBlocks.filter((b) => !/^[，、？！。,.?!]$/.test(b));
  const extraBlocks: string[] = [];

  if (distractorCount > 0) {
    for (const other of rotateList(allCleanItems, seed + 3)) {
      if (other.hanzi === item.hanzi) continue;
      for (const blk of other.hanziBlocks) {
        if (
          !/^[，、？！。,.?!]$/.test(blk) &&
          !cleanBlocks.includes(blk) &&
          !extraBlocks.includes(blk)
        ) {
          extraBlocks.push(blk);
          if (extraBlocks.length >= distractorCount) break;
        }
      }
      if (extraBlocks.length >= distractorCount) break;
    }
  }

  const combined = [...cleanBlocks, ...extraBlocks];
  const scrambled = [...combined].sort(
    (a, b) => ((a.charCodeAt(0) * 13 + seed) % 37) - ((b.charCodeAt(0) * 13 + seed) % 37)
  );

  return {
    id: 0,
    type: 'scramble',
    prompt: `Nghe Loa & ghép chữ Hán (${item.tier === 1 ? 'Câu ngắn dễ' : item.tier === 2 ? 'Câu vừa' : 'Câu dài'}):`,
    targetVietnamese: item.meaning,
    correctOrder: cleanBlocks,
    scrambleWords: scrambled,
    audioText: item.hanzi
  };
}

function buildFillExercise(
  sentence: TopicSentence,
  allSentences: TopicSentence[],
  allWords: TopicWord[],
  seed: number
): Exercise {
  const idx = sentence.hanzi.indexOf(sentence.fillTarget);
  const blankPrefix = idx !== -1 ? sentence.hanzi.slice(0, idx) : '';
  const blankSuffix = idx !== -1 ? sentence.hanzi.slice(idx + sentence.fillTarget.length) : sentence.hanzi;

  const shortCandidates = [
    ...allSentences.map((s) => ({ text: s.fillTarget, subText: s.fillPinyin })),
    ...allWords.filter((w) => w.hanzi.length <= 4).map((w) => ({ text: w.hanzi, subText: w.pinyin }))
  ];

  return {
    id: 0,
    type: 'fill',
    prompt: `Nghe Loa & điền từ còn thiếu (${sentence.meaning}):`,
    dialogueContext: sentence.context,
    dialogueSpeaker: '',
    blankPrefix,
    blankSuffix,
    audioText: sentence.hanzi,
    options: buildOptions(
      { text: sentence.fillTarget, subText: sentence.fillPinyin },
      shortCandidates,
      (x) => x.text,
      (x, isCorrect, id) => ({
        id,
        text: x.text,
        subText: x.subText,
        isCorrect
      }),
      seed,
      3
    )
  };
}

function makePinyinToHanzi(hanzi: string, pinyin: string, meaning: string, customPrompt?: string): Exercise {
  return {
    id: 0,
    type: 'pinyinToHanzi',
    prompt: customPrompt || 'Dùng bàn phím tiếng Trung gõ Pinyin để ra chữ Hán:',
    targetHanzi: hanzi,
    targetPinyin: pinyin,
    targetVietnamese: meaning,
    audioText: hanzi
  };
}

function makeWriteExercise(
  hanzi: string,
  pinyin: string,
  hanViet: string,
  meaning: string,
  customPrompt?: string
): Exercise {
  return {
    id: 0,
    type: 'write',
    prompt: customPrompt || 'Quan sát bút thuận & dùng ngón tay tập viết chữ Hán:',
    targetHanzi: hanzi,
    targetPinyin: pinyin,
    hanViet,
    targetVietnamese: meaning,
    audioText: hanzi
  };
}

function makeSpeakExercise(
  hanzi: string,
  pinyin: string,
  meaning: string,
  speakMode: 'word' | 'sentence' | 'shadow' | 'qaReflex' | 'hanziRead',
  prompt: string,
  extra?: { questionHanzi?: string; questionPinyin?: string; questionMeaning?: string; tips?: string }
): Exercise {
  return {
    id: 0,
    type: 'speak',
    speakMode,
    prompt,
    targetHanzi: hanzi,
    targetPinyin: pinyin,
    targetVietnamese: meaning,
    tips: extra?.tips,
    audioText: speakMode === 'qaReflex' && extra?.questionHanzi ? extra.questionHanzi : hanzi,
    questionHanzi: extra?.questionHanzi,
    questionPinyin: extra?.questionPinyin,
    questionMeaning: extra?.questionMeaning
  };
}

function makeHanziToPinyinChoice(word: TopicWord, words: TopicWord[], seed: number): Exercise {
  return {
    id: 0,
    type: 'choice',
    prompt: 'Nhìn mặt chữ Hán thuần và chọn đúng Pinyin + thanh điệu:',
    targetHanzi: word.hanzi,
    targetPinyin: word.pinyin,
    audioText: word.hanzi,
    tips: word.tips,
    options: buildOptions(
      word,
      words,
      (x) => x.pinyin.trim().toLowerCase(),
      (x, isCorrect, id) => ({
        id,
        text: x.pinyin,
        isCorrect
      }),
      seed
    )
  };
}

function makeWordIntroAndSpeak(word: TopicWord, topicTitle: string): Exercise[] {
  return [
    {
      id: 0,
      type: 'intro',
      prompt: `Học từ mới (${topicTitle}):`,
      targetHanzi: word.hanzi,
      targetPinyin: word.pinyin,
      hanViet: word.hanViet,
      targetVietnamese: word.meaning,
      audioText: word.hanzi,
      tips: word.tips
    },
    makeSpeakExercise(
      word.hanzi,
      word.pinyin,
      word.meaning,
      'word',
      'Tập nói phát âm từ vừa học:',
      { tips: word.tips }
    )
  ];
}

function makeConfusableExercisesForSlice(wordsSlice: TopicWord[], seed: number, maxCount = 2): Exercise[] {
  const sliceChars = new Set(wordsSlice.flatMap((w) => w.hanzi.match(/[\u4e00-\u9fa5]/g) || []));
  const matching = CONFUSABLE_HANZI_PAIRS.filter(
    (p) => sliceChars.has(p.charA) || sliceChars.has(p.charB)
  );
  const rotatedFallback = rotateList(CONFUSABLE_HANZI_PAIRS, seed);
  const chosen = [...matching, ...rotatedFallback].slice(0, maxCount);

  return chosen.map((p, idx) => {
    const askA = (seed + idx) % 2 === 0;
    const correctChar = askA ? p.charA : p.charB;
    const correctPy = askA ? p.pinyinA : p.pinyinB;
    const correctMeaning = askA ? p.meaningA : p.meaningB;
    const wrongChar = askA ? p.charB : p.charA;
    const wrongPy = askA ? p.pinyinB : p.pinyinA;

    const options =
      idx % 2 === 0
        ? [
            { id: 'c1', text: correctChar, subText: correctPy, isCorrect: true },
            { id: 'c2', text: wrongChar, subText: wrongPy, isCorrect: false }
          ]
        : [
            { id: 'c2', text: wrongChar, subText: wrongPy, isCorrect: false },
            { id: 'c1', text: correctChar, subText: correctPy, isCorrect: true }
          ];

    return {
      id: 0,
      type: 'choice',
      prompt: `Phân biệt cặp chữ Hán dễ nhầm: đâu là chữ "${correctMeaning}" (${correctPy})?`,
      audioText: correctChar,
      tips: `Mẹo phân biệt ${p.charA} / ${p.charB}: ${p.tip}`,
      options
    };
  });
}

function numberExercises(list: Exercise[]): Exercise[] {
  return list.map((ex, idx) => ({ ...ex, id: idx + 1 }));
}

function makeSubUnit(
  levelNumber: number,
  levelTitle: string,
  chapterNumber: 1 | 2 | 3 | 4 | 5 | 6,
  chapterTitle: string,
  subUnitId: string,
  title: string,
  difficultyLabel: string,
  description: string,
  xpReward: number,
  exercises: Exercise[]
): LessonSubUnit {
  return {
    levelNumber,
    chapterNumber,
    subUnitId,
    title,
    difficultyLabel,
    description,
    xpReward,
    lesson: {
      levelNumber,
      levelTitle,
      chapterNumber,
      chapterTitle: `${chapterTitle} • Phần ${subUnitId}`,
      subUnitId,
      subUnitTitle: title,
      difficultyLabel,
      xpReward,
      lessonKind: 'chapter',
      description,
      exercises: numberExercises(exercises)
    }
  };
}

// =========================================================================
// ẢI 0 (NHẬP MÔN TỪ SỐ 0): 4 CHƯƠNG x 3 PHẦN = 12 PHẦN NHỎ
// Thanh điệu Pinyin, 8 Nét & Bút thuận, 12 Bộ thủ vàng, Chữ vỡ lòng LEVEL_0_STARTER_CHARS
// =========================================================================
function createLevel0Chapters(): LessonChapter[] {
  const lvlTitle = 'Nhập môn: Pinyin, Bút thuận & Bộ thủ';

  // Chương 1: 4 Thanh điệu & Phát âm chuẩn bản xứ
  const toneSamples = [
    { hanzi: '妈', pinyin: 'mā', hanViet: 'MÃ', meaning: 'Mẹ (Thanh 1: cao ngang đều)', audioText: '妈', distractor: ['麻', '马', '骂'] },
    { hanzi: '麻', pinyin: 'má', hanViet: 'MA', meaning: 'Cây gai / Tê (Thanh 2: hỏi vút lên)', audioText: '麻', distractor: ['妈', '马', '骂'] },
    { hanzi: '马', pinyin: 'mǎ', hanViet: 'MÃ', meaning: 'Con ngựa (Thanh 3: trầm xuống rồi lên)', audioText: '马', distractor: ['妈', '麻', '骂'] },
    { hanzi: '骂', pinyin: 'mà', hanViet: 'MẠ', meaning: 'Mắng (Thanh 4: dứt khoát đi xuống)', audioText: '骂', distractor: ['妈', '麻', '马'] }
  ];

  const su1_1 = makeSubUnit(
    0, lvlTitle, 1, 'Thanh điệu & Phát âm Pinyin', '0.1',
    '4 Thanh điệu cốt lõi (ā á ǎ à)', 'Nhập môn • 10 câu',
    'Làm quen 4 thanh điệu tiếng Trung chuẩn bản xứ — đọc đúng thanh là nghe hiểu ngay.',
    15,
    [
      ...toneSamples.flatMap((t) => [
        {
          id: 0, type: 'intro' as const,
          prompt: 'Thanh điệu cốt lõi:',
          targetHanzi: t.hanzi, targetPinyin: t.pinyin, hanViet: t.hanViet,
          targetVietnamese: t.meaning, audioText: t.audioText,
          tips: 'Nghe thật kỹ cao độ thanh điệu và bấm Loa nhiều lần để bắt chước.'
        },
        makeSpeakExercise(t.hanzi, t.pinyin, t.meaning, 'word', 'Tập đọc đúng cao độ thanh điệu:')
      ]),
      {
        id: 0, type: 'listen',
        prompt: 'Nghe âm bản xứ và chọn chữ mang Thanh 3 (mǎ - con ngựa):',
        audioText: '马',
        options: [
          { id: 't1', text: '妈 (mā)', subText: 'Thanh 1 - Mẹ', isCorrect: false },
          { id: 't2', text: '麻 (má)', subText: 'Thanh 2 - Cây gai', isCorrect: false },
          { id: 't3', text: '马 (mǎ)', subText: 'Thanh 3 - Con ngựa', isCorrect: true },
          { id: 't4', text: '骂 (mà)', subText: 'Thanh 4 - Mắng', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'listen',
        prompt: 'Nghe âm bản xứ và chọn chữ mang Thanh 4 (mà - dứt khoát):',
        audioText: '骂',
        options: [
          { id: 't1', text: '妈 (mā)', subText: 'Thanh 1', isCorrect: false },
          { id: 't2', text: '麻 (má)', subText: 'Thanh 2', isCorrect: false },
          { id: 't3', text: '马 (mǎ)', subText: 'Thanh 3', isCorrect: false },
          { id: 't4', text: '骂 (mà)', subText: 'Thanh 4', isCorrect: true }
        ]
      }
    ]
  );

  const initialsPairs = [
    { hanzi: '八', pinyin: 'bā', hv: 'BÁT', meaning: 'Số 8 (âm b không bật hơi)', pair: '怕 pà', tip: 'b đọc gần như p không bật hơi; p phải bật mạnh luồng hơi ra ngoài.' },
    { hanzi: '大', pinyin: 'dà', hv: 'ĐẠI', meaning: 'To lớn (âm d = t nhẹ không bật hơi)', pair: '他 tā', tip: 'd không đọc là đ Việt, gần như t nhưng không bật hơi.' },
    { hanzi: '他', pinyin: 'tā', hv: 'THA', meaning: 'Anh ấy (âm t bật hơi mạnh)', pair: '大 dà', tip: 't bật hơi mạnh hơn th tiếng Việt.' },
    { hanzi: '七', pinyin: 'qī', hv: 'THẤT', meaning: 'Số 7 (âm q = ch bật hơi)', pair: '西 xī', tip: 'j không bật hơi, q bật hơi (giống ch bật gió), x giống s nhẹ.' },
    { hanzi: '中', pinyin: 'zhōng', hv: 'TRUNG', meaning: 'Ở giữa / Trung Quốc (zh uốn lưỡi)', pair: '早 zǎo', tip: 'zh/ch/sh uốn đầu lưỡi lên vòm cứng; z/c/s để thẳng đầu lưỡi chạm mặt sau răng.' }
  ];

  const su1_2 = makeSubUnit(
    0, lvlTitle, 1, 'Thanh điệu & Phát âm Pinyin', '0.2',
    'Thanh mẫu dễ nhầm (b/p, d/t, j/q/x, zh/z)', 'Nhập môn • 10 câu',
    'Phân biệt các cặp phụ âm đầu hay phát âm sai nhất của người Việt.',
    15,
    [
      ...initialsPairs.map((it) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Phân biệt âm đầu dễ nhầm:',
        targetHanzi: it.hanzi, targetPinyin: it.pinyin, hanViet: it.hv,
        targetVietnamese: it.meaning, audioText: it.hanzi, tips: it.tip
      })),
      ...initialsPairs.slice(0, 3).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'word', 'Đọc rõ phụ âm đầu vào Micro:')
      ),
      {
        id: 0, type: 'listen',
        prompt: 'Nghe thật kỹ và chọn chữ mang âm bật hơi (tā - Anh ấy):',
        audioText: '他',
        options: [
          { id: 'p1', text: '大 (dà)', subText: 'Không bật hơi', isCorrect: false },
          { id: 'p2', text: '他 (tā)', subText: 'Có bật hơi t', isCorrect: true },
          { id: 'p3', text: '八 (bā)', subText: 'Không bật hơi b', isCorrect: false },
          { id: 'p4', text: '中 (zhōng)', subText: 'Uốn lưỡi zh', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'listen',
        prompt: 'Nghe phát âm và chọn chữ uốn lưỡi (zhōng):',
        audioText: '中',
        options: [
          { id: 'p1', text: '早 (zǎo)', subText: 'Đầu lưỡi thẳng z', isCorrect: false },
          { id: 'p2', text: '七 (qī)', subText: 'Bật hơi q', isCorrect: false },
          { id: 'p3', text: '中 (zhōng)', subText: 'Uốn lưỡi zh', isCorrect: true },
          { id: 'p4', text: '四 (sì)', subText: 'Đầu lưỡi thẳng s', isCorrect: false }
        ]
      }
    ]
  );

  const toneSandhiItems = [
    { hanzi: '你好', pinyin: 'nǐ hǎo → ní hǎo', meaning: 'Xin chào (hai thanh 3 liền nhau: chữ đầu đọc thành thanh 2)', audio: '你好' },
    { hanzi: '不是', pinyin: 'bù shì → bú shì', meaning: 'Không phải (不 trước thanh 4 đổi thành thanh 2)', audio: '不是' },
    { hanzi: '一个', pinyin: 'yī gè → yí gè', meaning: 'Một cái (一 trước thanh 4 đổi thành thanh 2)', audio: '一个' },
    { hanzi: '很好', pinyin: 'hěn hǎo → hén hǎo', meaning: 'Rất tốt (hai thanh 3 liền nhau: hěn → hén)', audio: '很好' }
  ];

  const su1_3 = makeSubUnit(
    0, lvlTitle, 1, 'Thanh điệu & Phát âm Pinyin', '0.3',
    'Biến điệu tự nhiên như người bản xứ', 'Nhập môn • 8 câu',
    'Nắm quy tắc biến điệu Thanh 3, 不 (bù) và 一 (yī) để nói tiếng Trung tự nhiên không gượng.',
    15,
    [
      ...toneSandhiItems.flatMap((it) => [
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'word', 'Nghe biến điệu bản xứ rồi nói lại:', { tips: it.meaning }),
        {
          id: 0, type: 'listen' as const,
          prompt: 'Nghe cụm từ biến điệu chuẩn và chọn đáp án đúng:',
          audioText: it.audio,
          options: buildOptions(
            it,
            toneSandhiItems,
            (x) => x.hanzi,
            (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.pinyin, isCorrect }),
            toneSandhiItems.indexOf(it) + 1
          )
        }
      ])
    ]
  );

  // Chương 2: 8 Nét cơ bản & Bút thuận
  const su2_1 = makeSubUnit(
    0, lvlTitle, 2, '8 Nét cơ bản & Bút thuận Hán tự', '0.4',
    '4 Nét đầu: Ngang, Sổ, Phẩy, Chấm/Mác', 'Nét viết • 8 câu',
    'Quan sát và trực tiếp tập viết các nét căn bản qua những chữ đơn giản nhất (一, 十, 人, 大).',
    20,
    [
      { id: 0, type: 'intro', prompt: 'Nét Ngang (一 Héng): Viết từ trái sang phải:', targetHanzi: '一', targetPinyin: 'yī', hanViet: 'NHẤT', targetVietnamese: 'Số 1 (1 nét ngang duy nhất)', audioText: '一', tips: 'Quy tắc 1: Ngang trước, sổ sau!' },
      makeWriteExercise('一', 'yī', 'NHẤT', 'Viết số 1 (kéo ngang từ trái sang phải)'),
      { id: 0, type: 'intro', prompt: 'Nét Sổ (丨 Shù) kết hợp Ngang → chữ Thập:', targetHanzi: '十', targetPinyin: 'shí', hanViet: 'THẬP', targetVietnamese: 'Số 10 (Ngang trước, Sổ sau)', audioText: '十', tips: 'Viết nét Ngang 一 trước, rồi mới sổ thẳng 丨 từ trên xuống.' },
      makeWriteExercise('十', 'shí', 'THẬP', 'Viết chữ 十 (Ngang trước → Sổ từ trên xuống)'),
      makeWriteExercise('人', 'rén', 'NHÂN', 'Viết chữ 人 (Phẩy 丿 từ trên trái trước → Mác ㇏ sang phải sau)'),
      makeWriteExercise('大', 'dà', 'ĐẠI', 'Viết chữ 大 (Ngang → Phẩy → Mác: người dang tay)'),
      makeWriteExercise('二', 'èr', 'NHỊ', 'Viết số 2 (Trên trước, dưới sau: nét trên ngắn, nét dưới dài)'),
      makeWriteExercise('三', 'sān', 'TAM', 'Viết số 3 (3 nét ngang từ trên xuống dưới)')
    ]
  );

  const su2_2 = makeSubUnit(
    0, lvlTitle, 2, '8 Nét cơ bản & Bút thuận Hán tự', '0.5',
    'Nét Gập (折), Nét Móc (钩) & Khung kín', 'Nét viết • 8 câu',
    'Thực hành quy tắc "Vào nhà trước, đóng cửa sau" với 口, 日 và nét móc trong 小, 水, 心.',
    20,
    [
      { id: 0, type: 'intro', prompt: 'Quy tắc đóng khung (口 Kǒu): Vào trước, đóng sau!', targetHanzi: '口', targetPinyin: 'kǒu', hanViet: 'KHẨU', targetVietnamese: 'Cái miệng (3 nét: Sổ → Ngang gập → Đóng đáy)', audioText: '口', tips: 'Không bao giờ đóng đáy trước khi hoàn thành khung bên phải!' },
      makeWriteExercise('口', 'kǒu', 'KHẨU', 'Viết chữ 口 (Cái miệng / Bộ Khẩu)'),
      makeWriteExercise('日', 'rì', 'NHẬT', 'Viết chữ 日 (Mặt trời: Khung → Nét giữa → Đóng đáy sau cùng)'),
      makeWriteExercise('小', 'xiǎo', 'TIỂU', 'Viết chữ 小 (Giữa trước hai bên sau: Nét móc giữa → Chấm trái → Chấm phải)'),
      makeWriteExercise('水', 'shuǐ', 'THỦY', 'Viết chữ 水 (Nước: Nét móc giữa trước → Phẩy trái → Phẩy/Mác phải)'),
      makeWriteExercise('心', 'xīn', 'TÂM', 'Viết chữ 心 (Trái tim: Chấm trái → Nét nằm móc → 2 chấm trên)'),
      {
        id: 0, type: 'choice',
        prompt: 'Khi viết chữ hình khung như 口 hoặc 日, nét đóng đáy dưới cùng viết lúc nào?',
        audioText: '日',
        options: [
          { id: 'w1', text: 'Viết sau cùng (vào nhà trước rồi mới đóng cửa)', isCorrect: true },
          { id: 'w2', text: 'Viết đầu tiên từ dưới lên trên', isCorrect: false },
          { id: 'w3', text: 'Viết trước nét sổ bên phải', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Với chữ đối xứng trái-phải như 小 (xiǎo) hay 水 (shuǐ), quy tắc bút thuận là gì?',
        audioText: '小',
        options: [
          { id: 'w1', text: 'Viết nét trục giữa trước, hai bên trái → phải sau', isCorrect: true },
          { id: 'w2', text: 'Viết từ phải sang trái', isCorrect: false },
          { id: 'w3', text: 'Viết từ dưới lên trên', isCorrect: false }
        ]
      }
    ]
  );

  const su2_3 = makeSubUnit(
    0, lvlTitle, 2, '8 Nét cơ bản & Bút thuận Hán tự', '0.6',
    'Tổng hợp 7 quy tắc Bút thuận & Đọc chữ ghép', 'Nét viết • 8 câu',
    'Viết liền tay 4 chữ ghép thông dụng (木, 天, 女, 好, 明) và tập đọc không cần Pinyin.',
    20,
    [
      makeWriteExercise('木', 'mù', 'MỘC', 'Viết chữ 木 (Cây gỗ: Ngang → Sổ → Phẩy → Chấm)'),
      makeWriteExercise('天', 'tiān', 'THIÊN', 'Viết chữ 天 (Bầu trời / Ngày: 2 nét ngang → Phẩy → Mác)'),
      makeWriteExercise('女', 'nǚ', 'NỮ', 'Viết chữ 女 (Phụ nữ / Bộ Nữ)'),
      makeWriteExercise('好', 'hǎo', 'HẢO', 'Viết chữ 好 (Tốt = Bộ Nữ 女 bên trái + chữ Tử 子 bên phải)'),
      makeWriteExercise('明', 'míng', 'MINH', 'Viết chữ 明 (Sáng = Mặt trời 日 + Mặt trăng 月)'),
      makeSpeakExercise('好', 'hǎo', 'Tốt, khỏe', 'hanziRead', 'Nhìn chữ viết xong đọc to vào Micro:'),
      makeSpeakExercise('大', 'dà', 'To lớn', 'hanziRead', 'Nhìn chữ đọc to vào Micro:'),
      makeSpeakExercise('明', 'míng', 'Sáng sủa, ngày mai', 'hanziRead', 'Nhìn chữ 明 đọc to vào Micro:')
    ]
  );

  // Chương 3: 12 Bộ thủ hay gặp nhất + Cặp chữ dễ nhầm
  const su3_1 = makeSubUnit(
    0, lvlTitle, 3, '12 Bộ thủ vàng & Nhận dạng chữ', '0.7',
    'Nhóm bộ Con người: Nhân 亻, Nữ 女, Khẩu 口, Ngôn 讠', 'Bộ thủ • 9 câu',
    'Hiểu logic bộ thủ giúp đoán nghĩa tới 70% từ mới tiếng Trung ngay từ cái nhìn đầu tiên.',
    20,
    [
      { id: 0, type: 'intro', prompt: 'Bộ Nhân đứng (亻): Chữ có 亻 thường liên quan đến con người:', targetHanzi: '你', targetPinyin: 'nǐ', hanViet: 'NHĨ', targetVietnamese: 'Bạn (bộ Nhân đứng 亻 + 尔)', audioText: '你', tips: 'Thấy bộ 亻 ở bên trái → nghĩ ngay đến Con người / Đại từ / Hành động của người!' },
      { id: 0, type: 'intro', prompt: 'Bộ Nữ (女): Chữ có 女 liên quan phụ nữ, gia đình:', targetHanzi: '她', targetPinyin: 'tā', hanViet: 'THA', targetVietnamese: 'Cô ấy / Bà ấy (bộ Nữ 女 + 也)', audioText: '她', tips: 'Cùng đọc là tā: 他 (nam/chung) dùng bộ Nhân 亻, 她 (nữ) dùng bộ Nữ 女!' },
      { id: 0, type: 'intro', prompt: 'Bộ Ngôn (讠): Liên quan lời nói, giao tiếp:', targetHanzi: '请', targetPinyin: 'qǐng', hanViet: 'THỈNH', targetVietnamese: 'Mời, xin (dùng lời nói lịch sự)', audioText: '请', tips: '请 (Mời), 说 (Nói), 谢 (Cảm ơn) đều dùng bộ Ngôn 言/讠!' },
      makeWriteExercise('你', 'nǐ', 'NHĨ', 'Tập viết chữ 你 (Bạn)'),
      makeWriteExercise('她', 'tā', 'THA', 'Tập viết chữ 她 (Cô ấy — có bộ Nữ 女)'),
      makeWriteExercise('请', 'qǐng', 'THỈNH', 'Tập viết chữ 请 (Mời — có bộ Ngôn 讠)'),
      ...makeConfusableExercisesForSlice(
        [{ hanzi: '你您他她请', pinyin: 'nǐ', hanViet: '', meaning: '', tips: '' }],
        10,
        3
      )
    ]
  );

  const su3_2 = makeSubUnit(
    0, lvlTitle, 3, '12 Bộ thủ vàng & Nhận dạng chữ', '0.8',
    'Nhóm bộ Thiên nhiên: Thủy 氵, Hỏa 火, Mộc 木, Thảo 艹', 'Bộ thủ • 8 câu',
    'Nhận diện nhanh các chữ chỉ đồ uống, thời tiết, cây cối, đồ ăn qua 4 bộ thủ thiên nhiên.',
    20,
    [
      { id: 0, type: 'intro', prompt: 'Bộ Chấm Thủy (氵): Liên quan chất lỏng, sông hồ, đồ uống:', targetHanzi: '喝', targetPinyin: 'hē', hanViet: 'HÁT', targetVietnamese: 'Uống (bộ Khẩu 口) ≠ 渴 Khát (bộ Thủy 氵)', audioText: '喝', tips: 'Uống dùng miệng (口 → 喝); Khát cần nước (氵 → 渴)!' },
      { id: 0, type: 'intro', prompt: 'Bộ Thảo đầu (艹): Liên quan hoa lá, trà, rau củ:', targetHanzi: '茶', targetPinyin: 'chá', hanViet: 'TRÀ', targetVietnamese: 'Trà (có bộ Thảo 艹 trên đầu)', audioText: '茶', tips: 'Thấy bộ Thảo 艹 trên đầu → nghĩ tới thảo mộc, trà, hoa, rau!' },
      makeWriteExercise('火', 'huǒ', 'HỎA', 'Tập viết chữ 火 (Lửa / Bộ Hỏa)'),
      makeWriteExercise('吃', 'chī', 'NGẬT', 'Tập viết chữ 吃 (Ăn — có bộ Khẩu 口)'),
      makeWriteExercise('喝', 'hē', 'HÁT', 'Tập viết chữ 喝 (Uống — có bộ Khẩu 口)'),
      makeWriteExercise('早', 'zǎo', 'TẢO', 'Tập viết chữ 早 (Sáng sớm — có bộ Nhật 日)'),
      {
        id: 0, type: 'choice',
        prompt: 'Chữ nào có bộ Chấm Thủy (氵) chỉ "Khát nước" (trái ngược với 喝 - Uống)?',
        audioText: '渴',
        tips: 'Khát nước cần nước → bộ 氵 (渴 kě).',
        options: [
          { id: 'c1', text: '渴 (kě)', subText: 'Có bộ Thủy 氵 - Khát nước', isCorrect: true },
          { id: 'c2', text: '喝 (hē)', subText: 'Có bộ Khẩu 口 - Uống', isCorrect: false },
          { id: 'c3', text: '草 (cǎo)', subText: 'Có bộ Thảo 艹 - Cỏ', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Nếu gặp chữ mới có bộ Mộc (木), chữ đó thường liên quan gì?',
        audioText: '木',
        options: [
          { id: 'c1', text: 'Cây cối, đồ gỗ (bàn, ghế, rừng)', isCorrect: true },
          { id: 'c2', text: 'Lửa và nhiệt độ', isCorrect: false },
          { id: 'c3', text: 'Lời nói và chữ viết', isCorrect: false }
        ]
      }
    ]
  );

  const su3_3 = makeSubUnit(
    0, lvlTitle, 3, '12 Bộ thủ vàng & Nhận dạng chữ', '0.9',
    'Nhóm bộ Cảm xúc & Cơ thể: Tâm 心, Thủ 扌, Nhật 日, Nguyệt 月', 'Bộ thủ • 8 câu',
    'Tổng kết 12 bộ thủ vàng và luyện phân biệt 4 cặp chữ Hán hay nhầm nhất cho người mới.',
    20,
    [
      { id: 0, type: 'intro', prompt: 'Bộ Tâm (心/忄): Liên quan tình cảm, suy nghĩ, kính trọng:', targetHanzi: '想', targetPinyin: 'xiǎng', hanViet: 'TƯỞNG', targetVietnamese: 'Nhớ, nghĩ, muốn (có bộ Tâm 心 ở dưới)', audioText: '想', tips: '您 (Ngài), 想 (Muốn/Nhớ), 忘 (Quên) đều dùng bộ Tâm 心!' },
      { id: 0, type: 'intro', prompt: 'Bộ Thủ (扌): Liên quan hành động bằng tay:', targetHanzi: '找', targetPinyin: 'zhǎo', hanViet: 'TRẢO', targetVietnamese: 'Tìm kiếm (có bộ Tay 扌)', audioText: '找', tips: '打 (đánh/gọi), 找 (tìm), 扫 (quét) đều có bộ Tay 扌 bên trái!' },
      makeWriteExercise('月', 'yuè', 'NGUYỆT', 'Tập viết chữ 月 (Mặt trăng / Tháng)'),
      makeWriteExercise('想', 'xiǎng', 'TƯỞNG', 'Tập viết chữ 想 (Muốn, nhớ — có bộ Tâm 心)'),
      ...CONFUSABLE_HANZI_PAIRS.slice(0, 4).map((p, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Phân biệt mặt chữ gần giống: Đâu là "${p.meaningA}" (${p.pinyinA})?`,
        audioText: p.charA,
        tips: p.tip,
        options: idx % 2 === 0
          ? [
              { id: 'a', text: p.charA, subText: p.pinyinA, isCorrect: true },
              { id: 'b', text: p.charB, subText: p.pinyinB, isCorrect: false }
            ]
          : [
              { id: 'b', text: p.charB, subText: p.pinyinB, isCorrect: false },
              { id: 'a', text: p.charA, subText: p.pinyinA, isCorrect: true }
            ]
      }))
    ]
  );

  // Chương 4: Số đếm 1–10, Đại từ, Trợ từ & Động từ vỡ lòng
  const starterNums = [
    { hanzi: '四', pinyin: 'sì', hv: 'TỨ', meaning: 'Số 4' },
    { hanzi: '五', pinyin: 'wǔ', hv: 'NGŨ', meaning: 'Số 5' },
    { hanzi: '六', pinyin: 'liù', hv: 'LỤC', meaning: 'Số 6' },
    { hanzi: '七', pinyin: 'qī', hv: 'THẤT', meaning: 'Số 7' },
    { hanzi: '八', pinyin: 'bā', hv: 'BÁT', meaning: 'Số 8' },
    { hanzi: '九', pinyin: 'jiǔ', hv: 'CỬU', meaning: 'Số 9' },
    { hanzi: '百', pinyin: 'bǎi', hv: 'BÁCH', meaning: 'Một trăm (100)' },
    { hanzi: '千', pinyin: 'qiān', hv: 'THIÊN', meaning: 'Một nghìn (1000)' }
  ];

  const su4_1 = makeSubUnit(
    0, lvlTitle, 4, 'Số đếm & Chữ vỡ lòng nền tảng', '0.10',
    'Số đếm 0–10, 两, 百, 千 & Lượng từ 个', 'Vỡ lòng • 10 câu',
    'Thuộc làu số đếm và lượng từ 个 ngay ở Ải 0 để bước sang Ải 1–28 ghép câu tự do.',
    20,
    [
      ...starterNums.slice(0, 6).map((n) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Số đếm căn bản (thuộc mặt chữ):',
        targetHanzi: n.hanzi, targetPinyin: n.pinyin, hanViet: n.hv,
        targetVietnamese: n.meaning, audioText: n.hanzi
      })),
      makeWriteExercise('五', 'wǔ', 'NGŨ', 'Tập viết số 5 (五)'),
      makeWriteExercise('个', 'gè', 'CÁ', 'Tập viết lượng từ 个 (Cái / Chiếc / Người)'),
      makeSpeakExercise('八', 'bā', 'Số 8', 'hanziRead', 'Nhìn chữ đọc số đếm chuẩn thanh 1:'),
      {
        id: 0, type: 'listen',
        prompt: 'Nghe phát âm số đếm và chọn chữ Hán chuẩn:',
        audioText: '九',
        options: [
          { id: 'n1', text: '六 (liù)', subText: 'Số 6', isCorrect: false },
          { id: 'n2', text: '七 (qī)', subText: 'Số 7', isCorrect: false },
          { id: 'n3', text: '九 (jiǔ)', subText: 'Số 9', isCorrect: true },
          { id: 'n4', text: '十 (shí)', subText: 'Số 10', isCorrect: false }
        ]
      }
    ]
  );

  const starterPronouns = [
    { hanzi: '我', pinyin: 'wǒ', hv: 'NGÃ', meaning: 'Tôi, tớ, mình' },
    { hanzi: '是', pinyin: 'shì', hv: 'THỊ', meaning: 'Là (động từ nối)' },
    { hanzi: '有', pinyin: 'yǒu', hv: 'HỮU', meaning: 'Có' },
    { hanzi: '不', pinyin: 'bù', hv: 'BẤT', meaning: 'Không (phủ định)' },
    { hanzi: '很', pinyin: 'hěn', hv: 'HẨN', meaning: 'Rất' },
    { hanzi: '吗', pinyin: 'ma', hv: 'MA', meaning: 'Trợ từ hỏi (...không?)' }
  ];

  const su4_2 = makeSubUnit(
    0, lvlTitle, 4, 'Số đếm & Chữ vỡ lòng nền tảng', '0.11',
    'Đại từ & Trợ từ cốt lõi (我, 是, 有, 不, 很, 吗)', 'Vỡ lòng • 10 câu',
    'Thuộc bộ chữ xương sống giúp nối mọi câu giao tiếp ở các ải tiếp theo.',
    20,
    [
      ...starterPronouns.map((w) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Từ xương sống bắt buộc nhớ:',
        targetHanzi: w.hanzi, targetPinyin: w.pinyin, hanViet: w.hv,
        targetVietnamese: w.meaning, audioText: w.hanzi
      })),
      makeWriteExercise('我', 'wǒ', 'NGÃ', 'Tập viết chữ 我 (Tôi)'),
      makeWriteExercise('是', 'shì', 'THỊ', 'Tập viết chữ 是 (Là)'),
      makePinyinToHanzi('我', 'wǒ', 'Tôi', 'Thử gõ Pinyin "wo" để ra chữ 我:'),
      makePinyinToHanzi('很好', 'hěn hǎo', 'Rất tốt', 'Thử gõ "hen hao" để ra 很好:')
    ]
  );

  const su4_3 = makeSubUnit(
    0, lvlTitle, 4, 'Số đếm & Chữ vỡ lòng nền tảng', '0.12',
    'Động từ lõi & Câu ghép 2–3 chữ đầu tiên!', 'Vỡ lòng • 8 câu',
    'Nhận diện nhanh các động từ đi/ở/ăn/uống/mua/hỏi và tự tay ghép những câu tiếng Trung đầu đời.',
    25,
    [
      makeSpeakExercise('吃', 'chī', 'Ăn', 'hanziRead', 'Nhìn chữ đọc to vào Micro:'),
      makeSpeakExercise('喝', 'hē', 'Uống', 'hanziRead', 'Nhìn chữ đọc to vào Micro:'),
      makeSpeakExercise('去', 'qù', 'Đi', 'hanziRead', 'Nhìn chữ đọc to vào Micro:'),
      makeWriteExercise('去', 'qù', 'KHỨ', 'Tập viết chữ 去 (Đi)'),
      {
        id: 0, type: 'scramble',
        prompt: 'Nghe Loa và ghép câu tiếng Trung đầu tiên của bạn:',
        targetVietnamese: 'Tôi rất tốt / rất khỏe.',
        correctOrder: ['我', '很', '好'],
        scrambleWords: ['好', '我', '很'],
        audioText: '我很好'
      },
      {
        id: 0, type: 'scramble',
        prompt: 'Nghe Loa và ghép câu hỏi ngắn:',
        targetVietnamese: 'Bạn khỏe không?',
        correctOrder: ['你', '好', '吗'],
        scrambleWords: ['吗', '你', '好'],
        audioText: '你好吗'
      },
      {
        id: 0, type: 'scramble',
        prompt: 'Nghe Loa và ghép cụm từ ngắn:',
        targetVietnamese: 'Không đi.',
        correctOrder: ['不', '去'],
        scrambleWords: ['去', '不'],
        audioText: '不去'
      },
      {
        id: 0, type: 'choice',
        prompt: 'Chọn đáp án đúng khi muốn nói "Tôi có một cái" bằng chữ vỡ lòng vừa học:',
        audioText: '我有一个',
        options: [
          { id: 'c1', text: '我有一个 (Wǒ yǒu yí gè)', isCorrect: true },
          { id: 'c2', text: '你不是吗 (Nǐ bú shì ma)', isCorrect: false },
          { id: 'c3', text: '他很大 (Tā hěn dà)', isCorrect: false }
        ]
      }
    ]
  );

  const ch1Subs = [su1_1, su1_2, su1_3];
  const ch2Subs = [su2_1, su2_2, su2_3];
  const ch3Subs = [su3_1, su3_2, su3_3];
  const ch4Subs = [su4_1, su4_2, su4_3];

  return [
    {
      levelNumber: 0,
      chapterNumber: 1,
      title: 'Thanh điệu & Phát âm Pinyin chuẩn',
      difficultyLabel: 'Chương 1 • 3 phần',
      badgeColor: 'bg-pink-50 text-pink-700 border-pink-300',
      description: '4 thanh điệu ā á ǎ à, các thanh mẫu Việt dễ nhầm và quy tắc biến điệu tự nhiên.',
      xpReward: 45,
      subUnits: ch1Subs,
      lesson: su1_1.lesson
    },
    {
      levelNumber: 0,
      chapterNumber: 2,
      title: '8 Nét cơ bản & Quy tắc Bút thuận',
      difficultyLabel: 'Chương 2 • 3 phần',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-300',
      description: 'Tập viết 8 nét gốc & quy tắc bút thuận trên canvas HanziWriter với hơn 10 chữ lõi.',
      xpReward: 60,
      subUnits: ch2Subs,
      lesson: su2_1.lesson
    },
    {
      levelNumber: 0,
      chapterNumber: 3,
      title: '12 Bộ thủ vàng & Chữ dễ nhầm',
      difficultyLabel: 'Chương 3 • 3 phần',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-300',
      description: 'Nhớ bộ thủ 人/女/口/讠/氵/木/艹/心/扌/日/月 để nhìn mặt chữ đoán nghĩa tức thì.',
      xpReward: 60,
      subUnits: ch3Subs,
      lesson: su3_1.lesson
    },
    {
      levelNumber: 0,
      chapterNumber: 4,
      title: `Số đếm & ${LEVEL_0_STARTER_CHARS.length} Chữ vỡ lòng nền tảng`,
      difficultyLabel: 'Chương 4 • 3 phần',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-300',
      description: 'Nạp bộ số đếm, đại từ, trợ từ và động từ cốt lõi trước khi bước vào Ải 1.',
      xpReward: 65,
      subUnits: ch4Subs,
      lesson: su4_1.lesson
    }
  ];
}

// =========================================================================
// CÁC ẢI CHỦ ĐỀ 1..28: MỖI ẢI = 6 CHƯƠNG x 20 PHẦN NHỎ
// - Chương 1..3: Học 18 từ mới chia 3 nhóm (0..5, 6..11, 12..17), có tập viết Hán,
//   phân biệt chữ dễ nhầm & lặp từ khó 2-3x ở kỹ năng khác nhau (đúng phạm vi chương).
// - Chương 4: Ghép câu 100% từ chữ đã học (4.1 Dễ -> 4.2 Trung bình -> 4.3 Nâng cao).
// - Chương 5: Điền khuyết (có Loa), Nghe hiểu & Shadowing.
// - Chương 6: Nhắn tin Pinyin->Hán, Q&A ghép câu sạch & Phản xạ nói Micro qaReflex.
// =========================================================================
function createChaptersFromTopic(bank: TopicBank): LessonChapter[] {
  const { levelNumber, topicTitle, words, sentences, qas } = bank;
  const cleanScramble = CLEAN_SCRAMBLE_BY_LEVEL[levelNumber] || [];
  const allSentencePinyins = cleanScramble.length > 0
    ? cleanScramble.map((c) => c.pinyin)
    : sentences.map((s) => s.pinyin);

  // Pick hard words deterministically (longer words or multi-stroke items inside slice)
  const pickHardIndices = (indices: number[], count: number) =>
    [...indices]
      .sort((a, b) => words[b].hanzi.length - words[a].hanzi.length || b - a)
      .slice(0, count);

  const g1 = [0, 1, 2, 3, 4, 5];
  const g2 = [6, 7, 8, 9, 10, 11];
  const g3 = [12, 13, 14, 15, 16, 17];

  // -----------------------------------------------------------------------
  // CHƯƠNG 1: TỪ MỚI NHÓM 1 (words[0..5]) — 3 Phần: 1.1, 1.2, 1.3
  // -----------------------------------------------------------------------
  const ch1Title = CHAPTER_TEMPLATES[1].title;
  const g1Words = g1.map((i) => words[i]);
  const g1Hard = pickHardIndices(g1, 3);

  const su1_1 = makeSubUnit(
    levelNumber, topicTitle, 1, ch1Title, '1.1',
    'Nạp từ & Tập nói (6 từ đầu)', 'Chương 1 • 12 câu',
    `Làm quen âm thanh, Hán Việt, mẹo nhớ và đọc Micro 6 từ đầu của "${topicTitle}".`,
    15,
    g1.flatMap((i) => makeWordIntroAndSpeak(words[i], topicTitle))
  );

  const su1_2 = makeSubUnit(
    levelNumber, topicTitle, 1, ch1Title, '1.2',
    'Nghe bản xứ & Nghĩa Việt (6 từ đầu)', 'Chương 1 • 12 câu',
    'Nghe audio chọn chữ Hán tương ứng và kiểm tra nghĩa tiếng Việt của cả 6 từ Nhóm 1.',
    15,
    [
      ...g1.map((i, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe phát âm bản xứ và chọn chữ Hán đúng:',
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], g1Words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 7 + idx
        )
      })),
      ...g1.map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa là gì?`,
        targetHanzi: words[i].hanzi,
        audioText: words[i].hanzi,
        tips: words[i].tips,
        options: buildOptions(
          words[i], words, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 11 + idx
        )
      }))
    ]
  );

  const su1_3 = makeSubUnit(
    levelNumber, topicTitle, 1, ch1Title, '1.3',
    'Tập viết Hán tự, Phân biệt & Gõ Pinyin', 'Chương 1 • 10 câu',
    'Luyện viết nét chữ trọng tâm Nhóm 1, phân biệt chữ dễ nhầm và lặp từ khó qua kỹ năng gõ Pinyin.',
    20,
    [
      makeWriteExercise(words[g1Hard[0]].hanzi, words[g1Hard[0]].pinyin, words[g1Hard[0]].hanViet, words[g1Hard[0]].meaning),
      makeWriteExercise(words[g1Hard[1]].hanzi, words[g1Hard[1]].pinyin, words[g1Hard[1]].hanViet, words[g1Hard[1]].meaning),
      ...makeConfusableExercisesForSlice(g1Words, levelNumber * 3 + 1, 2),
      ...g1Hard.map((i, idx) => makeHanziToPinyinChoice(words[i], g1Words, levelNumber + idx)),
      ...g1Hard.map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning, `Ôn sâu Nhóm 1 • Gõ Pinyin "${words[i].meaning}" ra chữ Hán:`)
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 2: TỪ MỚI NHÓM 2 (words[6..11]) — 4 Phần: 2.1, 2.2, 2.3, 2.4
  // (Tuyệt đối giữ trong phạm vi Nhóm 2 [6..11] theo đúng yêu cầu)
  // -----------------------------------------------------------------------
  const ch2Title = CHAPTER_TEMPLATES[2].title;
  const g2Words = g2.map((i) => words[i]);
  const g2Hard = pickHardIndices(g2, 3);

  const su2_1 = makeSubUnit(
    levelNumber, topicTitle, 2, ch2Title, '2.1',
    'Nạp từ & Tập nói (Từ 7–12)', 'Chương 2 • 12 câu',
    `Học mặt chữ và phát âm Micro cho 6 từ Nhóm 2 thuộc chủ đề "${topicTitle}".`,
    15,
    g2.flatMap((i) => makeWordIntroAndSpeak(words[i], topicTitle))
  );

  const su2_2 = makeSubUnit(
    levelNumber, topicTitle, 2, ch2Title, '2.2',
    'Nghe chọn chữ & Nghĩa Việt (Từ 7–12)', 'Chương 2 • 12 câu',
    'Phản xạ tai nghe và ghi nhớ chắc nghĩa của 6 từ Nhóm 2.',
    15,
    [
      ...g2.map((i, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe phát âm bản xứ và chọn chữ Hán đúng (Nhóm 2):',
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], g2Words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 13 + idx
        )
      })),
      ...g2.map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa là gì?`,
        targetHanzi: words[i].hanzi,
        audioText: words[i].hanzi,
        tips: words[i].tips,
        options: buildOptions(
          words[i], words, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 17 + idx
        )
      }))
    ]
  );

  const su2_3 = makeSubUnit(
    levelNumber, topicTitle, 2, ch2Title, '2.3',
    'Lặp sâu từ khó (2–3×) & Phân biệt chữ', 'Chương 2 • 9 câu',
    'Lặp có kiểm soát 3 từ khó nhất Nhóm 2 qua 3 góc độ (Pinyin → Phân biệt nét → Gõ chữ), tuyệt đối đúng bài.',
    15,
    [
      ...g2Hard.map((i, idx) => makeHanziToPinyinChoice(words[i], words, levelNumber * 5 + idx)),
      ...makeConfusableExercisesForSlice(g2Words, levelNumber * 7 + 2, 2),
      ...g2Hard.map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning, `Lặp củng cố Nhóm 2 • Gõ Pinyin "${words[i].meaning}" ra chữ Hán:`)
      ),
      {
        id: 0, type: 'listen',
        prompt: 'Nghe chốt lại từ khó nhất Nhóm 2:',
        audioText: words[g2Hard[0]].hanzi,
        options: buildOptions(
          words[g2Hard[0]], g2Words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber + 9
        )
      }
    ]
  );

  const su2_4 = makeSubUnit(
    levelNumber, topicTitle, 2, ch2Title, '2.4',
    'Tập viết Hán tự & Đọc chữ trần (Từ 7–12)', 'Chương 2 • 8 câu',
    'Tập viết đúng thứ tự nét và tự bật miệng đọc khi ẩn hoàn toàn Pinyin cho Nhóm 2.',
    15,
    [
      makeWriteExercise(words[g2Hard[0]].hanzi, words[g2Hard[0]].pinyin, words[g2Hard[0]].hanViet, words[g2Hard[0]].meaning),
      makeWriteExercise(words[g2Hard[1]].hanzi, words[g2Hard[1]].pinyin, words[g2Hard[1]].hanViet, words[g2Hard[1]].meaning),
      ...g2.map((i) =>
        makeSpeakExercise(
          words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead',
          'Nhìn mặt chữ Hán thuần (ẩn Pinyin) và đọc to vào Micro:',
          { tips: words[i].tips }
        )
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 3: TỪ MỚI NHÓM 3 (words[12..17]) + ÔN TỔNG 18 TỪ — 4 Phần: 3.1..3.4
  // -----------------------------------------------------------------------
  const ch3Title = CHAPTER_TEMPLATES[3].title;
  const g3Words = g3.map((i) => words[i]);
  const g3Hard = pickHardIndices(g3, 3);

  const su3_1 = makeSubUnit(
    levelNumber, topicTitle, 3, ch3Title, '3.1',
    'Nạp từ & Tập nói (Từ 13–18)', 'Chương 3 • 12 câu',
    `Học nốt 6 từ cuối cùng của Ải ${levelNumber} (${topicTitle}) kèm tập nói Micro.`,
    15,
    g3.flatMap((i) => makeWordIntroAndSpeak(words[i], topicTitle))
  );

  const su3_2 = makeSubUnit(
    levelNumber, topicTitle, 3, ch3Title, '3.2',
    'Nghe, Nghĩa & Tập viết (Từ 13–18)', 'Chương 3 • 14 câu',
    'Nghe chọn mặt chữ, kiểm tra nghĩa tiếng Việt và luyện viết tay 2 chữ trọng tâm Nhóm 3.',
    15,
    [
      ...g3.map((i, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe phát âm bản xứ và chọn chữ Hán đúng (Nhóm 3):',
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], g3Words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 19 + idx
        )
      })),
      ...g3.map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa là gì?`,
        targetHanzi: words[i].hanzi,
        audioText: words[i].hanzi,
        tips: words[i].tips,
        options: buildOptions(
          words[i], words, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 23 + idx
        )
      })),
      makeWriteExercise(words[g3Hard[0]].hanzi, words[g3Hard[0]].pinyin, words[g3Hard[0]].hanViet, words[g3Hard[0]].meaning),
      makeWriteExercise(words[g3Hard[1]].hanzi, words[g3Hard[1]].pinyin, words[g3Hard[1]].hanViet, words[g3Hard[1]].meaning)
    ]
  );

  const allSpreadIndices = [0, 4, 7, 10, 13, 17];
  const su3_3 = makeSubUnit(
    levelNumber, topicTitle, 3, ch3Title, '3.3',
    'Trộn & Phân biệt mặt chữ (Toàn bộ 18 từ)', 'Chương 3 • 12 câu',
    'Trộn cả 3 nhóm từ vừa học: nhận diện thanh điệu, nghe lẫn và phân biệt các chữ gần giống.',
    20,
    [
      ...allSpreadIndices.map((i, idx) => makeHanziToPinyinChoice(words[i], words, levelNumber * 29 + idx)),
      ...makeConfusableExercisesForSlice(words, levelNumber * 11 + 3, 2),
      ...[2, 8, 14, 16].map((i, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe nhanh chọn đúng từ trong cả 18 từ của bài:',
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 31 + idx
        )
      }))
    ]
  );

  const su3_4 = makeSubUnit(
    levelNumber, topicTitle, 3, ch3Title, '3.4',
    'Tổng kết Từ vựng: Đọc trần, Viết & Gõ Pinyin', 'Chương 3 • 12 câu',
    'Kiểm tra phản xạ đọc chữ Hán không Pinyin và gõ Pinyin trọn vẹn trước khi sang Chương 4 ghép câu.',
    20,
    [
      ...[1, 5, 9, 12, 15, 17].map((i) =>
        makeSpeakExercise(
          words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead',
          'Nhìn chữ Hán thuần (ẩn Pinyin) và đọc to vào Micro:',
          { tips: words[i].tips }
        )
      ),
      ...[g1Hard[2], g2Hard[2], g3Hard[0], g3Hard[2]].map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning, `Tổng kiểm tra từ vựng • Gõ Pinyin "${words[i].meaning}":`)
      ),
      makeWriteExercise(words[g1Hard[2]].hanzi, words[g1Hard[2]].pinyin, words[g1Hard[2]].hanViet, words[g1Hard[2]].meaning),
      makeWriteExercise(words[g3Hard[2]].hanzi, words[g3Hard[2]].pinyin, words[g3Hard[2]].hanViet, words[g3Hard[2]].meaning)
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 4: GHÉP CÂU DỄ → TRUNG BÌNH → NÂNG CAO (100% TỪ ĐÃ HỌC) — 3 Phần
  // -----------------------------------------------------------------------
  const ch4Title = CHAPTER_TEMPLATES[4].title;
  const tier1 = cleanScramble.slice(0, 6);
  const tier2 = cleanScramble.slice(6, 12);
  const tier3 = cleanScramble.slice(12, 18);

  const su4_1 = makeSubUnit(
    levelNumber, topicTitle, 4, ch4Title, '4.1',
    'Ghép câu Dễ & Ngắn (2–4 tiếng)', 'Chương 4 • 9 câu',
    '100% từ vừa học ở Chương 1–3! Nghe Loa bản xứ và ghép các cụm câu ngắn 2–4 tiếng đầu tiên.',
    25,
    [
      ...tier1.map((it, idx) => buildHanziTileScrambleFromClean(it, cleanScramble, levelNumber * 3 + idx, 0)),
      ...[0, 2, 4].filter((i) => tier1[i]).map((i) =>
        makeSpeakExercise(tier1[i].hanzi, tier1[i].pinyin, tier1[i].meaning, 'sentence', 'Nghe lại & tự nói to câu ngắn vừa ghép:')
      )
    ]
  );

  const su4_2 = makeSubUnit(
    levelNumber, topicTitle, 4, ch4Title, '4.2',
    'Ghép câu Trung bình (5–7 tiếng)', 'Chương 4 • 10 câu',
    'Tăng cấp lên câu 5–7 tiếng (ghép khối chữ Hán + ghép Pinyin + lặp lại câu khó qua Micro).',
    25,
    [
      ...tier2.slice(0, 3).map((it, idx) => buildHanziTileScrambleFromClean(it, cleanScramble, levelNumber * 5 + idx, 1)),
      ...tier2.slice(3, 6).map((it, idx) => buildPinyinScrambleFromClean(it, cleanScramble, levelNumber * 7 + idx)),
      ...[tier2[1], tier2[3], tier2[5]].filter(Boolean).map((it) =>
        makePinyinToHanzi(it.hanzi, it.pinyin, it.meaning, 'Lặp củng cố • Nghe Loa và gõ Pinyin ra câu vừa ghép:')
      ),
      ...(tier2[5]
        ? [makeSpeakExercise(tier2[5].hanzi, tier2[5].pinyin, tier2[5].meaning, 'sentence', 'Đọc trôi chảy câu giao tiếp cấp trung bình:')]
        : [])
    ]
  );

  const su4_3 = makeSubUnit(
    levelNumber, topicTitle, 4, ch4Title, '4.3',
    'Ghép câu Dài & Nâng cao (8+ tiếng)', 'Chương 4 • 8 câu',
    'Làm chủ câu ghép 2 vế hoàn chỉnh — mỗi câu đều chỉ chứa chữ đã học ở Ải 0–' + levelNumber + '.',
    30,
    [
      ...tier3.slice(0, 3).map((it, idx) => buildHanziTileScrambleFromClean(it, cleanScramble, levelNumber * 11 + idx, 2)),
      ...tier3.slice(3, 6).map((it, idx) => buildPinyinScrambleFromClean(it, cleanScramble, levelNumber * 13 + idx)),
      ...[tier3[2], tier3[5]].filter(Boolean).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'sentence', 'Luyện nói câu dài trôi chảy vào Micro:')
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 5: NGHE HIỂU, ĐIỀN KHUYẾT & ĐỌC ĐUỔI — 3 Phần: 5.1, 5.2, 5.3
  // -----------------------------------------------------------------------
  const ch5Title = CHAPTER_TEMPLATES[5].title;

  const su5_1 = makeSubUnit(
    levelNumber, topicTitle, 5, ch5Title, '5.1',
    'Nghe Loa & Điền từ vào câu (9 câu)', 'Chương 5 • 9 câu',
    'Bấm Loa nghe ngữ cảnh bản xứ rồi điền chính xác từ vựng còn thiếu vào câu giao tiếp.',
    25,
    sentences.slice(0, 9).map((s, idx) => buildFillExercise(s, sentences, words, levelNumber * 17 + idx))
  );

  const su5_2 = makeSubUnit(
    levelNumber, topicTitle, 5, ch5Title, '5.2',
    'Nghe hiểu câu dài & Chọn câu đáp Q&A', 'Chương 5 • 10 câu',
    'Luyện phản xạ tai nghe khi người bản xứ nói cả câu dài và chọn phương án hồi đáp đúng tình huống.',
    30,
    [
      ...sentences.slice(9, 16).map((s, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe câu nói bản xứ và chọn đúng câu chữ Hán:',
        audioText: s.hanzi,
        options: buildOptions(
          s, sentences, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 19 + idx
        )
      })),
      ...qas.slice(0, 3).map((qa, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Nghe câu hỏi "${qa.questionHanzi}" (${qa.questionMeaning}), chọn cách đáp tự nhiên:`,
        audioText: qa.questionHanzi,
        options: buildOptions(
          qa, qas, (x) => x.answerHanzi,
          (x, isCorrect, id) => ({ id, text: x.answerHanzi, subText: x.answerPinyin, isCorrect }),
          levelNumber * 23 + idx
        )
      }))
    ]
  );

  const su5_3 = makeSubUnit(
    levelNumber, topicTitle, 5, ch5Title, '5.3',
    'Đọc đuổi bản xứ (Shadowing) & Lặp câu khó', 'Chương 5 • 8 câu',
    'Nghe giọng chuẩn và đuổi âm lập tức không ngắt quãng; lặp 2 câu khó nhất để nhớ sâu.',
    30,
    [
      ...[2, 5, 8, 11, 14, 17].map((i) =>
        makeSpeakExercise(
          sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning, 'shadow',
          `Nghe bản xứ & đọc đuổi Shadowing (${sentences[i].context}):`
        )
      ),
      buildFillExercise(sentences[16], sentences, words, levelNumber + 4),
      {
        id: 0, type: 'listen',
        prompt: 'Nghe lại một câu giao tiếp cốt lõi của chủ đề:',
        audioText: sentences[17].hanzi,
        options: buildOptions(
          sentences[17], sentences, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber + 8
        )
      }
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 6: THỰC CHIẾN — DỊCH, NHẮN TIN & HỎI–ĐÁP — 3 Phần: 6.1, 6.2, 6.3
  // -----------------------------------------------------------------------
  const ch6Title = CHAPTER_TEMPLATES[6].title;

  const su6_1 = makeSubUnit(
    levelNumber, topicTitle, 6, ch6Title, '6.1',
    'Nhắn tin Pinyin → Hán & Dịch nghĩa', 'Chương 6 • 9 câu',
    'Tập nhắn tin tiếng Trung thực tế bằng Pinyin và nhìn câu Hán hiểu ngay nghĩa tiếng Việt.',
    30,
    [
      ...[1, 4, 7, 10, 13, 16].map((i) =>
        makePinyinToHanzi(
          sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning,
          `Nhắn tin thực chiến (${sentences[i].context}):`
        )
      ),
      ...[0, 6, 12].map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Đọc câu giao tiếp "${sentences[i].hanzi}" và chọn nghĩa tiếng Việt đúng:`,
        targetHanzi: sentences[i].hanzi,
        audioText: sentences[i].hanzi,
        options: buildOptions(
          sentences[i], sentences, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 29 + idx
        )
      }))
    ]
  );

  const su6_2 = makeSubUnit(
    levelNumber, topicTitle, 6, ch6Title, '6.2',
    'Nghe Hỏi–Đáp & Ghép câu trả lời chuẩn', 'Chương 6 • 10 câu',
    'Nghe đối phương đặt câu hỏi tình huống, chọn cách đáp và tự ghép lại câu từ vốn chữ đã học.',
    35,
    [
      ...qas.slice(3, 8).map((qa, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Đối phương hỏi: "${qa.questionHanzi}" (${qa.questionMeaning}), chọn câu đáp đúng:`,
        audioText: qa.questionHanzi,
        options: buildOptions(
          qa, qas, (x) => x.answerHanzi,
          (x, isCorrect, id) => ({ id, text: x.answerHanzi, subText: x.answerPinyin, isCorrect }),
          levelNumber * 31 + idx
        )
      })),
      ...[2, 7, 12, 16].filter((i) => cleanScramble[i]).map((i, idx) =>
        buildPinyinScrambleFromClean(cleanScramble[i], cleanScramble, levelNumber * 37 + idx)
      ),
      makePinyinToHanzi(
        qas[0].answerHanzi, qas[0].answerPinyin, qas[0].answerMeaning,
        'Nhắn tin trả lời tình huống bằng bàn phím tiếng Trung:'
      )
    ]
  );

  const su6_3 = makeSubUnit(
    levelNumber, topicTitle, 6, ch6Title, '6.3',
    'Phản xạ đối đáp Micro (8 tình huống thực tế)', 'Chương 6 • 9 câu',
    'Đóng vai giao tiếp thật: nghe người Trung Quốc hỏi và bật miệng đáp lại không nhìn gợi ý.',
    40,
    [
      ...qas.map((qa) =>
        makeSpeakExercise(
          qa.answerHanzi, qa.answerPinyin, qa.answerMeaning, 'qaReflex',
          'Nghe câu hỏi bên dưới và tự bật miệng đáp lại:',
          {
            questionHanzi: qa.questionHanzi,
            questionPinyin: qa.questionPinyin,
            questionMeaning: qa.questionMeaning
          }
        )
      ),
      // Lặp 1 tình huống cốt lõi ở cuối ải dưới dạng đọc đuổi câu trả lời để nhớ phản xạ lâu dài
      makeSpeakExercise(
        qas[0].answerHanzi, qas[0].answerPinyin, qas[0].answerMeaning, 'shadow',
        'Chốt ải — Đọc lại thật tự tin câu phản xạ quan trọng nhất:'
      )
    ]
  );

  const chDefs: { num: 1 | 2 | 3 | 4 | 5 | 6; subs: LessonSubUnit[] }[] = [
    { num: 1, subs: [su1_1, su1_2, su1_3] },
    { num: 2, subs: [su2_1, su2_2, su2_3, su2_4] },
    { num: 3, subs: [su3_1, su3_2, su3_3, su3_4] },
    { num: 4, subs: [su4_1, su4_2, su4_3] },
    { num: 5, subs: [su5_1, su5_2, su5_3] },
    { num: 6, subs: [su6_1, su6_2, su6_3] }
  ];

  return chDefs.map(({ num, subs }) => {
    const tpl = CHAPTER_TEMPLATES[num];
    return {
      levelNumber,
      chapterNumber: num,
      title: tpl.title,
      difficultyLabel: tpl.difficultyLabel,
      badgeColor: tpl.badgeColor,
      description: tpl.description,
      xpReward: tpl.xpReward,
      subUnits: subs,
      lesson: subs[0].lesson
    };
  });
}

function buildPinyinScrambleFromClean(
  item: CleanScrambleItem,
  allCleanItems: CleanScrambleItem[],
  seed: number
): Exercise {
  return buildPinyinScrambleFromStrings(
    item.pinyin,
    item.meaning,
    item.hanzi,
    allCleanItems.map((x) => x.pinyin),
    seed
  );
}

export const ALL_LEVEL_CHAPTERS: Record<number, LessonChapter[]> = {
  0: createLevel0Chapters(),
  ...Object.fromEntries(
    ALL_TOPIC_BANKS.map((bank) => [bank.levelNumber, createChaptersFromTopic(bank)])
  )
};

/**
 * Tạo bài Ôn tập Tổng hợp cuối Ải (Level 0: 20 câu vỡ lòng, Level 1–28: 48 câu toàn diện)
 */
export function buildLevelReviewLesson(levelNumber: number): InteractiveLesson | null {
  if (levelNumber === 0) {
    const l0Subs = ALL_LEVEL_CHAPTERS[0]?.flatMap((c) => c.subUnits) || [];
    const exercises = l0Subs
      .flatMap((su) => su.lesson.exercises.slice(0, 2))
      .slice(0, 20)
      .map((ex, idx) => ({ ...ex, id: idx + 1 }));
    return {
      levelNumber: 0,
      levelTitle: 'Nhập môn: Pinyin, Bút thuận & Bộ thủ',
      chapterTitle: 'Ôn tập Tổng hợp Ải 0',
      difficultyLabel: 'Ôn tổng hợp • 20 câu',
      xpReward: 80,
      lessonKind: 'levelReview',
      description: 'Kiểm tra tổng hợp 4 thanh điệu, 8 nét viết, 12 bộ thủ và bộ chữ vỡ lòng trước khi chinh phục Ải 1.',
      exercises
    };
  }

  const bank = ALL_TOPIC_BANKS.find((b) => b.levelNumber === levelNumber);
  if (!bank) return null;

  const { topicTitle, words, sentences, qas } = bank;
  const cleanScramble = CLEAN_SCRAMBLE_BY_LEVEL[levelNumber] || [];

  // 1. Nhìn chữ Hán thuần chọn Pinyin (6 câu)
  const hanziToPinyinGroup: Exercise[] = [0, 3, 6, 9, 12, 15].map((i, idx) =>
    makeHanziToPinyinChoice(words[i], words, levelNumber * 13 + idx)
  );

  // 2. Nhìn chữ Hán chọn nghĩa (6 câu)
  const hanziToMeaningGroup: Exercise[] = [1, 4, 7, 10, 13, 16].map((i, idx) => ({
    id: 0,
    type: 'choice' as const,
    prompt: `Nhìn chữ Hán thuần "${words[i].hanzi}" và chọn nghĩa tiếng Việt đúng:`,
    targetHanzi: words[i].hanzi,
    audioText: words[i].hanzi,
    tips: words[i].tips,
    options: buildOptions(
      words[i], words, (x) => x.meaning,
      (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
      levelNumber * 17 + idx
    )
  }));

  // 3. Nghe bản xứ chọn chữ Hán (8 câu: 4 từ + 4 câu)
  const listenGroup: Exercise[] = [
    ...[2, 5, 11, 17].map((i, idx) => ({
      id: 0, type: 'listen' as const,
      prompt: 'Nghe phát âm và chọn đúng chữ Hán vừa nghe:',
      audioText: words[i].hanzi,
      options: buildOptions(
        words[i], words, (x) => x.hanzi,
        (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
        levelNumber * 19 + idx
      )
    })),
    ...[0, 4, 9, 13].map((i, idx) => ({
      id: 0, type: 'listen' as const,
      prompt: 'Nghe câu giao tiếp và chọn câu chữ Hán chuẩn:',
      audioText: sentences[i].hanzi,
      options: buildOptions(
        sentences[i], sentences, (x) => x.hanzi,
        (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
        levelNumber * 23 + idx
      )
    }))
  ];

  // 4. Điền từ còn thiếu có Loa (6 câu)
  const fillGroup: Exercise[] = [1, 5, 8, 12, 14, 16].map((i, idx) =>
    buildFillExercise(sentences[i], sentences, words, levelNumber * 29 + idx)
  );

  // 5. Ghép câu 100% chữ đã học từ cleanScramble (6 câu tăng dần Tier 1 -> 2 -> 3)
  const scrambleIndices = [1, 4, 7, 10, 13, 16];
  const scrambleGroup: Exercise[] = scrambleIndices
    .filter((i) => cleanScramble[i])
    .map((i, idx) =>
      idx < 2
        ? buildHanziTileScrambleFromClean(cleanScramble[i], cleanScramble, levelNumber * 31 + idx, 1)
        : buildPinyinScrambleFromClean(cleanScramble[i], cleanScramble, levelNumber * 37 + idx)
    );

  // 6. Tập viết Hán tự (2 câu) + Gõ Pinyin ra chữ Hán (4 câu)
  const writeAndTypeGroup: Exercise[] = [
    makeWriteExercise(words[2].hanzi, words[2].pinyin, words[2].hanViet, words[2].meaning),
    makeWriteExercise(words[14].hanzi, words[14].pinyin, words[14].hanViet, words[14].meaning),
    ...[8, 15].map((i) =>
      makePinyinToHanzi(
        words[i].hanzi, words[i].pinyin, words[i].meaning,
        'Ôn tổng hợp • Gõ Pinyin ra chữ Hán:'
      )
    ),
    ...[3, 11].map((i) =>
      makePinyinToHanzi(
        sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning,
        'Ôn tổng hợp • Nhắn tin Pinyin ra câu tiếng Trung:'
      )
    )
  ];

  // 7. Phản xạ tình huống Q&A (4 câu)
  const qaChoiceGroup: Exercise[] = [1, 2, 5, 6].map((i, idx) => ({
    id: 0, type: 'choice' as const,
    prompt: `Đối phương hỏi: "${qas[i].questionHanzi}" (${qas[i].questionMeaning}), bạn đáp thế nào?`,
    audioText: qas[i].questionHanzi,
    options: buildOptions(
      qas[i], qas, (x) => x.answerHanzi,
      (x, isCorrect, id) => ({ id, text: x.answerHanzi, subText: x.answerPinyin, isCorrect }),
      levelNumber * 41 + idx
    )
  }));

  // 8. Luyện nói Micro tổng hợp (6 câu: 2 hanziRead + 2 shadow + 2 qaReflex)
  const speakGroup: Exercise[] = [
    ...[3, 14].map((i) =>
      makeSpeakExercise(
        words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead',
        'Thử thách nhìn Chữ Hán thuần (ẩn Pinyin) và tự đọc to vào Micro:',
        { tips: words[i].tips }
      )
    ),
    ...[6, 15].map((i) =>
      makeSpeakExercise(
        sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning, 'shadow',
        `Đọc trôi chảy câu giao tiếp (${sentences[i].context}):`
      )
    ),
    ...[4, 7].map((i) =>
      makeSpeakExercise(
        qas[i].answerHanzi, qas[i].answerPinyin, qas[i].answerMeaning, 'qaReflex',
        'Phản xạ đối đáp tổng hợp — Nghe hỏi & tự bật miệng trả lời:',
        {
          questionHanzi: qas[i].questionHanzi,
          questionPinyin: qas[i].questionPinyin,
          questionMeaning: qas[i].questionMeaning
        }
      )
    )
  ];

  const buckets = [
    hanziToPinyinGroup,
    listenGroup,
    fillGroup,
    hanziToMeaningGroup,
    scrambleGroup,
    writeAndTypeGroup,
    qaChoiceGroup,
    speakGroup
  ];
  const interleaved: Exercise[] = [];
  const maxLen = Math.max(...buckets.map((b) => b.length));
  for (let round = 0; round < maxLen; round++) {
    for (const bucket of buckets) {
      if (round < bucket.length) {
        interleaved.push(bucket[round]);
      }
    }
  }

  return {
    levelNumber,
    levelTitle: topicTitle,
    chapterTitle: 'Ôn tập Tổng hợp Ải',
    difficultyLabel: 'Ôn tổng hợp • 48 câu',
    xpReward: 100,
    lessonKind: 'levelReview',
    description: `48 câu ôn tập toàn bộ từ vựng, tập viết, ghép câu chuẩn, gõ Pinyin và phản xạ Q&A của Ải ${levelNumber}: ${topicTitle}.`,
    exercises: numberExercises(interleaved)
  };
}
