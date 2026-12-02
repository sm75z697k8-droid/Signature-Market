import { membershipTiers } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';
import { defaultAvatar, isAvatarId } from './avatars';
import type { AvatarId } from './avatars';

// UI testing only. Never use this browser flag for authentication or authorization.
const key = 'signature-market.demo-session.v1';
const profileKey = 'signature-market.demo-profile.v1';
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
  try { window.sessionStorage.removeItem(profileKey); window.sessionStorage.removeItem(key); return readDemoSession() === null; }
  catch { return false; }
}

export type DemoProfile = { name: string; avatar: AvatarId; orderUpdates: boolean; offers: boolean; membershipUpdates: boolean };
const defaultProfile: DemoProfile = { name: demoMember.name, avatar: defaultAvatar, orderUpdates: true, offers: false, membershipUpdates: false };
function validProfile(value: unknown): value is DemoProfile {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<DemoProfile>;
  return typeof v.name === 'string' && v.name.trim().length > 0 && v.name.length <= 60 && !/[\u0000-\u001f\u007f]/.test(v.name)
    && isAvatarId(v.avatar)
    && typeof v.orderUpdates === 'boolean' && typeof v.offers === 'boolean' && typeof v.membershipUpdates === 'boolean';
}
export function readDemoProfile(): DemoProfile {
  if (!readDemoSession()) return { ...defaultProfile };
  try {
    let value: unknown = JSON.parse(window.sessionStorage.getItem(profileKey) ?? 'null');
    // Migrate the two legacy avatar styles without losing saved names or preferences.
    if (value && typeof value === 'object' && 'avatar' in value && (value.avatar === 'icon' || value.avatar === 'initials')) {
      value = { ...value, avatar: defaultAvatar };
    }
    return validProfile(value) ? { name: value.name, avatar: value.avatar, orderUpdates: value.orderUpdates, offers: value.offers, membershipUpdates: value.membershipUpdates } : { ...defaultProfile };
  } catch { return { ...defaultProfile }; }
}
export function writeDemoProfile(value: DemoProfile): boolean {
  if (!readDemoSession() || !validProfile(value)) return false;
  try { window.sessionStorage.setItem(profileKey, JSON.stringify(value)); return true; }
  catch { return false; }
}
export function resetDemoProfile(): boolean {
  if (!readDemoSession()) return false;
  try { window.sessionStorage.removeItem(profileKey); return true; }
  catch { return false; }
}
export function demoInitials(name: string): string {
  return name.trim().split(/\s+/).slice(0,2).map(word => Array.from(word)[0] ?? '').join('').toUpperCase();
}
