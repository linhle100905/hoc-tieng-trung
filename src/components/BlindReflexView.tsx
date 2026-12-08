import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ALL_TOPIC_BANKS } from '../data/lessonChapters';
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported,
  evaluateChineseSpeech
} from '../utils/speech';
import { normalizeHanziForCompare } from '../utils/pinyinMatch';
import { soundFx } from '../utils/soundFx';
import { PinyinChartView } from './PinyinChartView';
import { AiChatView } from './AiChatView';
import { useLanguage } from '../utils/i18n';
import confetti from 'canvas-confetti';
import {
  Headphones,
  Mic,
  Volume2,
  Eye,
  EyeOff,
  Keyboard,
  MessageCircle,
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Timer,
  Music,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

interface BlindReflexViewProps {
  onXpEarned: (xp: number) => void;
}

type ReflexSubTab = 'reflex' | 'chat' | 'pinyin';
type DrillMode = 'shadowing' | 'qa' | 'dictation';
type MonthScope = 'all' | 1 | 2 | 3;

interface DrillItem {
  id: string;
  levelNumber: number;
  topicTitle: string;
  promptAudio: string; // Audio played first (sentence or question)
  promptHanzi: string;
  promptPinyin: string;
  promptMeaning: string;
  targetHanzi: string; // Expected spoken / typed response
  targetPinyin: string;
  targetMeaning: string;
}

export const BlindReflexView: React.FC<BlindReflexViewProps> = ({ onXpEarned }) => {
  const { t } = useLanguage();
  const [subTab, setSubTab] = useState<ReflexSubTab>('reflex');
  const [drillMode, setDrillMode] = useState<DrillMode>('shadowing');
  const [monthScope, setMonthScope] = useState<MonthScope>('all');
  const [speed, setSpeed] = useState<0.85 | 1.0 | 1.15>(1.0);

  const [itemIndex, setItemIndex] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const [hasPlayedAudio, setHasPlayedAudio] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [typedText, setTypedText] = useState('');
  const [result, setResult] = useState<'idle' | 'pass' | 'fail'>('idle');
  const [micError, setMicError] = useState('');
  const [countdown, setCountdown] = useState<number>(10);
  const [combo, setCombo] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  const recognizerRef = useRef<ChineseSpeechRecognizer | null>(null);

  const drillItems = useMemo<DrillItem[]>(() => {
    const banks = ALL_TOPIC_BANKS.filter((b) => {
      if (monthScope === 1) return b.levelNumber >= 1 && b.levelNumber <= 8;
      if (monthScope === 2) return b.levelNumber >= 9 && b.levelNumber <= 16;
      if (monthScope === 3) return b.levelNumber >= 17 && b.levelNumber <= 24;
      return true;
    });

    const list: DrillItem[] = [];
    if (drillMode === 'qa') {
      for (const b of banks) {
        b.qas.forEach((qa, idx) => {
          list.push({
            id: `qa-${b.levelNumber}-${idx}`,
            levelNumber: b.levelNumber,
            topicTitle: b.topicTitle,
            promptAudio: qa.questionHanzi,
            promptHanzi: qa.questionHanzi,
            promptPinyin: qa.questionPinyin,
            promptMeaning: qa.questionMeaning,
            targetHanzi: qa.answerHanzi,
            targetPinyin: qa.answerPinyin,
            targetMeaning: qa.answerMeaning
          });
        });
      }
    } else {
      for (const b of banks) {
        b.sentences.forEach((s, idx) => {
          list.push({
            id: `s-${b.levelNumber}-${idx}`,
            levelNumber: b.levelNumber,
            topicTitle: b.topicTitle,
            promptAudio: s.hanzi,
            promptHanzi: s.hanzi,
            promptPinyin: s.pinyin,
            promptMeaning: s.meaning,
            targetHanzi: s.hanzi,
            targetPinyin: s.pinyin,
            targetMeaning: s.meaning
          });
        });
      }
    }

    return list
      .map((item, idx) => ({ item, rank: ((idx * 41 + shuffleSeed * 19) % 997) }))
      .sort((a, b) => a.rank - b.rank)
      .map((x) => x.item);
  }, [drillMode, monthScope, shuffleSeed]);

  const currentItem = drillItems[itemIndex % Math.max(1, drillItems.length)];

  // Reset per card (KHÔNG tự động phát âm thanh — chỉ đọc khi người dùng nhấn nút loa)
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (subTab !== 'reflex' || !currentItem) return;
    recognizerRef.current?.stop();
    recognizerRef.current = null;
    setIsListening(false);
    setRevealed(false);
    setHasPlayedAudio(false);
    setSpokenText('');
    setTypedText('');
    setResult('idle');
    setMicError('');
    setCountdown(10);

    return () => {
      recognizerRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [subTab, currentItem]);

  // 10-second reflex countdown in Blind Q&A mode (chỉ bắt đầu đếm ngược sau khi đã bấm loa nghe câu hỏi)
  useEffect(() => {
    if (subTab !== 'reflex' || drillMode !== 'qa' || !hasPlayedAudio || result !== 'idle' || revealed) return;
    if (countdown <= 0) return;

    const tmr = setTimeout(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(tmr);
  }, [subTab, drillMode, hasPlayedAudio, result, revealed, countdown]);

  const handlePlayPrompt = () => {
    if (!currentItem) return;
    setHasPlayedAudio(true);
    speakChinese(currentItem.promptAudio, speed);
  };

  const handlePass = () => {
    setResult('pass');
    setRevealed(true);
    setCombo((c) => c + 1);
    setCompletedCount((n) => n + 1);
    onXpEarned(15);
    soundFx.playSuccess();
    confetti({ particleCount: 35, spread: 55, origin: { y: 0.65 } });
  };

  const handleFail = () => {
    setResult('fail');
    setCombo(0);
    soundFx.playWrong();
  };

  const handleStartMic = () => {
    if (!currentItem) return;
    if (isListening) {
      recognizerRef.current?.stop();
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setMicError(
        t(
          'Trình duyệt hiện tại không hỗ trợ Micro. Bạn có thể chuyển sang "Nghe→Gõ" hoặc mở bằng Chrome/Safari.',
          '当前浏览器不支持语音识别，可切换到“听写”模式或使用 Chrome/Safari 打开。'
        )
      );
      return;
    }

    setMicError('');
    setSpokenText('');
    setIsListening(true);

    const rec = new ChineseSpeechRecognizer(
      (transcript, isFinal) => {
        setSpokenText(transcript);
        if (isFinal) {
          setIsListening(false);
          if (evaluateChineseSpeech(transcript, currentItem.targetHanzi)) {
            handlePass();
          } else {
            handleFail();
          }
        }
      },
      (err) => {
        setIsListening(false);
        setMicError(err);
      },
      () => {
        setIsListening(false);
      }
    );

    recognizerRef.current = rec;
    rec.start();
  };

  const handleCheckDictation = () => {
    if (!currentItem || !typedText.trim()) return;
    const ok =
      normalizeHanziForCompare(typedText) === normalizeHanziForCompare(currentItem.targetHanzi);
    if (ok) {
      handlePass();
    } else {
      handleFail();
    }
  };

  const handleNext = () => {
    setItemIndex((i) => i + 1);
  };

  const renderSubTabs = () => (
    <div className="grid grid-cols-3 gap-1 p-1 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl shadow-sm">
      <button
        onClick={() => setSubTab('reflex')}
        className={`py-2 px-1 rounded-xl text-xs font-bold whitespace-nowrap flex items-center justify-center gap-1 transition ${
          subTab === 'reflex'
            ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow'
            : 'text-rose-600 hover:text-rose-950'
        }`}
      >
        <Zap className="w-3.5 h-3.5 shrink-0" /> {t('Phản xạ', '反应')}
      </button>
      <button
        onClick={() => setSubTab('chat')}
        className={`py-2 px-1 rounded-xl text-xs font-bold whitespace-nowrap flex items-center justify-center gap-1 transition ${
          subTab === 'chat'
            ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow'
            : 'text-rose-600 hover:text-rose-950'
        }`}
      >
        <MessageCircle className="w-3.5 h-3.5 shrink-0" /> {t('AI Chat', 'AI对话')}
      </button>
      <button
        onClick={() => setSubTab('pinyin')}
        className={`py-2 px-1 rounded-xl text-xs font-bold whitespace-nowrap flex items-center justify-center gap-1 transition ${
          subTab === 'pinyin'
            ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow'
            : 'text-rose-600 hover:text-rose-950'
        }`}
      >
        <Music className="w-3.5 h-3.5 shrink-0" /> {t('Pinyin', '拼音')}
      </button>
    </div>
  );

  if (subTab === 'chat') {
    return (
      <div className="flex flex-col space-y-3 pb-10">
        {renderSubTabs()}
        <AiChatView onXpEarned={onXpEarned} />
      </div>
    );
  }

  if (subTab === 'pinyin') {
    return (
      <div className="flex flex-col space-y-3 pb-10">
        {renderSubTabs()}
        <PinyinChartView />
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-3 pb-10">
      {renderSubTabs()}

      {/* Control Panel */}
      <div className="bg-white/82 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-xl space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-normal text-rose-700 bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
            <Headphones className="w-3 h-3 shrink-0" /> {t('Phản xạ không nhìn chữ', '盲听反应训练')}
          </span>
          <span className="text-[11px] font-extrabold text-amber-600 whitespace-nowrap shrink-0">
            🔥 {t(`Combo ${combo} • ${completedCount} câu`, `连对 ${combo} • ${completedCount} 句`)}
          </span>
        </div>

        {/* 3 Drill Mode Tabs */}
        <div className="grid grid-cols-3 gap-1 p-1 bg-pink-50/85 rounded-2xl border border-pink-200/80">
          {(
            [
              { id: 'shadowing', label: t('Nghe & Nhại', '盲听跟读'), icon: Mic },
              { id: 'qa', label: t('Hỏi–Đáp 10s', '10秒问答'), icon: MessageCircle },
              { id: 'dictation', label: t('Nghe→Gõ', '盲听打字'), icon: Keyboard }
            ] as { id: DrillMode; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => {
                  setDrillMode(m.id);
                  setItemIndex(0);
                }}
                className={`py-1.5 px-1 rounded-xl text-[11px] font-bold whitespace-nowrap flex items-center justify-center gap-1 transition ${
                  drillMode === m.id
                    ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow'
                    : 'text-rose-600 hover:text-rose-950'
                }`}
              >
                <Icon className="w-3 h-3 shrink-0" /> {m.label}
              </button>
            );
          })}
        </div>

        {/* Month Filter + Speed Row */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'all', label: t('24 Ải', '24关') },
                { id: 1, label: t('T1', '1月') },
                { id: 2, label: t('T2', '2月') },
                { id: 3, label: t('T3', '3月') }
              ] as { id: MonthScope; label: string }[]
            ).map((sc) => (
              <button
                key={String(sc.id)}
                onClick={() => {
                  setMonthScope(sc.id);
                  setItemIndex(0);
                }}
                className={`px-2 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap border transition ${
                  monthScope === sc.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-800'
                    : 'bg-pink-50/85 border-pink-200/80 text-rose-600'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          {/* Speed Pills */}
          <div className="flex items-center gap-1 shrink-0">
            {([0.85, 1.0, 1.15] as const).map((sp) => (
              <button
                key={sp}
                onClick={() => setSpeed(sp)}
                className={`px-2 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap border transition ${
                  speed === sp
                    ? 'bg-amber-500/20 border-amber-400 text-amber-800'
                    : 'bg-pink-50/85 border-pink-200/80 text-rose-600'
                }`}
              >
                {sp === 1.0 ? '1x' : `${sp}x`}
              </button>
            ))}
            <button
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setItemIndex(0);
              }}
              className="p-1.5 rounded-xl bg-white/90 border border-pink-200/80 text-rose-700 hover:text-rose-950 shrink-0"
              title={t('Trộn câu mới', '换一批题目')}
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Blind Reflex Card */}
      {currentItem && (
        <div className="bg-white/82 backdrop-blur-md border border-pink-200/90 rounded-3xl p-5 shadow-2xl space-y-4 animate-fade-in">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-rose-800 truncate min-w-0">
              {t(`Ải ${currentItem.levelNumber}`, `第${currentItem.levelNumber}关`)}: {currentItem.topicTitle}
            </span>
            {drillMode === 'qa' && !revealed && (
              <span
                className={`inline-flex items-center gap-1 font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${
                  hasPlayedAudio && countdown <= 3
                    ? 'bg-rose-500/25 text-rose-700 border-rose-500/50 animate-pulse'
                    : 'bg-amber-500/20 text-amber-700 border-amber-500/40'
                }`}
              >
                <Timer className="w-3.5 h-3.5" /> {hasPlayedAudio ? `${countdown}s` : t('Chờ bấm loa', '点击播放')}
              </span>
            )}
          </div>

          {/* Big Audio Button (Blind Mode Core — chỉ phát khi nhấn vào loa) */}
          <div className="flex flex-col items-center py-2 space-y-2.5">
            <button
              onClick={handlePlayPrompt}
              className={`w-24 h-24 rounded-full bg-gradient-to-tr from-pink-400 via-rose-400 to-pink-500 flex flex-col items-center justify-center shadow-2xl shadow-rose-500/30 active:scale-95 transition border-4 border-white/60 ${
                !hasPlayedAudio ? 'ring-4 ring-pink-300/60' : ''
              }`}
            >
              <Volume2 className="w-10 h-10 text-white" />
              <span className="text-[11.5px] font-extrabold text-white/95 mt-0.5">
                {speed === 1.0 ? '1x' : `${speed}x`}
              </span>
            </button>
            <p className="text-xs text-rose-800 text-center">
              {!hasPlayedAudio
                ? t(
                    'Nhấn vào nút loa để bắt đầu nghe âm thanh mẫu!',
                    '请点击喇叭按钮播放语音！'
                  )
                : drillMode === 'shadowing'
                ? t(
                    'Chạm loa để nghe lại rồi bấm Micro nhại lại!',
                    '可再次点击喇叭重听，再按麦克风跟读！'
                  )
                : drillMode === 'qa'
                ? t(
                    'Nghe câu hỏi (che chữ) và bật phản xạ trả lời trong 10 giây!',
                    '听清问题并在 10 秒内快速口语回答！'
                  )
                : t(
                    'Nghe câu không nhìn chữ rồi gõ Pinyin ra chữ Hán!',
                    '盲听句子并用中文拼音键盘打出汉字！'
                  )}
            </p>
          </div>

          {/* Blind Mask / Revealed Transcript */}
          {!revealed ? (
            <div className="p-3.5 rounded-2xl bg-rose-50/90 border border-pink-200/80 text-center space-y-2">
              {drillMode === 'qa' ? (
                <>
                  <p className="text-[11.5px] uppercase font-bold text-amber-600">
                    {t('Ý định bạn cần trả lời bằng tiếng Trung:', '请用中文回答以下意思：')}
                  </p>
                  <p className="text-base font-bold text-rose-950">“{currentItem.targetMeaning}”</p>
                </>
              ) : (
                <p className="text-xs text-rose-600 italic">
                  🔒 {t('Chữ Hán & Pinyin đang được che để rèn phản xạ tai thật', '汉字与拼音已隐藏，专注锻炼真实听力反应')}
                </p>
              )}

              <button
                onClick={() => setRevealed(true)}
                className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 pt-1"
              >
                <Eye className="w-3.5 h-3.5" /> {t('Bí quá? Hé xem chữ Hán & Pinyin', '听不清？查看汉字与拼音')}
              </button>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-rose-50/90 border border-sky-500/40 space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-bold uppercase text-sky-700">
                  {drillMode === 'qa' ? t('Câu hỏi & Đáp án mẫu', '问题与参考回答') : t('Nội dung câu gốc', '原句内容')}
                </span>
                <button
                  onClick={() => setRevealed(false)}
                  className="inline-flex items-center gap-1 text-[11.5px] text-rose-600 hover:text-rose-950"
                >
                  <EyeOff className="w-3 h-3" /> {t('Che lại', '重新隐藏')}
                </button>
              </div>

              {drillMode === 'qa' && (
                <div className="pb-2 border-b border-pink-200/80">
                  <p className="text-[11.5px] text-rose-600">{t('Đối phương hỏi:', '对方问：')}</p>
                  <p className="text-sm font-bold font-chinese text-rose-900">{currentItem.promptHanzi}</p>
                  <p className="text-xs text-rose-600">{currentItem.promptPinyin} — {currentItem.promptMeaning}</p>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-lg font-bold font-chinese text-rose-950">{currentItem.targetHanzi}</p>
                  <p className="text-xs text-amber-700">{currentItem.targetPinyin}</p>
                  <p className="text-xs text-rose-800 mt-0.5">{currentItem.targetMeaning}</p>
                </div>
                <button
                  onClick={() => speakChinese(currentItem.targetHanzi, speed)}
                  className="p-2.5 rounded-xl bg-sky-500/20 text-sky-700 shrink-0"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Input Area: Voice Mic (Shadowing & QA) OR Pinyin Typing (Dictation & QA fallback) */}
          {drillMode !== 'dictation' ? (
            <div className="space-y-2.5">
              <button
                onClick={handleStartMic}
                className={`w-full py-3.5 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition active:scale-95 ${
                  isListening
                    ? 'bg-rose-600 text-white animate-pulse ring-4 ring-rose-500/30'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                }`}
              >
                <Mic className="w-5 h-5" />
                {isListening
                  ? t('Đang nghe giọng bạn... (Bấm để dừng)', '正在聆听...（点击停止）')
                  : t('Bấm Micro & Nói phản xạ ngay', '按麦克风立即开口回答')}
              </button>

              {spokenText && (
                <div className="px-3 py-2 rounded-xl bg-pink-50/85 border border-pink-200/80 text-center">
                  <span className="text-[11.5px] text-rose-600 block">{t('Máy nghe được bạn nói:', '识别到你说：')}</span>
                  <span className="text-base font-bold font-chinese text-rose-950">{spokenText}</span>
                </div>
              )}

              {micError && (
                <div className="p-2.5 rounded-xl bg-amber-50/90 border border-amber-500/40 text-xs text-amber-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>{micError}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <input
                type="text"
                value={typedText}
                onChange={(e) => {
                  setTypedText(e.target.value);
                  setResult('idle');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && typedText.trim()) handleCheckDictation();
                }}
                placeholder={t('Bật bàn phím TQ gõ Pinyin câu vừa nghe...', '请切换中文输入法打出听到的句子...')}
                className="w-full px-3.5 py-3 rounded-2xl bg-pink-50/85 border border-pink-200/90 focus:border-amber-400 focus:outline-none text-base font-chinese text-rose-950"
              />
              <button
                onClick={handleCheckDictation}
                disabled={!typedText.trim()}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 disabled:opacity-40 text-white font-extrabold text-sm active:scale-95 transition"
              >
                {t('Kiểm tra câu vừa gõ', '检查听写内容')}
              </button>
            </div>
          )}

          {/* Result Banner */}
          {result === 'pass' && (
            <div className="p-3 rounded-2xl bg-emerald-50/90 border border-emerald-500/50 flex items-center gap-2 text-emerald-700 text-xs font-bold">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              {t(`Phản xạ xuất sắc! +15 XP (Combo ${combo})`, `反应太棒了！+15 XP（连对 ${combo}）`)}
            </div>
          )}
          {result === 'fail' && (
            <div className="p-3 rounded-2xl bg-rose-50/90 border border-rose-500/50 flex items-center gap-2 text-rose-800 text-xs font-bold">
              <XCircle className="w-5 h-5 shrink-0 text-rose-400" />
              {t(
                'Chưa khớp lắm — hãy bấm loa nghe lại hoặc hé xem đáp án rồi nói lại nhé!',
                '还不太准确，点喇叭再听一遍或查看答案后再试一次吧！'
              )}
            </div>
          )}

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="w-full py-3 rounded-2xl bg-white/85 hover:bg-pink-100/90 text-rose-950 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95"
          >
            {t('Câu phản xạ tiếp theo', '下一题')} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
