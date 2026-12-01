import { useState, useEffect } from 'react';
import { Icon } from '../../components/Icon';
import logo from '../../assets/logo.png';
import { demoMember, writeDemoSession } from './demoSession';
import { membershipTiers, tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';
import './DemoSignIn.css';

export function DemoSignIn() {
  const [tier, setTier] = useState<MembershipTier>('blue');
  const [error, setError] = useState(false);
  useEffect(() => {
    const old = document.title;
    document.title = 'Test sign-in | Signature Market';
    return () => { document.title = old; };
  }, []);
  function signIn() {
    if (!writeDemoSession(tier)) { setError(true); return; }
    window.location.replace('./');
  }
  return (
    <main id="main" className="account-page demo-signin-page">
      <a className="account-back" href="./"><Icon name="back" size={18}/> Back to my account</a>
      <section className="demo-signin-card" aria-labelledby="demo-signin-title">
        <div className="demo-signin-brand"><img src={logo} width="660" height="94" alt="Signature Market"/></div>
        <span className="demo-signin-label">DEVELOPMENT TEST</span>
        <h1 id="demo-signin-title">Welcome back.</h1>
        <p className="demo-signin-intro">Experience the member account, just as a customer would.</p>
        <div className="demo-signin-identity"><span className="account-avatar"><Icon name="account" size={27}/></span><div><strong>{demoMember.name}</strong><span>{demoMember.email}</span></div></div>
        <fieldset className="demo-tier-field"><legend>Choose a test membership</legend><div className="member-tier-switch">{membershipTiers.map(value => <button key={value} type="button" aria-pressed={tier === value} onClick={() => setTier(value)}>{tierNames[value]}</button>)}</div></fieldset>
        <button type="button" className="demo-signin-submit" onClick={signIn}>Sign in as demo member <Icon name="next" size={18}/></button>
        {error && <p role="alert" className="demo-signin-error">Browser session storage is unavailable. You can still use the member layout preview from the account page.</p>}
        <p className="demo-signin-disclaimer"><Icon name="security" size={19}/><span>Test only. No real email, password or account data is collected. This does not authenticate you with Signature Market.</span></p>
      </section>
    </main>
  );
}
