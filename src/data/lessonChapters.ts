import { ALL_INTERACTIVE_LESSONS, Exercise, InteractiveLesson } from './lessonExercises';
import { CONVERSATION_LEVELS, DialogueTurn, LearningLevel } from './conversations';
import { HSK1_VOCAB, VocabWord } from './hsk1';
import { HSK2_VOCAB } from './hsk2';
import { HSK3_VOCAB } from './hsk3';

export interface LessonChapter {
  levelNumber: number;
  chapterNumber: 1 | 2 | 3 | 4;
  title: string;
  difficultyLabel: string;
  badgeColor: string;
  description: string;
  xpReward: number;
  lesson: InteractiveLesson;
}

const CHAPTER_TEMPLATES: Record<
  1 | 2 | 3 | 4,
  {
    title: string;
    difficultyLabel: string;
    badgeColor: string;
    description: string;
    xpReward: number;
  }
> = {
  1: {
    title: 'Khởi động & Từ mới',
    difficultyLabel: 'Cấp 1 • Cơ bản',
    badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    description: '25 bài tập làm quen chữ Hán, phát âm Pinyin, âm Hán-Việt và nhận diện từ cơ bản.',
    xpReward: 40
  },
  2: {
    title: 'Ghép câu & Mẫu câu',
    difficultyLabel: 'Cấp 2 • Trung bình',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    description: '25 bài tập sắp xếp trật tự từ, ghép thẻ Pinyin/Hanzi và phản xạ mẫu câu giao tiếp.',
    xpReward: 50
  },
  3: {
    title: 'Nghe hiểu & Hội thoại',
    difficultyLabel: 'Cấp 3 • Khá',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    description: '25 bài tập luyện tai nghe câu dài bản xứ và điền khuyết hội thoại thực tế.',
    xpReward: 60
  },
  4: {
    title: 'Thực chiến & Luyện nói',
    difficultyLabel: 'Cấp 4 • Tổng hợp',
    badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    description: '25 bài tập tổng hợp tình huống thực tế, dịch câu và thử thách nói qua Micro.',
    xpReward: 75
  }
};

const ALL_HSK: VocabWord[] = [...HSK1_VOCAB, ...HSK2_VOCAB, ...HSK3_VOCAB];
const CHAPTER_SIZE = 25;

// Build deduplicated 3 or 4 options with deterministic position rotation
function buildUniqueOptions<T>(
  correctItem: T,
  candidateDistractors: T[],
  getText: (item: T) => string,
  mapFn: (
    item: T,
    isCorrect: boolean,
    optId: string
  ) => { id: string; text: string; subText?: string; isCorrect: boolean },
  seed: number,
  totalOptions: 3 | 4 = 4
) {
  const seen = new Set<string>([getText(correctItem).trim()]);
  const uniqueDistractors: T[] = [];

  for (const d of candidateDistractors) {
    const key = getText(d).trim();
    if (key && !seen.has(key)) {
      seen.add(key);
      uniqueDistractors.push(d);
      if (uniqueDistractors.length === totalOptions - 1) break;
    }
  }

  // Fallback from global HSK pool if needed
  if (uniqueDistractors.length < totalOptions - 1) {
    // Still deterministic: fill whatever missing slots remain (callers always pass large pools)
    while (uniqueDistractors.length < totalOptions - 1 && candidateDistractors.length > 0) {
      uniqueDistractors.push(candidateDistractors[uniqueDistractors.length % candidateDistractors.length]);
    }
  }

  const ids = totalOptions === 3 ? ['a', 'b', 'c'] : ['a', 'b', 'c', 'd'];
  const correctPos = Math.abs(seed) % totalOptions;
  const result: { id: string; text: string; subText?: string; isCorrect: boolean }[] = [];
  let dIdx = 0;

  for (let i = 0; i < totalOptions; i++) {
    if (i === correctPos) {
      result.push(mapFn(correctItem, true, ids[i]));
    } else {
      result.push(mapFn(uniqueDistractors[dIdx % uniqueDistractors.length], false, ids[i]));
      dIdx++;
    }
  }

  return result;
}

