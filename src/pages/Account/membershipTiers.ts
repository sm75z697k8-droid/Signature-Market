export const membershipTiers = ['blue', 'gold', 'platinum'] as const;
export type MembershipTier = typeof membershipTiers[number];
export const tierNames: Record<MembershipTier, string> = { blue: 'Blue', gold: 'Gold', platinum: 'Platinum' };
