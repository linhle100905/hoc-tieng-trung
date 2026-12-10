import React, { useState, useEffect, useRef } from 'react';
import { LearningLevel, DialogueTurn } from '../data/conversations';
import {
  Volume2,
  Mic,
  ArrowLeft,
  Sparkles,
  Trophy,
  Play,
  RotateCcw,
  CheckCircle2,
  UserCheck,
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported,
  evaluateChineseSpeech,
  SpeechSpeed
} from '../utils/speech';
import { SpeedMenuButton } from './SpeedMenuButton';
import { LiveMicMeter, PronunciationCoachBox } from './PronunciationCoachBox';
import { TappableHanziText } from './TappableHanziText';
import { evaluateQaReply, translateChineseLocally, TranslatedChineseResult } from '../utils/chineseTranslate';
import { soundFx } from '../utils/soundFx';
import { useLanguage } from '../utils/i18n';
import confetti from 'canvas-confetti';

interface DialogueViewProps {
  level: LearningLevel;
  onBack: () => void;
  onLevelCompleted: (levelNumber: number, xp: number) => void;
}

export const DialogueView: React.FC<DialogueViewProps> = ({
  level,
  onBack,
  onLevelCompleted
}) => {
  const { t } = useLanguage();
  const [activeTurnIndex, setActiveTurnIndex] = useState(0);
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [isRolePlayMode, setIsRolePlayMode] = useState(true);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [spokenTranslation, setSpokenTranslation] = useState<TranslatedChineseResult | null>(null);
  const [micLevel, setMicLevel] = useState(0);
  const [micFailed, setMicFailed] = useState(false);
  const [micFeedback, setMicFeedback] = useState('');
  const [completedTurns, setCompletedTurns] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [hidePinyin, setHidePinyin] = useState<boolean>(() => {
    return localStorage.getItem('hide_pinyin_mode') === '1';
  });
  const [speed, setSpeed] = useState<SpeechSpeed>(0.7);
  const recognizerRef = useRef<ChineseSpeechRecognizer | null>(null);

  const toggleHidePinyin = () => {
    const next = !hidePinyin;
    setHidePinyin(next);
    localStorage.setItem('hide_pinyin_mode', next ? '1' : '0');
  };

  const turns = level.dialogue;
  const currentTurn: DialogueTurn = turns[activeTurnIndex];
  const isUserTurn = currentTurn?.speaker === 'B';

  useEffect(() => {
    recognizerRef.current?.stop();
    recognizerRef.current = null;
    setIsListeningMic(false);
    setMicLevel(0);
    setMicFailed(false);
    setSpokenTranscript('');
    setSpokenTranslation(null);
    setMicFeedback('');
    return () => {
      recognizerRef.current?.stop();
    };
  }, [activeTurnIndex]);

  const handlePlaySentence = async (text: string) => {
    await speakChinese(text, speed);
  };

  // Play full dialogue from top to bottom
  const handlePlayAll = async () => {
    setIsPlayingFull(true);
    for (let i = 0; i < turns.length; i++) {
      setActiveTurnIndex(i);
      await speakChinese(turns[i].hanzi, speed);
      await new Promise((r) => setTimeout(r, 600));
    }
    setIsPlayingFull(false);
  };

  // Start Mic for User's Turn
  const handleStartSpeakingTurn = () => {
    if (isListeningMic) {
      recognizerRef.current?.stop();
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setMicFeedback('Trình duyệt này chưa hỗ trợ Micro nhận diện giọng nói. Hãy bấm "Bỏ qua →" để học tiếp.');
      return;
    }

    setMicFeedback('');
    setMicFailed(false);
    setIsListeningMic(true);
    setSpokenTranscript('');
    setSpokenTranslation(null);

    const recognizer = new ChineseSpeechRecognizer(
      (transcript, isFinal) => {
        setSpokenTranscript(transcript);
        if (isFinal) {
          setIsListeningMic(false);
          setMicLevel(0);
          checkSpeech(transcript);
        }
      },
      (error) => {
        setIsListeningMic(false);
        setMicLevel(0);
        setMicFeedback(error);
      },
      () => {
        setIsListeningMic(false);
        setMicLevel(0);
      },
      currentTurn?.hanzi,
      { onLevelChange: setMicLevel }
    );

    recognizerRef.current = recognizer;
    recognizer.start();
  };

  const checkSpeech = async (spoken: string) => {
    const localTrans = translateChineseLocally(spoken);
    setSpokenTranslation(localTrans);

    let isMatch = evaluateChineseSpeech(spoken, currentTurn.hanzi);
    let customFailReason = '';

    // In communicative dialogue, if user replies naturally to Partner A instead of verbatim script, accept if valid
    if (!isMatch && activeTurnIndex > 0) {
      const prevTurn = turns[activeTurnIndex - 1];
      if (prevTurn && prevTurn.speaker === 'A') {
        const qaRes = await evaluateQaReply(
          spoken,
          prevTurn.hanzi,
          prevTurn.vietnamese,
          currentTurn.hanzi,
          currentTurn.vietnamese
        );
        setSpokenTranslation({
          pinyin: qaRes.pinyin || localTrans.pinyin,
          vietnamese: qaRes.vietnamese || localTrans.vietnamese,
          source: qaRes.source
        });
        isMatch = qaRes.isValid;
        customFailReason = qaRes.reasonVi;
      }
    }

    if (isMatch) {
      soundFx.playSuccess();
      setMicFailed(false);
      setMicFeedback('');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      const newCompleted = [...completedTurns, currentTurn.id];
      setCompletedTurns(newCompleted);

      // Move to next turn
      if (activeTurnIndex < turns.length - 1) {
        setTimeout(() => {
          const nextIndex = activeTurnIndex + 1;
          setActiveTurnIndex(nextIndex);
          // If next is partner, auto speak it!
          if (turns[nextIndex].speaker === 'A') {
            speakChinese(turns[nextIndex].hanzi, 0.9);
          }
        }, 900);
      } else {
        finishLevel();
      }
    } else {
      soundFx.playWrong();
      setMicFailed(true);
      setMicFeedback(
        customFailReason ||
          'Máy nghe chưa khớp hoặc chưa sát câu hỏi giao tiếp. Bạn hãy nói lại rõ hơn hoặc bấm "Tiếp theo"!'
      );
    }
  };

  const finishLevel = () => {
    soundFx.playLevelUp();
    setIsFinished(true);
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
    onLevelCompleted(level.levelNumber, level.xpReward);
  };

  const handleSkipOrNext = () => {
    if (activeTurnIndex < turns.length - 1) {
      const nextIndex = activeTurnIndex + 1;
      setActiveTurnIndex(nextIndex);
      if (turns[nextIndex].speaker === 'A') {
        speakChinese(turns[nextIndex].hanzi, 0.9);
      }
    } else {
      finishLevel();
    }
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-white/82 rounded-3xl border border-pink-200/90 text-center shadow-2xl my-auto animate-fade-in">
        <div className="w-20 h-20 bg-amber-500/20 border-2 border-amber-500/40 rounded-full flex items-center justify-center mb-4">
          <Trophy className="w-10 h-10 text-amber-600 animate-bounce" />
        </div>
        <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
          {t(`Ải ${level.levelNumber} Hoàn Thành!`, `第 ${level.levelNumber} 关已完成！`)}
        </span>
        <h2 className="text-2xl font-bold text-rose-950 mt-1">{level.title}</h2>
        <p className="text-xs text-rose-800 mt-1">
          {t('Bạn đã hoàn thành toàn bộ đoạn hội thoại giao tiếp này!', '你已完成全部情景对话演练！')}
        </p>

        <div className="my-5 p-4 bg-white/85 rounded-2xl border border-pink-200/90 w-full max-w-xs">
          <span className="text-xs text-rose-600">{t('Phần thưởng mở khóa:', '通关奖励：')}</span>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">+{level.xpReward} XP</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">
            🔓 {t('Đã mở khóa ải tiếp theo trên lộ trình!', '已解锁下一关！')}
          </p>
        </div>

        <button
          onClick={onBack}
          className="w-full max-w-xs py-3.5 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-red-500 hover:to-amber-400 text-white font-bold rounded-2xl text-sm shadow-xl shadow-red-500/25 transition active:scale-95"
        >
          {t('Trở về Lộ trình bài học', '返回学习路线')}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Top Bar for Dialogue (Glass White Card) */}
      <div className="flex items-center justify-between gap-2 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl px-3 py-2.5 shadow-sm">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-pink-50 border border-pink-200 hover:bg-pink-100 text-rose-700 transition active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="text-center min-w-0">
          <h3 className="text-[13px] font-bold text-rose-950 flex items-center gap-1 justify-center truncate">
            <span>{level.icon}</span> {t(`Ải ${level.levelNumber}`, `第${level.levelNumber}关`)}: {level.title}
          </h3>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <SpeedMenuButton speed={speed} onChange={setSpeed} size="xs" />

          <button
            type="button"
            onClick={toggleHidePinyin}
            className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap transition border ${
              hidePinyin
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-pink-50 hover:bg-pink-100 text-rose-700 border-pink-200'
            }`}
            title={t('Ẩn Pinyin để tập đọc Chữ Hán', '隐藏拼音练习朗读汉字')}
          >
            {hidePinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hidePinyin ? t('Hiện', '显示') : 'Pinyin'}</span>
          </button>

          <button
            onClick={handlePlayAll}
            disabled={isPlayingFull}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-pink-100 hover:bg-pink-200 text-rose-700 border border-pink-300 rounded-xl text-[11px] font-bold whitespace-nowrap transition shrink-0"
            title={t('Nghe toàn bộ bài', '连播全段对话')}
          >
            <Play className="w-3.5 h-3.5 fill-rose-500 text-rose-500 shrink-0" />
            <span>{t('Nghe hết', '全篇播放')}</span>
          </button>
        </div>
      </div>

      {/* Chat Messages Timeline */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {turns.map((turn, index) => {
          const isA = turn.speaker === 'A';
          const isActive = index === activeTurnIndex;
          const isCompleted = completedTurns.includes(turn.id);

          return (
            <div
              key={turn.id}
              onClick={() => {
                setActiveTurnIndex(index);
                handlePlaySentence(turn.hanzi);
              }}
              className={`flex items-start gap-2.5 cursor-pointer transition-all ${
                isA ? 'flex-row' : 'flex-row-reverse'
              } ${isActive ? 'scale-[1.02]' : 'opacity-85'}`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0 shadow-md ${
                  isA ? 'bg-white/85 border border-pink-200/90' : 'bg-rose-400/30 border border-red-500'
                }`}
              >
                {turn.avatar}
              </div>

              {/* Chat Bubble */}
              <div
                className={`max-w-[80%] p-3.5 rounded-2xl relative shadow-md backdrop-blur-md ${
                  isA
                    ? 'bg-white/90 text-rose-950 rounded-tl-sm border border-pink-200'
                    : 'bg-pink-100/92 text-rose-950 rounded-tr-sm border border-pink-300'
                } ${isActive ? 'ring-2 ring-rose-400 shadow-pink-300/50' : ''}`}
              >
                {/* Speaker name */}
                <div className="flex items-center justify-between text-xs text-rose-600 mb-1">
                  <span className="font-bold text-rose-600">{turn.speakerName}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlaySentence(turn.hanzi);
                    }}
                    className="p-1 text-rose-500 hover:text-rose-700"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Hanzi */}
                <p className="text-xl font-chinese font-bold tracking-wide text-rose-950">
                  {turn.hanzi}
                </p>

                {/* Pinyin */}
                {!hidePinyin && (
                  <p className="text-sm font-mono font-semibold text-rose-500 mt-0.5">
                    {turn.pinyin}
                  </p>
                )}

                {/* Sino-Vietnamese & Meaning */}
                <div className="mt-2 pt-1.5 border-t border-pink-200/80 text-xs leading-snug">
                  <p className="text-rose-700">Hán Việt: {turn.hanViet}</p>
                  <p className="font-bold text-rose-950 mt-0.5 text-sm">{turn.vietnamese}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Controller at the bottom */}
      <div className="bg-white/82 backdrop-blur border-t border-pink-200/80 p-3 rounded-2xl">
        {isUserTurn ? (
          /* User's Turn to Speak into Mic */
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" /> {t('Đến lượt bạn nói câu này!', '轮到你开口说这句啦！')}
            </span>
            <p className="text-xs text-rose-800 mb-2 truncate max-w-xs font-chinese">
              "{currentTurn.hanzi}" {!hidePinyin && `(${currentTurn.pinyin})`}
            </p>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleStartSpeakingTurn}
                aria-label={t('Micro thu âm', '麦克风录音')}
                title={isListeningMic ? t('Đang nghe... Bấm để dừng', '正在聆听...点击停止') : t('Bấm Micro để nói', '按麦克风说话')}
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition active:scale-95 ${
                  isListeningMic
                    ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-500/40'
                    : 'bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:scale-105'
                }`}
              >
                <Mic className="w-5 h-5" />
              </button>

              <button
                onClick={() => {
                  recognizerRef.current?.stop();
                  handleSkipOrNext();
                }}
                className="px-4 py-2.5 text-xs font-bold text-rose-800 hover:text-rose-950 rounded-xl bg-white/85 border border-pink-200/90 whitespace-nowrap shrink-0"
              >
                {t('Tiếp theo', '下一句')}
              </button>
            </div>

            {isListeningMic && (
              <div className="mt-2 flex justify-center">
                <LiveMicMeter level={micLevel} />
              </div>
            )}

            {spokenTranscript && (() => {
              const trans = spokenTranslation || translateChineseLocally(spokenTranscript);
              return (
                <div className="mt-2 px-3 py-2 rounded-xl bg-pink-50/90 border border-pink-200 text-center space-y-0.5 w-full">
                  <span className="text-[11px] text-rose-600 block">
                    {t('Máy nghe được:', '识别到：')}
                  </span>
                  <div className="text-sm font-bold font-chinese text-rose-950">
                    <TappableHanziText text={spokenTranscript} speed={speed} />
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

            {micFeedback && (
              <div className="mt-2 p-2.5 rounded-xl bg-amber-50/90 border border-amber-500/40 text-amber-800 text-xs flex items-start gap-1.5 text-left w-full">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>{micFeedback}</span>
              </div>
            )}

            <div className="mt-2 w-full">
              <PronunciationCoachBox
                targetHanzi={currentTurn.hanzi}
                targetPinyin={currentTurn.pinyin}
                spokenText={spokenTranscript}
                hasFailed={micFailed}
                canRevealTarget={!hidePinyin || micFailed}
                speed={speed}
              />
            </div>
          </div>
        ) : (
          /* Partner's Turn (Listen & Proceed) */
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePlaySentence(currentTurn.hanzi)}
                className="p-2 rounded-xl bg-white/85 text-rose-900 hover:text-rose-950"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <span className="text-xs text-rose-800">{t('Nghe bạn học đối thoại', '听对方说话')}</span>
            </div>

            <button
              onClick={handleSkipOrNext}
              className="px-4 py-2 bg-white/85 hover:bg-pink-100/90 text-rose-950 rounded-xl text-xs font-bold"
            >
              {t('Tiếp theo', '下一句')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
