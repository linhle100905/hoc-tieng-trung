import React, { useState, useEffect, useMemo } from 'react';
import { GRAMMAR_LESSONS, GrammarLesson, GrammarBlock } from '../data/grammarLessons';
import { speakChinese } from '../utils/speech';
import { normalizeHanziForCompare } from '../utils/pinyinMatch';
import { soundFx } from '../utils/soundFx';
import confetti from 'canvas-confetti';
import {
  Volume2,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  Keyboard,
  Puzzle,
  Lightbulb,
  BookOpen
} from 'lucide-react';

interface GrammarBuilderViewProps {
  onXpEarned: (xp: number) => void;
}

type PracticeMode = 'blocks' | 'pinyin';

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  return [...arr]
    .map((item, idx) => ({ item, score: ((idx * 37 + seed * 13) % 97) }))
    .sort((a, b) => a.score - b.score)
    .map((x) => x.item);
}

export const GrammarBuilderView: React.FC<GrammarBuilderViewProps> = ({ onXpEarned }) => {
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'HSK 1' | 'HSK 2' | 'HSK 3'>('ALL');
  const [activeLesson, setActiveLesson] = useState<GrammarLesson | null>(null);
  const [completedIds, setCompletedIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('completed_grammar_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Exercise state
  const [exIndex, setExIndex] = useState(0);
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('blocks');
  const [selectedBlocks, setSelectedBlocks] = useState<(GrammarBlock & { uid: number })[]>([]);
  const [typedHanzi, setTypedHanzi] = useState('');
  const [showPinyinOnBlocks, setShowPinyinOnBlocks] = useState(true);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [lessonDone, setLessonDone] = useState(false);

  useEffect(() => {
    localStorage.setItem('completed_grammar_ids', JSON.stringify(completedIds));
  }, [completedIds]);

  const filteredLessons = useMemo(() => {
    if (levelFilter === 'ALL') return GRAMMAR_LESSONS;
    return GRAMMAR_LESSONS.filter((g) => g.level === levelFilter);
  }, [levelFilter]);

  const currentEx = activeLesson ? activeLesson.exercises[exIndex] : null;

  const availablePool = useMemo(() => {
    if (!currentEx) return [];
    const base = currentEx.distractor
      ? [...currentEx.blocks, currentEx.distractor]
      : [...currentEx.blocks];
    return deterministicShuffle(base, (activeLesson?.id || 1) * 11 + exIndex * 7).map((b, i) => ({
      ...b,
      uid: i
    }));
  }, [activeLesson, exIndex, currentEx]);

  const startLesson = (lesson: GrammarLesson) => {
    setActiveLesson(lesson);
    setExIndex(0);
    setSelectedBlocks([]);
    setTypedHanzi('');
    setStatus('idle');
    setLessonDone(false);
    setPracticeMode('blocks');
  };

  const resetCurrentExercise = () => {
    setSelectedBlocks([]);
    setTypedHanzi('');
    setStatus('idle');
  };

  const handleToggleBlock = (block: GrammarBlock & { uid: number }) => {
    if (status === 'correct') return;
    setStatus('idle');
    const exists = selectedBlocks.some((b) => b.uid === block.uid);
    if (exists) {
      setSelectedBlocks((prev) => prev.filter((b) => b.uid !== block.uid));
    } else {
      setSelectedBlocks((prev) => [...prev, block]);
      speakChinese(block.hanzi, 0.95);
    }
  };

  const handleCheck = () => {
    if (!currentEx) return;
    const expected = normalizeHanziForCompare(currentEx.targetHanzi);
    const actual =
      practiceMode === 'blocks'
        ? normalizeHanziForCompare(selectedBlocks.map((b) => b.hanzi).join(''))
        : normalizeHanziForCompare(typedHanzi);

    if (actual === expected) {
      setStatus('correct');
      soundFx.playSuccess();
      speakChinese(currentEx.targetHanzi, 0.9);
      confetti({ particleCount: 35, spread: 55, origin: { y: 0.7 } });
    } else {
      setStatus('wrong');
      soundFx.playWrong();
    }
  };

  const handleNextExercise = () => {
    if (!activeLesson) return;
    if (exIndex < activeLesson.exercises.length - 1) {
      setExIndex((i) => i + 1);
      setSelectedBlocks([]);
      setTypedHanzi('');
      setStatus('idle');
    } else {
      setLessonDone(true);
      soundFx.playLevelUp();
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      if (!completedIds.includes(activeLesson.id)) {
        setCompletedIds((prev) => [...prev, activeLesson.id]);
        onXpEarned(45);
      } else {
        onXpEarned(15);
      }
    }
  };

  // =========================================================================
  // LESSON DETAIL & PRACTICE VIEW
  // =========================================================================
  if (activeLesson) {
    return (
      <div className="flex flex-col space-y-3 pb-8 animate-fade-in">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setActiveLesson(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 border border-slate-700 text-xs font-bold text-slate-200 hover:text-white active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" /> Danh sách
          </button>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
            Bài {activeLesson.id}/20 • {activeLesson.level}
          </span>
        </div>

        {/* Grammar Formula Card */}
        <div className="bg-slate-900/85 backdrop-blur-md border border-slate-700/80 rounded-3xl p-4 shadow-xl space-y-2.5">
          <h3 className="text-base font-extrabold text-white">{activeLesson.title}</h3>
          <div className="bg-gradient-to-r from-amber-500/15 to-rose-500/15 border border-amber-500/35 rounded-2xl px-3 py-2">
            <span className="text-[10px] uppercase font-bold text-amber-300 block">Công thức vàng</span>
            <p className="text-sm font-bold text-white font-chinese mt-0.5">{activeLesson.formula}</p>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{activeLesson.explanation}</p>

          <div className="bg-rose-950/50 border border-rose-500/35 rounded-2xl p-2.5 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-rose-200 leading-relaxed">
              <strong>Bẫy người Việt hay sai:</strong> {activeLesson.vietnameseTrap}
            </p>
          </div>

          {/* Examples */}
          <div className="space-y-1.5 pt-1">
            {activeLesson.examples.map((ex, i) => (
              <button
                key={i}
                onClick={() => speakChinese(ex.hanzi, 0.9)}
                className="w-full text-left p-2.5 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-slate-600 flex items-center justify-between gap-2 transition active:scale-[0.99]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white font-chinese">{ex.hanzi}</p>
                  <p className="text-[11px] text-amber-300">{ex.pinyin}</p>
                  <p className="text-[11px] text-slate-400">{ex.meaning}</p>
                </div>
                <Volume2 className="w-4 h-4 text-sky-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Practice Card */}
        {lessonDone ? (
          <div className="bg-slate-900/90 backdrop-blur-md border border-emerald-500/50 rounded-3xl p-6 text-center shadow-2xl space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-emerald-400" />
            </div>
            <h4 className="text-lg font-extrabold text-white">Đã thông thạo cấu trúc này!</h4>
            <p className="text-xs text-slate-300">
              Bạn đã hoàn thành toàn bộ bài ghép câu & luyện gõ Pinyin của bài <strong>{activeLesson.title}</strong>.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => startLesson(activeLesson)}
                className="flex-1 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
              >
                Luyện lại
              </button>
              {activeLesson.id < GRAMMAR_LESSONS.length && (
                <button
                  onClick={() => {
                    const next = GRAMMAR_LESSONS.find((g) => g.id === activeLesson.id + 1);
                    if (next) startLesson(next);
                  }}
                  className="flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-extrabold"
                >
                  Bài tiếp theo →
                </button>
              )}
            </div>
          </div>
        ) : currentEx ? (
          <div className="bg-slate-900/85 backdrop-blur-md border border-slate-700/80 rounded-3xl p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-emerald-300">
                Thực hành câu {exIndex + 1}/{activeLesson.exercises.length}
              </span>
              {/* Mode Switch: Ghép thẻ vs Gõ Pinyin */}
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-950 border border-slate-800">
                <button
                  onClick={() => {
                    setPracticeMode('blocks');
                    resetCurrentExercise();
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                    practiceMode === 'blocks' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  <Puzzle className="w-3 h-3" /> Ghép thẻ
                </button>
                <button
                  onClick={() => {
                    setPracticeMode('pinyin');
                    resetCurrentExercise();
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                    practiceMode === 'pinyin' ? 'bg-sky-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  <Keyboard className="w-3 h-3" /> Gõ Pinyin
                </button>
              </div>
            </div>

            {/* Vietnamese Prompt */}
            <div className="bg-slate-950/75 border border-slate-800 rounded-2xl p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                Dịch & ghép thành câu tiếng Trung chuẩn:
              </p>
              <p className="text-base font-bold text-white mt-1">“{currentEx.vietnamesePrompt}”</p>
              <p className="text-[11px] text-amber-300/90 mt-1 flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 shrink-0" /> Gợi ý: {currentEx.hint}
              </p>
            </div>

            {practiceMode === 'blocks' ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Chạm từng khối theo đúng trật tự:</span>
                  <button
                    onClick={() => setShowPinyinOnBlocks((v) => !v)}
                    className="text-[10px] font-bold text-sky-400 hover:underline"
                  >
                    {showPinyinOnBlocks ? 'Ẩn Pinyin (khó hơn)' : 'Hiện Pinyin'}
                  </button>
                </div>

                {/* Drop zone */}
                <div className="min-h-[60px] p-2.5 rounded-2xl bg-slate-950/90 border-2 border-dashed border-slate-700 flex flex-wrap gap-2 items-center">
                  {selectedBlocks.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">Câu bạn ghép sẽ hiện ở đây...</span>
                  ) : (
                    selectedBlocks.map((b) => (
                      <button
                        key={b.uid}
                        onClick={() => handleToggleBlock(b)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/60 text-white active:scale-95 transition"
                      >
                        <span className="text-sm font-bold font-chinese block leading-tight">{b.hanzi}</span>
                        {showPinyinOnBlocks && (
                          <span className="text-[10px] text-amber-200 block">{b.pinyin}</span>
                        )}
                      </button>
                    ))
                  )}
                </div>

                {/* Available pool */}
                <div className="flex flex-wrap gap-2">
                  {availablePool.map((b) => {
                    const isUsed = selectedBlocks.some((s) => s.uid === b.uid);
                    return (
                      <button
                        key={b.uid}
                        disabled={isUsed}
                        onClick={() => handleToggleBlock(b)}
                        className={`px-3 py-2 rounded-xl border transition active:scale-95 ${
                          isUsed
                            ? 'bg-slate-900/40 border-slate-800 text-slate-600 opacity-40 cursor-not-allowed'
                            : 'bg-slate-800/90 border-slate-600 hover:border-amber-400 text-white'
                        }`}
                      >
                        <span className="text-sm font-bold font-chinese block leading-tight">{b.hanzi}</span>
                        {showPinyinOnBlocks && (
                          <span className="text-[10px] text-slate-300 block">{b.pinyin}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              /* Pinyin Typing Mode */
              <div className="space-y-2">
                <p className="text-[11px] text-sky-300">
                  Bật bàn phím tiếng Trung (Pinyin) trên điện thoại/máy tính rồi gõ ra câu chữ Hán:
                </p>
                <input
                  type="text"
                  value={typedHanzi}
                  onChange={(e) => {
                    setTypedHanzi(e.target.value);
                    setStatus('idle');
                  }}
                  placeholder={`Gõ Pinyin để ra chữ Hán (${currentEx.targetPinyin})...`}
                  className="w-full px-3.5 py-3 rounded-2xl bg-slate-950 border border-slate-700 focus:border-sky-400 focus:outline-none text-base font-chinese text-white"
                />
                <button
                  onClick={() => speakChinese(currentEx.targetHanzi, 0.85)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 hover:text-sky-200"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe câu mẫu để gõ theo
                </button>
              </div>
            )}

            {/* Feedback */}
            {status === 'wrong' && (
              <div className="p-3 rounded-2xl bg-rose-950/70 border border-rose-500/50 text-xs text-rose-200 space-y-1">
                <p className="font-bold">Chưa khớp trật tự ngữ pháp, thử lại nhé!</p>
                <p className="text-[11px] text-rose-300">
                  Đáp án chuẩn: <strong className="font-chinese text-white">{currentEx.targetHanzi}</strong> ({currentEx.targetPinyin})
                </p>
              </div>
            )}

            {status === 'correct' && (
              <div className="p-3 rounded-2xl bg-emerald-950/70 border border-emerald-500/50 text-xs text-emerald-200 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-emerald-300">Chuẩn xác! +15 XP</p>
                  <p className="text-sm font-bold text-white font-chinese mt-0.5">{currentEx.targetHanzi}</p>
                  <p className="text-[11px] text-emerald-200">{currentEx.targetPinyin}</p>
                </div>
                <button
                  onClick={() => speakChinese(currentEx.targetHanzi, 0.9)}
                  className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={resetCurrentExercise}
                className="p-3 rounded-2xl bg-slate-800 text-slate-300 hover:text-white active:scale-95"
                title="Làm lại"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              {status === 'correct' ? (
                <button
                  onClick={handleNextExercise}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-sm shadow-lg active:scale-95 transition"
                >
                  {exIndex < activeLesson.exercises.length - 1 ? 'Câu tiếp theo →' : 'Hoàn thành bài ngữ pháp 🎉'}
                </button>
              ) : (
                <button
                  onClick={handleCheck}
                  disabled={
                    practiceMode === 'blocks'
                      ? selectedBlocks.length === 0
                      : typedHanzi.trim().length === 0
                  }
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-red-500 disabled:opacity-40 text-white font-extrabold text-sm shadow-lg active:scale-95 transition"
                >
                  Kiểm tra câu
                </button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  // =========================================================================
  // GRAMMAR LESSON LIST VIEW
  // =========================================================================
  return (
    <div className="flex flex-col space-y-3 pb-10">
      {/* Header Banner */}
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700/70 rounded-3xl p-4 shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-full">
            <BookOpen className="w-3 h-3" /> 20 Xương Sống Giao Tiếp
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
            <Sparkles className="w-3.5 h-3.5" /> {completedIds.length}/20 bài
          </span>
        </div>
        <h2 className="text-lg font-extrabold text-white mt-2">Ngữ Pháp Ghép Câu & Nhắn Tin</h2>
        <p className="text-[11px] text-slate-300 mt-0.5">
          Nắm chắc 20 cấu trúc này giúp bạn tự đặt hàng nghìn câu nói & nhắn Pinyin không bị "đứng hình".
        </p>

        {/* Filter Pills */}
        <div className="grid grid-cols-4 gap-1 mt-3 p-1 bg-slate-950/75 rounded-2xl border border-slate-800">
          {(['ALL', 'HSK 1', 'HSK 2', 'HSK 3'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`py-1.5 rounded-xl text-[11px] font-bold transition ${
                levelFilter === lvl
                  ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lvl === 'ALL' ? 'Tất cả (20)' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Lesson Cards */}
      <div className="space-y-2.5">
        {filteredLessons.map((lesson) => {
          const isDone = completedIds.includes(lesson.id);
          const lvlColor =
            lesson.level === 'HSK 1'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : lesson.level === 'HSK 2'
              ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
              : 'bg-amber-500/20 text-amber-300 border-amber-500/40';

          return (
            <button
              key={lesson.id}
              onClick={() => startLesson(lesson)}
              className={`w-full text-left p-3.5 rounded-2xl backdrop-blur-md border transition active:scale-[0.98] flex items-center gap-3 shadow-lg ${
                isDone
                  ? 'bg-emerald-950/55 border-emerald-500/45 hover:bg-emerald-950/70'
                  : 'bg-slate-900/80 border-slate-700/75 hover:border-amber-400/60'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                  isDone
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-gradient-to-tr from-amber-500 to-rose-500 text-white'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-5 h-5" /> : lesson.id}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${lvlColor}`}>
                    {lesson.level}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Tháng {lesson.month} • {lesson.exercises.length} câu thực hành
                  </span>
                </div>
                <h3 className="text-xs font-bold text-white mt-1 truncate">{lesson.title}</h3>
                <p className="text-[11px] text-amber-300/90 font-chinese truncate mt-0.5">
                  {lesson.formula}
                </p>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
