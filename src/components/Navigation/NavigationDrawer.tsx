import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
const categoryIcons: Record<string, IconName> = { nuts: 'nuts', snacks: 'snacks', fruits: 'fruits', pantry: 'pantry', beverages: 'beverages', 'plant-origins': 'plant', gifts: 'gifts' };
import { categories, discovery } from './navigation';
import './NavigationDrawer.css';

export type NavigationChoice = { label: string; kind: 'shop' | 'account' | 'store' | 'help' };

type Props = {
  open: boolean;
  onClose: () => void;
  onSelect: (choice: NavigationChoice) => void;
};

export function NavigationDrawer({ open, onClose, onSelect }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
      setClosing(false);
      if (!dialog.open) {
        opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        dialog.showModal();
        closeRef.current?.focus({ preventScroll: true });
      }
    } else if (dialog.open) {
      setClosing(true);
      const finish = () => {
        dialog.close();
        setClosing(false);
        setExpanded(null);
        opener.current?.focus({ preventScroll: true });
        closeTimer.current = null;
      };
      closeTimer.current = window.setTimeout(finish, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 330);
    }
    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    };
  }, [open]);

  useEffect(() => {
    if (!open && !closing) return;
    const y = window.scrollY;
    const body = document.body;
    const old = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    return () => {
      Object.assign(body.style, old);
      window.scrollTo(0, y);
    };
  }, [open || closing]);

  function select(label: string, kind: NavigationChoice['kind'] = 'shop') {
    onSelect({ label, kind });
    onClose();
  }

  return (
    <dialog ref={dialogRef} id="shopping-navigation" className={`navigation-drawer${closing ? ' is-closing' : ''}`} aria-labelledby="navigation-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="drawer-panel">
        <div className="drawer-heading">
          <div><p className="drawer-eyebrow">SIGNATURE MARKET</p><h2 id="navigation-title">Explore</h2></div>
          <button ref={closeRef} type="button" className="drawer-close" aria-label="Close shopping menu" onClick={onClose}><span aria-hidden="true" className="drawer-cross"/></button>
        </div>
        <div className="drawer-content">
          <button type="button" className="drawer-welcome" onClick={() => select('My account', 'account')}>
            <span className="drawer-account-icon"><Icon name="account" size={22}/></span>
            <span className="drawer-welcome-copy"><strong>Hello, welcome!</strong><small>Sign in to enjoy member benefits</small></span>
            <span className="drawer-chevron" aria-hidden="true"/>
          </button>
          <nav aria-label="Shopping navigation">
            <section className="drawer-section" aria-labelledby="discovery-title">
              <h3 id="discovery-title">Discover</h3>
              {discovery.map(item => <button key={item.id} type="button" className={`drawer-row discovery-row${item.id === 'offers' ? ' offers-row' : ''}`} onClick={() => select(item.label)}><span className="drawer-row-icon"><Icon name={item.id} size={19}/></span><span className="drawer-row-label">{item.label}</span><span className="drawer-chevron" aria-hidden="true"/></button>)}
            </section>
            <section className="drawer-section" aria-labelledby="categories-title">
              <h3 id="categories-title">Shop by category</h3>
              {categories.map(category => {
                const isExpanded = expanded === category.id;
                return <div key={category.id} className="drawer-category">
                  <button type="button" className="drawer-row category-row" aria-expanded={isExpanded} aria-controls={`category-${category.id}`} onClick={() => setExpanded(isExpanded ? null : category.id)}>
                    <span className="drawer-row-icon"><Icon name={categoryIcons[category.id]} size={19}/></span><span className="drawer-row-label">{category.label}</span><span className="drawer-chevron category-chevron" aria-hidden="true"/>
                  </button>
                  <div className="drawer-subcategories" id={`category-${category.id}`} hidden={!isExpanded}>
                    <button type="button" onClick={() => select(category.label)}>View all</button>
                    {category.children.map(child => <button key={child} type="button" onClick={() => select(`${category.label} / ${child}`)}>{child}</button>)}
                  </div>
                </div>;
              })}
            </section>
            <section className="drawer-section drawer-support" aria-labelledby="support-title">
              <h3 id="support-title">More</h3>
              <button type="button" className="drawer-row" onClick={() => select('Store locator','store')}><span className="drawer-row-icon"><Icon name="store" size={19}/></span><span className="drawer-row-label">Store locator</span><span className="drawer-chevron" aria-hidden="true"/></button>
              <button type="button" className="drawer-row" onClick={() => select('Help & support','help')}><span className="drawer-row-icon"><Icon name="help" size={19}/></span><span className="drawer-row-label">Help & support</span><span className="drawer-chevron" aria-hidden="true"/></button>
            </section>
          </nav>
          <p className="drawer-footer">Everyday wellness, beautifully simple.</p>
        </div>
      </div>
    </dialog>
  );
}