function getLevelHskWords(levelNumber: number): VocabWord[] {
  // Always return a rich set of 8 topic-progressive HSK words for the level
  let sourcePool: VocabWord[];
  let start = 0;
  if (levelNumber <= 4) {
    sourcePool = HSK1_VOCAB;
    start = ((levelNumber - 1) * 4) % sourcePool.length;
  } else if (levelNumber <= 7) {
    sourcePool = [...HSK2_VOCAB, ...HSK1_VOCAB];
    start = ((levelNumber - 5) * 4) % HSK2_VOCAB.length;
  } else {
    sourcePool = [...HSK3_VOCAB, ...HSK2_VOCAB];
    start = ((levelNumber - 8) * 3) % HSK3_VOCAB.length;
  }

  const picked: VocabWord[] = [];
  for (let i = 0; i < 8; i++) {
    picked.push(sourcePool[(start + i) % sourcePool.length]);
  }
  return picked;
}

function getOtherHskWords(excludeIds: Set<number>, seed: number): VocabWord[] {
  const list = ALL_HSK.filter((w) => !excludeIds.has(w.id));
  const offset = Math.abs(seed * 7) % list.length;
  return [...list.slice(offset), ...list.slice(0, offset)];
}

function getOtherDialogueTurns(levelNumber: number, seed: number): DialogueTurn[] {
  const list = CONVERSATION_LEVELS.filter((l) => l.levelNumber !== levelNumber).flatMap(
    (l) => l.dialogue
  );
  const offset = Math.abs(seed * 5) % list.length;
  return [...list.slice(offset), ...list.slice(0, offset)];
}

function getShortWordsPool(levelNumber: number): { hanzi: string; pinyin: string; meaning: string }[] {
  const conv = CONVERSATION_LEVELS.find((l) => l.levelNumber === levelNumber);
  const keyItems = conv ? conv.keyVocab : [];
  const hskItems = getLevelHskWords(levelNumber).map((w) => ({
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning
  }));
  const otherHsk = ALL_HSK.map((w) => ({
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning
  }));
  return [...keyItems, ...hskItems, ...otherHsk];
}

function buildFillFromSentence(
  sentence: string,
  targetWord: string,
  targetPinyin: string,
  context: string,
  speaker: string,
  shortDistractors: { hanzi: string; pinyin: string; meaning: string }[],
  seed: number
): Exercise | null {
  const idx = sentence.indexOf(targetWord);
  if (idx === -1 || targetWord.length > 4) return null;

  const blankPrefix = sentence.slice(0, idx);
  const blankSuffix = sentence.slice(idx + targetWord.length);

  return {
    id: 0,
    type: 'fill',
    prompt: `Điền từ thích hợp vào chỗ trống (${targetPinyin}):`,
    dialogueContext: context,
    dialogueSpeaker: speaker,
    blankPrefix,
    blankSuffix,
    audioText: sentence,
    options: buildUniqueOptions(
      { hanzi: targetWord, pinyin: targetPinyin, meaning: '' },
      shortDistractors.filter((d) => d.hanzi.length <= 4),
      (x) => x.hanzi,
      (x, isCorrect, id) => ({
        id,
        text: x.hanzi,
        subText: x.pinyin,
        isCorrect
      }),
      seed,
      3
    )
  };
}

function buildPinyinScramble(
  pinyinSentence: string,
  vietnamese: string,
  audioText: string,
  seed: number
): Exercise | null {
  const tokens = pinyinSentence
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length < 2 || tokens.length > 6) return null;

  const extraTokens = ['wǒ', 'nǐ', 'hěn', 'shì', 'ma', 'ne', 'zài', 'hǎo', 'bù', 'yě'];
  const distractors: string[] = [];
  for (let i = 0; i < extraTokens.length && distractors.length < 2; i++) {
    const candidate = extraTokens[(seed + i * 3) % extraTokens.length];
    if (!tokens.some((t) => t.toLowerCase() === candidate.toLowerCase())) {
      distractors.push(candidate);
    }
  }

  const allTokens = [...tokens, ...distractors];
  // Deterministic scramble order
  const scrambled = [...allTokens].sort((a, b) => {
    const ha = (a.charCodeAt(0) * 17 + seed) % 31;
    const hb = (b.charCodeAt(0) * 17 + seed) % 31;
    return ha - hb;
  });

  return {
    id: 0,
    type: 'scramble',
    prompt: `Ghép thứ tự âm Pinyin chuẩn cho câu:`,
    targetVietnamese: vietnamese,
    correctOrder: tokens,
    scrambleWords: scrambled,
    audioText
  };
}

