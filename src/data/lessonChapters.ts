import { Exercise, InteractiveLesson } from './lessonExercises';
import { TopicBank, TopicSentence, TopicWord } from './topicBankTypes';
import { TOPIC_BANK_1_TO_5 } from './topicBank1to5';
import { TOPIC_BANK_6_TO_10 } from './topicBank6to10';
import { TOPIC_BANK_11_TO_17 } from './topicBank11to17';
import { TOPIC_BANK_18_TO_24 } from './topicBank18to24';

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

export const ALL_TOPIC_BANKS: TopicBank[] = [
  ...TOPIC_BANK_1_TO_5,
  ...TOPIC_BANK_6_TO_10,
  ...TOPIC_BANK_11_TO_17,
  ...TOPIC_BANK_18_TO_24
];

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
    title: 'Khởi động, Từ mới & Tập nói',
    difficultyLabel: 'Cấp 1 • Cơ bản',
    badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    description: '48 câu theo chu trình 4 bước (12 câu nói Micro): Học từ → Tập nói → Chọn nghĩa → Gõ Pinyin ra chữ Hán.',
    xpReward: 65
  },
  2: {
    title: 'Ghép câu, Gõ Pinyin & Nói câu',
    difficultyLabel: 'Cấp 2 • Trung bình',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    description: '48 câu gồm 14 câu tập nói Micro: 6 từ mở rộng 4 bước + 8 mẫu câu ghép, gõ chữ Hán & đọc to.',
    xpReward: 75
  },
  3: {
    title: 'Nghe hiểu, Hội thoại & Đọc đuổi',
    difficultyLabel: 'Cấp 3 • Khá',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    description: '44 câu nghe bản xứ, điền khuyết, gõ chữ Hán & 10 câu tập nói Shadowing (tùy chọn ẩn Pinyin).',
    xpReward: 85
  },
  4: {
    title: 'Thực chiến & Phản xạ đối đáp',
    difficultyLabel: 'Cấp 4 • Tổng hợp',
    badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    description: '40 câu tổng hợp gồm 12 câu nói phản xạ: nghe đối phương hỏi → che chữ tự bật miệng trả lời Micro.',
    xpReward: 100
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

function makeSpeakExercise(
  hanzi: string,
  pinyin: string,
  meaning: string,
  speakMode: 'word' | 'sentence' | 'shadow' | 'qaReflex',
  prompt: string,
  extra?: { questionHanzi?: string; questionPinyin?: string; questionMeaning?: string }
): Exercise {
  return {
    id: 0,
    type: 'speak',
    speakMode,
    prompt,
    targetHanzi: hanzi,
    targetPinyin: pinyin,
    targetVietnamese: meaning,
    audioText: speakMode === 'qaReflex' && extra?.questionHanzi ? extra.questionHanzi : hanzi,
    questionHanzi: extra?.questionHanzi,
    questionPinyin: extra?.questionPinyin,
    questionMeaning: extra?.questionMeaning
  };
}

function createChaptersFromTopic(bank: TopicBank): LessonChapter[] {
  const { levelNumber, topicTitle, words, sentences, qas } = bank;
  const allSentencePinyins = sentences.map((s) => s.pinyin);

  // =========================================================================
  // CHƯƠNG 1 (CẤP 1 • CƠ BẢN): 12 TỪ x 4 BƯỚC = 48 CÂU (12 CÂU NÓI MICRO)
  // Học từ -> Tập nói phát âm -> Chọn nghĩa tiếng Việt -> Gõ Pinyin ra chữ Hán
  // =========================================================================
  const ch1Exercises: Exercise[] = (
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const
  )
    .flatMap((i) => [
      {
        id: 0,
        type: 'intro' as const,
        prompt: `Bước 1/4 • Học từ mới (${topicTitle}):`,
        targetHanzi: words[i].hanzi,
        targetPinyin: words[i].pinyin,
        hanViet: words[i].hanViet,
        targetVietnamese: words[i].meaning,
        audioText: words[i].hanzi,
        tips: words[i].tips
      },
      makeSpeakExercise(
        words[i].hanzi,
        words[i].pinyin,
        words[i].meaning,
        'word',
        'Bước 2/4 • Bấm Micro và tập nói chuẩn phát âm từ vừa học:'
      ),
      {
        id: 0,
        type: 'choice' as const,
        prompt: `Bước 3/4 • Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa tiếng Việt là gì?`,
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
      },
      makePinyinToHanzi(
        words[i].hanzi,
        words[i].pinyin,
        words[i].meaning,
        'Bước 4/4 • Dùng bàn phím tiếng Trung gõ Pinyin ra chữ Hán:'
      )
    ])
    .map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 2 (CẤP 2 • TRUNG BÌNH): 48 CÂU (14 CÂU NÓI MICRO)
  // 6 từ mở rộng x 4 bước (24 câu) + 8 mẫu câu x 3 bước có tập nói (24 câu)
  // =========================================================================
  const ch2Exercises: Exercise[] = [
    // 6 từ mở rộng (w[12..17]) x 4 bước = 24 câu (6 câu nói)
    ...([12, 13, 14, 15, 16, 17] as const).flatMap((i) => [
      {
        id: 0,
        type: 'intro' as const,
        prompt: `Bước 1/4 • Từ vựng mở rộng (${topicTitle}):`,
        targetHanzi: words[i].hanzi,
        targetPinyin: words[i].pinyin,
        hanViet: words[i].hanViet,
        targetVietnamese: words[i].meaning,
        audioText: words[i].hanzi,
        tips: words[i].tips
      },
      makeSpeakExercise(
        words[i].hanzi,
        words[i].pinyin,
        words[i].meaning,
        'word',
        'Bước 2/4 • Tập nói to từ mới vừa học:'
      ),
      {
        id: 0,
        type: 'choice' as const,
        prompt: `Bước 3/4 • Từ "${words[i].hanzi}" (${words[i].pinyin}) mang nghĩa tiếng Việt nào?`,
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
          levelNumber + i * 2
        )
      },
      makePinyinToHanzi(
        words[i].hanzi,
        words[i].pinyin,
        words[i].meaning,
        'Bước 4/4 • Dùng bàn phím tiếng Trung gõ Pinyin ra chữ Hán:'
      )
    ]),
    // Sentences 0..4: Ghép Pinyin -> Gõ chữ Hán -> Tập nói cả câu = 15 câu (5 câu nói)
    ...([0, 1, 2, 3, 4] as const).flatMap((i) => [
      buildPinyinScrambleFromStrings(
        sentences[i].pinyin,
        sentences[i].meaning,
        sentences[i].hanzi,
        allSentencePinyins,
        levelNumber * 7 + i
      ),
      makePinyinToHanzi(sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning),
      makeSpeakExercise(
        sentences[i].hanzi,
        sentences[i].pinyin,
        sentences[i].meaning,
        'sentence',
        'Tập nói trọn vẹn câu giao tiếp vừa ghép:'
      )
    ]),
    // Sentences 5..7: Chọn nghĩa -> Gõ chữ Hán -> Tập nói cả câu = 9 câu (3 câu nói)
    ...([5, 6, 7] as const).flatMap((i) => [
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
      makePinyinToHanzi(sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning),
      makeSpeakExercise(
        sentences[i].hanzi,
        sentences[i].pinyin,
        sentences[i].meaning,
        'sentence',
        'Đọc to trôi chảy câu giao tiếp này:'
      )
    ])
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 3 (CẤP 3 • KHÁ): 44 CÂU (10 CÂU NÓI SHADOWING HỘI THOẠI)
  // =========================================================================
  const ch3Exercises: Exercise[] = [
    // Sentences 9..17: Điền khuyết hội thoại -> Gõ Pinyin ra chữ Hán = 18 câu
    ...([9, 10, 11, 12, 13, 14, 15, 16, 17] as const).flatMap((i) => [
      buildFillExercise(sentences[i], sentences, words, levelNumber + i * 2),
      makePinyinToHanzi(sentences[i].hanzi, sentences[i].pinyin, sentences[i].meaning)
    ]),
    // 8 nghe hiểu câu giao tiếp -> Chọn nghĩa Việt s[0..7]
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
    // 6 nghe câu hỏi đối phương -> Chọn câu đáp qa[0..5]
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
    // Sentence 8: Chọn nghĩa -> Gõ Pinyin ra chữ Hán = 2 câu
    {
      id: 0,
      type: 'choice' as const,
      prompt: `Câu "${sentences[8].hanzi}" (${sentences[8].pinyin}) có nghĩa là gì?`,
      audioText: sentences[8].hanzi,
      options: buildOptions(
        sentences[8],
        sentences,
        (x) => x.meaning,
        (x, isCorrect, id) => ({
          id,
          text: x.meaning,
          isCorrect
        }),
        levelNumber + 8
      )
    },
    makePinyinToHanzi(sentences[8].hanzi, sentences[8].pinyin, sentences[8].meaning),
    // 10 câu Luyện nói Shadowing hội thoại (sentences[8..17]) — có nút ẩn/hiện Pinyin
    ...([8, 9, 10, 11, 12, 13, 14, 15, 16, 17] as const).map((i) =>
      makeSpeakExercise(
        sentences[i].hanzi,
        sentences[i].pinyin,
        sentences[i].meaning,
        'shadow',
        `Luyện nói đọc đuổi (${sentences[i].context}):`
      )
    )
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 4 (CẤP 4 • TỔNG HỢP): 40 CÂU (12 CÂU NÓI PHẢN XẠ ĐỐI ĐÁP)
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
    // qa[4..7]: Phản xạ tình huống -> Gõ Pinyin ra chữ Hán câu đáp = 8 câu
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
      makePinyinToHanzi(qas[i].answerHanzi, qas[i].answerPinyin, qas[i].answerMeaning)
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
    // 3 gõ Pinyin nhắn tin câu cốt lõi sentences[0..2]
    ...([0, 1, 2] as const).map((i) =>
      makePinyinToHanzi(
        sentences[i].hanzi,
        sentences[i].pinyin,
        sentences[i].meaning,
        'Ôn nhắn tin Pinyin câu giao tiếp cốt lõi:'
      )
    ),
    // 8 thử thách Luyện nói Phản xạ Đối đáp Q&A (đủ cả qa[0..7] — nghe hỏi, che đáp án tự trả lời!)
    ...([0, 1, 2, 3, 4, 5, 6, 7] as const).map((i) =>
      makeSpeakExercise(
        qas[i].answerHanzi,
        qas[i].answerPinyin,
        qas[i].answerMeaning,
        'qaReflex',
        'Phản xạ đối đáp thực tế — Nghe câu hỏi & tự bật miệng trả lời:',
        {
          questionHanzi: qas[i].questionHanzi,
          questionPinyin: qas[i].questionPinyin,
          questionMeaning: qas[i].questionMeaning
        }
      )
    ),
    // 4 câu Luyện nói chốt ải thực chiến (sentences[3..6])
    ...([3, 4, 5, 6] as const).map((i) =>
      makeSpeakExercise(
        sentences[i].hanzi,
        sentences[i].pinyin,
        sentences[i].meaning,
        'shadow',
        `Thử thách nói chốt ải (${sentences[i].context}):`
      )
    )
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
