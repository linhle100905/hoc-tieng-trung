import React, { useState, useMemo, useEffect } from 'react';
import { VocabWord } from '../data/hsk1';
import {
  SrsStore,
  SrsRating,
  loadSrsStore,
  saveSrsStore,
  calculateNextSrsCard,
  previewIntervalLabel,
  getSrsSummary,
  buildSrsSessionQueue,
  getReviewedTodayCount,
  incrementReviewedTodayCount
} from '../utils/srs';
import { speakChinese } from '../utils/speech';
import { normalizeHanziForCompare } from '../utils/pinyinMatch';
import { soundFx } from '../utils/soundFx';
import { QuizView } from './QuizView';
import confetti from 'canvas-confetti';
import {
  Brain,
  Volume2,
  Eye,
  Keyboard,
  Layers,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Award,
  Flame
} from 'lucide-react';

interface SRSReviewViewProps {
  hsk1: VocabWord[];
  hsk2: VocabWord[];
  hsk3: VocabWord[];
  onXpEarned: (xp: number) => void;
}

type SrsScope = 'ALL' | 'HSK 1' | 'HSK 2' | 'HSK 3';
type SrsCardMode = 'flashcard' | 'pinyinType';
type ReviewTab = 'srs' | 'quiz';

export const SRSReviewView: React.FC<SRSReviewViewProps> = ({
  hsk1,
  hsk2,
  hsk3,
  onXpEarned
}) => {
  const [activeSubTab, setActiveSubTab] = useState<ReviewTab>('srs');
  const [scope, setScope] = useState<SrsScope>('ALL');
  const [cardMode, setCardMode] = useState<SrsCardMode>('flashcard');
  const [store, setStore] = useState<SrsStore>(() => loadSrsStore());
  const [reviewedToday, setReviewedToday] = useState<number>(() => getReviewedTodayCount());

  // Session state
  const [inSession, setInSession] = useState(false);
  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [typedHanzi, setTypedHanzi] = useState('');
  const [typeFeedback, setTypeFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [sessionDoneCount, setSessionDoneCount] = useState(0);

  const scopedWords = useMemo(() => {
    if (scope === 'HSK 1') return hsk1;
    if (scope === 'HSK 2') return hsk2;
    if (scope === 'HSK 3') return hsk3;
    return [...hsk1, ...hsk2, ...hsk3];
  }, [scope, hsk1, hsk2, hsk3]);

  const summary = useMemo(() => getSrsSummary(scopedWords, store), [scopedWords, store]);
  const currentWord = queue[0];

  useEffect(() => {
    if (inSession && currentWord) {
      speakChinese(currentWord.hanzi, 0.9);
    }
  }, [inSession, currentWord]);

  const startSession = () => {
    const nextQueue = buildSrsSessionQueue(scopedWords, store, 10, 20);
    if (nextQueue.length === 0) {
      // Allow extra cram review of earliest-due words
      const fallback = [...scopedWords]
        .sort((a, b) => (store[a.id]?.nextReviewAt || 0) - (store[b.id]?.nextReviewAt || 0))
        .slice(0, 15);
      setQueue(fallback);
    } else {
      setQueue(nextQueue);
    }
    setInSession(true);
    setIsRevealed(false);
    setTypedHanzi('');
    setTypeFeedback('idle');
    setSessionDoneCount(0);
  };

  const handleCheckTyped = () => {
    if (!currentWord) return;
    const ok = normalizeHanziForCompare(typedHanzi) === normalizeHanziForCompare(currentWord.hanzi);
    setTypeFeedback(ok ? 'correct' : 'wrong');
    setIsRevealed(true);
    if (ok) {
      soundFx.playSuccess();
      speakChinese(currentWord.hanzi, 0.9);
    } else {
      soundFx.playWrong();
    }
  };

  const handleRate = (rating: SrsRating) => {
    if (!currentWord) return;
    const updatedCard = calculateNextSrsCard(currentWord.id, store[currentWord.id], rating);
    const nextStore: SrsStore = { ...store, [currentWord.id]: updatedCard };
    setStore(nextStore);
    saveSrsStore(nextStore);

    const newToday = incrementReviewedTodayCount();
    setReviewedToday(newToday);
    onXpEarned(rating === 'again' ? 3 : 10);

    if (rating === 'again') {
      soundFx.playWrong();
      // Re-insert near the end of current queue so learner recalls it again right away
      const rest = queue.slice(1);
      const insertAt = Math.min(rest.length, 3);
      rest.splice(insertAt, 0, currentWord);
      setQueue(rest);
    } else {
      soundFx.playSuccess();
      setSessionDoneCount((c) => c + 1);
      const rest = queue.slice(1);
      setQueue(rest);
      if (rest.length === 0) {
        soundFx.playLevelUp();
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      }
    }

    setIsRevealed(false);
    setTypedHanzi('');
    setTypeFeedback('idle');
  };

  // Classic Quiz sub-tab
  if (activeSubTab === 'quiz') {
    return (
      <div className="flex flex-col space-y-3 pb-10">
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 rounded-2xl">
          <button
            onClick={() => setActiveSubTab('srs')}
            className="py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white flex items-center justify-center gap-1.5"
          >
            <Brain className="w-4 h-4" /> Ôn thông minh SRS
          </button>
          <button
            onClick={() => setActiveSubTab('quiz')}
            className="py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow flex items-center justify-center gap-1.5"
          >
            <Award className="w-4 h-4" /> Trắc nghiệm nhanh
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900/80 rounded-2xl border border-slate-800">
          {(['ALL', 'HSK 1', 'HSK 2', 'HSK 3'] as SrsScope[]).map((s) => (
            <button
              key={s}
              onClick={() => setScope(s)}
              className={`py-1.5 rounded-xl text-[11px] font-bold transition ${
                scope === s ? 'bg-purple-600 text-white' : 'text-slate-400'
              }`}
            >
              {s === 'ALL' ? 'Tất cả' : s}
            </button>
          ))}
        </div>

        <QuizView
          vocabList={[...scopedWords].sort(() => 0.5 - Math.random()).slice(0, 25)}
          onScoreEarned={onXpEarned}
        />
      </div>
    );
  }

  // Active SRS Review Session
  if (inSession) {
    if (!currentWord) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-md border border-emerald-500/50 rounded-3xl p-6 text-center shadow-2xl space-y-4 my-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400/50 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-emerald-400" />
          </div>
          <h3 className="text-xl font-extrabold text-white">Hoàn thành phiên SRS!</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Bạn vừa ôn xong <strong className="text-emerald-400">{sessionDoneCount} từ</strong>. Hệ thống SM-2 đã tự động hẹn lịch nhắc lại đúng thời điểm bạn sắp quên để nhớ lâu suốt 3 tháng!
          </p>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => setInSession(false)}
              className="flex-1 py-3 rounded-2xl bg-slate-800 text-slate-200 font-bold text-xs"
            >
              Về bảng SRS
            </button>
            <button
              onClick={startSession}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs"
            >
              Ôn thêm lượt mới
            </button>
          </div>
        </div>
      );
    }

    const cardState = store[currentWord.id];

    return (
      <div className="flex flex-col space-y-3 pb-10 animate-fade-in">
        {/* Session Header */}
        <div className="flex items-center justify-between bg-slate-900/80 backdrop-blur-md border border-slate-700/75 rounded-2xl px-3.5 py-2.5">
          <button
            onClick={() => setInSession(false)}
            className="text-xs font-bold text-slate-300 hover:text-white"
          >
            ← Thoát phiên
          </button>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
              {currentWord.level}
            </span>
            <span className="font-bold text-amber-400">Còn {queue.length} thẻ</span>
          </div>
        </div>

        {/* Main SRS Card */}
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-3xl p-5 shadow-2xl space-y-4">
          {cardMode === 'flashcard' ? (
            <div className="text-center space-y-2 py-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                {cardState ? `Đã ôn ${cardState.repetitions} lần • Chu kỳ ${cardState.interval} ngày` : 'Từ mới tinh'}
              </span>
              <div className="text-6xl font-bold font-chinese text-white tracking-wider py-2">
                {currentWord.hanzi}
              </div>
              <button
                onClick={() => speakChinese(currentWord.hanzi, 0.85)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold active:scale-95"
              >
                <Volume2 className="w-4 h-4" /> Nghe phát âm
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-center space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-sky-300">
                  Chế độ Gõ Pinyin Nhắn Tin (SRS)
                </span>
                <p className="text-xl font-extrabold text-white">{currentWord.meaning}</p>
                <p className="text-xs text-slate-400">Hán-Việt: {currentWord.hanViet} • {currentWord.category}</p>
                <button
                  onClick={() => speakChinese(currentWord.hanzi, 0.85)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold mt-1"
                >
                  <Volume2 className="w-4 h-4" /> Nghe để gõ theo
                </button>
              </div>

              {!isRevealed && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={typedHanzi}
                    onChange={(e) => setTypedHanzi(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && typedHanzi.trim()) handleCheckTyped();
                    }}
                    placeholder="Bật bàn phím TQ gõ Pinyin ra chữ Hán..."
                    className="flex-1 px-3.5 py-2.5 rounded-2xl bg-slate-950 border border-slate-700 text-white font-chinese text-base focus:outline-none focus:border-sky-400"
                  />
                  <button
                    onClick={handleCheckTyped}
                    disabled={!typedHanzi.trim()}
                    className="px-4 py-2.5 rounded-2xl bg-sky-500 disabled:opacity-40 text-slate-950 font-extrabold text-xs"
                  >
                    Kiểm tra
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Answer Reveal Section */}
          {!isRevealed ? (
            <button
              onClick={() => setIsRevealed(true)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
            >
              <Eye className="w-4 h-4" /> Hiện đáp án & tự chấm điểm
            </button>
          ) : (
            <div className="space-y-3 pt-2 border-t border-slate-800 animate-fade-in">
              {typeFeedback !== 'idle' && (
                <div
                  className={`px-3 py-2 rounded-xl text-xs font-bold text-center ${
                    typeFeedback === 'correct'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {typeFeedback === 'correct'
                    ? 'Gõ chính xác! Chọn "Nhớ tốt" hoặc "Quá dễ" bên dưới.'
                    : `Bạn gõ "${typedHanzi}" — Chữ đúng là "${currentWord.hanzi}".`}
                </div>
              )}

              <div className="text-center bg-slate-950/75 border border-slate-800 rounded-2xl p-3 space-y-1">
                <p className="text-2xl font-bold font-chinese text-amber-300">
                  {currentWord.hanzi} <span className="text-base font-sans text-sky-300">({currentWord.pinyin})</span>
                </p>
                <p className="text-sm font-bold text-white">{currentWord.meaning}</p>
                <p className="text-[11px] text-slate-400">Hán-Việt: {currentWord.hanViet}</p>
              </div>

              <button
                onClick={() => speakChinese(currentWord.exampleHanzi, 0.9)}
                className="w-full text-left p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white font-chinese">{currentWord.exampleHanzi}</p>
                  <p className="text-[11px] text-amber-300">{currentWord.examplePinyin}</p>
                  <p className="text-[11px] text-slate-400">{currentWord.exampleMeaning}</p>
                </div>
                <Volume2 className="w-4 h-4 text-sky-400 shrink-0" />
              </button>

              {/* 4 SM-2 Rating Buttons */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {(
                  [
                    { rating: 'again', label: 'Quên', cls: 'bg-rose-600/90 hover:bg-rose-500 text-white' },
                    { rating: 'hard', label: 'Khó', cls: 'bg-amber-600/90 hover:bg-amber-500 text-white' },
                    { rating: 'good', label: 'Nhớ tốt', cls: 'bg-emerald-600/90 hover:bg-emerald-500 text-white' },
                    { rating: 'easy', label: 'Quá dễ', cls: 'bg-sky-600/90 hover:bg-sky-500 text-white' }
                  ] as { rating: SrsRating; label: string; cls: string }[]
                ).map((btn) => (
                  <button
                    key={btn.rating}
                    onClick={() => handleRate(btn.rating)}
                    className={`py-2.5 px-1 rounded-2xl font-bold transition active:scale-95 flex flex-col items-center justify-center ${btn.cls}`}
                  >
                    <span className="text-xs">{btn.label}</span>
                    <span className="text-[9px] opacity-90 mt-0.5">
                      {previewIntervalLabel(cardState, btn.rating)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // SRS Dashboard View
  return (
    <div className="flex flex-col space-y-3 pb-10">
      {/* Sub-tabs: SRS vs Quick Quiz */}
      <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 rounded-2xl">
        <button
          onClick={() => setActiveSubTab('srs')}
          className="py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow flex items-center justify-center gap-1.5"
        >
          <Brain className="w-4 h-4" /> Ôn thông minh SRS
        </button>
        <button
          onClick={() => setActiveSubTab('quiz')}
          className="py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white flex items-center justify-center gap-1.5"
        >
          <Award className="w-4 h-4" /> Trắc nghiệm nhanh
        </button>
      </div>

      {/* SRS Stats Card */}
      <div className="bg-slate-900/85 backdrop-blur-md border border-slate-700/80 rounded-3xl p-4 shadow-xl space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 bg-purple-500/20 border border-purple-500/35 px-2.5 py-0.5 rounded-full">
              Thuật toán SM-2 • Nhớ dài hạn
            </span>
            <h2 className="text-lg font-extrabold text-white mt-1.5">Ôn Tập Ngắt Quãng (SRS)</h2>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-400">
              <Flame className="w-4 h-4 fill-amber-400" /> {reviewedToday} thẻ
            </span>
            <p className="text-[10px] text-slate-400">đã ôn hôm nay</p>
          </div>
        </div>

        {/* Scope Selector */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950/75 rounded-2xl border border-slate-800">
          {(
            [
              { id: 'ALL', label: `Tất cả (${hsk1.length + hsk2.length + hsk3.length})` },
              { id: 'HSK 1', label: `HSK 1 (${hsk1.length})` },
              { id: 'HSK 2', label: `HSK 2 (${hsk2.length})` },
              { id: 'HSK 3', label: `HSK 3 (${hsk3.length})` }
            ] as { id: SrsScope; label: string }[]
          ).map((s) => (
            <button
              key={s.id}
              onClick={() => setScope(s.id)}
              className={`py-1.5 rounded-xl text-[10px] font-bold transition ${
                scope === s.id
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* 4 Metric Tiles */}
        <div className="grid grid-cols-4 gap-2">
          <div className="p-2.5 rounded-2xl bg-rose-950/55 border border-rose-500/35 text-center">
            <p className="text-lg font-extrabold text-rose-300">{summary.due}</p>
            <p className="text-[10px] text-rose-200/80">Đến hạn ôn</p>
          </div>
          <div className="p-2.5 rounded-2xl bg-sky-950/55 border border-sky-500/35 text-center">
            <p className="text-lg font-extrabold text-sky-300">{summary.newWords}</p>
            <p className="text-[10px] text-sky-200/80">Từ mới</p>
          </div>
          <div className="p-2.5 rounded-2xl bg-amber-950/55 border border-amber-500/35 text-center">
            <p className="text-lg font-extrabold text-amber-300">{summary.learning}</p>
            <p className="text-[10px] text-amber-200/80">Đang nhớ</p>
          </div>
          <div className="p-2.5 rounded-2xl bg-emerald-950/55 border border-emerald-500/35 text-center">
            <p className="text-lg font-extrabold text-emerald-300">{summary.mastered}</p>
            <p className="text-[10px] text-emerald-200/80">Thuộc sâu</p>
          </div>
        </div>

        {/* Study Mode Picker */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-slate-300">Chọn kiểu ôn tập SRS:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setCardMode('flashcard')}
              className={`p-3 rounded-2xl border text-left transition ${
                cardMode === 'flashcard'
                  ? 'bg-purple-600/25 border-purple-400 text-white'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400'
              }`}
            >
              <Layers className="w-4 h-4 text-purple-300 mb-1" />
              <p className="text-xs font-bold">Lật thẻ Mặt chữ</p>
              <p className="text-[10px] opacity-80">Nhớ nghĩa & phát âm nhanh</p>
            </button>
            <button
              onClick={() => setCardMode('pinyinType')}
              className={`p-3 rounded-2xl border text-left transition ${
                cardMode === 'pinyinType'
                  ? 'bg-sky-600/25 border-sky-400 text-white'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400'
              }`}
            >
              <Keyboard className="w-4 h-4 text-sky-300 mb-1" />
              <p className="text-xs font-bold">Gõ Pinyin Nhắn tin</p>
              <p className="text-[10px] opacity-80">Nghe & nhìn Việt → Gõ chữ Hán</p>
            </button>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={startSession}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-rose-500 text-white font-extrabold text-sm shadow-xl active:scale-95 transition flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          {summary.due > 0
            ? `Ôn ngay ${summary.due} từ đến hạn + 10 từ mới`
            : 'Bắt đầu phiên SRS (10 từ mới)'}
        </button>

        {Object.keys(store).length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Đặt lại toàn bộ lịch ôn SRS?')) {
                setStore({});
                saveSrsStore({});
              }
            }}
            className="w-full py-1.5 text-[11px] text-slate-400 hover:text-rose-300 inline-flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Đặt lại lịch SRS
          </button>
        )}
      </div>
    </div>
  );
};
