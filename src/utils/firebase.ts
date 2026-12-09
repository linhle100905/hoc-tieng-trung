import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  Unsubscribe
} from 'firebase/firestore';
import {
  SrsStore,
  StreakData,
  loadSrsStore,
  saveSrsStore,
  getTodayKey,
  getStreakData,
  evaluateStreakData,
  saveStreakData
} from './srs';

const firebaseConfig = {
  apiKey: 'AIzaSyA-imGhVAJ3h_kzZSH-datgB0yOjo5bWh4',
  authDomain: 'tiengtrung-6162a.firebaseapp.com',
  projectId: 'tiengtrung-6162a',
  storageBucket: 'tiengtrung-6162a.firebasestorage.app',
  messagingSenderId: '19928350133',
  appId: '1:19928350133:web:9c6e08b20bd3036363adfc',
  measurementId: 'G-XK3KNWYGV4'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const CLOUD_SYNC_EVENT = 'tiengtrung-cloud-sync';
const VIRTUAL_EMAIL_DOMAIN = 'tiengtrung.app';

export interface CloudProgress {
  displayName: string;
  username: string;
  unlockedLevel: number;
  completedChaptersByLevel: Record<number, number[]>;
  completedSubChaptersByLevel?: Record<number, string[]>;
  completedLevelReviews?: number[];
  masteredWordIds: number[];
  completedGrammarIds: number[];
  srsStore: SrsStore;
  totalXp: number;
  streakDays: number;
  lastStudyDate: string;
  lostStreak?: number;
  lostDate?: string;
  todayDate?: string;
  todayXp?: number;
  studyHistory?: string[];
  updatedAt: number;
}

export function normalizeUsernameToEmail(rawInput: string): { email: string; username: string } {
  const cleaned = rawInput.trim().toLowerCase();
  if (!cleaned) {
    throw new Error('Vui lòng nhập tên tài khoản.');
  }
  if (cleaned.includes('@')) {
    return { email: cleaned, username: cleaned.split('@')[0] };
  }
  if (!/^[a-z0-9._-]{3,24}$/.test(cleaned)) {
    throw new Error(
      'Tên tài khoản dài 3–24 ký tự, chỉ dùng chữ không dấu (a–z), số (0–9), dấu chấm hoặc gạch dưới.'
    );
  }
  return { email: `${cleaned}@${VIRTUAL_EMAIL_DOMAIN}`, username: cleaned };
}

export function extractUsername(user: User | null): string {
  if (!user?.email) return '';
  if (user.email.endsWith(`@${VIRTUAL_EMAIL_DOMAIN}`)) {
    return user.email.replace(`@${VIRTUAL_EMAIL_DOMAIN}`, '');
  }
  return user.email;
}

export function formatFirebaseAuthError(err: any): string {
  const code = err?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Tên tài khoản này đã có người đăng ký. Hãy chọn tên khác hoặc chuyển sang Đăng nhập.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Tên tài khoản hoặc mật khẩu chưa đúng. Vui lòng kiểm tra lại.';
    case 'auth/weak-password':
      return 'Mật khẩu quá ngắn. Vui lòng nhập ít nhất 6 ký tự.';
    case 'auth/invalid-email':
      return 'Tên tài khoản không hợp lệ. Chỉ dùng chữ không dấu và số (vd: linh05).';
    case 'auth/too-many-requests':
      return 'Bạn thử quá nhiều lần. Đợi 1 phút rồi thử lại nhé.';
    case 'auth/network-request-failed':
      return 'Không có kết nối mạng. Kiểm tra Wi-Fi/4G rồi thử lại.';
    case 'auth/operation-not-allowed':
      return 'Chưa bật đăng nhập Email/Password trong Firebase Console (Security → Authentication).';
    default:
      return err?.message || 'Đã có lỗi xảy ra, vui lòng thử lại.';
  }
}

