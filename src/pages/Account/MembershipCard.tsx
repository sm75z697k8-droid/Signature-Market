import type { ReactNode } from 'react';
import { Icon } from '../../components/Icon';
import { formatStoreCredit } from './storeCredit';
import { tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';

type Props = { tier: MembershipTier; storeCreditSen?: number | null; onBenefits: () => void; creditHref: string; children: ReactNode };

export function MembershipCard({ tier, storeCreditSen, onBenefits, creditHref, children }: Props) {
  const balance = formatStoreCredit(storeCreditSen);
  return (
    <section className="membership-card member-tier-card" data-tier={tier} aria-labelledby="membership-title">
      <div className="membership-top"><p>SIGNATURE VIP MEMBERSHIP</p><Icon name="plant" size={25}/></div>
      <h2 id="membership-title">{tierNames[tier]}</h2>
      <div className="member-tier-bottom">
        <a className="member-credit" href={creditHref} aria-label="View store credit details"><span>Store credit</span><strong>{balance}</strong></a>
        <button type="button" className="member-benefits" onClick={onBenefits}>View benefits <Icon name="next" size={15}/></button>
      </div>
      {children}
    </section>
  );
}
