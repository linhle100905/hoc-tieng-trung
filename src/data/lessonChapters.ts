import { ALL_INTERACTIVE_LESSONS, Exercise, InteractiveLesson } from './lessonExercises';
import { CONVERSATION_LEVELS, DialogueTurn, LearningLevel } from './conversations';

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
    description: 'Làm quen mặt chữ Hán, phát âm Pinyin, nghĩa Hán-Việt và nhận diện từ cơ bản.',
    xpReward: 20
  },
  2: {
    title: 'Ghép câu & Mẫu câu',
    difficultyLabel: 'Cấp 2 • Trung bình',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    description: 'Rèn cấu trúc ngữ pháp qua ghép thẻ chữ và phản xạ câu giao tiếp.',
    xpReward: 25
  },
  3: {
    title: 'Nghe hiểu & Hội thoại',
    difficultyLabel: 'Cấp 3 • Khá',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    description: 'Luyện tai nghe người bản xứ nói cả câu và điền từ còn thiếu trong hội thoại.',
    xpReward: 30
  },
  4: {
    title: 'Thực chiến & Luyện nói',
    difficultyLabel: 'Cấp 4 • Tổng hợp',
    badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    description: 'Tổng hợp tình huống thực tế và thử thách phát âm Micro cuối ải.',
    xpReward: 35
  }
};

// Rotate correct answer position deterministically so it varies across a/b/c/d
function buildOptions<T>(
  correctItem: T,
  distractors: T[],
  mapFn: (item: T, isCorrect: boolean, optId: string) => { id: string; text: string; subText?: string; isCorrect: boolean },
  seed: number
) {
  const ids = ['a', 'b', 'c', 'd'];
  const correctPos = Math.abs(seed) % 4;
  const result: { id: string; text: string; subText?: string; isCorrect: boolean }[] = [];
  let dIdx = 0;

  for (let i = 0; i < 4; i++) {
    if (i === correctPos) {
      result.push(mapFn(correctItem, true, ids[i]));
    } else {
      const dist = distractors[dIdx % distractors.length];
      dIdx++;
      result.push(mapFn(dist, false, ids[i]));
    }
  }
  return result;
}

function getOtherLevelDialogueTurns(levelNumber: number): DialogueTurn[] {
  return CONVERSATION_LEVELS.filter((l) => l.levelNumber !== levelNumber).flatMap((l) => l.dialogue);
}

function getOtherLevelKeyVocab(levelNumber: number) {
  return CONVERSATION_LEVELS.filter((l) => l.levelNumber !== levelNumber).flatMap((l) => l.keyVocab);
}

function reindexExercises(items: Exercise[]): Exercise[] {
  return items.map((ex, idx) => ({ ...ex, id: idx + 1 }));
}

function createLevelChapters(levelNumber: number): LessonChapter[] {
  const baseLesson = ALL_INTERACTIVE_LESSONS[levelNumber] || ALL_INTERACTIVE_LESSONS[1];
  const convLevel: LearningLevel | undefined = CONVERSATION_LEVELS.find(
    (l) => l.levelNumber === levelNumber
  );

  const raw = baseLesson.exercises; // 25 curated exercises (0..24)

  // Chapter 1: Exercises 0..6 (7 exercises - Core intro & recognition)
  const ch1Exercises = reindexExercises(raw.slice(0, 7));

  // Chapter 2: Exercises 7..13 (7 exercises - Sentence building & patterns)
  const ch2Exercises = reindexExercises(raw.slice(7, 14));

  // Chapter 3: Exercises 14..19 (6 exercises) + 2 Dialogue Listening exercises = 8 exercises
  const ch3Extra: Exercise[] = [];
  if (convLevel && convLevel.dialogue.length >= 2) {
    const otherTurns = getOtherLevelDialogueTurns(levelNumber);
    const turnA = convLevel.dialogue[0];
    const turnB = convLevel.dialogue[convLevel.dialogue.length - 1];

    const pickDistractors = (offset: number) => [
      otherTurns[(levelNumber * 3 + offset) % otherTurns.length],
      otherTurns[(levelNumber * 5 + offset + 4) % otherTurns.length],
      otherTurns[(levelNumber * 7 + offset + 9) % otherTurns.length]
    ];

    ch3Extra.push({
      id: 901,
      type: 'listen',
      prompt: 'Nghe câu hội thoại thực tế và chọn nghĩa tiếng Việt đúng:',
      audioText: turnA.hanzi,
      options: buildOptions(
        turnA,
        pickDistractors(1),
        (t, isCorrect, id) => ({
          id,
          text: t.vietnamese,
          isCorrect
        }),
        levelNumber + 1
      )
    });

    ch3Extra.push({
      id: 902,
      type: 'listen',
      prompt: 'Nghe phản hồi tiếp theo trong hội thoại và chọn ý đúng:',
      audioText: turnB.hanzi,
      options: buildOptions(
        turnB,
        pickDistractors(7),
        (t, isCorrect, id) => ({
          id,
          text: t.vietnamese,
          isCorrect
        }),
        levelNumber + 2
      )
    });
  }
  const ch3Exercises = reindexExercises([...raw.slice(14, 20), ...ch3Extra]);

  // Chapter 4: Exercises 20..23 (4 exercises) + 1 KeyVocab Choice + 1 User Dialogue Choice + final Speak (raw[24]) = 7 exercises
  const ch4PreSpeak: Exercise[] = [...raw.slice(20, 24)];
  if (convLevel) {
    const otherVocab = getOtherLevelKeyVocab(levelNumber);
    const keyItem = convLevel.keyVocab[convLevel.keyVocab.length - 1] || convLevel.keyVocab[0];
    if (keyItem && otherVocab.length >= 3) {
      ch4PreSpeak.push({
        id: 903,
        type: 'choice',
        prompt: `Từ khóa trọng tâm: Cụm "${keyItem.hanzi}" (${keyItem.pinyin}) nghĩa là gì?`,
        audioText: keyItem.hanzi,
        options: buildOptions(
          keyItem,
          [
            otherVocab[(levelNumber * 2) % otherVocab.length],
            otherVocab[(levelNumber * 3 + 3) % otherVocab.length],
            otherVocab[(levelNumber * 5 + 7) % otherVocab.length]
          ],
          (v, isCorrect, id) => ({
            id,
            text: v.meaning,
            isCorrect
          }),
          levelNumber + 3
        )
      });
    }

    const userTurn = convLevel.dialogue.find((d) => d.speaker === 'B') || convLevel.dialogue[1];
    const otherTurns = getOtherLevelDialogueTurns(levelNumber);
    if (userTurn && otherTurns.length >= 3) {
      ch4PreSpeak.push({
        id: 904,
        type: 'choice',
        prompt: `Tình huống thực tế: Khi muốn nói "${userTurn.vietnamese}", bạn chọn câu nào?`,
        audioText: userTurn.hanzi,
        options: buildOptions(
          userTurn,
          [
            otherTurns[(levelNumber * 4 + 2) % otherTurns.length],
            otherTurns[(levelNumber * 6 + 5) % otherTurns.length],
            otherTurns[(levelNumber * 8 + 8) % otherTurns.length]
          ],
          (t, isCorrect, id) => ({
            id,
            text: t.hanzi,
            subText: t.pinyin,
            isCorrect
          }),
          levelNumber
        )
      });
    }
  }

  const finalSpeak = raw[24];
  const ch4Exercises = reindexExercises(
    finalSpeak ? [...ch4PreSpeak, finalSpeak] : ch4PreSpeak
  );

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
    return [levelNum, createLevelChapters(levelNum)];
  })
);
