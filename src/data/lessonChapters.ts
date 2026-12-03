import { Exercise, InteractiveLesson } from './lessonExercises';
import { TopicBank, TopicSentence, TopicWord } from './topicBankTypes';
import { TOPIC_BANK_1_TO_5 } from './topicBank1to5';
import { TOPIC_BANK_6_TO_10 } from './topicBank6to10';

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

const ALL_TOPIC_BANKS: TopicBank[] = [...TOPIC_BANK_1_TO_5, ...TOPIC_BANK_6_TO_10];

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
    description: '36 câu làm quen từ vựng, tự viết Pinyin ngay sau từ vừa học & nhận diện âm.',
    xpReward: 50
  },
  2: {
    title: 'Ghép câu & Mẫu câu',
    difficultyLabel: 'Cấp 2 • Trung bình',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    description: '34 câu mở rộng từ, ghép thẻ câu giao tiếp & thực hành tự viết Pinyin từng câu.',
    xpReward: 60
  },
  3: {
    title: 'Nghe hiểu & Hội thoại',
    difficultyLabel: 'Cấp 3 • Khá',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    description: '34 câu nghe hiểu bản xứ, điền khuyết hội thoại & gõ Pinyin câu vừa điền.',
    xpReward: 70
  },
  4: {
    title: 'Thực chiến & Luyện nói',
    difficultyLabel: 'Cấp 4 • Tổng hợp',
    badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    description: '30 câu phản xạ đối đáp, viết Pinyin câu trả lời, dịch câu & luyện nói Micro.',
    xpReward: 85
  }
};

function rotateList<T>(list: T[], offset: number): T[] {
  if (list.length === 0) return [];
  const start = ((offset % list.length) + list.length) % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

function buildOptions<T>(
  correctItem: T,
  pool: T[],
  getKey: (item: T) => string,
  mapFn: (
    item: T,
    isCorrect: boolean,
    optId: string
  ) => { id: string; text: string; subText?: string; isCorrect: boolean },
  seed: number,
  totalOptions: 3 | 4 = 4
) {
  const seen = new Set<string>([getKey(correctItem).trim()]);
  const distractors: T[] = [];

  for (const candidate of rotateList(pool, seed)) {
    const key = getKey(candidate).trim();
    if (key && !seen.has(key)) {
      seen.add(key);
      distractors.push(candidate);
      if (distractors.length === totalOptions - 1) break;
    }
  }

  const ids = totalOptions === 3 ? ['a', 'b', 'c'] : ['a', 'b', 'c', 'd'];
  const correctIdx = ((seed % totalOptions) + totalOptions) % totalOptions;
  const options: { id: string; text: string; subText?: string; isCorrect: boolean }[] = [];
  let dPtr = 0;

  for (let i = 0; i < totalOptions; i++) {
    if (i === correctIdx) {
      options.push(mapFn(correctItem, true, ids[i]));
    } else {
      options.push(mapFn(distractors[dPtr], false, ids[i]));
      dPtr++;
    }
  }

  return options;
}

function buildPinyinScrambleFromStrings(
  pinyin: string,
  meaning: string,
  hanzi: string,
  distractorPinyins: string[],
  seed: number
): Exercise {
  const cleanPinyin = pinyin.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？]/g, '').trim();
  const tokens = cleanPinyin.split(/\s+/).filter(Boolean);

  let finalTokens = tokens;
  if (tokens.length > 7) {
    const clauses = pinyin
      .split(/[,，.!！？?]/)
      .map((c) => c.trim().split(/\s+/).filter(Boolean))
      .filter((arr) => arr.length >= 2);
    if (clauses.length > 0) {
      finalTokens = clauses.sort((a, b) => b.length - a.length)[0].slice(0, 7);
    } else {
      finalTokens = tokens.slice(0, 7);
    }
  }

  const extraTokens: string[] = [];
  for (const dp of rotateList(distractorPinyins, seed)) {
    const candTokens = dp
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？]/g, '')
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
    prompt: 'Ghép thứ tự Pinyin hoàn chỉnh cho câu:',
    targetVietnamese: meaning,
    correctOrder: finalTokens,
    scrambleWords: scrambled,
    audioText: hanzi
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
    prompt: `Điền từ còn thiếu (${sentence.meaning}):`,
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

