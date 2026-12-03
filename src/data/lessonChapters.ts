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
    description: '25 bài tập làm quen từ vựng cốt lõi đúng chủ đề, phát âm Pinyin & âm Hán-Việt.',
    xpReward: 40
  },
  2: {
    title: 'Ghép câu & Mẫu câu',
    difficultyLabel: 'Cấp 2 • Trung bình',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    description: '25 bài tập mở rộng từ mới, sắp xếp trật tự chữ Hán/Pinyin & nhận diện mẫu câu.',
    xpReward: 50
  },
  3: {
    title: 'Nghe hiểu & Hội thoại',
    difficultyLabel: 'Cấp 3 • Khá',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    description: '25 bài tập luyện nghe câu giao tiếp thực tế và điền khuyết từ khóa hội thoại.',
    xpReward: 60
  },
  4: {
    title: 'Thực chiến & Luyện nói',
    difficultyLabel: 'Cấp 4 • Tổng hợp',
    badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    description: '25 bài tập phản xạ tình huống 2 chiều, dịch câu thực tế & luyện nói Micro.',
    xpReward: 75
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

function buildHanziScramble(word: TopicWord, distractorPool: TopicWord[], seed: number): Exercise {
  const chars = word.hanzi.split('').filter((c) => /[\u4e00-\u9fa5]/.test(c));
  const extraChars: string[] = [];
  for (const w of rotateList(distractorPool, seed)) {
    for (const c of w.hanzi.split('')) {
      if (/[\u4e00-\u9fa5]/.test(c) && !chars.includes(c) && !extraChars.includes(c)) {
        extraChars.push(c);
        if (extraChars.length >= 2) break;
      }
    }
    if (extraChars.length >= 2) break;
  }

  const combined = [...chars, ...extraChars];
  const scrambled = [...combined].sort(
    (a, b) => ((a.charCodeAt(0) * 13 + seed) % 29) - ((b.charCodeAt(0) * 13 + seed) % 29)
  );

  return {
    id: 0,
    type: 'scramble',
    prompt: `Ghép các chữ Hán thành từ đúng nghĩa: "${word.meaning}"`,
    targetVietnamese: word.meaning,
    correctOrder: chars,
    scrambleWords: scrambled,
    audioText: word.hanzi
  };
}

function buildPinyinScramble(
  sentence: TopicSentence,
  distractorPool: TopicSentence[],
  seed: number
): Exercise {
  const cleanPinyin = sentence.pinyin.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？]/g, '').trim();
  const tokens = cleanPinyin.split(/\s+/).filter(Boolean);

  // If > 7 tokens, pick the longest clause so chips fit cleanly on mobile and always >= 2 tokens
  let finalTokens = tokens;
  if (tokens.length > 7) {
    const clauses = sentence.pinyin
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
  for (const s of rotateList(distractorPool, seed)) {
    const candTokens = s.pinyin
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
    targetVietnamese: sentence.meaning,
    correctOrder: finalTokens,
    scrambleWords: scrambled,
    audioText: sentence.hanzi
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

  // Pool of short on-topic Hanzi choices (<= 4 chars)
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

function createChaptersFromTopic(bank: TopicBank): LessonChapter[] {
  const { levelNumber, topicTitle, words, sentences, qas } = bank;

  // Filter multi-character words (2..4 chars) for clean Hanzi scrambling
  const scrambleableWords = words.filter((w) => w.hanzi.length >= 2 && w.hanzi.length <= 4);

  // =========================================================================
  // CHƯƠNG 1 (CẤP 1 • CƠ BẢN): KHỞI ĐỘNG & TỪ VỰNG NỀN TẢNG (25 CÂU)
  // Budget: words[0] max 3, words[1..9] max 2, words[10..11] max 2
  // =========================================================================
  const ch1Exercises: Exercise[] = [
    // Intro words 0..4 interleaved with meaning choices 0..4
    ...([0, 1, 2, 3, 4] as const).flatMap((i) => [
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
      {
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
            subText: `Hán Việt: ${x.hanViet}`,
            isCorrect
          }),
          levelNumber + i
        )
      }
    ]),
    // Intro words 5..9 interleaved with listen word recognition 5..9
    ...([5, 6, 7, 8, 9] as const).flatMap((i) => [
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
      {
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
      }
    ]),
    // Intro words 10..11 (2) + Hán Việt choices for words[10], words[11], words[0] (3)
    {
      id: 0,
      type: 'intro' as const,
      prompt: `Học từ mới (${topicTitle}):`,
      targetHanzi: words[10].hanzi,
      targetPinyin: words[10].pinyin,
      hanViet: words[10].hanViet,
      targetVietnamese: words[10].meaning,
      audioText: words[10].hanzi,
      tips: words[10].tips
    },
    {
      id: 0,
      type: 'intro' as const,
      prompt: `Học từ mới (${topicTitle}):`,
      targetHanzi: words[11].hanzi,
      targetPinyin: words[11].pinyin,
      hanViet: words[11].hanViet,
      targetVietnamese: words[11].meaning,
      audioText: words[11].hanzi,
      tips: words[11].tips
    },
    ...([10, 11, 0] as const).map((i) => ({
      id: 0,
      type: 'choice' as const,
      prompt: `Âm Hán-Việt của từ "${words[i].hanzi}" (${words[i].meaning}) là gì?`,
      targetHanzi: words[i].hanzi,
      audioText: words[i].hanzi,
      options: buildOptions(
        words[i],
        words,
        (x) => x.hanViet,
        (x, isCorrect, id) => ({
          id,
          text: x.hanViet,
          isCorrect
        }),
        levelNumber * 3 + i
      )
    }))
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 2 (CẤP 2 • TRUNG BÌNH): GHÉP CÂU & MẪU CÂU (25 CÂU)
  // Budget: words[12..17] (intro + choice), 6 Hanzi scrambles, 5 Pinyin scrambles, 4 Sentence choices
  // =========================================================================
  const ch2WordScrambleTargets = scrambleableWords.slice(1, 7); // 6 distinct multi-char words
  const ch2Exercises: Exercise[] = [
    // Intro words 12..17 (6 questions)
    ...([12, 13, 14, 15, 16, 17] as const).map((i) => ({
      id: 0,
      type: 'intro' as const,
      prompt: `Từ vựng mở rộng (${topicTitle}):`,
      targetHanzi: words[i].hanzi,
      targetPinyin: words[i].pinyin,
      hanViet: words[i].hanViet,
      targetVietnamese: words[i].meaning,
      audioText: words[i].hanzi,
      tips: words[i].tips
    })),
    // Meaning -> Hanzi choice for words 12..15 (4 questions)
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
    // 6 Hanzi character scrambles
    ...ch2WordScrambleTargets.map((w, idx) =>
      buildHanziScramble(w, words, levelNumber * 5 + idx)
    ),
    // 5 Pinyin word-order scrambles from sentences[0..4]
    ...([0, 1, 2, 3, 4] as const).map((i) =>
      buildPinyinScramble(sentences[i], sentences, levelNumber * 7 + i)
    ),
    // 4 Sentence Hanzi -> Vietnamese choices from sentences[5..8]
    ...([5, 6, 7, 8] as const).map((i) => ({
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
    }))
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 3 (CẤP 3 • KHÁ): NGHE HIỂU & ĐIỀN KHUYẾT HỘI THOẠI (25 CÂU)
  // Budget: 9 listen (s[0..8]), 9 fill (s[9..17]), 4 listen Q&A (qa[0..3]), 3 listen words (w[12..14])
  // =========================================================================
  const ch3Exercises: Exercise[] = [
    // 9 Listening sentences s[0..8]
    ...([0, 1, 2, 3, 4, 5, 6, 7, 8] as const).map((i) => ({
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
    // 9 Dialogue Fill exercises s[9..17]
    ...([9, 10, 11, 12, 13, 14, 15, 16, 17] as const).map((i) =>
      buildFillExercise(sentences[i], sentences, words, levelNumber + i * 2)
    ),
    // 4 Q&A Listening exercises qa[0..3]
    ...([0, 1, 2, 3] as const).map((i) => ({
      id: 0,
      type: 'listen' as const,
      prompt: `Nghe câu hỏi (${qas[i].questionMeaning}) và chọn câu trả lời hợp lý nhất:`,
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
    // 3 Listening extended vocab w[12..14]
    ...([12, 13, 14] as const).map((i) => ({
      id: 0,
      type: 'listen' as const,
      prompt: 'Nghe phát âm cụm từ nâng cao và chọn nghĩa tiếng Việt:',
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
        levelNumber * 2 + i
      )
    }))
  ].map((ex, idx) => ({ ...ex, id: idx + 1 }));

  // =========================================================================
  // CHƯƠNG 4 (CẤP 4 • TỔNG HỢP): THỰC CHIẾN & LUYỆN NÓI (25 CÂU)
  // Budget: 6 Việt->Hán (s[9..14]), 4 Situational Q&A (qa[4..7]),
  //         4 Listen Hanzi (s[15..17], s[8]), 4 Fill (s[4..7]),
  //         2 Pinyin scramble (s[15..16]), 5 Speak (w[16..17], qa[5..7].answer)
  // =========================================================================
  const ch4Exercises: Exercise[] = [
    // 6 Việt -> Hán translation s[9..14]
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
    // 4 Situational Q&A qa[4..7]
    ...([4, 5, 6, 7] as const).map((i) => ({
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
    // 4 Listening sentence recognition s[15..17], s[8]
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
    // 4 Fill exercises s[4..7]
    ...([4, 5, 6, 7] as const).map((i) =>
      buildFillExercise(sentences[i], sentences, words, levelNumber * 4 + i)
    ),
    // 2 Pinyin scramble s[15..16]
    ...([15, 16] as const).map((i) =>
      buildPinyinScramble(sentences[i], sentences, levelNumber * 9 + i)
    ),
    // 5 Speaking mastery exercises: w[16], w[17], qa[5..7] answers
    {
      id: 0,
      type: 'speak' as const,
      prompt: `Luyện nói cụm từ khóa (${topicTitle}):`,
      targetHanzi: words[16].hanzi,
      targetPinyin: words[16].pinyin,
      targetVietnamese: words[16].meaning,
      audioText: words[16].hanzi
    },
    {
      id: 0,
      type: 'speak' as const,
      prompt: `Luyện nói cụm từ khóa (${topicTitle}):`,
      targetHanzi: words[17].hanzi,
      targetPinyin: words[17].pinyin,
      targetVietnamese: words[17].meaning,
      audioText: words[17].hanzi
    },
    ...([5, 6, 7] as const).map((i) => ({
      id: 0,
      type: 'speak' as const,
      prompt: `Thực hành nói câu giao tiếp phản xạ:`,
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
      description: `${tpl.description}`,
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