function buildHanziWordScramble(
  hanziWord: string,
  meaning: string,
  audioText: string,
  seed: number
): Exercise | null {
  const chars = hanziWord.split('').filter((c) => /[\u4e00-\u9fa5]/.test(c));
  if (chars.length < 2 || chars.length > 4) return null;

  const fillerChars = ['的', '很', '吗', '我', '你', '好', '在', '去', '有', '不', '了', '是'];
  const distractors: string[] = [];
  for (let i = 0; i < fillerChars.length && distractors.length < 2; i++) {
    const ch = fillerChars[(seed + i * 5) % fillerChars.length];
    if (!chars.includes(ch)) {
      distractors.push(ch);
    }
  }

  const all = [...chars, ...distractors];
  const scrambled = [...all].sort((a, b) => ((a.charCodeAt(0) + seed) % 19) - ((b.charCodeAt(0) + seed) % 19));

  return {
    id: 0,
    type: 'scramble',
    prompt: `Ghép các chữ Hán thành từ mang nghĩa: "${meaning}"`,
    targetVietnamese: meaning,
    correctOrder: chars,
    scrambleWords: scrambled,
    audioText
  };
}

function pickFixed25(candidates: Exercise[], fallbacks: Exercise[]): Exercise[] {
  const result: Exercise[] = [];
  const usedPrompts = new Set<string>();

  const tryPush = (ex: Exercise) => {
    if (result.length >= CHAPTER_SIZE) return;
    const key = `${ex.type}::${ex.prompt}::${ex.targetHanzi || ''}::${ex.audioText || ''}`;
    if (!usedPrompts.has(key)) {
      usedPrompts.add(key);
      result.push({ ...ex, id: result.length + 1 });
    }
  };

  for (const c of candidates) tryPush(c);
  for (const f of fallbacks) tryPush(f);

  return result.slice(0, CHAPTER_SIZE).map((ex, i) => ({ ...ex, id: i + 1 }));
}

