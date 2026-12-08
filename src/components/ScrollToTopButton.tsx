import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface ButtonPos {
  bottom: number;
  right: number;
}

/**
 * Global floating scroll-to-top arrow button styled to match the `.smooth-scroll`
 * pastel pink scrollbar thumb. Appears in the bottom-right corner of whichever
 * scrollable container the user has scrolled down inside.
 */
export const ScrollToTopButton: React.FC = () => {
  const { t } = useLanguage();
  const activeElRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState<ButtonPos>({ bottom: 80, right: 16 });

  const syncWithElement = useCallback((el: HTMLElement | null) => {
    if (!el || !el.isConnected || el.offsetParent === null || el.dataset.noScrollTop === 'true') {
      activeElRef.current = null;
      setVisible(false);
      return;
    }

    const canScroll = el.scrollHeight - el.clientHeight > 60;
    if (!canScroll || el.scrollTop <= 70) {
      setVisible(false);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width < 120 || rect.height < 120) {
      setVisible(false);
      return;
    }

    const bottom = Math.max(12, window.innerHeight - Math.min(rect.bottom, window.innerHeight) + 10);
    const right = Math.max(12, window.innerWidth - Math.min(rect.right, window.innerWidth) + 10);

    setPos({ bottom, right });
    setVisible(true);
  }, []);

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (!target.classList.contains('smooth-scroll')) return;
      if (target.dataset.noScrollTop === 'true') {
        activeElRef.current = null;
        setVisible(false);
        return;
      }

      activeElRef.current = target;
      syncWithElement(target);
    };

    const handleResize = () => {
      syncWithElement(activeElRef.current);
    };

    document.addEventListener('scroll', handleScroll, true);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', handleResize);
    };
  }, [syncWithElement]);

  useEffect(() => {
    if (!visible) return;
    const observer = new MutationObserver(() => {
      syncWithElement(activeElRef.current);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [visible, syncWithElement]);

  const handleScrollTop = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = activeElRef.current;
    if (!el || !el.isConnected) {
      setVisible(false);
      return;
    }
    el.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible || typeof document === 'undefined') return null;

  return createPortal(
    <button
      type="button"
      onClick={handleScrollTop}
      style={{
        position: 'fixed',
        bottom: pos.bottom,
        right: pos.right
      }}
      aria-label={t('Kéo lên đầu trang', '回到顶部')}
      title={t('Kéo lên đầu', '回到顶部')}
      className="z-[98] w-8 h-8 rounded-full bg-pink-400/60 hover:bg-rose-500/80 text-white border border-white/75 backdrop-blur-sm shadow-md shadow-rose-900/15 flex items-center justify-center transition active:scale-90 animate-fade-in"
    >
      <ArrowUp className="w-4 h-4 stroke-[2.5]" />
    </button>,
    document.body
  );
};