export function readLocalProgressSnapshot(displayName = '', username = ''): CloudProgress {
  let completedChaptersByLevel: Record<number, number[]> = {};
  let completedSubChaptersByLevel: Record<number, string[]> = {};
  let completedLevelReviews: number[] = [];
  let masteredWordIds: number[] = [];
  let completedGrammarIds: number[] = [];

  try {
    completedChaptersByLevel = JSON.parse(localStorage.getItem('completed_chapters') || '{}');
  } catch {
    completedChaptersByLevel = {};
  }
  try {
    completedSubChaptersByLevel = JSON.parse(localStorage.getItem('completed_subchapters') || '{}');
  } catch {
    completedSubChaptersByLevel = {};
  }
  try {
    completedLevelReviews = JSON.parse(localStorage.getItem('completed_level_reviews') || '[]');
  } catch {
    completedLevelReviews = [];
  }
  try {
    masteredWordIds = JSON.parse(localStorage.getItem('mastered_words') || '[]');
  } catch {
    masteredWordIds = [];
  }
  try {
    completedGrammarIds = JSON.parse(localStorage.getItem('completed_grammar_ids') || '[]');
  } catch {
    completedGrammarIds = [];
  }

  const streakData = getStreakData();

  return {
    displayName,
    username,
    unlockedLevel: parseInt(localStorage.getItem('unlocked_level') || '1', 10) || 1,
    completedChaptersByLevel,
    completedSubChaptersByLevel,
    completedLevelReviews,
    masteredWordIds,
    completedGrammarIds,
    srsStore: loadSrsStore(),
    totalXp: parseInt(localStorage.getItem('user_xp') || '0', 10) || 0,
    streakDays: streakData.streak,
    lastStudyDate: streakData.lastDate,
    lostStreak: streakData.lostStreak,
    lostDate: streakData.lostDate,
    todayDate: streakData.todayDate,
    todayXp: streakData.todayXp,
    studyHistory: streakData.history,
    updatedAt: Date.now()
  };
}

export function writeLocalProgressSnapshot(data: CloudProgress): void {
  try {
    localStorage.setItem('unlocked_level', String(data.unlockedLevel || 1));
    localStorage.setItem('completed_chapters', JSON.stringify(data.completedChaptersByLevel || {}));
    if (data.completedSubChaptersByLevel) {
      localStorage.setItem('completed_subchapters', JSON.stringify(data.completedSubChaptersByLevel));
    }
    localStorage.setItem('completed_level_reviews', JSON.stringify(data.completedLevelReviews || []));
    localStorage.setItem('mastered_words', JSON.stringify(data.masteredWordIds || []));
    localStorage.setItem('completed_grammar_ids', JSON.stringify(data.completedGrammarIds || []));
    localStorage.setItem('user_xp', String(data.totalXp || 0));

    const evaluatedStreak: StreakData = evaluateStreakData({
      streak: data.streakDays ?? 0,
      lastDate: data.lastStudyDate || '',
      lostStreak: data.lostStreak || 0,
      lostDate: data.lostDate || '',
      todayDate: data.todayDate || getTodayKey(),
      todayXp: data.todayXp || 0,
      history: data.studyHistory || []
    });
    saveStreakData(evaluatedStreak);

    saveSrsStore(data.srsStore || {});
    window.dispatchEvent(new CustomEvent(CLOUD_SYNC_EVENT, { detail: data }));
  } catch {
    // ignore quota error
  }
}

