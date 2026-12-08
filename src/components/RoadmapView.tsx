import React, { useState, useRef, useLayoutEffect, useCallback } from 'react';
import { CONVERSATION_LEVELS, LearningLevel } from '../data/conversations';
import { ALL_LEVEL_CHAPTERS, LessonChapter } from '../data/lessonChapters';
import { Lock, Unlock, CheckCircle2, Play, MessageSquare, X, ChevronRight, Calendar } from 'lucide-react';

interface RoadmapViewProps {
  unlockedLevel: number;
  completedChaptersByLevel: Record<number, number[]>;
  onStartChapter: (level: LearningLevel, chapter: LessonChapter) => void;
  onStartDialogue: (level: LearningLevel) => void;
}

type MonthFilter = 'all' | 1 | 2 | 3;

const MONTH_PHASES: {
  month: 1 | 2 | 3;
  label: string;
  range: [number, number];
  subtitle: string;
  goal: string;
  badgeClass: string;
}[] = [
  {
    month: 1,
    label: 'Tháng 1 • Ải 1–8',
    range: [1, 8],
    subtitle: 'Sinh tồn & Giao tiếp nền tảng',
    goal: 'Chào hỏi, ăn uống, mua sắm, hỏi đường, khách sạn, công sở',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    month: 2,
    label: 'Tháng 2 • Ải 9–16',
    range: [9, 16],
    subtitle: 'Đời sống, Thời gian & Nhắn tin Pinyin',
    goal: 'Giờ giấc, gia đình, thời tiết, thói quen, chat WeChat & Taobao',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/40'
  },
  {
    month: 3,
    label: 'Tháng 3 • Ải 17–24',
    range: [17, 24],
    subtitle: 'Thực chiến HSK 2–3 & Đàm phán',
    goal: 'Sân bay, thuê nhà, cảm xúc, thể thao, du lịch, kinh doanh & kể chuyện',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
  }
];

interface Point {
  x: number;
  y: number;
  levelNumber: number;
  isCompleted: boolean;
  isUnlocked: boolean;
}

interface PhaseZigzagPathProps {
  phaseLevels: LearningLevel[];
  unlockedLevel: number;
  freeExplore: boolean;
  getCompletedChapters: (levelNumber: number) => number[];
  onSelectLevel: (level: LearningLevel) => void;
}

