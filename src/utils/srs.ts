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
// REAL DAILY STREAK TRACKER WITH BREAK DETECTION & RECOVERY
// =========================================================================
export interface StreakData {
  streak: number;
  lastDate: string;
  lostStreak: number;
  lostDate: string;
  todayDate: string;
  todayXp: number;
  history: string[];
}

export const STREAK_RECOVER_STUDY_XP = 30;
export const STREAK_RECOVER_COST_XP = 50;

export function diffDateDays(fromYmd: string, toYmd: string): number {
  if (!fromYmd || !toYmd) return 999;
  const [fy, fm, fd] = fromYmd.split('-').map(Number);
  const [ty, tm, td] = toYmd.split('-').map(Number);
  if (!fy || !fm || !fd || !ty || !tm || !td) return 999;
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / DAY_MS);
}

export function offsetYmd(ymd: string, deltaDays: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const ry = dt.getUTCFullYear();
  const rm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const rd = String(dt.getUTCDate()).padStart(2, '0');
  return `${ry}-${rm}-${rd}`;
}

export function evaluateStreakData(
  raw?: Partial<StreakData> | null,
  today: string = getTodayKey()
): StreakData {
  const baseHistory = Array.isArray(raw?.history)
    ? Array.from(new Set(raw!.history.filter((d) => typeof d === 'string' && d.length === 10)))
        .sort()
        .slice(-60)
    : [];

  let streak = Math.max(0, Number(raw?.streak || 0));
  const lastDate = typeof raw?.lastDate === 'string' ? raw.lastDate : '';
  let lostStreak = Math.max(0, Number(raw?.lostStreak || 0));
  let lostDate = typeof raw?.lostDate === 'string' ? raw.lostDate : '';
  const todayDate = today;
  const todayXp = raw?.todayDate === today ? Math.max(0, Number(raw?.todayXp || 0)) : 0;

  if (!lastDate) {
    streak = 0;
  } else {
    const gap = diffDateDays(lastDate, today);
    if (gap < 0) {
      // Clock anomaly guard: keep streak as-is
    } else if (gap >= 2) {
      // Missed at least one full day without studying -> streak is lost and saved for recovery
      if (streak > 0) {
        lostStreak = Math.max(lostStreak, streak);
        lostDate = lastDate;
        streak = 0;
      }
    }
  }

  // Expire very old lost streak (> 14 days) or once current streak surpasses it
  if (lostStreak > 0 && (streak >= lostStreak || (lostDate && diffDateDays(lostDate, today) > 14))) {
    lostStreak = 0;
    lostDate = '';
  }

  // Ensure lastDate is included in history if valid
  if (lastDate && !baseHistory.includes(lastDate)) {
    baseHistory.push(lastDate);
    baseHistory.sort();
  }

  return {
    streak,
    lastDate,
    lostStreak,
    lostDate,
    todayDate,
    todayXp,
    history: baseHistory.slice(-60)
  };
}

export function saveStreakData(data: StreakData): void {
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export function getStreakData(): StreakData {
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) {
      return evaluateStreakData(null);
    }
    const parsed = JSON.parse(raw);
    const evaluated = evaluateStreakData(parsed);
    // Persist if date rolled over or streak broke due to missed day(s)
    if (
      parsed.streak !== evaluated.streak ||
      parsed.lostStreak !== evaluated.lostStreak ||
      parsed.todayDate !== evaluated.todayDate
    ) {
      saveStreakData(evaluated);
    }
    return evaluated;
  } catch {
    return evaluateStreakData(null);
  }
}

export function getStreakDays(): number {
  return getStreakData().streak;
}

export function touchDailyStreak(xpGained: number = 0): StreakData {
  const today = getTodayKey();
  const prev = getStreakData();
  const nextHistory = [...prev.history];
  if (!nextHistory.includes(today)) {
    nextHistory.push(today);
  }

  let nextStreak = prev.streak;
  if (prev.lastDate === today) {
    nextStreak = Math.max(1, prev.streak);
  } else if (prev.lastDate && diffDateDays(prev.lastDate, today) === 1) {
    nextStreak = Math.max(1, (prev.streak || 0) + 1);
  } else {
    nextStreak = 1;
  }

  const next: StreakData = {
    streak: nextStreak,
    lastDate: today,
    lostStreak: nextStreak >= prev.lostStreak ? 0 : prev.lostStreak,
    lostDate: nextStreak >= prev.lostStreak ? '' : prev.lostDate,
    todayDate: today,
    todayXp: prev.todayXp + Math.max(0, xpGained),
    history: nextHistory.sort().slice(-60)
  };

  saveStreakData(next);
  return next;
}

export function restoreLostStreak(
  method: 'study' | 'xp',
  currentTotalXp: number
): { ok: boolean; data: StreakData; xpSpent: number } {
  const today = getTodayKey();
  const yesterday = offsetYmd(today, -1);
  const current = getStreakData();

  if (current.lostStreak <= 0) {
    return { ok: false, data: current, xpSpent: 0 };
  }

  if (method === 'study' && current.todayXp < STREAK_RECOVER_STUDY_XP) {
    return { ok: false, data: current, xpSpent: 0 };
  }

  if (method === 'xp' && currentTotalXp < STREAK_RECOVER_COST_XP) {
    return { ok: false, data: current, xpSpent: 0 };
  }

  const alreadyStudiedToday = current.lastDate === today;
  const restoredStreak =
    alreadyStudiedToday || method === 'study'
      ? Math.max(current.streak, current.lostStreak + 1)
      : current.lostStreak;
  const nextLastDate = alreadyStudiedToday || method === 'study' ? today : yesterday;

  const historySet = new Set(current.history);
  historySet.add(yesterday);
  if (nextLastDate === today) historySet.add(today);

  const next: StreakData = {
    streak: restoredStreak,
    lastDate: nextLastDate,
    lostStreak: 0,
    lostDate: '',
    todayDate: today,
    todayXp: current.todayXp,
    history: Array.from(historySet).sort().slice(-60)
  };

  saveStreakData(next);
  return {
    ok: true,
    data: next,
    xpSpent: method === 'xp' ? STREAK_RECOVER_COST_XP : 0
  };
}