function makePinyinInput(hanzi: string, pinyin: string, meaning: string): Exercise {
  return {
    id: 0,
    type: 'pinyinInput',
    prompt: 'Nhìn chữ Hán ở trên và viết lại Pinyin:',
    targetHanzi: hanzi,
    targetPinyin: pinyin,
    targetVietnamese: meaning,
    audioText: hanzi
  };
}

function createChaptersFromTopic(bank: TopicBank): LessonChapter[] {
  const { levelNumber, topicTitle, words, sentences, qas } = bank;
  const allSentencePinyins = sentences.map((s) => s.pinyin);

  // =========================================================================
  // CHƯƠNG 1 (CẤP 1 • CƠ BẢN): HỌC TỪ MỚI -> VIẾT PINYIN NGAY SAU ĐÓ (36 CÂU)
  // Budget: w[0..11] x 3 (intro -> pinyinInput -> choice/listen)
  // =========================================================================
  const ch1Exercises: Exercise[] = [
    // Words 0..11: Học từ mới (câu trước) -> Viết Pinyin chữ đó (câu sau) = 24 câu
    ...([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const).flatMap((i) => [
      {
        id: 0,
        type: 'intro' as const,
        prompt: `Học từ mới (${topicTitle}):`,
        targetHanzi: words[i].hanzi,
        targetPinyin: words[i].pinyin,
        hanViet: words[i].hanViet,
        targetVietnamese: words[i].meaning,
        audioText: words[i].hanzi,
        tips: words[i].tips
      },
      makePinyinInput(words[i].hanzi, words[i].pinyin, words[i].meaning)
    ]),
    // 6 trắc nghiệm nghĩa từ w[0..5]
    ...([0, 1, 2, 3, 4, 5] as const).map((i) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa là gì?`,
      targetHanzi: words[i].hanzi,
      audioText: words[i].hanzi,
      options: buildOptions(
        words[i],
        words,
        (x) => x.meaning,
        (x, isCorrect, id) => ({
          id,
          text: x.meaning,
          isCorrect
        }),
        levelNumber + i
      )
    })),
    // 6 nghe phát âm chọn chữ Hán w[6..11]
    ...([6, 7, 8, 9, 10, 11] as const).map((i) => ({
      id: 0,
      type: 'listen' as const,
      prompt: `Nghe phát âm và chọn chữ Hán đúng (${words[i].meaning}):`,
      audioText: words[i].hanzi,
      options: buildOptions(
        words[i],
        words,
        (x) => x.hanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.hanzi,
          subText: x.pinyin,
          isCorrect
        }),
        levelNumber * 2 + i
      )
    }))
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 2 (CẤP 2 • TRUNG BÌNH): TỪ MỞ RỘNG & GHÉP CÂU -> VIẾT PINYIN (34 CÂU)
  // Budget: w[12..15] x3, w[16..17] x2, s[0..8] x2
  // =========================================================================
  const ch2Exercises: Exercise[] = [
    // Words 12..17: Học từ mới -> Viết Pinyin ngay sau = 12 câu
    ...([12, 13, 14, 15, 16, 17] as const).flatMap((i) => [
      {
        id: 0,
        type: 'intro' as const,
        prompt: `Từ vựng mở rộng (${topicTitle}):`,
        targetHanzi: words[i].hanzi,
        targetPinyin: words[i].pinyin,
        hanViet: words[i].hanViet,
        targetVietnamese: words[i].meaning,
        audioText: words[i].hanzi,
        tips: words[i].tips
      },
      makePinyinInput(words[i].hanzi, words[i].pinyin, words[i].meaning)
    ]),
    // 4 trắc nghiệm nghĩa -> chữ Hán w[12..15]
    ...([12, 13, 14, 15] as const).map((i) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Từ tiếng Trung nào mang nghĩa "${words[i].meaning}"?`,
      audioText: words[i].hanzi,
      options: buildOptions(
        words[i],
        words,
        (x) => x.hanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.hanzi,
          subText: x.pinyin,
          isCorrect
        }),
        levelNumber + i * 2
      )
    })),
    // Sentences 0..4: Ghép câu -> Viết Pinyin câu vừa ghép = 10 câu
    ...([0, 1, 2, 3, 4] as const).flatMap((i) => [
      buildPinyinScrambleFromStrings(
        sentences[i].pinyin,
        sentences[i].meaning,
        sentences[i].hanzi,
        allSentencePinyins,
        levelNumber * 7 + i
      ),
      makePinyinInput(sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning)
    ]),
    // Sentences 5..8: Đọc mẫu câu chọn nghĩa -> Viết Pinyin mẫu câu = 8 câu
    ...([5, 6, 7, 8] as const).flatMap((i) => [
      {
        id: 0,
        type: 'choice' as const,
        prompt: `Câu "${sentences[i].hanzi}" (${sentences[i].pinyin}) có nghĩa là gì?`,
        audioText: sentences[i].hanzi,
        options: buildOptions(
          sentences[i],
          sentences,
          (x) => x.meaning,
          (x, isCorrect, id) => ({
            id,
            text: x.meaning,
            isCorrect
          }),
          levelNumber + i * 3
        )
      },
      makePinyinInput(sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning)
    ])
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 3 (CẤP 3 • KHÁ): NGHE HIỂU & ĐIỀN KHUYẾT -> VIẾT PINYIN (34 CÂU)
  // Budget: s[9..17] x2, s[0..7] x3, qa[0..5] x1, w[16..17] x3
  // =========================================================================
  const ch3Exercises: Exercise[] = [
    // Sentences 9..17: Điền khuyết hội thoại -> Viết Pinyin câu hoàn chỉnh = 18 câu
    ...([9, 10, 11, 12, 13, 14, 15, 16, 17] as const).flatMap((i) => [
      buildFillExercise(sentences[i], sentences, words, levelNumber + i * 2),
      makePinyinInput(sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning)
    ]),
    // 8 nghe hiểu câu giao tiếp s[0..7]
    ...([0, 1, 2, 3, 4, 5, 6, 7] as const).map((i) => ({
      id: 0,
      type: 'listen' as const,
      prompt: 'Nghe câu giao tiếp và chọn nghĩa tiếng Việt chuẩn:',
      audioText: sentences[i].hanzi,
      options: buildOptions(
        sentences[i],
        sentences,
        (x) => x.meaning,
        (x, isCorrect, id) => ({
          id,
          text: x.meaning,
          isCorrect
        }),
        levelNumber * 3 + i
      )
    })),
    // 6 nghe câu hỏi đối phương -> chọn câu đáp qa[0..5]
    ...([0, 1, 2, 3, 4, 5] as const).map((i) => ({
      id: 0,
      type: 'listen' as const,
      prompt: `Nghe câu hỏi (${qas[i].questionMeaning}) và chọn câu trả lời hợp lý:`,
      audioText: qas[i].questionHanzi,
      options: buildOptions(
        qas[i],
        qas,
        (x) => x.answerHanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.answerHanzi,
          subText: `${x.answerPinyin} — ${x.answerMeaning}`,
          isCorrect
        }),
        levelNumber + i * 4
      )
    })),
    // 2 câu chọn cách đọc Pinyin đúng w[16..17]
    ...([16, 17] as const).map((i) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Cách đọc Pinyin đúng của từ "${words[i].hanzi}" (${words[i].meaning}) là gì?`,
      targetHanzi: words[i].hanzi,
      audioText: words[i].hanzi,
      options: buildOptions(
        words[i],
        words,
        (x) => x.pinyin,
        (x, isCorrect, id) => ({
          id,
          text: x.pinyin,
          isCorrect
        }),
        levelNumber * 2 + i
      )
    }))
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 4 (CẤP 4 • TỔNG HỢP): THỰC CHIẾN -> VIẾT PINYIN -> NÓI MICRO (30 CÂU)
  // Budget: s[9..14] x3, s[15..17] x3, s[8] x3, qa[0..7] max 3
  // =========================================================================
  const ch4Exercises: Exercise[] = [
    // 6 dịch Việt -> Hán s[9..14]
    ...([9, 10, 11, 12, 13, 14] as const).map((i) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Dịch sang tiếng Trung: "${sentences[i].meaning}"`,
      audioText: sentences[i].hanzi,
      options: buildOptions(
        sentences[i],
        sentences,
        (x) => x.hanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.hanzi,
          subText: x.pinyin,
          isCorrect
        }),
        levelNumber + i * 5
      )
    })),
    // 4 phản xạ Q&A qa[0..3]
    ...([0, 1, 2, 3] as const).map((i) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Đối phương hỏi: "${qas[i].questionHanzi}" (${qas[i].questionMeaning}), bạn đáp thế nào?`,
      audioText: qas[i].questionHanzi,
      options: buildOptions(
        qas[i],
        qas,
        (x) => x.answerHanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.answerHanzi,
          subText: x.answerPinyin,
          isCorrect
        }),
        levelNumber * 2 + i
      )
    })),
    // qa[4..7]: Phản xạ tình huống -> Ngay sau là Viết Pinyin câu đáp lại = 8 câu
    ...([4, 5, 6, 7] as const).flatMap((i) => [
      {
        id: 0,
        type: 'choice' as const,
        prompt: `Đối phương hỏi: "${qas[i].questionHanzi}" (${qas[i].questionMeaning}), bạn đáp thế nào?`,
        audioText: qas[i].questionHanzi,
        options: buildOptions(
          qas[i],
          qas,
          (x) => x.answerHanzi,
          (x, isCorrect, id) => ({
            id,
            text: x.answerHanzi,
            subText: x.answerPinyin,
            isCorrect
          }),
          levelNumber * 3 + i
        )
      },
      makePinyinInput(qas[i].answerHanzi, qas[i].answerPinyin, qas[i].answerMeaning)
    ]),
    // 4 nghe chọn mặt chữ Hán chuẩn s[15..17], s[8]
    ...([15, 16, 17, 8] as const).map((i) => ({
      id: 0,
      type: 'listen' as const,
      prompt: 'Nghe kỹ và chọn đúng câu chữ Hán vừa phát:',
      audioText: sentences[i].hanzi,
      options: buildOptions(
        sentences[i],
        sentences,
        (x) => x.hanzi,
        (x, isCorrect, id) => ({
          id,
          text: x.hanzi,
          subText: x.pinyin,
          isCorrect
        }),
        levelNumber + i * 3
      )
    })),
    // 3 ghép Pinyin câu trả lời qa[1..3].answer
    ...([1, 2, 3] as const).map((i) =>
      buildPinyinScrambleFromStrings(
        qas[i].answerPinyin,
        qas[i].answerMeaning,
        qas[i].answerHanzi,
        allSentencePinyins,
        levelNumber * 9 + i
      )
    ),
    // 5 thử thách luyện nói Micro thực chiến (qa[0..2], qa[6..7] answers)
    ...([0, 1, 2, 6, 7] as const).map((i) => ({
      id: 0,
      type: 'speak' as const,
      prompt: 'Thực hành nói câu giao tiếp phản xạ:',
      targetHanzi: qas[i].answerHanzi,
      targetPinyin: qas[i].answerPinyin,
      targetVietnamese: qas[i].answerMeaning,
      audioText: qas[i].answerHanzi
    }))
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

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
        levelTitle: topicTitle,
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
  ALL_TOPIC_BANKS.map((bank) => [bank.levelNumber, createChaptersFromTopic(bank)])
);
