import React, { useState } from 'react';
import { VocabWord } from '../data/hsk1';
import { Search, X, ArrowLeft, Volume2, CheckCircle, BookOpen } from 'lucide-react';
import { speakChinese } from '../utils/speech';
import { useLanguage } from '../utils/i18n';
import { getWordPos, getPosLabel } from '../utils/posTagger';

interface VocabDictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  vocabList: VocabWord[];
  masteredIds: number[];
  currentHskLevel: string;
  onSelectWord: (wordIndex: number) => void;
}

export const VocabDictionaryModal: React.FC<VocabDictionaryModalProps> = ({
  isOpen,
  onClose,
  vocabList,
  masteredIds,
  currentHskLevel,
  onSelectWord
}) => {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unmastered' | 'mastered'>('all');

  if (!isOpen) return null;

  const filteredWords = vocabList.filter((word) => {
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      word.hanzi.toLowerCase().includes(q) ||
      word.pinyin.toLowerCase().includes(q) ||
      word.meaning.toLowerCase().includes(q) ||
      word.hanViet.toLowerCase().includes(q);

    const isMastered = masteredIds.includes(word.id);
    if (filterType === 'mastered') return matchSearch && isMastered;
    if (filterType === 'unmastered') return matchSearch && !isMastered;
    return matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-pink-50 flex justify-center animate-fade-in">
      <div className="relative h-full w-full max-w-md overflow-hidden flex flex-col border-x border-pink-200/80 shadow-2xl">
        {/* Shared App Photo Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden bg-pink-50">
          <img
            src="/bg-hinh.jpg"
            alt=""
            className="w-full h-[120%] object-cover object-center -translate-y-[14%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-pink-100/20 via-transparent to-pink-100/25" />
        </div>

        <div className="relative z-10 flex-1 min-h-0 flex flex-col p-3 gap-2 safe-area-header safe-area-bottom">
          {/* Header */}
          <div className="shrink-0 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl px-3 py-2.5 flex items-center justify-between gap-2 shadow-sm">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl bg-pink-50 border border-pink-200 text-rose-600 hover:bg-pink-100 transition active:scale-95 shrink-0"
                aria-label={t('Quay lại thẻ từ', '返回词卡')}
                title={t('Quay lại thẻ từ', '返回词卡')}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="p-1.5 rounded-xl bg-blue-500/20 text-blue-600 shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-rose-950 truncate">
                  {t('Từ điển', '词典')} {currentHskLevel}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-pink-50 text-rose-600 hover:text-rose-950 transition active:scale-95 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search bar */}
          <div className="shrink-0 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl p-2.5 space-y-2 shadow-sm">
          <div className="relative">
            <Search className="w-4 h-4 text-rose-600 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Tìm theo chữ Hán, Pinyin, Hán-Việt, Nghĩa...', '搜索汉字、拼音、汉越音或词义...')}
              className="w-full bg-pink-50/85 border border-pink-200/90 rounded-2xl pl-9 pr-8 py-2 text-xs text-rose-950 placeholder-rose-400 focus:outline-none focus:border-red-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-950 text-xs p-1"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter tabs */}
          <div className="grid grid-cols-3 gap-1.5 text-[11px]">
            <button
              onClick={() => setFilterType('all')}
              className={`px-2 py-1.5 rounded-xl whitespace-nowrap transition text-center ${
                filterType === 'all'
                  ? 'bg-rose-400 text-white font-bold shadow-sm'
                  : 'bg-white/85 text-rose-600 hover:text-rose-950'
              }`}
            >
              {t('Tất cả', '全部')} ({vocabList.length})
            </button>
            <button
              onClick={() => setFilterType('unmastered')}
              className={`px-2 py-1.5 rounded-xl whitespace-nowrap transition text-center ${
                filterType === 'unmastered'
                  ? 'bg-amber-500 text-white font-bold shadow-sm'
                  : 'bg-white/85 text-rose-600 hover:text-rose-950'
              }`}
            >
              {t('Đang học', '学习中')} ({vocabList.length - masteredIds.filter((id) => vocabList.some((w) => w.id === id)).length})
            </button>
            <button
              onClick={() => setFilterType('mastered')}
              className={`px-2 py-1.5 rounded-xl whitespace-nowrap transition text-center ${
                filterType === 'mastered'
                  ? 'bg-emerald-500 text-white font-bold shadow-sm'
                  : 'bg-white/85 text-rose-600 hover:text-rose-950'
              }`}
            >
              {t('Đã thuộc', '已掌握')} ({masteredIds.filter((id) => vocabList.some((w) => w.id === id)).length})
            </button>
          </div>
        </div>

        {/* Word list */}
        <div className="flex-1 overflow-y-auto smooth-scroll p-1 space-y-2">
          {filteredWords.length === 0 ? (
            <div className="text-center py-12 text-rose-400 text-xs">
              {t(`Không tìm thấy từ vựng nào khớp với từ khóa "${searchQuery}"`, `未找到匹配“${searchQuery}”的词汇`)}
            </div>
          ) : (
            filteredWords.map((word) => {
              const originalIndex = vocabList.findIndex((w) => w.id === word.id);
              const isMastered = masteredIds.includes(word.id);
              const pos = getWordPos(word.hanzi, word.category);

              return (
                <div
                  key={word.id}
                  onClick={() => {
                    onSelectWord(originalIndex);
                    onClose();
                  }}
                  className="bg-white/86 backdrop-blur-md hover:bg-white/95 border border-pink-200/90 rounded-2xl p-3 flex items-center justify-between cursor-pointer transition active:scale-[0.99] shadow-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl font-chinese font-bold text-rose-950 min-w-[48px] shrink-0">
                      {word.hanzi}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-mono font-bold text-amber-700">
                          {word.pinyin}
                        </span>
                        {pos && (
                          <span className={`text-[10.5px] font-bold px-1.5 py-0.5 rounded-full border whitespace-nowrap ${pos.badgeClass}`}>
                            {getPosLabel(pos, lang)}
                          </span>
                        )}
                        <span className="text-[11px] bg-white/85 text-rose-600 px-1.5 py-0.5 rounded-md whitespace-nowrap">
                          HV: {word.hanViet}
                        </span>
                        {isMastered && (
                          <span className="flex items-center gap-0.5 text-[11px] text-emerald-600 bg-emerald-50/90 px-1.5 py-0.5 rounded-md border border-emerald-800/40 whitespace-nowrap">
                            <CheckCircle className="w-2.5 h-2.5" /> {t('Đã thuộc', '已掌握')}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-rose-800 mt-0.5 leading-snug">
                        {word.meaning}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(word.hanzi);
                    }}
                    className="p-2 rounded-xl bg-white/85 text-rose-800 hover:text-rose-950 hover:bg-pink-100/90 transition"
                  >
                    <Volume2 className="w-4 h-4 text-rose-600" />
                  </button>
                </div>
              );
            })
          )}
        </div>
        </div>
      </div>
    </div>
  );
};
