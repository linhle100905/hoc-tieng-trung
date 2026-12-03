import React, { useState } from 'react';
import { CONVERSATION_LEVELS, LearningLevel } from '../data/conversations';
import { ALL_LEVEL_CHAPTERS, LessonChapter } from '../data/lessonChapters';
import { Lock, CheckCircle2, Play, MessageSquare, X, ChevronRight } from 'lucide-react';

interface RoadmapViewProps {
  unlockedLevel: number;
  completedChaptersByLevel: Record<number, number[]>;
  onStartChapter: (level: LearningLevel, chapter: LessonChapter) => void;
  onStartDialogue: (level: LearningLevel) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  unlockedLevel,
  completedChaptersByLevel,
  onStartChapter,
  onStartDialogue
}) => {
  const [selectedPreview, setSelectedPreview] = useState<LearningLevel | null>(null);

  const getCompletedChapters = (levelNumber: number): number[] => {
    const saved = completedChaptersByLevel[levelNumber] || [];
    if (levelNumber < unlockedLevel && saved.length === 0) {
      return [1, 2, 3, 4];
    }
    return saved;
  };

  return (
    <div className="relative pt-4 pb-12 px-2 flex flex-col items-center">
      {/* Roadmap Title Banner */}
      <div className="w-full text-center mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
          Cây Lộ Trình Duolingo
        </span>
        <h2 className="text-xl font-bold text-white mt-2">10 Ải • 4 Chương / Ải</h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Học từ $\rightarrow$ Chọn nghĩa Việt $\rightarrow$ Gõ Pinyin ra chữ Hán theo từng cấp độ
        </p>
      </div>

      {/* Vertical Winding Path of Levels */}
      <div className="relative w-full max-w-xs flex flex-col items-center space-y-8 my-2">
        {/* Connecting decorative SVG line */}
        <div className="absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-1.5 bg-slate-800 -z-10 rounded-full" />

        {CONVERSATION_LEVELS.map((level, idx) => {
          const isUnlocked = level.levelNumber <= unlockedLevel;
          const isCompleted = level.levelNumber < unlockedLevel;
          const isCurrent = level.levelNumber === unlockedLevel;
          const completedChapters = getCompletedChapters(level.levelNumber);

          // Alternating zigzag offset for Duolingo winding feel
          const offsetClass = idx % 2 === 0 ? '-translate-x-6' : 'translate-x-6';

          return (
            <div
              key={level.id}
              className={`flex flex-col items-center transition-all duration-300 ${offsetClass}`}
            >
              {/* Level Circular Button */}
              <button
                onClick={() => {
                  if (isUnlocked) {
                    setSelectedPreview(level);
                  }
                }}
                className={`relative w-20 h-20 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl active:scale-95 border-4 ${
                  isCurrent
                    ? 'bg-gradient-to-tr ' + level.color + ' border-amber-400 ring-4 ring-amber-400/20 scale-110 shadow-amber-500/30'
                    : isCompleted
                    ? 'bg-gradient-to-tr from-emerald-600 to-teal-700 border-emerald-400/80 shadow-emerald-500/20'
                    : 'bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed opacity-60'
                }`}
              >
                {/* Level Icon or Lock */}
                {isUnlocked ? (
                  <span className="text-3xl select-none">{level.icon}</span>
                ) : (
                  <Lock className="w-7 h-7 text-slate-500" />
                )}

                {/* Floating Star or Checkmark Badge */}
                {isCompleted && (
                  <div className="absolute -top-1 -right-1 bg-amber-400 text-slate-950 p-1 rounded-full shadow">
                    <CheckCircle2 className="w-4 h-4 fill-amber-400 text-slate-950" />
                  </div>
                )}

                {isCurrent && (
                  <div className="absolute -top-2 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow animate-bounce">
                    Ải này!
                  </div>
                )}

                {/* Mini 4-dots chapter progress indicator at bottom of circle */}
                {isUnlocked && (
                  <div className="absolute -bottom-2.5 flex items-center gap-1 bg-slate-900/95 px-2 py-0.5 rounded-full border border-slate-700 shadow">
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

              {/* Title label beneath */}
              <div className="text-center mt-3.5 max-w-[150px]">
                <h4 className={`text-xs font-bold ${isUnlocked ? 'text-white' : 'text-slate-500'}`}>
                  {level.title}
                </h4>
                <p className="text-[10px] text-slate-400 truncate">{level.subtitle}</p>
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

      {/* Level Selection Modal with 4 Chapters by Difficulty (Căn giữa màn hình) */}
      {selectedPreview && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700/80 rounded-3xl p-5 w-full max-w-sm max-h-[85dvh] flex flex-col shadow-2xl animate-fade-in relative my-auto">
            <button
              onClick={() => setSelectedPreview(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-3 pr-8 shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${selectedPreview.color} flex items-center justify-center text-2xl shadow-lg shrink-0`}
              >
                {selectedPreview.icon}
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  Ải {selectedPreview.levelNumber} • 4 Chương bài tập
                </span>
                <h3 className="text-base font-bold text-white truncate">{selectedPreview.title}</h3>
                <p className="text-[11px] text-slate-400 truncate">{selectedPreview.subtitle}</p>
              </div>
            </div>

            {/* Scrollable 4 Chapters List */}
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
                        ? 'bg-emerald-950/50 border-emerald-500/60 hover:bg-emerald-950/70 shadow-lg shadow-emerald-950/40'
                        : isChDone
                        ? 'bg-slate-800/60 border-emerald-700/40 hover:bg-slate-800'
                        : 'bg-slate-800/70 border-slate-700/70 hover:bg-slate-800'
                    }`}
                  >
                    {/* Chapter Number / Check */}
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

                    {/* Chapter Info */}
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

                    {/* Right Arrow / Play */}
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

            {/* Dialogue Roleplay Secondary Action */}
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
