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
    <div className="fixed inset-0 w-full h-full app-outer-bg flex justify-center overflow-hidden">
      <div className="h-full w-full bg-pink-50 text-rose-950 flex flex-col max-w-md relative shadow-2xl shadow-pink-300/40 overflow-hidden border-x border-pink-200/80 select-none">
        {/* TOP HEADER (Soft Blush Pink Glass — tách riêng khỏi ảnh nền) */}
        {!isFullScreenLesson && (
          <header className="shrink-0 px-4 safe-area-header pb-2.5 bg-pink-50/95 backdrop-blur-md z-30 border-b border-pink-200/90 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              {/* Logo & Brand */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-pink-400 to-rose-400 flex items-center justify-center font-bold text-base text-white shadow-md shadow-pink-300/50 shrink-0">
                  中
                </div>
                <div className="truncate">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-sm font-extrabold tracking-tight text-rose-950 whitespace-nowrap">
                      Tiếng Trung
                    </h1>
                    <span className="text-[10px] bg-pink-100 text-rose-600 px-1.5 py-0.5 rounded-full font-mono font-bold border border-pink-200 shrink-0">
                      Ải {Math.min(unlockedLevel, TOTAL_LEVELS)}/{TOTAL_LEVELS}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats badges: Real Streak, XP, Help */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div
                  className="flex items-center gap-1 bg-rose-50 border border-pink-200 px-2 py-1 rounded-xl text-rose-600 text-xs font-bold"
                  title="Chuỗi ngày học liên tiếp"
                >
                  <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
                  <span>{streakDays}</span>
                </div>

                <div className="flex items-center gap-1 bg-pink-50 border border-pink-200 px-2 py-1 rounded-xl text-pink-600 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{totalXp}</span>
                </div>

                <button
                  onClick={() => setShowPwaTip(!showPwaTip)}
                  className="p-1 text-rose-400 hover:text-rose-700"
                  title="Hướng dẫn"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PWA Install & 3-Month Study Tip Banner */}
            {showPwaTip && (
              <div className="mt-2.5 p-3 rounded-2xl bg-pink-50/95 border border-pink-200 text-xs text-rose-950 animate-fade-in space-y-1.5 shadow-sm">
                <p className="font-bold text-rose-600">
                  🎯 Công thức 45 phút/ngày đạt giao tiếp & nhắn Pinyin trong 3 tháng:
                </p>
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  15p <strong>Lộ trình (24 ải)</strong> → 10p <strong>Ngữ pháp ghép câu</strong> → 10p <strong>Ôn SRS (SM-2)</strong> → 10p <strong>Phản xạ mù chữ</strong>.
                </p>
                <p className="text-[11px] text-rose-700/80 leading-relaxed border-t border-pink-200 pt-1.5">
                  📱 Cài app điện thoại: Mở bằng <strong>Safari/Chrome</strong> → <strong>Chia sẻ</strong> → <strong>"Thêm vào Màn hình chính"</strong>.
                </p>
              </div>
            )}

            {/* HSK 1 - 2 - 3 Switcher & Sub-mode bar (When in Vocab tab) */}
            {currentTab === 'vocab' && (
              <div className="mt-2.5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <div className="grid grid-cols-3 gap-1 p-1 bg-pink-50/90 rounded-xl border border-pink-200 flex-1">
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
                            ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                            : 'text-rose-600/80 hover:text-rose-950'
                        }`}
                      >
                        {lvl.id} ({lvl.count})
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowDictionary(true)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-100 border border-pink-300 text-rose-700 hover:bg-rose-200 text-xs font-bold transition active:scale-95 shrink-0"
                    title="Tra cứu từ điển"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Tra từ</span>
                  </button>
                </div>

                {/* Flashcard vs Hanzi Writing sub-toggle + Quick word picker */}
                <div className="flex items-center gap-1.5">
                  <div className="grid grid-cols-2 gap-1 p-0.5 bg-pink-50 rounded-xl border border-pink-200 shrink-0">
                    <button
                      onClick={() => setVocabSubMode('flashcard')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 ${
                        vocabSubMode === 'flashcard'
                          ? 'bg-rose-400 text-white'
                          : 'text-rose-600'
                      }`}
                    >
                      <BookOpen className="w-3 h-3" /> Thẻ từ
                    </button>
                    <button
                      onClick={() => setVocabSubMode('write')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 ${
                        vocabSubMode === 'write'
                          ? 'bg-pink-500 text-white'
                          : 'text-rose-600'
                      }`}
                    >
                      <PenTool className="w-3 h-3" /> Tập viết
                    </button>
                  </div>

                  <div className="flex-1 min-w-0 flex items-center justify-between bg-pink-50/90 p-1 rounded-xl border border-pink-200">
                    <button
                      onClick={handlePrevWord}
                      className="p-1 rounded-lg bg-white hover:bg-pink-100 text-rose-600 transition active:scale-95 shrink-0"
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
                                ? 'bg-rose-500 text-white font-bold shadow'
                                : isMastered
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                                : 'bg-white text-rose-900 border border-pink-100'
                            }`}
                          >
                            {w.hanzi}
                            {isMastered && <CheckCircle className="w-2.5 h-2.5 text-emerald-500" />}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={handleNextWord}
                      className="p-1 rounded-lg bg-white hover:bg-pink-100 text-rose-600 transition active:scale-95 shrink-0"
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

        {/* MAIN CONTENT REGION: ảnh nền chỉ nằm trọn trong vùng giữa (không tính Header & Menu dưới) và được đẩy lên cao */}
        <div className="relative flex-1 min-h-0 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden bg-pink-50">
            <img
              src="/bg-hinh.jpg"
              alt=""
              className="w-full h-[120%] object-cover object-center -translate-y-[14%]"
            />
            {/* Lớp phủ hồng phấn nhạt dịu mắt, giữ rõ ảnh nền */}
            <div
              className={`absolute inset-0 ${
                isFullScreenLesson
                  ? 'bg-gradient-to-b from-pink-50/82 via-white/75 to-pink-100/85 backdrop-blur-[2px]'
                  : 'bg-gradient-to-b from-pink-100/55 via-pink-50/42 to-rose-100/62'
              }`}
            />
          </div>

          <main
            className={`relative z-10 h-full overflow-y-auto overflow-x-hidden smooth-scroll px-4 py-3 flex flex-col ${
              isFullScreenLesson ? 'safe-area-header safe-area-bottom' : ''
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
                  <p className="text-center text-[11px] font-bold text-rose-800 bg-white/85 backdrop-blur-sm border border-pink-200 rounded-full px-3 py-1 w-fit mx-auto mb-3 shadow-sm">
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
                <span className="text-[10px] leading-tight font-semibold whitespace-nowrap">Lộ trình</span>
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
                <span className="text-[10px] leading-tight font-semibold whitespace-nowrap">Ngữ pháp</span>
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
                <span className="text-[10px] leading-tight font-semibold whitespace-nowrap">Phản xạ</span>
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
                <span className="text-[10px] leading-tight font-semibold whitespace-nowrap">Từ vựng</span>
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
                <span className="text-[10px] leading-tight font-semibold whitespace-nowrap">Ôn SRS</span>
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
