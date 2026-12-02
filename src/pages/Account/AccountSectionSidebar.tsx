import { useState } from 'react';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import { memberPreviewHref } from './storeCredit';
import type { MembershipTier } from './membershipTiers';
import { clearDemoSession, demoInitials, readDemoProfile } from './demoSession';
import './AccountSectionSidebar.css';

const items = [
  {view:'membership',label:'Membership',icon:'plant'},
  {view:'credit',label:'Store credit',icon:'wallet'},
  {view:'profile',label:'Personal information',icon:'account'},
  {view:'addresses',label:'Delivery addresses',icon:'location'},
  {view:'notifications',label:'Notifications',icon:'notification'},
  {view:'privacy',label:'Privacy & security',icon:'security'},
] as const satisfies readonly {view:string;label:string;icon:IconName}[];

export function AccountSectionSidebar({tier,demo,active}: {tier:MembershipTier;demo:boolean;active:'membership'|'credit'}) {
  const [notice,setNotice]=useState('');
  const profile=readDemoProfile();
  const back=demo?'./':memberPreviewHref(tier);
  return <aside className="account-card account-section-sidebar" aria-label="Account navigation">
    <div className="section-sidebar-identity"><div className="account-avatar">{demo&&profile.avatar==='initials'?demoInitials(profile.name):<Icon name="account" size={24}/>}</div><div><strong>{demo?profile.name:'Member preview'}</strong><p>My account</p></div></div>
    <nav aria-label="Account sections">
      <a href={back}><Icon name="all" size={20}/><span>Overview</span></a>
      {items.map(item=><a key={item.view} href={demo?'?view='+item.view:memberPreviewHref(tier,item.view)} aria-current={active===item.view?'page':undefined}><Icon name={item.icon} size={20}/><span>{item.label}</span></a>)}
    </nav>
    <div className="section-sidebar-support"><p>SUPPORT</p><a href={back+'#account-support-title'}><Icon name="help" size={20}/><span>Help & support</span></a></div>
    {demo&&<button className="section-sidebar-signout" type="button" onClick={()=>{if(clearDemoSession())window.location.replace('./');else setNotice('Unable to clear the demo session. Close this tab to end it.');}}><Icon name="logout" size={20}/> Sign out</button>}
    {notice&&<p role="status" className="section-sidebar-notice">{notice}</p>}
  </aside>;
}
