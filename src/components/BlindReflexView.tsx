import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ALL_TOPIC_BANKS } from '../data/lessonChapters';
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
import {
  translateChineseLocally,
  translateChineseWithGeminiIfConfigured,
  evaluateQaReply,
  TranslatedChineseResult
} from '../utils/chineseTranslate';
import { soundFx } from '../utils/soundFx';
import { PinyinChartView } from './PinyinChartView';
import { AiChatView } from './AiChatView';
import { useLanguage } from '../utils/i18n';
import confetti from 'canvas-confetti';
import {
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
  Music,
  RefreshCw,
  AlertCircle,
  Menu,
  ChevronDown,
  Check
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
  const [selectedLevel, setSelectedLevel] = useState<'all' | number>('all');
  const [showLevelMenu, setShowLevelMenu] = useState(false);
  const [speed, setSpeed] = useState<SpeechSpeed>(0.7);

  const [itemIndex, setItemIndex] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [revealed, setRevealed] = useState(false);
  const [hasPlayedAudio, setHasPlayedAudio] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [spokenText, setSpokenText] = useState('');
  const [geminiSpokenTrans, setGeminiSpokenTrans] = useState<TranslatedChineseResult | null>(null);
  const [isEvaluatingQa, setIsEvaluatingQa] = useState(false);
  const [failReason, setFailReason] = useState('');
  const [typedText, setTypedText] = useState('');
  const [result, setResult] = useState<'idle' | 'pass' | 'fail'>('idle');
  const [micError, setMicError] = useState('');
  const [combo, setCombo] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  const recognizerRef = useRef<ChineseSpeechRecognizer | null>(null);
  const activeCardIdRef = useRef<string>('');

  const scopedBanks = useMemo(() => {
    return ALL_TOPIC_BANKS.filter((b) => {
      if (monthScope === 1) return b.levelNumber >= 1 && b.levelNumber <= 9;
      if (monthScope === 2) return b.levelNumber >= 10 && b.levelNumber <= 19;
      if (monthScope === 3) return b.levelNumber >= 20 && b.levelNumber <= 28;
      return true;
    });
  }, [monthScope]);

  const drillItems = useMemo<DrillItem[]>(() => {
    const banks =
      selectedLevel === 'all'
        ? scopedBanks
        : scopedBanks.filter((b) => b.levelNumber === selectedLevel);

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
  }, [drillMode, scopedBanks, selectedLevel, shuffleSeed]);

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
    setGeminiSpokenTrans(null);
    setIsEvaluatingQa(false);
    setFailReason('');
    activeCardIdRef.current = currentItem.id;
    setTypedText('');
    setResult('idle');
    setMicError('');

    return () => {
      recognizerRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [subTab, currentItem]);

  const handlePlayPrompt = () => {
    if (!currentItem) return;
    setHasPlayedAudio(true);
    speakChinese(currentItem.promptAudio, speed);
  };

  const handlePass = () => {
    recognizerRef.current?.stop();
    setIsListening(false);
    setResult('pass');
    setRevealed(true);
    setCombo((c) => c + 1);
    setCompletedCount((n) => n + 1);
    onXpEarned(15);
    soundFx.playSuccess();
    confetti({
      particleCount: 80,
      spread: 80,
      startVelocity: 38,
      origin: { y: 0.58 },
      zIndex: 9999
    });
  };

  const handleFail = (reason?: string) => {
    setResult('fail');
    setFailReason(reason || '');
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
    setResult('idle');
    setFailReason('');
    setSpokenText('');
    setGeminiSpokenTrans(null);
    setIsEvaluatingQa(false);
    setIsListening(true);
    const cardIdAtStart = currentItem.id;
    const promptHanziAtStart = currentItem.promptHanzi;
    const promptMeaningAtStart = currentItem.promptMeaning;
    const targetHanziAtStart = currentItem.targetHanzi;
    const targetMeaningAtStart = currentItem.targetMeaning;

    const rec = new ChineseSpeechRecognizer(
      (transcript, isFinal) => {
        setSpokenText(transcript);
        if (isFinal) {
          setIsListening(false);
          setMicLevel(0);
          if (drillMode === 'qa') {
            setIsEvaluatingQa(true);
            void evaluateQaReply(
              transcript,
              promptHanziAtStart,
              promptMeaningAtStart,
              targetHanziAtStart,
              targetMeaningAtStart
            )
              .then((res) => {
                if (activeCardIdRef.current !== cardIdAtStart) return;
                setIsEvaluatingQa(false);
                if (res.pinyin || res.vietnamese) {
                  setGeminiSpokenTrans({
                    pinyin: res.pinyin,
                    vietnamese: res.vietnamese,
                    source: res.source
                  });
                }
                if (res.isValid) {
                  handlePass();
                } else {
                  handleFail(res.reasonVi);
                }
              })
              .catch(() => {
                if (activeCardIdRef.current !== cardIdAtStart) return;
                setIsEvaluatingQa(false);
                handleFail('Chưa đánh giá được câu trả lời. Bạn thử nói lại nhé.');
              });
          } else {
            if (transcript.trim()) {
              void translateChineseWithGeminiIfConfigured(transcript).then((res) => {
                if (res && activeCardIdRef.current === cardIdAtStart) {
                  setGeminiSpokenTrans(res);
                }
              });
            }
            if (evaluateChineseSpeech(transcript, currentItem.targetHanzi)) {
              handlePass();
            } else {
              handleFail();
            }
          }
        }
      },
      (err) => {
        setIsListening(false);
        setMicLevel(0);
        setMicError(err);
      },
      () => {
        setIsListening(false);
        setMicLevel(0);
      },
      drillMode === 'qa' ? undefined : currentItem.targetHanzi,
      { onLevelChange: setMicLevel }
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
    <div className="shrink-0 grid grid-cols-3 gap-1 p-1 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-2xl shadow-sm">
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
      <div className="h-full min-h-0 flex flex-col gap-2">
        {renderSubTabs()}
        <div className="flex-1 min-h-0 flex flex-col">
          <AiChatView onXpEarned={onXpEarned} />
        </div>
      </div>
    );
  }

  if (subTab === 'pinyin') {
    return (
      <div className="h-full min-h-0 flex flex-col gap-2">
        {renderSubTabs()}
        <div className="flex-1 min-h-0 flex flex-col">
          <PinyinChartView />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full min-h-0 flex flex-col gap-1.5">
      {renderSubTabs()}

      {/* Pinned Compact Control Panel */}
      <div className="shrink-0 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-3xl p-2.5 shadow-lg space-y-1.5">
        {/* 3 Drill Mode Tabs */}
        <div className="grid grid-cols-3 gap-1 p-1 bg-pink-50/85 rounded-2xl border border-pink-200/80">
          {(
            [
              { id: 'shadowing', label: t('Nghe & Nhại', '盲听跟读'), icon: Mic },
              { id: 'qa', label: t('Hỏi–Đáp', '情景问答'), icon: MessageCircle },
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
                  setShowLevelMenu(false);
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

        {/* Month Filter + Shuffle Row */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'all', label: t('28 Ải', '28关') },
                { id: 1, label: t('T1', '1月') },
                { id: 2, label: t('T2', '2月') },
                { id: 3, label: t('T3', '3月') }
              ] as { id: MonthScope; label: string }[]
            ).map((sc) => (
              <button
                key={String(sc.id)}
                onClick={() => {
                  setMonthScope(sc.id);
                  setSelectedLevel('all');
                  setShowLevelMenu(false);
                  setItemIndex(0);
                }}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap border transition ${
                  monthScope === sc.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-800'
                    : 'bg-pink-50/85 border-pink-200/80 text-rose-600'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <SpeedMenuButton speed={speed} onChange={setSpeed} size="xs" />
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

      {/* Fixed-Frame Main Blind Reflex Card (chỉ cuộn phần nội dung giữa bên trong khung) */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden pb-1">
      {currentItem && (
        <div className="h-full min-h-0 flex flex-col bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-3xl shadow-xl overflow-hidden animate-fade-in">
          {/* Pinned Top Card Header with ☰ Level Selector */}
          <div className="shrink-0 flex items-center justify-between gap-2 text-xs px-3.5 pt-3.5 pb-2">
            <button
              type="button"
              onClick={() => setShowLevelMenu((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-bold transition active:scale-95 min-w-0 max-w-[65%] ${
                showLevelMenu
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 border-rose-500 text-white shadow-md'
                  : selectedLevel !== 'all'
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-pink-50/90 hover:bg-pink-100 border-pink-200 text-rose-800'
              }`}
              title={t('Chọn Ải luyện tập', '选择练习关卡')}
            >
              <Menu className={`w-3.5 h-3.5 shrink-0 ${showLevelMenu ? 'text-white' : 'text-rose-500'}`} />
              <span className="truncate">
                {t(`Ải ${currentItem.levelNumber}`, `第${currentItem.levelNumber}关`)}: {currentItem.topicTitle}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  showLevelMenu ? 'rotate-180 text-white' : 'text-rose-400'
                }`}
              />
            </button>
            <span className="text-[11px] font-extrabold text-amber-600 whitespace-nowrap shrink-0">
              🔥 {t(`Combo ${combo} • ${completedCount} câu`, `连对 ${combo} • ${completedCount} 句`)}
            </span>
          </div>

          {/* Relative Body Container (Menu 3 gạch nổi đè đậm nét + làm nhạt nội dung phía dưới) */}
          <div className="relative flex-1 min-h-0 flex flex-col px-3.5 pb-3.5">
            {showLevelMenu && (
              <>
                <div
                  onClick={() => setShowLevelMenu(false)}
                  className="absolute inset-0 z-20 bg-pink-50/80 backdrop-blur-[2px] animate-fade-in"
                />
                <div className="absolute top-0 left-3.5 right-3.5 z-30 max-h-[82%] overflow-y-auto smooth-scroll bg-white border-2 border-pink-300 rounded-2xl p-1.5 space-y-1 shadow-2xl shadow-rose-900/20 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLevel('all');
                      setItemIndex(0);
                      setShowLevelMenu(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-left text-xs font-extrabold flex items-center justify-between transition ${
                      selectedLevel === 'all'
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                        : 'bg-pink-50/75 text-rose-950 hover:bg-pink-100 border border-pink-100'
                    }`}
                  >
                    <span>
                      {monthScope === 'all'
                        ? t('Tất cả 24 Ải (trộn ngẫu nhiên)', '全部 24 关（随机混练）')
                        : t(`Tất cả Ải Tháng ${monthScope} (trộn ngẫu nhiên)`, `第 ${monthScope} 月全部关卡（随机）`)}
                    </span>
                    {selectedLevel === 'all' && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>

                  {scopedBanks.map((bank) => {
                    const isSelected = selectedLevel === bank.levelNumber;
                    const count = drillMode === 'qa' ? bank.qas.length : bank.sentences.length;
                    return (
                      <button
                        key={bank.levelNumber}
                        type="button"
                        onClick={() => {
                          setSelectedLevel(bank.levelNumber);
                          setItemIndex(0);
                          setShowLevelMenu(false);
                        }}
                        className={`w-full px-3 py-2 rounded-xl text-left text-xs flex items-center justify-between gap-2 transition ${
                          isSelected
                            ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-md'
                            : 'bg-pink-50/75 text-rose-950 hover:bg-pink-100 border border-pink-100 font-bold'
                        }`}
                      >
                        <span className="truncate">
                          {t(`Ải ${bank.levelNumber}`, `第${bank.levelNumber}关`)}: {bank.topicTitle}
                        </span>
                        <span
                          className={`text-[10.5px] whitespace-nowrap shrink-0 flex items-center gap-1 ${
                            isSelected ? 'text-white/95' : 'text-rose-600 font-semibold'
                          }`}
                        >
                          {count} {t('câu', '题')}
                          {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

          {/* Scrollable Middle Area (Loa, nút xem chữ, nội dung mở ra, kết quả) */}
          <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll flex flex-col pr-0.5">
            <div className="w-full space-y-2.5 pt-2 pb-1">
              {/* Big Audio Button (chỉ phát khi nhấn vào loa) */}
              <div className="flex flex-col items-center py-0.5 gap-2">
                <button
                  onClick={handlePlayPrompt}
                  className={`w-[74px] h-[74px] rounded-full bg-gradient-to-tr from-pink-400 via-rose-400 to-pink-500 flex flex-col items-center justify-center shadow-xl shadow-rose-500/30 active:scale-95 transition border-4 border-white/60 ${
                    !hasPlayedAudio ? 'ring-4 ring-pink-300/60' : ''
                  }`}
                  title={t('Nhấn để nghe âm thanh', '点击播放语音')}
                >
                  <Volume2 className="w-8 h-8 text-white" />
                  <span className="text-[10.5px] font-extrabold text-white/95 leading-none mt-0.5">
                    {formatSpeedLabel(speed)}
                  </span>
                </button>

                {!revealed && (
                  <div className="flex flex-col items-center gap-1.5">
                    <button
                      onClick={() => setRevealed(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-xs font-bold text-sky-600 active:scale-95 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {drillMode === 'qa'
                        ? t('Xem câu hỏi & đáp án mẫu', '查看问题与参考回答')
                        : t('Xem chữ Hán & Pinyin', '查看汉字与拼音')}
                    </button>
                    {(drillMode === 'qa' || drillMode === 'shadowing') && result === 'idle' && (
                      <p className="text-[11px] font-medium text-rose-600 text-center px-2">
                        {drillMode === 'qa'
                          ? t(
                              'Nghe câu hỏi rồi bấm micro trả lời tự nhiên theo ý bạn',
                              '听完问题后点击麦克风自由回答'
                            )
                          : t(
                              'Chế độ Nhại theo: đọc nhắc lại nguyên câu vừa nghe (tự đáp ở mục Hỏi–Đáp)',
                              '跟读模式：请完整复述听到的句子（自由问答请点“情景问答”）'
                            )}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Revealed Transcript (chỉ hiện khi người dùng chủ động bấm Xem hoặc nói đúng) */}
              {revealed && (
                <div className="p-3 rounded-2xl bg-rose-50/90 border border-sky-500/40 space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase text-sky-700">
                      {drillMode === 'qa' ? t('Câu hỏi & Đáp án mẫu', '原问题与参考回答') : t('Nội dung câu gốc', '原句内容')}
                    </span>
                    <button
                      onClick={() => setRevealed(false)}
                      className="inline-flex items-center gap-1 text-[11px] text-rose-600 hover:text-rose-950"
                    >
                      <EyeOff className="w-3 h-3" /> {t('Che lại', '隐藏')}
                    </button>
                  </div>

                  {drillMode === 'qa' ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-rose-500">{t('Hỏi:', '问：')}</span>
                          <p className="text-sm font-bold font-chinese text-rose-950">{currentItem.promptHanzi}</p>
                          <p className="text-[11.5px] text-amber-700 font-mono">{currentItem.promptPinyin}</p>
                          <p className="text-xs text-rose-800">{currentItem.promptMeaning}</p>
                        </div>
                        <button
                          onClick={() => speakChinese(currentItem.promptHanzi, speed)}
                          className="p-2 rounded-xl bg-sky-500/20 text-sky-700 shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="pt-1.5 border-t border-pink-200/80 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-emerald-600">{t('Đáp:', '答：')}</span>
                          <p className="text-sm font-bold font-chinese text-emerald-800">{currentItem.targetHanzi}</p>
                          <p className="text-[11.5px] text-amber-700 font-mono">{currentItem.targetPinyin}</p>
                          <p className="text-xs text-rose-800">{currentItem.targetMeaning}</p>
                        </div>
                        <button
                          onClick={() => speakChinese(currentItem.targetHanzi, speed)}
                          className="p-2 rounded-xl bg-emerald-500/20 text-emerald-700 shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-base font-bold font-chinese text-rose-950">{currentItem.targetHanzi}</p>
                        <p className="text-xs text-amber-700">{currentItem.targetPinyin}</p>
                        <p className="text-xs text-rose-800 mt-0.5">{currentItem.targetMeaning}</p>
                      </div>
                      <button
                        onClick={() => speakChinese(currentItem.targetHanzi, speed)}
                        className="p-2 rounded-xl bg-sky-500/20 text-sky-700 shrink-0"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {isListening && (
                <div className="flex justify-center">
                  <LiveMicMeter level={micLevel} />
                </div>
              )}

              {spokenText && (() => {
                const trans = geminiSpokenTrans || translateChineseLocally(spokenText);
                return (
                  <div className="px-3 py-2.5 rounded-xl bg-pink-50/85 border border-pink-200/80 text-center space-y-0.5">
                    <span className="text-[11px] text-rose-600 block">
                      {t('Máy nghe được bạn nói:', '识别到你说：')}
                    </span>
                    <div className="text-base font-bold font-chinese text-rose-950">
                      <TappableHanziText text={spokenText} speed={speed} />
                    </div>
                    {trans.pinyin && (
                      <p className="text-xs font-mono font-semibold text-amber-700">{trans.pinyin}</p>
                    )}
                    {trans.vietnamese && (
                      <p className="text-xs text-rose-700 leading-snug">{trans.vietnamese}</p>
                    )}
                  </div>
                );
              })()}

              {drillMode !== 'dictation' &&
                !(
                  drillMode === 'qa' &&
                  result === 'pass' &&
                  spokenText &&
                  !evaluateChineseSpeech(spokenText, currentItem.targetHanzi)
                ) && (
                  <PronunciationCoachBox
                    targetHanzi={currentItem.targetHanzi}
                    targetPinyin={currentItem.targetPinyin}
                    spokenText={spokenText}
                    hasFailed={result === 'fail'}
                    canRevealTarget={revealed || result === 'pass' || result === 'fail'}
                    speed={speed}
                  />
                )}

              {micError && (
                <div className="p-2.5 rounded-xl bg-amber-50/90 border border-amber-500/40 text-xs text-amber-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>{micError}</span>
                </div>
              )}
            </div>
          </div>

          {/* Pinned Bottom Controls: Banner Đúng/Sai (giống các ải trước) hoặc Micro / Nghe->Gõ */}
          <div className="shrink-0 pt-2.5 mt-1 border-t border-pink-200/70 space-y-2">
            {result === 'pass' ? (
              <div className="p-3 rounded-2xl bg-emerald-50/95 border border-emerald-400/70 flex items-center justify-between gap-2 text-emerald-700 animate-fade-in shadow-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-rose-950">
                      {t('Chính xác! Xuất sắc!', '回答正确！太棒了！')}
                    </p>
                    <p className="text-xs text-emerald-600 font-semibold truncate">
                      {t(`+15 XP • Combo ${combo}`, `+15 XP • 连对 ${combo}`)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleNext}
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold rounded-xl text-xs shadow-md transition active:scale-95 shrink-0"
                >
                  {t('Tiếp theo', '下一题')}
                </button>
              </div>
            ) : result === 'fail' ? (
              <div className="p-3 rounded-2xl bg-rose-50/95 border border-rose-400/70 flex items-center justify-between gap-2 text-rose-800 animate-fade-in shadow-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-rose-950">
                      {t('Chưa chính xác!', '还不太准确！')}
                    </p>
                    <p className="text-[11.5px] text-rose-700 leading-snug">
                      {drillMode === 'dictation'
                        ? `${t('Đáp án:', '答案：')} ${currentItem.targetHanzi} (${currentItem.targetPinyin})`
                        : failReason ||
                          t(
                            'Máy nghe chưa khớp câu mẫu. Bạn có thể đọc lại hoặc bỏ qua.',
                            '语音不太匹配，请重读或下一题。'
                          )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      setResult('idle');
                      setFailReason('');
                      setSpokenText('');
                      setGeminiSpokenTrans(null);
                      setMicError('');
                    }}
                    className="px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition active:scale-95"
                  >
                    {t('Thử lại', '重试')}
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-3 py-2 bg-white hover:bg-pink-50 text-rose-900 font-bold rounded-xl text-xs border border-pink-200 transition active:scale-95"
                  >
                    {t('Tiếp theo', '下一题')}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {drillMode !== 'dictation' ? (
                  isEvaluatingQa ? (
                    <div className="w-full py-3 rounded-2xl bg-pink-100/90 border border-pink-200 text-rose-700 font-bold text-xs flex items-center justify-center gap-2 animate-pulse">
                      <RefreshCw className="w-4 h-4 animate-spin text-rose-500" />
                      {t('Đang kiểm tra ý câu trả lời...', '正在评估回答是否切题...')}
                    </div>
                  ) : (
                    <button
                      onClick={handleStartMic}
                      aria-label={t('Micro thu âm', '麦克风录音')}
                      title={isListening ? t('Đang nghe... Bấm để dừng', '正在聆听...点击停止') : t('Bấm Micro để nói', '按麦克风说话')}
                      className={`w-full py-3 rounded-2xl flex items-center justify-center shadow-lg transition active:scale-95 ${
                        isListening
                          ? 'bg-rose-600 text-white animate-pulse ring-4 ring-rose-500/30'
                          : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                      }`}
                    >
                      <Mic className="w-6 h-6" />
                    </button>
                  )
                ) : (
                  <div className="flex gap-2">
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
                      placeholder={t('Bật bàn phím TQ gõ Pinyin...', '切换中文输入法打字...')}
                      className="flex-1 min-w-0 px-3 py-2.5 rounded-2xl bg-pink-50/85 border border-pink-200/90 focus:border-amber-400 focus:outline-none text-sm font-chinese text-rose-950"
                    />
                    <button
                      onClick={handleCheckDictation}
                      disabled={!typedText.trim()}
                      className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 disabled:opacity-40 text-white font-extrabold text-xs active:scale-95 transition shrink-0"
                    >
                      {t('Kiểm tra', '检查')}
                    </button>
                  </div>
                )}

                <button
                  onClick={handleNext}
                  className="w-full py-2.5 rounded-2xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-rose-900 font-bold text-xs flex items-center justify-center transition active:scale-95"
                >
                  {t('Tiếp theo', '下一题')}
                </button>
              </>
            )}
          </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
