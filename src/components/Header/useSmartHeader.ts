import { useEffect, useRef, useState } from 'react';

export type HeaderMode = 'top' | 'expanded' | 'compact';

const TOP_THRESHOLD = 16;
const COMPACT_THRESHOLD = 150;
const DIRECTION_THRESHOLD = 16;

export function useSmartHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<HeaderMode>('top');

  useEffect(() => {
    const header = headerRef.current;
    const announcement = header?.querySelector<HTMLElement>('.announcement');
    if (!header || !announcement) return;
    const measure = () => header.style.setProperty('--announcement-height', `${announcement.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(announcement);

    const readY = () => Math.max(0, Math.min(window.scrollY, Math.max(0, document.documentElement.scrollHeight - window.innerHeight)));
    let anchor = readY();
    let frame = 0;
    let wasLocked = false;

    const update = () => {
      frame = 0;
      // Ignore the artificial scroll position while the navigation dialog locks the body.
      if (document.body.style.position === 'fixed' || header.querySelector('dialog[open]')) {
        wasLocked = true;
        return;
      }
      const y = readY();
      if (wasLocked) {
        anchor = y;
        wasLocked = false;
        if (y <= TOP_THRESHOLD) setMode('top');
        return;
      }
      // Preserve the current geometry while typing, clearing, or using the search submit button.
      if (header.querySelector('.search-field:focus-within')) {
        anchor = y;
        return;
      }
      if (y <= TOP_THRESHOLD) {
        setMode('top');
        anchor = y;
        return;
      }
      // The bag is already reachable in compact mode; focusing it must not move it.
      if (header.querySelector('.bag-action:focus-visible')) {
        anchor = y;
        return;
      }
      // Keep other keyboard-focused shopping controls visible.
      if (header.querySelector('.header-stack :focus-visible')) {
        setMode('expanded');
        anchor = y;
        return;
      }
      if (y < COMPACT_THRESHOLD) {
        setMode('expanded');
        anchor = y;
        return;
      }
      const delta = y - anchor;
      if (delta >= DIRECTION_THRESHOLD) {
        setMode('compact');
        anchor = y;
      } else if (delta <= -DIRECTION_THRESHOLD) {
        setMode('expanded');
        anchor = y;
      }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    if (anchor > TOP_THRESHOLD) setMode('expanded');
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    header.addEventListener('focusout', schedule);
    header.addEventListener('close', schedule, true);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      header.removeEventListener('focusout', schedule);
      header.removeEventListener('close', schedule, true);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { headerRef, mode, expand: () => setMode(current => current === 'top' ? current : 'expanded') };
}
