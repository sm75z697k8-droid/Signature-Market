import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import { AnimatedDisclosure } from '../AnimatedDisclosure/AnimatedDisclosure';
import logo from '../../assets/logo.png';
import { helpLink,storesLink,footerGroups,legalLinks,socialLinks,appLinks,enabledPayments } from './footerConfig';
import type { FooterLink,FooterVariant } from './footerConfig';
import './SiteFooter.css';

function ExternalArrow({up=false}:{up?:boolean}) {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{up?<path d="M12 20V4m-6 6 6-6 6 6"/>:<path d="M7 17 17 7M7 7h10v10"/>}</svg>;
}
function FooterAnchor({link,children,className}:{link:FooterLink;children?:ReactNode;className?:string}) {
  return <a className={className} href={link.href} target={link.external?'_blank':undefined} rel={link.external?'noopener noreferrer':undefined}>{children??link.label}{link.external&&<span className="footer-sr-only"> (opens in a new tab)</span>}</a>;
}
function LinkList({links}:{links:readonly FooterLink[]}) {
  return <ul>{links.map(link=><li key={link.href}><FooterAnchor link={link}/></li>)}</ul>;
}
function SocialIcon({name}:{name:string}) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name==='Facebook'?<path d="M14 21v-8h3l.5-3H14V8c0-1.5.5-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8"/>:name==='Instagram'?<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>:<><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></>}</svg>;
}
function LegalLinks(){return <nav className="footer-legal" aria-label="Original site policies">{legalLinks.map(link=><FooterAnchor key={link.href} link={link}/>)}</nav>}
function BackToTop(){
  return <button type="button" className="footer-top" onClick={()=>{window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}}>Back to top <ExternalArrow up/></button>;
}
export function SiteFooter({variant}:{variant:FooterVariant}){
  if(variant!=='full') return <footer className={`site-footer footer-${variant}`} aria-label="Site footer">
    <div className="footer-inner footer-small-inner">
      <FooterAnchor link={helpLink} className="footer-small-help"><Icon name="help" size={20}/><span>{variant==='compact'?'Need help with your account?':'Need help?'}</span><Icon name="next" size={16}/></FooterAnchor>
      <LegalLinks/>
      <p className="footer-copyright">© {new Date().getFullYear()} Signature Market</p>
      <p className="footer-preview-note">Development preview · Links refer to the original Signature Market services.</p>
    </div>
  </footer>;
  return <footer className="site-footer footer-full" aria-label="Site footer">
    <section className="footer-assistance"><div className="footer-inner footer-assistance-inner">
      <h2>Here for your wellness journey.</h2>
      <div className="footer-assistance-links">
        {[{link:helpLink,icon:'help',title:'Get support',detail:"We're here to help"},{link:storesLink,icon:'location',title:'Find a store',detail:'Visit us in person'}].map(item=><FooterAnchor key={item.link.href} link={item.link} className="footer-assistance-card"><span className="footer-assistance-icon"><Icon name={item.icon as 'help'|'location'} size={24}/></span><span className="footer-assistance-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><ExternalArrow/></FooterAnchor>)}
      </div>
    </div></section>
    <div className="footer-body"><div className="footer-inner">
      <div className="footer-columns">
        <div className="footer-brand">
          <a href="/" className="footer-logo"><img src={logo} alt="Signature Market home" width={660} height={94} loading="lazy"/></a>
          <p>Making healthy living affordable, accessible and enjoyable for everyone.</p>
          <nav className="footer-social" aria-label="Signature Market social media">{socialLinks.map(link=><a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label+' (opens in a new tab)'}><SocialIcon name={link.label}/></a>)}</nav>
        </div>
        <nav className="footer-mobile-groups" aria-label="Footer navigation">{footerGroups.map(group=><AnimatedDisclosure key={group.title} className="footer-group" heading={<><span>{group.title}</span><span className="footer-plus" aria-hidden="true"/></>}><LinkList links={group.links}/></AnimatedDisclosure>)}</nav>
        <nav className="footer-desktop-groups" aria-label="Footer navigation">{footerGroups.map(group=><section key={group.title}><h3>{group.title}</h3><LinkList links={group.links}/></section>)}</nav>
      </div>
      <div className="footer-app-row"><div><h3>Take wellness with you.</h3><p>Explore the official Signature Market app.</p></div><div className="footer-app-links">{appLinks.map(link=><FooterAnchor key={link.href} link={link} className="footer-app-link"><span>{link.label}</span><ExternalArrow/></FooterAnchor>)}</div></div>
      {enabledPayments.length>0&&<section className="footer-payments"><h3>Payment methods</h3><div>{enabledPayments.map(method=><img key={method.label} src={method.asset} alt={method.label} loading="lazy" width="76" height="32"/>)}</div></section>}
    </div></div>
    <div className="footer-closing"><div className="footer-inner footer-closing-inner">
      <p className="footer-region">Malaysia · MYR</p><BackToTop/><LegalLinks/><p className="footer-copyright">© {new Date().getFullYear()} Signature Market</p>
      <p className="footer-preview-note">Development preview · External links refer to the original Signature Market services.</p>
    </div></div>
  </footer>;
}
