import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GRAMMAR_LESSONS, GrammarLesson, GrammarBlock } from '../data/grammarLessons';
import { speakChinese } from '../utils/speech';
import { normalizeHanziForCompare } from '../utils/pinyinMatch';
import { soundFx } from '../utils/soundFx';
import { CLOUD_SYNC_EVENT } from '../utils/firebase';
import { useLanguage } from '../utils/i18n';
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
  BookOpen,
  Menu,
  ChevronDown,
  Check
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
  const { t } = useLanguage();
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'HSK 1' | 'HSK 2' | 'HSK 3'>('ALL');
  const [activeLesson, setActiveLesson] = useState<GrammarLesson | null>(null);
  const [showLessonMenu, setShowLessonMenu] = useState(false);
  const [completedIds, setCompletedIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('completed_grammar_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Exercise & page state ('theory' = 1 trang lý thuyết, 'practice' = mỗi bài tập 1 trang)
  const [pageMode, setPageMode] = useState<'theory' | 'practice'>('theory');
  const [exIndex, setExIndex] = useState(0);
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('blocks');
  const [selectedBlocks, setSelectedBlocks] = useState<(GrammarBlock & { uid: number })[]>([]);
  const [typedHanzi, setTypedHanzi] = useState('');
  const [showPinyinOnBlocks, setShowPinyinOnBlocks] = useState(true);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [lessonDone, setLessonDone] = useState(false);
  const innerScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    localStorage.setItem('completed_grammar_ids', JSON.stringify(completedIds));
    window.dispatchEvent(new CustomEvent('tiengtrung-local-change'));
  }, [completedIds]);

  useEffect(() => {
    const onCloudSync = () => {
      try {
        const saved = localStorage.getItem('completed_grammar_ids');
        if (saved) setCompletedIds(JSON.parse(saved));
      } catch {
        // ignore
      }
    };
    window.addEventListener(CLOUD_SYNC_EVENT, onCloudSync);
    return () => window.removeEventListener(CLOUD_SYNC_EVENT, onCloudSync);
  }, []);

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
    setShowLessonMenu(false);
    setPageMode('theory');
    setExIndex(0);
    setSelectedBlocks([]);
    setTypedHanzi('');
    setStatus('idle');
    setLessonDone(false);
    setPracticeMode('blocks');
    innerScrollRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    innerScrollRef.current?.scrollTo({ top: 0 });
  }, [pageMode, exIndex, lessonDone]);

  const resetCurrentExercise = () => {
    setSelectedBlocks([]);
    setTypedHanzi('');
    setStatus('idle');
  };

  const handleToggleBlock = (block: GrammarBlock & { uid: number }) => {
    if (status === 'correct') {
      speakChinese(block.hanzi, 0.85);
      return;
    }
    setStatus('idle');
    const exists = selectedBlocks.some((b) => b.uid === block.uid);
    if (exists) {
      setSelectedBlocks((prev) => prev.filter((b) => b.uid !== block.uid));
    } else {
      setSelectedBlocks((prev) => [...prev, block]);
      speakChinese(block.hanzi, 0.85);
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
      <div className="h-full min-h-0 flex flex-col gap-2 pb-1 animate-fade-in">
        {/* Pinned Top bar */}
        <div className="shrink-0 flex items-center justify-between gap-2 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl px-2.5 py-2 shadow-sm">
          <button
            onClick={() => {
              if (pageMode === 'practice') {
                setPageMode('theory');
              } else {
                setActiveLesson(null);
              }
              setShowLessonMenu(false);
            }}
            className="p-1.5 rounded-xl bg-pink-50 border border-pink-200/90 text-rose-700 hover:bg-pink-100 active:scale-95 transition"
            aria-label={pageMode === 'practice' ? t('Quay lại Lý thuyết', '返回语法讲解') : t('Quay lại Danh sách', '返回列表')}
            title={pageMode === 'practice' ? t('Quay lại Lý thuyết', '返回语法讲解') : t('Quay lại Danh sách', '返回列表')}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShowLessonMenu((v) => !v)}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-xl border whitespace-nowrap active:scale-95 transition ${
              showLessonMenu
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white border-rose-500 shadow-md'
                : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 border-amber-500/35'
            }`}
            title={t('Chọn nhanh bài ngữ pháp', '快速切换语法课')}
          >
            <Menu className="w-3.5 h-3.5 shrink-0" />
            <span>
              {t(`Bài ${activeLesson.id}/20`, `第 ${activeLesson.id}/20 课`)} • {activeLesson.level}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                showLessonMenu ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Relative Wrapper so ☰ Menu floats cleanly on top & dims page underneath */}
        <div className="relative flex-1 min-h-0 flex flex-col">
          {showLessonMenu && (
            <>
              <div
                onClick={() => setShowLessonMenu(false)}
                className="absolute inset-0 z-20 rounded-3xl bg-pink-50/80 backdrop-blur-[2px] animate-fade-in"
              />
              <div className="absolute top-0 left-0 right-0 z-30 max-h-[78%] overflow-y-auto smooth-scroll bg-white border-2 border-pink-300 rounded-2xl p-1.5 space-y-1 shadow-2xl shadow-rose-900/20 animate-fade-in">
                {GRAMMAR_LESSONS.map((g) => {
                  const isSelected = g.id === activeLesson.id;
                  const isDone = completedIds.includes(g.id);
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => startLesson(g)}
                      className={`w-full px-3 py-2 rounded-xl text-left text-xs flex items-center justify-between gap-2 transition ${
                        isSelected
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-md'
                          : 'bg-pink-50/75 text-rose-950 hover:bg-pink-100 border border-pink-100 font-bold'
                      }`}
                    >
                      <span className="truncate">
                        {t(`Bài ${g.id}`, `第${g.id}课`)}: {g.title}
                      </span>
                      <span
                        className={`text-[10.5px] whitespace-nowrap shrink-0 flex items-center gap-1 ${
                          isSelected ? 'text-white/95' : isDone ? 'text-emerald-600' : 'text-rose-600 font-semibold'
                        }`}
                      >
                        {g.level}
                        {isDone && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

        {/* Single Fixed-Frame White Card (khung trắng đứng yên, chỉ trượt nội dung bên trong) */}
        <div className="h-full flex-1 min-h-0 flex flex-col bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-3xl shadow-xl overflow-hidden">
          {lessonDone ? (
            <div ref={innerScrollRef} className="flex-1 min-h-0 overflow-y-auto smooth-scroll p-6 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-emerald-600" />
              </div>
              <h4 className="text-lg font-extrabold text-rose-950">
                {t('Đã thông thạo cấu trúc này!', '已掌握此语法结构！')}
              </h4>
              <p className="text-xs text-rose-800">
                {t(
                  `Bạn đã hoàn thành toàn bộ ${activeLesson.exercises.length} bài tập của bài`,
                  `您已完成本课全部 ${activeLesson.exercises.length} 道练习：`
                )}{' '}
                <strong>{activeLesson.title}</strong>.
              </p>
              <div className="flex gap-2 pt-2 w-full max-w-xs">
                <button
                  onClick={() => startLesson(activeLesson)}
                  className="flex-1 py-2.5 rounded-2xl bg-pink-50 hover:bg-pink-100 text-rose-900 text-xs font-bold border border-pink-200"
                >
                  {t('Luyện lại', '再练一次')}
                </button>
                {activeLesson.id < GRAMMAR_LESSONS.length && (
                  <button
                    onClick={() => {
                      const next = GRAMMAR_LESSONS.find((g) => g.id === activeLesson.id + 1);
                      if (next) startLesson(next);
                    }}
                    className="flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-extrabold"
                  >
                    {t('Bài tiếp theo →', '下一课 →')}
                  </button>
                )}
              </div>
            </div>
          ) : pageMode === 'theory' ? (
            <>
              {/* Pinned Theory Sub-header (Trang Lý thuyết riêng biệt) */}
              <div className="shrink-0 px-4 pt-3 pb-2.5 border-b border-pink-200/70 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-xl whitespace-nowrap">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  {t('Trang Lý thuyết', '语法讲解页')}
                </span>
                <span className="text-[11px] font-bold text-rose-600 whitespace-nowrap shrink-0">
                  {t(`Sau đó: ${activeLesson.exercises.length} bài tập`, `随后 ${activeLesson.exercises.length} 道练习`)}
                </span>
              </div>

              {/* Scrollable Inner Theory Content */}
              <div
                ref={innerScrollRef}
                data-no-scroll-top="true"
                className="flex-1 min-h-0 overflow-y-auto smooth-scroll px-4 py-3 space-y-3"
              >
                <h3 className="text-base font-extrabold text-rose-950 leading-snug">{activeLesson.title}</h3>
                <div className="bg-gradient-to-r from-amber-500/15 to-rose-500/15 border border-amber-500/35 rounded-2xl px-3.5 py-2.5">
                  <p className="text-sm font-bold text-rose-950 font-chinese">{activeLesson.formula}</p>
                </div>
                <p className="text-xs text-rose-900 leading-relaxed">{activeLesson.explanation}</p>

                <div className="bg-rose-50/90 border border-rose-500/35 rounded-2xl p-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-rose-800 leading-relaxed">
                    <strong>{t('Bẫy người Việt hay sai:', '常见易错点：')}</strong> {activeLesson.vietnameseTrap}
                  </p>
                </div>

                <div className="space-y-2 pt-0.5">
                  <p className="text-[11px] font-bold uppercase text-rose-500">
                    {t('Ví dụ minh họa (chạm để nghe)', '例句示范（点击发音）')}
                  </p>
                  {activeLesson.examples.map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => speakChinese(ex.hanzi, 0.9)}
                      className="w-full text-left p-3 rounded-2xl bg-pink-50/85 border border-pink-200/80 hover:border-pink-300/80 flex items-center justify-between gap-2 transition active:scale-[0.99]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-rose-950 font-chinese">{ex.hanzi}</p>
                        <p className="text-xs text-amber-700">{ex.pinyin}</p>
                        <p className="text-xs text-rose-600">{ex.meaning}</p>
                      </div>
                      <Volume2 className="w-4 h-4 text-sky-600 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Pinned Bottom Action Bar -> Chuyển sang Bài tập 1/10 */}
              <div className="shrink-0 px-4 pt-2.5 pb-3.5 border-t border-pink-200/70">
                <button
                  onClick={() => {
                    setPageMode('practice');
                    setExIndex(0);
                    resetCurrentExercise();
                  }}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-extrabold text-sm shadow-lg active:scale-95 transition flex items-center justify-center gap-1.5"
                >
                  <span>{t(`Bắt đầu ${activeLesson.exercises.length} bài tập ôn`, `开始 ${activeLesson.exercises.length} 道练习`)}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : currentEx ? (
            <>
              {/* Pinned Practice Sub-header (Mỗi bài tập 1 trang riêng: 1/10 -> 10/10) */}
              <div className="shrink-0 px-4 pt-3 pb-2.5 border-b border-pink-200/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setPageMode('theory')}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-[11px] font-bold text-amber-800 whitespace-nowrap active:scale-95 transition"
                    title={t('Quay lại trang Lý thuyết', '返回语法讲解页')}
                  >
                    <BookOpen className="w-3 h-3 shrink-0" />
                    {t('Lý thuyết', '讲解')}
                  </button>
                  <span className="text-xs font-extrabold text-emerald-700 whitespace-nowrap shrink-0">
                    {t(`Bài tập ${exIndex + 1}/${activeLesson.exercises.length}`, `练习 ${exIndex + 1}/${activeLesson.exercises.length}`)}
                  </span>
                </div>
                {/* Mode Switch: Ghép thẻ vs Gõ Pinyin */}
                <div className="flex items-center gap-1 p-0.5 rounded-xl bg-pink-50/85 border border-pink-200/80 shrink-0">
                  <button
                    onClick={() => {
                      setPracticeMode('blocks');
                      resetCurrentExercise();
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                      practiceMode === 'blocks' ? 'bg-amber-500 text-white' : 'text-rose-600'
                    }`}
                  >
                    <Puzzle className="w-3 h-3 shrink-0" /> {t('Ghép thẻ', '选词组句')}
                  </button>
                  <button
                    onClick={() => {
                      setPracticeMode('pinyin');
                      resetCurrentExercise();
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                      practiceMode === 'pinyin' ? 'bg-sky-500 text-white' : 'text-rose-600'
                    }`}
                  >
                    <Keyboard className="w-3 h-3 shrink-0" /> {t('Gõ Pinyin', '拼音打字')}
                  </button>
                </div>
              </div>

              {/* Scrollable Inner Practice Content (chỉ 1 câu bài tập duy nhất trên trang) */}
              <div ref={innerScrollRef} className="flex-1 min-h-0 overflow-y-auto smooth-scroll px-4 py-3 space-y-3">

                {/* Vietnamese Prompt (đã xóa dòng DỊCH & GHÉP THÀNH CÂU TIẾNG TRUNG CHUẨN thừa) */}
                <div className="bg-pink-50/85 border border-pink-200/80 rounded-2xl p-3">
                  <p className="text-base font-bold text-rose-950">“{currentEx.vietnamesePrompt}”</p>
                  <p className="text-xs text-amber-700 mt-1 flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" /> {t('Gợi ý:', '提示：')} {currentEx.hint}
                  </p>
                </div>

                {practiceMode === 'blocks' ? (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] text-rose-600 whitespace-nowrap">
                        {t('Chạm ghép đúng thứ tự:', '按正确语序点击词块：')}
                      </span>
                      <button
                        onClick={() => setShowPinyinOnBlocks((v) => !v)}
                        className="text-[11px] font-bold text-sky-600 hover:underline whitespace-nowrap shrink-0"
                      >
                        {showPinyinOnBlocks ? t('Ẩn Pinyin', '隐藏拼音') : t('Hiện Pinyin', '显示拼音')}
                      </button>
                    </div>

                    {/* Drop zone */}
                    <div className="min-h-[60px] p-2.5 rounded-2xl bg-pink-50/85 border-2 border-dashed border-pink-200/90 flex flex-wrap gap-2 items-center">
                      {selectedBlocks.length === 0 ? (
                        <span className="text-xs text-rose-400 italic">
                          {t('Câu bạn ghép sẽ hiện ở đây...', '你组成的句子会显示在这里...')}
                        </span>
                      ) : (
                        selectedBlocks.map((b) => (
                          <button
                            key={b.uid}
                            onClick={() => handleToggleBlock(b)}
                            className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/60 text-rose-950 active:scale-95 transition"
                          >
                            <span className="text-sm font-bold font-chinese block leading-tight">{b.hanzi}</span>
                            {showPinyinOnBlocks && (
                              <span className="text-[11.5px] text-amber-800 block">{b.pinyin}</span>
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
                                ? 'bg-white/82 border-pink-200/80 text-rose-700 opacity-40 cursor-not-allowed'
                                : 'bg-white/85 border-pink-300/80 hover:border-amber-400 text-rose-950'
                            }`}
                          >
                            <span className="text-sm font-bold font-chinese block leading-tight">{b.hanzi}</span>
                            {showPinyinOnBlocks && (
                              <span className="text-[11.5px] text-rose-800 block">{b.pinyin}</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  /* Pinyin Typing Mode */
                  <div className="space-y-2">
                    <p className="text-xs text-sky-700">
                      {t(
                        'Bật bàn phím tiếng Trung (Pinyin) trên điện thoại/máy tính rồi gõ ra câu chữ Hán:',
                        '请切换到中文拼音键盘输入汉字句子：'
                      )}
                    </p>
                    <input
                      type="text"
                      value={typedHanzi}
                      onChange={(e) => {
                        setTypedHanzi(e.target.value);
                        setStatus('idle');
                      }}
                      placeholder={`${t('Gõ Pinyin để ra chữ Hán', '输入汉字')} (${currentEx.targetPinyin})...`}
                      className="w-full px-3.5 py-3 rounded-2xl bg-pink-50/85 border border-pink-200/90 focus:border-sky-400 focus:outline-none text-base font-chinese text-rose-950"
                    />
                    <button
                      onClick={() => speakChinese(currentEx.targetHanzi, 0.85)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> {t('Nghe câu mẫu để gõ theo', '听示范朗读')}
                    </button>
                  </div>
                )}

                {/* Feedback */}
                {status === 'wrong' && (
                  <div className="p-3 rounded-2xl bg-rose-50/90 border border-rose-500/50 text-xs text-rose-800 space-y-1">
                    <p className="font-bold">
                      {t('Chưa khớp trật tự ngữ pháp, thử lại nhé!', '语序还不太对，再试一次吧！')}
                    </p>
                    <p className="text-xs text-rose-700">
                      {t('Đáp án chuẩn:', '正确答案：')}{' '}
                      <strong className="font-chinese text-rose-950">{currentEx.targetHanzi}</strong> ({currentEx.targetPinyin})
                    </p>
                  </div>
                )}

                {status === 'correct' && (
                  <div className="p-3 rounded-2xl bg-emerald-50/90 border border-emerald-500/50 text-xs text-emerald-800 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-emerald-700">{t('Chuẩn xác! +15 XP', '完全正确！+15 XP')}</p>
                      <p className="text-sm font-bold text-rose-950 font-chinese mt-0.5">{currentEx.targetHanzi}</p>
                      <p className="text-xs text-emerald-800">{currentEx.targetPinyin}</p>
                    </div>
                    <button
                      onClick={() => speakChinese(currentEx.targetHanzi, 0.9)}
                      className="p-2 rounded-xl bg-emerald-500/20 text-emerald-700"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Pinned Bottom Action Bar */}
              <div className="shrink-0 px-4 pt-2.5 pb-3.5 border-t border-pink-200/70 flex items-center gap-2">
                {exIndex > 0 && (
                  <button
                    onClick={() => {
                      setExIndex((i) => Math.max(0, i - 1));
                      resetCurrentExercise();
                    }}
                    className="p-3 rounded-2xl bg-pink-50 border border-pink-200/80 text-rose-800 hover:text-rose-950 active:scale-95"
                    title={t('Bài tập trước', '上一题')}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={resetCurrentExercise}
                  className="p-3 rounded-2xl bg-pink-50 border border-pink-200/80 text-rose-800 hover:text-rose-950 active:scale-95"
                  title={t('Làm lại', '重置')}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                {status === 'correct' ? (
                  <button
                    onClick={handleNextExercise}
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-sm shadow-lg active:scale-95 transition"
                  >
                    {exIndex < activeLesson.exercises.length - 1
                      ? t(`Bài tập tiếp theo (${exIndex + 2}/${activeLesson.exercises.length})`, `下一题 (${exIndex + 2}/${activeLesson.exercises.length})`)
                      : t('Hoàn thành bài ngữ pháp 🎉', '完成本课语法 🎉')}
                  </button>
                ) : (
                  <button
                    onClick={handleCheck}
                    disabled={
                      practiceMode === 'blocks'
                        ? selectedBlocks.length === 0
                        : typedHanzi.trim().length === 0
                    }
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 disabled:opacity-40 text-white font-extrabold text-sm shadow-lg active:scale-95 transition"
                  >
                    {t('Kiểm tra câu', '检查句子')}
                  </button>
                )}
              </div>
            </>
          ) : null}
        </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // GRAMMAR LESSON LIST VIEW
  // =========================================================================
  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      {/* Pinned Header Banner */}
      <div className="shrink-0 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-lg shadow-pink-200/35">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-normal text-amber-700 bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0">
            <BookOpen className="w-3 h-3 shrink-0" /> {t('20 Cấu Trúc Cốt Lõi', '20个核心语法句型')}
          </span>
          <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-emerald-600 whitespace-nowrap shrink-0">
            <Sparkles className="w-3.5 h-3.5 shrink-0" /> {completedIds.length}/20 {t('bài', '课')}
          </span>
        </div>
        <h2 className="text-base font-extrabold text-rose-950 mt-1.5 leading-snug">
          {t('Ngữ Pháp Ghép Câu & Nhắn Tin', '语法组句与打字实战')}
        </h2>

        {/* Filter Pills */}
        <div className="grid grid-cols-4 gap-1 mt-2.5 p-1 bg-pink-50/85 rounded-2xl border border-pink-200/80">
          {(['ALL', 'HSK 1', 'HSK 2', 'HSK 3'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`py-1.5 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap transition ${
                levelFilter === lvl
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow'
                  : 'text-rose-600 hover:text-rose-950'
              }`}
            >
              {lvl === 'ALL' ? t('Tất cả', '全部') : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Lesson Cards */}
      <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll space-y-2.5 pb-8">
        {filteredLessons.map((lesson) => {
          const isDone = completedIds.includes(lesson.id);
          const lvlColor =
            lesson.level === 'HSK 1'
              ? 'bg-emerald-500/20 text-emerald-700 border-emerald-500/40'
              : lesson.level === 'HSK 2'
              ? 'bg-sky-500/20 text-sky-700 border-sky-500/40'
              : 'bg-amber-500/20 text-amber-700 border-amber-500/40';

          return (
            <button
              key={lesson.id}
              onClick={() => startLesson(lesson)}
              className={`w-full text-left p-3.5 rounded-2xl backdrop-blur-md border transition active:scale-[0.98] flex items-center gap-3 shadow-lg ${
                isDone
                  ? 'bg-emerald-50/90 border-emerald-500/45 hover:bg-emerald-50/90'
                  : 'bg-white/82 border-pink-200/90 hover:border-amber-400/60'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                  isDone
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gradient-to-tr from-pink-400 to-rose-400 text-white'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-5 h-5" /> : lesson.id}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`text-[11.5px] font-bold px-2 py-0.5 rounded-full border ${lvlColor}`}>
                    {lesson.level}
                  </span>
                  <span className="text-[11.5px] text-rose-600">
                    {t(`Tháng ${lesson.month} • ${lesson.exercises.length} câu thực hành`, `第${lesson.month}月 • ${lesson.exercises.length} 道练习`)}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-rose-950 mt-1 truncate">{lesson.title}</h3>
                <p className="text-xs text-amber-700 font-chinese truncate mt-0.5">
                  {lesson.formula}
                </p>
              </div>

              <ChevronRight className="w-4 h-4 text-rose-600 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
