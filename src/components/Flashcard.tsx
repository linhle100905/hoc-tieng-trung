import React, { useState } from 'react';
import { Volume2, Rotate3D, Check, X, Sparkles, BookOpen, Lightbulb, Eye, EyeOff } from 'lucide-react';
import { VocabWord } from '../data/hsk1';
import { speakChinese } from '../utils/speech';
import { useLanguage } from '../utils/i18n';
import { getWordPos, getPosLabel, getPosTip } from '../utils/posTagger';
import { TappableHanziText } from './TappableHanziText';

interface FlashcardProps {
  word: VocabWord;
  onMastered: (id: number) => void;
  onNeedReview: (id: number) => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({ word, onMastered, onNeedReview }) => {
  const { lang, t } = useLanguage();
  const pos = getWordPos(word.hanzi, word.category);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [hidePinyin, setHidePinyin] = useState<boolean>(() => {
    return localStorage.getItem('hide_pinyin_mode') === '1';
  });

  const toggleHidePinyin = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !hidePinyin;
    setHidePinyin(next);
    localStorage.setItem('hide_pinyin_mode', next ? '1' : '0');
  };

  const handleAudio = async (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    setIsPlayingAudio(true);
    await speakChinese(text);
    setIsPlayingAudio(false);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="w-full max-w-sm mx-auto h-full min-h-0 flex flex-col perspective-1000">
      <div
        onClick={handleFlip}
        className={`relative flex-1 min-h-0 w-full rounded-3xl p-4 transition-colors duration-300 cursor-pointer shadow-xl shadow-pink-200/50 backdrop-blur-md border overflow-hidden ${
          isFlipped
            ? 'bg-white/88 border-pink-300'
            : 'bg-white/85 border-pink-200/90'
        } flex flex-col`}
      >
        {/* Pinned Top Badges */}
        <div className="shrink-0 flex items-center justify-between gap-2 pb-2">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-normal bg-pink-100 text-rose-600 border border-pink-200 px-2.5 py-0.5 rounded-full truncate whitespace-nowrap">
              {pos && word.category.toLowerCase() === pos.labelVi.toLowerCase()
                ? word.level
                : `${word.level} • ${word.category}`}
            </span>
            {pos && (
              <span
                className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${pos.badgeClass}`}
                title={getPosTip(pos, lang)}
              >
                {getPosLabel(pos, lang)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleHidePinyin}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[11px] font-bold whitespace-nowrap transition active:scale-95 ${
                hidePinyin
                  ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                  : 'bg-pink-50 text-rose-600 border-pink-200 hover:bg-pink-100'
              }`}
              title={t('Ẩn/Hiện Pinyin để tự đọc Chữ Hán', '隐藏/显示拼音以独立认读汉字')}
            >
              {hidePinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{hidePinyin ? t('Hiện Pinyin', '显示拼音') : t('Ẩn Pinyin', '隐藏拼音')}</span>
            </button>

            <button
              onClick={(e) => handleAudio(e, word.hanzi)}
              disabled={isPlayingAudio}
              className="p-2.5 rounded-full bg-pink-100 hover:bg-pink-200 text-rose-500 border border-pink-200 transition active:scale-95 shrink-0"
              title={t('Nghe phát âm', '听发音')}
            >
              <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'animate-bounce text-rose-600' : ''}`} />
            </button>
          </div>
        </div>

        {/* Scrollable Card Main Body (Chỉ trượt bên trong khung thẻ) */}
        <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll flex flex-col pr-0.5">
          {!isFlipped ? (
            /* FRONT SIDE */
            <div className="my-auto flex flex-col items-center justify-center py-2 text-center">
              <h1 className="text-6xl font-chinese font-bold text-rose-950 tracking-widest leading-none">
                <TappableHanziText text={word.hanzi} stopPropagation />
              </h1>

              {!hidePinyin ? (
                <>
                  <p className="text-2xl font-bold text-rose-500 mt-2 font-mono">
                    {word.pinyin}
                  </p>

                  <div className="mt-2.5 inline-flex items-center gap-1.5 bg-pink-50 border border-pink-200 px-3 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                    <span className="text-xs font-semibold text-rose-700">
                      {t('Hán Việt:', '汉越音：')} <strong className="text-rose-950 uppercase">{word.hanViet}</strong>
                    </span>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-xs font-semibold text-rose-600 bg-pink-50 border border-pink-200 px-3 py-1 rounded-full">
                  👁️ {t('Nhìn Chữ Hán & tự đọc trước khi bấm loa', '只看汉字先自读，再点喇叭核对')}
                </p>
              )}

              <p className="text-xs text-rose-400 mt-3.5 flex items-center gap-1.5">
                <Rotate3D className="w-3.5 h-3.5 text-rose-400" />
                {t('Chạm vào thẻ để xem nghĩa & ví dụ', '点击卡片查看词义与例句')}
              </p>
            </div>
          ) : (
            /* BACK SIDE */
            <div className="my-auto flex flex-col justify-center py-1 text-left space-y-2.5">
              <div>
                <span className="text-xs text-rose-400 uppercase font-semibold">
                  {t('Nghĩa tiếng Việt', '越南语释义')}
                </span>
                <h3 className="text-xl font-bold text-rose-600 mt-0.5 leading-snug">{word.meaning}</h3>
                {pos && (
                  <p className="text-[11px] text-rose-700/85 mt-1 leading-snug">
                    📌 {getPosTip(pos, lang)}
                  </p>
                )}
              </div>

              {word.radical && (
                <div className="bg-pink-50/90 p-2.5 rounded-xl border border-pink-200/80">
                  <span className="text-xs text-rose-500 flex items-center gap-1 font-semibold">
                    <BookOpen className="w-3 h-3 text-rose-500" /> {t('Bộ thủ', '部首')}
                  </span>
                  <p className="text-xs text-rose-900 mt-0.5">{word.radical}</p>
                </div>
              )}

              {word.tips && (
                <div className="bg-rose-50/90 p-2.5 rounded-xl border border-pink-200">
                  <span className="text-xs text-rose-600 flex items-center gap-1 font-semibold">
                    <Lightbulb className="w-3 h-3 text-rose-500" /> {t('Mẹo ghi nhớ', '记忆技巧')}
                  </span>
                  <p className="text-xs text-rose-900 mt-0.5 leading-relaxed">{word.tips}</p>
                </div>
              )}

              {word.exampleHanzi && (
                <div className="bg-pink-50/90 p-3 rounded-xl border border-pink-200 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-rose-400">{t('Ví dụ minh họa:', '例句：')}</p>
                    <p className="text-sm font-chinese font-semibold text-rose-950 mt-0.5">
                      <TappableHanziText text={word.exampleHanzi} stopPropagation />
                    </p>
                    {!hidePinyin && (
                      <p className="text-xs font-mono text-rose-500">{word.examplePinyin}</p>
                    )}
                    <p className="text-xs text-rose-800 mt-0.5">{word.exampleMeaning}</p>
                  </div>
                  <button
                    onClick={(e) => handleAudio(e, word.exampleHanzi)}
                    className="p-1.5 text-rose-400 hover:text-rose-600 transition shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pinned Bottom Review Action Buttons */}
        <div
          className="shrink-0 grid grid-cols-2 gap-2.5 pt-2.5 mt-1 border-t border-pink-200/80"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onNeedReview(word.id)}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-rose-700 text-xs font-semibold transition active:scale-95"
          >
            <X className="w-4 h-4 text-rose-500" />
            {t('Cần ôn lại', '还需复习')}
          </button>

          <button
            onClick={() => onMastered(word.id)}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-pink-300/40 transition active:scale-95"
          >
            <Check className="w-4 h-4 text-white" />
            {t('Đã thuộc rồi', '已掌握')}
          </button>
        </div>
      </div>
    </div>
  );
};
