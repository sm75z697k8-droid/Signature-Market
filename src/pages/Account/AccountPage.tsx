import { useState } from 'react';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import { MembershipCard } from './MembershipCard';
import { membershipTiers, tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';
import './AccountPage.css';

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
  { label: 'Addresses', icon: 'store', detail: 'Saved delivery addresses require a secure customer account.' },
  { label: 'Tracking', icon: 'tracking', detail: 'Order tracking requires real orders and delivery information.' },
];
const account: AccountItem[] = [
  { label: 'Personal information', icon: 'account', detail: 'Personal details will be managed through a secure signed-in account.' },
  { label: 'Delivery addresses', icon: 'store', detail: 'Saved delivery addresses will be available with customer accounts and checkout.' },
  { label: 'Membership & rewards', icon: 'wallet', detail: 'Membership details and verified rewards will appear when the membership service is connected.' },
  { label: 'Notifications', icon: 'notification', detail: 'Notification preferences will be available when customer accounts are connected.' },
  { label: 'Privacy & security', icon: 'security', detail: 'Secure account and privacy controls will be available with authentication.' },
];
const support: AccountItem[] = [
  { label: 'Help centre', icon: 'help', detail: 'The help centre will be added in a later development phase.' },
  { label: 'Find a store', icon: 'store', detail: 'The store locator will be added in a later development phase.' },
  { label: 'Contact us', icon: 'mail', detail: 'Verified customer support contact details will be added before launch.' },
];

export function AccountPage() {
  // Development-only view, not an authenticated session or an entitlement.
  const isMemberPreview = new URLSearchParams(window.location.search).get('preview') === 'member';
  const [tier, setTier] = useState<MembershipTier>('blue');
  const [notice, setNotice] = useState<string | null>(null);
  const show = (item: AccountItem) => setNotice(item.detail);
  const signIn = () => setNotice('Sign-in and registration are not available yet. No account or personal information is collected in this preview.');
  return (
    <main id="main" className="account-page">
      <a href="../" className="account-back"><Icon name="back" size={18}/> Continue shopping</a>
      <div className="account-page-heading">
        <div><p className="account-eyebrow">MY SIGNATURE</p><h1>My account</h1></div>
        <span className="account-guest">{isMemberPreview ? "Member preview" : "Guest"}</span>
      </div>
      {isMemberPreview && <section className="member-preview-controls" aria-label="Development membership preview">
        <div className="member-preview-heading"><div><strong>Membership design preview</strong><p>No signed-in account. All balances and membership identifiers are unavailable.</p></div><a href="./">Exit preview</a></div>
        <div className="member-tier-switch" role="group" aria-label="Preview membership tier">{membershipTiers.map(value => <button key={value} type="button" aria-pressed={tier === value} onClick={() => setTier(value)}>{tierNames[value]}</button>)}</div>
      </section>}
      <div className="account-layout">
        <div className="account-primary">
          <section className="account-welcome" aria-labelledby="account-welcome-title">
            <div className="account-avatar"><Icon name="account" size={30}/></div>
            <div><h2 id="account-welcome-title">{isMemberPreview ? "Hello, Member" : "Hello, welcome!"}</h2><p>{isMemberPreview ? "Illustrative member profile" : "Your everyday wellness journey."}</p></div>
          </section>
          {isMemberPreview ? <>
            <MembershipCard tier={tier} onBenefits={() => setNotice('Tier benefits and qualification requirements have not yet been verified.')} onCredit={() => setNotice('Store credit balance and transaction history require an authorised account service.')}/>
            <details className="digital-member-card">
              <summary><span className="digital-member-icon"><Icon name="barcode" size={24}/></span><span className="digital-member-copy"><strong>Digital membership card</strong><small>Tap to view membership card</small></span><span className="digital-member-chevron"><Icon name="next" size={18}/></span></summary>
              <div className="digital-member-empty"><Icon name="barcode" size={36}/><strong>Barcode unavailable</strong><p>Your real membership barcode will appear here after secure account integration. This preview cannot be scanned or used in store.</p></div>
            </details>
            <section className="account-card shopping-card" aria-labelledby="benefits-title"><h2 id="benefits-title">Your benefits</h2><div className="account-shortcuts">{memberBenefits.map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-shortcut-icon"><Icon name={item.icon} size={23}/></span><span>{item.label}</span></button>)}</div></section>
          </> : <section className="membership-card" aria-labelledby="membership-title">
            <div className="membership-top"><p>SIGNATURE MEMBERSHIP</p><Icon name="plant" size={25}/></div>
            <h2 id="membership-title">Wellness, rewarded.</h2>
            <p className="membership-copy">Your account and membership, all in one place.</p>
            <button className="membership-signin" type="button" onClick={signIn}>Sign in or register <Icon name="next" size={18}/></button>
            <p className="membership-preview">Account access coming soon.</p>
          </section>}
          {!isMemberPreview && <a className="member-preview-link" href="?preview=member">Preview member layout <Icon name="next" size={16}/></a>}
          <section className="account-card shopping-card" aria-labelledby="shopping-title">
            <h2 id="shopping-title">Your shopping</h2>
            <div className="account-shortcuts">{(isMemberPreview ? memberShopping : shopping).map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-shortcut-icon"><Icon name={item.icon} size={23}/></span><span>{item.label}</span></button>)}</div>
          </section>
        </div>
        <div className="account-secondary">
          <section className="account-card" aria-labelledby="settings-title">
            <h2 id="settings-title">Account</h2>
            <div className="account-rows">{account.map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-row-icon"><Icon name={item.icon} size={21}/></span><span>{item.label}</span><Icon name="next" size={16}/></button>)}</div>
          </section>
          <section className="account-card" aria-labelledby="account-support-title">
            <h2 id="account-support-title">Support</h2>
            <div className="account-rows">{support.map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-row-icon"><Icon name={item.icon} size={21}/></span><span>{item.label}</span><Icon name="next" size={16}/></button>)}</div>
          </section>
        </div>
      </div>
      <p className="account-footer">Everyday wellness, beautifully simple.<span>Development preview · V1.5.1</span></p>
      {notice && <div className="account-notice" role="region" aria-label="Feature availability"><p role="status">{notice}</p><button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><Icon name="close" size={20}/></button></div>}
    </main>
  );
}