export function mergeCloudAndLocalProgress(local: CloudProgress, cloud: CloudProgress): CloudProgress {
  const mergedChapters: Record<number, number[]> = { ...(cloud.completedChaptersByLevel || {}) };
  for (const [lvlKey, arr] of Object.entries(local.completedChaptersByLevel || {})) {
    const num = Number(lvlKey);
    const combined = new Set([...(mergedChapters[num] || []), ...(arr || [])]);
    mergedChapters[num] = Array.from(combined).sort((a, b) => a - b);
  }

  const mergedSubChapters: Record<number, string[]> = { ...(cloud.completedSubChaptersByLevel || {}) };
  for (const [lvlKey, arr] of Object.entries(local.completedSubChaptersByLevel || {})) {
    const num = Number(lvlKey);
    const combined = new Set([...(mergedSubChapters[num] || []), ...(arr || [])]);
    mergedSubChapters[num] = Array.from(combined);
  }

  const mergedLevelReviews = Array.from(
    new Set([...(cloud.completedLevelReviews || []), ...(local.completedLevelReviews || [])])
  ).sort((a, b) => a - b);
  const mergedMastered = Array.from(
    new Set([...(cloud.masteredWordIds || []), ...(local.masteredWordIds || [])])
  );
  const mergedGrammar = Array.from(
    new Set([...(cloud.completedGrammarIds || []), ...(local.completedGrammarIds || [])])
  );

  const mergedSrs: SrsStore = { ...(cloud.srsStore || {}) };
  for (const [idStr, card] of Object.entries(local.srsStore || {})) {
    const id = Number(idStr);
    const existing = mergedSrs[id];
    if (!existing || (card.lastReviewedAt || 0) > (existing.lastReviewedAt || 0)) {
      mergedSrs[id] = card;
    }
  }

  const today = getTodayKey();
  const localEval = evaluateStreakData({
    streak: local.streakDays,
    lastDate: local.lastStudyDate,
    lostStreak: local.lostStreak,
    lostDate: local.lostDate,
    todayDate: local.todayDate,
    todayXp: local.todayXp,
    history: local.studyHistory
  }, today);

  const cloudEval = evaluateStreakData({
    streak: cloud.streakDays,
    lastDate: cloud.lastStudyDate,
    lostStreak: cloud.lostStreak,
    lostDate: cloud.lostDate,
    todayDate: cloud.todayDate,
    todayXp: cloud.todayXp,
    history: cloud.studyHistory
  }, today);

  const useLocalStreak = localEval.lastDate > cloudEval.lastDate;
  const sameDate = localEval.lastDate === cloudEval.lastDate;
  const mergedStreak = sameDate
    ? Math.max(localEval.streak, cloudEval.streak)
    : useLocalStreak
    ? localEval.streak
    : cloudEval.streak;
  const mergedLastDate = useLocalStreak ? localEval.lastDate : cloudEval.lastDate || localEval.lastDate;

  let mergedLostStreak = Math.max(localEval.lostStreak, cloudEval.lostStreak);
  let mergedLostDate = localEval.lostStreak >= cloudEval.lostStreak ? localEval.lostDate : cloudEval.lostDate;
  if (mergedStreak >= mergedLostStreak) {
    mergedLostStreak = 0;
    mergedLostDate = '';
  }

  const mergedHistory = Array.from(new Set([...localEval.history, ...cloudEval.history]))
    .sort()
    .slice(-60);

  return {
    displayName: cloud.displayName || local.displayName,
    username: cloud.username || local.username,
    unlockedLevel: Math.max(local.unlockedLevel || 1, cloud.unlockedLevel || 1),
    completedChaptersByLevel: mergedChapters,
    completedSubChaptersByLevel: mergedSubChapters,
    completedLevelReviews: mergedLevelReviews,
    masteredWordIds: mergedMastered,
    completedGrammarIds: mergedGrammar,
    srsStore: mergedSrs,
    totalXp: Math.max(local.totalXp || 0, cloud.totalXp || 0),
    streakDays: mergedStreak,
    lastStudyDate: mergedLastDate,
    lostStreak: mergedLostStreak,
    lostDate: mergedLostDate,
    todayDate: today,
    todayXp: Math.max(localEval.todayXp, cloudEval.todayXp),
    studyHistory: mergedHistory,
    updatedAt: Date.now()
  };
}

