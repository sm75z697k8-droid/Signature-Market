import { useEffect, useState } from 'react';
import { Icon } from '../../components/Icon';
import { formatStoreCredit, memberPreviewHref } from './storeCredit';
import type { MembershipTier } from './membershipTiers';
import './StoreCreditPage.css';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'earned', label: 'Earned' },
  { id: 'spent', label: 'Spent' },
] as const;
type Filter = typeof filters[number]['id'];

export function StoreCreditPage({ tier, demo = false }: { tier: MembershipTier; demo?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all');
  useEffect(() => {
    const title = document.title;
    document.title = 'Store credit | Signature Market';
    return () => { document.title = title; };
  }, []);
  const historyLabel = filter === 'earned' ? 'Earned credit history' : filter === 'spent' ? 'Spent credit history' : 'Transaction history';

  return (
    <main id="main" className="account-page credit-page">
      <a className="account-back" href={demo ? './' : memberPreviewHref(tier)}><Icon name="back" size={18}/> Back to my account</a>
      <div className="account-page-heading">
        <div><p className="account-eyebrow">MY SIGNATURE</p><h1>Store credit</h1></div>
        <span className="account-guest">Preview</span>
      </div>
      <div className="credit-layout">
        <div className="credit-summary">
          <section className="credit-balance" aria-labelledby="credit-balance-title">
            <div className="credit-balance-top"><h2 id="credit-balance-title">Available store credit</h2><Icon name="wallet" size={25}/></div>
            <strong className="credit-balance-amount">{formatStoreCredit()}</strong>
            <p>Balance unavailable · Account not connected</p>
            <div className="credit-totals">
              <div><span>Credit earned</span><strong>{formatStoreCredit()}</strong></div>
              <div><span>Credit spent</span><strong>{formatStoreCredit()}</strong></div>
            </div>
          </section>
          <section className="account-card credit-expiry" aria-labelledby="credit-expiry-title">
            <div className="credit-info-icon"><Icon name="notification" size={22}/></div>
            <div><h2 id="credit-expiry-title">Credit expiration</h2><p>Expiry dates and rules are not yet available. Any applicable expiration information will be shown once verified.</p></div>
          </section>
          <section className="account-card credit-guide" aria-labelledby="credit-guide-title">
            <div className="credit-info-icon"><Icon name="bag" size={22}/></div>
            <div><h2 id="credit-guide-title">Using your store credit</h2><p>Online checkout support is planned. Eligible purchases, redemption limits and other conditions must be verified before credit can be used.</p></div>
          </section>
        </div>
        <section className="account-card credit-history" aria-labelledby="credit-history-title">
          <div className="credit-history-heading"><h2 id="credit-history-title">Transaction history</h2><Icon name="orders" size={21}/></div>
          <div className="credit-filters" role="group" aria-label="Filter credit history">
            {filters.map(item => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
          </div>
          <div className="credit-history-empty" role="status">
            <div className="credit-empty-icon"><Icon name="wallet" size={32}/></div>
            <h3>{historyLabel} unavailable</h3>
            <p>Verified transactions will appear here when your account is connected. No transaction data has been loaded.</p>
          </div>
        </section>
      </div>
      <p className="account-footer">Development preview · V1.5.8.2<span>No real balance, transactions or credit redemption is available.</span></p>
    </main>
  );
}
