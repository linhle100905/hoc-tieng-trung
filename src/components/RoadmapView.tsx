import React, { useState, useRef, useLayoutEffect, useCallback } from 'react';
import { CONVERSATION_LEVELS, LearningLevel } from '../data/conversations';
import { ALL_LEVEL_CHAPTERS, LessonChapter } from '../data/lessonChapters';
import { Lock, Unlock, CheckCircle2, Play, MessageSquare, X, ChevronRight, Calendar, Target } from 'lucide-react';
import { useLanguage, translateDifficultyLabel } from '../utils/i18n';

interface RoadmapViewProps {
  unlockedLevel: number;
  completedChaptersByLevel: Record<number, number[]>;
  completedLevelReviews: number[];
  onStartChapter: (level: LearningLevel, chapter: LessonChapter) => void;
  onStartLevelReview: (level: LearningLevel) => void;
  onStartDialogue: (level: LearningLevel) => void;
}

type MonthFilter = 'all' | 1 | 2 | 3;

const MONTH_PHASES: {
  month: 1 | 2 | 3;
  labelVi: string;
  labelZh: string;
  range: [number, number];
  subtitleVi: string;
  subtitleZh: string;
  goalVi: string;
  goalZh: string;
  badgeClass: string;
}[] = [
  {
    month: 1,
    labelVi: 'Tháng 1 • Ải 1–8',
    labelZh: '第1个月 • 第1–8关',
    range: [1, 8],
    subtitleVi: 'Sinh tồn & Giao tiếp nền tảng',
    subtitleZh: '日常生存与基础交际',
    goalVi: 'Chào hỏi, ăn uống, mua sắm, hỏi đường, khách sạn, công sở',
    goalZh: '打招呼、点餐、购物、问路、酒店住宿、职场交流',
    badgeClass: 'bg-pink-100 text-rose-700 border-pink-300'
  },
  {
    month: 2,
    labelVi: 'Tháng 2 • Ải 9–16',
    labelZh: '第2个月 • 第9–16关',
    range: [9, 16],
    subtitleVi: 'Đời sống, Thời gian & Nhắn tin Pinyin',
    subtitleZh: '生活日常、时间与微信聊天',
    goalVi: 'Giờ giấc, gia đình, thời tiết, thói quen, chat WeChat & Taobao',
    goalZh: '时间安排、家庭、天气、日常习惯、微信与淘宝交流',
    badgeClass: 'bg-rose-100 text-rose-700 border-rose-300'
  },
  {
    month: 3,
    labelVi: 'Tháng 3 • Ải 17–24',
    labelZh: '第3个月 • 第17–24关',
    range: [17, 24],
    subtitleVi: 'Thực chiến HSK 2–3 & Đàm phán',
    subtitleZh: 'HSK 2–3 实战与谈判表达',
    goalVi: 'Sân bay, thuê nhà, cảm xúc, thể thao, du lịch, kinh doanh & kể chuyện',
    goalZh: '机场出行、租房、情绪表达、运动、旅游、商务谈判与叙事',
    badgeClass: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-300'
  }
];

interface Point {
  x: number;
  y: number;
  nodeKey: string;
  isCompleted: boolean;
  isUnlocked: boolean;
}

interface PhaseZigzagPathProps {
  phaseLevels: LearningLevel[];
  unlockedLevel: number;
  freeExplore: boolean;
  getCompletedChapters: (levelNumber: number) => number[];
  completedLevelReviews: number[];
  onSelectLevel: (level: LearningLevel) => void;
  onStartLevelReview: (level: LearningLevel) => void;
}

