import React, { useState, useRef, useLayoutEffect, useEffect, useCallback } from 'react';
import { CONVERSATION_LEVELS, LearningLevel } from '../data/conversations';
import { ALL_LEVEL_CHAPTERS, LessonChapter, LessonSubUnit } from '../data/lessonChapters';
import {
  Lock,
  Unlock,
  CheckCircle2,
  Play,
  MessageSquare,
  X,
  ChevronRight,
  Calendar,
  Target,
  Headphones,
  PenTool,
  Puzzle,
  Mic,
  Trophy,
  Star,
  BookOpen
} from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface RoadmapViewProps {
  unlockedLevel: number;
  completedChaptersByLevel: Record<number, number[]>;
  completedSubChaptersByLevel?: Record<number, string[]>;
  completedLevelReviews: number[];
  openLevelNumber?: number | null;
  onOpenLevelChange?: (levelNumber: number | null) => void;
  onStartChapter: (level: LearningLevel, chapter: LessonChapter, subUnit?: LessonSubUnit) => void;
  onStartLevelReview: (level: LearningLevel) => void;
  onStartDialogue: (level: LearningLevel) => void;
}

type MonthFilter = 'all' | 0 | 1 | 2 | 3;

const MONTH_PHASES: {
  month: 0 | 1 | 2 | 3;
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
    month: 0,
    labelVi: 'Ải 0 • Nhập môn từ số 0',
    labelZh: '第0关 • 零基础入门',
    range: [0, 0],
    subtitleVi: 'Pinyin, 4 Thanh điệu, 8 Nét viết & 12 Bộ thủ vàng',
    subtitleZh: '声调拼音、基本笔画、笔顺与核心部首',
    goalVi: 'Làm chủ thanh điệu bản xứ, tập viết từng nét và bộ chữ vỡ lòng',
    goalZh: '掌握标准声调、一笔一划汉字书写与高频部首',
    badgeClass: 'bg-pink-100 text-rose-700 border-pink-300'
  },
  {
    month: 1,
    labelVi: 'Tháng 1 • Ải 1–9',
    labelZh: '第1个月 • 第1–9关',
    range: [1, 9],
    subtitleVi: 'Sinh tồn, Số đếm & Giao tiếp nền tảng',
    subtitleZh: '数字时间、日常生存与基础交际',
    goalVi: 'Chào hỏi, tên tuổi, số đếm/ngày giờ, ăn uống, mua sắm, hỏi đường, khách sạn, công sở',
    goalZh: '打招呼、数字时间、点餐、购物、问路、酒店住宿、职场交流',
    badgeClass: 'bg-pink-100 text-rose-700 border-pink-300'
  },
  {
    month: 2,
    labelVi: 'Tháng 2 • Ải 10–19',
    labelZh: '第2个月 • 第10–19关',
    range: [10, 19],
    subtitleVi: 'Đời sống, Du lịch & Nhắn tin Pinyin',
    subtitleZh: '生活日常、出行租房与微信聊天',
    goalVi: 'Hẹn hò, đổi tiền, gia đình, thời tiết, thói quen, WeChat, Taobao, cao tốc, học tiếng & thuê phòng',
    goalZh: '约会、换汇、家庭、天气、习惯、微信网购、高铁机场与租房',
    badgeClass: 'bg-rose-100 text-rose-700 border-rose-300'
  },
  {
    month: 3,
    labelVi: 'Tháng 3 • Ải 20–28',
    labelZh: '第3个月 • 第20–28关',
    range: [20, 28],
    subtitleVi: 'Thực chiến HSK 2–3, Alipay, Hải quan & Bàn tiệc',
    subtitleZh: 'HSK 2–3 实战、扫码支付、海关与职场谈判',
    goalVi: 'Cảm xúc, thể thao, du lịch, đàm phán, kể chuyện, Alipay, visa hải quan, bàn ăn & phỏng vấn',
    goalZh: '情绪、运动、旅游、商务、支付宝、海关签证、酒桌文化与面试处理',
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
        const chCount = (ALL_LEVEL_CHAPTERS[lvl.levelNumber] || []).length || (lvl.levelNumber === 0 ? 4 : 6);
        const completedChapters = getCompletedChapters(lvl.levelNumber);
        const isChaptersDone = completedChapters.length >= chCount || (lvl.levelNumber > 0 && lvl.levelNumber < unlockedLevel);
        const isLevelUnlocked = freeExplore || lvl.levelNumber === 0 || lvl.levelNumber <= unlockedLevel;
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
            isCompleted: isReviewDone || (lvl.levelNumber > 0 && lvl.levelNumber < unlockedLevel),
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
        const levelChapters = ALL_LEVEL_CHAPTERS[level.levelNumber] || [];
        const totalChCount = levelChapters.length || (level.levelNumber === 0 ? 4 : 6);
        const completedChapters = getCompletedChapters(level.levelNumber);
        const isChaptersDone = completedChapters.length >= totalChCount || (level.levelNumber > 0 && level.levelNumber < unlockedLevel);
        const isUnlocked = freeExplore || level.levelNumber === 0 || level.levelNumber <= unlockedLevel;
        const isCurrent = (level.levelNumber === unlockedLevel || (level.levelNumber === 0 && !isChaptersDone && unlockedLevel === 1)) && !isChaptersDone;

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
                  <div className="absolute -bottom-2.5 flex items-center gap-0.5 bg-white/95 px-2 py-0.5 rounded-full border border-pink-200 shadow">
                    {Array.from({ length: totalChCount }, (_, k) => k + 1).map((ch) => (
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
                    {completedChapters.length}/{totalChCount} {t('chương', '章节')}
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

const CHAPTER_BANNER_THEMES: Record<
  number,
  { banner: string; pill: string; ring: string; cta: string }
> = {
  1: {
    banner: 'from-rose-400 to-pink-500 border-b-rose-600',
    pill: 'bg-white/25 text-white',
    ring: 'ring-pink-200',
    cta: 'from-rose-400 to-pink-500 border-b-rose-700'
  },
  2: {
    banner: 'from-teal-400 to-emerald-500 border-b-emerald-600',
    pill: 'bg-white/25 text-white',
    ring: 'ring-emerald-200',
    cta: 'from-teal-400 to-emerald-500 border-b-emerald-700'
  },
  3: {
    banner: 'from-sky-400 to-blue-500 border-b-blue-600',
    pill: 'bg-white/25 text-white',
    ring: 'ring-sky-200',
    cta: 'from-sky-400 to-blue-500 border-b-blue-700'
  },
  4: {
    banner: 'from-indigo-400 to-violet-500 border-b-violet-600',
    pill: 'bg-white/25 text-white',
    ring: 'ring-indigo-200',
    cta: 'from-indigo-400 to-violet-500 border-b-violet-700'
  },
  5: {
    banner: 'from-amber-400 to-orange-500 border-b-orange-600',
    pill: 'bg-white/25 text-white',
    ring: 'ring-amber-200',
    cta: 'from-amber-400 to-orange-500 border-b-orange-700'
  },
  6: {
    banner: 'from-fuchsia-400 to-rose-500 border-b-rose-600',
    pill: 'bg-white/25 text-white',
    ring: 'ring-fuchsia-200',
    cta: 'from-fuchsia-400 to-rose-500 border-b-rose-700'
  }
};

function renderSubUnitNodeFace(subUnitId: string) {
  if (subUnitId === '0.1' || subUnitId === '0.2' || subUnitId === '0.7' || subUnitId === '1.1' || subUnitId === '2.1' || subUnitId === '5.2') {
    return <Headphones className="w-7 h-7" />;
  }
  if (subUnitId === '0.3' || subUnitId === '0.4') {
    return <PenTool className="w-6 h-6" />;
  }
  if (subUnitId === '4.1' || subUnitId === '4.2' || subUnitId === '4.3') {
    return <Puzzle className="w-7 h-7" />;
  }
  if (subUnitId === '6.1' || subUnitId === '6.2') {
    return <Mic className="w-7 h-7" />;
  }
  if (subUnitId === '0.5' || subUnitId === '0.6' || subUnitId === '0.8' || subUnitId === '3.1') {
    return <span className="font-chinese font-bold text-2xl leading-none">字</span>;
  }
  if (subUnitId === '3.2' || subUnitId === '5.1') {
    return <Star className="w-7 h-7" />;
  }
  return <BookOpen className="w-6 h-6" />;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  unlockedLevel,
  completedChaptersByLevel,
  completedSubChaptersByLevel = {},
  completedLevelReviews,
  openLevelNumber,
  onOpenLevelChange,
  onStartChapter,
  onStartLevelReview,
  onStartDialogue
}) => {
  const { lang, t } = useLanguage();
  const [internalPreview, setInternalPreview] = useState<LearningLevel | null>(null);
  const selectedPreview =
    openLevelNumber !== undefined
      ? openLevelNumber === null
        ? null
        : CONVERSATION_LEVELS.find((l) => l.levelNumber === openLevelNumber) || null
      : internalPreview;
  const setSelectedPreview = (lvl: LearningLevel | null) => {
    if (onOpenLevelChange) {
      onOpenLevelChange(lvl ? lvl.levelNumber : null);
    } else {
      setInternalPreview(lvl);
    }
  };
  const [activeNodeKey, setActiveNodeKey] = useState<string | null>(null);
  const nextNodeRef = useRef<HTMLDivElement | null>(null);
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
      if (levelNumber > 0 && levelNumber < unlockedLevel && saved.length === 0) {
        return (ALL_LEVEL_CHAPTERS[levelNumber] || []).map((c) => c.chapterNumber);
      }
      return saved;
    },
    [completedChaptersByLevel, unlockedLevel]
  );

  const openLevelPreview = (lvl: LearningLevel) => {
    setActiveNodeKey(null);
    setSelectedPreview(lvl);
  };

  useEffect(() => {
    if (!selectedPreview) return;
    const timer = window.setTimeout(() => {
      nextNodeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [selectedPreview]);

  const totalCompletedChapters = CONVERSATION_LEVELS.reduce(
    (sum, lvl) => sum + getCompletedChapters(lvl.levelNumber).length,
    0
  );
  const totalChapters = CONVERSATION_LEVELS.reduce(
    (sum, lvl) => sum + ((ALL_LEVEL_CHAPTERS[lvl.levelNumber] || []).length || 6),
    0
  );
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
              {t(`${totalReviewLevels} Ải (0–28) •`, `${totalReviewLevels}关 (0–28) •`)}{' '}
              <strong className="text-rose-950">{totalCompletedChapters}/{totalChapters}</strong>{' '}
              {t('chương', '章节')} •{' '}
              <strong className="text-amber-600">{doneReviewCount}/{totalReviewLevels}</strong>{' '}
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
        <div className="grid grid-cols-5 gap-1 mt-2 p-1 bg-pink-50/90 rounded-2xl border border-pink-200/80">
          {(
            [
              { id: 'all', label: t('Tất cả', '全部') },
              { id: 0, label: t('Số 0', '入门') },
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
                    {phase.month === 0
                      ? t('1 ải vỡ lòng • 89 chữ lõi', '1个入门关 • 89个基础字')
                      : t(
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
                onSelectLevel={(lvl) => openLevelPreview(lvl)}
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
                {(() => {
                  const chs = ALL_LEVEL_CHAPTERS[selectedPreview.levelNumber] || [];
                  const totalSubs = chs.reduce((s, c) => s + c.subUnits.length, 0);
                  return (
                    <span className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">
                      {t(
                        `Ải ${selectedPreview.levelNumber}/28 • ${chs.length} Chương • ${totalSubs} Phần nhỏ`,
                        `第 ${selectedPreview.levelNumber}/28 关 • ${chs.length} 章 • ${totalSubs} 小节`
                      )}
                    </span>
                  );
                })()}
                <h3 className="text-base font-extrabold text-rose-950 leading-snug">{selectedPreview.title}</h3>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll space-y-5 px-1 py-2 my-1">
              {(() => {
                const levelChapters = ALL_LEVEL_CHAPTERS[selectedPreview.levelNumber] || [];
                const completedChapters = getCompletedChapters(selectedPreview.levelNumber);
                const completedSubs = completedSubChaptersByLevel[selectedPreview.levelNumber] || [];
                const nextRecommendedCh =
                  levelChapters.find((c) => !completedChapters.includes(c.chapterNumber))?.chapterNumber ||
                  levelChapters[0]?.chapterNumber ||
                  1;
                const isReviewDone = completedLevelReviews.includes(selectedPreview.levelNumber);
                const isAllChaptersDone =
                  levelChapters.length > 0 && completedChapters.length >= levelChapters.length;
                const curveOffsets = [-46, 0, 46, 0];
                let globalNodeIndex = 0;

                return (
                  <>
                    {levelChapters.map((ch) => {
                      const theme = CHAPTER_BANNER_THEMES[ch.chapterNumber] || CHAPTER_BANNER_THEMES[1];
                      const isChDone = completedChapters.includes(ch.chapterNumber);
                      const doneSubCount = isChDone
                        ? ch.subUnits.length
                        : ch.subUnits.filter((su) => completedSubs.includes(su.subUnitId)).length;
                      const isNextCh = !isChDone && ch.chapterNumber === nextRecommendedCh;
                      const nextRecommendedSub =
                        ch.subUnits.find((su) => !completedSubs.includes(su.subUnitId))?.subUnitId ||
                        ch.subUnits[0]?.subUnitId;

                      return (
                        <div key={ch.chapterNumber} className="space-y-4">
                          {/* Duolingo-style Chapter Header Banner */}
                          <div
                            className={`rounded-2xl bg-gradient-to-r ${theme.banner} border-b-4 px-4 py-3 text-white shadow-md flex items-center justify-between gap-2.5`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-white/90">
                                {t(
                                  `Chương ${ch.chapterNumber} • ${doneSubCount}/${ch.subUnits.length} phần`,
                                  `第${ch.chapterNumber}章 • ${doneSubCount}/${ch.subUnits.length}小节`
                                )}
                              </p>
                              <h4 className="text-sm font-extrabold leading-snug text-white mt-0.5">
                                {ch.title}
                              </h4>
                            </div>
                            <span
                              className={`text-[11px] font-extrabold px-2.5 py-1 rounded-xl shrink-0 whitespace-nowrap ${theme.pill}`}
                            >
                              {isChDone ? `✓ ${t('Xong', '完成')}` : `+${ch.xpReward} XP`}
                            </span>
                          </div>

                          {/* Winding 3D S-curve Path for SubUnits */}
                          <div className="flex flex-col items-center gap-4 pt-1 pb-2">
                            {ch.subUnits.map((su) => {
                              const offsetX = curveOffsets[globalNodeIndex % curveOffsets.length];
                              globalNodeIndex++;
                              const nodeKey = `${ch.chapterNumber}-${su.subUnitId}`;
                              const isSuDone = isChDone || completedSubs.includes(su.subUnitId);
                              const isNextSu = isNextCh && !isSuDone && su.subUnitId === nextRecommendedSub;
                              const isOpen = activeNodeKey === nodeKey;

                              return (
                                <div
                                  key={su.subUnitId}
                                  ref={isNextSu ? nextNodeRef : undefined}
                                  className="w-full flex flex-col items-center"
                                >
                                  <div
                                    className="relative flex flex-col items-center transition-transform"
                                    style={{ transform: `translateX(${offsetX}px)` }}
                                  >
                                    {isNextSu && !isOpen && (
                                      <div className="mb-1.5 px-3 py-1 rounded-xl bg-white border-2 border-pink-300 text-rose-600 text-[10.5px] font-extrabold uppercase tracking-wider shadow-md animate-bounce relative">
                                        {t('Bắt đầu', '开始')}
                                        <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-pink-300 rotate-45" />
                                      </div>
                                    )}

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveNodeKey(isOpen ? null : nodeKey)
                                      }
                                      className={`w-[70px] h-[64px] rounded-full flex items-center justify-center transition-all duration-150 active:translate-y-[4px] active:border-b-2 shadow-lg ${
                                        isSuDone
                                          ? 'bg-emerald-400 hover:bg-emerald-400 border-b-[6px] border-b-emerald-600 text-white shadow-emerald-200/70'
                                          : isNextSu
                                          ? `bg-gradient-to-b ${theme.banner} border-b-[6px] text-white ring-4 ${theme.ring}`
                                          : 'bg-white hover:bg-pink-50 border-2 border-pink-200 border-b-[6px] border-b-pink-300 text-rose-500 shadow-pink-200/50'
                                      }`}
                                      aria-label={`${su.subUnitId}: ${su.title}`}
                                    >
                                      {isSuDone ? (
                                        <CheckCircle2 className="w-7 h-7 stroke-[2.6]" />
                                      ) : (
                                        renderSubUnitNodeFace(su.subUnitId)
                                      )}
                                    </button>

                                    <span className="mt-1.5 px-2.5 py-0.5 rounded-full bg-white/90 border border-pink-200/80 text-[10.5px] font-extrabold text-rose-900 shadow-sm whitespace-nowrap">
                                      {su.subUnitId}
                                    </span>
                                  </div>

                                  {/* Duolingo-style centered popover card when a node is tapped */}
                                  {isOpen && (
                                    <div className="mt-2.5 w-full max-w-[300px] bg-white border-2 border-pink-200 rounded-2xl p-3.5 shadow-xl shadow-pink-200/50 animate-fade-in space-y-2.5">
                                      <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-rose-500 bg-pink-50 border border-pink-200 px-2 py-0.5 rounded-full">
                                            {t(`Phần ${su.subUnitId}`, `第${su.subUnitId}小节`)} • {su.lesson.exercises.length} {t('câu', '题')}
                                          </span>
                                          <h5 className="text-xs font-extrabold text-rose-950 leading-snug mt-1">
                                            {su.title}
                                          </h5>
                                          <p className="text-[11px] text-rose-700/85 leading-snug mt-0.5">
                                            {su.description}
                                          </p>
                                        </div>
                                        <span className="text-[11px] font-extrabold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg shrink-0 whitespace-nowrap">
                                          +{su.xpReward} XP
                                        </span>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => {
                                          const lvl = selectedPreview;
                                          setSelectedPreview(null);
                                          onStartChapter(lvl, ch, su);
                                        }}
                                        className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${
                                          isSuDone ? 'from-emerald-400 to-teal-500 border-b-4 border-b-emerald-700' : `${theme.cta} border-b-4`
                                        } text-white font-extrabold text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-md active:translate-y-0.5 active:border-b-2 transition`}
                                      >
                                        <Play className="w-3.5 h-3.5 fill-white" />
                                        {isSuDone ? t('Ôn tập lại', '再练一次') : t('Bắt đầu học', '开始学习')}
                                      </button>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}

                    {/* Final Level Review Trophy Node */}
                    <div
                      ref={isAllChaptersDone && !isReviewDone ? nextNodeRef : undefined}
                      className="flex flex-col items-center pt-1 pb-2"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveNodeKey(activeNodeKey === 'review' ? null : 'review')
                        }
                        className={`w-[76px] h-[70px] rounded-full flex items-center justify-center transition-all duration-150 active:translate-y-[4px] active:border-b-2 shadow-lg ${
                          isReviewDone
                            ? 'bg-amber-400 border-b-[6px] border-b-amber-600 text-white shadow-amber-200/70'
                            : isAllChaptersDone
                            ? 'bg-gradient-to-b from-amber-400 to-orange-500 border-b-[6px] border-b-orange-700 text-white ring-4 ring-amber-200'
                            : 'bg-amber-50 border-2 border-amber-300 border-b-[6px] border-b-amber-400 text-amber-600'
                        }`}
                        aria-label={t('Ôn tập Tổng hợp cuối Ải', '本关综合总复习')}
                      >
                        <Trophy className="w-8 h-8" />
                      </button>
                      <span className="mt-1.5 px-3 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10.5px] font-extrabold text-amber-800 whitespace-nowrap">
                        🏆 {t('Ôn tổng hợp Ải', '本关总复习')}
                      </span>

                      {activeNodeKey === 'review' && (
                        <div className="mt-2.5 w-full max-w-[300px] bg-white border-2 border-amber-300 rounded-2xl p-3.5 shadow-xl shadow-amber-200/40 animate-fade-in space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h5 className="text-xs font-extrabold text-rose-950">
                                🏆 {t(`Ôn tập Tổng hợp Ải ${selectedPreview.levelNumber}`, `第${selectedPreview.levelNumber}关综合总复习`)}
                              </h5>
                              <p className="text-[11px] text-rose-700/85 mt-0.5 leading-snug">
                                {selectedPreview.levelNumber === 0
                                  ? t('30 câu tổng hợp thanh điệu, viết nét, bộ thủ & chữ vỡ lòng.', '30题综合复习声调、笔顺、部首与基础汉字。')
                                  : t('48 câu tổng hợp nghe, nói, ghép câu, gõ phím & phản xạ Q&A.', '48题听说读写拼全面通关测试。')}
                              </p>
                            </div>
                            <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg shrink-0">
                              +{selectedPreview.levelNumber === 0 ? 100 : 120} XP
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const lvl = selectedPreview;
                              setSelectedPreview(null);
                              onStartLevelReview(lvl);
                            }}
                            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 border-b-4 border-b-orange-700 text-white font-extrabold text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-md active:translate-y-0.5 active:border-b-2 transition"
                          >
                            <Play className="w-3.5 h-3.5 fill-white" />
                            {isReviewDone ? t('Thi lại tổng hợp', '再测一次') : t('Vào kiểm tra tổng hợp', '进入总复习')}
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>

            <div className="pt-3 mt-2 border-t border-pink-200/80 shrink-0">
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
