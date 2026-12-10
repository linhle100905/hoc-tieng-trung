import React, { useState, useMemo, useEffect } from 'react';
import { Volume2, Lightbulb, ChevronDown } from 'lucide-react';
import { analyzePronunciation } from '../utils/pronunciationCoach';
import { speakChinese } from '../utils/speech';
import { useLanguage } from '../utils/i18n';

interface LiveMicMeterProps {
  level: number; // 0..1
  className?: string;
}

/**
 * Animated real-time voice level indicator showing mic pickup sensitivity.
 */
export const LiveMicMeter: React.FC<LiveMicMeterProps> = ({ level, className = '' }) => {
  const { t } = useLanguage();
  const bars = [0.35, 0.65, 0.95, 0.75, 0.45];

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[11px] font-bold text-rose-700 animate-fade-in ${className}`}
    >
      <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
        {bars.map((mult, idx) => {
          const h = Math.max(22, Math.min(100, Math.round((0.18 + level * 0.95) * mult * 100)));
          return (
            <span
              key={idx}
              style={{ height: `${h}%` }}
              className="w-1 rounded-full bg-gradient-to-t from-rose-500 to-pink-400 transition-all duration-75"
            />
          );
        })}
      </div>
      <span>
        {level > 0.16
          ? t('Đang thu rõ giọng... cứ nói hết câu', '收音清晰...请自然说完')
          : t('Đang chờ giọng nói (tự đợi linh hoạt)...', '正在聆听（自动等待）...')}
      </span>
    </div>
  );
};

interface PronunciationCoachBoxProps {
  targetHanzi: string;
  targetPinyin?: string;
  spokenText?: string;
  hasFailed?: boolean;
  canRevealTarget?: boolean; // Hide Hanzi/Pinyin breakdown during blind drills until answered/revealed
  speed?: number;
}

/**
 * Pronunciation helper & mistake-focused articulation guide for Chinese speaking exercises.
 */
export const PronunciationCoachBox: React.FC<PronunciationCoachBoxProps> = ({
  targetHanzi,
  targetPinyin,
  spokenText,
  hasFailed = false,
  canRevealTarget = true,
  speed = 0.65
}) => {
  const { t } = useLanguage();
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    setManualOpen(false);
  }, [targetHanzi]);

  const analysis = useMemo(
    () => analyzePronunciation(targetHanzi, targetPinyin, hasFailed ? spokenText : undefined),
    [targetHanzi, targetPinyin, spokenText, hasFailed]
  );

  if (!canRevealTarget || analysis.syllables.length === 0) return null;

  const isExpanded = manualOpen;
  const slowRate = Math.min(speed, 0.65);

  return (
    <div className="w-full text-left animate-fade-in" onClick={(e) => e.stopPropagation()}>
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setManualOpen((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold transition active:scale-95 ${
            hasFailed && !manualOpen
              ? 'bg-amber-100 hover:bg-amber-200 border-amber-400 text-amber-900 shadow-sm'
              : 'bg-amber-50 hover:bg-amber-100 border-amber-300/80 text-amber-800'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5 shrink-0 text-amber-600" />
          <span>{t('Hướng dẫn phát âm chuẩn', '发音技巧指导')}</span>
          <ChevronDown
            className={`w-3 h-3 shrink-0 transition-transform ${manualOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {isExpanded && (
        <div
          className={`mt-2 p-3 rounded-2xl border space-y-2.5 ${
            hasFailed
              ? 'bg-amber-50/95 border-amber-300 text-rose-950'
              : 'bg-pink-50/90 border-pink-200 text-rose-950'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-amber-800 uppercase tracking-wide">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              {hasFailed
                ? t('Cách sửa phát âm cho đúng', '纠音与朗读要点')
                : t('Cách đọc đúng từng chữ', '逐字发音指导')}
            </span>
            <button
              type="button"
              onClick={() => speakChinese(targetHanzi, slowRate)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-pink-100 border border-pink-200 text-[11px] font-bold text-sky-700 active:scale-95 transition shrink-0"
            >
              <Volume2 className="w-3.5 h-3.5" />
              {t(`Nghe chậm (${slowRate}x)`, `慢速示范 (${slowRate}x)`)}
            </button>
          </div>

          {/* Clickable syllable chips: Green = matched, Rose = missed/needs adjustment */}
          <div className="flex flex-wrap gap-1.5">
            {analysis.syllables.map((s, idx) => (
              <button
                key={`${s.char}-${idx}`}
                type="button"
                onClick={() => speakChinese(s.char, slowRate)}
                title={t(`Chạm để nghe chữ "${s.char}"`, `点击听单字 “${s.char}”`)}
                className={`px-2 py-1 rounded-xl border text-center transition active:scale-95 ${
                  s.matched === true
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : s.matched === false
                    ? 'bg-rose-100 border-rose-400 text-rose-900 ring-1 ring-rose-300'
                    : 'bg-white border-pink-200 text-rose-950 hover:border-amber-300'
                }`}
              >
                <span className="block text-sm font-bold font-chinese leading-tight">{s.char}</span>
                {s.pinyin && (
                  <span
                    className={`block text-[10.5px] font-semibold leading-tight ${
                      s.matched === true
                        ? 'text-emerald-700'
                        : s.matched === false
                        ? 'text-rose-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {s.pinyin}
                  </span>
                )}
              </button>
            ))}
          </div>

          {hasFailed && (
            <p className="text-[11px] text-rose-700 font-medium">
              {t(
                'Màu xanh là đã khớp, ô viền hồng là chữ máy chưa nghe rõ (chạm vào ô chữ để nghe riêng từng tiếng).',
                '绿色表示已识别正确，粉色边框为需重点重读的字（点击字块可单独听读音）。'
              )}
            </p>
          )}

          {analysis.toneSandhiNoteVi && (
            <div className="px-2.5 py-1.5 rounded-xl bg-white/90 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
              💡 {t(analysis.toneSandhiNoteVi, analysis.toneSandhiNoteZh || analysis.toneSandhiNoteVi)}
            </div>
          )}

          {analysis.tips.length > 0 && (
            <ul className="space-y-1.5 text-[11.5px] text-rose-900 leading-relaxed">
              {analysis.tips.map((tip) => (
                <li key={tip.id} className="bg-white/85 rounded-xl px-2.5 py-1.5 border border-pink-200/80">
                  <span className="font-bold text-rose-950">
                    • {t(tip.titleVi, tip.titleZh)}:
                  </span>{' '}
                  <span>{t(tip.detailVi, tip.detailZh)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
