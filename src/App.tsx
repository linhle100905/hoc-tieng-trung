import React, { useState, useEffect, useMemo } from 'react';
import { HSK1_VOCAB, VocabWord } from './data/hsk1';
import { HSK2_VOCAB } from './data/hsk2';
import { HSK3_VOCAB } from './data/hsk3';
import { LearningLevel } from './data/conversations';
import { InteractiveLesson } from './data/lessonExercises';
import { ALL_LEVEL_CHAPTERS, LessonChapter } from './data/lessonChapters';
import { Flashcard } from './components/Flashcard';
import { HanziWriterCard } from './components/HanziWriterCard';
import { RoadmapView } from './components/RoadmapView';
import { DialogueView } from './components/DialogueView';
import { InteractiveLessonView } from './components/InteractiveLessonView';
import { VocabDictionaryModal } from './components/VocabDictionaryModal';
import { GrammarBuilderView } from './components/GrammarBuilderView';
import { SRSReviewView } from './components/SRSReviewView';
import { BlindReflexView } from './components/BlindReflexView';
import { getStreakDays, touchDailyStreak } from './utils/srs';
import {
  Map,
  BookOpen,
  PenTool,
  Flame,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle,
  HelpCircle,
  Search,
  Puzzle,
  Headphones,
  Brain
} from 'lucide-react';

type TabType = 'roadmap' | 'grammar' | 'reflex' | 'vocab' | 'srs';
type HskLevelType = 'HSK 1' | 'HSK 2' | 'HSK 3';
type VocabSubMode = 'flashcard' | 'write';

const TOTAL_LEVELS = 24;

