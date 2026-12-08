import React, { useState, useEffect } from 'react';
import { VocabWord } from '../data/hsk1';
import { Volume2, CheckCircle2, XCircle, RotateCcw, Trophy, Sparkles } from 'lucide-react';
import { speakChinese } from '../utils/speech';
import { soundFx } from '../utils/soundFx';
import confetti from 'canvas-confetti';

interface QuizViewProps {
  vocabList: VocabWord[];
  onScoreEarned: (points: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ vocabList, onScoreEarned }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<VocabWord[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentWord = vocabList[currentIndex];

  // Generate 4 randomized options for current question
  useEffect(() => {
    if (!currentWord) return;

    const incorrect = vocabList
      .filter((w) => w.id !== currentWord.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    const pool = [...incorrect, currentWord].sort(() => 0.5 - Math.random());
    setOptions(pool);
    setSelectedOptionId(null);
    setIsAnswered(false);
  }, [currentIndex, vocabList]);

  const handleSelect = (optionId: number) => {
    if (isAnswered) return;

    setSelectedOptionId(optionId);
    setIsAnswered(true);

    if (optionId === currentWord.id) {
      setScore((prev) => prev + 10);
      onScoreEarned(10);
      soundFx.playSuccess();
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 }
      });
      speakChinese(currentWord.hanzi);
    } else {
      soundFx.playWrong();
    }
  };

  const handleNext = () => {
    if (currentIndex < vocabList.length - 1 && currentIndex < 9) {
      // 10 questions per quiz session
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      soundFx.playLevelUp();
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 }
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white/88 backdrop-blur-md rounded-3xl border border-pink-200 text-center shadow-xl shadow-pink-200/40">
        <div className="w-20 h-20 bg-pink-100 border-2 border-pink-300 rounded-full flex items-center justify-center mb-4">
          <Trophy className="w-10 h-10 text-rose-500 animate-bounce" />
        </div>
        <h2 className="text-2xl font-bold text-rose-950">Xuất Sắc!</h2>
        <p className="text-sm text-rose-700 mt-1">Bạn đã hoàn thành phiên luyện tập hôm nay.</p>
        <div className="my-5 p-4 bg-pink-50 rounded-2xl border border-pink-200 w-full max-w-xs">
          <span className="text-xs text-rose-500">Điểm số đạt được:</span>
          <p className="text-4xl font-extrabold text-rose-500 mt-1">+{score} XP</p>
        </div>
        <button
          onClick={handleRestart}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold rounded-2xl text-sm shadow-md transition active:scale-95"
        >
          <RotateCcw className="w-4 h-4" />
          Luyện tập lại
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-3xl p-5 shadow-xl shadow-pink-200/40 w-full max-w-sm mx-auto">
      {/* Progress header */}
      <div className="w-full flex items-center justify-between text-xs text-rose-500 font-semibold mb-4">
        <span>Câu hỏi {currentIndex + 1}/10</span>
        <span className="text-rose-600 font-bold flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> +{score} XP
        </span>
      </div>

      {/* Target Question */}
      <div className="w-full bg-pink-50/90 rounded-2xl p-5 border border-pink-200 text-center mb-5">
        <p className="text-xs text-rose-500 mb-1">Chữ Hán này có nghĩa là gì?</p>
        <div className="flex items-center justify-center gap-3">
          <h1 className="text-5xl font-chinese font-bold text-rose-950 tracking-wider">
            {currentWord.hanzi}
          </h1>
          <button
            onClick={() => speakChinese(currentWord.hanzi)}
            className="p-2 rounded-full bg-pink-100 text-rose-500 hover:bg-pink-200"
            title="Nghe âm"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
        <p className="text-base text-rose-500 font-mono font-semibold mt-1">
          {currentWord.pinyin}
        </p>
      </div>

      {/* Options List */}
      <div className="w-full space-y-2.5">
        {options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const isCorrect = option.id === currentWord.id;

          let btnClass = 'bg-white/90 border-pink-200 text-rose-950 hover:bg-pink-50';

          if (isAnswered) {
            if (isCorrect) {
              btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
            } else if (isSelected && !isCorrect) {
              btnClass = 'bg-rose-100 border-rose-400 text-rose-800';
            }
          }

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={isAnswered}
              className={`w-full p-3.5 rounded-2xl border text-left text-sm transition-all duration-200 flex items-center justify-between active:scale-[0.98] ${btnClass}`}
            >
              <div>
                <span className="font-semibold block">{option.meaning}</span>
                <span className="text-[11px] text-rose-500">Hán Việt: {option.hanViet}</span>
              </div>

              {isAnswered && isCorrect && (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              )}
              {isAnswered && isSelected && !isCorrect && (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Next Question Button */}
      {isAnswered && (
        <button
          onClick={handleNext}
          className="mt-5 w-full py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold rounded-2xl text-sm shadow-md transition active:scale-95 animate-fade-in"
        >
          Câu tiếp theo →
        </button>
      )}
    </div>
  );
};
