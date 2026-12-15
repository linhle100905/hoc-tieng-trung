import { Exercise, InteractiveLesson } from './lessonExercises';
import { TopicBank, TopicQA, TopicSentence, TopicWord } from './topicBankTypes';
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
  subUnitId: string; // e.g. '1.1', '2.2', '4.3'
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
// đồng thời nối thêm 4 ải thực chiến cuối khóa (25–28) thành 28 ải chủ đề (+ Ải 0 Nhập môn).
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
    title: 'Từ mới Phần 1',
    difficultyLabel: 'Chương 1 • Vỡ lòng từ mới',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-300',
    description: '2 phần (1.1 → 1.2): Nạp 9 từ đầu, nghe phát âm, phân biệt chữ, tập viết nét & gõ Pinyin.',
    xpReward: 75
  },
  2: {
    title: 'Từ mới Phần 2',
    difficultyLabel: 'Chương 2 • Mở rộng vốn từ',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-300',
    description: '2 phần (2.1 → 2.2): Học sâu 9 từ sau, viết Hán tự đơn, gõ Pinyin & lặp củng cố từ khó.',
    xpReward: 75
  },
  3: {
    title: 'Tổng ôn 18 từ & Đọc chữ trần',
    difficultyLabel: 'Chương 3 • Thành thạo mặt chữ',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-300',
    description: '2 phần (3.1 → 3.2): Trộn cả 18 từ, đọc chữ Hán thuần không Pinyin & gõ phím chuẩn.',
    xpReward: 80
  },
  4: {
    title: 'Ghép câu Dễ → Trung bình → Dài',
    difficultyLabel: 'Chương 4 • Ghép câu 100% từ đã học',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-300',
    description: '3 phần (4.1 → 4.3): Tăng cấp từ câu ngắn 2–4 tiếng lên câu dài, có Loa nghe từng câu.',
    xpReward: 120
  },
  5: {
    title: 'Nghe hiểu, Điền khuyết & Shadowing',
    difficultyLabel: 'Chương 5 • Nghe nói tự nhiên',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-300',
    description: '2 phần (5.1 → 5.2): Điền từ vào câu có Loa, nghe hội thoại dài & đọc đuổi bản xứ.',
    xpReward: 90
  },
  6: {
    title: 'Thực chiến: Dịch, Nhắn tin & Hỏi–Đáp',
    difficultyLabel: 'Chương 6 • Phản xạ giao tiếp',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-300',
    description: '2 phần (6.1 → 6.2): Nhắn tin Hán tự, ghép câu trả lời sạch & phản xạ Micro Q&A.',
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
    toOption(correctItem, true, 'a'),
    ...distractors.map((d, idx) => toOption(d, false, String.fromCharCode(98 + idx)))
  ];

  const pos = seed % combined.length;
  if (pos > 0) {
    const tmp = combined[0];
    combined[0] = combined[pos];
    combined[pos] = tmp;
  }

  return combined.map((opt, idx) => ({
    ...opt,
    id: String.fromCharCode(97 + idx)
  }));
}

function buildPinyinScrambleFromClean(
  item: CleanScrambleItem,
  allCleanItems: CleanScrambleItem[],
  seed: number
): Exercise {
  const cleanPinyin = item.pinyin.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、]/g, '').trim();
  const finalTokens = cleanPinyin.split(/\s+/).filter(Boolean);
  const cleanHanziBlocks = item.hanziBlocks.filter((b) => !/^[，、？！。,.?!]$/.test(b));

  const targetPairs = finalTokens.map((token, idx) => ({
    token,
    audioText: cleanHanziBlocks.length === finalTokens.length ? cleanHanziBlocks[idx] : ''
  }));

  const extraPairs: { token: string; audioText: string }[] = [];
  for (const other of rotateList(allCleanItems, seed)) {
    if (other.hanzi === item.hanzi) continue;
    const candPinyin = other.pinyin.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?!，。！？、]/g, '').trim();
    const candTokens = candPinyin.split(/\s+/).filter(Boolean);
    const candBlocks = other.hanziBlocks.filter((b) => !/^[，、？！。,.?!]$/.test(b));

    for (let i = 0; i < candTokens.length; i++) {
      const ct = candTokens[i];
      if (
        !finalTokens.some((t) => t.toLowerCase() === ct.toLowerCase()) &&
        !extraPairs.some((p) => p.token.toLowerCase() === ct.toLowerCase())
      ) {
        extraPairs.push({
          token: ct,
          audioText: candBlocks.length === candTokens.length ? candBlocks[i] : ''
        });
        if (extraPairs.length >= 2) break;
      }
    }
    if (extraPairs.length >= 2) break;
  }

  const combined = [...targetPairs, ...extraPairs];
  const scrambled = [...combined].sort(
    (a, b) =>
      ((a.token.charCodeAt(0) * 17 + seed) % 31) - ((b.token.charCodeAt(0) * 17 + seed) % 31)
  );

  return {
    id: 0,
    type: 'scramble',
    prompt: 'Nghe Loa và ghép thứ tự Pinyin hoàn chỉnh cho câu:',
    targetVietnamese: item.meaning,
    correctOrder: finalTokens,
    scrambleWords: scrambled.map((x) => x.token),
    scrambleAudioTexts: scrambled.map((x) => x.audioText),
    audioText: item.hanzi
  };
}