export async function registerAccount(
  displayName: string,
  rawUsername: string,
  password: string
): Promise<User> {
  const trimmedName = displayName.trim();
  if (trimmedName.length < 2) {
    throw new Error('Vui lòng nhập tên hiển thị (ít nhất 2 ký tự).');
  }
  if (password.length < 6) {
    throw new Error('Mật khẩu cần ít nhất 6 ký tự.');
  }

  const { email, username } = normalizeUsernameToEmail(rawUsername);
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: trimmedName });

  // Upload current local progress immediately so nothing is lost
  const initialData = readLocalProgressSnapshot(trimmedName, username);
  await setDoc(doc(db, 'users', cred.user.uid), initialData, { merge: true });
  return cred.user;
}

export async function loginAccount(rawUsername: string, password: string): Promise<User> {
  const { email, username } = normalizeUsernameToEmail(rawUsername);
  const cred = await signInWithEmailAndPassword(auth, email, password);

  // Pull cloud progress & merge if cloud doc exists; otherwise initialize from local
  const userRef = doc(db, 'users', cred.user.uid);
  const snap = await getDoc(userRef);
  const local = readLocalProgressSnapshot(cred.user.displayName || username, username);

  if (snap.exists()) {
    const cloud = snap.data() as CloudProgress;
    const merged = mergeCloudAndLocalProgress(local, cloud);
    writeLocalProgressSnapshot(merged);
    await setDoc(userRef, merged, { merge: true });
  } else {
    await setDoc(userRef, local, { merge: true });
  }

  return cred.user;
}

export function clearLocalProgressCache(): void {
  const keys = [
    'unlocked_level',
    'completed_chapters',
    'mastered_words',
    'completed_grammar_ids',
    'user_xp',
    'chinese_streak_v1',
    'chinese_srs_store_v1',
    'chinese_srs_daily_v1'
  ];
  for (const k of keys) {
    try {
      localStorage.removeItem(k);
    } catch {
      // ignore
    }
  }
  window.dispatchEvent(new CustomEvent(CLOUD_SYNC_EVENT, { detail: null }));
}

export async function logoutAccount(): Promise<void> {
  await signOut(auth);
  clearLocalProgressCache();
}

export async function requestPasswordReset(rawEmail: string): Promise<void> {
  const cleaned = rawEmail.trim().toLowerCase();
  if (!cleaned || !cleaned.includes('@') || !cleaned.includes('.')) {
    throw new Error(
      'Vui lòng nhập đúng địa chỉ Email (vd: tenban@gmail.com) bạn đã dùng để đăng ký. (Tài khoản dạng tên ngắn không gắn Email sẽ không nhận được thư đặt lại mật khẩu).'
    );
  }
  await sendPasswordResetEmail(auth, cleaned);
}

export async function updateAccountDisplayName(user: User, newName: string): Promise<void> {
  const trimmed = newName.trim();
  if (trimmed.length < 2) {
    throw new Error('Tên hiển thị cần ít nhất 2 ký tự.');
  }
  await updateProfile(user, { displayName: trimmed });
  await setDoc(
    doc(db, 'users', user.uid),
    { displayName: trimmed, updatedAt: Date.now() },
    { merge: true }
  );
}

export async function saveProgressToCloud(user: User): Promise<void> {
  const username = extractUsername(user);
  const snapshot = readLocalProgressSnapshot(user.displayName || username, username);
  await setDoc(doc(db, 'users', user.uid), snapshot, { merge: true });
}

export function subscribeToCloudProgress(
  user: User,
  onData: (data: CloudProgress) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const userRef = doc(db, 'users', user.uid);
  return onSnapshot(
    userRef,
    (snap) => {
      if (snap.exists()) {
        const cloud = snap.data() as CloudProgress;
        onData(cloud);
      }
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export { onAuthStateChanged };
export type { User };
