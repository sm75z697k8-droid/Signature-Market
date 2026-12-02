import { useEffect, useState } from 'react';
import { Icon } from '../../components/Icon';
import { AnimatedDisclosure } from '../../components/AnimatedDisclosure/AnimatedDisclosure';
import { AccountSectionSidebar } from './AccountSectionSidebar';
import { formatStoreCredit, memberPreviewHref } from './storeCredit';
import type { MembershipTier } from './membershipTiers';
import './StoreCreditPage.css';

const filters = [{id:'all',label:'All'},{id:'earned',label:'Earned'},{id:'spent',label:'Spent'}] as const;
type Filter = typeof filters[number]['id'];

function CreditDirection({spent=false}:{spent?:boolean}){
  return <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{spent?<path d="M5 15 15 5M5 5h10v10"/>:<path d="M15 5 5 15M5 5v10h10"/>}</svg>;
}

function ActivityIcon(){
  return <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8M8 16h4"/></svg>;
}

export function StoreCreditPage({tier,demo=false}:{tier:MembershipTier;demo?:boolean}) {
  const [filter,setFilter]=useState<Filter>('all');
  const selected=filters.findIndex(item=>item.id===filter);
  const back=demo?'./':memberPreviewHref(tier);
  const historyLabel=filter==='earned'?'Earned credit history':filter==='spent'?'Spent credit history':'Transaction history';
  useEffect(()=>{
    const title=document.title;
    document.title='Store credit | Signature Market';
    window.scrollTo(0,0);
    return ()=>{document.title=title;};
  },[]);
  return <main id="main" className="account-page credit-page">
    <a className="account-back credit-desktop-back" href={back}><Icon name="back" size={18}/> Back to my account</a>
    <div className="wallet-layout">
      <AccountSectionSidebar tier={tier} demo={demo} active="credit"/>
      <div className="wallet-workspace">
        <div className="wallet-heading"><p className="account-eyebrow">SIGNATURE WALLET</p><h1>Your store credit</h1><p>Manage your credit and transactions.</p></div>
        <div className="credit-layout">
          <section className="credit-balance" aria-labelledby="credit-balance-title">
            <div className="credit-balance-top"><h2 id="credit-balance-title">Available balance</h2><span className="credit-wallet-icon"><Icon name="wallet" size={24}/></span></div>
            <strong className="credit-balance-amount">{formatStoreCredit()}</strong>
            <p>Balance unavailable</p>
            <div className="credit-totals">
              <div><span><CreditDirection/> Credit earned</span><strong>{formatStoreCredit()}</strong></div>
              <div><span><CreditDirection spent/> Credit spent</span><strong>{formatStoreCredit()}</strong></div>
            </div>
          </section>
          <section className="credit-activity" aria-labelledby="credit-history-title">
            <h2 id="credit-history-title">Activity</h2>
            <div className="account-card credit-history">
              <div className="credit-filters" data-selected={selected} role="group" aria-label="Filter credit history">
                <span className="credit-filter-indicator" aria-hidden="true"/>
                {filters.map(item=><button key={item.id} type="button" aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}
              </div>
              <div className="credit-history-empty" role="status">
                <div className="credit-empty-icon"><ActivityIcon/></div>
                <h3>{historyLabel} unavailable</h3>
                <p>Your activity will appear here when your account is connected.</p>
              </div>
            </div>
          </section>
          <section className="credit-information" aria-labelledby="credit-info-title">
            <h2 id="credit-info-title">About store credit</h2>
            <div className="account-card credit-disclosures">
              <AnimatedDisclosure heading={<><span className="credit-info-icon"><Icon name="notification" size={22}/></span><span className="credit-info-copy"><strong>Credit expiration</strong><small>Expiry information</small></span><span className="credit-chevron" aria-hidden="true"/></>}>
                <p>Expiration dates and rules are not yet available. Applicable expiry information will appear once verified.</p>
              </AnimatedDisclosure>
              <AnimatedDisclosure heading={<><span className="credit-info-icon"><Icon name="bag" size={22}/></span><span className="credit-info-copy"><strong>Using your store credit</strong><small>Redemption and eligibility</small></span><span className="credit-chevron" aria-hidden="true"/></>}>
                <p>Online checkout support is planned. Redemption limits, eligible purchases and other conditions require confirmation.</p>
              </AnimatedDisclosure>
            </div>
          </section>
          <a href="../" className="credit-shop"><Icon name="bag" size={20}/> Continue shopping</a>
        </div>
        <p className="credit-footnote">Development preview · V1.5.8.6<br/>Account not connected. No real balance, transactions or redemption available.</p>
      </div>
    </div>
  </main>;
}
