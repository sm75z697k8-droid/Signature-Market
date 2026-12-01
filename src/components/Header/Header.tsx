import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icon';
import logo from '../../assets/logo.png';
import './Header.css';

type Action = 'menu' | 'account' | 'bag' | 'search';
const messages: Record<Action, string> = {
  menu: 'The shopping menu will be available in Phase 2.',
  account: 'Customer accounts will be available in Phase 12.',
  bag: 'Your bag is empty. Shopping bag functionality arrives in Phase 10.',
  search: 'Product search will be available in Phase 9.',
};

export function Header({ cartCount = 0, announcement = 'Everyday wellness, beautifully simple.' }: { cartCount?: number; announcement?: string }) {
  const [notice, setNotice] = useState<Action | null>(null);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!notice) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNotice(null);
    };
    document.addEventListener('keydown', dismiss);
    return () => document.removeEventListener('keydown', dismiss);
  }, [notice]);

  const toggle = (action: Action) =>
    setNotice(current => current === action ? null : action);
  const count = Math.max(0, Math.floor(cartCount));

  return (
    <header className="site-header">
      <div className="announcement">
        <span>{announcement}</span>
      </div>
      <div className="header-surface">
        <div className="header-inner">
          <button type="button" className="header-action menu-action" aria-label="Shopping menu" aria-expanded={notice === 'menu'} aria-controls="header-notice" onClick={() => toggle('menu')}>
            <Icon name="menu" size={22} />
          </button>

          <a className="brand" href="./" aria-label="Signature Market home">
            <img src={logo} width="310" height="64" alt="Signature Market" fetchPriority="high" />
          </a>

          <div className="header-actions">
            <button type="button" className="header-action account-action" aria-label="My account" aria-expanded={notice === 'account'} aria-controls="header-notice" onClick={() => toggle('account')}>
              <Icon name="account" size={22} />
              <span className="action-label">Account</span>
            </button>
            <button type="button" className="header-action bag-action" aria-label={`Shopping bag, ${count} items`} aria-expanded={notice === 'bag'} aria-controls="header-notice" onClick={() => toggle('bag')}>
              <span className="bag-icon"><Icon name="bag" size={22}/><span className="bag-count" aria-hidden="true">{count > 99 ? '99+' : count}</span></span>
              <span className="action-label">Bag</span>
            </button>
          </div>

          <form className="search-field" role="search" onSubmit={event => { event.preventDefault(); if (query.trim()) setNotice('search'); else inputRef.current?.focus(); }}>
            <button type="submit" className="search-trigger" aria-label="Submit product search"><Icon name="search" size={20}/></button>
            <input ref={inputRef} type="search" name="q" aria-label="Search products" placeholder="Find your favourites" value={query} onChange={event => setQuery(event.target.value)} enterKeyHint="search" autoComplete="off" />
            {query && <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setQuery(''); inputRef.current?.focus(); }}>×</button>}
          </form>
        </div>
        <div id="header-notice" className="header-notice" hidden={!notice}>
          <p role="status">{notice ? messages[notice] : ''}</p>
          <button type="button" onClick={() => setNotice(null)}>Dismiss</button>
        </div>
      </div>
    </header>
  );
}
