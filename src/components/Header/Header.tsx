import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import logo from '../../assets/logo.png';
import { NavigationDrawer } from '../Navigation/NavigationDrawer';
import type { NavigationChoice } from '../Navigation/NavigationDrawer';
import { useSmartHeader } from './useSmartHeader';
import { DesktopNavigation } from './DesktopNavigation';
import { AnnouncementBar } from './AnnouncementBar';
import { announcements as defaultAnnouncements } from '../../config/announcements';
import type { Announcement } from '../../config/announcements';
import './Header.css';

type Action = 'account' | 'bag' | 'search';
const messages: Record<Action, string> = {
  account: 'Customer accounts will be available in Phase 12.',
  bag: 'Your bag is empty. Shopping bag functionality arrives in Phase 10.',
  search: 'Product search will be available in Phase 9.',
};

export function Header({ cartCount = 0, announcement, announcements = defaultAnnouncements }: { cartCount?: number; announcement?: string; announcements?: readonly Announcement[] }) {
  const [notice, setNotice] = useState<Action | null>(null);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selection, setSelection] = useState<NavigationChoice | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { headerRef, mode, expand } = useSmartHeader();
  const displayMode = mode === 'top' ? 'top' : (menuOpen || notice === 'account' || selection ? 'expanded' : mode);

  useEffect(() => {
    if (!notice && !selection) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setNotice(null); setSelection(null); }
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [notice, selection]);

  const toggle = (action: Action) => {
    setSelection(null);
    setNotice(current => current === action ? null : action);
  };
  function openShoppingMenu() {
    setNotice(null);
    setSelection(null);
    setMenuOpen(true);
  }
  function selectNavigation(choice: NavigationChoice) {
    setNotice(null);
    setSelection(choice);
  }
  const selectionMessage = selection ? (selection.kind === 'shop' ? `${selection.label} — catalogue coming in Phase 7.` : selection.kind === 'account' ? messages.account : `${selection.label} is not available in this development preview yet.`) : '';
  const count = Number.isFinite(cartCount) ? Math.max(0, Math.floor(cartCount)) : 0;

  return (
    <header ref={headerRef} className="site-header" data-mode={displayMode}>
      <div className="header-stack" onFocusCapture={event => { if (!(event.target instanceof HTMLElement && event.target.closest('.search-field, .bag-action'))) expand(); }}>
      <AnnouncementBar messages={announcement === undefined ? announcements : [{ id: 'custom', message: announcement }]} visible={displayMode === 'top' && !menuOpen}/>
      <div className="header-surface">
        <div className="header-inner">
          <button type="button" className="header-action menu-action" aria-label="Shopping menu" aria-expanded={menuOpen} aria-haspopup="dialog" aria-controls="shopping-navigation" onClick={openShoppingMenu}>
            <Icon name="menu" size={24} strokeWidth={1.9} />
          </button>

          <a className="brand" href="./" aria-label="Signature Market home">
            <img src={logo} width="660" height="94" alt="Signature Market" fetchPriority="high" />
          </a>

          <div className="header-actions">
            <button type="button" className="header-action account-action" aria-label="My account" aria-expanded={notice === 'account'} aria-controls="header-notice" onClick={() => toggle('account')}>
              <Icon name="account" size={23} strokeWidth={1.9} />
              <span className="action-label">Account</span>
            </button>
            <button type="button" className="header-action bag-action" aria-label={`Shopping bag, ${count} items`} aria-expanded={notice === 'bag'} aria-controls="header-notice" onClick={() => toggle('bag')}>
              <span className="bag-icon"><Icon name="bag" size={22}/>{count > 0 && <span className="bag-count" aria-hidden="true">{count > 99 ? '99+' : count}</span>}</span>
              <span className="action-label">Bag</span>
            </button>
          </div>

          <form className="search-field" role="search" onSubmit={event => { event.preventDefault(); if (query.trim()) { setSelection(null); setNotice('search'); } else inputRef.current?.focus(); }}>
            <button type="submit" className="search-trigger" aria-label="Submit product search"><Icon name="search" size={21}/></button>
            <input ref={inputRef} type="search" name="q" aria-label="Search products" placeholder="Search products" value={query} onChange={event => setQuery(event.target.value)} enterKeyHint="search" autoComplete="off" />
            {query && <button type="button" className="search-clear" aria-label="Clear search" onPointerDown={event => { if (event.button === 0) event.preventDefault(); }} onClick={() => { setQuery(''); if (notice === 'search') setNotice(null); inputRef.current?.focus(); }}><span className="search-clear-disc"><Icon name="close" size={14}/></span></button>}
          </form>
        </div>
        <DesktopNavigation menuOpen={menuOpen} onOpenMenu={openShoppingMenu} onSelect={selectNavigation}/>
        <div id="header-notice" className="header-notice" hidden={!notice && !selection}>
          <p role="status">{notice ? messages[notice] : selectionMessage}</p>
          <button type="button" onClick={() => { setNotice(null); setSelection(null); }}>Dismiss</button>
        </div>
      </div>
      </div>
      <NavigationDrawer open={menuOpen} onClose={() => setMenuOpen(false)} onSelect={selectNavigation}/>
    </header>
  );
}
