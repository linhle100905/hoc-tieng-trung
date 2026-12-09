import React, { useState, useEffect, useMemo, useRef } from 'react';
import { HSK1_VOCAB, VocabWord } from './data/hsk1';
import { HSK2_VOCAB } from './data/hsk2';
import { HSK3_VOCAB } from './data/hsk3';
import { LearningLevel } from './data/conversations';
import { InteractiveLesson } from './data/lessonExercises';
import { ALL_LEVEL_CHAPTERS, LessonChapter, LessonSubUnit, buildLevelReviewLesson } from './data/lessonChapters';
import { Flashcard } from './components/Flashcard';
import { HanziWriterCard } from './components/HanziWriterCard';
import { RoadmapView } from './components/RoadmapView';
import { DialogueView } from './components/DialogueView';
import { InteractiveLessonView } from './components/InteractiveLessonView';
import { VocabDictionaryModal } from './components/VocabDictionaryModal';
import { GrammarBuilderView } from './components/GrammarBuilderView';
import { SRSReviewView } from './components/SRSReviewView';
import { BlindReflexView } from './components/BlindReflexView';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import confetti from 'canvas-confetti';
import { AuthModal } from './components/AuthModal';
import { StreakModal } from './components/StreakModal';
import { soundFx } from './utils/soundFx';
import {
  StreakData,
  evaluateStreakData,
  getStreakData,
  getTodayKey,
  restoreLostStreak,
  saveStreakData,
  touchDailyStreak
} from './utils/srs';
import { useLanguage } from './utils/i18n';
import {
  auth,
  User,
  onAuthStateChanged,
  subscribeToCloudProgress,
  saveProgressToCloud,
  writeLocalProgressSnapshot,
  extractUsername
} from './utils/firebase';
import {
  Map,
  BookOpen,
  PenTool,
  Flame,
  Sparkles,
  Menu,
  ChevronDown,
  Check,
  X,
  HelpCircle,
  Search,
  Puzzle,
  Headphones,
  Brain,
  User as UserIcon,
  Cloud
} from 'lucide-react';

type TabType = 'roadmap' | 'grammar' | 'reflex' | 'vocab' | 'srs';
type HskLevelType = 'HSK 1' | 'HSK 2' | 'HSK 3';
type VocabSubMode = 'flashcard' | 'write';

const TOTAL_LEVELS = 28;