export const App: React.FC = () => {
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

  // Full-screen interactive modes
  const [activeInteractiveLesson, setActiveInteractiveLesson] = useState<InteractiveLesson | null>(null);
  const [activeDialogueLevel, setActiveDialogueLevel] = useState<LearningLevel | null>(null);

  // Vocab card index
  const [wordIndex, setWordIndex] = useState<number>(0);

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

  const [streakDays, setStreakDays] = useState<number>(() => getStreakDays());
  const [showPwaTip, setShowPwaTip] = useState(false);
  const [showDictionary, setShowDictionary] = useState(false);

  // Active HSK vocab list
  const currentVocabList: VocabWord[] =
    selectedHskLevel === 'HSK 2'
      ? HSK2_VOCAB
      : selectedHskLevel === 'HSK 3'
      ? HSK3_VOCAB
      : HSK1_VOCAB;

  const currentWord: VocabWord = currentVocabList[wordIndex] || currentVocabList[0];

  // Windowed quick word picker (prevents rendering 300+ pills at once)
  const windowedWords = useMemo(() => {
    const radius = 10;
    const start = Math.max(0, wordIndex - radius);
    const end = Math.min(currentVocabList.length, wordIndex + radius + 1);
    return currentVocabList.slice(start, end).map((w, offset) => ({
      word: w,
      actualIndex: start + offset
    }));
  }, [currentVocabList, wordIndex]);

  useEffect(() => {
    localStorage.setItem('unlocked_level', unlockedLevel.toString());
  }, [unlockedLevel]);

  useEffect(() => {
    localStorage.setItem('completed_chapters', JSON.stringify(completedChaptersByLevel));
  }, [completedChaptersByLevel]);

  useEffect(() => {
    localStorage.setItem('mastered_words', JSON.stringify(masteredWordIds));
  }, [masteredWordIds]);

  useEffect(() => {
    localStorage.setItem('user_xp', totalXp.toString());
  }, [totalXp]);

  const awardXp = (points: number) => {
    setTotalXp((prev) => prev + points);
    setStreakDays(touchDailyStreak());
  };

  const handleNextWord = () => {
    if (wordIndex < currentVocabList.length - 1) {
      setWordIndex((prev) => prev + 1);
    } else {
      setWordIndex(0);
    }
  };

  const handlePrevWord = () => {
    if (wordIndex > 0) {
      setWordIndex((prev) => prev - 1);
    } else {
      setWordIndex(currentVocabList.length - 1);
    }
  };

  const handleMastered = (id: number) => {
    if (!masteredWordIds.includes(id)) {
      setMasteredWordIds((prev) => [...prev, id]);
      awardXp(15);
    }
    handleNextWord();
  };

  const handleInteractiveComplete = (xpEarned: number) => {
    awardXp(xpEarned);
    if (!activeInteractiveLesson) return;

    const lvlNum = activeInteractiveLesson.levelNumber;
    const chNum = activeInteractiveLesson.chapterNumber;

    if (chNum) {
      setCompletedChaptersByLevel((prev) => {
        const existing = prev[lvlNum] || [];
        const updated = existing.includes(chNum)
          ? existing
          : [...existing, chNum].sort((a, b) => a - b);
        if (updated.length >= 4 && lvlNum >= unlockedLevel) {
          setUnlockedLevel(Math.min(TOTAL_LEVELS + 1, lvlNum + 1));
        }
        return { ...prev, [lvlNum]: updated };
      });
    } else if (lvlNum >= unlockedLevel) {
      setUnlockedLevel(Math.min(TOTAL_LEVELS + 1, lvlNum + 1));
    }
  };

  const handleDialogueCompleted = (completedLevelNum: number, xpEarned: number) => {
    awardXp(xpEarned);
    setCompletedChaptersByLevel((prev) => ({
      ...prev,
      [completedLevelNum]: [1, 2, 3, 4]
    }));
    if (completedLevelNum >= unlockedLevel) {
      setUnlockedLevel(Math.min(TOTAL_LEVELS + 1, completedLevelNum + 1));
    }
  };

  const isFullScreenLesson = activeInteractiveLesson !== null || activeDialogueLevel !== null;

  return (
    <div className="h-[100dvh] h-screen w-full app-outer-bg flex justify-center overflow-hidden">
      <div className="h-full w-full app-photo-bg text-slate-100 flex flex-col max-w-md relative shadow-2xl overflow-hidden border-x border-slate-700/60 select-none">
        {/* TOP HEADER */}
        {!isFullScreenLesson && (
          <header className="shrink-0 px-4 safe-area-header pb-3 bg-slate-950/75 backdrop-blur-md z-30 border-b border-slate-700/60 shadow-md">
            <div className="flex items-center justify-between gap-2">
              {/* Logo & Brand */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center font-bold text-base text-white shadow-md shadow-red-500/20 shrink-0">
                  中
                </div>
                <div className="truncate">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-sm font-bold tracking-tight text-white truncate">
                      Tiếng Trung 90 Ngày
                    </h1>
                    <span className="text-[10px] bg-red-500/25 text-red-200 px-1.5 py-0.5 rounded-full font-mono border border-red-400/40 shrink-0">
                      Ải {Math.min(unlockedLevel, TOTAL_LEVELS)}/{TOTAL_LEVELS}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats badges: Real Streak, XP, Help */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className="flex items-center gap-1 bg-amber-500/15 border border-amber-400/35 px-2 py-1 rounded-xl text-amber-300 text-xs font-bold"
                  title="Chuỗi ngày học liên tiếp"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{streakDays}</span>
                </div>

                <div className="flex items-center gap-1 bg-emerald-500/15 border border-emerald-400/35 px-2 py-1 rounded-xl text-emerald-300 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{totalXp}</span>
                </div>

                <button
                  onClick={() => setShowPwaTip(!showPwaTip)}
                  className="p-1 text-slate-300 hover:text-white"
                  title="Hướng dẫn"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PWA Install & 3-Month Study Tip Banner */}
            {showPwaTip && (
              <div className="mt-2.5 p-3 rounded-2xl bg-slate-900/95 border border-amber-500/40 text-xs text-slate-200 animate-fade-in space-y-1.5">
                <p className="font-bold text-amber-300">
                  🎯 Công thức 45 phút/ngày đạt giao tiếp & nhắn Pinyin trong 3 tháng:
                </p>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  15p <strong>Lộ trình (24 ải)</strong> → 10p <strong>Ngữ pháp ghép câu</strong> → 10p <strong>Ôn SRS (SM-2)</strong> → 10p <strong>Phản xạ mù chữ</strong>.
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed border-t border-slate-800 pt-1.5">
                  📱 Cài app điện thoại: Mở bằng <strong>Safari/Chrome</strong> → <strong>Chia sẻ</strong> → <strong>"Thêm vào Màn hình chính"</strong>.
                </p>
              </div>
            )}

            {/* HSK 1 - 2 - 3 Switcher & Sub-mode bar (When in Vocab tab) */}
            {currentTab === 'vocab' && (
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950/80 rounded-xl border border-slate-800 flex-1">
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
                        className={`py-1 rounded-lg text-[11px] font-bold transition ${
                          selectedHskLevel === lvl.id
                            ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {lvl.id} ({lvl.count})
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowDictionary(true)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-blue-600/25 border border-blue-400/45 text-blue-200 hover:text-white text-xs font-bold transition active:scale-95 shrink-0"
                    title="Tra cứu từ điển"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Tra từ</span>
                  </button>
                </div>

                {/* Flashcard vs Hanzi Writing sub-toggle + Quick word picker */}
                <div className="flex items-center gap-1.5">
                  <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-950/80 rounded-xl border border-slate-800 shrink-0">
                    <button
                      onClick={() => setVocabSubMode('flashcard')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 ${
                        vocabSubMode === 'flashcard'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400'
                      }`}
                    >
                      <BookOpen className="w-3 h-3" /> Thẻ từ
                    </button>
                    <button
                      onClick={() => setVocabSubMode('write')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 ${
                        vocabSubMode === 'write'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-400'
                      }`}
                    >
                      <PenTool className="w-3 h-3" /> Tập viết
                    </button>
                  </div>

                  <div className="flex-1 min-w-0 flex items-center justify-between bg-slate-950/70 p-1 rounded-xl border border-slate-800">
                    <button
                      onClick={handlePrevWord}
                      className="p-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition active:scale-95 shrink-0"
                      title="Từ trước"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 px-1.5">
                      {windowedWords.map(({ word: w, actualIndex }) => {
                        const isCurrent = actualIndex === wordIndex;
                        const isMastered = masteredWordIds.includes(w.id);
                        return (
                          <button
                            key={w.id}
                            onClick={() => setWordIndex(actualIndex)}
                            className={`px-2 py-0.5 rounded-lg text-xs font-chinese transition-all whitespace-nowrap flex items-center gap-0.5 ${
                              isCurrent
                                ? 'bg-red-600 text-white font-bold shadow'
                                : isMastered
                                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-700/60'
                                : 'bg-slate-800/80 text-slate-300'
                            }`}
                          >
                            {w.hanzi}
                            {isMastered && <CheckCircle className="w-2.5 h-2.5 text-emerald-400" />}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={handleNextWord}
                      className="p-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition active:scale-95 shrink-0"
                      title="Từ tiếp theo"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </header>
        )}

        {/* MAIN SCROLLABLE CONTENT */}
        <main
          className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden smooth-scroll px-4 py-3 flex flex-col ${
            isFullScreenLesson ? 'safe-area-header safe-area-bottom bg-slate-950/70 backdrop-blur-sm' : ''
          }`}
        >
          {activeInteractiveLesson ? (
            (() => {
              const lvlNum = activeInteractiveLesson.levelNumber;
              const currentCh = activeInteractiveLesson.chapterNumber;
              const nextChNum = currentCh && currentCh < 4 ? currentCh + 1 : undefined;
              const nextChapterObj = nextChNum
                ? (ALL_LEVEL_CHAPTERS[lvlNum] || []).find((c) => c.chapterNumber === nextChNum)
                : undefined;
              const completedForLvl =
                lvlNum < unlockedLevel && (completedChaptersByLevel[lvlNum] || []).length === 0
                  ? 4
                  : (completedChaptersByLevel[lvlNum] || []).length;

              return (
                <InteractiveLessonView
                  lesson={activeInteractiveLesson}
                  onExit={() => setActiveInteractiveLesson(null)}
                  onComplete={handleInteractiveComplete}
                  completedChaptersCount={completedForLvl}
                  nextChapterNumber={nextChNum}
                  onNextChapter={
                    nextChapterObj
                      ? () => setActiveInteractiveLesson(nextChapterObj.lesson)
                      : undefined
                  }
                />
              );
            })()
          ) : activeDialogueLevel ? (
            <DialogueView
              level={activeDialogueLevel}
              onBack={() => setActiveDialogueLevel(null)}
              onLevelCompleted={handleDialogueCompleted}
            />
          ) : (
            <div className="flex-1 flex flex-col">
              {currentTab === 'roadmap' && (
                <RoadmapView
                  unlockedLevel={unlockedLevel}
                  completedChaptersByLevel={completedChaptersByLevel}
                  onStartChapter={(_lvl, chapter: LessonChapter) => {
                    setActiveInteractiveLesson(chapter.lesson);
                  }}
                  onStartDialogue={(level) => {
                    setActiveDialogueLevel(level);
                  }}
                />
              )}

              {currentTab === 'grammar' && <GrammarBuilderView onXpEarned={awardXp} />}

              {currentTab === 'reflex' && <BlindReflexView onXpEarned={awardXp} />}

              {currentTab === 'vocab' && (
                <div className="my-auto pb-6">
                  <p className="text-center text-[11px] font-bold text-slate-200 bg-slate-950/60 backdrop-blur-sm border border-slate-700/60 rounded-full px-3 py-1 w-fit mx-auto mb-3">
                    {selectedHskLevel} • Từ {wordIndex + 1}/{currentVocabList.length} • Tổng kho{' '}
                    {HSK1_VOCAB.length + HSK2_VOCAB.length + HSK3_VOCAB.length} từ
                  </p>
                  {vocabSubMode === 'flashcard' ? (
                    <Flashcard
                      word={currentWord}
                      onMastered={handleMastered}
                      onNeedReview={handleNextWord}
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

        {/* BOTTOM NAVIGATION BAR */}
        {!isFullScreenLesson && (
          <nav className="shrink-0 bg-slate-950/85 backdrop-blur-md border-t border-slate-700/70 px-2 pt-2 pb-[max(28px,env(safe-area-inset-bottom,28px))] z-30 shadow-2xl">
            <div className="grid grid-cols-5 gap-1 items-center">
              <button
                onClick={() => setCurrentTab('roadmap')}
                className={`flex flex-col items-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'roadmap'
                    ? 'text-amber-400 font-bold bg-amber-500/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Map className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] leading-tight font-semibold">Lộ trình</span>
              </button>

              <button
                onClick={() => setCurrentTab('grammar')}
                className={`flex flex-col items-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'grammar'
                    ? 'text-emerald-400 font-bold bg-emerald-500/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Puzzle className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] leading-tight font-semibold">Ngữ pháp</span>
              </button>

              <button
                onClick={() => setCurrentTab('reflex')}
                className={`flex flex-col items-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'reflex'
                    ? 'text-rose-400 font-bold bg-rose-500/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Headphones className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] leading-tight font-semibold">Phản xạ</span>
              </button>

              <button
                onClick={() => setCurrentTab('vocab')}
                className={`flex flex-col items-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'vocab'
                    ? 'text-sky-400 font-bold bg-sky-500/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] leading-tight font-semibold">Từ vựng</span>
              </button>

              <button
                onClick={() => setCurrentTab('srs')}
                className={`flex flex-col items-center py-1.5 rounded-2xl transition active:scale-95 ${
                  currentTab === 'srs'
                    ? 'text-purple-400 font-bold bg-purple-500/15'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Brain className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] leading-tight font-semibold">Ôn SRS</span>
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
      </div>
    </div>
  );
};

export default App;
