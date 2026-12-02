import { membershipTiers } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';

export function previewTier(value: string | null): MembershipTier {
  return membershipTiers.find(tier => tier === value) ?? 'blue';
}

export function memberPreviewHref(tier: MembershipTier, view?: 'membership' | 'credit' | 'profile' | 'notifications' | 'privacy' | 'addresses') {
  const params = new URLSearchParams({ preview: 'member', tier });
  if (view) params.set('view', view);
  return '?' + params.toString();
}

/** Unavailable is distinct from a verified zero balance. All amounts use integer sen. */
export function formatStoreCredit(sen?: number | null): string {
  if (typeof sen !== 'number' || !Number.isSafeInteger(sen) || sen < 0) return 'RM —';
  return new Intl.NumberFormat('en-MY', { style: 'currency', currency: 'MYR', currencyDisplay: 'narrowSymbol' }).format(sen / 100);
}