const PhaseZigzagPath: React.FC<PhaseZigzagPathProps> = ({
  phaseLevels,
  unlockedLevel,
  freeExplore,
  getCompletedChapters,
  onSelectLevel
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [points, setPoints] = useState<Point[]>([]);

  useLayoutEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      if (!container) return;
      const cRect = container.getBoundingClientRect();
      const measured: Point[] = [];

      for (const lvl of phaseLevels) {
        const btn = buttonRefs.current[lvl.levelNumber];
        if (!btn) continue;
        const bRect = btn.getBoundingClientRect();
        const completedChapters = getCompletedChapters(lvl.levelNumber);
        const isCompleted = completedChapters.length >= 4 || lvl.levelNumber < unlockedLevel;
        const isUnlocked = freeExplore || lvl.levelNumber <= unlockedLevel;

        measured.push({
          x: bRect.left - cRect.left + bRect.width / 2,
          y: bRect.top - cRect.top + bRect.height / 2,
          levelNumber: lvl.levelNumber,
          isCompleted,
          isUnlocked
        });
      }

      setPoints(measured);
    };

    measure();
    const rafId = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [phaseLevels, unlockedLevel, freeExplore, getCompletedChapters]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-xs flex flex-col items-center space-y-8 my-1"
    >
      {/* Curved S-shape Zigzag SVG Connector (Kiểu B) */}
      {points.length > 1 && (() => {
        const gradId = `zigzagDoneGrad-${phaseLevels[0]?.levelNumber ?? 0}`;
        return (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>

            {points.slice(0, -1).map((p1, idx) => {
              const p2 = points[idx + 1];
              const midY = (p1.y + p2.y) / 2;
              const d = `M ${p1.x} ${p1.y} C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
              const midX = (p1.x + p2.x) / 2;

              const segDone = p1.isCompleted;
              const segActive = !segDone && p1.isUnlocked && p2.isUnlocked;

              return (
                <g key={`${p1.levelNumber}-${p2.levelNumber}`}>
                  {/* Dark contrast halo so curve stands out over hinh.jpg */}
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(2, 6, 23, 0.72)"
                    strokeWidth={10}
                    strokeLinecap="round"
                  />
                  {/* Main curved zigzag path */}
                  <path
                    d={d}
                    fill="none"
                    stroke={
                      segDone
                        ? `url(#${gradId})`
                        : segActive
                        ? '#fbbf24'
                        : 'rgba(226, 232, 240, 0.45)'
                    }
                    strokeWidth={segDone || segActive ? 5 : 4}
                    strokeLinecap="round"
                    strokeDasharray={segDone ? undefined : '8 7'}
                  />
                  {/* Center accent dot along the S-curve */}
                  <circle
                    cx={midX}
                    cy={midY}
                    r={segDone || segActive ? 4 : 3}
                    fill={segDone ? '#34d399' : segActive ? '#fbbf24' : '#94a3b8'}
                    stroke="#020617"
                    strokeWidth={1.5}
                  />
                </g>
              );
            })}
          </svg>
        );
      })()}

      {phaseLevels.map((level, idx) => {
        const completedChapters = getCompletedChapters(level.levelNumber);
        const isCompleted = completedChapters.length >= 4 || level.levelNumber < unlockedLevel;
        const isUnlocked = freeExplore || level.levelNumber <= unlockedLevel;
        const isCurrent = level.levelNumber === unlockedLevel && !isCompleted;

        const offsetClass = idx % 2 === 0 ? '-translate-x-12' : 'translate-x-12';

        return (
          <div
            key={level.id}
            className={`relative z-10 flex flex-col items-center transition-all duration-300 ${offsetClass}`}
          >
            <button
              ref={(el) => {
                buttonRefs.current[level.levelNumber] = el;
              }}
              onClick={() => {
                if (isUnlocked) {
                  onSelectLevel(level);
                }
              }}
              className={`relative w-20 h-20 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl active:scale-95 border-4 ${
                isCurrent
                  ? 'bg-gradient-to-tr ' + level.color + ' border-amber-400 ring-4 ring-amber-400/25 scale-110 shadow-amber-500/30'
                  : isCompleted
                  ? 'bg-gradient-to-tr from-emerald-600 to-teal-700 border-emerald-400/80 shadow-emerald-500/20'
                  : isUnlocked
                  ? 'bg-gradient-to-tr ' + level.color + ' border-slate-200/40 shadow-slate-900/60'
                  : 'bg-slate-900/85 border-slate-700 text-slate-500 cursor-not-allowed opacity-70'
              }`}
            >
              {isUnlocked ? (
                <span className="text-3xl select-none">{level.icon}</span>
              ) : (
                <Lock className="w-7 h-7 text-slate-500" />
              )}

              <span className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full bg-slate-950/90 border border-slate-600 text-[10px] font-extrabold text-white flex items-center justify-center shadow">
                {level.levelNumber}
              </span>

              {isCompleted && (
                <div className="absolute -top-1 -right-1 bg-amber-400 text-slate-950 p-1 rounded-full shadow">
                  <CheckCircle2 className="w-4 h-4 fill-amber-400 text-slate-950" />
                </div>
              )}

              {isCurrent && (
                <div className="absolute -top-2.5 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow animate-bounce">
                  Ải này!
                </div>
              )}

              {isUnlocked && (
                <div className="absolute -bottom-2.5 flex items-center gap-1 bg-slate-950/95 px-2 py-0.5 rounded-full border border-slate-700 shadow">
                  {[1, 2, 3, 4].map((ch) => (
                    <span
                      key={ch}
                      className={`w-1.5 h-1.5 rounded-full ${
                        completedChapters.includes(ch) ? 'bg-emerald-400' : 'bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
              )}
            </button>

            {/* Title Pill */}
            <div className="text-center mt-3.5 max-w-[160px] bg-slate-950/80 backdrop-blur-sm border border-slate-800/80 px-2.5 py-1.5 rounded-2xl shadow">
              <h4 className={`text-xs font-bold leading-snug ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                {level.title}
              </h4>
              <p className="text-[10px] text-slate-300/80 truncate mt-0.5">{level.subtitle}</p>
              {isUnlocked && (
                <span className="inline-block mt-0.5 text-[10px] font-semibold text-emerald-400">
                  {completedChapters.length}/4 chương
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  unlockedLevel,
  completedChaptersByLevel,
  onStartChapter,
  onStartDialogue
}) => {
  const [selectedPreview, setSelectedPreview] = useState<LearningLevel | null>(null);
  const [monthFilter, setMonthFilter] = useState<MonthFilter>('all');
  const [freeExplore, setFreeExplore] = useState<boolean>(() => {
    return localStorage.getItem('roadmap_free_explore') === '1';
  });

  const toggleFreeExplore = () => {
    const next = !freeExplore;
    setFreeExplore(next);
    localStorage.setItem('roadmap_free_explore', next ? '1' : '0');
  };

  const getCompletedChapters = useCallback(
    (levelNumber: number): number[] => {
      const saved = completedChaptersByLevel[levelNumber] || [];
      if (levelNumber < unlockedLevel && saved.length === 0) {
        return [1, 2, 3, 4];
      }
      return saved;
    },
    [completedChaptersByLevel, unlockedLevel]
  );

  const totalCompletedChapters = CONVERSATION_LEVELS.reduce(
    (sum, lvl) => sum + getCompletedChapters(lvl.levelNumber).length,
    0
  );
  const totalChapters = CONVERSATION_LEVELS.length * 4;
  const progressPct = Math.round((totalCompletedChapters / totalChapters) * 100);

  const visiblePhases =
    monthFilter === 'all' ? MONTH_PHASES : MONTH_PHASES.filter((p) => p.month === monthFilter);

  return (
    <div className="relative pt-2 pb-12 px-1 flex flex-col items-center">
      {/* Roadmap Title & 90-Day Progress Banner */}
      <div className="w-full bg-slate-900/75 backdrop-blur-md border border-slate-700/70 rounded-3xl p-4 mb-4 shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-full">
            <Calendar className="w-3 h-3" /> Lộ Trình 90 Ngày Giao Tiếp
          </span>
          <button
            onClick={toggleFreeExplore}
            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border transition active:scale-95 ${
              freeExplore
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:text-white'
            }`}
            title="Mở khóa tự chọn mọi ải"
          >
            {freeExplore ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
            {freeExplore ? 'Đang mở tự do' : 'Mở khóa tự chọn'}
          </button>
        </div>

        <h2 className="text-lg font-extrabold text-white mt-2">
          24 Ải Thực Chiến • 96 Chương
        </h2>
        <p className="text-[11px] text-slate-300 mt-0.5">
          Học từ → Tập nói Micro → Chọn nghĩa → Gõ Pinyin & Phản xạ đối đáp (48 câu nói / ải)
        </p>

        {/* Overall Progress Bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="text-slate-300 font-medium">
              Tiến độ 3 tháng: <strong className="text-white">{totalCompletedChapters}/{totalChapters}</strong> chương
            </span>
            <span className="font-bold text-amber-400">{progressPct}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800/90 rounded-full overflow-hidden border border-slate-700/60">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 transition-all duration-500"
              style={{ width: `${Math.max(progressPct, 2)}%` }}
            />
          </div>
        </div>

        {/* Month Filter Pills */}
        <div className="grid grid-cols-4 gap-1 mt-3 p-1 bg-slate-950/70 rounded-2xl border border-slate-800">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 1, label: 'Tháng 1' },
              { id: 2, label: 'Tháng 2' },
              { id: 3, label: 'Tháng 3' }
            ] as { id: MonthFilter; label: string }[]
          ).map((tab) => (
            <button
              key={String(tab.id)}
              onClick={() => setMonthFilter(tab.id)}
              className={`py-1.5 rounded-xl text-[11px] font-bold transition ${
                monthFilter === tab.id
                  ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Winding Roadmap Grouped by 3 Monthly Phases */}
      <div className="w-full space-y-6">
        {visiblePhases.map((phase) => {
          const phaseLevels = CONVERSATION_LEVELS.filter(
            (lvl) => lvl.levelNumber >= phase.range[0] && lvl.levelNumber <= phase.range[1]
          );

          return (
            <div key={phase.month} className="w-full flex flex-col items-center">
              {/* Phase Header Card */}
              <div className="w-full bg-slate-900/75 backdrop-blur-md border border-slate-700/70 rounded-2xl px-3.5 py-2.5 mb-5 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${phase.badgeClass}`}>
                    {phase.label}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">
                    {phaseLevels.length} chủ đề • {phaseLevels.length * 18} từ cốt lõi
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mt-1">{phase.subtitle}</h3>
                <p className="text-[11px] text-slate-300/90 mt-0.5">{phase.goal}</p>
              </div>

              {/* Curved Winding Zigzag Path */}
              <PhaseZigzagPath
                phaseLevels={phaseLevels}
                unlockedLevel={unlockedLevel}
                freeExplore={freeExplore}
                getCompletedChapters={getCompletedChapters}
                onSelectLevel={(lvl) => setSelectedPreview(lvl)}
              />
            </div>
          );
        })}
      </div>

      {/* Level Selection Modal with 4 Chapters */}
      {selectedPreview && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900/95 border border-slate-700/80 rounded-3xl p-5 w-full max-w-sm max-h-[85dvh] flex flex-col shadow-2xl animate-fade-in relative my-auto">
            <button
              onClick={() => setSelectedPreview(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3 pr-8 shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selectedPreview.color} flex items-center justify-center text-2xl shadow-lg shrink-0`}
              >
                {selectedPreview.icon}
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  Ải {selectedPreview.levelNumber}/24 • 4 Chương bài tập
                </span>
                <h3 className="text-base font-bold text-white truncate">{selectedPreview.title}</h3>
                <p className="text-[11px] text-slate-400 truncate">{selectedPreview.subtitle}</p>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5 my-1">
              {(ALL_LEVEL_CHAPTERS[selectedPreview.levelNumber] || []).map((ch) => {
                const completedChapters = getCompletedChapters(selectedPreview.levelNumber);
                const isChDone = completedChapters.includes(ch.chapterNumber);
                const nextRecommended =
                  [1, 2, 3, 4].find((n) => !completedChapters.includes(n)) || 1;
                const isNext = !isChDone && ch.chapterNumber === nextRecommended;

                return (
                  <button
                    key={ch.chapterNumber}
                    onClick={() => {
                      const lvl = selectedPreview;
                      setSelectedPreview(null);
                      onStartChapter(lvl, ch);
                    }}
                    className={`w-full text-left p-3 rounded-2xl border transition active:scale-[0.98] flex items-center gap-3 ${
                      isNext
                        ? 'bg-emerald-950/60 border-emerald-500/60 hover:bg-emerald-950/80 shadow-lg shadow-emerald-950/40'
                        : isChDone
                        ? 'bg-slate-800/60 border-emerald-700/40 hover:bg-slate-800'
                        : 'bg-slate-800/70 border-slate-700/70 hover:bg-slate-800'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                        isChDone
                          ? 'bg-emerald-500 text-slate-950'
                          : isNext
                          ? 'bg-gradient-to-tr from-amber-500 to-red-500 text-white'
                          : 'bg-slate-900 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {isChDone ? <CheckCircle2 className="w-5 h-5" /> : ch.chapterNumber}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${ch.badgeColor}`}
                        >
                          {ch.difficultyLabel}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {ch.lesson.exercises.length} câu • +{ch.xpReward} XP
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white mt-1 truncate">
                        Chương {ch.chapterNumber}: {ch.title}
                      </p>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{ch.description}</p>
                    </div>

                    <div className="shrink-0">
                      {isNext ? (
                        <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-xl bg-emerald-500 text-slate-950 text-[10px] font-extrabold">
                          <Play className="w-3 h-3 fill-slate-950" /> Học
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 mt-2 border-t border-slate-800 shrink-0">
              <button
                onClick={() => {
                  const lvl = selectedPreview;
                  setSelectedPreview(null);
                  onStartDialogue(lvl);
                }}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-2xl text-xs border border-slate-700 flex items-center justify-center gap-2 transition active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                Luyện nói kịch bản hội thoại thực tế
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
