import { useEffect, useState } from 'react';
import type { Announcement } from '../../config/announcements';
import './AnnouncementBar.css';

type Props = {
  messages: readonly Announcement[];
  visible: boolean;
};

const ROTATION_MS = 7000;
const fallback: readonly Announcement[] = [{ id: 'brand', message: 'Everyday wellness, beautifully simple.' }];

function safeHref(href?: string) {
  if (!href) return undefined;
  if (/^\/(?![\/\\])/.test(href) && !href.includes('\\')) return href;
  try {
    const url = new URL(href);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function AnnouncementBar({ messages, visible }: Props) {
  const valid = messages.filter(item => item.message.trim());
  const items = valid.length ? valid : fallback;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const active = index % items.length;
  const multiple = items.length > 1;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    const syncPage = () => setPageVisible(!document.hidden);
    sync();
    syncPage();
    media.addEventListener('change', sync);
    document.addEventListener('visibilitychange', syncPage);
    return () => {
      media.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', syncPage);
    };
  }, []);

  useEffect(() => {
    if (!multiple || !visible || paused || hovered || focused || reducedMotion || !pageVisible) return;
    const timer = window.setTimeout(() => setIndex(value => (value + 1) % items.length), ROTATION_MS);
    return () => window.clearTimeout(timer);
  }, [active, items.length, multiple, visible, paused, hovered, focused, reducedMotion, pageVisible]);

  return (
    <div className={`announcement${multiple ? ' announcement-multiple' : ''}`} aria-label="Store announcements"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
      <div className="announcement-messages">
        {items.map((item, i) => {
          const current = i === active;
          const href = safeHref(item.href);
          return <div key={item.id} className={`announcement-message${current ? ' is-current' : ''}`} aria-hidden={!current}>
            {href ? <a href={href} tabIndex={current && visible ? 0 : -1}>{item.message}<span className="announcement-arrow" aria-hidden="true">→</span></a> : <span>{item.message}</span>}
          </div>;
        })}
      </div>
      {multiple && <div className="announcement-controls">
        {!reducedMotion && <button type="button" aria-label={paused ? 'Resume announcements' : 'Pause announcements'} onClick={() => setPaused(value => !value)}><span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span></button>}
        <button type="button" aria-label="Next announcement" onClick={() => setIndex(value => (value + 1) % items.length)}><span className="announcement-next-arrow" aria-hidden="true">›</span></button>
      </div>}
    </div>
  );
}