function createChaptersForLevel(levelNumber: number): LessonChapter[] {
  const baseLesson = ALL_INTERACTIVE_LESSONS[levelNumber] || ALL_INTERACTIVE_LESSONS[1];
  const conv: LearningLevel =
    CONVERSATION_LEVELS.find((l) => l.levelNumber === levelNumber) || CONVERSATION_LEVELS[0];

  const raw = baseLesson.exercises;
  const rawIntros = raw.filter((e) => e.type === 'intro');
  const rawChoices = raw.filter((e) => e.type === 'choice');
  const rawScrambles = raw.filter((e) => e.type === 'scramble');
  const rawListens = raw.filter((e) => e.type === 'listen');
  const rawFills = raw.filter((e) => e.type === 'fill');
  const rawSpeak = raw.find((e) => e.type === 'speak');

  const levelHsk = getLevelHskWords(levelNumber);
  const levelHskIds = new Set(levelHsk.map((w) => w.id));
  const otherHsk = getOtherHskWords(levelHskIds, levelNumber);
  const otherTurns = getOtherDialogueTurns(levelNumber, levelNumber);
  const shortPool = getShortWordsPool(levelNumber);

  // Clean single-term intros (exclude compound "A / B")
  const cleanIntroWords = rawIntros
    .filter((i) => i.targetHanzi && !i.targetHanzi.includes('/') && i.targetVietnamese)
    .map((i) => ({
      hanzi: i.targetHanzi!,
      pinyin: i.targetPinyin || '',
      hanViet: i.hanViet || '',
      meaning: i.targetVietnamese!
    }));

  const topicWords = [
    ...conv.keyVocab.map((k) => ({ ...k, hanViet: '' })),
    ...cleanIntroWords
  ];

  // =========================================================================
  // CHƯƠNG 1 (CẤP 1 • CƠ BẢN): KHỞI ĐỘNG & TỪ VỰNG NỀN TẢNG (25 CÂU)
  // =========================================================================
  const ch1Pool: Exercise[] = [];
  // Interleave curated intros with curated foundational choices & listens
  const maxMix = Math.max(rawIntros.length, rawChoices.length);
  for (let i = 0; i < maxMix; i++) {
    if (rawIntros[i]) ch1Pool.push(rawIntros[i]);
    if (rawChoices[i]) ch1Pool.push(rawChoices[i]);
  }
  rawListens.slice(0, 1).forEach((l) => ch1Pool.push(l));

  // Add HSK intro + word recognition + Hán-Việt + audio word recognition
  levelHsk.forEach((w, idx) => {
    ch1Pool.push({
      id: 0,
      type: 'intro',
      prompt: `Từ vựng ${w.level}: ${w.category}`,
      targetHanzi: w.hanzi,
      targetPinyin: w.pinyin,
      hanViet: w.hanViet,
      targetVietnamese: w.meaning,
      audioText: w.hanzi,
      tips: w.tips || w.radical || `Ví dụ: ${w.exampleHanzi} (${w.exampleMeaning})`
    });

    ch1Pool.push({
      id: 0,
      type: 'choice',
      prompt: `Từ "${w.hanzi}" (${w.pinyin}) mang nghĩa tiếng Việt nào?`,
      targetHanzi: w.hanzi,
      audioText: w.hanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx * 3),
        (x) => x.meaning,
        (x, isCorrect, id) => ({
          id,
          text: x.meaning,
          subText: `Hán Việt: ${x.hanViet}`,
          isCorrect
        }),
        levelNumber + idx
      )
    });

    ch1Pool.push({
      id: 0,
      type: 'listen',
      prompt: `Nghe phát âm và chọn chữ Hán đúng (${w.meaning}):`,
      audioText: w.hanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx * 2 + 5),
        (x) => x.hanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.hanzi,
          subText: x.pinyin,
          isCorrect
        }),
        levelNumber * 2 + idx
      )
    });

    ch1Pool.push({
      id: 0,
      type: 'choice',
      prompt: `Âm Hán-Việt của chữ "${w.hanzi}" là gì?`,
      targetHanzi: w.hanzi,
      audioText: w.hanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx * 4 + 2),
        (x) => x.hanViet,
        (x, isCorrect, id) => ({
          id,
          text: x.hanViet,
          isCorrect
        }),
        levelNumber + idx * 3
      )
    });
  });

  // KeyVocab recognition fallback for Ch1
  const ch1Fallbacks: Exercise[] = conv.keyVocab.map((kv, idx) => ({
    id: 0,
    type: 'choice',
    prompt: `Trong chủ đề "${conv.title}", từ "${kv.hanzi}" nghĩa là gì?`,
    targetHanzi: kv.hanzi,
    audioText: kv.hanzi,
    options: buildUniqueOptions<{ meaning: string }>(
      { meaning: kv.meaning },
      otherHsk.slice(idx * 3),
      (x) => x.meaning,
      (x, isCorrect, id) => ({
        id,
        text: x.meaning,
        isCorrect
      }),
      levelNumber + idx
    )
  }));

  const ch1Exercises = pickFixed25(ch1Pool, ch1Fallbacks);

  // =========================================================================
  // CHƯƠNG 2 (CẤP 2 • TRUNG BÌNH): GHÉP CÂU & MẪU CÂU GIAO TIẾP (25 CÂU)
  // =========================================================================
  const ch2Pool: Exercise[] = [...rawScrambles];

  // Add short Hanzi word scrambles from keyVocab & levelHsk
  topicWords.forEach((tw, idx) => {
    const sc = buildHanziWordScramble(tw.hanzi, tw.meaning, tw.hanzi, levelNumber * 10 + idx);
    if (sc) ch2Pool.push(sc);
  });

  // Add Pinyin word-order scrambles from dialogue turns & HSK examples
  conv.dialogue.forEach((turn, idx) => {
    const pSc = buildPinyinScramble(turn.pinyin, turn.vietnamese, turn.hanzi, levelNumber + idx * 7);
    if (pSc) ch2Pool.push(pSc);
  });

  levelHsk.forEach((w, idx) => {
    const wSc = buildHanziWordScramble(w.hanzi, w.meaning, w.hanzi, levelNumber + idx * 11);
    if (wSc) ch2Pool.push(wSc);

    const exSc = buildPinyinScramble(
      w.examplePinyin,
      w.exampleMeaning,
      w.exampleHanzi,
      levelNumber + idx * 13
    );
    if (exSc) ch2Pool.push(exSc);
  });

  // Add Hán -> Việt pattern choices from dialogue turns and HSK examples
  conv.dialogue.forEach((turn, idx) => {
    ch2Pool.push({
      id: 0,
      type: 'choice',
      prompt: `Câu mẫu "${turn.hanzi}" (${turn.pinyin}) có nghĩa là gì?`,
      audioText: turn.hanzi,
      options: buildUniqueOptions(
        turn,
        otherTurns.slice(idx * 3),
        (t) => t.vietnamese,
        (t, isCorrect, id) => ({
          id,
          text: t.vietnamese,
          isCorrect
        }),
        levelNumber + idx
      )
    });
  });

  levelHsk.forEach((w, idx) => {
    ch2Pool.push({
      id: 0,
      type: 'choice',
      prompt: `Mẫu câu "${w.exampleHanzi}" (${w.examplePinyin}) nghĩa là gì?`,
      audioText: w.exampleHanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx * 3 + 1),
        (x) => x.exampleMeaning,
        (x, isCorrect, id) => ({
          id,
          text: x.exampleMeaning,
          isCorrect
        }),
        levelNumber + idx * 2
      )
    });
  });

  const ch2Fallbacks: Exercise[] = [
    ...rawChoices,
    ...otherHsk.slice(0, 10).map((w, idx) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Chọn câu tiếng Trung đúng cho nghĩa: "${w.exampleMeaning}"`,
      audioText: w.exampleHanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx + 12),
        (x) => x.exampleHanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.exampleHanzi,
          subText: x.examplePinyin,
          isCorrect
        }),
        levelNumber + idx
      )
    }))
  ];

  const ch2Exercises = pickFixed25(ch2Pool, ch2Fallbacks);

  // =========================================================================
  // CHƯƠNG 3 (CẤP 3 • KHÁ): NGHE HIỂU & ĐIỀN KHUYẾT HỘI THOẠI (25 CÂU)
  // =========================================================================
  const ch3Pool: Exercise[] = [...rawListens, ...rawFills];

  // Dialogue listening (all turns in this level)
  conv.dialogue.forEach((turn, idx) => {
    ch3Pool.push({
      id: 0,
      type: 'listen',
      prompt: `Nghe câu hội thoại và chọn nghĩa tiếng Việt chuẩn:`,
      audioText: turn.hanzi,
      options: buildUniqueOptions(
        turn,
        otherTurns.slice(idx * 3 + 2),
        (t) => t.vietnamese,
        (t, isCorrect, id) => ({
          id,
          text: t.vietnamese,
          isCorrect
        }),
        levelNumber + idx * 3
      )
    });
  });

  // Dialogue fill-in-the-blank using keyVocab / cleanIntroWords / short HSK words found inside dialogue
  conv.dialogue.forEach((turn, idx) => {
    const matchWord = shortPool.find(
      (sw) => sw.hanzi.length >= 1 && sw.hanzi.length <= 4 && turn.hanzi.includes(sw.hanzi)
    );
    if (matchWord) {
      const fillEx = buildFillFromSentence(
        turn.hanzi,
        matchWord.hanzi,
        matchWord.pinyin,
        `Hội thoại "${conv.title}": ${turn.vietnamese}`,
        `${turn.speakerName}:`,
        shortPool,
        levelNumber + idx
      );
      if (fillEx) ch3Pool.push(fillEx);
    }
  });

  // HSK example sentence listening & fill-in
  levelHsk.forEach((w, idx) => {
    ch3Pool.push({
      id: 0,
      type: 'listen',
      prompt: `Nghe câu ví dụ sau và chọn nghĩa tiếng Việt đúng:`,
      audioText: w.exampleHanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx * 3 + 4),
        (x) => x.exampleMeaning,
        (x, isCorrect, id) => ({
          id,
          text: x.exampleMeaning,
          isCorrect
        }),
        levelNumber + idx * 5
      )
    });

    const fillHsk = buildFillFromSentence(
      w.exampleHanzi,
      w.hanzi,
      w.pinyin,
      `Điền từ còn thiếu để hoàn thành nghĩa: "${w.exampleMeaning}"`,
      '',
      shortPool,
      levelNumber + idx * 7
    );
    if (fillHsk) ch3Pool.push(fillHsk);
  });

  // Listen to topic key words & pick meaning
  topicWords.forEach((tw, idx) => {
    ch3Pool.push({
      id: 0,
      type: 'listen',
      prompt: `Nghe phát âm cụm từ và chọn nghĩa tiếng Việt:`,
      audioText: tw.hanzi,
      options: buildUniqueOptions(
        tw,
        otherHsk.slice(idx * 2 + 1),
        (x) => x.meaning,
        (x, isCorrect, id) => ({
          id,
          text: x.meaning,
          isCorrect
        }),
        levelNumber + idx * 4
      )
    });
  });

  // Fallback extra listening from other HSK sentences & words
  const ch3Fallbacks: Exercise[] = otherHsk.slice(0, 15).map((w, idx) => ({
    id: 0,
    type: 'listen',
    prompt: `Nghe mở rộng (${w.level}): Chọn nghĩa đúng cho câu vừa nghe:`,
    audioText: w.exampleHanzi,
    options: buildUniqueOptions(
      w,
      ALL_HSK.filter((x) => x.id !== w.id).slice(idx),
      (x) => x.exampleMeaning,
      (x, isCorrect, id) => ({
        id,
        text: x.exampleMeaning,
        isCorrect
      }),
      levelNumber + idx
    )
  }));

  const ch3Exercises = pickFixed25(ch3Pool, ch3Fallbacks);

  // =========================================================================
  // CHƯƠNG 4 (CẤP 4 • TỔNG HỢP): THỰC CHIẾN & LUYỆN NÓI (25 CÂU)
  // =========================================================================
  const ch4Pool: Exercise[] = [];

  // 1. Situational response (Speaker A -> pick Speaker B reply)
  for (let i = 0; i < conv.dialogue.length - 1; i++) {
    const curr = conv.dialogue[i];
    const next = conv.dialogue[i + 1];
    if (curr.speaker === 'A' && next.speaker === 'B') {
      ch4Pool.push({
        id: 0,
        type: 'choice',
        prompt: `Thực chiến: Khi đối phương nói "${curr.hanzi}" (${curr.vietnamese}), bạn đáp lại thế nào?`,
        audioText: curr.hanzi,
        options: buildUniqueOptions(
          next,
          otherTurns.slice(i * 4),
          (t) => t.hanzi,
          (t, isCorrect, id) => ({
            id,
            text: t.hanzi,
            subText: t.pinyin,
            isCorrect
          }),
          levelNumber + i * 2
        )
      });
    }
  }

  // 2. Việt -> Hán full sentence translation choices (Dialogue + HSK)
  conv.dialogue.forEach((turn, idx) => {
    ch4Pool.push({
      id: 0,
      type: 'choice',
      prompt: `Dịch sang tiếng Trung câu sau: "${turn.vietnamese}"`,
      audioText: turn.hanzi,
      options: buildUniqueOptions(
        turn,
        otherTurns.slice(idx * 3 + 6),
        (t) => t.hanzi,
        (t, isCorrect, id) => ({
          id,
          text: t.hanzi,
          subText: t.pinyin,
          isCorrect
        }),
        levelNumber + idx * 6
      )
    });
  });

  levelHsk.forEach((w, idx) => {
    ch4Pool.push({
      id: 0,
      type: 'choice',
      prompt: `Chọn câu tiếng Trung đúng cho: "${w.exampleMeaning}"`,
      audioText: w.exampleHanzi,
      options: buildUniqueOptions(
        w,
        otherHsk.slice(idx * 3 + 7),
        (x) => x.exampleHanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.exampleHanzi,
          subText: x.examplePinyin,
          isCorrect
        }),
        levelNumber + idx * 3
      )
    });
  });

  // 3. Hard scramble & fill review from baseLesson
  rawScrambles.slice(-3).forEach((s) =>
    ch4Pool.push({
      ...s,
      prompt: `[Tổng hợp] ${s.prompt}`
    })
  );
  rawFills.forEach((f) =>
    ch4Pool.push({
      ...f,
      prompt: `[Tổng hợp] ${f.prompt}`
    })
  );

  // 4. Listening comprehension check from dialogue turns (pick Chinese text heard)
  conv.dialogue.forEach((turn, idx) => {
    ch4Pool.push({
      id: 0,
      type: 'listen',
      prompt: `Nghe kỹ và chọn đúng câu chữ Hán vừa phát:`,
      audioText: turn.hanzi,
      options: buildUniqueOptions(
        turn,
        otherTurns.slice(idx * 4 + 3),
        (t) => t.hanzi,
        (t, isCorrect, id) => ({
          id,
          text: t.hanzi,
          subText: t.pinyin,
          isCorrect
        }),
        levelNumber + idx * 5
      )
    });
  });

  // 5. Multiple speaking challenges (2 keyVocab + user dialogue turns + capstone speak)
  const speakCandidates: Exercise[] = [];
  conv.keyVocab.slice(0, 2).forEach((kv) => {
    speakCandidates.push({
      id: 0,
      type: 'speak',
      prompt: `Luyện phát âm cụm từ khóa (${conv.title}):`,
      targetHanzi: kv.hanzi,
      targetPinyin: kv.pinyin,
      targetVietnamese: kv.meaning,
      audioText: kv.hanzi
    });
  });

  conv.dialogue
    .filter((d) => d.speaker === 'B')
    .slice(0, 2)
    .forEach((turn) => {
      speakCandidates.push({
        id: 0,
        type: 'speak',
        prompt: `Thực hành nói câu giao tiếp của bạn:`,
        targetHanzi: turn.hanzi,
        targetPinyin: turn.pinyin,
        targetVietnamese: turn.vietnamese,
        audioText: turn.hanzi
      });
    });

  if (rawSpeak) {
    speakCandidates.push(rawSpeak);
  }

  // Reserve last slots of Ch4 for speak challenges so Chương 4 ends with strong speaking mastery
  const nonSpeakQuota = CHAPTER_SIZE - speakCandidates.length;
  const ch4Fallbacks: Exercise[] = otherHsk.slice(0, 15).map((w, idx) => ({
    id: 0,
    type: 'choice' as const,
    prompt: `[Mở rộng ${w.level}] Câu nào mang nghĩa "${w.exampleMeaning}"?`,
    audioText: w.exampleHanzi,
    options: buildUniqueOptions(
      w,
      ALL_HSK.filter((x) => x.id !== w.id).slice(idx),
      (x) => x.exampleHanzi,
      (x, isCorrect, id) => ({
        id,
        text: x.exampleHanzi,
        subText: x.examplePinyin,
        isCorrect
      }),
      levelNumber + idx
    )
  }));

  const nonSpeakBuilt: Exercise[] = [];
  const usedCh4 = new Set<string>();
  for (const item of [...ch4Pool, ...ch4Fallbacks]) {
    if (nonSpeakBuilt.length >= nonSpeakQuota) break;
    const key = `${item.type}::${item.prompt}::${item.audioText || ''}`;
    if (!usedCh4.has(key)) {
      usedCh4.add(key);
      nonSpeakBuilt.push(item);
    }
  }

  const ch4Exercises = [...nonSpeakBuilt, ...speakCandidates]
    .slice(0, CHAPTER_SIZE)
    .map((ex, i) => ({ ...ex, id: i + 1 }));

  const chapterBuckets: Record<1 | 2 | 3 | 4, Exercise[]> = {
    1: ch1Exercises,
    2: ch2Exercises,
    3: ch3Exercises,
    4: ch4Exercises
  };

  return ([1, 2, 3, 4] as const).map((chapterNum) => {
    const tpl = CHAPTER_TEMPLATES[chapterNum];
    const exercises = chapterBuckets[chapterNum];
    return {
      levelNumber,
      chapterNumber: chapterNum,
      title: tpl.title,
      difficultyLabel: tpl.difficultyLabel,
      badgeColor: tpl.badgeColor,
      description: tpl.description,
      xpReward: tpl.xpReward,
      lesson: {
        levelNumber,
        levelTitle: baseLesson.levelTitle,
        chapterNumber: chapterNum,
        chapterTitle: tpl.title,
        difficultyLabel: tpl.difficultyLabel,
        xpReward: tpl.xpReward,
        description: tpl.description,
        exercises
      }
    };
  });
}

export const ALL_LEVEL_CHAPTERS: Record<number, LessonChapter[]> = Object.fromEntries(
  Object.keys(ALL_INTERACTIVE_LESSONS).map((k) => {
    const levelNum = Number(k);
    return [levelNum, createChaptersForLevel(levelNum)];
  })
);
