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
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported,
  evaluateChineseSpeech,
  SpeechSpeed,
  formatSpeedLabel
} from '../utils/speech';
import { SpeedMenuButton } from './SpeedMenuButton';
import { LiveMicMeter, PronunciationCoachBox } from './PronunciationCoachBox';
import { TappableHanziText } from './TappableHanziText';
import { normalizeHanziForCompare } from '../utils/pinyinMatch';
import { soundFx } from '../utils/soundFx';
import { CLOUD_SYNC_EVENT } from '../utils/firebase';
import { useLanguage } from '../utils/i18n';
import { getWordPos, getPosLabel } from '../utils/posTagger';
import { QuizView } from './QuizView';
import confetti from 'canvas-confetti';
import {
  Brain,
  ArrowLeft,
  Volume2,
  Eye,
  Keyboard,
  Layers,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Award,
  Flame,
  Lightbulb,
  Mic,
  BookOpen,
  AlertCircle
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
  const { lang, t } = useLanguage();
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
  const [showHint, setShowHint] = useState(false);
  const [speed, setSpeed] = useState<SpeechSpeed>(0.7);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [spokenText, setSpokenText] = useState('');
  const [speechCheckStatus, setSpeechCheckStatus] = useState<'idle' | 'pass' | 'fail'>('idle');
  const [micError, setMicError] = useState('');
  const recognizerRef = React.useRef<ChineseSpeechRecognizer | null>(null);

  const scopedWords = useMemo(() => {
    if (scope === 'HSK 1') return hsk1;
    if (scope === 'HSK 2') return hsk2;
    if (scope === 'HSK 3') return hsk3;
    return [...hsk1, ...hsk2, ...hsk3];
  }, [scope, hsk1, hsk2, hsk3]);

  const summary = useMemo(() => getSrsSummary(scopedWords, store), [scopedWords, store]);
  const currentWord = queue[0];

  useEffect(() => {
    const onCloudSync = () => {
      setStore(loadSrsStore());
    };
    window.addEventListener(CLOUD_SYNC_EVENT, onCloudSync);
    return () => window.removeEventListener(CLOUD_SYNC_EVENT, onCloudSync);
  }, []);

  useEffect(() => {
    recognizerRef.current?.stop();
    recognizerRef.current = null;
    setIsListeningMic(false);
    setSpokenText('');
    setSpeechCheckStatus('idle');
    setMicError('');
    setShowHint(false);

    if (inSession && currentWord) {
      speakChinese(currentWord.hanzi, speed);
    }

    return () => {
      recognizerRef.current?.stop();
    };
  }, [inSession, currentWord]);

  const handleToggleMic = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentWord) return;
    if (isListeningMic) {
      recognizerRef.current?.stop();
      return;
    }
    if (!isSpeechRecognitionSupported()) {
      setMicError(
        t(
          'Trình duyệt này chưa hỗ trợ Micro nhận diện giọng nói. Bạn có thể bấm nghe phát âm rồi tự kiểm tra.',
          '当前浏览器不支持语音识别，可点击听发音后自检。'
        )
      );
      return;
    }

    setMicError('');
    setSpokenText('');
    setSpeechCheckStatus('idle');
    setIsListeningMic(true);

    const rec = new ChineseSpeechRecognizer(
      (text, isFinal) => {
        setSpokenText(text);
        if (isFinal) {
          setIsListeningMic(false);
          setMicLevel(0);
          if (evaluateChineseSpeech(text, currentWord.hanzi)) {
            setSpeechCheckStatus('pass');
            soundFx.playSuccess();
            confetti({
              particleCount: 45,
              spread: 60,
              origin: { y: 0.6 },
              zIndex: 100
            });
          } else {
            setSpeechCheckStatus('fail');
            soundFx.playWrong();
          }
        }
      },
      (err) => {
        setIsListeningMic(false);
        setMicLevel(0);
        setMicError(err);
      },
      () => {
        setIsListeningMic(false);
        setMicLevel(0);
      },
      currentWord.hanzi,
      { onLevelChange: setMicLevel }
    );

    recognizerRef.current = rec;
    rec.start();
  };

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
      speakChinese(currentWord.hanzi, speed);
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
    window.dispatchEvent(new CustomEvent('tiengtrung-local-change'));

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

    recognizerRef.current?.stop();
    setIsListeningMic(false);
    setIsRevealed(false);
    setShowHint(false);
    setSpokenText('');
    setSpeechCheckStatus('idle');
    setMicError('');
    setTypedHanzi('');
    setTypeFeedback('idle');
  };

  // Classic Quiz sub-tab
  if (activeSubTab === 'quiz') {
    return (
      <div className="h-full min-h-0 flex flex-col gap-1.5">
        <div className="shrink-0 space-y-1.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveSubTab('srs')}
              className="p-2 rounded-xl bg-white/90 border border-pink-200/90 text-rose-700 hover:bg-pink-50 shadow-sm active:scale-95 transition shrink-0"
              title={t('Quay lại Ôn SRS', '返回 SRS 看板')}
              aria-label={t('Quay lại Ôn SRS', '返回 SRS 看板')}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex-1 grid grid-cols-2 gap-1.5 p-1 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-2xl shadow-sm">
              <button
                onClick={() => setActiveSubTab('srs')}
                className="py-1.5 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap text-rose-600 hover:text-rose-950 flex items-center justify-center gap-1.5"
              >
                <Brain className="w-4 h-4 shrink-0" /> {t('Ôn thông minh SRS', '智能复习 SRS')}
              </button>
              <button
                onClick={() => setActiveSubTab('quiz')}
                className="py-1.5 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow flex items-center justify-center gap-1.5"
              >
                <Award className="w-4 h-4 shrink-0" /> {t('Trắc nghiệm nhanh', '快速测验')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 p-1 bg-white/90 rounded-2xl border border-pink-200/80 shadow-sm">
            {(['ALL', 'HSK 1', 'HSK 2', 'HSK 3'] as SrsScope[]).map((s) => (
              <button
                key={s}
                onClick={() => setScope(s)}
                className={`py-1 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap transition ${
                  scope === s ? 'bg-rose-400 text-white' : 'text-rose-600'
                }`}
              >
                {s === 'ALL' ? t('Tất cả', '全部') : s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <QuizView
            key={scope}
            vocabList={scopedWords}
            onScoreEarned={onXpEarned}
          />
        </div>
      </div>
    );
  }

  // Active SRS Review Session
  if (inSession) {
    if (!currentWord) {
      return (
        <div className="bg-white/82 backdrop-blur-md border border-emerald-500/50 rounded-3xl p-6 text-center shadow-2xl space-y-4 my-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400/50 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-emerald-600" />
          </div>
          <h3 className="text-xl font-extrabold text-rose-950">
            {t('Hoàn thành phiên SRS!', '完成本轮 SRS 复习！')}
          </h3>
          <p className="text-xs text-rose-800 leading-relaxed">
            {t(
              `Bạn vừa ôn xong ${sessionDoneCount} từ. Hệ thống SM-2 đã tự động hẹn lịch nhắc lại đúng thời điểm bạn sắp quên để nhớ lâu suốt 3 tháng!`,
              `你刚刚复习完 ${sessionDoneCount} 个词。SM-2 算法已自动安排最佳复习时间，助你牢记不遗忘！`
            )}
          </p>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => setInSession(false)}
              className="flex-1 py-3 rounded-2xl bg-white/85 text-rose-900 font-bold text-xs"
            >
              {t('Về bảng SRS', '返回 SRS 看板')}
            </button>
            <button
              onClick={startSession}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-xs"
            >
              {t('Ôn thêm lượt mới', '再复习一轮')}
            </button>
          </div>
        </div>
      );
    }

    const cardState = store[currentWord.id];

    return (
      <div className="h-full min-h-0 flex flex-col gap-2.5 animate-fade-in">
        {/* Pinned Session Header */}
        <div className="shrink-0 flex items-center justify-between bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-2xl px-2.5 py-2 shadow-sm">
          <button
            type="button"
            onClick={() => setInSession(false)}
            className="p-1.5 rounded-xl bg-pink-50 border border-pink-200 text-rose-700 hover:bg-pink-100 active:scale-95 transition"
            aria-label={t('Quay lại', '返回')}
            title={t('Quay lại', '返回')}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-700 font-bold border border-purple-500/30">
              {currentWord.level}
            </span>
            <span className="font-bold text-amber-600">
              {t(`Đã ôn ${sessionDoneCount} • Còn ${queue.length} thẻ`, `已复习 ${sessionDoneCount} • 剩余 ${queue.length} 张`)}
            </span>
          </div>
        </div>

        {/* Fixed-Frame Main SRS Card (chỉ cuộn nội dung giữa bên trong khung) */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden pb-1">
          <div className="h-full min-h-0 flex flex-col bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-3xl p-4 shadow-2xl overflow-hidden">
            {cardMode === 'flashcard' ? (
              <>
                {!isRevealed ? (
                  /* Front Side: Căn giữa cân đối, chạm để lật, có hướng dẫn 3 bước + gợi ý + tốc độ + Micro */
                  <div
                    onClick={() => setIsRevealed(true)}
                    className="flex-1 min-h-0 overflow-y-auto smooth-scroll pr-0.5 flex flex-col cursor-pointer"
                  >
                    <div className="my-auto w-full flex flex-col items-center text-center space-y-3 py-1">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-rose-600 bg-pink-50 border border-pink-200 px-3 py-0.5 rounded-full">
                        {cardState
                          ? t(
                              `Đã ôn ${cardState.repetitions} lần • Chu kỳ ${cardState.interval} ngày`,
                              `已复习 ${cardState.repetitions} 次 • 间隔 ${cardState.interval} 天`
                            )
                          : t('Từ mới tinh', '全新词汇')}
                      </span>

                      <div className="text-6xl font-bold font-chinese text-rose-950 tracking-wider leading-none py-1">
                        <TappableHanziText text={currentWord.hanzi} speed={speed} stopPropagation />
                      </div>

                      {/* Audio + Speed Menu + Mic Test Row */}
                      <div className="flex items-center justify-center gap-2 flex-wrap" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => speakChinese(currentWord.hanzi, speed)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-700 text-xs font-bold active:scale-95 transition"
                        >
                          <Volume2 className="w-4 h-4" /> {t(`Nghe (${formatSpeedLabel(speed)})`, `听发音 (${formatSpeedLabel(speed)})`)}
                        </button>

                        <SpeedMenuButton speed={speed} onChange={setSpeed} size="sm" />

                        {speechCheckStatus !== 'pass' && (
                          <button
                            type="button"
                            onClick={handleToggleMic}
                            aria-label={t('Đọc thử chữ Hán', '试读汉字')}
                            title={t('Nói thử chữ Hán để kiểm tra', '按麦克风试读汉字')}
                            className={`p-2.5 rounded-full border transition active:scale-95 ${
                              isListeningMic
                                ? 'bg-rose-500 border-rose-500 text-white animate-pulse ring-2 ring-rose-300'
                                : 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-rose-600'
                            }`}
                          >
                            <Mic className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {isListeningMic && (
                        <div className="flex justify-center" onClick={(e) => e.stopPropagation()}>
                          <LiveMicMeter level={micLevel} />
                        </div>
                      )}

                      {/* Live Speech Result or Hint Toggle */}
                      {spokenText && (
                        <div
                          className={`w-full px-3 py-1.5 rounded-xl border text-xs font-semibold animate-fade-in ${
                            speechCheckStatus === 'pass'
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                              : speechCheckStatus === 'fail'
                              ? 'bg-rose-50 border-rose-300 text-rose-700'
                              : 'bg-pink-50 border-pink-200 text-rose-800'
                          }`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {speechCheckStatus === 'pass' ? (
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              {t(`Đọc chuẩn "${spokenText}"! Chạm để mở đáp án.`, `发音标准“${spokenText}”！点击查看答案。`)}
                            </span>
                          ) : speechCheckStatus === 'fail' ? (
                            <span className="inline-flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5 text-rose-500" />
                              {t(`Máy nghe "${spokenText}" — bấm loa nghe lại rồi thử đọc nhé.`, `识别到“${spokenText}”，请听发音再试。`)}
                            </span>
                          ) : (
                            <span>
                              {t('Đang nghe:', '识别中：')} <strong className="font-chinese">{spokenText}</strong>
                            </span>
                          )}
                        </div>
                      )}

                      <PronunciationCoachBox
                        targetHanzi={currentWord.hanzi}
                        targetPinyin={currentWord.pinyin}
                        spokenText={spokenText}
                        hasFailed={speechCheckStatus === 'fail'}
                        canRevealTarget={true}
                        speed={speed}
                      />

                      {micError && (
                        <div
                          className="w-full p-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] text-amber-800 flex items-start gap-1.5 text-left"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600" />
                          <span>{micError}</span>
                        </div>
                      )}

                      {/* Optional Hint Button & Box */}
                      {(currentWord.radical || currentWord.tips) && (
                        <div className="w-full" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => setShowHint((v) => !v)}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[11px] font-bold text-amber-700 transition active:scale-95"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            {showHint
                              ? t('Ẩn gợi ý nhớ chữ', '隐藏记忆提示')
                              : t('Xem gợi ý (Bộ thủ & Mẹo nhớ)', '查看提示（部首与记忆技巧）')}
                          </button>

                          {showHint && (
                            <div className="mt-2 p-2.5 rounded-2xl bg-amber-50/85 border border-amber-200/80 text-left text-[11.5px] text-rose-900 space-y-1 animate-fade-in">
                              {currentWord.radical && (
                                <p className="flex items-start gap-1">
                                  <BookOpen className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                                  <span>
                                    <strong>{t('Bộ thủ:', '部首：')}</strong> {currentWord.radical}
                                  </span>
                                </p>
                              )}
                              {currentWord.tips && (
                                <p className="flex items-start gap-1">
                                  <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                  <span>{currentWord.tips}</span>
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Back Side (isRevealed): Pinned Top Word + Scrollable Meaning & Example */
                  <>
                    <div className="shrink-0 text-center space-y-1 pb-2">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-rose-600 block">
                        {cardState
                          ? t(
                              `Đã ôn ${cardState.repetitions} lần • Chu kỳ ${cardState.interval} ngày`,
                              `已复习 ${cardState.repetitions} 次 • 间隔 ${cardState.interval} 天`
                            )
                          : t('Từ mới tinh', '全新词汇')}
                      </span>
                      <div className="text-4xl font-bold font-chinese text-rose-950 tracking-wider">
                        <TappableHanziText text={currentWord.hanzi} speed={speed} stopPropagation />
                      </div>
                      <button
                        type="button"
                        onClick={() => speakChinese(currentWord.hanzi, speed)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-700 text-xs font-bold active:scale-95"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> {t(`Nghe (${formatSpeedLabel(speed)})`, `听发音 (${formatSpeedLabel(speed)})`)}
                      </button>
                    </div>

                    <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll pr-0.5 flex flex-col">
                      <div className="my-auto space-y-2.5 pt-2 border-t border-pink-200/80 animate-fade-in">
                        <div className="text-center bg-pink-50/85 border border-pink-200/80 rounded-2xl p-3 space-y-1">
                          {(() => {
                            const pos = getWordPos(currentWord.hanzi, currentWord.category);
                            return pos ? (
                              <span className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${pos.badgeClass}`}>
                                {getPosLabel(pos, lang)}
                              </span>
                            ) : null;
                          })()}
                          <p className="text-xl font-bold font-chinese text-amber-700">
                            <TappableHanziText text={currentWord.hanzi} speed={speed} stopPropagation />{' '}
                            <span className="text-base font-sans text-sky-700">({currentWord.pinyin})</span>
                          </p>
                          <p className="text-sm font-bold text-rose-950">{currentWord.meaning}</p>
                          <p className="text-xs text-rose-600">{t('Hán-Việt:', '汉越音：')} {currentWord.hanViet}</p>
                        </div>

                        {(currentWord.radical || currentWord.tips) && (
                          <div className="p-2.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-rose-900 space-y-1">
                            {currentWord.radical && (
                              <p>
                                <strong className="text-rose-600">{t('Bộ thủ:', '部首：')}</strong> {currentWord.radical}
                              </p>
                            )}
                            {currentWord.tips && (
                              <p>
                                <strong className="text-amber-700">💡 {t('Mẹo:', '记忆：')}</strong> {currentWord.tips}
                              </p>
                            )}
                          </div>
                        )}

                        {currentWord.exampleHanzi && (
                          <div className="w-full text-left p-3 rounded-2xl bg-pink-50/85 border border-pink-200/80 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-rose-950 font-chinese">
                                <TappableHanziText text={currentWord.exampleHanzi} speed={speed} stopPropagation />
                              </p>
                              <p className="text-xs text-amber-700">{currentWord.examplePinyin}</p>
                              <p className="text-xs text-rose-600">{currentWord.exampleMeaning}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakChinese(currentWord.exampleHanzi, speed)}
                              className="p-2 rounded-full bg-sky-500/15 hover:bg-sky-500/25 text-sky-600 shrink-0 active:scale-95 transition"
                              aria-label={t('Nghe cả câu ví dụ', '听整句例句')}
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </>
            ) : (
              /* Pinyin Type Mode */
              <>
                <div className="shrink-0">
                  <div className="space-y-2 pb-2">
                    <div className="text-center space-y-1">
                      <p className="text-lg font-extrabold text-rose-950">{currentWord.meaning}</p>
                      <p className="text-xs text-rose-600">
                        {t('Hán-Việt:', '汉越音：')} {currentWord.hanViet} • {currentWord.category}
                      </p>
                      <button
                        onClick={() => speakChinese(currentWord.hanzi, speed)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-700 text-xs font-bold mt-1"
                      >
                        <Volume2 className="w-4 h-4" /> {t(`Nghe để gõ theo (${formatSpeedLabel(speed)})`, `听音打字 (${formatSpeedLabel(speed)})`)}
                      </button>
                    </div>

                    {!isRevealed && (
                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          value={typedHanzi}
                          onChange={(e) => setTypedHanzi(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && typedHanzi.trim()) handleCheckTyped();
                          }}
                          placeholder={t('Bật bàn phím TQ gõ Pinyin ra chữ Hán...', '用中文输入法打出对应汉字...')}
                          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl bg-pink-50/85 border border-pink-200/90 text-rose-950 font-chinese text-base focus:outline-none focus:border-sky-400"
                        />
                        <button
                          onClick={handleCheckTyped}
                          disabled={!typedHanzi.trim()}
                          className="px-4 py-2.5 rounded-2xl bg-sky-500 disabled:opacity-40 text-white font-extrabold text-xs shrink-0"
                        >
                          {t('Kiểm tra', '检查')}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll pr-0.5 flex flex-col">
                  {isRevealed ? (
                    <div className="my-auto space-y-2.5 pt-2 border-t border-pink-200/80 animate-fade-in">
                      {typeFeedback !== 'idle' && (
                        <div
                          className={`px-3 py-2 rounded-xl text-xs font-bold text-center ${
                            typeFeedback === 'correct'
                              ? 'bg-emerald-500/20 text-emerald-700 border border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-700 border border-rose-500/40'
                          }`}
                        >
                          {typeFeedback === 'correct'
                            ? t(
                                'Gõ chính xác! Chọn "Nhớ tốt" hoặc "Quá dễ" bên dưới.',
                                '输入正确！请在下方选择“记得”或“简单”。'
                              )
                            : t(
                                `Bạn gõ "${typedHanzi}" — Chữ đúng là "${currentWord.hanzi}".`,
                                `你输入了“${typedHanzi}”，正确答案是“${currentWord.hanzi}”。`
                              )}
                        </div>
                      )}

                      <div className="text-center bg-pink-50/85 border border-pink-200/80 rounded-2xl p-3 space-y-1">
                        {(() => {
                          const pos = getWordPos(currentWord.hanzi, currentWord.category);
                          return pos ? (
                            <span className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${pos.badgeClass}`}>
                              {getPosLabel(pos, lang)}
                            </span>
                          ) : null;
                        })()}
                        <p className="text-2xl font-bold font-chinese text-amber-700">
                          <TappableHanziText text={currentWord.hanzi} speed={speed} stopPropagation />{' '}
                          <span className="text-base font-sans text-sky-700">({currentWord.pinyin})</span>
                        </p>
                        <p className="text-sm font-bold text-rose-950">{currentWord.meaning}</p>
                        <p className="text-xs text-rose-600">{t('Hán-Việt:', '汉越音：')} {currentWord.hanViet}</p>
                      </div>

                      {currentWord.exampleHanzi && (
                        <div className="w-full text-left p-3 rounded-2xl bg-pink-50/85 border border-pink-200/80 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-rose-950 font-chinese">
                              <TappableHanziText text={currentWord.exampleHanzi} speed={speed} stopPropagation />
                            </p>
                            <p className="text-xs text-amber-700">{currentWord.examplePinyin}</p>
                            <p className="text-xs text-rose-600">{currentWord.exampleMeaning}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakChinese(currentWord.exampleHanzi, speed)}
                            className="p-2 rounded-full bg-sky-500/15 hover:bg-sky-500/25 text-sky-600 shrink-0 active:scale-95 transition"
                            aria-label={t('Nghe cả câu ví dụ', '听整句例句')}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="my-auto p-3 rounded-2xl bg-pink-50/85 border border-pink-200/80 text-center text-xs text-rose-700">
                      {t(
                        'Nghe phát âm & đọc nghĩa tiếng Việt ở trên, sau đó gõ Pinyin trên bàn phím tiếng Trung để chọn ra chữ Hán.',
                        '听发音并看上方释义，然后用中文输入法打出对应汉字。'
                      )}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Pinned Bottom Action (Hiện đáp án OR 4 SM-2 Rating Buttons) */}
            <div className="shrink-0 pt-2.5 mt-1 border-t border-pink-200/70">
              {!isRevealed ? (
                <button
                  onClick={() => setIsRevealed(true)}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
                >
                  <Eye className="w-4 h-4" /> {t('Hiện đáp án & tự chấm điểm', '查看答案并自评')}
                </button>
              ) : (
                <div className="space-y-1.5">
                  <p className="text-[10.5px] font-bold text-center text-rose-600">
                    {t('Chọn mức độ nhớ để app hẹn lịch ôn lại:', '选择记忆程度以安排下次复习时间：')}
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(
                      [
                        { rating: 'again', label: t('Quên', '忘记'), cls: 'bg-rose-500 hover:bg-rose-600 text-white' },
                        { rating: 'hard', label: t('Khó', '困难'), cls: 'bg-amber-500 hover:bg-amber-600 text-white' },
                        { rating: 'good', label: t('Nhớ tốt', '记得'), cls: 'bg-emerald-500 hover:bg-emerald-600 text-white' },
                        { rating: 'easy', label: t('Quá dễ', '简单'), cls: 'bg-sky-500 hover:bg-sky-600 text-white' }
                      ] as { rating: SrsRating; label: string; cls: string }[]
                    ).map((btn) => (
                      <button
                        key={btn.rating}
                        onClick={() => handleRate(btn.rating)}
                        className={`py-2.5 px-1 rounded-2xl font-bold shadow-sm transition active:scale-95 flex flex-col items-center justify-center ${btn.cls}`}
                      >
                        <span className="text-[11.5px] whitespace-nowrap">{btn.label}</span>
                        <span className="text-[10px] opacity-90 mt-0.5 whitespace-nowrap">
                          {previewIntervalLabel(cardState, btn.rating)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SRS Dashboard View
  return (
    <div className="h-full min-h-0 flex flex-col gap-2.5">
      {/* Pinned Sub-tabs: SRS vs Quick Quiz */}
      <div className="shrink-0 grid grid-cols-2 gap-1.5 p-1 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-2xl shadow-sm">
        <button
          onClick={() => setActiveSubTab('srs')}
          className="py-2 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow flex items-center justify-center gap-1.5"
        >
          <Brain className="w-4 h-4 shrink-0" /> {t('Ôn thông minh SRS', '智能复习 SRS')}
        </button>
        <button
          onClick={() => setActiveSubTab('quiz')}
          className="py-2 px-1 rounded-xl text-[11.5px] font-bold whitespace-nowrap text-rose-600 hover:text-rose-950 flex items-center justify-center gap-1.5"
        >
          <Award className="w-4 h-4 shrink-0" /> {t('Trắc nghiệm nhanh', '快速测验')}
        </button>
      </div>

      {/* Fixed-Frame SRS Stats Card (chỉ cuộn nội dung giữa bên trong khung) */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden pb-1">
        <div className="h-full min-h-0 flex flex-col bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-3xl p-4 shadow-xl overflow-hidden">
          {/* Pinned Header */}
          <div className="shrink-0 flex items-start justify-between gap-2 pb-3">
            <div className="min-w-0">
              <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-normal text-purple-700 bg-purple-100 border border-purple-200 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                {t('SM-2 • Nhớ dài hạn', 'SM-2 • 长效记忆')}
              </span>
              <h2 className="text-base font-extrabold text-rose-950 mt-1.5 leading-tight">
                {t('Ôn Tập Ngắt Quãng (SRS)', '间隔重复复习 (SRS)')}
              </h2>
            </div>
            <div className="text-right shrink-0">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-600 whitespace-nowrap">
                <Flame className="w-3.5 h-3.5 fill-amber-400 shrink-0" /> {reviewedToday} {t('thẻ', '张')}
              </span>
              <p className="text-[10.5px] text-rose-600 whitespace-nowrap">{t('đã ôn hôm nay', '今日已复习')}</p>
            </div>
          </div>

          {/* Scrollable Middle Controls & Stats */}
          <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll space-y-3 pr-0.5">
            {/* Scope Selector (2-line stacked pills so numbers never wrap awkwardly) */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-pink-50/85 rounded-2xl border border-pink-200/80">
              {(
                [
                  { id: 'ALL', label: t('Tất cả', '全部'), count: hsk1.length + hsk2.length + hsk3.length },
                  { id: 'HSK 1', label: 'HSK 1', count: hsk1.length },
                  { id: 'HSK 2', label: 'HSK 2', count: hsk2.length },
                  { id: 'HSK 3', label: 'HSK 3', count: hsk3.length }
                ] as { id: SrsScope; label: string; count: number }[]
              ).map((s) => (
                <button
                  key={s.id}
                  onClick={() => setScope(s.id)}
                  className={`py-1.5 px-1 rounded-xl transition leading-tight flex flex-col items-center justify-center ${
                    scope === s.id
                      ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow'
                      : 'text-rose-600 hover:text-rose-950'
                  }`}
                >
                  <span className="text-[11px] font-bold whitespace-nowrap">{s.label}</span>
                  <span className="text-[10px] opacity-85 whitespace-nowrap">
                    {s.count} {t('từ', '词')}
                  </span>
                </button>
              ))}
            </div>

            {/* 4 Metric Tiles */}
            <div className="grid grid-cols-4 gap-1.5">
              <div className="p-2 rounded-2xl bg-rose-50/90 border border-rose-300/60 text-center">
                <p className="text-base font-extrabold text-rose-700 leading-tight">{summary.due}</p>
                <p className="text-[10.5px] font-semibold text-rose-800 whitespace-nowrap mt-0.5">{t('Cần ôn', '待复习')}</p>
              </div>
              <div className="p-2 rounded-2xl bg-sky-50/90 border border-sky-300/60 text-center">
                <p className="text-base font-extrabold text-sky-700 leading-tight">{summary.newWords}</p>
                <p className="text-[10.5px] font-semibold text-sky-800 whitespace-nowrap mt-0.5">{t('Từ mới', '新词')}</p>
              </div>
              <div className="p-2 rounded-2xl bg-amber-50/90 border border-amber-300/60 text-center">
                <p className="text-base font-extrabold text-amber-700 leading-tight">{summary.learning}</p>
                <p className="text-[10.5px] font-semibold text-amber-800 whitespace-nowrap mt-0.5">{t('Đang nhớ', '学习中')}</p>
              </div>
              <div className="p-2 rounded-2xl bg-emerald-50/90 border border-emerald-300/60 text-center">
                <p className="text-base font-extrabold text-emerald-700 leading-tight">{summary.mastered}</p>
                <p className="text-[10.5px] font-semibold text-emerald-800 whitespace-nowrap mt-0.5">{t('Thuộc sâu', '已掌握')}</p>
              </div>
            </div>

            {/* Study Mode Picker */}
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-rose-800">{t('Chọn kiểu ôn tập SRS:', '选择 SRS 复习方式：')}</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setCardMode('flashcard')}
                  className={`p-3 rounded-2xl border text-left transition ${
                    cardMode === 'flashcard'
                      ? 'bg-rose-400/25 border-purple-400 text-rose-950'
                      : 'bg-pink-50/85 border-pink-200/80 text-rose-600'
                  }`}
                >
                  <Layers className="w-4 h-4 text-purple-700 mb-1" />
                  <p className="text-xs font-bold">{t('Lật thẻ Mặt chữ', '翻卡识字')}</p>
                  <p className="text-[11.5px] opacity-80">{t('Nhớ nghĩa & phát âm nhanh', '快速记词义与发音')}</p>
                </button>
                <button
                  onClick={() => setCardMode('pinyinType')}
                  className={`p-3 rounded-2xl border text-left transition ${
                    cardMode === 'pinyinType'
                      ? 'bg-sky-600/25 border-sky-400 text-rose-950'
                      : 'bg-pink-50/85 border-pink-200/80 text-rose-600'
                  }`}
                >
                  <Keyboard className="w-4 h-4 text-sky-700 mb-1" />
                  <p className="text-xs font-bold">{t('Gõ Pinyin Nhắn tin', '拼音打字')}</p>
                  <p className="text-[11.5px] opacity-80">{t('Nghe & nhìn Việt → Gõ chữ Hán', '听音看义 → 打出汉字')}</p>
                </button>
              </div>
            </div>
          </div>

          {/* Pinned Bottom Start Button */}
          <div className="shrink-0 pt-2.5 mt-1 border-t border-pink-200/70 space-y-1.5">
            <button
              onClick={startSession}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 text-white font-extrabold text-sm shadow-xl active:scale-95 transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {summary.due > 0
                ? t(`Ôn ngay ${summary.due} từ đến hạn + 10 từ mới`, `开始复习 ${summary.due} 待复习词 + 10 新词`)
                : t('Bắt đầu phiên SRS (10 từ mới)', '开始 SRS 复习（10 个新词）')}
            </button>

            {Object.keys(store).length > 0 && (
              <button
                onClick={() => {
                  if (window.confirm(t('Đặt lại toàn bộ lịch ôn SRS?', '确定重置全部 SRS 复习记录吗？'))) {
                    setStore({});
                    saveSrsStore({});
                  }
                }}
                className="w-full py-1 text-xs text-rose-600 hover:text-rose-700 inline-flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> {t('Đặt lại lịch SRS', '重置 SRS 记录')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
