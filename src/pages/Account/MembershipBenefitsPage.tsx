import { useEffect, useState } from 'react';
import { AnimatedDisclosure } from '../../components/AnimatedDisclosure/AnimatedDisclosure';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import { membershipTiers, tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';
import { benefits, benefitValue, nextTier, requirementPurchases, requirementSpending, tierRequirements, qualificationMonths, membershipTerms } from './membershipRules';
import { memberPreviewHref } from './storeCredit';
import { clearDemoSession, demoInitials, readDemoProfile } from './demoSession';
import './MembershipBenefitsPage.css';

const navItems = [
  { view:'membership', label:'Membership', icon:'plant' },
  { view:'profile', label:'Personal information', icon:'account' },
  { view:'addresses', label:'Delivery addresses', icon:'location' },
  { view:'notifications', label:'Notifications', icon:'notification' },
  { view:'privacy', label:'Privacy & security', icon:'security' },
] as const satisfies readonly { view: string; label: string; icon: IconName }[];

export function MembershipBenefitsPage({tier, demo}: {tier: MembershipTier; demo: boolean}) {
  const [notice,setNotice] = useState('');
  const profile = readDemoProfile();
  const next = nextTier(tier);
  const back = demo ? './' : memberPreviewHref(tier);
  const birthday = benefitValue('birthday',tier);
  const cashback = benefitValue('cashback',tier);
  const unlocks = next ? benefits.filter(b=>b.values[next] !== null && b.values[next] !== b.values[tier]) : [];
  useEffect(()=>{
    const title = document.title;
    document.title = 'Membership | Signature Market';
    window.scrollTo(0,0);
    return ()=>{document.title=title;};
  },[]);
  return <main id="main" className="account-page rewards-page signature-personal">
    <a className="account-back rewards-desktop-back" href={back}><Icon name="back" size={18}/> Back to my account</a>
    <div className="rewards-layout">
      <aside className="account-card rewards-sidebar" aria-label="Account navigation">
        <div className="personal-sidebar-identity"><div className="account-avatar">{demo && profile.avatar==='initials'?demoInitials(profile.name):<Icon name="account" size={24}/>}</div><div><strong>{demo?profile.name:'Member preview'}</strong><p>My account</p></div></div>
        <nav aria-label="Account sections">
          <a href={back}><Icon name="all" size={20}/><span>Overview</span></a>
          {navItems.map(item=><a key={item.view} href={demo?'?view='+item.view:memberPreviewHref(tier,item.view)} aria-current={item.view==='membership'?'page':undefined}><Icon name={item.icon} size={20}/><span>{item.label}</span></a>)}
        </nav>
        <div className="rewards-side-support"><p>SUPPORT</p><a href={back+'#account-support-title'}><Icon name="help" size={20}/><span>Help & support</span></a></div>
        {demo&&<button className="rewards-signout" type="button" onClick={()=>{if(clearDemoSession())window.location.replace('./');else setNotice('Unable to clear the demo session. Close this tab to end it.');}}><Icon name="logout" size={20}/> Sign out</button>}
      </aside>
      <div className="rewards-workspace">
        <div className="rewards-heading"><p className="account-eyebrow">SIGNATURE REWARDS</p><h1>Your membership</h1><p>Enjoy more with every purchase.</p></div>
        <div className="rewards-overview">
          <section className="membership-card member-tier-card rewards-tier-card" data-tier={tier} aria-labelledby="rewards-current-title">
            <div className="membership-top"><p>CURRENT TIER · {demo?'DEMO':'PREVIEW'}</p><Icon name="plant" size={25}/></div>
            <h2 id="rewards-current-title">{tierNames[tier]}</h2>
            <div className="rewards-tier-stats"><div><strong>{birthday}</strong><span>Birthday discount</span></div><div><strong className={!cashback?'rewards-no-cashback':undefined}>{cashback??'Not included'}</strong><span>Store credit cashback</span></div></div>
          </section>
          <section className="account-card rewards-milestone" aria-labelledby="rewards-milestone-title">
            <div className="rewards-section-heading"><h2 id="rewards-milestone-title">{next?'Next milestone':'Your highest tier'}</h2><Icon name={next?'again':'new'} size={22}/></div>
            <ol className="rewards-steps" aria-label="Membership tier order">{membershipTiers.map((value,i)=><li key={value} data-tier={value} data-reached={i<=membershipTiers.indexOf(tier)} aria-current={value===tier?'step':undefined}><span className="rewards-step-dot" aria-hidden="true">{i+1}</span><span>{tierNames[value]}</span></li>)}</ol>
            {next ? <>
              <h3>Unlock {tierNames[next]}</h3>
              <div className="rewards-progress"><div><span>Qualifying spending</span><strong>RM — / {requirementSpending(next)}</strong></div><span className="rewards-unavailable-track" aria-hidden="true"/></div>
              <div className="rewards-progress"><div><span>Qualifying purchases</span><strong>— / {tierRequirements[next].purchases}</strong></div><span className="rewards-unavailable-track" aria-hidden="true"/></div>
              <p className="rewards-muted">Progress unavailable. Both requirements must be met based on the past {qualificationMonths} months.</p>
              <div className="rewards-unlocks"><h3>What you'll unlock</h3>{unlocks.map(b=><div key={b.id}><Icon name={b.icon} size={17}/><span>{b.values[next]==='Included'?b.label:b.values[next]+' · '+b.label}</span></div>)}</div>
            </> : <p className="rewards-highest">Platinum is the highest tier. Explore your privileges below. Your real account status is not connected.</p>}
          </section>
        </div>
        <section className="account-card rewards-privileges" aria-labelledby="rewards-privileges-title">
          <h2 id="rewards-privileges-title">Your privileges</h2>
          <div className="rewards-benefits">{benefits.filter(b=>b.values[tier]!==null).map(b=><div className="rewards-benefit" key={b.id}><span className="rewards-benefit-icon"><Icon name={b.icon} size={22}/></span><div><h3>{b.label}{b.values[tier]!=='Included'&&<span className="rewards-benefit-value"> · {b.values[tier]}</span>}</h3><p>{b.detail}</p></div></div>)}</div>
        </section>
        <div className="account-card rewards-disclosures">
          <AnimatedDisclosure heading={<><Icon name="all" size={22}/><span><strong>Compare all tiers</strong><small>Blue, Gold and Platinum</small></span><i className="rewards-chevron" aria-hidden="true"/></>}>
            <div className="rewards-comparison"><table><caption>Membership benefits and qualification requirements</caption><thead><tr><th scope="col">Benefit</th>{membershipTiers.map(t=><th key={t} scope="col" data-tier={t} className={t===tier?'rewards-current-column':undefined}>{tierNames[t]}</th>)}</tr></thead><tbody>{benefits.map(b=><tr key={b.id}><th scope="row">{b.label}</th>{membershipTiers.map(t=><td key={t} className={t===tier?'rewards-current-column':undefined}>{b.values[t]==='Included'?<span aria-label="Included" className="rewards-included">✓</span>:b.values[t]??<span aria-label="Not included">—</span>}</td>)}</tr>)}<tr><th scope="row">Purchases (12 months)</th>{membershipTiers.map(t=><td key={t} className={t===tier?'rewards-current-column':undefined}>{requirementPurchases(t)}</td>)}</tr><tr><th scope="row">Spending (12 months)</th>{membershipTiers.map(t=><td key={t} className={t===tier?'rewards-current-column':undefined}>{requirementSpending(t)}</td>)}</tr></tbody></table></div>
          </AnimatedDisclosure>
          <AnimatedDisclosure heading={<><Icon name="security" size={22}/><span><strong>Membership terms</strong><small>Eligibility and restrictions</small></span><i className="rewards-chevron" aria-hidden="true"/></>}><ul className="rewards-terms">{membershipTerms.map(term=><li key={term}>{term}</li>)}</ul></AnimatedDisclosure>
        </div>
        <a href="../" className="rewards-shop"><Icon name="bag" size={21}/> Continue shopping</a>
        <p className="rewards-footnote">Development preview · V1.5.8.4. Benefits and requirements follow the supplied membership reference. Current policy validity and live account progress are not verified.</p>
        {notice&&<p role="status" className="rewards-muted">{notice}</p>}
      </div>
    </div>
  </main>;
}
