import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Menu, ChevronDown, Check } from 'lucide-react';
import { SPEECH_SPEEDS, SpeechSpeed, formatSpeedLabel } from '../utils/speech';
import { useLanguage } from '../utils/i18n';

interface SpeedMenuButtonProps {
  speed: SpeechSpeed;
  onChange: (sp: SpeechSpeed) => void;
  size?: 'xs' | 'sm';
  className?: string;
}

function getSpeedHint(sp: SpeechSpeed, t: (vi: string, zh: string) => string): string {
  if (sp <= 0.4) return t('Rất chậm', '极慢');
  if (sp <= 0.6) return t('Chậm', '慢速');
  if (sp <= 0.8) return t('Vừa nghe', '适中');
  if (sp <= 1.0) return t('Chuẩn', '标准');
  return t('Nhanh', '快速');
}

export const SpeedMenuButton: React.FC<SpeedMenuButtonProps> = ({
  speed,
  onChange,
  size = 'sm',
  className = ''
}) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top?: number; bottom?: number; left: number }>({
    top: 80,
    left: 16
  });
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const computePos = useCallback(() => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const menuWidth = 164;
    const margin = 12;
    const rawLeft = rect.left + rect.width / 2 - menuWidth / 2;
    const left = Math.max(margin, Math.min(rawLeft, window.innerWidth - menuWidth - margin));

    const spaceBelow = window.innerHeight - rect.bottom;
    if (spaceBelow < 240 && rect.top > 240) {
      setPos({ bottom: window.innerHeight - rect.top + 6, left });
    } else {
      setPos({ top: rect.bottom + 6, left });
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    computePos();
    const handleUpdate = () => computePos();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);
    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, [open, computePos]);

  const paddingClass =
    size === 'xs' ? 'px-2 py-1 text-[11px] rounded-xl gap-1' : 'px-2.5 py-1.5 text-xs rounded-xl gap-1.5';

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`inline-flex items-center font-bold whitespace-nowrap border transition active:scale-95 shrink-0 ${paddingClass} ${
          open
            ? 'bg-gradient-to-r from-pink-500 to-rose-500 border-rose-500 text-white shadow-md'
            : 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-800'
        } ${className}`}
        title={t('Chọn tốc độ phát âm (0.3× – 1.5×)', '选择语速 (0.3× – 1.5×)')}
      >
        <Menu className={`${size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} shrink-0`} />
        <span>{formatSpeedLabel(speed)}</span>
        <ChevronDown
          className={`${size === 'xs' ? 'w-3 h-3' : 'w-3.5 h-3.5'} shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            <div
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
              className="fixed inset-0 z-[90] bg-pink-50/75 backdrop-blur-[2px] animate-fade-in"
            />
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'fixed',
                top: pos.top,
                bottom: pos.bottom,
                left: pos.left,
                width: 164
              }}
              className="z-[95] max-h-[300px] overflow-y-auto smooth-scroll bg-white border-2 border-pink-300 rounded-2xl p-1.5 space-y-1 shadow-2xl shadow-rose-900/25 animate-fade-in"
            >
              <div className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-rose-500 border-b border-pink-100">
                {t('Tốc độ phát', '播放语速')}
              </div>
              {SPEECH_SPEEDS.map((sp) => {
                const isSelected = speed === sp;
                return (
                  <button
                    key={sp}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChange(sp);
                      setOpen(false);
                    }}
                    className={`w-full px-2.5 py-1.5 rounded-xl text-left text-xs flex items-center justify-between gap-2 transition ${
                      isSelected
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-md'
                        : 'bg-pink-50/75 text-rose-950 hover:bg-pink-100 border border-pink-100 font-bold'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span>{formatSpeedLabel(sp)}</span>
                      <span
                        className={`text-[10px] font-semibold ${
                          isSelected ? 'text-white/90' : 'text-rose-500'
                        }`}
                      >
                        {getSpeedHint(sp, t)}
                      </span>
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </>,
          document.body
        )}
    </>
  );
};
