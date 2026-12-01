import { Icon } from '../../components/Icon';
import { tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';

type Props = { tier: MembershipTier; storeCreditSen?: number | null; onBenefits: () => void; onCredit: () => void };

export function MembershipCard({ tier, storeCreditSen, onBenefits, onCredit }: Props) {
  const balance = typeof storeCreditSen === 'number' && Number.isSafeInteger(storeCreditSen) && storeCreditSen >= 0
    ? new Intl.NumberFormat('en-MY', { style: 'currency', currency: 'MYR', currencyDisplay: 'narrowSymbol' }).format(storeCreditSen / 100)
    : 'RM —';
  return (
    <section className="membership-card member-tier-card" data-tier={tier} aria-labelledby="membership-title">
      <div className="membership-top"><p>SIGNATURE VIP MEMBERSHIP</p><Icon name="plant" size={25}/></div>
      <h2 id="membership-title">{tierNames[tier]}</h2>
      <div className="member-tier-bottom">
        <button type="button" className="member-credit" onClick={onCredit}><span>Store credit</span><strong>{balance}</strong></button>
        <button type="button" className="member-benefits" onClick={onBenefits}>View benefits <Icon name="next" size={15}/></button>
      </div>
    </section>
  );
}
