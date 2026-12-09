import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { Play, RotateCcw, PenTool, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/soundFx';
import { useLanguage } from '../utils/i18n';
import { getWordPos, getPosLabel } from '../utils/posTagger';

interface HanziWriterProps {
  character: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  onQuizPass?: () => void;
}

export const HanziWriterCard: React.FC<HanziWriterProps> = ({
  character,
  pinyin,
  hanViet,
  meaning,
  onQuizPass
}) => {
  const { lang, t } = useLanguage();
  const pos = getWordPos(character);
  const containerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<any>(null);
  const [mode, setMode] = useState<'view' | 'quiz'>('view');
  const [quizComplete, setQuizComplete] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  // Extract all Chinese characters from string (e.g. "中国" -> ["中", "国"])
  const charList = character.split('').filter((c) => /[\u4e00-\u9fa5]/.test(c));
  const [selectedCharIndex, setSelectedCharIndex] = useState(0);

  // Reset selected char index if word changes
  useEffect(() => {
    setSelectedCharIndex(0);
  }, [character]);

  const activeChar = charList[selectedCharIndex] || charList[0] || character[0] || '你';

  // Initialize or re-create HanziWriter when activeChar changes
  useEffect(() => {
    if (!containerRef.current || !activeChar) return;

    // Clear previous SVG
    containerRef.current.innerHTML = '';
    setQuizComplete(false);
    setMistakes(0);
    setMode('view');

    try {
      writerRef.current = HanziWriter.create(containerRef.current, activeChar, {
        width: 192,
        height: 192,
        padding: 12,
        showOutline: true,
        strokeAnimationSpeed: 1.2,
        delayBetweenStrokes: 180,
        strokeColor: '#e11d48',
        radicalColor: '#f472b6',
        outlineColor: '#fbcfe8',
        drawingColor: '#10b981',
        showHintAfterMisses: 2,
        highlightOnComplete: true,
      });

      // Animate character on first load
      writerRef.current.animateCharacter();
    } catch (e) {
      console.error('Error creating HanziWriter:', e);
    }

    return () => {
      if (writerRef.current) {
        writerRef.current.cancelQuiz?.();
      }
    };
  }, [activeChar]);

  const handleAnimate = () => {
    if (!writerRef.current) return;
    setMode('view');
    setQuizComplete(false);
    writerRef.current.animateCharacter();
  };

  const handleStartQuiz = () => {
    if (!writerRef.current) return;
    setMode('quiz');
    setQuizComplete(false);
    setMistakes(0);

    writerRef.current.quiz({
      onMistake: (_strokeData: any) => {
        setMistakes((prev) => prev + 1);
        soundFx.playWrong();
      },
      onComplete: (summary: any) => {
        setQuizComplete(true);
        soundFx.playSuccess();
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
        onQuizPass?.();
      }
    });
  };

  const handleReset = () => {
    if (!writerRef.current) return;
    if (mode === 'quiz') {
      handleStartQuiz();
    } else {
      handleAnimate();
    }
  };

  return (
    <div className="flex flex-col items-center bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-xl shadow-pink-200/40 w-full max-w-sm mx-auto h-full min-h-0 overflow-hidden">
      {/* Pinned Header Info */}
      <div className="shrink-0 text-center mb-2 w-full">
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          <span className="text-2xl font-bold text-rose-500">{pinyin}</span>
          {pos && (
            <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${pos.badgeClass}`}>
              {getPosLabel(pos, lang)}
            </span>
          )}
          <span className="text-[11px] bg-pink-100 text-rose-700 font-semibold px-2.5 py-0.5 rounded-full border border-pink-200 whitespace-nowrap">
            {t('Hán Việt:', '汉越音：')} {hanViet}
          </span>
        </div>
        <p className="text-sm text-rose-800 mt-0.5 truncate">{meaning}</p>
      </div>

      {/* Scrollable Middle Area (Chọn chữ + Ô tập viết) */}
      <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll w-full flex flex-col items-center">
        <div className="my-auto flex flex-col items-center py-0.5">
          {/* Multi-character selector */}
          {charList.length > 1 && (
            <div className="flex items-center justify-center gap-2 mb-2 bg-pink-50/90 px-3 py-1.5 rounded-2xl border border-pink-200">
              <span className="text-xs text-rose-600 font-medium">{t('Chọn chữ tập viết:', '选择要练习的汉字：')}</span>
              <div className="flex gap-1.5">
                {charList.map((ch, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedCharIndex(idx)}
                    className={`w-8 h-8 rounded-xl text-base font-chinese font-bold transition active:scale-95 flex items-center justify-center ${
                      selectedCharIndex === idx
                        ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm scale-105'
                        : 'bg-white text-rose-700 border border-pink-200 hover:bg-pink-100'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Grid Drawing Canvas Area */}
          <div className="relative p-2 bg-pink-50/90 rounded-2xl border-2 border-pink-200 shadow-inner flex items-center justify-center">
            {/* Mi character grid lines background */}
            <div className="absolute inset-0 pointer-events-none opacity-45">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="#f472b6" strokeDasharray="4" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="#f472b6" strokeDasharray="4" />
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#f472b6" strokeDasharray="4" />
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#f472b6" strokeDasharray="4" />
              </svg>
            </div>

            {/* HanziWriter target element */}
            <div ref={containerRef} className="cursor-crosshair relative z-10" />

            {/* Completion Toast Overlay */}
            {quizComplete && (
              <div className="absolute inset-0 bg-white/92 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center z-20 animate-fade-in p-4 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-2 animate-bounce" />
                <h3 className="text-lg font-bold text-rose-950 font-chinese">
                  {t(`Chữ "${activeChar}" hoàn thành!`, `“${activeChar}” 书写完成！`)}
                </h3>
                <p className="text-xs text-rose-700 mt-1">
                  {mistakes === 0
                    ? t('Tuyệt đỉnh! Viết chuẩn không sai nét nào.', '太棒了！一笔未错，笔顺完美！')
                    : t(`Rất tốt! Bạn sai ${mistakes} nét.`, `不错！共错了 ${mistakes} 笔。`)}
                </p>
                <button
                  onClick={handleStartQuiz}
                  className="mt-3 px-4 py-1.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-xl text-xs font-bold transition active:scale-95"
                >
                  {t('Viết lại', '再写一遍')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pinned Control Buttons */}
      <div className="shrink-0 w-full pt-2">
        <div className="flex items-center gap-2 w-full">
          <button
            onClick={handleAnimate}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-bold transition-all shadow-sm active:scale-95 ${
              mode === 'view'
                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white'
                : 'bg-pink-50 text-rose-600 border border-pink-200 hover:bg-pink-100'
            }`}
          >
            <Play className="w-4 h-4 fill-current" />
            {t('Xem mẫu', '看笔顺')}
          </button>

          <button
            onClick={handleStartQuiz}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-bold transition-all shadow-sm active:scale-95 ${
              mode === 'quiz'
                ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white'
                : 'bg-pink-50 text-rose-600 border border-pink-200 hover:bg-pink-100'
            }`}
          >
            <PenTool className="w-4 h-4" />
            {t('Tập viết', '动手写')}
          </button>

          <button
            onClick={handleReset}
            className="p-2.5 rounded-2xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-rose-600 transition active:scale-95"
            title={t('Vẽ lại', '重播 / 重写')}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Instructions */}
        <p className="text-[11px] text-rose-500 mt-1.5 text-center">
          {mode === 'quiz'
            ? t('👆 Dùng ngón tay vẽ từng nét theo thứ tự bút thuận', '👆 用手指按正确笔顺逐笔书写')
            : t('👀 Quan sát thứ tự các nét bút thuận và hướng vẽ', '👀 观察汉字笔顺动画和笔画走向')}
        </p>
      </div>
    </div>
  );
};
