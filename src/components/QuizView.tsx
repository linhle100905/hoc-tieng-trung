import React, { useState, useEffect, useCallback } from 'react';
import { VocabWord } from '../data/hsk1';
import { Volume2, CheckCircle2, XCircle, RotateCcw, Trophy, Sparkles, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { speakChinese } from '../utils/speech';
import { soundFx } from '../utils/soundFx';
import { useLanguage } from '../utils/i18n';
import { getWordPos, getPosLabel } from '../utils/posTagger';
import confetti from 'canvas-confetti';

interface QuizViewProps {
  vocabList: VocabWord[];
  onScoreEarned: (points: number) => void;
}

interface QuizQuestion {
  word: VocabWord;
  options: VocabWord[];
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuizSession(vocabList: VocabWord[], count = 10): QuizQuestion[] {
  if (vocabList.length === 0) return [];
  const chosen = shuffleArray(vocabList).slice(0, Math.min(count, vocabList.length));
  return chosen.map((word) => {
    const distractors = shuffleArray(vocabList.filter((w) => w.id !== word.id)).slice(0, 3);
    return {
      word,
      options: shuffleArray([...distractors, word])
    };
  });
}

export const QuizView: React.FC<QuizViewProps> = ({ vocabList, onScoreEarned }) => {
  const { lang, t } = useLanguage();
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => buildQuizSession(vocabList, 10));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [hidePinyin, setHidePinyin] = useState<boolean>(() => {
    return localStorage.getItem('hide_pinyin_mode') === '1';
  });

  const toggleHidePinyin = () => {
    const next = !hidePinyin;
    setHidePinyin(next);
    localStorage.setItem('hide_pinyin_mode', next ? '1' : '0');
  };

  const resetSession = useCallback(
    (sourceList: VocabWord[]) => {
      setQuestions(buildQuizSession(sourceList, 10));
      setCurrentIndex(0);
      setSelectedOptionId(null);
      setIsChecked(false);
      setScore(0);
      setCorrectCount(0);
      setQuizFinished(false);
    },
    []
  );

  useEffect(() => {
    resetSession(vocabList);
  }, [vocabList, resetSession]);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const handleSelectOption = (optionId: number) => {
    if (isChecked) return;
    setSelectedOptionId(optionId);
  };

  const handleCheckAnswer = () => {
    if (isChecked || selectedOptionId === null || !currentQuestion) return;

    setIsChecked(true);
    const isCorrect = selectedOptionId === currentQuestion.word.id;

    if (isCorrect) {
      setScore((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
      onScoreEarned(10);
      soundFx.playSuccess();
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 }
      });
    } else {
      soundFx.playWrong();
    }
    speakChinese(currentQuestion.word.hanzi);
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsChecked(false);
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
    resetSession(vocabList);
  };

  if (quizFinished) {
    return (
      <div className="flex flex-col items-center bg-white/90 backdrop-blur-md rounded-3xl border border-pink-200 text-center shadow-xl shadow-pink-200/40 w-full max-w-sm mx-auto h-full min-h-0 overflow-y-auto smooth-scroll p-6">
        <div className="my-auto flex flex-col items-center w-full">
          <div className="w-20 h-20 bg-pink-100 border-2 border-pink-300 rounded-full flex items-center justify-center mb-4">
            <Trophy className="w-10 h-10 text-rose-500 animate-bounce" />
          </div>
          <h2 className="text-2xl font-bold text-rose-950">{t('Xuất Sắc!', '太棒了！')}</h2>
          <p className="text-sm text-rose-700 mt-1">
            {t('Bạn trả lời đúng', '本次测验答对')}{' '}
            <strong className="text-rose-900">{correctCount}/{totalQuestions}</strong>{' '}
            {t('câu trong phiên luyện tập này.', '题。')}
          </p>
          <div className="my-5 p-4 bg-pink-50 rounded-2xl border border-pink-200 w-full max-w-xs">
            <span className="text-xs text-rose-500">{t('Điểm số đạt được:', '获得经验值：')}</span>
            <p className="text-4xl font-extrabold text-rose-500 mt-1">+{score} XP</p>
          </div>
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold rounded-2xl text-sm shadow-md transition active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            {t('Luyện tập lại', '再测一次')}
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const { word: currentWord, options } = currentQuestion;
  const isUserCorrect = selectedOptionId === currentWord.id;

  return (
    <div className="flex flex-col bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3 shadow-xl shadow-pink-200/40 w-full max-w-sm mx-auto h-full min-h-0 overflow-hidden">
      {/* Pinned Top: Progress header & Target Question */}
      <div className="shrink-0">
        <div className="w-full flex items-center justify-between text-xs text-rose-500 font-semibold mb-1.5 gap-2">
          <span>
            {t(`Câu hỏi ${currentIndex + 1}/${totalQuestions}`, `第 ${currentIndex + 1}/${totalQuestions} 题`)}
          </span>
          <button
            type="button"
            onClick={toggleHidePinyin}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10.5px] font-bold whitespace-nowrap transition active:scale-95 ${
              hidePinyin
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-pink-50 text-rose-600 border-pink-200 hover:bg-pink-100'
            }`}
            title={t('Ẩn Pinyin để luyện nhìn Chữ Hán', '隐藏拼音练习认读汉字')}
          >
            {hidePinyin ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            <span>{hidePinyin ? t('Hiện Pinyin', '显示拼音') : t('Ẩn Pinyin', '隐藏拼音')}</span>
          </button>
          <span className="text-rose-600 font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> +{score} XP
          </span>
        </div>

        <div className="w-full bg-pink-50/90 rounded-2xl px-3 py-3 border border-pink-200 text-center mb-2">
          <p className="text-[11.5px] text-rose-500 mb-0.5">
            {t('Chữ Hán này có nghĩa là gì?', '这个汉字是什么意思？')}
          </p>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-4xl font-chinese font-bold text-rose-950 tracking-wider leading-tight">
              {currentWord.hanzi}
            </h1>
            <button
              type="button"
              onClick={() => speakChinese(currentWord.hanzi)}
              className="p-2 rounded-full bg-pink-100 text-rose-500 hover:bg-pink-200 transition active:scale-95"
              title="Nghe âm"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-2 mt-1 flex-wrap">
            {(!hidePinyin || isChecked) ? (
              <p className="text-sm text-rose-500 font-mono font-semibold">
                {currentWord.pinyin}
              </p>
            ) : (
              <span className="text-[11px] italic text-rose-400 font-medium">
                {t('Đang ẩn Pinyin', '已隐藏拼音')}
              </span>
            )}
            {(() => {
              const pos = getWordPos(currentWord.hanzi, currentWord.category);
              return pos ? (
                <span className={`inline-block text-[10.5px] font-extrabold px-2 py-0.5 rounded-full border ${pos.badgeClass}`}>
                  {getPosLabel(pos, lang)}
                </span>
              ) : null;
            })()}
          </div>
        </div>
      </div>

      {/* Middle Options List: fills the white card evenly without scrolling */}
      <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll flex flex-col gap-2 py-0.5 pr-0.5">
        <div className="flex-1 min-h-0 flex flex-col gap-2">
          {options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isCorrect = option.id === currentWord.id;

            let btnClass = 'bg-white/95 border-pink-200 text-rose-950 hover:bg-pink-50';

            if (!isChecked) {
              if (isSelected) {
                btnClass =
                  'bg-pink-100/95 border-2 border-rose-400 text-rose-950 shadow-sm ring-1 ring-pink-200/70';
              }
            } else {
              if (isCorrect) {
                btnClass = 'bg-emerald-50 border-2 border-emerald-400 text-emerald-900 font-bold';
              } else if (isSelected && !isCorrect) {
                btnClass = 'bg-rose-100 border-2 border-rose-400 text-rose-900';
              } else {
                btnClass = 'bg-white/60 border-pink-100 text-rose-400 opacity-60';
              }
            }

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(option.id)}
                disabled={isChecked}
                className={`w-full flex-1 min-h-[38px] px-3.5 py-1.5 rounded-2xl border text-left text-sm leading-snug transition-all duration-150 flex items-center justify-between gap-2 active:scale-[0.98] ${btnClass}`}
              >
                <span className="font-semibold block">{option.meaning}</span>

                {!isChecked && isSelected && (
                  <span className="w-5 h-5 rounded-full bg-rose-400 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    ✓
                  </span>
                )}
                {isChecked && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
                {isChecked && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback banner after checking */}
        {isChecked && (
          <div
            className={`shrink-0 w-full px-3 py-2 rounded-2xl border text-xs font-semibold text-center animate-fade-in ${
              isUserCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-rose-50 border-rose-300 text-rose-800'
            }`}
          >
            {isUserCorrect ? (
              <span>🎉 {t('Chính xác! +10 XP', '回答正确！+10 XP')}</span>
            ) : (
              <span>
                {t('Chưa đúng rồi! Đáp án đúng là:', '答错了！正确答案是：')}{' '}
                <strong>{currentWord.meaning}</strong>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Pinned Bottom: Check Answer -> Next Question */}
      <div className="shrink-0 pt-2.5 mt-1 border-t border-pink-200/70">
        {!isChecked ? (
          <button
            type="button"
            onClick={handleCheckAnswer}
            disabled={selectedOptionId === null}
            className={`w-full py-2.5 font-extrabold rounded-2xl text-sm shadow-md transition active:scale-95 ${
              selectedOptionId !== null
                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white'
                : 'bg-pink-100 text-rose-300 border border-pink-200 cursor-not-allowed shadow-none'
            }`}
          >
            {t('Kiểm tra đáp án', '检查答案')}
          </button>
        ) : (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-extrabold rounded-xl text-sm shadow-md transition active:scale-95 animate-fade-in flex items-center justify-center"
            >
              {currentIndex < totalQuestions - 1 ? (
                <>{t('Tiếp theo', '下一题')}</>
              ) : (
                <>{t('Xem kết quả 🏆', '查看结果 🏆')}</>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
