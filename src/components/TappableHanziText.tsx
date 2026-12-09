import React, { useState, useRef, useEffect } from 'react';
import { speakChinese, SpeechSpeed } from '../utils/speech';

interface TappableHanziTextProps {
  text?: string;
  speed?: SpeechSpeed;
  className?: string;
  charClassName?: string;
  stopPropagation?: boolean;
  activeTone?: 'rose' | 'light';
}

const HANZI_REGEX = /^[\u4e00-\u9fa5]$/;

/**
 * Renders Chinese text where tapping any individual Hanzi character pronounces
 * that single character alone, leaving punctuation/spaces unclickable.
 * Speaker buttons elsewhere continue to pronounce the full word/sentence.
 */
export const TappableHanziText: React.FC<TappableHanziTextProps> = ({
  text = '',
  speed = 0.7,
  className = '',
  charClassName = '',
  stopPropagation = true,
  activeTone = 'rose'
}) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!text) return null;

  const chars = Array.from(text);

  const handleTapChar = (e: React.MouseEvent, ch: string, idx: number) => {
    if (stopPropagation) e.stopPropagation();
    setActiveIdx(idx);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setActiveIdx(null), 500);
    speakChinese(ch, speed);
  };

  return (
    <span className={className}>
      {chars.map((ch, idx) => {
        if (!HANZI_REGEX.test(ch)) {
          return <span key={idx}>{ch}</span>;
        }
        const isActive = activeIdx === idx;
        const activeStyle =
          activeTone === 'light'
            ? isActive
              ? 'bg-white/25 text-white scale-95'
              : 'hover:bg-white/15'
            : isActive
              ? 'bg-pink-200/80 text-rose-700 scale-95 ring-2 ring-pink-300/80'
              : 'hover:bg-pink-100/75 hover:text-rose-700';
        return (
          <button
            key={idx}
            type="button"
            onClick={(e) => handleTapChar(e, ch, idx)}
            title={`Chạm để nghe chữ "${ch}"`}
            aria-label={`Nghe phát âm chữ ${ch}`}
            className={`inline-block rounded-lg px-0.5 transition-all duration-150 cursor-pointer active:scale-90 select-none ${activeStyle} ${charClassName}`}
          >
            {ch}
          </button>
        );
      })}
    </span>
  );
};
