import type { IconName } from '../../components/Icon';
import type { MembershipTier } from './membershipTiers';

// Reference: membership comparison screenshot supplied by project owner.
// Verify the current published rules and qualifying order exclusions before production.
export const qualificationMonths = 12;
export const tierRequirements: Record<MembershipTier, { purchases: number; spendingSen: number | null }> = {
  blue: { purchases: 0, spendingSen: null },
  gold: { purchases: 3, spendingSen: 30000 },
  platinum: { purchases: 3, spendingSen: 100000 },
};
export type Benefit = { id: string; label: string; icon: IconName; values: Record<MembershipTier, string | null>; detail: string };
export const benefits: readonly Benefit[] = [
  { id:'promotions', label:'Member promotions', icon:'gifts', values:{blue:'Included',gold:'Included',platinum:'Included'}, detail:'Gift with purchase, discounts, free gifts and store credit rebates.' },
  { id:'cashback', label:'Store credit cashback', icon:'wallet', values:{blue:null,gold:'0.5%',platinum:'1.5%'}, detail:'Store credit cashback benefit.' },
  { id:'birthday', label:'Birthday discount voucher', icon:'gifts', values:{blue:'Extra 10%',gold:'Extra 15%',platinum:'Extra 20%'}, detail:'One-time redemption during your birthday month.' },
  { id:'new', label:'New product discount', icon:'new', values:{blue:null,gold:null,platinum:'Extra 20% off'}, detail:'Extra 20% off new products.' },
  { id:'exclusive', label:'Platinum exclusive deals', icon:'offers', values:{blue:null,gold:null,platinum:'Included'}, detail:'Exclusive deals for Platinum members.' },
  { id:'cafe', label:'See Cafe, Arcoris F&B', icon:'beverages', values:{blue:null,gold:null,platinum:'20% off'}, detail:'Dine-in and takeaway food and beverages; product purchases excluded.' },
  { id:'shipping', label:'Unlimited free shipping', icon:'tracking', values:{blue:null,gold:null,platinum:'Included'}, detail:'Terms and conditions apply.' },
  { id:'priority', label:'Priority processing & delivery', icon:'orders', values:{blue:null,gold:null,platinum:'Included'}, detail:'Orders processed and delivered ahead of other members’ orders.' },
];
export const benefitValue = (id: string, tier: MembershipTier) => benefits.find(b => b.id === id)?.values[tier] ?? null;
export const nextTier = (tier: MembershipTier): MembershipTier | null => tier === 'blue' ? 'gold' : tier === 'gold' ? 'platinum' : null;
export function requirementSpending(tier: MembershipTier) {
  const sen = tierRequirements[tier].spendingSen;
  return sen === null ? '—' : 'RM' + (sen / 100).toLocaleString('en-MY');
}
export function requirementPurchases(tier: MembershipTier) {
  const count = tierRequirements[tier].purchases;
  return count === 0 ? '0' : '≥ ' + count;
}
export const membershipTerms = [
  'Birthday discount vouchers are valid during the birthday month only, with one-time redemption.',
  'See Cafe, Arcoris discounts apply to dine-in and takeaway food and beverages, not product purchases.',
  'Unlimited free shipping is subject to terms and conditions.',
  'Platinum members’ orders are processed and delivered ahead of other members’ orders.',
  'Qualification is calculated over the past 12 months. Membership automatically upgrades when both qualifying requirements are met.',
] as const;
