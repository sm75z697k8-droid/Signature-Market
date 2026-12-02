import { useState } from 'react';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import { MembershipBenefitsPage } from './MembershipBenefitsPage';
import { MembershipCard } from './MembershipCard';
import { DigitalMembershipCard } from './DigitalMembershipCard';
import { membershipTiers, tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';
import { StoreCreditPage } from './StoreCreditPage';
import { memberPreviewHref, previewTier } from './storeCredit';
import { DemoSignIn } from './DemoSignIn';
import { clearDemoSession, demoMember, readDemoSession, writeDemoSession, readDemoProfile, demoInitials } from './demoSession';
import { AccountSettingsPage, isSettingsView } from './AccountSettingsPage';
import type { AccountSettingsView } from './AccountSettingsPage';
import './AccountPage.css';
import './SignaturePersonal.css';

type AccountItem = { label: string; icon: IconName; detail: string };
const shopping: AccountItem[] = [
  { label: 'Orders', icon: 'orders', detail: 'Order history will be available when checkout and customer accounts are connected.' },
  { label: 'Wishlist', icon: 'wishlist', detail: 'Save your favourite products when the wishlist is introduced.' },
  { label: 'Vouchers', icon: 'voucher', detail: 'Your available vouchers will appear here once promotions and accounts are connected.' },
  { label: 'Buy again', icon: 'again', detail: 'Reorder your favourites once you have completed an order.' },
];
const memberBenefits: AccountItem[] = [
  { label: 'Coupons', icon: 'voucher', detail: 'Available coupons require verified promotion and customer account data.' },
  { label: 'Affiliate', icon: 'affiliate', detail: 'Affiliate programme details and earnings require an authorised integration.' },
  { label: 'Favourites', icon: 'wishlist', detail: 'Favourites will be available when the wishlist is introduced.' },
  { label: 'Reviews', icon: 'reviews', detail: 'Review history will be available with the customer and product review services.' },
];
const memberShopping: AccountItem[] = [
  shopping[0],
  shopping[3],
  { label: 'Addresses', icon: 'location', detail: 'Saved delivery addresses require a secure customer account.' },
  { label: 'Tracking', icon: 'tracking', detail: 'Order tracking requires real orders and delivery information.' },
];
const account: AccountItem[] = [
  { label: 'Personal information', icon: 'account', detail: 'Personal details will be managed through a secure signed-in account.' },
  { label: 'Delivery addresses', icon: 'location', detail: 'Saved delivery addresses will be available with customer accounts and checkout.' },
  { label: 'Membership & rewards', icon: 'wallet', detail: 'Membership details and verified rewards will appear when the membership service is connected.' },
  { label: 'Notifications', icon: 'notification', detail: 'Notification preferences will be available when customer accounts are connected.' },
  { label: 'Privacy & security', icon: 'security', detail: 'Secure account and privacy controls will be available with authentication.' },
];
const quickAccess = [memberShopping[0], memberBenefits[2], memberBenefits[0], memberShopping[3], memberShopping[1], memberShopping[2], memberBenefits[1], memberBenefits[3]];
const preferences = account.filter(item => item.icon !== 'location' && item.icon !== 'wallet');
const support: AccountItem[] = [
  { label: 'Help centre', icon: 'help', detail: 'The help centre will be added in a later development phase.' },
  { label: 'Find a store', icon: 'store', detail: 'The store locator will be added in a later development phase.' },
  { label: 'Contact us', icon: 'mail', detail: 'Verified customer support contact details will be added before launch.' },
];

export function AccountPage() {
  // Development-only view, not an authenticated session or an entitlement.
  const params = new URLSearchParams(window.location.search);
  const demoTier = readDemoSession();
  const isDemoSession = demoTier !== null;
  const isMemberPreview = isDemoSession || params.get('preview') === 'member';
  const [tier, setTier] = useState<MembershipTier>(() => demoTier ?? previewTier(params.get('tier')));
  const [notice, setNotice] = useState<string | null>(null);
  const demoProfile = readDemoProfile();
  const settingsHref = (view: AccountSettingsView) => isDemoSession ? '?view=' + view : memberPreviewHref(tier, view);
  const settingsView = params.get('view');
  function show(item: AccountItem) {
    const view: AccountSettingsView | null = item.label === 'Personal information' ? 'profile' : item.label === 'Notifications' ? 'notifications' : item.label === 'Privacy & security' ? 'privacy' : item.icon === 'location' ? 'addresses' : null;
    if (isMemberPreview && view) { window.location.assign(settingsHref(view)); return; }
    setNotice(item.detail);
  }
  const avatar = (size: number) => isDemoSession && demoProfile.avatar === 'initials' ? <span>{demoInitials(demoProfile.name)}</span> : <Icon name="account" size={size}/>;
  const signIn = () => window.location.assign('?view=signin');
  function signOut() {
    if (!clearDemoSession()) { setNotice('Unable to clear the test session. Close this browser tab to end it.'); return; }
    window.location.replace('./');
  }
  function selectTier(value: MembershipTier) {
    if (isDemoSession) {
      if (!writeDemoSession(value)) { setNotice('Unable to update the test session.'); return; }
      setTier(value);
    } else {
      setTier(value);
      window.history.replaceState(window.history.state, '', memberPreviewHref(value));
    }
  }
  if (!isDemoSession && params.get('view') === 'signin') return <DemoSignIn/>;
  if (isMemberPreview && params.get('view') === 'credit') return <StoreCreditPage tier={tier} demo={isDemoSession}/>;
  if (isMemberPreview && settingsView === 'membership') return <MembershipBenefitsPage tier={tier} demo={isDemoSession}/>;
  if (isMemberPreview && isSettingsView(settingsView)) return <AccountSettingsPage key={settingsView} view={settingsView} tier={tier} demo={isDemoSession}/>;
  return (
    <main id="main" className={isMemberPreview ? "account-page signature-personal" : "account-page"}>
      {isMemberPreview ? <div className="personal-heading"><h1>My account</h1><button type="button" className="personal-settings" aria-label="Go to preferences" onClick={() => { const section = document.getElementById('personal-preferences'); section?.scrollIntoView({block:'start', behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); section?.focus({preventScroll:true}); }}><Icon name="settings" size={22}/></button></div> : <>
        <a href="../" className="account-back"><Icon name="back" size={18}/> Continue shopping</a>
        <div className="account-page-heading"><div><p className="account-eyebrow">MY SIGNATURE</p><h1>My account</h1></div><span className="account-guest">Guest</span></div>
      </>}
      {isDemoSession && <p className="personal-test-label"><span aria-hidden="true"/> Demo account · No real membership or credit data</p>}
      {isMemberPreview && !isDemoSession && <section className="member-preview-controls" aria-label="Development membership preview">
        <div className="member-preview-heading"><div><strong>Membership design preview</strong><p>No signed-in account. All balances and membership identifiers are unavailable.</p></div><a href="./">Exit preview</a></div>
        <div className="member-tier-switch" role="group" aria-label="Preview membership tier">{membershipTiers.map(value => <button key={value} type="button" aria-pressed={tier === value} onClick={() => selectTier(value)}>{tierNames[value]}</button>)}</div>
      </section>}
      <div className="account-layout">
        <div className="account-primary" id={isMemberPreview ? "account-overview" : undefined} tabIndex={isMemberPreview ? -1 : undefined}>
          <section className="account-welcome" aria-labelledby="account-welcome-title">
            <div className="account-avatar">{avatar(30)}</div>
            <div className="personal-identity"><h2 id="account-welcome-title">{isDemoSession ? `Hello, ${demoProfile.name}!` : isMemberPreview ? "Hello, Member" : "Hello, welcome!"}</h2><p>{isDemoSession ? demoMember.email : isMemberPreview ? "Illustrative member profile" : "Your everyday wellness journey."}</p>{isMemberPreview && <button type="button" className="personal-edit" onClick={() => show(account[0])}>Edit profile <Icon name="next" size={14}/></button>}</div>
          </section>
          {isMemberPreview && <div className="personal-desktop-intro"><h2>{isDemoSession ? `Hello, ${demoProfile.name}!` : "Hello, Member"}</h2><p>Your membership and shopping, all in one place.</p></div>}
          {isMemberPreview ? <>
            <MembershipCard tier={tier} onBenefits={() => window.location.assign(isDemoSession ? '?view=membership' : memberPreviewHref(tier, 'membership'))} creditHref={isDemoSession ? '?view=credit' : memberPreviewHref(tier, 'credit')}>
              <DigitalMembershipCard tier={tier}/>
            </MembershipCard>
          </> : <section className="membership-card" aria-labelledby="membership-title">
            <div className="membership-top"><p>SIGNATURE MEMBERSHIP</p><Icon name="plant" size={25}/></div>
            <h2 id="membership-title">Wellness, rewarded.</h2>
            <p className="membership-copy">Your account and membership, all in one place.</p>
            <button className="membership-signin" type="button" onClick={signIn}>Test sign-in <Icon name="next" size={18}/></button>
            <p className="membership-preview">Real sign-in and registration coming soon.</p>
          </section>}
          {!isMemberPreview && <a className="member-preview-link" href="?preview=member">Preview member layout <Icon name="next" size={16}/></a>}
          <section className={`account-card shopping-card${isMemberPreview ? " personal-quick-access" : ""}`} aria-labelledby="shopping-title">
            <h2 id="shopping-title">{isMemberPreview ? "Quick access" : "Your shopping"}</h2>
            <div className="account-shortcuts">{(isMemberPreview ? quickAccess : shopping).map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-shortcut-icon"><Icon name={item.icon} size={23}/></span><span>{item.label}</span></button>)}</div>
          </section>
        </div>
        <div className={isMemberPreview ? "account-secondary personal-sidebar" : "account-secondary"}>
          {isMemberPreview && <div className="personal-sidebar-intro"><div className="personal-sidebar-identity"><div className="account-avatar">{avatar(24)}</div><div><strong>{isDemoSession ? demoProfile.name : 'Member preview'}</strong><p>{isDemoSession ? demoMember.email : 'Illustrative member profile'}</p></div></div><nav aria-label="Account overview"><a href="#account-overview" className="personal-overview-link" aria-current="page"><Icon name="all" size={20}/><span>Overview</span></a><a className="personal-membership-link" href={isDemoSession ? "?view=membership" : memberPreviewHref(tier,"membership")}><Icon name="plant" size={20}/><span>Membership</span></a><a className="personal-membership-link" href={isDemoSession ? "?view=credit" : memberPreviewHref(tier,"credit")}><Icon name="wallet" size={20}/><span>Store credit</span></a></nav></div>}
          <section className="account-card" id={isMemberPreview ? "personal-preferences" : undefined} tabIndex={isMemberPreview ? -1 : undefined} aria-labelledby="settings-title">
            <h2 id="settings-title">{isMemberPreview ? "Preferences" : "Account"}</h2>
            <div className="account-rows">{(isMemberPreview ? preferences : account).map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-row-icon"><Icon name={item.icon} size={21}/></span><span>{item.label}</span><Icon name="next" size={16}/></button>)}</div>
          </section>
          <section className="account-card" aria-labelledby="account-support-title">
            <h2 id="account-support-title">Support</h2>
            <div className="account-rows">{support.map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-row-icon"><Icon name={item.icon} size={21}/></span><span>{item.label}</span><Icon name="next" size={16}/></button>)}</div>
          </section>
          {isDemoSession && <button type="button" className="personal-signout" onClick={signOut}><Icon name="logout" size={20}/> Sign out</button>}
        </div>
      </div>
      <p className="account-footer">Everyday wellness, beautifully simple.<span>{isDemoSession ? 'Demo account · ' : ''}Development preview · V1.5.8.6</span></p>
      {notice && <div className="account-notice" role="region" aria-label="Feature availability"><p role="status">{notice}</p><button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><Icon name="close" size={20}/></button></div>}
    </main>
  );
}