const PhaseZigzagPath: React.FC<PhaseZigzagPathProps> = ({
  phaseLevels,
  unlockedLevel,
  freeExplore,
  getCompletedChapters,
  completedLevelReviews,
  onSelectLevel,
  onStartLevelReview
}) => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [points, setPoints] = useState<Point[]>([]);

  useLayoutEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      if (!container) return;
      const cRect = container.getBoundingClientRect();
      const measured: Point[] = [];

      for (const lvl of phaseLevels) {
        const lvlKey = `lvl-${lvl.levelNumber}`;
        const revKey = `rev-${lvl.levelNumber}`;
        const completedChapters = getCompletedChapters(lvl.levelNumber);
        const isChaptersDone = completedChapters.length >= 4 || lvl.levelNumber < unlockedLevel;
        const isLevelUnlocked = freeExplore || lvl.levelNumber <= unlockedLevel;
        const isReviewDone = completedLevelReviews.includes(lvl.levelNumber);
        const isReviewUnlocked = freeExplore || isChaptersDone;

        const lvlBtn = buttonRefs.current[lvlKey];
        if (lvlBtn) {
          const bRect = lvlBtn.getBoundingClientRect();
          measured.push({
            x: bRect.left - cRect.left + bRect.width / 2,
            y: bRect.top - cRect.top + bRect.height / 2,
            nodeKey: lvlKey,
            isCompleted: isChaptersDone,
            isUnlocked: isLevelUnlocked
          });
        }

        const revBtn = buttonRefs.current[revKey];
        if (revBtn) {
          const bRect = revBtn.getBoundingClientRect();
          measured.push({
            x: bRect.left - cRect.left + bRect.width / 2,
            y: bRect.top - cRect.top + bRect.height / 2,
            nodeKey: revKey,
            isCompleted: isReviewDone || lvl.levelNumber < unlockedLevel,
            isUnlocked: isReviewUnlocked
          });
        }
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
  }, [phaseLevels, unlockedLevel, freeExplore, getCompletedChapters, completedLevelReviews]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-xs flex flex-col items-center space-y-6 my-1"
    >
      {/* Solid Curved S-shape Zigzag SVG Connector */}
      {points.length > 1 && (() => {
        const gradId = `zigzagDoneGrad-${phaseLevels[0]?.levelNumber ?? 0}`;
        return (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#fb7185" />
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
                <g key={`${p1.nodeKey}-${p2.nodeKey}`}>
                  {/* Soft white-cream halo for clean contrast on pastel pink background */}
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.88)"
                    strokeWidth={10}
                    strokeLinecap="round"
                  />
                  {/* Solid continuous curved zigzag line */}
                  <path
                    d={d}
                    fill="none"
                    stroke={
                      segDone
                        ? `url(#${gradId})`
                        : segActive
                        ? '#f472b6'
                        : '#f9a8d4'
                    }
                    strokeWidth={segDone || segActive ? 5.5 : 4.5}
                    strokeLinecap="round"
                  />
                  {/* Cute pastel accent bead at midpoint */}
                  <circle
                    cx={midX}
                    cy={midY}
                    r={segDone || segActive ? 4.5 : 3.5}
                    fill={segDone ? '#fb7185' : segActive ? '#f472b6' : '#ffffff'}
                    stroke={segDone || segActive ? '#ffffff' : '#f472b6'}
                    strokeWidth={2}
                  />
                </g>
              );
            })}
          </svg>
        );
      })()}

      {phaseLevels.map((level, idx) => {
        const completedChapters = getCompletedChapters(level.levelNumber);
        const isChaptersDone = completedChapters.length >= 4 || level.levelNumber < unlockedLevel;
        const isUnlocked = freeExplore || level.levelNumber <= unlockedLevel;
        const isCurrent = level.levelNumber === unlockedLevel && !isChaptersDone;

        const isReviewDone = completedLevelReviews.includes(level.levelNumber);
        const isReviewUnlocked = freeExplore || isChaptersDone;
        const isReviewCurrent = isChaptersDone && !isReviewDone && level.levelNumber === unlockedLevel;

        const lvlNodeIdx = idx * 2;
        const revNodeIdx = idx * 2 + 1;
        const lvlOffsetClass = lvlNodeIdx % 2 === 0 ? '-translate-x-12' : 'translate-x-12';
        const revOffsetClass = revNodeIdx % 2 === 0 ? '-translate-x-12' : 'translate-x-12';

        return (
          <React.Fragment key={level.id}>
            {/* Main Topic Level Node */}
            <div className={`relative z-10 flex flex-col items-center transition-all duration-300 ${lvlOffsetClass}`}>
              <button
                ref={(el) => {
                  buttonRefs.current[`lvl-${level.levelNumber}`] = el;
                }}
                onClick={() => {
                  if (isUnlocked) {
                    onSelectLevel(level);
                  }
                }}
                className={`relative w-20 h-20 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-lg active:scale-95 border-4 ${
                  isCurrent
                    ? 'bg-gradient-to-tr ' + level.color + ' border-white ring-4 ring-pink-400/45 scale-110 shadow-pink-400/40'
                    : isChaptersDone
                    ? 'bg-gradient-to-tr from-pink-400 to-rose-400 border-white shadow-pink-300/50'
                    : isUnlocked
                    ? 'bg-gradient-to-tr ' + level.color + ' border-white/90 shadow-pink-300/40'
                    : 'bg-pink-100/90 border-white text-pink-400 cursor-not-allowed shadow-pink-200/50'
                }`}
              >
                {isUnlocked ? (
                  <span className="text-3xl select-none">{level.icon}</span>
                ) : (
                  <Lock className="w-7 h-7 text-pink-400" />
                )}

                <span className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full bg-white border-2 border-pink-300 text-[11.5px] font-extrabold text-rose-700 flex items-center justify-center shadow">
                  {level.levelNumber}
                </span>

                {isChaptersDone && (
                  <div className="absolute -top-1 -right-1 bg-rose-500 text-white p-1 rounded-full shadow">
                    <CheckCircle2 className="w-4 h-4 fill-rose-500 text-white" />
                  </div>
                )}

                {isCurrent && (
                  <div className="absolute -top-2.5 bg-rose-500 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full shadow animate-bounce whitespace-nowrap">
                    {t('Ải này!', '当前关卡')}
                  </div>
                )}

                {isUnlocked && (
                  <div className="absolute -bottom-2.5 flex items-center gap-1 bg-white/95 px-2 py-0.5 rounded-full border border-pink-200 shadow">
                    {[1, 2, 3, 4].map((ch) => (
                      <span
                        key={ch}
                        className={`w-1.5 h-1.5 rounded-full ${
                          completedChapters.includes(ch) ? 'bg-rose-500' : 'bg-pink-200'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </button>

              {/* Title Pill */}
              <div className="text-center mt-3.5 max-w-[160px] bg-white/88 backdrop-blur-md border border-pink-200/90 px-2.5 py-1.5 rounded-2xl shadow-md shadow-pink-200/40">
                <h4 className={`text-xs font-bold leading-snug ${isUnlocked ? 'text-rose-950' : 'text-rose-400'}`}>
                  {level.title}
                </h4>
                {isUnlocked && (
                  <span className="inline-block mt-0.5 text-[11px] font-bold text-rose-500">
                    {completedChapters.length}/4 {t('chương', '章节')}
                  </span>
                )}
              </div>
            </div>

            {/* Post-Level Comprehensive Review Node (48 câu tổng hợp ngay sau Ải) */}
            <div className={`relative z-10 flex flex-col items-center transition-all duration-300 ${revOffsetClass}`}>
              <button
                ref={(el) => {
                  buttonRefs.current[`rev-${level.levelNumber}`] = el;
                }}
                onClick={() => {
                  if (isReviewUnlocked) {
                    onStartLevelReview(level);
                  }
                }}
                className={`relative w-16 h-16 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-lg active:scale-95 border-4 ${
                  isReviewCurrent
                    ? 'bg-gradient-to-tr from-amber-400 to-rose-400 border-white ring-4 ring-amber-300/60 scale-110 shadow-amber-300/50'
                    : isReviewDone
                    ? 'bg-gradient-to-tr from-emerald-400 to-teal-500 border-white shadow-emerald-200/60'
                    : isReviewUnlocked
                    ? 'bg-gradient-to-tr from-amber-300 to-pink-400 border-white/95 shadow-pink-200/50'
                    : 'bg-white/85 border-pink-200 text-pink-300 cursor-not-allowed shadow-pink-100/50'
                }`}
              >
                {isReviewUnlocked ? (
                  <Target className="w-7 h-7 text-white drop-shadow-sm" />
                ) : (
                  <Lock className="w-5 h-5 text-pink-300" />
                )}

                {isReviewDone && (
                  <div className="absolute -top-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full shadow">
                    <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                  </div>
                )}

                {isReviewCurrent && (
                  <div className="absolute -top-2.5 bg-amber-500 text-white text-[10.5px] font-extrabold px-2 py-0.5 rounded-full shadow animate-bounce whitespace-nowrap">
                    {t('Ôn ngay!', '去复习!')}
                  </div>
                )}
              </button>

              <div className="text-center mt-2 max-w-[148px] bg-white/85 backdrop-blur-md border border-pink-200/80 px-2.5 py-1 rounded-xl shadow-sm">
                <p className={`text-[11px] font-extrabold leading-tight ${isReviewUnlocked ? 'text-rose-900' : 'text-rose-300'}`}>
                  {t(`Ôn Ải ${level.levelNumber}`, `第${level.levelNumber}关复习`)}
                </p>
                <span className={`text-[10px] font-semibold ${isReviewDone ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {isReviewDone
                    ? t('✓ Đã hoàn thành', '✓ 已完成')
                    : t('48 câu tổng hợp', '48题综合复习')}
                </span>
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  unlockedLevel,
  completedChaptersByLevel,
  completedLevelReviews,
  onStartChapter,
  onStartLevelReview,
  onStartDialogue
}) => {
  const { lang, t } = useLanguage();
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
  const totalReviewLevels = CONVERSATION_LEVELS.length;
  const doneReviewCount = completedLevelReviews.length;
  const progressPct = Math.round(
    ((totalCompletedChapters + doneReviewCount) / (totalChapters + totalReviewLevels)) * 100
  );

  const visiblePhases =
    monthFilter === 'all' ? MONTH_PHASES : MONTH_PHASES.filter((p) => p.month === monthFilter);

  return (
    <div className="relative h-full min-h-0 flex flex-col">
      {/* Pinned Roadmap Title & 90-Day Progress Banner */}
      <div className="shrink-0 w-full bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3 mb-2.5 shadow-lg shadow-pink-200/40">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-normal text-rose-600 bg-pink-100 border border-pink-200 px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0">
            <Calendar className="w-3 h-3 shrink-0" /> {t('Lộ trình 90 ngày', '90天口语路线')}
          </span>
          <button
            onClick={toggleFreeExplore}
            className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border transition active:scale-95 whitespace-nowrap shrink-0 ${
              freeExplore
                ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                : 'bg-pink-50 text-rose-600 border-pink-200 hover:bg-pink-100'
            }`}
            title={t('Mở khóa tự chọn mọi ải', '自由解锁全部关卡')}
          >
            {freeExplore ? <Unlock className="w-3 h-3 shrink-0" /> : <Lock className="w-3 h-3 shrink-0" />}
            {freeExplore ? t('Đang mở tự do', '已自由解锁') : t('Mở khóa tự do', '自由选关')}
          </button>
        </div>

        {/* Compact Overall Progress Bar */}
        <div className="mt-2">
          <div className="flex items-center justify-between text-[11.5px] mb-1">
            <span className="text-rose-900 font-bold">
              {t('24 Ải •', '24关 •')}{' '}
              <strong className="text-rose-950">{totalCompletedChapters}/{totalChapters}</strong>{' '}
              {t('chương', '章节')} •{' '}
              <strong className="text-amber-600">{doneReviewCount}/24</strong>{' '}
              {t('ôn ải', '总复习')}
            </span>
            <span className="font-extrabold text-rose-500">{progressPct}%</span>
          </div>
          <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden border border-pink-200/80">
            <div
              className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-rose-500 transition-all duration-500 rounded-full"
              style={{ width: `${Math.max(progressPct, 3)}%` }}
            />
          </div>
        </div>

        {/* Month Filter Pills */}
        <div className="grid grid-cols-4 gap-1 mt-2 p-1 bg-pink-50/90 rounded-2xl border border-pink-200/80">
          {(
            [
              { id: 'all', label: t('Tất cả', '全部') },
              { id: 1, label: t('Tháng 1', '第1月') },
              { id: 2, label: t('Tháng 2', '第2月') },
              { id: 3, label: t('Tháng 3', '第3月') }
            ] as { id: MonthFilter; label: string }[]
          ).map((tab) => (
            <button
              key={String(tab.id)}
              onClick={() => setMonthFilter(tab.id)}
              className={`py-1.5 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap transition ${
                monthFilter === tab.id
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                  : 'text-rose-600/80 hover:text-rose-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Winding Roadmap Grouped by 3 Monthly Phases */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden smooth-scroll w-full space-y-6 pb-10 px-1">
        {visiblePhases.map((phase) => {
          const phaseLevels = CONVERSATION_LEVELS.filter(
            (lvl) => lvl.levelNumber >= phase.range[0] && lvl.levelNumber <= phase.range[1]
          );

          return (
            <div key={phase.month} className="w-full flex flex-col items-center">
              {/* Phase Header Card */}
              <div className="w-full bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-2xl px-3.5 py-2.5 mb-5 shadow-md shadow-pink-200/35">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${phase.badgeClass}`}>
                    {lang === 'zh' ? phase.labelZh : phase.labelVi}
                  </span>
                  <span className="text-[11px] text-rose-600/80 font-semibold whitespace-nowrap shrink-0">
                    {t(
                      `${phaseLevels.length} chủ đề • ${phaseLevels.length * 18} từ`,
                      `${phaseLevels.length} 主题 • ${phaseLevels.length * 18} 词`
                    )}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-rose-950 mt-1">
                  {lang === 'zh' ? phase.subtitleZh : phase.subtitleVi}
                </h3>
              </div>

              {/* Curved Winding Zigzag Path */}
              <PhaseZigzagPath
                phaseLevels={phaseLevels}
                unlockedLevel={unlockedLevel}
                freeExplore={freeExplore}
                getCompletedChapters={getCompletedChapters}
                completedLevelReviews={completedLevelReviews}
                onSelectLevel={(lvl) => setSelectedPreview(lvl)}
                onStartLevelReview={(lvl) => onStartLevelReview(lvl)}
              />
            </div>
          );
        })}
      </div>

      {/* Level Selection Modal with 4 Chapters (Hồng nhạt & Trắng trong) */}
      {selectedPreview && (
        <div className="fixed inset-0 bg-rose-950/35 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/92 backdrop-blur-lg border border-pink-200 rounded-3xl p-5 w-full max-w-sm max-h-[85dvh] flex flex-col shadow-2xl shadow-pink-300/40 animate-fade-in relative my-auto">
            <button
              onClick={() => setSelectedPreview(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-rose-500 hover:bg-pink-200 hover:text-rose-700 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3 pr-8 shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selectedPreview.color} flex items-center justify-center text-2xl shadow-md shrink-0`}
              >
                {selectedPreview.icon}
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">
                  {t(
                    `Ải ${selectedPreview.levelNumber}/24 • 4 Chương bài tập`,
                    `第 ${selectedPreview.levelNumber}/24 关 • 4 个练习章节`
                  )}
                </span>
                <h3 className="text-base font-extrabold text-rose-950 leading-snug">{selectedPreview.title}</h3>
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
                        ? 'bg-pink-50/95 border-pink-400 hover:bg-pink-100/80 shadow-md shadow-pink-200/50'
                        : isChDone
                        ? 'bg-emerald-50/75 border-emerald-200 hover:bg-emerald-50'
                        : 'bg-white/85 border-pink-200/80 hover:bg-pink-50/60'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                        isChDone
                          ? 'bg-emerald-500 text-white'
                          : isNext
                          ? 'bg-gradient-to-tr from-pink-400 to-rose-400 text-white shadow-sm'
                          : 'bg-pink-100 text-rose-700 border border-pink-200'
                      }`}
                    >
                      {isChDone ? <CheckCircle2 className="w-5 h-5" /> : ch.chapterNumber}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${ch.badgeColor}`}
                        >
                          {translateDifficultyLabel(ch.difficultyLabel, lang)}
                        </span>
                        <span className="text-[11px] text-rose-600/80 font-medium whitespace-nowrap">
                          {ch.lesson.exercises.length} {t('câu', '题')} • +{ch.xpReward} XP
                        </span>
                      </div>
                      <p className="text-xs font-bold text-rose-950 mt-1 leading-snug">
                        {t(`Chương ${ch.chapterNumber}`, `第${ch.chapterNumber}章`)}: {ch.title}
                      </p>
                    </div>

                    <div className="shrink-0">
                      {isNext ? (
                        <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white text-[11.5px] font-extrabold shadow-sm whitespace-nowrap">
                          <Play className="w-3 h-3 fill-white" /> {t('Học', '开始')}
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-rose-400" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 mt-2 border-t border-pink-200/80 shrink-0 space-y-2">
              {(() => {
                const completedChCount = getCompletedChapters(selectedPreview.levelNumber).length;
                const canOpenReview =
                  freeExplore || completedChCount >= 4 || selectedPreview.levelNumber < unlockedLevel;
                const isRevDone = completedLevelReviews.includes(selectedPreview.levelNumber);

                return (
                  <button
                    onClick={() => {
                      if (!canOpenReview) return;
                      const lvl = selectedPreview;
                      setSelectedPreview(null);
                      onStartLevelReview(lvl);
                    }}
                    disabled={!canOpenReview}
                    className={`w-full py-2.5 rounded-2xl text-xs font-extrabold border flex items-center justify-center gap-2 transition active:scale-95 ${
                      canOpenReview
                        ? isRevDone
                          ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-300'
                          : 'bg-gradient-to-r from-amber-400 to-rose-400 text-white border-transparent shadow-md shadow-rose-300/40'
                        : 'bg-pink-50/70 text-rose-400 border-pink-200/70 cursor-not-allowed'
                    }`}
                  >
                    <Target className="w-4 h-4 shrink-0" />
                    <span>
                      {isRevDone
                        ? t(
                            `✓ Ôn lại Tổng hợp Ải ${selectedPreview.levelNumber} (48 câu)`,
                            `✓ 重温第 ${selectedPreview.levelNumber} 关总复习 (48题)`
                          )
                        : canOpenReview
                        ? t(
                            `Ôn tập Tổng hợp Ải ${selectedPreview.levelNumber} (48 câu • +100 XP)`,
                            `第 ${selectedPreview.levelNumber} 关综合总复习 (48题 • +100 XP)`
                          )
                        : t(
                            `Xong 4/4 chương để mở Ôn tập Tổng hợp (48 câu)`,
                            `完成 4/4 章即可解锁综合总复习 (48题)`
                          )}
                    </span>
                  </button>
                );
              })()}

              <button
                onClick={() => {
                  const lvl = selectedPreview;
                  setSelectedPreview(null);
                  onStartDialogue(lvl);
                }}
                className="w-full py-2.5 bg-pink-50 hover:bg-pink-100 text-rose-700 font-bold rounded-2xl text-xs border border-pink-200 flex items-center justify-center gap-2 transition active:scale-95"
              >
                <MessageSquare className="w-3.5 h-3.5 text-rose-500" />
                {t('Luyện nói kịch bản hội thoại thực tế', '情景对话实战演练')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
