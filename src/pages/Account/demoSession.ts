import { membershipTiers } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';

// UI testing only. Never use this browser flag for authentication or authorization.
const key = 'signature-market.demo-session.v1';
export const demoMember = { name: 'Demo Member', email: 'member@example.invalid' } as const;
export function readDemoSession(): MembershipTier | null {
  try {
    const value = window.sessionStorage.getItem(key);
    return membershipTiers.find(tier => tier === value) ?? null;
  } catch { return null; }
}
export function writeDemoSession(tier: MembershipTier): boolean {
  try {
    window.sessionStorage.setItem(key, tier);
    return readDemoSession() === tier;
  } catch { return false; }
}
export function clearDemoSession(): boolean {
  try { window.sessionStorage.removeItem(key); return readDemoSession() === null; }
  catch { return false; }
}