export const App: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [currentTab, setCurrentTab] = useState<TabType>('roadmap');
  const [selectedHskLevel, setSelectedHskLevel] = useState<HskLevelType>('HSK 1');
  const [vocabSubMode, setVocabSubMode] = useState<VocabSubMode>('flashcard');

  // Unlocked level progression (1..24)
  const [unlockedLevel, setUnlockedLevel] = useState<number>(() => {
    const saved = localStorage.getItem('unlocked_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  // Completed chapters per level: { [levelNumber]: [1, 2, ...] }
  const [completedChaptersByLevel, setCompletedChaptersByLevel] = useState<Record<number, number[]>>(() => {
    try {
      const saved = localStorage.getItem('completed_chapters');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore corrupted storage
    }
    return {};
  });

  // Completed sub-units per level: { [levelNumber]: ['1.1', '1.2', ...] }
  const [completedSubChaptersByLevel, setCompletedSubChaptersByLevel] = useState<Record<number, string[]>>(() => {
    try {
      const saved = localStorage.getItem('completed_subchapters');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore corrupted storage
    }
    return {};
  });

  // Completed post-level comprehensive reviews: [0, 1, 2, ...]
  const [completedLevelReviews, setCompletedLevelReviews] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('completed_level_reviews');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore corrupted storage
    }
    return [];
  });

  // Full-screen interactive modes + remembered Roadmap level modal so Back returns to the level's Duolingo map
  const [activeInteractiveLesson, setActiveInteractiveLesson] = useState<InteractiveLesson | null>(null);
  const [activeDialogueLevel, setActiveDialogueLevel] = useState<LearningLevel | null>(null);
  const [roadmapPreviewLevel, setRoadmapPreviewLevel] = useState<number | null>(null);

  // Vocab card index & floating ☰ menu
  const [wordIndex, setWordIndex] = useState<number>(0);
  const [showVocabMenu, setShowVocabMenu] = useState(false);
  const activeVocabItemRef = useRef<HTMLButtonElement | null>(null);

  const [masteredWordIds, setMasteredWordIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('mastered_words');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [totalXp, setTotalXp] = useState<number>(() => {
    const saved = localStorage.getItem('user_xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [streakData, setStreakData] = useState<StreakData>(() => getStreakData());
  const streakDays = streakData.streak;
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [showPwaTip, setShowPwaTip] = useState(false);
  const [showDictionary, setShowDictionary] = useState(false);

  // Firebase Auth & Real-Time Cloud Sync state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userDisplayName, setUserDisplayName] = useState<string>('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [syncError, setSyncError] = useState('');
  const isApplyingCloudRef = useRef(false);
  const prevUserIdRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);

  // Active HSK vocab list
  const currentVocabList: VocabWord[] =
    selectedHskLevel === 'HSK 2'
      ? HSK2_VOCAB
      : selectedHskLevel === 'HSK 3'
      ? HSK3_VOCAB
      : HSK1_VOCAB;

  const currentWord: VocabWord = currentVocabList[wordIndex] || currentVocabList[0];

  // Auto-scroll active vocab word into center when ☰ menu opens
  useEffect(() => {
    if (showVocabMenu) {
      activeVocabItemRef.current?.scrollIntoView({ block: 'center' });
    }
  }, [showVocabMenu]);

  useEffect(() => {
    setShowVocabMenu(false);
  }, [currentTab, selectedHskLevel, vocabSubMode]);

  useEffect(() => {
    setShowPwaTip(false);
  }, [currentTab, showAuthModal, showStreakModal]);

  useEffect(() => {
    localStorage.setItem('unlocked_level', unlockedLevel.toString());
  }, [unlockedLevel]);

  useEffect(() => {
    localStorage.setItem('completed_chapters', JSON.stringify(completedChaptersByLevel));
  }, [completedChaptersByLevel]);

  useEffect(() => {
    localStorage.setItem('completed_subchapters', JSON.stringify(completedSubChaptersByLevel));
  }, [completedSubChaptersByLevel]);

  useEffect(() => {
    localStorage.setItem('completed_level_reviews', JSON.stringify(completedLevelReviews));
  }, [completedLevelReviews]);

  useEffect(() => {
    localStorage.setItem('mastered_words', JSON.stringify(masteredWordIds));
  }, [masteredWordIds]);

  useEffect(() => {
    localStorage.setItem('user_xp', totalXp.toString());
  }, [totalXp]);

  // Listen to Firebase Auth state & subscribe to real-time Firestore progress
  useEffect(() => {
    let unsubCloud: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      const wasLoggedIn = prevUserIdRef.current !== null;
      prevUserIdRef.current = user ? user.uid : null;
      setCurrentUser(user);
      setUserDisplayName(user ? user.displayName || extractUsername(user) : '');

      if (unsubCloud) {
        unsubCloud();
        unsubCloud = null;
      }

      if (user) {
        setSyncStatus('syncing');
        setSyncError('');
        unsubCloud = subscribeToCloudProgress(
          user,
          (cloud) => {
            isApplyingCloudRef.current = true;
            writeLocalProgressSnapshot(cloud);
            setUnlockedLevel(cloud.unlockedLevel || 1);
            setCompletedChaptersByLevel(cloud.completedChaptersByLevel || {});
            setCompletedSubChaptersByLevel(cloud.completedSubChaptersByLevel || {});
            setCompletedLevelReviews(cloud.completedLevelReviews || []);
            setMasteredWordIds(cloud.masteredWordIds || []);
            setTotalXp(cloud.totalXp || 0);
            setStreakData(getStreakData());
            if (cloud.displayName) setUserDisplayName(cloud.displayName);
            setSyncStatus('synced');
            setSyncError('');
            setTimeout(() => {
              isApplyingCloudRef.current = false;
            }, 200);
          },
          (err) => {
            setSyncStatus('error');
            setSyncError(
              err.message.includes('permission')
                ? 'Chưa cấp quyền Firestore Rules trong Firebase Console.'
                : 'Không kết nối được kho lưu Cloud.'
            );
          }
        );
      } else {
        setSyncStatus('idle');
        if (wasLoggedIn) {
          // Reset state cleanly after Logout so another user on the same phone starts fresh
          setUnlockedLevel(1);
          setCompletedChaptersByLevel({});
          setCompletedSubChaptersByLevel({});
          setCompletedLevelReviews([]);
          setMasteredWordIds([]);
          setTotalXp(0);
          saveStreakData(evaluateStreakData(null));
          setStreakData(getStreakData());
        } else if (!sessionStorage.getItem('dismissed_auth_modal')) {
          setShowAuthModal(true);
        }
      }
    });

    return () => {
      unsubAuth();
      if (unsubCloud) unsubCloud();
    };
  }, []);

  // Auto-push local changes to Firestore (debounced) when logged in
  const scheduleCloudPush = () => {
    if (!currentUser || isApplyingCloudRef.current) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(async () => {
      try {
        setSyncStatus('syncing');
        await saveProgressToCloud(currentUser);
        setSyncStatus('synced');
        setSyncError('');
      } catch (err: any) {
        setSyncStatus('error');
        setSyncError(
          err?.message?.includes('permission')
            ? 'Chưa bật quyền Firestore Rules trong Firebase Console.'
            : 'Chưa đồng bộ được, sẽ tự thử lại khi có mạng.'
        );
      }
    }, 550);
  };

  useEffect(() => {
    scheduleCloudPush();
  }, [
    unlockedLevel,
    completedChaptersByLevel,
    completedSubChaptersByLevel,
    completedLevelReviews,
    masteredWordIds,
    totalXp,
    streakData,
    currentUser
  ]);

  // Re-evaluate streak when returning to the app (catches midnight/day rollover on PWA)
  useEffect(() => {
    const syncStreakOnResume = () => {
      if (document.visibilityState === 'visible') {
        setStreakData(getStreakData());
      }
    };
    window.addEventListener('focus', syncStreakOnResume);
    document.addEventListener('visibilitychange', syncStreakOnResume);
    return () => {
      window.removeEventListener('focus', syncStreakOnResume);
      document.removeEventListener('visibilitychange', syncStreakOnResume);
    };
  }, []);

  useEffect(() => {
    const onLocalSubChange = () => scheduleCloudPush();
    window.addEventListener('tiengtrung-local-change', onLocalSubChange);
    return () => window.removeEventListener('tiengtrung-local-change', onLocalSubChange);
  }, [currentUser]);

  const totalCompletedChaptersCount = useMemo(
    () =>
      Object.values(completedChaptersByLevel).reduce((sum, arr) => sum + (arr?.length || 0), 0),
    [completedChaptersByLevel]
  );

  const awardXp = (points: number) => {
    setTotalXp((prev) => prev + points);
    setStreakData(touchDailyStreak(points));
  };

  const handleRestoreStreak = (method: 'study' | 'xp') => {
    const res = restoreLostStreak(method, totalXp);
    if (!res.ok) return;
    if (res.xpSpent > 0) {
      setTotalXp((prev) => Math.max(0, prev - res.xpSpent));
    }
    setStreakData(res.data);
    soundFx.playLevelUp();
    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.55 },
      colors: ['#fb7185', '#f472b6', '#fbbf24', '#34d399']
    });
    window.dispatchEvent(new Event('tiengtrung-local-change'));
  };

  const handleNextWord = () => {
    if (wordIndex < currentVocabList.length - 1) {
      setWordIndex((prev) => prev + 1);
    } else {
      setWordIndex(0);
    }
  };

  const handleMastered = (id: number) => {
    if (!masteredWordIds.includes(id)) {
      setMasteredWordIds((prev) => [...prev, id]);
      awardXp(15);
    } else {
      setStreakData(touchDailyStreak(0));
    }
    handleNextWord();
  };

  const handleNeedReview = (id: number) => {
    setMasteredWordIds((prev) => prev.filter((item) => item !== id));
    handleNextWord();
  };

  const handleInteractiveComplete = (xpEarned: number) => {
    awardXp(xpEarned);
    if (!activeInteractiveLesson) return;

    const lvlNum = activeInteractiveLesson.levelNumber;
    const chNum = activeInteractiveLesson.chapterNumber;
    const subUnitId = activeInteractiveLesson.subUnitId;

    if (activeInteractiveLesson.lessonKind === 'levelReview') {
      setCompletedLevelReviews((prev) =>
        prev.includes(lvlNum) ? prev : [...prev, lvlNum].sort((a, b) => a - b)
      );
      if (lvlNum >= unlockedLevel) {
        setUnlockedLevel(Math.min(TOTAL_LEVELS + 1, lvlNum + 1));
      }
      return;
    }

    if (chNum) {
      let allSubUnitsInChapterDone = true;
      if (subUnitId) {
        const chapterObj = (ALL_LEVEL_CHAPTERS[lvlNum] || []).find((c) => c.chapterNumber === chNum);
        const chapterSubIds = chapterObj?.subUnits.map((su) => su.subUnitId) || [];
        const existingSubs = completedSubChaptersByLevel[lvlNum] || [];
        const nextSubs = existingSubs.includes(subUnitId)
          ? existingSubs
          : [...existingSubs, subUnitId];
        setCompletedSubChaptersByLevel((prev) => ({
          ...prev,
          [lvlNum]: nextSubs
        }));
        allSubUnitsInChapterDone =
          chapterSubIds.length === 0 || chapterSubIds.every((id) => nextSubs.includes(id));
      }

      if (allSubUnitsInChapterDone) {
        setCompletedChaptersByLevel((prev) => {
          const existing = prev[lvlNum] || [];
          const updated = existing.includes(chNum)
            ? existing
            : [...existing, chNum].sort((a, b) => a - b);
          return { ...prev, [lvlNum]: updated };
        });
      }
    } else if (lvlNum >= unlockedLevel) {
      setUnlockedLevel(Math.min(TOTAL_LEVELS + 1, lvlNum + 1));
    }
  };

  const handleDialogueCompleted = (completedLevelNum: number, xpEarned: number) => {
    awardXp(xpEarned);
    const chNums = (ALL_LEVEL_CHAPTERS[completedLevelNum] || []).map((c) => c.chapterNumber);
    setCompletedChaptersByLevel((prev) => ({
      ...prev,
      [completedLevelNum]: chNums.length ? chNums : [1, 2, 3, 4, 5, 6]
    }));
    if (completedLevelNum >= unlockedLevel) {
      setUnlockedLevel(Math.min(TOTAL_LEVELS + 1, completedLevelNum + 1));
    }
  };

  const isFullScreenLesson = activeInteractiveLesson !== null || activeDialogueLevel !== null;

  return (
    <div className="fixed inset-0 w-full h-full app-outer-bg flex justify-center overflow-hidden">
      <div className="h-full w-full bg-pink-50 text-rose-950 flex flex-col max-w-md relative shadow-2xl shadow-pink-300/40 overflow-hidden border-x border-pink-200/80 select-none">
        {/* TOP HEADER (Soft Blush Pink Glass — tách riêng khỏi ảnh nền) */}
        {!isFullScreenLesson && (
          <header className="shrink-0 px-2.5 safe-area-header pb-2.5 bg-pink-50/95 backdrop-blur-md z-30 border-b border-pink-200/90 shadow-sm">
            <div className="flex items-center justify-between gap-1">
              {/* Logo & Brand (xếp gọn 2 tầng để không bao giờ bị cắt chữ Ải 1/24) */}
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-pink-400 to-rose-400 flex items-center justify-center font-bold text-base text-white shadow-md shadow-pink-300/50 shrink-0">
                  中
                </div>
                <div className="min-w-0 leading-tight">
                  <h1 className="text-[12.5px] font-extrabold tracking-tight text-rose-950 whitespace-nowrap leading-tight">
                    {t('Tiếng Trung', '学中文')}
                  </h1>
                  <span className="inline-block text-[10px] font-mono font-bold text-rose-500 whitespace-nowrap leading-tight">
                    {t(`Ải ${Math.min(unlockedLevel, TOTAL_LEVELS)}/${TOTAL_LEVELS}`, `第${Math.min(unlockedLevel, TOTAL_LEVELS)}/${TOTAL_LEVELS}关`)}
                  </span>
                </div>
              </div>

              {/* Stats badges: Streak, XP, Language Switch, Account & Help */}
              <div className="flex items-center gap-1 shrink-0">
                {(() => {
                  const studiedToday = streakData.lastDate === getTodayKey() && streakData.streak > 0;
                  const hasLostStreak = streakData.lostStreak > 0;
                  return (
                    <button
                      type="button"
                      onClick={() => setShowStreakModal(true)}
                      className={`relative flex items-center gap-0.5 px-1.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition active:scale-95 border ${
                        hasLostStreak
                          ? 'bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100'
                          : studiedToday
                          ? 'bg-rose-50 border-pink-200 text-rose-600 hover:bg-rose-100'
                          : 'bg-white/80 border-pink-200/80 text-rose-400 hover:bg-rose-50'
                      }`}
                      title={
                        hasLostStreak
                          ? t(
                              `Mất chuỗi ${streakData.lostStreak} ngày — Nhấn để khôi phục`,
                              `已断签 ${streakData.lostStreak} 天 — 点击恢复`
                            )
                          : t('Chuỗi ngày học liên tiếp (nhấn để xem chi tiết)', '连续学习天数（点击查看详情）')
                      }
                    >
                      <Flame
                        className={`w-3 h-3 shrink-0 ${
                          hasLostStreak
                            ? 'text-amber-500 fill-amber-300'
                            : studiedToday
                            ? 'text-rose-500 fill-rose-400'
                            : 'text-rose-300 fill-rose-100'
                        }`}
                      />
                      <span>{streakDays}</span>
                      {hasLostStreak && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-rose-500 ml-0.5 animate-pulse"
                          aria-label={t('Có thể khôi phục chuỗi', '可恢复连胜')}
                        />
                      )}
                    </button>
                  );
                })()}

                <div className="flex items-center gap-0.5 bg-pink-50 border border-pink-200 px-1.5 py-1 rounded-xl text-pink-600 text-[11px] font-bold whitespace-nowrap">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{totalXp}</span>
                </div>

                <button
                  onClick={toggleLang}
                  className="px-1.5 py-1 rounded-xl bg-white hover:bg-pink-100 border border-pink-300 text-rose-700 text-[11px] font-extrabold whitespace-nowrap transition active:scale-95 shrink-0"
                  title={t('Chuyển giao diện sang Tiếng Trung (中文)', '切换界面为越南语 (VI)')}
                >
                  {lang === 'vi' ? 'VI' : '中文'}
                </button>

                <button
                  onClick={() => setShowAuthModal(true)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-xl text-[11px] font-bold border transition active:scale-95 whitespace-nowrap ${
                    currentUser
                      ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white border-pink-300 shadow-sm'
                      : 'bg-white text-rose-600 border-pink-300 hover:bg-pink-50'
                  }`}
                  title={
                    currentUser
                      ? `${t('Tài khoản:', '账号：')} ${userDisplayName}`
                      : t('Đăng nhập / Tạo tài khoản', '登录 / 注册账号')
                  }
                >
                  {currentUser ? (
                    <>
                      <Cloud className="w-3 h-3 shrink-0" />
                      <span className="max-w-[48px] truncate">{userDisplayName || t('Tôi', '我')}</span>
                    </>
                  ) : (
                    <>
                      <UserIcon className="w-3 h-3 shrink-0" />
                      <span>{t('Đăng nhập', '登录')}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowPwaTip((v) => !v)}
                  className={`p-1 rounded-full transition active:scale-95 shrink-0 ${
                    showPwaTip
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm'
                      : 'text-rose-400 hover:text-rose-700 hover:bg-pink-100/70'
                  }`}
                  title={t('Hướng dẫn', '使用指南')}
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>
        )}

        {/* MAIN CONTENT REGION: ảnh nền chỉ nằm trọn trong vùng giữa (không tính Header & Menu dưới) và được đẩy lên cao */}
        <div className="relative flex-1 min-h-0 overflow-hidden">
          {/* PWA Install, Study Tip & 4-Step Hanzi Reading Guide Overlay (nổi đè, giữ nguyên vị trí & làm mờ nền bên dưới) */}
          {showPwaTip && (
            <>
              <div
                onClick={() => setShowPwaTip(false)}
                className="absolute inset-0 z-40 bg-pink-50/80 backdrop-blur-[2px] animate-fade-in"
              />
              <div className="absolute top-2.5 left-2.5 right-2.5 z-[45] p-3.5 rounded-2xl bg-white border-2 border-pink-300 text-xs text-rose-950 animate-fade-in space-y-2.5 shadow-2xl shadow-rose-900/20 max-h-[84%] overflow-y-auto smooth-scroll">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold text-rose-600 leading-snug">
                    🎯 {t(
                      'Công thức 45 phút/ngày đạt giao tiếp & nhắn Pinyin trong 3 tháng:',
                      '每天 45 分钟，3 个月掌握中文口语与拼音打字：'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowPwaTip(false)}
                    className="p-1 rounded-full bg-pink-100 hover:bg-pink-200 text-rose-600 shrink-0 transition active:scale-95"
                    aria-label={t('Đóng hướng dẫn', '关闭指南')}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-rose-800 leading-relaxed">
                  {t(
                    '15p Lộ trình (24 ải + Ôn ải) → 10p Ngữ pháp ghép câu → 10p Ôn SRS (SM-2) → 10p Phản xạ mù chữ.',
                    '15分钟 路线闯关(24关+总复习) → 10分钟 语法造句 → 10分钟 间隔复习(SRS) → 10分钟 盲听反应。'
                  )}
                </p>

                <div className="border-t border-pink-200 pt-2 space-y-1">
                  <p className="font-bold text-rose-600">
                    👁️ {t(
                      '4 bước nhìn nhận & tự đọc được Chữ Hán (Cai Pinyin):',
                      '4 步独立认读汉字技巧（摆脱拼音依赖）：'
                    )}
                  </p>
                  <ul className="space-y-1 text-[11.5px] text-rose-900 leading-relaxed list-disc pl-4">
                    <li>
                      <strong>{t('Nhìn khối Bộ thủ:', '先认部首结构：')}</strong>{' '}
                      {t(
                        'Tách chữ thành 2–3 khối quen thay vì nhớ nét rời (vd: 好 = 女 phụ nữ + 子 con).',
                        '把字拆成 2–3 个部件记忆，而非死记单个笔画（如 好 = 女 + 子）。'
                      )}
                    </li>
                    <li>
                      <strong>{t('Quy tắc Chữ Hình Thanh (~80%):', '形声字规律（约占80%）：')}</strong>{' '}
                      {t(
                        '1 nửa gợi nghĩa (氵 nước, 亻 người, 讠 lời nói) + 1 nửa gợi âm (请 qǐng, 清 qīng, 情 qíng chung chữ 青).',
                        '一半表义（氵、亻、讠）+ 一半表音（请、清、情 都含 青）。'
                      )}
                    </li>
                    <li>
                      <strong>{t('Bật nút "Ẩn Pinyin" khi học:', '开启“隐藏拼音”练习：')}</strong>{' '}
                      {t(
                        'Trên Thẻ từ, Trắc nghiệm & Hội thoại, nhìn Chữ Hán tự đọc to trước rồi mới bấm loa kiểm tra.',
                        '在词卡、快速测验与对话中先看汉字默读，再点喇叭核对读音。'
                      )}
                    </li>
                    <li>
                      <strong>{t('Khóa mặt chữ bằng gõ Pinyin:', '用拼音打字锁定字形：')}</strong>{' '}
                      {t(
                        'Tập chọn đúng chữ đồng âm (是 / 事 / 市 / 室) ở phần gõ Pinyin & Ôn Ải 48 câu.',
                        '通过拼音选字（是 / 事 / 市 / 室）和每关 48 题总复习巩固字形。'
                      )}
                    </li>
                  </ul>
                </div>

                <p className="text-[11px] text-rose-700/80 leading-relaxed border-t border-pink-200 pt-1.5">
                  📱 {t(
                    'Cài app điện thoại: Mở bằng Safari/Chrome → Chia sẻ → "Thêm vào Màn hình chính".',
                    '安装到手机桌面：用 Safari/Chrome 打开 → 点击分享 → “添加到主屏幕”。'
                  )}
                </p>
              </div>
            </>
          )}
          <div className="absolute inset-0 pointer-events-none overflow-hidden bg-pink-50">
            <img
              src="/bg-hinh.jpg"
              alt=""
              className="w-full h-[120%] object-cover object-center -translate-y-[14%]"
            />
            {/* Lớp phủ hồng phấn thật mỏng để ảnh nền hinh.jpg hiện rõ nét */}
            <div
              className={`absolute inset-0 ${
                isFullScreenLesson
                  ? 'bg-gradient-to-b from-pink-50/35 via-white/22 to-pink-100/38'
                  : 'bg-gradient-to-b from-pink-100/18 via-transparent to-pink-100/22'
              }`}
            />
          </div>

          <main
            className={`relative z-10 h-full overflow-hidden px-4 pt-2.5 pb-1 flex flex-col ${
              isFullScreenLesson ? 'safe-area-header safe-area-bottom pb-2' : ''
            }`}
          >
          {activeInteractiveLesson ? (
            (() => {
              const lvlNum = activeInteractiveLesson.levelNumber;
              const chaptersForLvl = ALL_LEVEL_CHAPTERS[lvlNum] || [];
              const totalChCount = chaptersForLvl.length || (lvlNum === 0 ? 4 : 6);
              const allSubUnits = chaptersForLvl.flatMap((c) => c.subUnits);
              const currentSubId = activeInteractiveLesson.subUnitId;
              const currentSubIdx = currentSubId
                ? allSubUnits.findIndex((su) => su.subUnitId === currentSubId)
                : -1;
              const nextSubUnit =
                currentSubIdx !== -1 && currentSubIdx < allSubUnits.length - 1
                  ? allSubUnits[currentSubIdx + 1]
                  : undefined;

              const currentCh = activeInteractiveLesson.chapterNumber;
              const nextChNum = currentCh && currentCh < totalChCount ? currentCh + 1 : undefined;
              const nextChapterObj = nextChNum
                ? chaptersForLvl.find((c) => c.chapterNumber === nextChNum)
                : undefined;
              const completedForLvl =
                lvlNum > 0 && lvlNum < unlockedLevel && (completedChaptersByLevel[lvlNum] || []).length === 0
                  ? totalChCount
                  : (completedChaptersByLevel[lvlNum] || []).length;

              return (
                <InteractiveLessonView
                  lesson={activeInteractiveLesson}
                  onExit={() => {
                    setRoadmapPreviewLevel(lvlNum);
                    setActiveInteractiveLesson(null);
                  }}
                  onComplete={handleInteractiveComplete}
                  completedChaptersCount={completedForLvl}
                  totalChaptersCount={totalChCount}
                  nextChapterNumber={nextSubUnit?.chapterNumber ?? nextChNum}
                  nextSubUnitLabel={
                    nextSubUnit
                      ? t(`Học tiếp Phần ${nextSubUnit.subUnitId}`, `继续学习第 ${nextSubUnit.subUnitId} 节`)
                      : undefined
                  }
                  onNextChapter={
                    nextSubUnit
                      ? () => setActiveInteractiveLesson(nextSubUnit.lesson)
                      : nextChapterObj
                      ? () => setActiveInteractiveLesson(nextChapterObj.lesson)
                      : undefined
                  }
                  isLevelReviewDone={completedLevelReviews.includes(lvlNum)}
                  onStartLevelReview={() => {
                    const revLesson = buildLevelReviewLesson(lvlNum);
                    if (revLesson) setActiveInteractiveLesson(revLesson);
                  }}
                />
              );
            })()
          ) : activeDialogueLevel ? (
            <DialogueView
              level={activeDialogueLevel}
              onBack={() => {
                setRoadmapPreviewLevel(activeDialogueLevel.levelNumber);
                setActiveDialogueLevel(null);
              }}
              onLevelCompleted={handleDialogueCompleted}
            />
          ) : (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              {currentTab === 'roadmap' && (
                <RoadmapView
                  unlockedLevel={unlockedLevel}
                  completedChaptersByLevel={completedChaptersByLevel}
                  completedSubChaptersByLevel={completedSubChaptersByLevel}
                  completedLevelReviews={completedLevelReviews}
                  openLevelNumber={roadmapPreviewLevel}
                  onOpenLevelChange={setRoadmapPreviewLevel}
                  onStartChapter={(lvl, chapter: LessonChapter, subUnit?: LessonSubUnit) => {
                    setRoadmapPreviewLevel(lvl.levelNumber);
                    setActiveInteractiveLesson(subUnit ? subUnit.lesson : chapter.lesson);
                  }}
                  onStartLevelReview={(level) => {
                    const revLesson = buildLevelReviewLesson(level.levelNumber);
                    if (revLesson) {
                      setRoadmapPreviewLevel(level.levelNumber);
                      setActiveInteractiveLesson(revLesson);
                    }
                  }}
                  onStartDialogue={(level) => {
                    setRoadmapPreviewLevel(level.levelNumber);
                    setActiveDialogueLevel(level);
                  }}
                />
              )}

              {currentTab === 'grammar' && <GrammarBuilderView onXpEarned={awardXp} />}

              {currentTab === 'reflex' && <BlindReflexView onXpEarned={awardXp} />}

              {currentTab === 'vocab' && (
                <div className="h-full min-h-0 flex flex-col gap-1.5">
                  {/* Pinned Frosted Rounded-3xl Control Card (Đồng bộ giao diện bo góc với Lộ trình, Ngữ pháp, Phản xạ, Ôn SRS) */}
                  <div className="shrink-0 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-3xl p-2.5 shadow-lg shadow-pink-200/40 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <div className="grid grid-cols-3 gap-1 p-1 bg-pink-50/90 rounded-2xl border border-pink-200/80 flex-1">
                        {(
                          [
                            { id: 'HSK 1', count: HSK1_VOCAB.length },
                            { id: 'HSK 2', count: HSK2_VOCAB.length },
                            { id: 'HSK 3', count: HSK3_VOCAB.length }
                          ] as { id: HskLevelType; count: number }[]
                        ).map((lvl) => (
                          <button
                            key={lvl.id}
                            onClick={() => {
                              setSelectedHskLevel(lvl.id);
                              setWordIndex(0);
                            }}
                            className={`py-1 px-1 rounded-xl transition leading-tight flex flex-col items-center justify-center ${
                              selectedHskLevel === lvl.id
                                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                                : 'text-rose-600/80 hover:text-rose-950'
                            }`}
                          >
                            <span className="text-[11px] font-bold whitespace-nowrap">{lvl.id}</span>
                            <span className="text-[10px] opacity-85 whitespace-nowrap">
                              {lvl.count} {t('từ', '词')}
                            </span>
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => setShowDictionary(true)}
                        className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-pink-50 border border-pink-200 text-rose-700 hover:bg-pink-100 text-xs font-bold transition active:scale-95 shrink-0 whitespace-nowrap"
                        title={t('Tra cứu từ điển', '查词典')}
                      >
                        <Search className="w-3.5 h-3.5 text-rose-500" />
                        <span>{t('Tra từ', '查词')}</span>
                      </button>
                    </div>

                    {/* Flashcard vs Hanzi Writing sub-toggle + ☰ Word Picker Menu */}
                    <div className="flex items-center gap-1.5">
                      <div className="grid grid-cols-2 gap-1 p-1 bg-pink-50/90 rounded-2xl border border-pink-200/80 shrink-0">
                        <button
                          onClick={() => setVocabSubMode('flashcard')}
                          className={`px-2 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap flex items-center gap-1 transition ${
                            vocabSubMode === 'flashcard'
                              ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                              : 'text-rose-600'
                          }`}
                        >
                          <BookOpen className="w-3 h-3 shrink-0" /> {t('Thẻ từ', '词卡')}
                        </button>
                        <button
                          onClick={() => setVocabSubMode('write')}
                          className={`px-2 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap flex items-center gap-1 transition ${
                            vocabSubMode === 'write'
                              ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                              : 'text-rose-600'
                          }`}
                        >
                          <PenTool className="w-3 h-3 shrink-0" /> {t('Tập viết', '练字')}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowVocabMenu((v) => !v)}
                        className={`flex-1 min-w-0 px-3 py-1.5 rounded-2xl border text-xs font-extrabold flex items-center justify-between gap-1.5 transition active:scale-95 ${
                          showVocabMenu
                            ? 'bg-gradient-to-r from-pink-500 to-rose-500 border-rose-500 text-white shadow-md'
                            : 'bg-pink-50/90 hover:bg-pink-100 border-pink-200/80 text-rose-950'
                        }`}
                        title={t('Chọn nhanh từ vựng', '快速选择词汇')}
                      >
                        <Menu className={`w-3.5 h-3.5 shrink-0 ${showVocabMenu ? 'text-white' : 'text-rose-500'}`} />
                        <span className="truncate font-chinese">
                          {wordIndex + 1}/{currentVocabList.length} • {currentWord.hanzi}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                            showVocabMenu ? 'rotate-180 text-white' : 'text-rose-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Fixed-Frame Vocab Card Area + Floating ☰ Word Menu Overlay */}
                  <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden pb-1">
                    {showVocabMenu && (
                      <>
                        <div
                          onClick={() => setShowVocabMenu(false)}
                          className="absolute inset-0 z-20 rounded-3xl bg-pink-50/80 backdrop-blur-[2px] animate-fade-in"
                        />
                        <div className="absolute top-0 left-0 right-0 z-30 max-h-[82%] overflow-y-auto smooth-scroll bg-white border-2 border-pink-300 rounded-2xl p-1.5 space-y-1 shadow-2xl shadow-rose-900/20 animate-fade-in">
                          {currentVocabList.map((w, idx) => {
                            const isCurrent = idx === wordIndex;
                            const isMastered = masteredWordIds.includes(w.id);
                            return (
                              <button
                                key={w.id}
                                ref={isCurrent ? activeVocabItemRef : undefined}
                                type="button"
                                onClick={() => {
                                  setWordIndex(idx);
                                  setShowVocabMenu(false);
                                }}
                                className={`w-full px-3 py-2 rounded-xl text-left text-xs flex items-center justify-between gap-2 transition ${
                                  isCurrent
                                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-md'
                                    : 'bg-pink-50/75 text-rose-950 hover:bg-pink-100 border border-pink-100 font-bold'
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span
                                    className={`text-[10.5px] font-mono shrink-0 ${
                                      isCurrent ? 'text-white/90' : 'text-rose-500'
                                    }`}
                                  >
                                    {idx + 1}.
                                  </span>
                                  <span className="font-chinese text-sm shrink-0">{w.hanzi}</span>
                                  <span
                                    className={`text-[11px] truncate ${
                                      isCurrent ? 'text-white/90 font-semibold' : 'text-amber-700 font-medium'
                                    }`}
                                  >
                                    {w.pinyin} • {w.meaning}
                                  </span>
                                </div>
                                <span className="shrink-0 flex items-center gap-1">
                                  {isMastered && (
                                    <Check
                                      className={`w-3.5 h-3.5 ${
                                        isCurrent ? 'text-white' : 'text-emerald-600'
                                      }`}
                                    />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                    <p className="shrink-0 text-center text-[11px] font-bold text-rose-800 bg-white/88 backdrop-blur-sm border border-pink-200 rounded-full px-3 py-0.5 w-fit mx-auto mb-1.5 shadow-sm whitespace-nowrap">
                      {selectedHskLevel} • {t('Từ', '第')} {wordIndex + 1}/{currentVocabList.length} •{' '}
                      {t(
                        `Kho ${HSK1_VOCAB.length + HSK2_VOCAB.length + HSK3_VOCAB.length} từ`,
                        `词库 ${HSK1_VOCAB.length + HSK2_VOCAB.length + HSK3_VOCAB.length} 词`
                      )}
                    </p>
                    <div className="flex-1 min-h-0 flex flex-col">
                      {vocabSubMode === 'flashcard' ? (
                        <Flashcard
                          word={currentWord}
                          onMastered={handleMastered}
                          onNeedReview={handleNeedReview}
                        />
                      ) : (
                        <HanziWriterCard
                          character={currentWord.hanzi}
                          pinyin={currentWord.pinyin}
                          hanViet={currentWord.hanViet}
                          meaning={currentWord.meaning}
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentTab === 'srs' && (
                <SRSReviewView
                  hsk1={HSK1_VOCAB}
                  hsk2={HSK2_VOCAB}
                  hsk3={HSK3_VOCAB}
                  onXpEarned={awardXp}
                />
              )}
            </div>
          )}
        </main>
        </div>

        {/* BOTTOM NAVIGATION BAR (Cố định gọn phía trên thanh Home iPhone, không bị cắt chữ) */}
        {!isFullScreenLesson && (
          <nav className="shrink-0 bg-pink-50/96 backdrop-blur-md border-t border-pink-200/90 px-2 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+10px)] z-30 shadow-lg shadow-pink-200/40">
            <div className="grid grid-cols-5 gap-1 items-center">
              <button
                onClick={() => setCurrentTab('roadmap')}
                className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'roadmap'
                    ? 'text-rose-600 font-bold bg-pink-200/70'
                    : 'text-rose-400 hover:text-rose-600'
                }`}
              >
                <Map className="w-5 h-5 mb-0.5 shrink-0" />
                <span className="text-[11.5px] leading-tight font-semibold whitespace-nowrap">{t('Lộ trình', '路线')}</span>
              </button>

              <button
                onClick={() => setCurrentTab('grammar')}
                className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'grammar'
                    ? 'text-rose-600 font-bold bg-pink-200/70'
                    : 'text-rose-400 hover:text-rose-600'
                }`}
              >
                <Puzzle className="w-5 h-5 mb-0.5 shrink-0" />
                <span className="text-[11.5px] leading-tight font-semibold whitespace-nowrap">{t('Ngữ pháp', '语法')}</span>
              </button>

              <button
                onClick={() => setCurrentTab('reflex')}
                className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'reflex'
                    ? 'text-rose-600 font-bold bg-pink-200/70'
                    : 'text-rose-400 hover:text-rose-600'
                }`}
              >
                <Headphones className="w-5 h-5 mb-0.5 shrink-0" />
                <span className="text-[11.5px] leading-tight font-semibold whitespace-nowrap">{t('Phản xạ', '反应')}</span>
              </button>

              <button
                onClick={() => setCurrentTab('vocab')}
                className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'vocab'
                    ? 'text-rose-600 font-bold bg-pink-200/70'
                    : 'text-rose-400 hover:text-rose-600'
                }`}
              >
                <BookOpen className="w-5 h-5 mb-0.5 shrink-0" />
                <span className="text-[11.5px] leading-tight font-semibold whitespace-nowrap">{t('Từ vựng', '词汇')}</span>
              </button>

              <button
                onClick={() => setCurrentTab('srs')}
                className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'srs'
                    ? 'text-rose-600 font-bold bg-pink-200/70'
                    : 'text-rose-400 hover:text-rose-600'
                }`}
              >
                <Brain className="w-5 h-5 mb-0.5 shrink-0" />
                <span className="text-[11.5px] leading-tight font-semibold whitespace-nowrap">{t('Ôn SRS', '复习')}</span>
              </button>
            </div>
          </nav>
        )}

        {/* Vocab Dictionary & Search Modal */}
        <VocabDictionaryModal
          isOpen={showDictionary}
          onClose={() => setShowDictionary(false)}
          vocabList={currentVocabList}
          masteredIds={masteredWordIds}
          currentHskLevel={selectedHskLevel}
          onSelectWord={(newIdx) => setWordIndex(newIdx)}
        />

        {/* Daily Streak & Recovery Modal */}
        <StreakModal
          isOpen={showStreakModal}
          onClose={() => setShowStreakModal(false)}
          streakData={streakData}
          totalXp={totalXp}
          onRestore={handleRestoreStreak}
        />

        {/* Account Login / Register / Cloud Sync Modal */}
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => {
            sessionStorage.setItem('dismissed_auth_modal', '1');
            setShowAuthModal(false);
          }}
          user={currentUser}
          syncStatus={syncStatus}
          syncError={syncError}
          stats={{
            unlockedLevel,
            completedChaptersCount: totalCompletedChaptersCount,
            totalXp,
            streakDays,
            masteredCount: masteredWordIds.length
          }}
          onForceSync={async () => {
            if (!currentUser) return;
            setSyncStatus('syncing');
            await saveProgressToCloud(currentUser);
            setSyncStatus('synced');
            setSyncError('');
          }}
          onProfileUpdated={(newName) => setUserDisplayName(newName)}
        />

        {/* Global Scroll-to-Top Button matching scrollbar color */}
        <ScrollToTopButton />
      </div>
    </div>
  );
};

export default App;
