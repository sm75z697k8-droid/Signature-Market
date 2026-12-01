import { useState } from 'react';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import './AccountPage.css';

type AccountItem = { label: string; icon: IconName; detail: string };
const shopping: AccountItem[] = [
  { label: 'Orders', icon: 'orders', detail: 'Order history will be available when checkout and customer accounts are connected.' },
  { label: 'Wishlist', icon: 'wishlist', detail: 'Save your favourite products when the wishlist is introduced.' },
  { label: 'Vouchers', icon: 'voucher', detail: 'Your available vouchers will appear here once promotions and accounts are connected.' },
  { label: 'Buy again', icon: 'again', detail: 'Reorder your favourites once you have completed an order.' },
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
  const [notice, setNotice] = useState<string | null>(null);
  const show = (item: AccountItem) => setNotice(item.detail);
  const signIn = () => setNotice('Sign-in and registration are not available yet. No account or personal information is collected in this preview.');
  return (
    <main id="main" className="account-page">
      <a href="../" className="account-back"><Icon name="back" size={18}/> Continue shopping</a>
      <div className="account-page-heading">
        <div><p className="account-eyebrow">MY SIGNATURE</p><h1>My account</h1></div>
        <span className="account-guest">Guest</span>
      </div>
      <div className="account-layout">
        <div className="account-primary">
          <section className="account-welcome" aria-labelledby="account-welcome-title">
            <div className="account-avatar"><Icon name="account" size={30}/></div>
            <div><h2 id="account-welcome-title">Hello, welcome!</h2><p>Your everyday wellness journey.</p></div>
          </section>
          <section className="membership-card" aria-labelledby="membership-title">
            <div className="membership-top"><p>SIGNATURE MEMBERSHIP</p><Icon name="plant" size={25}/></div>
            <h2 id="membership-title">Wellness, rewarded.</h2>
            <p className="membership-copy">Your account and membership, all in one place.</p>
            <button className="membership-signin" type="button" onClick={signIn}>Sign in or register <Icon name="next" size={18}/></button>
            <p className="membership-preview">Account access coming soon.</p>
          </section>
          <section className="account-card shopping-card" aria-labelledby="shopping-title">
            <h2 id="shopping-title">Your shopping</h2>
            <div className="account-shortcuts">{shopping.map(item => <button type="button" key={item.label} onClick={() => show(item)}><span className="account-shortcut-icon"><Icon name={item.icon} size={23}/></span><span>{item.label}</span></button>)}</div>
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
      <p className="account-footer">Everyday wellness, beautifully simple.<span>Development preview · V1.5</span></p>
      {notice && <div className="account-notice" role="region" aria-label="Feature availability"><p role="status">{notice}</p><button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><Icon name="close" size={20}/></button></div>}
    </main>
  );
}
