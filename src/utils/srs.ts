import type { VocabWord } from '../data/hsk1';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface SrsCardState {
  wordId: number;
  interval: number; // days
  repetitions: number;
  easeFactor: number;
  lapses: number;
  nextReviewAt: number; // epoch ms
  lastReviewedAt: number; // epoch ms
}

export type SrsStore = Record<number, SrsCardState>;

const SRS_STORAGE_KEY = 'chinese_srs_store_v1';
const SRS_DAILY_COUNT_KEY = 'chinese_srs_daily_v1';
const STREAK_KEY = 'chinese_streak_v1';

const DAY_MS = 24 * 60 * 60 * 1000;

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadSrsStore(): SrsStore {
  try {
    const raw = localStorage.getItem(SRS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveSrsStore(store: SrsStore): void {
  try {
    localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota error
  }
}

export function getReviewedTodayCount(): number {
  try {
    const raw = localStorage.getItem(SRS_DAILY_COUNT_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return parsed.date === getTodayKey() ? parsed.count || 0 : 0;
  } catch {
    return 0;
  }
}

export function incrementReviewedTodayCount(): number {
  const today = getTodayKey();
  const next = getReviewedTodayCount() + 1;
  try {
    localStorage.setItem(SRS_DAILY_COUNT_KEY, JSON.stringify({ date: today, count: next }));
  } catch {
    // ignore
  }
  return next;
}

/**
 * SM-2 Spaced Repetition calculation
 */
export function calculateNextSrsCard(
  wordId: number,
  current: SrsCardState | undefined,
  rating: SrsRating,
  now: number = Date.now()
): SrsCardState {
  const prev: SrsCardState = current || {
    wordId,
    interval: 0,
    repetitions: 0,
    easeFactor: 2.5,
    lapses: 0,
    nextReviewAt: now,
    lastReviewedAt: now
  };

  let { interval, repetitions, easeFactor, lapses } = prev;

  if (rating === 'again') {
    repetitions = 0;
    interval = 0;
    lapses += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      wordId,
      interval: 0,
      repetitions,
      easeFactor: Number(easeFactor.toFixed(2)),
      lapses,
      nextReviewAt: now + 10 * 60 * 1000, // 10 minutes
      lastReviewedAt: now
    };
  }

  if (rating === 'hard') {
    if (repetitions === 0) {
      interval = 1;
      repetitions = 1;
    } else {
      interval = Math.max(1, Math.round(interval * 1.2));
      repetitions += 1;
    }
    easeFactor = Math.max(1.3, easeFactor - 0.15);
  } else if (rating === 'good') {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else if (rating === 'easy') {
    if (repetitions === 0) {
      interval = 4;
    } else if (repetitions === 1) {
      interval = 10;
    } else {
      interval = Math.round(interval * easeFactor * 1.3);
    }
    repetitions += 1;
    easeFactor = Math.min(3.0, easeFactor + 0.15);
  }

  return {
    wordId,
    interval,
    repetitions,
    easeFactor: Number(easeFactor.toFixed(2)),
    lapses,
    nextReviewAt: now + interval * DAY_MS,
    lastReviewedAt: now
  };
}

export function previewIntervalLabel(current: SrsCardState | undefined, rating: SrsRating): string {
  if (rating === 'again') return 'Ôn lại ngay';
  const sim = calculateNextSrsCard(current?.wordId || 0, current, rating);
  if (sim.interval <= 1) return '1 ngày';
  if (sim.interval < 30) return `${sim.interval} ngày`;
  const months = Math.round((sim.interval / 30) * 10) / 10;
  return `${months} tháng`;
}

export function getSrsSummary(words: VocabWord[], store: SrsStore, now: number = Date.now()) {
  let due = 0;
  let newWords = 0;
  let learning = 0;
  let mastered = 0;

  for (const w of words) {
    const card = store[w.id];
    if (!card) {
      newWords++;
    } else {
      if (card.nextReviewAt <= now) {
        due++;
      }
      if (card.interval >= 14) {
        mastered++;
      } else {
        learning++;
      }
    }
  }

  return { due, newWords, learning, mastered, total: words.length };
}

export function buildSrsSessionQueue(
  words: VocabWord[],
  store: SrsStore,
  maxNewPerSession: number = 12,
  maxDuePerSession: number = 20,
  now: number = Date.now()
): VocabWord[] {
  const dueList = words
    .filter((w) => store[w.id] && store[w.id].nextReviewAt <= now)
    .sort((a, b) => store[a.id].nextReviewAt - store[b.id].nextReviewAt)
    .slice(0, maxDuePerSession);

  const newList = words.filter((w) => !store[w.id]).slice(0, maxNewPerSession);

  return [...dueList, ...newList];
}

// =========================================================================
// REAL DAILY STREAK TRACKER
// =========================================================================
export function getStreakDays(): number {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return 1;
    const { streak, lastDate } = JSON.parse(raw);
    const today = getTodayKey();
    if (lastDate === today) return Math.max(1, streak || 1);

    const last = new Date(lastDate + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    const diffDays = Math.round((now.getTime() - last.getTime()) / DAY_MS);
    if (diffDays === 1) return Math.max(1, streak || 1);
    return 0;
  } catch {
    return 1;
  }
}

export function touchDailyStreak(): number {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) {
      localStorage.setItem(STREAK_KEY, JSON.stringify({ streak: 1, lastDate: today }));
      return 1;
    }
    const { streak, lastDate } = JSON.parse(raw);
    if (lastDate === today) return Math.max(1, streak || 1);

    const last = new Date(lastDate + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    const diffDays = Math.round((now.getTime() - last.getTime()) / DAY_MS);
    const nextStreak = diffDays === 1 ? (streak || 0) + 1 : 1;
    localStorage.setItem(STREAK_KEY, JSON.stringify({ streak: nextStreak, lastDate: today }));
    return nextStreak;
  } catch {
    return 1;
  }
}
