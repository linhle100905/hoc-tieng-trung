import React, { useState, useEffect } from 'react';
import { PINYIN_INITIALS, PINYIN_FINALS, PINYIN_TONES } from '../data/pinyinData';
import { Volume2, Music, Sparkles, Headphones, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { speakChinese } from '../utils/speech';
import { soundFx } from '../utils/soundFx';
import confetti from 'canvas-confetti';

interface ToneQuestion {
  soundTarget: string;
  pinyinDisplay: string;
  correctTone: 1 | 2 | 3 | 4;
  meaning: string;
}

const TONE_QUESTIONS: ToneQuestion[] = [
  { soundTarget: '妈', pinyinDisplay: 'mā', correctTone: 1, meaning: 'Mẹ' },
  { soundTarget: '麻', pinyinDisplay: 'má', correctTone: 2, meaning: 'Vừng, cây gai' },
  { soundTarget: '马', pinyinDisplay: 'mǎ', correctTone: 3, meaning: 'Con ngựa' },
  { soundTarget: '骂', pinyinDisplay: 'mà', correctTone: 4, meaning: 'Mắng mỏ' },
  { soundTarget: '八', pinyinDisplay: 'bā', correctTone: 1, meaning: 'Số 8' },
  { soundTarget: '拔', pinyinDisplay: 'bá', correctTone: 2, meaning: 'Nhổ, rút' },
  { soundTarget: '把', pinyinDisplay: 'bǎ', correctTone: 3, meaning: 'Cái, nắm' },
  { soundTarget: '爸', pinyinDisplay: 'bà', correctTone: 4, meaning: 'Bố, ba' },
  { soundTarget: '他', pinyinDisplay: 'tā', correctTone: 1, meaning: 'Anh ấy' },
  { soundTarget: '塔', pinyinDisplay: 'tǎ', correctTone: 3, meaning: 'Ngọn tháp' },
  { soundTarget: '太', pinyinDisplay: 'tài', correctTone: 4, meaning: 'Quá, cực kỳ' },
  { soundTarget: '大', pinyinDisplay: 'dà', correctTone: 4, meaning: 'To lớn' },
  { soundTarget: '高', pinyinDisplay: 'gāo', correctTone: 1, meaning: 'Cao' },
  { soundTarget: '好', pinyinDisplay: 'hǎo', correctTone: 3, meaning: 'Tốt, đẹp' },
  { soundTarget: '号', pinyinDisplay: 'hào', correctTone: 4, meaning: 'Số, ngày' },
  { soundTarget: '冷', pinyinDisplay: 'lěng', correctTone: 3, meaning: 'Lạnh' },
  { soundTarget: '十', pinyinDisplay: 'shí', correctTone: 2, meaning: 'Số 10' },
  { soundTarget: '四', pinyinDisplay: 'sì', correctTone: 4, meaning: 'Số 4' },
  { soundTarget: '看', pinyinDisplay: 'kàn', correctTone: 4, meaning: 'Nhìn, xem' },
  { soundTarget: '中', pinyinDisplay: 'zhōng', correctTone: 1, meaning: 'Trung' }
];

export const PinyinChartView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'initials' | 'finals' | 'tones' | 'quiz'>('initials');
  const [playingItem, setPlayingItem] = useState<string | null>(null);

  // Tone Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedTone, setSelectedTone] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const currentQ = TONE_QUESTIONS[currentQuestionIndex];

  const handlePlaySound = async (text: string) => {
    setPlayingItem(text);
    await speakChinese(text, 0.8);
    setPlayingItem(null);
  };

  const handleNextQuestion = () => {
    setSelectedTone(null);
    const nextIdx = (currentQuestionIndex + 1) % TONE_QUESTIONS.length;
    setCurrentQuestionIndex(nextIdx);
    speakChinese(TONE_QUESTIONS[nextIdx].soundTarget, 0.8);
  };

  const handleSelectTone = (tone: 1 | 2 | 3 | 4) => {
    if (selectedTone !== null) return;
    setSelectedTone(tone);

    if (tone === currentQ.correctTone) {
      setQuizScore((prev) => prev + 10);
      soundFx.playSuccess();
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    } else {
      soundFx.playWrong();
    }
  };

  return (
    <div className="flex flex-col h-full py-2">
      {/* Title */}
      <div className="text-center mb-3 bg-white/82 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-lg">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
          Nền móng phát âm
        </span>
        <h2 className="text-xl font-bold text-rose-950 mt-1.5 flex items-center justify-center gap-1.5">
          <Music className="w-5 h-5 text-rose-600" /> Bảng Ngữ Âm Pinyin
        </h2>
        <p className="text-xs text-rose-600 mt-0.5">Chạm vào bất kỳ âm nào để nghe người bản xứ đọc mẫu</p>
      </div>

      {/* Mode Tabs: 4 Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1 bg-white/85 border border-pink-200/80 rounded-2xl mb-3.5 shadow-sm">
        <button
          onClick={() => setActiveTab('initials')}
          className={`py-2 px-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition active:scale-95 ${
            activeTab === 'initials'
              ? 'bg-rose-400 text-white shadow-md shadow-pink-300/50'
              : 'text-rose-600 hover:text-rose-950'
          }`}
        >
          Thanh mẫu
        </button>

        <button
          onClick={() => setActiveTab('finals')}
          className={`py-2 px-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition active:scale-95 ${
            activeTab === 'finals'
              ? 'bg-rose-400 text-white shadow-md shadow-pink-300/50'
              : 'text-rose-600 hover:text-rose-950'
          }`}
        >
          Vận mẫu
        </button>

        <button
          onClick={() => setActiveTab('tones')}
          className={`py-2 px-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition active:scale-95 ${
            activeTab === 'tones'
              ? 'bg-rose-400 text-white shadow-md shadow-pink-300/50'
              : 'text-rose-600 hover:text-rose-950'
          }`}
        >
          4 Thanh điệu
        </button>

        <button
          onClick={() => {
            setActiveTab('quiz');
            speakChinese(currentQ.soundTarget, 0.8);
          }}
          className={`py-2 px-1 rounded-xl text-[11px] font-bold whitespace-nowrap transition active:scale-95 flex items-center justify-center gap-0.5 ${
            activeTab === 'quiz'
              ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md'
              : 'text-amber-600 hover:text-rose-950'
          }`}
        >
          <Headphones className="w-3 h-3 shrink-0" /> Luyện tai
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {/* 1. INITIALS (THANH MẪU) */}
        {activeTab === 'initials' && (
          <div className="space-y-4">
            {PINYIN_INITIALS.map((group, gIdx) => (
              <div key={gIdx} className="bg-white/82 border border-pink-200/80 rounded-2xl p-3.5">
                <div className="mb-2.5">
                  <h4 className="text-xs font-bold text-amber-700">{group.title}</h4>
                  <p className="text-xs text-rose-600">{group.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {group.items.map((item, idx) => {
                    const isPlaying = playingItem === item.pinyin;
                    return (
                      <div
                        key={idx}
                        onClick={() => handlePlaySound(item.pinyin)}
                        className="bg-white/85 hover:bg-white/85 border border-pink-200/90 rounded-xl p-2.5 cursor-pointer transition active:scale-[0.98] flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-mono font-bold text-rose-600">
                            {item.pinyin}
                          </span>
                          <button className="p-1 rounded-full bg-pink-100/90 text-rose-800">
                            <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-bounce text-rose-600' : ''}`} />
                          </button>
                        </div>
                        <p className="text-xs text-rose-800 mt-1 leading-snug">
                          {item.vietnameseGuide}
                        </p>
                        <div 
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlaySound(item.exampleWord);
                          }}
                          className="mt-1.5 pt-1 border-t border-pink-200/90 flex items-center justify-between text-[11.5px] hover:text-amber-700"
                        >
                          <span className="font-chinese text-amber-800">{item.exampleWord}</span>
                          <span className="text-rose-600">{item.exampleMeaning}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. FINALS (VẬN MẪU) */}
        {activeTab === 'finals' && (
          <div className="space-y-4">
            {PINYIN_FINALS.map((group, gIdx) => (
              <div key={gIdx} className="bg-white/82 border border-pink-200/80 rounded-2xl p-3.5">
                <div className="mb-2.5">
                  <h4 className="text-xs font-bold text-emerald-700">{group.title}</h4>
                  <p className="text-xs text-rose-600">{group.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {group.items.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => handlePlaySound(item.pinyin)}
                      className="bg-white/85 hover:bg-white/85 border border-pink-200/90 rounded-xl p-2.5 cursor-pointer transition active:scale-[0.98] flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-mono font-bold text-emerald-600">
                          {item.pinyin}
                        </span>
                        <button className="p-1 rounded-full bg-pink-100/90 text-rose-800">
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-rose-800 mt-1 leading-snug">
                        {item.vietnameseGuide}
                      </p>
                      <div 
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlaySound(item.exampleWord);
                        }}
                        className="mt-1.5 pt-1 border-t border-pink-200/90 flex items-center justify-between text-[11.5px] hover:text-amber-700"
                      >
                        <span className="font-chinese text-amber-800">{item.exampleWord}</span>
                        <span className="text-rose-600">{item.exampleMeaning}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. TONES (4 THANH ĐIỆU) */}
        {activeTab === 'tones' && (
          <div className="space-y-3">
            {/* Redesigned crystal-clear Frosted White Tone Secret Card */}
            <div className="bg-white/92 backdrop-blur-md border-2 border-pink-200 p-4 rounded-3xl shadow-md shadow-pink-200/45 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-normal text-rose-700 bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
                  💡 Bí quyết thanh điệu
                </span>
                <span className="text-[11px] font-semibold text-rose-500 whitespace-nowrap shrink-0">
                  Chạm thẻ để nghe
                </span>
              </div>

              <p className="text-xs font-medium text-rose-900 leading-relaxed">
                Tiếng Trung có <strong>4 thanh điệu chính</strong>. Cùng một âm <strong className="font-mono text-rose-600">ma</strong>, chỉ cần đổi dấu thanh sẽ thành <strong>4 nghĩa hoàn toàn khác nhau</strong>:
              </p>

              <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                {[
                  { hanzi: '妈', pinyin: 'mā', meaning: 'Mẹ', tone: 'Thanh 1' },
                  { hanzi: '麻', pinyin: 'má', meaning: 'Vừng', tone: 'Thanh 2' },
                  { hanzi: '马', pinyin: 'mǎ', meaning: 'Ngựa', tone: 'Thanh 3' },
                  { hanzi: '骂', pinyin: 'mà', meaning: 'Mắng', tone: 'Thanh 4' }
                ].map((item) => (
                  <button
                    key={item.pinyin}
                    type="button"
                    onClick={() => handlePlaySound(item.hanzi)}
                    className="p-2 rounded-2xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-center transition active:scale-95 flex flex-col items-center"
                  >
                    <span className="text-lg font-chinese font-bold text-rose-950 leading-none">
                      {item.hanzi}
                    </span>
                    <span className="text-sm font-mono font-extrabold text-rose-500 mt-1">
                      {item.pinyin}
                    </span>
                    <span className="text-xs font-semibold text-rose-800 mt-0.5">{item.meaning}</span>
                  </button>
                ))}
              </div>
            </div>

            {PINYIN_TONES.map((tone) => (
              <div
                key={tone.toneNumber}
                onClick={() => handlePlaySound((tone as any).soundHanzi || tone.example)}
                className="bg-white/82 border border-pink-200/80 hover:border-pink-200/90 rounded-2xl p-4 cursor-pointer transition active:scale-[0.98]"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-rose-400/20 border border-red-500/40 text-rose-600 flex items-center justify-center font-bold font-mono text-xl">
                      {tone.mark}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-rose-950 leading-tight">{tone.name}</h4>
                      <p className="text-[11px] text-rose-600 font-mono mt-0.5 leading-snug">
                        Nét: {tone.symbol} • Cao độ: {tone.pitch}
                      </p>
                    </div>
                  </div>
                  <button className="p-2 rounded-full bg-white/85 text-rose-800 hover:text-rose-950">
                    <Volume2 className="w-4 h-4 text-rose-600" />
                  </button>
                </div>

                <p className="text-xs text-rose-800 leading-relaxed bg-pink-50/85 p-2.5 rounded-xl border border-pink-200/80">
                  {tone.guide}
                </p>

                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="text-rose-600">Ví dụ minh họa:</span>
                  <span className="font-bold text-amber-700 font-chinese">{tone.example}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. TONE QUIZ (LUYỆN TAI NGHE PHÂN BIỆT 4 THANH ĐIỆU) */}
        {activeTab === 'quiz' && (
          <div className="bg-white/82 border border-pink-200/80 rounded-3xl p-5 text-center shadow-xl space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-600 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                Câu {currentQuestionIndex + 1}/{TONE_QUESTIONS.length}
              </span>
              <span className="text-xs font-bold text-emerald-600">
                Điểm: +{quizScore} XP
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-rose-950">Bạn đang nghe thanh điệu số mấy?</h3>
              <p className="text-xs text-rose-600 mt-1">Lắng nghe thật kỹ cao độ và hướng đi của âm thanh</p>
            </div>

            {/* Big Audio Play Button */}
            <div className="py-2">
              <button
                onClick={() => speakChinese(currentQ.soundTarget, 0.8)}
                className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-400 to-rose-400 hover:from-red-500 hover:to-amber-400 text-white shadow-xl shadow-red-600/30 flex items-center justify-center mx-auto transition active:scale-95"
              >
                <Volume2 className="w-10 h-10 animate-pulse" />
              </button>
              <p className="text-xs text-rose-600 mt-2">Chạm vào loa để nghe lại âm thanh</p>
            </div>

            {/* 4 Tone Buttons */}
            <div className="grid grid-cols-2 gap-2.5 text-left">
              {[
                { num: 1, name: 'Thanh 1 (—)', desc: 'Cao & phẳng (55)' },
                { num: 2, name: 'Thanh 2 (／)', desc: 'Đi lên cao (35)' },
                { num: 3, name: 'Thanh 3 (∨)', desc: 'Trầm & lượn sóng (214)' },
                { num: 4, name: 'Thanh 4 (＼)', desc: 'Rơi dứt khoát (51)' }
              ].map((btn) => {
                const isSelected = selectedTone === btn.num;
                const isCorrect = currentQ.correctTone === btn.num;

                let btnStyle = 'bg-white/90 border-pink-200 text-rose-900 hover:bg-pink-50';
                if (selectedTone !== null) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-100 border-rose-400 text-rose-800';
                  } else {
                    btnStyle = 'opacity-45 bg-pink-50 border-pink-200 text-rose-400';
                  }
                }

                return (
                  <button
                    key={btn.num}
                    onClick={() => handleSelectTone(btn.num as any)}
                    disabled={selectedTone !== null}
                    className={`p-3 rounded-2xl border transition active:scale-95 flex flex-col justify-between ${btnStyle}`}
                  >
                    <span className="text-sm font-bold">{btn.name}</span>
                    <span className="text-[11.5px] text-rose-600 mt-0.5">{btn.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Result feedback & Next Button */}
            {selectedTone !== null && (
              <div className="p-3.5 rounded-2xl bg-pink-50/85 border border-pink-200/80 text-center animate-fade-in space-y-2">
                <div className="flex items-center justify-center gap-1.5">
                  {selectedTone === currentQ.correctTone ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span className="text-sm font-bold text-emerald-600">Chính xác tuyệt đối!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400" />
                      <span className="text-sm font-bold text-rose-400">
                        Chưa đúng! Đáp án là Thanh {currentQ.correctTone}
                      </span>
                    </>
                  )}
                </div>

                <div className="text-xs text-rose-800">
                  Âm vừa phát là: <strong className="text-amber-700 font-mono text-sm">{currentQ.pinyinDisplay}</strong> ({currentQ.soundTarget}) nghĩa là <em>"{currentQ.meaning}"</em>
                </div>

                <button
                  onClick={handleNextQuestion}
                  className="w-full py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold rounded-xl text-xs shadow-lg transition active:scale-95"
                >
                  Câu tiếp theo ➜
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