function buildHanziTileScrambleFromClean(
  item: CleanScrambleItem,
  allCleanItems: CleanScrambleItem[],
  seed: number,
  distractorCount = 1
): Exercise {
  const cleanBlocks = item.hanziBlocks.filter((b) => !/^[，、？！。,.?!]$/.test(b));
  const targetPairs = cleanBlocks.map((hanzi, i) => ({
    hanzi,
    pinyin: item.pinyinBlocks[i] || ''
  }));
  const extraPairs: { hanzi: string; pinyin: string }[] = [];

  if (distractorCount > 0) {
    for (const other of rotateList(allCleanItems, seed + 3)) {
      if (other.hanzi === item.hanzi) continue;
      const otherClean = other.hanziBlocks.filter((b) => !/^[，、？！。,.?!]$/.test(b));
      for (let i = 0; i < otherClean.length; i++) {
        const blk = otherClean[i];
        if (
          !cleanBlocks.includes(blk) &&
          !extraPairs.some((p) => p.hanzi === blk)
        ) {
          extraPairs.push({ hanzi: blk, pinyin: other.pinyinBlocks[i] || '' });
          if (extraPairs.length >= distractorCount) break;
        }
      }
      if (extraPairs.length >= distractorCount) break;
    }
  }

  const combined = [...targetPairs, ...extraPairs];
  const scrambled = [...combined].sort(
    (a, b) => ((a.hanzi.charCodeAt(0) * 13 + seed) % 37) - ((b.hanzi.charCodeAt(0) * 13 + seed) % 37)
  );

  return {
    id: 0,
    type: 'scramble',
    prompt: 'Nghe Loa và ghép các thẻ chữ thành câu chuẩn:',
    targetVietnamese: item.meaning,
    correctOrder: cleanBlocks,
    scrambleWords: scrambled.map((x) => x.hanzi),
    scramblePinyins: scrambled.map((x) => x.pinyin),
    scrambleAudioTexts: scrambled.map((x) => x.hanzi),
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
    blankPinyin: sentence.fillPinyin,
    targetPinyin: sentence.pinyin,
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

function getCumulativeAllowedCharsForLevel(levelNumber: number): Set<string> {
  const allowed = new Set<string>(LEVEL_0_STARTER_CHARS);
  for (const b of ALL_TOPIC_BANKS) {
    if (b.levelNumber <= levelNumber) {
      for (const w of b.words) {
        for (const c of Array.from(w.hanzi)) {
          if (/[\u4e00-\u9fa5]/.test(c)) allowed.add(c);
        }
      }
    }
  }
  return allowed;
}

function isStringWithinAllowedChars(text: string, allowed: Set<string>): boolean {
  return Array.from(text).every((c) => !/[\u4e00-\u9fa5]/.test(c) || allowed.has(c));
}

function buildCleanQasForLevel(
  levelNumber: number,
  cleanItems: CleanScrambleItem[],
  bankQas: TopicQA[]
): TopicQA[] {
  const allowed = getCumulativeAllowedCharsForLevel(levelNumber);
  const result: TopicQA[] = [];
  const usedQuestions = new Set<string>();

  const pushQa = (qa: TopicQA) => {
    const qKey = qa.questionHanzi.replace(/[，。！？、,.!?\s]/g, '');
    if (!qKey || usedQuestions.has(qKey)) return;
    if (!isStringWithinAllowedChars(qa.questionHanzi, allowed)) return;
    if (!isStringWithinAllowedChars(qa.answerHanzi, allowed)) return;
    usedQuestions.add(qKey);
    result.push(qa);
  };

  // 1. Keep any original QAs that already strictly stay within learned vocabulary
  for (const qa of bankQas) {
    if (result.length >= 8) break;
    pushQa(qa);
  }

  // 2. Pair real clean questions from CLEAN_SCRAMBLE_BY_LEVEL first
  const cleanRealQuestions = cleanItems.filter((it) => /[吗什哪几怎多呢？?]/.test(it.hanzi));
  const cleanGreetings = cleanItems.filter(
    (it) => !/[吗什哪几怎多呢？?]/.test(it.hanzi) && /你好|您好|早上好|晚上好|谢谢|对不起|打扰|麻烦|再见|晚安|明天见/.test(it.hanzi)
  );
  const cleanStatements = cleanItems.filter(
    (it) => !/[吗什哪几怎多呢？?]/.test(it.hanzi) && it.hanzi.length >= 2
  );

  for (const qItem of cleanRealQuestions) {
    if (result.length >= 8) break;
    // If multi-clause statement contains both question + answer (e.g. 你最近很好吗，我也很好), split cleanly!
    const parts = qItem.hanzi.split(/[，,]/);
    if (parts.length === 2 && /[吗呢]$/.test(parts[0])) {
      const pyTokens = qItem.pinyin.split(/\s+/);
      const qLen = parts[0].length;
      const qPy = pyTokens.length >= qLen ? `${pyTokens.slice(0, qLen).join(' ')}?` : qItem.pinyin;
      const aPy = pyTokens.length > qLen ? pyTokens.slice(qLen).join(' ') : qItem.pinyin;
      const mParts = qItem.meaning.split(/[,，]/);
      pushQa({
        questionHanzi: `${parts[0]}？`,
        questionPinyin: qPy,
        questionMeaning: mParts.length >= 2 ? `${mParts[0].trim()}?` : qItem.meaning,
        answerHanzi: parts[1],
        answerPinyin: aPy,
        answerMeaning: mParts.length >= 2 ? mParts.slice(1).join(', ').trim() : qItem.meaning
      });
      continue;
    }
    const ans =
      qItem.hanzi.includes('好吗') || qItem.hanzi.includes('怎么样')
        ? cleanStatements.find((st) => st.hanzi.includes('很好') || st.hanzi.includes('马马虎虎')) || cleanStatements[0]
        : cleanStatements.find((st) => st.hanzi !== qItem.hanzi && !/谢谢|对不起|再见/.test(st.hanzi)) || cleanStatements[0];
    if (ans) {
      pushQa({
        questionHanzi: qItem.hanzi.endsWith('？') || qItem.hanzi.endsWith('?') ? qItem.hanzi : `${qItem.hanzi}？`,
        questionPinyin: qItem.pinyin,
        questionMeaning: qItem.meaning,
        answerHanzi: ans.hanzi,
        answerPinyin: ans.pinyin,
        answerMeaning: ans.meaning
      });
    }
  }

  // 3. Transform first-person clean statements ("我...") into natural You/I Q&A pairs ("你...吗？" -> "我...")
  for (const st of cleanStatements) {
    if (result.length >= 8) break;
    if (!st.hanzi.startsWith('我') || st.hanzi.startsWith('我们') || st.hanzi.includes('你')) continue;
    if (/[，,]/.test(st.hanzi)) continue;
    const qHanzi = `你${st.hanzi.slice(1)}吗？`;
    const qPinyin = st.pinyin.replace(/^wǒ\b/i, 'Nǐ') + ' ma?';
    const strippedVi = st.meaning.replace(/^Tôi\s*/i, '').replace(/[.!]+$/, '');
    pushQa({
      questionHanzi: qHanzi,
      questionPinyin: qPinyin,
      questionMeaning: `Bạn có ${strippedVi} không?`,
      answerHanzi: st.hanzi,
      answerPinyin: st.pinyin,
      answerMeaning: st.meaning
    });
  }

  // 4. Pair natural social prompts (greetings, thanks, apologies, farewells) using '！'
  for (const gItem of cleanGreetings) {
    if (result.length >= 8) break;
    let ans = cleanStatements.find((st) => st.hanzi !== gItem.hanzi && st.hanzi.includes('好'));
    if (gItem.hanzi.includes('谢谢')) {
      ans = cleanStatements.find((x) => x.hanzi.includes('不客气')) || ans;
    } else if (gItem.hanzi.includes('对不起') || gItem.hanzi.includes('麻烦')) {
      ans = cleanStatements.find((x) => x.hanzi.includes('没关系')) || ans;
    } else if (gItem.hanzi.includes('晚安') || gItem.hanzi.includes('再见') || gItem.hanzi.includes('明天见')) {
      ans = cleanStatements.find((x) => x.hanzi !== gItem.hanzi && (x.hanzi.includes('明天见') || x.hanzi.includes('再见') || x.hanzi.includes('晚安'))) || ans;
    }
    if (ans) {
      pushQa({
        questionHanzi: gItem.hanzi.endsWith('！') || gItem.hanzi.endsWith('!') ? gItem.hanzi : `${gItem.hanzi}！`,
        questionPinyin: gItem.pinyin,
        questionMeaning: gItem.meaning,
        answerHanzi: ans.hanzi,
        answerPinyin: ans.pinyin,
        answerMeaning: ans.meaning
      });
    }
  }

  // 4. Final fallback: polite Yes/No confirmation on remaining clean statements from the same level
  for (const st of cleanStatements) {
    if (result.length >= 8) break;
    if (/[，,]/.test(st.hanzi)) continue;
    pushQa({
      questionHanzi: `${st.hanzi}，对吗？`,
      questionPinyin: `${st.pinyin}, duì ma?`,
      questionMeaning: `${st.meaning.replace(/[.!]+$/, '')}, đúng không?`,
      answerHanzi: `对，${st.hanzi}`,
      answerPinyin: `Duì, ${st.pinyin.charAt(0).toLowerCase() + st.pinyin.slice(1)}`,
      answerMeaning: `Đúng rồi, ${st.meaning.charAt(0).toLowerCase() + st.meaning.slice(1)}`
    });
  }

  return result.slice(0, 8);
}

/**
 * Derive TopicSentence-compatible fill-in items strictly from CLEAN_SCRAMBLE_BY_LEVEL
 * so Chương 5, Chương 6, and Ôn tập Tổng hợp only contain words the learner has already studied.
 */
function buildCleanSentencesFromScramble(
  cleanItems: CleanScrambleItem[],
  words: TopicWord[],
  seed: number
): TopicSentence[] {
  const taughtWords = new Set(words.map((w) => w.hanzi));

  return cleanItems.map((item, idx) => {
    const clauses: { blocks: string[]; pinyins: string[] }[] = [];
    let curBlocks: string[] = [];
    let curPinyins: string[] = [];
    let pyIdx = 0;

    for (const blk of item.hanziBlocks) {
      if (/^[，、？！。,.?!]$/.test(blk)) {
        if (curBlocks.length > 0) {
          clauses.push({ blocks: curBlocks, pinyins: curPinyins });
          curBlocks = [];
          curPinyins = [];
        }
      } else {
        curBlocks.push(blk);
        curPinyins.push(item.pinyinBlocks[pyIdx] || '');
        pyIdx++;
      }
    }
    if (curBlocks.length > 0) {
      clauses.push({ blocks: curBlocks, pinyins: curPinyins });
    }

    const totalCleanChars = clauses.reduce((acc, cl) => acc + cl.blocks.length, 0);
    const candidates: { target: string; pinyin: string; priority: number }[] = [];
    for (const cl of clauses) {
      for (let len = Math.min(4, cl.blocks.length); len >= 1; len--) {
        for (let start = 0; start <= cl.blocks.length - len; start++) {
          const sliceHanzi = cl.blocks.slice(start, start + len).join('');
          // Ensure surrounding sentence context always remains around the blank
          if (sliceHanzi.length > 4 || len >= totalCleanChars || !item.hanzi.includes(sliceHanzi)) continue;
          const isTaughtWord = taughtWords.has(sliceHanzi);
          if (isTaughtWord || (len >= 2 && cl.blocks.length > len)) {
            candidates.push({
              target: sliceHanzi,
              pinyin: cl.pinyins.slice(start, start + len).join(' '),
              priority: isTaughtWord ? 100 + len : 10 + len
            });
          }
        }
      }
    }

    let chosen = candidates.sort((a, b) => b.priority - a.priority)[0];
    if (candidates.length > 1) {
      const topPriority = chosen.priority;
      const topGroup = candidates.filter((c) => c.priority >= topPriority - 1);
      chosen = topGroup[(seed + idx) % topGroup.length];
    }

    if (!chosen) {
      const firstCl = clauses[0];
      const fallbackTarget = firstCl ? firstCl.blocks[0] : item.hanziBlocks[0];
      const fallbackPinyin = firstCl ? firstCl.pinyins[0] : (item.pinyinBlocks[0] || '');
      chosen = { target: fallbackTarget, pinyin: fallbackPinyin, priority: 1 };
    }

    return {
      hanzi: item.hanzi,
      pinyin: item.pinyin,
      meaning: item.meaning,
      fillTarget: chosen.target,
      fillPinyin: chosen.pinyin,
      context: item.tier === 1 ? 'Cụm từ & câu ngắn đã học' : item.tier === 2 ? 'Mẫu câu giao tiếp cơ bản' : 'Câu ghép từ đã học'
    };
  });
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

function makePinyinInput(hanzi: string, pinyin: string, meaning: string, customPrompt?: string): Exercise {
  return {
    id: 0,
    type: 'pinyinInput',
    prompt: customPrompt || 'Nhìn chữ Hán và gõ phiên âm Pinyin tương ứng:',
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
    prompt: 'Nhìn chữ Hán thuần và chọn đúng Pinyin + thanh điệu:',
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

function extractWriteCharsFromWords(wordsSlice: TopicWord[], count: number): {
  char: string;
  word: TopicWord;
}[] {
  const result: { char: string; word: TopicWord }[] = [];
  const seen = new Set<string>();
  for (const w of wordsSlice) {
    const chars = w.hanzi.match(/[\u4e00-\u9fa5]/g) || [];
    for (const ch of chars) {
      if (!seen.has(ch)) {
        seen.add(ch);
        result.push({ char: ch, word: w });
        if (result.length >= count) return result;
      }
    }
  }
  return result;
}

function makeConfusableExercisesForSlice(wordsSlice: TopicWord[], seed: number, count = 3): Exercise[] {
  const sliceChars = new Set(wordsSlice.flatMap((w) => w.hanzi.match(/[\u4e00-\u9fa5]/g) || []));
  const matching = CONFUSABLE_HANZI_PAIRS.filter(
    (p) => sliceChars.has(p.charA) || sliceChars.has(p.charB)
  );
  const rotatedFallback = rotateList(CONFUSABLE_HANZI_PAIRS, seed);
  const seen = new Set<string>();
  const chosen = [];
  for (const p of [...matching, ...rotatedFallback]) {
    const key = p.charA + p.charB;
    if (!seen.has(key)) {
      seen.add(key);
      chosen.push(p);
      if (chosen.length >= count) break;
    }
  }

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
            { id: 'a', text: correctChar, subText: correctPy, isCorrect: true },
            { id: 'b', text: wrongChar, subText: wrongPy, isCorrect: false }
          ]
        : [
            { id: 'a', text: wrongChar, subText: wrongPy, isCorrect: false },
            { id: 'b', text: correctChar, subText: correctPy, isCorrect: true }
          ];

    return {
      id: 0,
      type: 'choice',
      prompt: `Phân biệt cặp chữ dễ nhầm: đâu là "${correctMeaning}" (${correctPy})?`,
      audioText: correctChar,
      tips: `Mẹo nhớ ${p.charA} / ${p.charB}: ${p.tip}`,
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
// ẢI 0 (NHẬP MÔN TỪ SỐ 0): 5 CHƯƠNG x 11 PHẦN (Mỗi phần 30 câu)
// Bao quát đủ 4 thanh điệu + thanh nhẹ, 23 thanh mẫu, vận mẫu khó & quy tắc j/q/x/y+ü
// =========================================================================
function createLevel0Chapters(): LessonChapter[] {
  const lvlTitle = 'Nhập môn: Pinyin, Bút thuận & Bộ thủ';

  // Phần 0.1 (30 câu): 4 Thanh điệu chuẩn + Thanh nhẹ (ma / ba / yi / da + 吗, 妈妈)
  const toneGrid = [
    { hanzi: '妈', pinyin: 'mā', hv: 'MÃ', meaning: 'Mẹ (Thanh 1: ngang cao đều)' },
    { hanzi: '麻', pinyin: 'má', hv: 'MA', meaning: 'Tê / Cây gai (Thanh 2: vút lên như dấu sắc/hỏi)' },
    { hanzi: '马', pinyin: 'mǎ', hv: 'MÃ', meaning: 'Con ngựa (Thanh 3: trầm xuống rồi vút lên)' },
    { hanzi: '骂', pinyin: 'mà', hv: 'MẠ', meaning: 'Mắng (Thanh 4: dứt khoát từ cao xuống thấp)' },
    { hanzi: '八', pinyin: 'bā', hv: 'BÁT', meaning: 'Số 8 (bā - Thanh 1)' },
    { hanzi: '拔', pinyin: 'bá', hv: 'BẠT', meaning: 'Nhổ, kéo (bá - Thanh 2)' },
    { hanzi: '把', pinyin: 'bǎ', hv: 'BẢ', meaning: 'Nắm giữ / Chữ 把 (bǎ - Thanh 3)' },
    { hanzi: '爸', pinyin: 'bà', hv: 'BÁ', meaning: 'Bố / Ba (bà - Thanh 4)' },
    { hanzi: '一', pinyin: 'yī', hv: 'NHẤT', meaning: 'Số 1 (yī - Thanh 1)' },
    { hanzi: '椅', pinyin: 'yǐ', hv: 'Ỷ', meaning: 'Cái ghế (yǐ - Thanh 3)' },
    { hanzi: '打', pinyin: 'dǎ', hv: 'ĐẢ', meaning: 'Đánh, gọi (dǎ - Thanh 3)' },
    { hanzi: '大', pinyin: 'dà', hv: 'ĐẠI', meaning: 'To lớn (dà - Thanh 4)' }
  ];
  const neutralToneSamples = [
    { hanzi: '吗', pinyin: 'ma', hv: 'MA', meaning: 'Trợ từ hỏi (Thanh nhẹ: đọc ngắn, nhẹ, không dấu)' },
    { hanzi: '妈妈', pinyin: 'māma', hv: 'MÃ MA', meaning: 'Mẹ (chữ 2 đọc Thanh nhẹ ngắn gọn: mā-ma)' }
  ];

  const su0_1 = makeSubUnit(
    0, lvlTitle, 1, 'Thanh điệu, Thanh nhẹ & 23 Thanh mẫu', '0.1',
    '4 Thanh điệu cốt lõi & Thanh nhẹ', 'Chương 1 • 30 câu',
    'Nắm vững 4 thanh điệu chuẩn bản xứ và cách đọc Thanh nhẹ tự nhiên (吗, 妈妈).',
    35,
    [
      ...[...toneGrid.slice(0, 6), ...neutralToneSamples].map((t) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Nghe & nhớ cao độ thanh điệu:',
        targetHanzi: t.hanzi, targetPinyin: t.pinyin, hanViet: t.hv,
        targetVietnamese: t.meaning, audioText: t.hanzi,
        tips: 'Bấm Loa nhiều lần để tai phân biệt rõ 4 đường đi của thanh điệu & thanh nhẹ.'
      })),
      ...[...toneGrid.slice(0, 6), ...neutralToneSamples].map((t) =>
        makeSpeakExercise(t.hanzi, t.pinyin, t.meaning, 'word', 'Đọc đúng cao độ thanh điệu vào Micro:')
      ),
      ...toneGrid.slice(0, 10).map((t, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe âm bản xứ và chọn chữ mang đúng thanh điệu vừa nghe:',
        audioText: t.hanzi,
        options: buildOptions(
          t, toneGrid, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: `${x.hanzi} (${x.pinyin})`, subText: x.meaning, isCorrect }),
          idx + 3
        )
      })),
      // Gõ phiên âm + Câu hỏi Thanh nhẹ + Ôn thanh 3 dễ nhầm
      makePinyinInput('马', 'mǎ', 'Con ngựa (gõ ma3)'),
      makePinyinInput('麻', 'má', 'Cây gai (gõ ma2)'),
      {
        id: 0, type: 'choice',
        prompt: 'Khi gặp Thanh nhẹ như "吗 (ma)" hoặc chữ thứ 2 trong "妈妈 (māma)", đọc thế nào cho đúng bản xứ?',
        audioText: '妈妈',
        options: [
          { id: 'a', text: 'Đọc ngắn, nhẹ và dứt gọn hơn âm có thanh điệu', isCorrect: true },
          { id: 'b', text: 'Kéo dài và nhấn mạnh cao như Thanh 1', isCorrect: false },
          { id: 'c', text: 'Nhấn mạnh rơi xuống thật nặng như Thanh 4', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'listen',
        prompt: 'Ôn lại thanh dễ nhầm: chọn chữ mang Thanh 3 (bǎ):',
        audioText: '把',
        options: [
          { id: 'a', text: '八 (bā)', isCorrect: false },
          { id: 'b', text: '拔 (bá)', isCorrect: false },
          { id: 'c', text: '把 (bǎ)', isCorrect: true },
          { id: 'd', text: '爸 (bà)', isCorrect: false }
        ]
      }
    ]
  );

  // Phần 0.2 (30 câu): Thanh mẫu dễ nhầm + Biến điệu bản xứ
  const initialsBank = [
    { hanzi: '八', pinyin: 'bā', hv: 'BÁT', meaning: 'Số 8 (b không bật hơi)', tip: 'b đọc như p không bật hơi.' },
    { hanzi: '怕', pinyin: 'pà', hv: 'PHẠ', meaning: 'Sợ (p bật hơi mạnh)', tip: 'p bật luồng hơi mạnh ra ngoài!' },
    { hanzi: '大', pinyin: 'dà', hv: 'ĐẠI', meaning: 'To lớn (d không bật hơi)', tip: 'd gần như t nhẹ, đầu lưỡi chạm lợi.' },
    { hanzi: '他', pinyin: 'tā', hv: 'THA', meaning: 'Anh ấy (t bật hơi)', tip: 't bật hơi mạnh giống th.' },
    { hanzi: '几', pinyin: 'jǐ', hv: 'KỶ', meaning: 'Mấy (j mặt lưỡi không bật hơi)', tip: 'Đầu lưỡi hạ xuống răng dưới.' },
    { hanzi: '七', pinyin: 'qī', hv: 'THẤT', meaning: 'Số 7 (q mặt lưỡi bật hơi)', tip: 'q đọc gần như ch bật gió.' },
    { hanzi: '西', pinyin: 'xī', hv: 'TÂY', meaning: 'Hướng Tây (x nhẹ)', tip: 'x nhẹ nhàng, không uốn lưỡi.' },
    { hanzi: '早', pinyin: 'zǎo', hv: 'TẢO', meaning: 'Sáng sớm (z đầu lưỡi thẳng)', tip: 'Đầu lưỡi thẳng chạm răng.' },
    { hanzi: '中', pinyin: 'zhōng', hv: 'TRUNG', meaning: 'Ở giữa / Trung (zh uốn lưỡi)', tip: 'Uốn cong đầu lưỡi lên vòm cứng.' },
    { hanzi: '吃', pinyin: 'chī', hv: 'NGẬT', meaning: 'Ăn (ch uốn lưỡi + bật hơi)', tip: 'Uốn lưỡi đồng thời bật mạnh hơi.' },
    { hanzi: '十', pinyin: 'shí', hv: 'THẬP', meaning: 'Số 10 (sh uốn lưỡi)', tip: 'Uốn lưỡi xì hơi đều.' },
    { hanzi: '四', pinyin: 'sì', hv: 'TỨ', meaning: 'Số 4 (s đầu lưỡi thẳng)', tip: 'Không uốn lưỡi, đầu lưỡi thẳng.' }
  ];
  const sandhiBank = [
    { hanzi: '你好', pinyin: 'nǐ hǎo → ní hǎo', meaning: 'Xin chào (hai thanh 3 liền: chữ đầu đổi thanh 2)' },
    { hanzi: '很好', pinyin: 'hěn hǎo → hén hǎo', meaning: 'Rất tốt (hěn đổi thành hén)' },
    { hanzi: '不是', pinyin: 'bù shì → bú shì', meaning: 'Không phải (bù trước thanh 4 đổi bú)' },
    { hanzi: '一个', pinyin: 'yī gè → yí gè', meaning: 'Một cái (yī trước thanh 4 đổi yí)' }
  ];

  const su0_2 = makeSubUnit(
    0, lvlTitle, 1, 'Thanh điệu, Thanh nhẹ & 23 Thanh mẫu', '0.2',
    'Thanh mẫu khó 1 & Biến điệu', 'Chương 1 • 30 câu',
    'Phân biệt các cặp bật hơi (b/p, d/t, j/q), uốn lưỡi (zh/ch/sh vs z/s) và biến điệu tự nhiên.',
    35,
    [
      ...initialsBank.slice(0, 8).map((it) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Phân biệt âm đầu dễ nhầm:',
        targetHanzi: it.hanzi, targetPinyin: it.pinyin, hanViet: it.hv,
        targetVietnamese: it.meaning, audioText: it.hanzi, tips: it.tip
      })),
      ...initialsBank.map((it, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe thật kỹ và chọn chữ mang đúng thanh mẫu:',
        audioText: it.hanzi,
        options: buildOptions(
          it, initialsBank, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: `${x.hanzi} (${x.pinyin})`, subText: x.meaning, isCorrect }),
          idx * 3 + 2
        )
      })),
      ...sandhiBank.flatMap((s) => [
        makeSpeakExercise(s.hanzi, s.pinyin, s.meaning, 'word', 'Nghe biến điệu bản xứ rồi nói lại:', { tips: s.meaning })
      ]),
      ...initialsBank.slice(8, 12).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'word', 'Đọc rõ âm đầu uốn lưỡi / thẳng lưỡi:')
      ),
      // Lặp 2 âm khó nhất cho người Việt (q vs x, zh vs z)
      makeSpeakExercise('七', 'qī', 'Số 7 — Bật mạnh luồng hơi qī', 'word', 'Lặp lại âm bật hơi qī cho chuẩn:'),
      makeSpeakExercise('吃', 'chī', 'Ăn — Uốn lưỡi + bật hơi chī', 'word', 'Lặp lại âm uốn lưỡi bật hơi chī:')
    ]
  );

  // Phần 0.3 (30 câu): Đủ 23 Thanh mẫu còn lại (m, f, n, l, g, k, h, c, r, w)
  const initialsRestBank = [
    { hanzi: '妈', pinyin: 'mā', hv: 'MÃ', meaning: 'Mẹ (m hai môi giống tiếng Việt)', tip: 'Khép nhẹ 2 môi bật êm.' },
    { hanzi: '发', pinyin: 'fā', hv: 'PHÁT', meaning: 'Phát / Gửi (f giống ph tiếng Việt)', tip: 'Răng trên chạm môi dưới nhẹ.' },
    { hanzi: '你', pinyin: 'nǐ', hv: 'NHĨ', meaning: 'Bạn (n đầu lưỡi, không ngọng l)', tip: 'Luồng hơi ra qua mũi, đầu lưỡi chạm lợi.' },
    { hanzi: '来', pinyin: 'lái', hv: 'LAI', meaning: 'Đến (l đầu lưỡi bật rõ)', tip: 'Phân biệt rạch ròi n và l.' },
    { hanzi: '个', pinyin: 'gè', hv: 'CÁ', meaning: 'Cái (g cuống lưỡi KHÔNG bật hơi)', tip: 'Đọc gần c/k tiếng Việt nhưng giữ hơi bên trong.' },
    { hanzi: '口', pinyin: 'kǒu', hv: 'KHẨU', meaning: 'Cái miệng (k cuống lưỡi BẬT HƠI mạnh)', tip: 'Đẩy luồng gió mạnh từ cuống họng như kh có gió.' },
    { hanzi: '好', pinyin: 'hǎo', hv: 'HẢO', meaning: 'Tốt / Khỏe (h hơi cuống họng)', tip: 'Đọc nhẹ giữa h và kh từ cuống họng.' },
    { hanzi: '菜', pinyin: 'cài', hv: 'THÁI', meaning: 'Món ăn / Rau (c thẳng lưỡi BẬT XÌ hơi)', tip: 'Đầu lưỡi thẳng chạm răng cửa rồi bật gió xì mạnh!' },
    { hanzi: '人', pinyin: 'rén', hv: 'NHÂN', meaning: 'Con người (r uốn lưỡi KHÔNG rung)', tip: 'Cong đầu lưỡi lên giữ cố định, tuyệt đối không rung lưỡi.' },
    { hanzi: '我', pinyin: 'wǒ', hv: 'NGÃ', meaning: 'Tôi (w bán nguyên âm tròn môi)', tip: 'Tròn môi từ âm u rồi mở ra thành ủa.' }
  ];

  const su0_3 = makeSubUnit(
    0, lvlTitle, 1, 'Thanh điệu, Thanh nhẹ & 23 Thanh mẫu', '0.3',
    'Đủ 23 Thanh mẫu (g/k/h, c, r, f/n/l)', 'Chương 1 • 30 câu',
    'Hoàn thiện trọn bộ 23 thanh mẫu tiếng Trung: cặp cuống lưỡi g/k/h, c bật xì, r uốn lưỡi và f/m/n/l.',
    35,
    [
      ...initialsRestBank.slice(0, 9).map((it) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Làm chủ các thanh mẫu còn lại trong 23 thanh mẫu:',
        targetHanzi: it.hanzi, targetPinyin: it.pinyin, hanViet: it.hv,
        targetVietnamese: it.meaning, audioText: it.hanzi, tips: it.tip
      })),
      ...initialsRestBank.map((it, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe thật kỹ âm đầu và chọn chữ Hán đúng:',
        audioText: it.hanzi,
        options: buildOptions(
          it, initialsRestBank, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: `${x.hanzi} (${x.pinyin})`, subText: x.meaning, isCorrect }),
          idx * 3 + 1
        )
      })),
      ...['个', '口', '好', '菜', '人', '发'].map((ch) => {
        const found = initialsRestBank.find((x) => x.hanzi === ch)!;
        return makeSpeakExercise(found.hanzi, found.pinyin, found.meaning, 'word', 'Đọc chuẩn khẩu hình vào Micro:', { tips: found.tip });
      }),
      {
        id: 0, type: 'choice',
        prompt: 'Cặp âm cuống lưỡi "g" (个 gè) và "k" (口 kǒu) khác nhau điểm nào?',
        audioText: '口',
        options: [
          { id: 'a', text: 'k bật luồng hơi mạnh từ cổ họng, g không bật hơi', isCorrect: true },
          { id: 'b', text: 'g uốn lưỡi cong lên, k giữ thẳng lưỡi', isCorrect: false },
          { id: 'c', text: 'Cả hai đều đọc giống nhau hoàn toàn', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Âm "r" trong "人 (rén)" đọc thế nào cho chuẩn tiếng Trung bản xứ?',
        audioText: '人',
        options: [
          { id: 'a', text: 'Uốn cong đầu lưỡi lên gần vòm cứng và giữ im, KHÔNG rung lưỡi', isCorrect: true },
          { id: 'b', text: 'Rung đầu lưỡi liên tục giống chữ r tiếng Việt', isCorrect: false },
          { id: 'c', text: 'Đọc thẳng đầu lưỡi giống chữ z', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Âm "c" trong "菜 (cài)" khác âm "ch" trong "吃 (chī)" ở điểm nào?',
        audioText: '菜',
        options: [
          { id: 'a', text: 'c đầu lưỡi thẳng chạm răng bật xì hơi; ch phải uốn cong lưỡi', isCorrect: true },
          { id: 'b', text: 'c không bật hơi; ch không xì hơi', isCorrect: false },
          { id: 'c', text: 'c đọc giống chữ k tiếng Việt', isCorrect: false }
        ]
      },
      makePinyinInput('口', 'kǒu', 'Cái miệng (k bật hơi)'),
      makePinyinInput('菜', 'cài', 'Món ăn / Rau (c thẳng lưỡi bật gió)')
    ]
  );

  // Chương 2: Vận mẫu khó & Quy tắc ghép âm đặc biệt
  const hardFinalsBank = [
    { hanzi: '喝', pinyin: 'hē', hv: 'HÁT', meaning: 'Uống (vần e: sâu họng giữa ơ và ưa)', tip: 'Đừng đọc thành "hê", mở miệng thả lỏng đọc sâu giữa ơ–ưa.' },
    { hanzi: '女', pinyin: 'nǚ', hv: 'NỮ', meaning: 'Phụ nữ (vần ü: tròn môi chữ u đọc i)', tip: 'Chu môi tròn như huýt sáo chữ u, giữ nguyên môi rồi phát âm i!' },
    { hanzi: '绿', pinyin: 'lǜ', hv: 'LỤC', meaning: 'Màu xanh lá (vần ü có 2 chấm)', tip: 'Phân biệt rạch ròi lǜ (xanh lá) và lù (con đường).' },
    { hanzi: '二', pinyin: 'èr', hv: 'NHỊ', meaning: 'Số 2 (vần er: đọc ơ đồng thời uốn lưỡi)', tip: 'Khi đọc "ơ", cuộn nhẹ đầu lưỡi lên phía trên.' },
    { hanzi: '半', pinyin: 'bàn', hv: 'BÁN', meaning: 'Một nửa (đuôi -n: an khép đầu lưỡi gọn)', tip: 'Kết thúc đặt đầu lưỡi chạm lợi trên, không ngân vang mũi.' },
    { hanzi: '帮', pinyin: 'bāng', hv: 'BANG', meaning: 'Giúp đỡ (đuôi -ng: ang mở rộng vang mũi)', tip: 'Cuối âm hạ đầu lưỡi, đẩy âm vang sâu ra mũi.' },
    { hanzi: '真', pinyin: 'zhēn', hv: 'CHÂN', meaning: 'Thật (đuôi -en: ân gọn đầu lưỡi)', tip: 'Kết thúc gọn bằng đầu lưỡi chạm nướu trên.' },
    { hanzi: '生', pinyin: 'shēng', hv: 'SINH', meaning: 'Sinh / Sống (đuôi -eng: ơng vang mũi sâu)', tip: 'Đừng đọc thành "sên", kéo vang đuôi mũi -ng.' },
    { hanzi: '心', pinyin: 'xīn', hv: 'TÂM', meaning: 'Trái tim (đuôi -in: gọn miệng)', tip: 'Kết thúc khép nhẹ bằng đầu lưỡi.' },
    { hanzi: '星', pinyin: 'xīng', hv: 'TINH', meaning: 'Ngôi sao (đuôi -ing: vang mũi sâu)', tip: 'Nghe kỹ độ vang sâu của -ing so với -in (xīn).' }
  ];

  const su0_4 = makeSubUnit(
    0, lvlTitle, 2, 'Vận mẫu khó & Quy tắc ghép vần', '0.4',
    'Vận mẫu khó (e, ü, er) & Đuôi -n/-ng', 'Chương 2 • 30 câu',
    'Luyện chuẩn các vần dễ ngọng nhất: ü tròn môi, e sâu họng, er uốn lưỡi và cặp mũi -n / -ng.',
    35,
    [
      ...hardFinalsBank.map((it) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Vận mẫu trọng tâm hay đọc sai:',
        targetHanzi: it.hanzi, targetPinyin: it.pinyin, hanViet: it.hv,
        targetVietnamese: it.meaning, audioText: it.hanzi, tips: it.tip
      })),
      ...hardFinalsBank.map((it, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe thật kỹ vần (ü, e, er, -n/-ng) và chọn chữ đúng:',
        audioText: it.hanzi,
        options: buildOptions(
          it, hardFinalsBank, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: `${x.hanzi} (${x.pinyin})`, subText: x.meaning, isCorrect }),
          idx * 5 + 3
        )
      })),
      ...['女', '喝', '二', '帮', '心', '星'].map((ch) => {
        const found = hardFinalsBank.find((x) => x.hanzi === ch)!;
        return makeSpeakExercise(found.hanzi, found.pinyin, found.meaning, 'word', 'Phát âm rõ vần vào Micro:', { tips: found.tip });
      }),
      {
        id: 0, type: 'choice',
        prompt: 'Khẩu hình chuẩn khi phát âm nguyên âm "ü" (trong 女 nǚ, 绿 lǜ) là gì?',
        audioText: '女',
        options: [
          { id: 'a', text: 'Chu môi tròn chữ "u" giữ nguyên rồi phát âm tiếng "i"', isCorrect: true },
          { id: 'b', text: 'Mở miệng cười dẹp đọc bình thường như "i"', isCorrect: false },
          { id: 'c', text: 'Đọc giống chữ "u" tiếng Việt không cần tròn môi', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Khác biệt giữa đuôi "-n" (心 xīn) và "-ng" (星 xīng) là gì?',
        audioText: '星',
        options: [
          { id: 'a', text: '"-n" đầu lưỡi chạm lợi trên khép gọn; "-ng" hạ lưỡi kéo vang mũi sâu', isCorrect: true },
          { id: 'b', text: '"-ng" đọc ngắn hơn "-n"', isCorrect: false },
          { id: 'c', text: 'Hai đuôi mũi đọc y hệt nhau', isCorrect: false }
        ]
      },
      makePinyinInput('女', 'nǚ', 'Phụ nữ (trên bàn phím gõ nv để ra nữ / nǚ)'),
      makePinyinInput('二', 'èr', 'Số 2 (vần uốn lưỡi er)')
    ]
  );

  const compoundAndUmlautBank = [
    { hanzi: '好', pinyin: 'hǎo', hv: 'HẢO', meaning: 'Tốt (vần ao: mở miệng chữ a rồi khép sang o)', tip: 'Đừng đọc thành "hao" ngắn; chữ a mở rõ rồi trượt nhẹ về o.' },
    { hanzi: '口', pinyin: 'kǒu', hv: 'KHẨU', meaning: 'Cái miệng (vần ou: đọc gần âu tròn môi)', tip: 'Khác hoàn toàn "o", đọc lướt o → u.' },
    { hanzi: '六', pinyin: 'liù', hv: 'LỤC', meaning: 'Số 6 (vần iu = i+o+u: đọc hơi có âm ô ở giữa)', tip: 'Dù viết tắt là iu nhưng khi đọc có lướt nhẹ âm "i-ô-u".' },
    { hanzi: '水', pinyin: 'shuǐ', hv: 'THỦY', meaning: 'Nước (vần ui = u+e+i: đọc u-ê-i)', tip: 'Giống uây nhưng tròn môi từ u sang ê-i.' },
    { hanzi: '多', pinyin: 'duō', hv: 'ĐA', meaning: 'Nhiều (vần uo: tròn môi u sang ô)', tip: 'Không đọc bẹt thành "đo", tròn môi tuô.' },
    { hanzi: '去', pinyin: 'qù', hv: 'KHỨ', meaning: 'Đi (q + ü viết thành qu nhưng đọc tròn môi qǜ!)', tip: 'Quy tắc vàng: j, q, x đi với ü luôn bỏ 2 dấu chấm trên đầu!' },
    { hanzi: '居', pinyin: 'jū', hv: 'CƯ', meaning: 'Ở / Cư trú (j + ü viết thành ju, đọc jǖ)', tip: 'Tuy viết là ju nhưng phát âm tròn môi giống ü, không đọc "chu".' },
    { hanzi: '需', pinyin: 'xū', hv: 'TU', meaning: 'Cần (x + ü viết thành xu, đọc xǖ)', tip: 'Tròn môi từ x rồi đọc âm ü.' },
    { hanzi: '鱼', pinyin: 'yú', hv: 'NGƯ', meaning: 'Con cá (y + ü viết thành yu, đọc yǘ)', tip: 'y đứng trước ü cũng bỏ 2 chấm (yu), phát âm tròn môi duy trì ü.' },
    { hanzi: '路', pinyin: 'lù', hv: 'LỘ', meaning: 'Con đường (vần u thường, đối chiếu lǜ)', tip: 'u thường giữ nguyên âm u sâu, khác ü (tròn môi đọc i).' }
  ];

  const su0_5 = makeSubUnit(
    0, lvlTitle, 2, 'Vận mẫu khó & Quy tắc ghép vần', '0.5',
    'Vận mẫu ghép & Quy tắc j/q/x/y + ü', 'Chương 2 • 30 câu',
    'Thành thạo vần ghép (ao/ou, iu/ui, uo) và quy tắc bỏ 2 dấu chấm của j, q, x, y + ü (ju/qu/xu/yu).',
    35,
    [
      ...compoundAndUmlautBank.slice(0, 9).map((it) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Vận mẫu ghép & quy tắc ghép vần quan trọng:',
        targetHanzi: it.hanzi, targetPinyin: it.pinyin, hanViet: it.hv,
        targetVietnamese: it.meaning, audioText: it.hanzi, tips: it.tip
      })),
      ...compoundAndUmlautBank.map((it, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe thật kỹ vần ghép và chọn chữ Hán đúng:',
        audioText: it.hanzi,
        options: buildOptions(
          it, compoundAndUmlautBank, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: `${x.hanzi} (${x.pinyin})`, subText: x.meaning, isCorrect }),
          idx * 3 + 4
        )
      })),
      ...['去', '鱼', '六', '水', '口', '居'].map((ch) => {
        const found = compoundAndUmlautBank.find((x) => x.hanzi === ch)!;
        return makeSpeakExercise(found.hanzi, found.pinyin, found.meaning, 'word', 'Đọc chuẩn âm ghép vào Micro:', { tips: found.tip });
      }),
      {
        id: 0, type: 'choice',
        prompt: 'Tại sao "去 (qù)" và "鱼 (yú)" viết chữ "u" nhưng lại phải phát âm tròn môi như "ü"?',
        audioText: '去',
        options: [
          { id: 'a', text: 'Vì j, q, x, y khi đi với "ü" bắt buộc bỏ 2 dấu chấm trên đầu (ju, qu, xu, yu)', isCorrect: true },
          { id: 'b', text: 'Vì đó là lỗi đánh máy, thực chất đọc như chữ "u" bình thường', isCorrect: false },
          { id: 'c', text: 'Vì mọi chữ có thanh 4 đều phải đọc thành "ü"', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Khi đi với "n" hoặc "l" (như 女 nǚ, 绿 lǜ), có được bỏ 2 dấu chấm của "ü" không?',
        audioText: '绿',
        options: [
          { id: 'a', text: 'KHÔNG — phải giữ nguyên "ü" để phân biệt với nu / lu (路 lù)', isCorrect: true },
          { id: 'b', text: 'CÓ — luôn bỏ 2 dấu chấm cho mọi thanh mẫu', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice',
        prompt: 'Trong cặp vần tắt "六 (liù)" và "水 (shuǐ)", dấu thanh điệu đặt ở chữ cái nào?',
        audioText: '六',
        options: [
          { id: 'a', text: 'Luôn đặt trên nguyên âm đứng sau (liù, shuǐ)', isCorrect: true },
          { id: 'b', text: 'Luôn đặt trên nguyên âm đứng trước', isCorrect: false }
        ]
      },
      makePinyinInput('去', 'qù', 'Đi (viết qu, phát âm tròn môi qǜ)'),
      makePinyinInput('鱼', 'yú', 'Con cá (viết yu, phát âm tròn môi yǘ)')
    ]
  );

  // Chương 3: 8 Nét cơ bản & Bút thuận
  const su0_6 = makeSubUnit(
    0, lvlTitle, 3, '8 Nét cơ bản & Quy tắc Bút thuận', '0.6',
    '8 Nét gốc & Quy tắc viết', 'Chương 3 • 30 câu',
    'Làm chủ 8 nét cơ bản và viết trực tiếp 12 chữ Hán gốc trên ô chữ Mễ.',
    40,
    [
      { id: 0, type: 'intro', prompt: 'Nét Ngang (一) & Quy tắc Ngang trước Sổ sau:', targetHanzi: '十', targetPinyin: 'shí', hanViet: 'THẬP', targetVietnamese: 'Số 10: Viết Ngang (一) trước, Sổ (丨) sau', audioText: '十', tips: 'Luôn kéo ngang từ trái sang phải trước!' },
      { id: 0, type: 'intro', prompt: 'Nét Phẩy (丿) trước, Nét Mác (㇏) sau:', targetHanzi: '人', targetPinyin: 'rén', hanViet: 'NHÂN', targetVietnamese: 'Con người: Phẩy trái trước, Mác phải sau', audioText: '人' },
      { id: 0, type: 'intro', prompt: 'Quy tắc Đóng khung (Vào nhà trước đóng cửa sau):', targetHanzi: '日', targetPinyin: 'rì', hanViet: 'NHẬT', targetVietnamese: 'Mặt trời: Viết nét ngang giữa rồi mới đóng đáy', audioText: '日' },
      { id: 0, type: 'intro', prompt: 'Quy tắc Giữa trước Hai bên sau:', targetHanzi: '小', targetPinyin: 'xiǎo', hanViet: 'TIỂU', targetVietnamese: 'Nhỏ bé: Viết móc giữa trước, 2 chấm hai bên sau', audioText: '小' },
      ...(['一', '二', '三', '十', '人', '大', '口', '日', '小', '水', '心', '木'] as const).map((ch, idx) =>
        makeWriteExercise(ch, ['yī', 'èr', 'sān', 'shí', 'rén', 'dà', 'kǒu', 'rì', 'xiǎo', 'shuǐ', 'xīn', 'mù'][idx], '', `Tập viết chữ gốc số ${idx + 1}: "${ch}"`)
      ),
      {
        id: 0, type: 'choice', prompt: 'Với chữ có bộ khung như 口 hay 日, nét đóng đáy viết lúc nào?', audioText: '日',
        options: [
          { id: 'a', text: 'Viết cuối cùng sau khi đã điền nét bên trong', isCorrect: true },
          { id: 'b', text: 'Viết đầu tiên từ dưới lên', isCorrect: false },
          { id: 'c', text: 'Viết trước nét sổ bên phải', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice', prompt: 'Khi có nét Ngang và nét Sổ cắt nhau (như 十), viết nét nào trước?', audioText: '十',
        options: [
          { id: 'a', text: 'Ngang trước, Sổ sau', isCorrect: true },
          { id: 'b', text: 'Sổ trước, Ngang sau', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'choice', prompt: 'Chữ đối xứng như 小, 水 có thứ tự viết thế nào?', audioText: '小',
        options: [
          { id: 'a', text: 'Nét trục giữa trước, trái → phải sau', isCorrect: true },
          { id: 'b', text: 'Từ ngoài vào giữa', isCorrect: false }
        ]
      },
      ...(['一', '十', '人', '大', '口', '日', '水', '木'] as const).map((ch, idx) =>
        makeSpeakExercise(ch, ['yī', 'shí', 'rén', 'dà', 'kǒu', 'rì', 'shuǐ', 'mù'][idx], `Đọc chữ vừa tập viết (${ch}):`, 'hanziRead', 'Nhìn chữ vừa viết và đọc to vào Micro:')
      ),
      // Lặp 3 chữ hay sai nét viết nhất
      makeWriteExercise('心', 'xīn', 'TÂM', 'Viết lại chữ 心 (Nét chấm trái → Nằm móc → 2 chấm)'),
      makeWriteExercise('水', 'shuǐ', 'THỦY', 'Viết lại chữ 水 (Nét móc giữa trước hai bên sau)'),
      makeWriteExercise('火', 'huǒ', 'HỎA', 'Tập viết chữ 火 (2 chấm hai bên trước → chữ 人 giữa sau)')
    ]
  );

  const su0_7 = makeSubUnit(
    0, lvlTitle, 3, '8 Nét cơ bản & Quy tắc Bút thuận', '0.7',
    'Chữ ghép nét & Đọc chữ trần', 'Chương 3 • 30 câu',
    'Thực hành viết 12 chữ thông dụng (天, 女, 好, 明, 月, 山, 中, 本, 太, 上, 下, 门) và nhận diện nhanh.',
    40,
    [
      ...(['天', '女', '好', '明', '月', '山', '中', '本', '太', '上', '下', '门'] as const).map((ch, idx) =>
        makeWriteExercise(ch, ['tiān', 'nǚ', 'hǎo', 'míng', 'yuè', 'shān', 'zhōng', 'běn', 'tài', 'shàng', 'xià', 'mén'][idx], '', `Tập viết chữ Hán "${ch}" đúng quy tắc bút thuận`)
      ),
      ...(['天', '女', '好', '明', '月', '山', '中', '上', '下', '门'] as const).map((ch, idx) =>
        makeSpeakExercise(ch, ['tiān', 'nǚ', 'hǎo', 'míng', 'yuè', 'shān', 'zhōng', 'shàng', 'xià', 'mén'][idx], `Chữ ${ch}`, 'hanziRead', 'Nhìn chữ Hán thuần và đọc vào Micro:')
      ),
      makePinyinToHanzi('好', 'hǎo', 'Tốt (bộ 女 + 子)'),
      makePinyinToHanzi('明', 'míng', 'Sáng / Ngày mai (日 + 月)'),
      makePinyinToHanzi('中', 'zhōng', 'Ở giữa / Trung'),
      makePinyinToHanzi('大', 'dà', 'To lớn'),
      {
        id: 0, type: 'listen', prompt: 'Nghe và chọn chữ có nghĩa "Sáng / Ngày mai":', audioText: '明',
        options: [
          { id: 'a', text: '明 (míng)', subText: 'Nhật 日 + Nguyệt 月', isCorrect: true },
          { id: 'b', text: '好 (hǎo)', subText: 'Nữ 女 + Tử 子', isCorrect: false },
          { id: 'c', text: '门 (mén)', subText: 'Cửa', isCorrect: false },
          { id: 'd', text: '山 (shān)', subText: 'Núi', isCorrect: false }
        ]
      },
      {
        id: 0, type: 'listen', prompt: 'Nghe và chọn chữ "Trời / Ngày":', audioText: '天',
        options: [
          { id: 'a', text: '大 (dà)', isCorrect: false },
          { id: 'b', text: '太 (tài)', isCorrect: false },
          { id: 'c', text: '天 (tiān)', isCorrect: true },
          { id: 'd', text: '本 (běn)', isCorrect: false }
        ]
      },
      // Lặp 2 chữ trọng tâm
      makeWriteExercise('好', 'hǎo', 'HẢO', 'Viết lại chữ 好 (Nữ 女 + Tử 子)'),
      makeWriteExercise('门', 'mén', 'MÔN', 'Viết lại chữ 门 (Cánh cửa)')
    ]
  );

  // Chương 4: 12 Bộ thủ vàng + 24 Cặp chữ dễ nhầm
  const radicals12 = [
    { hanzi: '你', pinyin: 'nǐ', hv: 'NHĨ', meaning: 'Bộ Nhân đứng (亻): Con người, đại từ (你 Bạn)', tip: 'Thấy 亻 → liên quan con người (你, 他, 们).' },
    { hanzi: '她', pinyin: 'tā', hv: 'THA', meaning: 'Bộ Nữ (女): Phụ nữ, gia đình (她 Cô ấy)', tip: 'Thấy 女 → liên quan phái nữ (她, 妈, 姐).' },
    { hanzi: '喝', pinyin: 'hē', hv: 'HÁT', meaning: 'Bộ Khẩu (口): Cái miệng, ăn uống, hỏi (喝 Uống)', tip: 'Thấy 口 → liên quan miệng, ăn uống, trợ từ hỏi (吃, 喝, 吗).' },
    { hanzi: '请', pinyin: 'qǐng', hv: 'THỈNH', meaning: 'Bộ Ngôn (讠): Lời nói, giao tiếp (请 Mời)', tip: 'Thấy 讠 → liên quan lời nói (请, 说, 谢).' },
    { hanzi: '渴', pinyin: 'kě', hv: 'KHÁT', meaning: 'Bộ Chấm Thủy (氵): Nước, chất lỏng (渴 Khát)', tip: 'Thấy 氵 → liên quan nước (渴, 河, 汤, 洗).' },
    { hanzi: '热', pinyin: 'rè', hv: 'NHIỆT', meaning: 'Bộ Hỏa (火/灬): Lửa, nhiệt độ (热 Nóng)', tip: 'Thấy 火 hoặc 4 chấm hỏa 灬 dưới đáy → liên quan nhiệt, lửa.' },
    { hanzi: '休', pinyin: 'xiū', hv: 'HƯU', meaning: 'Bộ Mộc (木): Cây cối, gỗ (休 Người 亻 tựa cây 木)', tip: 'Thấy 木 → liên quan cây cối, đồ gỗ (木, 林, 桌, 椅).' },
    { hanzi: '茶', pinyin: 'chá', hv: 'TRÀ', meaning: 'Bộ Thảo đầu (艹): Hoa lá, thảo mộc (茶 Trà)', tip: 'Thấy 艹 trên đầu → cây cỏ, trà, hoa, rau (茶, 菜, 草).' },
    { hanzi: '想', pinyin: 'xiǎng', hv: 'TƯỞNG', meaning: 'Bộ Tâm (心/忄): Trái tim, cảm xúc (想 Nhớ/Muốn)', tip: 'Thấy 心 hoặc 忄 → tâm trạng, suy nghĩ (想, 您, 忙, 快).' },
    { hanzi: '找', pinyin: 'zhǎo', hv: 'TRẢO', meaning: 'Bộ Thủ (扌): Bàn tay, động tác tay (找 Tìm)', tip: 'Thấy 扌 bên trái → động tác tay (找, 打, 扫).' },
    { hanzi: '早', pinyin: 'zǎo', hv: 'TẢO', meaning: 'Bộ Nhật (日): Mặt trời, thời gian (早 Sáng sớm)', tip: 'Thấy 日 → ngày giờ, thời tiết (日, 早, 明, 晴).' },
    { hanzi: '明', pinyin: 'míng', hv: 'MINH', meaning: 'Bộ Nguyệt (月): Mặt trăng, tháng, cơ thể (明 Sáng)', tip: 'Thấy 月 → tháng năm hoặc bộ phận cơ thể (月, 肚, 脚).' }
  ];

  const su0_8 = makeSubUnit(
    0, lvlTitle, 4, '12 Bộ thủ vàng & Nhận dạng chữ', '0.8',
    '12 Bộ thủ hay gặp nhất', 'Chương 4 • 30 câu',
    'Nhớ trọn 12 bộ thủ giúp đoán nghĩa hàng trăm chữ mới tiếng Trung.',
    40,
    [
      ...radicals12.map((r) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Bộ thủ cốt lõi cần nhớ:',
        targetHanzi: r.hanzi, targetPinyin: r.pinyin, hanViet: r.hv,
        targetVietnamese: r.meaning, audioText: r.hanzi, tips: r.tip
      })),
      ...radicals12.slice(0, 8).map((r) =>
        makeWriteExercise(r.hanzi, r.pinyin, r.hv, r.meaning)
      ),
      ...radicals12.slice(4, 12).map((r, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Chữ nào chứa bộ thủ mang nghĩa "${r.meaning.split(':')[0]}"?`,
        audioText: r.hanzi,
        options: buildOptions(
          r, radicals12, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: `${x.hanzi} (${x.pinyin})`, subText: x.meaning.split('(')[0].trim(), isCorrect }),
          idx + 5
        )
      })),
      // Lặp 2 chữ hay nhầm bộ thủ (喝 vs 渴)
      makeWriteExercise('请', 'qǐng', 'THỈNH', 'Viết lại chữ 请 (có bộ Ngôn 讠 - Lời nói)'),
      makeWriteExercise('茶', 'chá', 'TRÀ', 'Viết lại chữ 茶 (có bộ Thảo 艹 trên đầu)')
    ]
  );

  // Phần 0.9 (30 câu): 24 cặp chữ Hán dễ nhầm + Tập viết phân biệt
  const su0_9 = makeSubUnit(
    0, lvlTitle, 4, '12 Bộ thủ vàng & Nhận dạng chữ', '0.9',
    '24 Cặp chữ Hán dễ nhầm', 'Chương 4 • 30 câu',
    'Luyện mắt phân biệt chính xác toàn bộ 24 cặp chữ giống nhau như anh em sinh đôi.',
    40,
    [
      ...CONFUSABLE_HANZI_PAIRS.map((p, idx) => {
        const askA = idx % 2 === 0;
        const cChar = askA ? p.charA : p.charB;
        const cPy = askA ? p.pinyinA : p.pinyinB;
        const cMean = askA ? p.meaningA : p.meaningB;
        const wChar = askA ? p.charB : p.charA;
        const wPy = askA ? p.pinyinB : p.pinyinA;
        return {
          id: 0, type: 'choice' as const,
          prompt: `Phân biệt cặp chữ dễ nhầm: Đâu là "${cMean}" (${cPy})?`,
          audioText: cChar,
          tips: `Mẹo nhớ: ${p.tip}`,
          options: idx % 2 === 0
            ? [
                { id: 'a', text: cChar, subText: cPy, isCorrect: true },
                { id: 'b', text: wChar, subText: wPy, isCorrect: false }
              ]
            : [
                { id: 'a', text: wChar, subText: wPy, isCorrect: false },
                { id: 'b', text: cChar, subText: cPy, isCorrect: true }
              ]
        };
      }),
      makeWriteExercise('您', 'nín', 'NẪM', 'Viết chữ 您 (nhớ thêm bộ Tâm 心 ở dưới chữ 你)'),
      makeWriteExercise('卖', 'mài', 'MẠI', 'Viết chữ 卖 (Bán: thêm chữ 十 trên đầu chữ 买)'),
      makeWriteExercise('太', 'tài', 'THÁI', 'Viết chữ 太 (Quá: thêm dấu chấm dưới chữ 大)'),
      makeWriteExercise('目', 'mù', 'MỤC', 'Viết chữ 目 (Mắt: có 2 gạch ngang bên trong)'),
      // Lặp 2 cặp dễ nhầm nhất
      makePinyinToHanzi('买', 'mǎi', 'Mua (không có dấu thập trên đầu)'),
      makePinyinToHanzi('您', 'nín', 'Ngài (kính ngữ, có bộ Tâm dưới)')
    ]
  );

  // Chương 5: Số đếm & Chữ vỡ lòng nền tảng
  const numbers0 = [
    { hanzi: '零', pinyin: 'líng', hv: 'LINH', meaning: 'Số 0' },
    { hanzi: '一', pinyin: 'yī', hv: 'NHẤT', meaning: 'Số 1' },
    { hanzi: '二', pinyin: 'èr', hv: 'NHỊ', meaning: 'Số 2 (đếm số thứ tự)' },
    { hanzi: '两', pinyin: 'liǎng', hv: 'LƯỠNG', meaning: 'Hai (đi với lượng từ, giờ)' },
    { hanzi: '三', pinyin: 'sān', hv: 'TAM', meaning: 'Số 3' },
    { hanzi: '四', pinyin: 'sì', hv: 'TỨ', meaning: 'Số 4' },
    { hanzi: '五', pinyin: 'wǔ', hv: 'NGŨ', meaning: 'Số 5' },
    { hanzi: '六', pinyin: 'liù', hv: 'LỤC', meaning: 'Số 6' },
    { hanzi: '七', pinyin: 'qī', hv: 'THẤT', meaning: 'Số 7' },
    { hanzi: '八', pinyin: 'bā', hv: 'BÁT', meaning: 'Số 8' },
    { hanzi: '九', pinyin: 'jiǔ', hv: 'CỬU', meaning: 'Số 9' },
    { hanzi: '十', pinyin: 'shí', hv: 'THẬP', meaning: 'Số 10' },
    { hanzi: '百', pinyin: 'bǎi', hv: 'BÁCH', meaning: 'Một trăm (100)' },
    { hanzi: '千', pinyin: 'qiān', hv: 'THIÊN', meaning: 'Một nghìn (1000)' },
    { hanzi: '个', pinyin: 'gè', hv: 'CÁ', meaning: 'Cái / Chiếc (lượng từ chung)' }
  ];

  const su0_10 = makeSubUnit(
    0, lvlTitle, 5, 'Số đếm & Chữ vỡ lòng nền tảng', '0.10',
    'Số đếm 0–1000 & Lượng từ 个', 'Chương 5 • 30 câu',
    'Thuộc mặt chữ và cách phát âm số đếm cơ bản để chuẩn bị ghép thời gian, tiền bạc.',
    40,
    [
      ...numbers0.slice(0, 10).map((n) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Số đếm căn bản:',
        targetHanzi: n.hanzi, targetPinyin: n.pinyin, hanViet: n.hv,
        targetVietnamese: n.meaning, audioText: n.hanzi
      })),
      ...numbers0.slice(10, 15).map((n) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Số lớn & lượng từ dùng nhiều nhất:',
        targetHanzi: n.hanzi, targetPinyin: n.pinyin, hanViet: n.hv,
        targetVietnamese: n.meaning, audioText: n.hanzi
      })),
      ...numbers0.slice(0, 8).map((n, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe phát âm số đếm và chọn mặt chữ chuẩn:',
        audioText: n.hanzi,
        options: buildOptions(
          n, numbers0, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          idx + 7
        )
      })),
      ...(['四', '五', '六', '九', '个'] as const).map((ch, idx) =>
        makeWriteExercise(ch, ['sì', 'wǔ', 'liù', 'jiǔ', 'gè'][idx], '', `Tập viết chữ "${ch}"`)
      ),
      // Lặp 2 số dễ nhầm khi dùng (两 vs 二)
      makeSpeakExercise('百', 'bǎi', 'Một trăm (bǎi)', 'hanziRead', 'Nhìn chữ đọc to vào Micro:'),
      makeSpeakExercise('千', 'qiān', 'Một nghìn (qiān)', 'hanziRead', 'Nhìn chữ đọc to vào Micro:')
    ]
  );

  const starterGroup1 = [
    { hanzi: '我', pinyin: 'wǒ', hv: 'NGÃ', meaning: 'Tôi' },
    { hanzi: '你', pinyin: 'nǐ', hv: 'NHĨ', meaning: 'Bạn' },
    { hanzi: '他', pinyin: 'tā', hv: 'THA', meaning: 'Anh ấy' },
    { hanzi: '她', pinyin: 'tā', hv: 'THA', meaning: 'Cô ấy' },
    { hanzi: '它', pinyin: 'tā', hv: 'THA', meaning: 'Nó (đồ vật/con vật)' },
    { hanzi: '们', pinyin: 'men', hv: 'MÔN', meaning: 'Các / chúng (số nhiều: 我们, 你们)' },
    { hanzi: '这', pinyin: 'zhè', hv: 'GIÁ', meaning: 'Đây / Này' },
    { hanzi: '那', pinyin: 'nà', hv: 'NA', meaning: 'Kia / Đó' },
    { hanzi: '哪', pinyin: 'nǎ', hv: 'NA', meaning: 'Nào (từ hỏi: 哪个)' },
    { hanzi: '谁', pinyin: 'shéi', hv: 'THÙY', meaning: 'Ai' },
    { hanzi: '什么', pinyin: 'shénme', hv: 'THẬP MA', meaning: 'Cái gì' },
    { hanzi: '怎么', pinyin: 'zěnme', hv: 'CHẨM MA', meaning: 'Thế nào / Sao vậy' },
    { hanzi: '为什么', pinyin: 'wèishénme', hv: 'VỊ THẬP MA', meaning: 'Tại sao (为 wèi = vì)' },
    { hanzi: '多少', pinyin: 'duōshao', hv: 'ĐA THIỂU', meaning: 'Bao nhiêu (多 nhiều • 少 ít)' },
    { hanzi: '是', pinyin: 'shì', hv: 'THỊ', meaning: 'Là' },
    { hanzi: '有', pinyin: 'yǒu', hv: 'HỮU', meaning: 'Có' },
    { hanzi: '没', pinyin: 'méi', hv: 'MỘT', meaning: 'Không có / Chưa' },
    { hanzi: '不', pinyin: 'bù', hv: 'BẤT', meaning: 'Không' },
    { hanzi: '很', pinyin: 'hěn', hv: 'HẨN', meaning: 'Rất' },
    { hanzi: '真', pinyin: 'zhēn', hv: 'CHÂN', meaning: 'Thật là' },
    { hanzi: '也', pinyin: 'yě', hv: 'DÃ', meaning: 'Cũng' },
    { hanzi: '都', pinyin: 'dōu', hv: 'ĐÔ', meaning: 'Đều' },
    { hanzi: '在', pinyin: 'zài', hv: 'TẠI', meaning: 'Ở tại / Đang' },
    { hanzi: '的', pinyin: 'de', hv: 'ĐÍCH', meaning: 'Của (sở hữu)' },
    { hanzi: '得', pinyin: 'de', hv: 'ĐẮC', meaning: 'Trợ từ mức độ (hǎo de)' },
    { hanzi: '地', pinyin: 'de', hv: 'ĐỊA', meaning: 'Trợ từ trạng ngữ (chăm chỉ...)' },
    { hanzi: '吗', pinyin: 'ma', hv: 'MA', meaning: 'Không? (cuối câu hỏi)' },
    { hanzi: '呢', pinyin: 'ne', hv: 'NI', meaning: 'Thế còn...? / Nhé' },
    { hanzi: '吧', pinyin: 'ba', hv: 'BA', meaning: 'Nhé / Đi / Chắc là' },
    { hanzi: '啊', pinyin: 'a', hv: 'A', meaning: 'À / Nha (cảm thán)' },
    { hanzi: '了', pinyin: 'le', hv: 'LIỄU', meaning: 'Rồi (đã hoàn thành/thay đổi)' }
  ];

  const starterGroup2 = [
    { hanzi: '去', pinyin: 'qù', hv: 'KHỨ', meaning: 'Đi' },
    { hanzi: '来', pinyin: 'lái', hv: 'LAI', meaning: 'Đến' },
    { hanzi: '听', pinyin: 'tīng', hv: 'THÍNH', meaning: 'Nghe' },
    { hanzi: '说', pinyin: 'shuō', hv: 'THUYẾT', meaning: 'Nói' },
    { hanzi: '看', pinyin: 'kàn', hv: 'KHÁN', meaning: 'Xem / Nhìn' },
    { hanzi: '写', pinyin: 'xiě', hv: 'TẢ', meaning: 'Viết' },
    { hanzi: '学', pinyin: 'xué', hv: 'HỌC', meaning: 'Học' },
    { hanzi: '做', pinyin: 'zuò', hv: 'TÁC', meaning: 'Làm' },
    { hanzi: '吃', pinyin: 'chī', hv: 'CẬT', meaning: 'Ăn' },
    { hanzi: '走', pinyin: 'zǒu', hv: 'TẨU', meaning: 'Đi bộ / Rời đi' },
    { hanzi: '坐', pinyin: 'zuò', hv: 'TỌA', meaning: 'Ngồi' },
    { hanzi: '住', pinyin: 'zhù', hv: 'TRÚ', meaning: 'Sống / Ở tại' },
    { hanzi: '叫', pinyin: 'jiào', hv: 'KHIẾU', meaning: 'Gọi / Tên là' },
    { hanzi: '回', pinyin: 'huí', hv: 'HỒI', meaning: 'Quay về' },
    { hanzi: '晚', pinyin: 'wǎn', hv: 'VÃN', meaning: 'Buổi tối / Muộn' },
    { hanzi: '要', pinyin: 'yào', hv: 'YẾU', meaning: 'Muốn / Cần' },
    { hanzi: '会', pinyin: 'huì', hv: 'HỘI', meaning: 'Biết (kỹ năng) / Sẽ' },
    { hanzi: '能', pinyin: 'néng', hv: 'NĂNG', meaning: 'Có thể (năng lực)' },
    { hanzi: '可以', pinyin: 'kěyǐ', hv: 'KHẢ DĨ', meaning: 'Có thể / Được phép' },
    { hanzi: '和', pinyin: 'hé', hv: 'HÒA', meaning: 'Và / Cùng với' },
    { hanzi: '跟', pinyin: 'gēn', hv: 'CÂN', meaning: 'Theo / Cùng với' },
    { hanzi: '给', pinyin: 'gěi', hv: 'CẤP', meaning: 'Cho / Đưa cho' },
    { hanzi: '对', pinyin: 'duì', hv: 'ĐỐI', meaning: 'Đúng / Đối với' },
    { hanzi: '把', pinyin: 'bǎ', hv: 'BẢ', meaning: 'Đem / Lấy (câu chữ 把)' },
    { hanzi: '被', pinyin: 'bèi', hv: 'BỊ', meaning: 'Bị / Được (bị động)' },
    { hanzi: '让', pinyin: 'ràng', hv: 'NHƯỢNG', meaning: 'Nhường / Bảo / Khiến' },
    { hanzi: '从', pinyin: 'cóng', hv: 'TÙNG', meaning: 'Từ (xuất phát điểm)' },
    { hanzi: '到', pinyin: 'dào', hv: 'ĐÁO', meaning: 'Tới / Đến' },
    { hanzi: '往', pinyin: 'wǎng', hv: 'VÃNG', meaning: 'Hướng về phía' },
    { hanzi: '比', pinyin: 'bǐ', hv: 'TỶ', meaning: 'So sánh hơn / Với' },
    { hanzi: '用', pinyin: 'yòng', hv: 'DỤNG', meaning: 'Dùng / Sử dụng' },
    { hanzi: '还', pinyin: 'hái', hv: 'HOÀN', meaning: 'Vẫn / Còn / Trả lại' },
    { hanzi: '就', pinyin: 'jiù', hv: 'TỰU', meaning: 'Thì / Ngay / Liền' },
    { hanzi: '先', pinyin: 'xiān', hv: 'TIÊN', meaning: 'Trước tiên' },
    { hanzi: '每', pinyin: 'měi', hv: 'MỖI', meaning: 'Mỗi (ngày/người)' },
    { hanzi: '只', pinyin: 'zhǐ', hv: 'CHỈ', meaning: 'Chỉ (chỉ có)' },
    { hanzi: '又', pinyin: 'yòu', hv: 'HỰU', meaning: 'Lại (đã xảy ra nữa)' },
    { hanzi: '更', pinyin: 'gèng', hv: 'CÁNH', meaning: 'Hơn nữa / Càng' },
    { hanzi: '但', pinyin: 'dàn', hv: 'ĐÁN', meaning: 'Nhưng (但是)' },
    { hanzi: '前', pinyin: 'qián', hv: 'TIỀN', meaning: 'Phía trước / Trước' },
    { hanzi: '后', pinyin: 'hòu', hv: 'HẬU', meaning: 'Phía sau / Sau' },
    { hanzi: '里', pinyin: 'lǐ', hv: 'LÝ', meaning: 'Bên trong' },
    { hanzi: '外', pinyin: 'wài', hv: 'NGOẠI', meaning: 'Bên ngoài' },
    { hanzi: '边', pinyin: 'biān', hv: 'BIÊN', meaning: 'Bên cạnh / Phía' },
    { hanzi: '手', pinyin: 'shǒu', hv: 'THỦ', meaning: 'Bàn tay' },
    { hanzi: '子', pinyin: 'zi', hv: 'TỬ', meaning: 'Hậu tố danh từ / Con' }
  ];

  const starterScrambleRows = [
    { hanzi: '我很好', blocks: ['我', '很', '好'], pinyins: ['wǒ', 'hěn', 'hǎo'], meaning: 'Tôi rất tốt / khỏe.' },
    { hanzi: '你好吗', blocks: ['你', '好', '吗'], pinyins: ['nǐ', 'hǎo', 'ma'], meaning: 'Bạn khỏe không?' },
    { hanzi: '我喝水', blocks: ['我', '喝', '水'], pinyins: ['wǒ', 'hē', 'shuǐ'], meaning: 'Tôi uống nước.' },
    { hanzi: '我去看', blocks: ['我', '去', '看'], pinyins: ['wǒ', 'qù', 'kàn'], meaning: 'Tôi đi xem.' },
    { hanzi: '我有一个', blocks: ['我', '有', '一', '个'], pinyins: ['wǒ', 'yǒu', 'yī', 'gè'], meaning: 'Tôi có một cái.' },
    { hanzi: '他不吃', blocks: ['他', '不', '吃'], pinyins: ['tā', 'bù', 'chī'], meaning: 'Anh ấy không ăn.' }
  ];

  const su0_11 = makeSubUnit(
    0, lvlTitle, 5, 'Số đếm & Chữ vỡ lòng nền tảng', '0.11',
    'Đại từ, Từ hỏi & Trợ từ cốt lõi', 'Chương 5 • 37 câu',
    'Học trọn đại từ nhân xưng, từ để hỏi và trợ từ ngữ khí trước khi bước vào ghép câu.',
    40,
    [
      ...starterGroup1.map((w) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Chữ nền tảng cần nhớ (Đại từ / Trợ từ):',
        targetHanzi: w.hanzi, targetPinyin: w.pinyin, hanViet: w.hv,
        targetVietnamese: w.meaning, audioText: w.hanzi
      })),
      ...starterGroup1.slice(0, 6).map((w) =>
        makePinyinToHanzi(w.hanzi, w.pinyin, w.meaning)
      )
    ]
  );

  const su0_12 = makeSubUnit(
    0, lvlTitle, 5, 'Số đếm & Chữ vỡ lòng nền tảng', '0.12',
    'Động từ lõi, Từ nối & Ghép câu đầu', 'Chương 5 • 58 câu',
    'Thuộc động từ, giới từ & phương vị cốt lõi trước, rồi mới ghép những câu đầu tiên của Ải 0.',
    50,
    [
      ...starterGroup2.map((w) => ({
        id: 0, type: 'intro' as const,
        prompt: 'Động từ / Giới từ / Phương vị vỡ lòng:',
        targetHanzi: w.hanzi, targetPinyin: w.pinyin, hanViet: w.hv,
        targetVietnamese: w.meaning, audioText: w.hanzi
      })),
      ...(['我', '是', '有', '去'] as const).map((ch, idx) =>
        makeWriteExercise(ch, ['wǒ', 'shì', 'yǒu', 'qù'][idx], '', `Tập viết chữ "${ch}"`)
      ),
      ...starterScrambleRows.map((row, idx) => {
        const pairs = row.blocks
          .map((hanzi, i) => ({ hanzi, pinyin: row.pinyins[i] || '' }))
          .sort((a, b) => ((a.hanzi.charCodeAt(0) + idx) % 3) - 1);
        return {
          id: 0, type: 'scramble' as const,
          prompt: 'Nghe Loa và ghép câu từ chữ vừa học:',
          targetVietnamese: row.meaning,
          correctOrder: row.blocks,
          scrambleWords: pairs.map((x) => x.hanzi),
          scramblePinyins: pairs.map((x) => x.pinyin),
          audioText: row.hanzi
        };
      }),
      makeSpeakExercise('我很好', 'wǒ hěn hǎo', 'Tôi rất tốt / khỏe', 'sentence', 'Chốt Ải 0 — Nói câu đầu tiên thật tự tin:'),
      makeSpeakExercise('你好吗', 'nǐ hǎo ma', 'Bạn khỏe không?', 'sentence', 'Chốt Ải 0 — Hỏi thăm thật tự nhiên:')
    ]
  );

  return [
    {
      levelNumber: 0, chapterNumber: 1,
      title: 'Thanh điệu, Thanh nhẹ & 23 Thanh mẫu',
      difficultyLabel: 'Chương 1 • 3 phần',
      badgeColor: 'bg-pink-50 text-pink-700 border-pink-300',
      description: '4 thanh điệu, thanh nhẹ, đủ 23 thanh mẫu bật hơi/uốn lưỡi và biến điệu.',
      xpReward: 105, subUnits: [su0_1, su0_2, su0_3], lesson: su0_1.lesson
    },
    {
      levelNumber: 0, chapterNumber: 2,
      title: 'Vận mẫu khó & Quy tắc ghép vần',
      difficultyLabel: 'Chương 2 • 2 phần',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-300',
      description: 'Luyện chuẩn vần ü/e/er, cặp mũi -n/-ng và quy tắc j/q/x/y + ü (ju/qu/xu/yu).',
      xpReward: 70, subUnits: [su0_4, su0_5], lesson: su0_4.lesson
    },
    {
      levelNumber: 0, chapterNumber: 3,
      title: '8 Nét cơ bản & Quy tắc Bút thuận',
      difficultyLabel: 'Chương 3 • 2 phần',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-300',
      description: 'Tập viết 24 chữ gốc & quy tắc bút thuận trên canvas HanziWriter.',
      xpReward: 80, subUnits: [su0_6, su0_7], lesson: su0_6.lesson
    },
    {
      levelNumber: 0, chapterNumber: 4,
      title: '12 Bộ thủ vàng & 24 Cặp dễ nhầm',
      difficultyLabel: 'Chương 4 • 2 phần',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-300',
      description: 'Nhớ 12 bộ thủ và phân biệt 24 cặp chữ Hán hay nhìn nhầm.',
      xpReward: 80, subUnits: [su0_8, su0_9], lesson: su0_8.lesson
    },
    {
      levelNumber: 0, chapterNumber: 5,
      title: `Số đếm & ${LEVEL_0_STARTER_CHARS.length} Chữ vỡ lòng`,
      difficultyLabel: 'Chương 5 • 3 phần',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-300',
      description: 'Học trọn số đếm, đại từ, trợ từ, động từ lõi trước rồi mới ghép những câu đầu đời.',
      xpReward: 130, subUnits: [su0_10, su0_11, su0_12], lesson: su0_10.lesson
    }
  ];
}

// =========================================================================
// CÁC ẢI CHỦ ĐỀ 1..28: MỖI ẢI = 6 CHƯƠNG x 13 PHẦN NHỎ (Mỗi phần 30–32 câu)
// Chỉ lặp lại 2–3 từ/câu khó trong mỗi phần (không lặp máy móc mọi câu).
// =========================================================================
function createChaptersFromTopic(bank: TopicBank): LessonChapter[] {
  const { levelNumber, topicTitle, words, sentences, qas } = bank;
  const cleanScramble = CLEAN_SCRAMBLE_BY_LEVEL[levelNumber] || [];
  const cleanQas = cleanScramble.length > 0 ? buildCleanQasForLevel(levelNumber, cleanScramble, qas) : qas;

  const pickHardIndices = (indices: number[], count: number) =>
    [...indices]
      .sort((a, b) => words[b].hanzi.length - words[a].hanzi.length || b - a)
      .slice(0, count);

  const g1 = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const g2 = [9, 10, 11, 12, 13, 14, 15, 16, 17];

  // -----------------------------------------------------------------------
  // CHƯƠNG 1: TỪ MỚI PHẦN 1 (words[0..8]) — 2 Phần (1.1, 1.2), 31 câu/phần
  // -----------------------------------------------------------------------
  const ch1Title = CHAPTER_TEMPLATES[1].title;
  const g1Words = g1.map((i) => words[i]);
  const g1Hard = pickHardIndices(g1, 3);
  const g1WriteTargets = extractWriteCharsFromWords(g1Words, 7);

  const su1_1 = makeSubUnit(
    levelNumber, topicTitle, 1, ch1Title, '1.1',
    'Nạp 9 từ đầu & Nghe phát âm', 'Chương 1 • 31 câu',
    `Làm quen âm thanh, Hán Việt, mẹo nhớ và đọc Micro 9 từ đầu của "${topicTitle}".`,
    35,
    [
      ...g1.flatMap((i) => makeWordIntroAndSpeak(words[i], topicTitle)),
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
      ...g1WriteTargets.slice(0, 2).map((wt) =>
        makeWriteExercise(wt.char, wt.word.pinyin, wt.word.hanViet, `Tập viết chữ "${wt.char}" (trong "${wt.word.hanzi}" — ${wt.word.meaning})`)
      ),
      // Chỉ lặp 2 từ khó nhất ở kỹ năng gõ Pinyin -> Hán
      ...g1Hard.slice(0, 2).map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning, `Ôn lại từ khó • Gõ Pinyin "${words[i].meaning}" ra chữ Hán:`)
      )
    ]
  );

  const su1_2 = makeSubUnit(
    levelNumber, topicTitle, 1, ch1Title, '1.2',
    'Nghĩa Việt, Thanh điệu, Viết nét & Gõ phím', 'Chương 1 • 31 câu',
    'Nhớ nghĩa, ghép đúng Pinyin, luyện viết chữ Hán đơn và phân biệt chữ dễ nhầm.',
    40,
    [
      ...g1.map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa tiếng Việt là gì?`,
        targetHanzi: words[i].hanzi,
        audioText: words[i].hanzi,
        tips: words[i].tips,
        options: buildOptions(
          words[i], g1Words, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 11 + idx
        )
      })),
      ...g1.map((i, idx) => makeHanziToPinyinChoice(words[i], g1Words, levelNumber * 3 + idx)),
      ...g1WriteTargets.slice(2, 7).map((wt) =>
        makeWriteExercise(wt.char, wt.word.pinyin, wt.word.hanViet, `Tập viết chữ "${wt.char}" (trong "${wt.word.hanzi}" — ${wt.word.meaning})`)
      ),
      ...makeConfusableExercisesForSlice(g1Words, levelNumber * 5 + 1, 3),
      ...g1Hard.slice(0, 3).map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning)
      ),
      // Chỉ lặp 2 từ khó qua đọc chữ Hán thuần
      ...g1Hard.slice(0, 2).map((i) =>
        makeSpeakExercise(words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead', 'Nhìn chữ Hán thuần (ẩn Pinyin) đọc to vào Micro:', { tips: words[i].tips })
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 2: TỪ MỚI PHẦN 2 (words[9..17]) — 2 Phần (2.1, 2.2), 31 câu/phần
  // Tuyệt đối giữ thuần phạm vi words[9..17] (trừ cặp chữ dễ nhầm đối chiếu)
  // -----------------------------------------------------------------------
  const ch2Title = CHAPTER_TEMPLATES[2].title;
  const g2Words = g2.map((i) => words[i]);
  const g2Hard = pickHardIndices(g2, 3);
  const g2WriteTargets = extractWriteCharsFromWords(g2Words, 7);

  const su2_1 = makeSubUnit(
    levelNumber, topicTitle, 2, ch2Title, '2.1',
    'Nạp 9 từ sau & Nghe phát âm', 'Chương 2 • 31 câu',
    `Học mặt chữ, nghĩa và phát âm Micro cho 9 từ tiếp theo của "${topicTitle}".`,
    35,
    [
      ...g2.flatMap((i) => makeWordIntroAndSpeak(words[i], topicTitle)),
      ...g2.map((i, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe phát âm bản xứ và chọn chữ Hán đúng:',
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], g2Words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 13 + idx
        )
      })),
      ...g2WriteTargets.slice(0, 2).map((wt) =>
        makeWriteExercise(wt.char, wt.word.pinyin, wt.word.hanViet, `Tập viết chữ "${wt.char}" (trong "${wt.word.hanzi}" — ${wt.word.meaning})`)
      ),
      // Chỉ lặp 2 từ khó nhất trong [9..17]
      ...g2Hard.slice(0, 2).map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning, `Ôn lại từ khó • Gõ Pinyin "${words[i].meaning}" ra chữ Hán:`)
      )
    ]
  );

  const su2_2 = makeSubUnit(
    levelNumber, topicTitle, 2, ch2Title, '2.2',
    'Nghĩa Việt, Thanh điệu, Viết nét & Gõ phím', 'Chương 2 • 31 câu',
    'Củng cố toàn bộ 9 từ Phần 2 qua chọn nghĩa, thanh điệu, tập viết nét & đọc chữ trần.',
    40,
    [
      ...g2.map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Từ "${words[i].hanzi}" (${words[i].pinyin}) có nghĩa tiếng Việt là gì?`,
        targetHanzi: words[i].hanzi,
        audioText: words[i].hanzi,
        tips: words[i].tips,
        options: buildOptions(
          words[i], g2Words, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 17 + idx
        )
      })),
      ...g2.map((i, idx) => makeHanziToPinyinChoice(words[i], g2Words, levelNumber * 5 + idx)),
      ...g2WriteTargets.slice(2, 7).map((wt) =>
        makeWriteExercise(wt.char, wt.word.pinyin, wt.word.hanViet, `Tập viết chữ "${wt.char}" (trong "${wt.word.hanzi}" — ${wt.word.meaning})`)
      ),
      ...makeConfusableExercisesForSlice(g2Words, levelNumber * 7 + 2, 3),
      ...g2Hard.slice(0, 3).map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning)
      ),
      // Chỉ lặp 2 từ khó qua đọc chữ Hán thuần
      ...g2Hard.slice(0, 2).map((i) =>
        makeSpeakExercise(words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead', 'Nhìn chữ Hán thuần (ẩn Pinyin) đọc to vào Micro:', { tips: words[i].tips })
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 3: TỔNG ÔN 18 TỪ & ĐỌC CHỮ TRẦN — 2 Phần (3.1, 3.2), 31 câu/phần
  // -----------------------------------------------------------------------
  const ch3Title = CHAPTER_TEMPLATES[3].title;
  const all18Indices = Array.from({ length: 18 }, (_, i) => i);
  const spread12Read = [0, 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 17];
  const spread12Listen = [1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17];
  const spreadWrite = extractWriteCharsFromWords(rotateList(words, levelNumber), 5);
  const allHard = pickHardIndices(all18Indices, 3);

  const su3_1 = makeSubUnit(
    levelNumber, topicTitle, 3, ch3Title, '3.1',
    'Đọc chữ trần & Nghe phản xạ 18 từ', 'Chương 3 • 31 câu',
    'Trộn cả 18 từ: ẩn hoàn toàn Pinyin để đọc chữ Hán, luyện nghe nhanh và tập viết nét.',
    40,
    [
      ...spread12Read.map((i) =>
        makeSpeakExercise(words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead', 'Nhìn chữ Hán thuần (ẩn Pinyin) đọc to vào Micro:', { tips: words[i].tips })
      ),
      ...spread12Listen.map((i, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe âm bản xứ và chọn đúng từ trong 18 từ của ải:',
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], words, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 19 + idx
        )
      })),
      ...spreadWrite.map((wt) =>
        makeWriteExercise(wt.char, wt.word.pinyin, wt.word.hanViet, `Tập viết chốt chữ "${wt.char}" (${wt.word.meaning})`)
      ),
      // Chỉ lặp 2 từ khó
      ...allHard.slice(0, 2).map((i, idx) => makeHanziToPinyinChoice(words[i], words, levelNumber * 23 + idx))
    ]
  );

  const su3_2 = makeSubUnit(
    levelNumber, topicTitle, 3, ch3Title, '3.2',
    'Gõ Pinyin bàn phím & Phân biệt mặt chữ', 'Chương 3 • 31 câu',
    'Kiểm tra viết phiên âm, gõ bàn phím Hán tự và phân biệt chữ gần giống trên toàn 18 từ.',
    40,
    [
      ...[0, 2, 4, 6, 8, 10, 12, 14, 16, 17].map((i) =>
        makePinyinToHanzi(words[i].hanzi, words[i].pinyin, words[i].meaning, `Gõ Pinyin "${words[i].meaning}" ra chữ Hán:`)
      ),
      ...[1, 3, 5, 7, 9, 11, 13, 15, 16, 17].map((i) =>
        makePinyinInput(words[i].hanzi, words[i].pinyin, words[i].meaning)
      ),
      ...makeConfusableExercisesForSlice(words, levelNumber * 11 + 3, 4),
      ...[0, 4, 8, 12, 15].map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Chọn nghĩa đúng cho chữ "${words[i].hanzi}":`,
        targetHanzi: words[i].hanzi,
        audioText: words[i].hanzi,
        options: buildOptions(
          words[i], words, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 29 + idx
        )
      })),
      // Chỉ lặp 2 từ khó nhất
      ...allHard.slice(0, 2).map((i) =>
        makeSpeakExercise(words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead', 'Đọc chốt lại từ khó bằng chữ Hán thuần:')
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 4: GHÉP CÂU DỄ → TRUNG BÌNH → DÀI (30 câu sạch / phần!)
  // cleanScramble có đúng 10 Tier 1 [0..9], 10 Tier 2 [10..19], 10 Tier 3 [20..29]
  // -----------------------------------------------------------------------
  const ch4Title = CHAPTER_TEMPLATES[4].title;
  const tier1 = cleanScramble.slice(0, 10);
  const tier2 = cleanScramble.slice(10, 20);
  const tier3 = cleanScramble.slice(20, 30);

  const makeCleanChoicePool = (pool: CleanScrambleItem[]) =>
    pool.map((x) => ({ hanzi: x.hanzi, pinyin: x.pinyin, meaning: x.meaning }));

  const tier1Pool = makeCleanChoicePool(tier1);
  const tier2Pool = makeCleanChoicePool(tier2);
  const tier3Pool = makeCleanChoicePool(tier3);

  const su4_1 = makeSubUnit(
    levelNumber, topicTitle, 4, ch4Title, '4.1',
    'Ghép câu Dễ & Ngắn', 'Chương 4 • 30 câu',
    '10 câu ngắn 2–4 tiếng (100% từ đã học): ghép thẻ chữ Hán, nghe Loa, nói Micro & gõ Pinyin.',
    40,
    [
      ...tier1.map((it, idx) => buildHanziTileScrambleFromClean(it, cleanScramble, levelNumber * 3 + idx, 1)),
      ...tier1.slice(0, 8).map((it, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe phát âm câu ngắn và chọn câu chữ Hán đúng:',
        audioText: it.hanzi,
        options: buildOptions(
          { hanzi: it.hanzi, pinyin: it.pinyin, meaning: it.meaning },
          tier1Pool, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 5 + idx
        )
      })),
      ...tier1.slice(0, 9).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'sentence', 'Nghe Loa & nói lại câu ngắn vừa học:')
      ),
      // Chỉ lặp 3 câu ngắn trọng tâm qua gõ Pinyin -> Hán
      ...[tier1[2], tier1[6], tier1[9]].filter(Boolean).map((it) =>
        makePinyinToHanzi(it.hanzi, it.pinyin, it.meaning, 'Ôn lại câu ngắn • Gõ Pinyin ra chữ Hán:')
      )
    ]
  );

  const su4_2 = makeSubUnit(
    levelNumber, topicTitle, 4, ch4Title, '4.2',
    'Ghép câu Trung bình', 'Chương 4 • 30 câu',
    '10 câu độ dài vừa (5–7 tiếng): kết hợp ghép chữ Hán, ghép Pinyin, nghe hiểu & nói Micro.',
    40,
    [
      ...tier2.slice(0, 5).map((it, idx) => buildHanziTileScrambleFromClean(it, cleanScramble, levelNumber * 7 + idx, 1)),
      ...tier2.slice(5, 10).map((it, idx) => buildPinyinScrambleFromClean(it, cleanScramble, levelNumber * 11 + idx)),
      ...tier2.slice(0, 8).map((it, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Đọc/Nghe câu "${it.hanzi}" và chọn nghĩa tiếng Việt đúng:`,
        targetHanzi: it.hanzi,
        audioText: it.hanzi,
        options: buildOptions(
          { hanzi: it.hanzi, pinyin: it.pinyin, meaning: it.meaning },
          tier2Pool, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 13 + idx
        )
      })),
      ...tier2.slice(0, 5).map((it) =>
        makePinyinToHanzi(it.hanzi, it.pinyin, it.meaning, 'Gõ Pinyin ra câu giao tiếp:')
      ),
      ...tier2.slice(5, 9).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'sentence', 'Đọc trôi chảy câu giao tiếp vào Micro:')
      ),
      // Chỉ lặp 3 câu vừa trọng tâm
      ...[tier2[1], tier2[4], tier2[9]].filter(Boolean).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'shadow', 'Lặp lại cho mượt câu giao tiếp này:')
      )
    ]
  );

  const su4_3 = makeSubUnit(
    levelNumber, topicTitle, 4, ch4Title, '4.3',
    'Ghép câu Dài & Nâng cao', 'Chương 4 • 30 câu',
    '10 câu ghép 2 vế hoàn chỉnh — 100% từ vựng đã học từ Ải 0 đến nay.',
    45,
    [
      ...tier3.slice(0, 5).map((it, idx) => buildHanziTileScrambleFromClean(it, cleanScramble, levelNumber * 17 + idx, 2)),
      ...tier3.slice(5, 10).map((it, idx) => buildPinyinScrambleFromClean(it, cleanScramble, levelNumber * 19 + idx)),
      ...tier3.slice(0, 8).map((it, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe Loa đọc câu dài và chọn câu chữ Hán khớp:',
        audioText: it.hanzi,
        options: buildOptions(
          { hanzi: it.hanzi, pinyin: it.pinyin, meaning: it.meaning },
          tier3Pool, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 23 + idx
        )
      })),
      ...tier3.slice(0, 6).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'sentence', 'Nói trọn câu ghép dài vào Micro:')
      ),
      ...tier3.slice(6, 9).map((it) =>
        makePinyinToHanzi(it.hanzi, it.pinyin, it.meaning, 'Gõ Pinyin hoàn chỉnh câu ghép:')
      ),
      // Chỉ lặp 3 câu dài hay dùng nhất
      ...[tier3[0], tier3[5], tier3[9]].filter(Boolean).map((it) =>
        makeSpeakExercise(it.hanzi, it.pinyin, it.meaning, 'shadow', 'Đọc đuổi theo âm bản xứ cho thật tự nhiên:')
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 5: NGHE HIỂU, ĐIỀN KHUYẾT & SHADOWING — 2 Phần (5.1, 5.2), 31 câu/phần
  // Sử dụng 100% câu sạch từ CLEAN_SCRAMBLE_BY_LEVEL (toàn bộ từ đã học)
  // -----------------------------------------------------------------------
  const ch5Title = CHAPTER_TEMPLATES[5].title;
  const cleanAll = cleanScramble.length > 0 ? buildCleanSentencesFromScramble(cleanScramble, words, levelNumber * 13) : sentences;
  // Prioritize sentences >= 4 Hanzi so blanks always sit inside full multi-word sentences and extract whole taught words
  const taughtWordSet = new Set(words.map((w) => w.hanzi));
  const cleanByRichness = [
    ...cleanAll.filter((s) => s.hanzi.replace(/[，、？！。,.?!]/g, '').length >= 4),
    ...cleanAll.filter(
      (s) =>
        s.hanzi.replace(/[，、？！。,.?!]/g, '').length === 3 &&
        taughtWordSet.has(s.fillTarget)
    )
  ];
  const ch5Sentences: TopicSentence[] = [];
  for (let i = 0; i < 18 && cleanByRichness.length > 0; i++) {
    ch5Sentences.push(cleanByRichness[i % cleanByRichness.length]);
  }
  const safeCh5Sents = ch5Sentences.length >= 18 ? ch5Sentences : sentences;

  const su5_1 = makeSubUnit(
    levelNumber, topicTitle, 5, ch5Title, '5.1',
    'Điền từ vào câu & Gõ khuyết', 'Chương 5 • 31 câu',
    'Điền từ đã học vào chỗ trống cho 18 câu có Loa nghe, kết hợp gõ Pinyin từ trọng tâm.',
    45,
    [
      ...safeCh5Sents.map((s, idx) => buildFillExercise(s, safeCh5Sents, words, levelNumber * 17 + idx)),
      ...[0, 3, 6, 9, 12, 15].map((i) =>
        makePinyinToHanzi(
          safeCh5Sents[i].fillTarget, safeCh5Sents[i].fillPinyin,
          `Gõ từ còn thiếu trong câu: "${safeCh5Sents[i].meaning}"`,
          `Gõ Pinyin cụm từ "${safeCh5Sents[i].fillTarget}" (${safeCh5Sents[i].fillPinyin}):`
        )
      ),
      ...[1, 5, 10, 14, 17].map((i, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Nghe câu "${safeCh5Sents[i].hanzi}" và chọn nghĩa đúng:`,
        targetHanzi: safeCh5Sents[i].hanzi,
        targetPinyin: safeCh5Sents[i].pinyin,
        audioText: safeCh5Sents[i].hanzi,
        options: buildOptions(
          safeCh5Sents[i], safeCh5Sents, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 31 + idx
        )
      })),
      // Chỉ lặp 2 câu điền khuyết khó nhất
      buildFillExercise(safeCh5Sents[11], safeCh5Sents, words, levelNumber + 19),
      buildFillExercise(safeCh5Sents[16], safeCh5Sents, words, levelNumber + 23)
    ]
  );

  const ch5ListenPool = cleanAll.length >= 24 ? cleanAll.slice(10, 28) : sentences;
  const su5_2 = makeSubUnit(
    levelNumber, topicTitle, 5, ch5Title, '5.2',
    'Nghe hội thoại dài & Đọc đuổi Shadowing', 'Chương 5 • 31 câu',
    'Luyện tai nghe câu dài từ vốn từ đã học, chọn đáp án Hỏi–Đáp Q&A và đọc đuổi Shadowing.',
    45,
    [
      ...ch5ListenPool.slice(0, 12).map((s, idx) => ({
        id: 0, type: 'listen' as const,
        prompt: 'Nghe câu nói bản xứ và chọn đúng câu chữ Hán:',
        audioText: s.hanzi,
        options: buildOptions(
          s, ch5ListenPool, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 19 + idx
        )
      })),
      ...cleanQas.map((qa, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Nghe câu hỏi "${qa.questionHanzi}" (${qa.questionMeaning}), chọn cách đáp tự nhiên:`,
        targetHanzi: qa.questionHanzi,
        targetPinyin: qa.questionPinyin,
        audioText: qa.questionHanzi,
        options: buildOptions(
          qa, cleanQas, (x) => x.answerHanzi,
          (x, isCorrect, id) => ({ id, text: x.answerHanzi, subText: x.answerPinyin, isCorrect }),
          levelNumber * 23 + idx
        )
      })),
      ...[0, 2, 4, 6, 8, 10, 12, 14, 16].map((i) => {
        const s = ch5ListenPool[i] || safeCh5Sents[i % safeCh5Sents.length];
        return makeSpeakExercise(
          s.hanzi, s.pinyin, s.meaning, 'shadow',
          `Nghe bản xứ & đọc đuổi Shadowing (${s.meaning}):`
        );
      }),
      // Chỉ lặp 2 câu Shadowing khó
      makeSpeakExercise(
        (ch5ListenPool[15] || safeCh5Sents[14]).hanzi,
        (ch5ListenPool[15] || safeCh5Sents[14]).pinyin,
        (ch5ListenPool[15] || safeCh5Sents[14]).meaning,
        'shadow', 'Lặp lại thật lưu loát câu giao tiếp dài:'
      ),
      makeSpeakExercise(
        (ch5ListenPool[17] || safeCh5Sents[16]).hanzi,
        (ch5ListenPool[17] || safeCh5Sents[16]).pinyin,
        (ch5ListenPool[17] || safeCh5Sents[16]).meaning,
        'shadow', 'Lặp lại lần nữa chuẩn ngữ điệu bản xứ:'
      )
    ]
  );

  // -----------------------------------------------------------------------
  // CHƯƠNG 6: THỰC CHIẾN — DỊCH, NHẮN TIN & HỎI–ĐÁP — 2 Phần (6.1, 6.2)
  // -----------------------------------------------------------------------
  const ch6Title = CHAPTER_TEMPLATES[6].title;
  const ch6Pool = cleanAll.length >= 28 ? cleanAll.slice(8, 30) : sentences;

  const su6_1 = makeSubUnit(
    levelNumber, topicTitle, 6, ch6Title, '6.1',
    'Nhắn tin Pinyin → Hán & Dịch 2 chiều', 'Chương 6 • 31 câu',
    'Nhắn tin tiếng Trung thực tế qua Pinyin từ vốn từ đã học, gõ phiên âm và dịch nhanh 2 chiều Việt–Trung.',
    50,
    [
      ...ch6Pool.slice(0, 12).map((s) =>
        makePinyinToHanzi(s.hanzi, s.pinyin, s.meaning, `Nhắn tin thực chiến (${s.meaning}):`)
      ),
      ...ch6Pool.slice(8, 18).map((s, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Đọc câu "${s.hanzi}" và chọn nghĩa tiếng Việt đúng:`,
        targetHanzi: s.hanzi,
        targetPinyin: s.pinyin,
        audioText: s.hanzi,
        options: buildOptions(
          s, ch6Pool, (x) => x.meaning,
          (x, isCorrect, id) => ({ id, text: x.meaning, isCorrect }),
          levelNumber * 29 + idx
        )
      })),
      ...ch6Pool.slice(12, 18).map((s) =>
        makePinyinInput(s.hanzi, s.pinyin, s.meaning, 'Nhìn câu tiếng Trung & gõ phiên âm Pinyin:')
      ),
      // Chỉ lặp 3 câu thực dụng qua chọn câu tiếng Trung theo tình huống tiếng Việt
      ...[2, 10, 19].map((i, idx) => {
        const s = ch6Pool[i] || ch6Pool[idx];
        return {
          id: 0, type: 'choice' as const,
          prompt: `Tình huống muốn nói "${s.meaning}", chọn câu tiếng Trung chuẩn:`,
          audioText: s.hanzi,
          options: buildOptions(
            s, ch6Pool, (x) => x.hanzi,
            (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.pinyin, isCorrect }),
            levelNumber * 37 + idx
          )
        };
      })
    ]
  );

  const qaScrambleIndices = [1, 4, 11, 14, 17, 21, 25, 29];
  const su6_2 = makeSubUnit(
    levelNumber, topicTitle, 6, ch6Title, '6.2',
    'Hỏi–Đáp Q&A, Ghép câu & Phản xạ Micro', 'Chương 6 • 32 câu',
    'Thực chiến đủ 8 tình huống Q&A: nghe chọn đáp án, ghép câu sạch, nhắn tin & đối đáp Micro.',
    55,
    [
      ...cleanQas.map((qa, idx) => ({
        id: 0, type: 'choice' as const,
        prompt: `Đối phương hỏi: "${qa.questionHanzi}" (${qa.questionMeaning}), chọn câu đáp đúng:`,
        targetHanzi: qa.questionHanzi,
        targetPinyin: qa.questionPinyin,
        audioText: qa.questionHanzi,
        options: buildOptions(
          qa, cleanQas, (x) => x.answerHanzi,
          (x, isCorrect, id) => ({ id, text: x.answerHanzi, subText: x.answerPinyin, isCorrect }),
          levelNumber * 31 + idx
        )
      })),
      ...qaScrambleIndices.filter((i) => cleanScramble[i]).map((i, idx) =>
        buildPinyinScrambleFromClean(cleanScramble[i], cleanScramble, levelNumber * 37 + idx)
      ),
      ...[0, 2, 4, 6, 7].map((i) => {
        const qa = cleanQas[i % cleanQas.length];
        return makePinyinToHanzi(
          qa.answerHanzi, qa.answerPinyin, qa.answerMeaning,
          `Nhắn tin trả lời câu hỏi "${qa.questionMeaning}":`
        );
      }),
      ...cleanQas.map((qa) =>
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
      // Chỉ lặp 3 tình huống cốt lõi chốt ải
      ...[0, 3, 7].map((i) => {
        const qa = cleanQas[i % cleanQas.length];
        return makeSpeakExercise(
          qa.answerHanzi, qa.answerPinyin, qa.answerMeaning, 'shadow',
          'Chốt ải — Đọc thật tự tin câu đáp mẫu quan trọng:'
        );
      })
    ]
  );

  const chDefs: { num: 1 | 2 | 3 | 4 | 5 | 6; subs: LessonSubUnit[] }[] = [
    { num: 1, subs: [su1_1, su1_2] },
    { num: 2, subs: [su2_1, su2_2] },
    { num: 3, subs: [su3_1, su3_2] },
    { num: 4, subs: [su4_1, su4_2, su4_3] },
    { num: 5, subs: [su5_1, su5_2] },
    { num: 6, subs: [su6_1, su6_2] }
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

// Lazy cache per levelNumber so opening the app never builds 11,500+ exercise objects upfront.
const CHAPTERS_CACHE = new Map<number, LessonChapter[]>();

export function getChaptersForLevel(levelNumber: number): LessonChapter[] {
  const cached = CHAPTERS_CACHE.get(levelNumber);
  if (cached) return cached;

  let built: LessonChapter[] = [];
  if (levelNumber === 0) {
    built = createLevel0Chapters();
  } else {
    const bank = ALL_TOPIC_BANKS.find((b) => b.levelNumber === levelNumber);
    if (bank) {
      built = createChaptersFromTopic(bank);
    }
  }
  CHAPTERS_CACHE.set(levelNumber, built);
  return built;
}

export const ALL_LEVEL_CHAPTERS: Record<number, LessonChapter[]> = new Proxy(
  {} as Record<number, LessonChapter[]>,
  {
    get(_target, prop) {
      if (typeof prop === 'string' && /^\d+$/.test(prop)) {
        return getChaptersForLevel(Number(prop));
      }
      return undefined;
    },
    has(_target, prop) {
      if (typeof prop === 'string' && /^\d+$/.test(prop)) {
        const n = Number(prop);
        return n === 0 || ALL_TOPIC_BANKS.some((b) => b.levelNumber === n);
      }
      return false;
    },
    ownKeys() {
      return ['0', ...ALL_TOPIC_BANKS.map((b) => String(b.levelNumber))];
    },
    getOwnPropertyDescriptor(_target, prop) {
      if (typeof prop === 'string' && /^\d+$/.test(prop)) {
        return { enumerable: true, configurable: true, value: getChaptersForLevel(Number(prop)) };
      }
      return undefined;
    }
  }
);

/**
 * Tạo bài Ôn tập Tổng hợp cuối Ải (Level 0: 30 câu vỡ lòng, Level 1–28: 48 câu toàn diện)
 */
export function buildLevelReviewLesson(levelNumber: number): InteractiveLesson | null {
  if (levelNumber === 0) {
    const l0Subs = getChaptersForLevel(0).flatMap((c) => c.subUnits);
    const exercises = l0Subs
      .flatMap((su, idx) =>
        su.lesson.exercises.filter((_, i) => i === 2 || i === 15 || (idx < 8 && i === 25))
      )
      .slice(0, 30)
      .map((ex, idx) => ({ ...ex, id: idx + 1 }));
    return {
      levelNumber: 0,
      levelTitle: 'Nhập môn: Pinyin, Bút thuận & Bộ thủ',
      chapterTitle: 'Ôn tập Tổng hợp Ải 0',
      difficultyLabel: 'Ôn tổng hợp • 30 câu',
      xpReward: 100,
      lessonKind: 'levelReview',
      description: 'Kiểm tra tổng hợp thanh điệu, 23 thanh mẫu, vận mẫu khó, 8 nét viết, 12 bộ thủ và chữ vỡ lòng trước khi chinh phục Ải 1.',
      exercises
    };
  }

  const bank = ALL_TOPIC_BANKS.find((b) => b.levelNumber === levelNumber);
  if (!bank) return null;

  const { topicTitle, words, sentences, qas } = bank;
  const cleanScramble = CLEAN_SCRAMBLE_BY_LEVEL[levelNumber] || [];

  const hanziToPinyinGroup: Exercise[] = [0, 3, 6, 9, 12, 15].map((i, idx) =>
    makeHanziToPinyinChoice(words[i], words, levelNumber * 13 + idx)
  );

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

  const cleanReviewSents =
    cleanScramble.length > 0
      ? buildCleanSentencesFromScramble(cleanScramble, words, levelNumber * 43)
      : sentences;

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
    ...[4, 11, 18, 25].map((i, idx) => {
      const s = cleanReviewSents[i] || cleanReviewSents[idx % cleanReviewSents.length];
      return {
        id: 0, type: 'listen' as const,
        prompt: 'Nghe câu giao tiếp và chọn câu chữ Hán chuẩn:',
        audioText: s.hanzi,
        options: buildOptions(
          s, cleanReviewSents, (x) => x.hanzi,
          (x, isCorrect, id) => ({ id, text: x.hanzi, subText: x.meaning, isCorrect }),
          levelNumber * 23 + idx
        )
      };
    })
  ];

  const fillGroup: Exercise[] = [2, 8, 13, 19, 24, 27].map((i, idx) =>
    buildFillExercise(
      cleanReviewSents[i] || cleanReviewSents[idx % cleanReviewSents.length],
      cleanReviewSents,
      words,
      levelNumber * 29 + idx
    )
  );

  const scrambleIndices = [2, 7, 12, 17, 23, 28];
  const scrambleGroup: Exercise[] = scrambleIndices
    .filter((i) => cleanScramble[i])
    .map((i, idx) =>
      idx < 2
        ? buildHanziTileScrambleFromClean(cleanScramble[i], cleanScramble, levelNumber * 31 + idx, 1)
        : buildPinyinScrambleFromClean(cleanScramble[i], cleanScramble, levelNumber * 37 + idx)
    );

  const writeAndTypeGroup: Exercise[] = [
    makeWriteExercise(words[2].hanzi, words[2].pinyin, words[2].hanViet, words[2].meaning),
    makeWriteExercise(words[14].hanzi, words[14].pinyin, words[14].hanViet, words[14].meaning),
    ...[8, 15].map((i) =>
      makePinyinToHanzi(
        words[i].hanzi, words[i].pinyin, words[i].meaning,
        'Ôn tổng hợp • Gõ Pinyin ra chữ Hán:'
      )
    ),
    ...[6, 16].map((i) => {
      const s = cleanReviewSents[i] || cleanReviewSents[0];
      return makePinyinToHanzi(
        s.hanzi, s.pinyin, s.meaning,
        'Ôn tổng hợp • Nhắn tin Pinyin ra câu tiếng Trung:'
      );
    })
  ];

  const cleanReviewQas =
    cleanScramble.length > 0 ? buildCleanQasForLevel(levelNumber, cleanScramble, qas) : qas;

  const qaChoiceGroup: Exercise[] = [1, 2, 5, 6].map((i, idx) => {
    const qa = cleanReviewQas[i % cleanReviewQas.length];
    return {
      id: 0, type: 'choice' as const,
      prompt: `Đối phương hỏi: "${qa.questionHanzi}" (${qa.questionMeaning}), bạn đáp thế nào?`,
      targetHanzi: qa.questionHanzi,
      targetPinyin: qa.questionPinyin,
      audioText: qa.questionHanzi,
      options: buildOptions(
        qa, cleanReviewQas, (x) => x.answerHanzi,
        (x, isCorrect, id) => ({ id, text: x.answerHanzi, subText: x.answerPinyin, isCorrect }),
        levelNumber * 41 + idx
      )
    };
  });

  const speakGroup: Exercise[] = [
    ...[3, 14].map((i) =>
      makeSpeakExercise(
        words[i].hanzi, words[i].pinyin, words[i].meaning, 'hanziRead',
        'Thử thách nhìn Chữ Hán thuần (ẩn Pinyin) và tự đọc to vào Micro:',
        { tips: words[i].tips }
      )
    ),
    ...[9, 21].map((i) => {
      const s = cleanReviewSents[i] || cleanReviewSents[0];
      return makeSpeakExercise(
        s.hanzi, s.pinyin, s.meaning, 'shadow',
        `Đọc trôi chảy câu giao tiếp (${s.meaning}):`
      );
    }),
    ...[4, 7].map((i) => {
      const qa = cleanReviewQas[i % cleanReviewQas.length];
      return makeSpeakExercise(
        qa.answerHanzi, qa.answerPinyin, qa.answerMeaning, 'qaReflex',
        'Phản xạ đối đáp tổng hợp — Nghe hỏi & tự bật miệng trả lời:',
        {
          questionHanzi: qa.questionHanzi,
          questionPinyin: qa.questionPinyin,
          questionMeaning: qa.questionMeaning
        }
      );
    })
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
    xpReward: 120,
    lessonKind: 'levelReview',
    description: `48 câu ôn tập toàn bộ từ vựng, tập viết, ghép câu chuẩn, gõ Pinyin và phản xạ Q&A của Ải ${levelNumber}: ${topicTitle}.`,
    exercises: numberExercises(interleaved)
  };
}
