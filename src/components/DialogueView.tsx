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
  AlertCircle
} from 'lucide-react';
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported,
  evaluateChineseSpeech
} from '../utils/speech';
import { soundFx } from '../utils/soundFx';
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
  const [activeTurnIndex, setActiveTurnIndex] = useState(0);
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [isRolePlayMode, setIsRolePlayMode] = useState(true);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [micFeedback, setMicFeedback] = useState('');
  const [completedTurns, setCompletedTurns] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const recognizerRef = useRef<ChineseSpeechRecognizer | null>(null);

  const turns = level.dialogue;
  const currentTurn: DialogueTurn = turns[activeTurnIndex];
  const isUserTurn = currentTurn?.speaker === 'B';

  useEffect(() => {
    recognizerRef.current?.stop();
    recognizerRef.current = null;
    setIsListeningMic(false);
    setSpokenTranscript('');
    setMicFeedback('');
    return () => {
      recognizerRef.current?.stop();
    };
  }, [activeTurnIndex]);

  const handlePlaySentence = async (text: string) => {
    await speakChinese(text, 0.9);
  };

  // Play full dialogue from top to bottom
  const handlePlayAll = async () => {
    setIsPlayingFull(true);
    for (let i = 0; i < turns.length; i++) {
      setActiveTurnIndex(i);
      await speakChinese(turns[i].hanzi, 0.9);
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
    setIsListeningMic(true);
    setSpokenTranscript('');

    const recognizer = new ChineseSpeechRecognizer(
      (transcript, isFinal) => {
        setSpokenTranscript(transcript);
        if (isFinal) {
          setIsListeningMic(false);
          checkSpeech(transcript);
        }
      },
      (error) => {
        setIsListeningMic(false);
        setMicFeedback(error);
      },
      () => {
        setIsListeningMic(false);
      }
    );

    recognizerRef.current = recognizer;
    recognizer.start();
  };

  const checkSpeech = (spoken: string) => {
    const isMatch = evaluateChineseSpeech(spoken, currentTurn.hanzi);

    if (isMatch) {
      soundFx.playSuccess();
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
      setMicFeedback('Máy nghe chưa khớp câu mẫu. Bạn hãy đọc lại rõ hơn hoặc bấm "Bỏ qua →".');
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
        <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Ải {level.levelNumber} Hoàn Thành!</span>
        <h2 className="text-2xl font-bold text-rose-950 mt-1">{level.title}</h2>
        <p className="text-xs text-rose-800 mt-1">Bạn đã hoàn thành toàn bộ đoạn hội thoại giao tiếp này!</p>

        <div className="my-5 p-4 bg-white/85 rounded-2xl border border-pink-200/90 w-full max-w-xs">
          <span className="text-xs text-rose-600">Phần thưởng mở khóa:</span>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">+{level.xpReward} XP</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">🔓 Đã mở khóa ải tiếp theo trên lộ trình!</p>
        </div>

        <button
          onClick={onBack}
          className="w-full max-w-xs py-3.5 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-red-500 hover:to-amber-400 text-white font-bold rounded-2xl text-sm shadow-xl shadow-red-500/25 transition active:scale-95"
        >
          Trở về Lộ trình bài học
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Top Bar for Dialogue */}
      <div className="flex items-center justify-between pb-3 border-b border-pink-200/80">
        <button
          onClick={onBack}
          className="p-1.5 rounded-xl bg-white/85 hover:bg-pink-100/90 text-rose-800 transition active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="text-center">
          <h3 className="text-xs font-bold text-rose-950 flex items-center gap-1.5 justify-center">
            <span>{level.icon}</span> Ải {level.levelNumber}: {level.title}
          </h3>
          <p className="text-[10px] text-rose-600">Đóng vai giao tiếp thực tế</p>
        </div>

        <button
          onClick={handlePlayAll}
          disabled={isPlayingFull}
          className="flex items-center gap-1 px-2.5 py-1 bg-red-500/20 hover:bg-red-500/30 text-rose-700 border border-red-500/40 rounded-xl text-xs font-medium transition"
          title="Nghe toàn bộ bài"
        >
          <Play className="w-3 h-3 fill-red-400 text-rose-600" />
          <span className="text-[10px]">Nghe hết</span>
        </button>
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
                className={`max-w-[78%] p-3.5 rounded-2xl relative shadow-lg ${
                  isA
                    ? 'bg-white/85 text-rose-950 rounded-tl-sm border border-pink-200/90'
                    : 'bg-gradient-to-br from-red-600/90 to-red-700 text-white rounded-tr-sm border border-red-400/30'
                } ${isActive ? 'ring-2 ring-amber-400 shadow-amber-400/20' : ''}`}
              >
                {/* Speaker name */}
                <div className="flex items-center justify-between text-[10px] text-rose-600 mb-1">
                  <span className={isA ? 'text-slate-400' : 'text-red-200'}>{turn.speakerName}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlaySentence(turn.hanzi);
                    }}
                    className="p-1 hover:text-rose-950"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Hanzi */}
                <p className="text-lg font-chinese font-bold tracking-wide">
                  {turn.hanzi}
                </p>

                {/* Pinyin */}
                <p className="text-xs font-mono text-amber-700 mt-0.5">
                  {turn.pinyin}
                </p>

                {/* Sino-Vietnamese & Meaning */}
                <div className="mt-1.5 pt-1.5 border-t border-white/10 text-[11px] leading-snug">
                  <p className="text-rose-800 opacity-90">Hán Việt: {turn.hanViet}</p>
                  <p className="font-semibold text-rose-950 mt-0.5">{turn.vietnamese}</p>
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
            <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider mb-1 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" /> Đến lượt bạn nói câu này!
            </span>
            <p className="text-xs text-rose-800 mb-2 truncate max-w-xs font-chinese">
              "{currentTurn.hanzi}" ({currentTurn.pinyin})
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handleStartSpeakingTurn}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs shadow-lg transition active:scale-95 ${
                  isListeningMic
                    ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-500/40'
                    : 'bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:scale-105'
                }`}
              >
                <Mic className="w-4 h-4" />
                {isListeningMic ? 'Đang nghe... (Chạm để dừng)' : 'Bấm Micro và đọc'}
              </button>

              <button
                onClick={() => {
                  recognizerRef.current?.stop();
                  handleSkipOrNext();
                }}
                className="px-3 py-2 text-xs text-rose-800 hover:text-rose-950 rounded-xl bg-white/85 border border-pink-200/90"
              >
                Bỏ qua →
              </button>
            </div>

            {spokenTranscript && (
              <p className="text-[11px] text-rose-600 mt-2">
                Máy nghe được: <strong className="text-rose-950 font-chinese">"{spokenTranscript}"</strong>
              </p>
            )}

            {micFeedback && (
              <div className="mt-2 p-2.5 rounded-xl bg-amber-50/90 border border-amber-500/40 text-amber-800 text-[11px] flex items-start gap-1.5 text-left w-full">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>{micFeedback}</span>
              </div>
            )}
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
              <span className="text-xs text-rose-800">Nghe bạn học đối thoại</span>
            </div>

            <button
              onClick={handleSkipOrNext}
              className="px-4 py-2 bg-white/85 hover:bg-pink-100/90 text-rose-950 rounded-xl text-xs font-semibold flex items-center gap-1"
            >
              Tiếp tục →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
