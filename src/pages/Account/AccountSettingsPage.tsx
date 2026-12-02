import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatedDisclosure } from '../../components/AnimatedDisclosure/AnimatedDisclosure';
import { Icon } from '../../components/Icon';
import type { IconName } from '../../components/Icon';
import { clearDemoSession, demoMember, readDemoProfile, resetDemoProfile, writeDemoProfile } from './demoSession';
import type { DemoProfile } from './demoSession';
import { avatars, avatarDetails } from './avatars';
import type { AvatarId } from './avatars';
import { MemberAvatar } from './MemberAvatar';
import { memberPreviewHref } from './storeCredit';
import type { MembershipTier } from './membershipTiers';
import './AccountSettingsPage.css';

const sections = [
  { id: 'profile', label: 'Personal information', icon: 'account' },
  { id: 'addresses', label: 'Delivery addresses', icon: 'location' },
  { id: 'notifications', label: 'Notifications', icon: 'notification' },
  { id: 'privacy', label: 'Privacy & security', icon: 'security' },
] as const satisfies readonly { id: string; label: string; icon: IconName }[];
export type AccountSettingsView = typeof sections[number]['id'];
export function isSettingsView(value: string | null): value is AccountSettingsView {
  return sections.some(item => item.id === value);
}
const notificationOptions = [
  { key: 'orderUpdates', label: 'Order updates', detail: 'Delivery and order status preferences.' },
  { key: 'offers', label: 'Offers and promotions', detail: 'Product campaigns and special offers.' },
  { key: 'membershipUpdates', label: 'Membership updates', detail: 'Membership news and rewards.' },
] as const;

export function AccountSettingsPage({ view, demo, tier }: { view: AccountSettingsView; demo: boolean; tier: MembershipTier }) {
  const [saved, setSaved] = useState(readDemoProfile);
  const [draft, setDraft] = useState(saved);
  const [avatarChoice,setAvatarChoice] = useState<AvatarId>(saved.avatar);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const avatarDialog = useRef<HTMLDialogElement>(null);
  const avatarTrigger = useRef<HTMLButtonElement>(null);
  const unlock = useRef<(() => void) | null>(null);
  const active = sections.find(item => item.id === view)!;
  const overviewHref = demo ? './' : memberPreviewHref(tier);
  const hrefFor = (next: AccountSettingsView) => demo ? '?view=' + next : memberPreviewHref(tier, next);
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);
  useEffect(() => {
    const previous = document.title;
    document.title = active.label + ' | Signature Market';
    return () => { document.title = previous; };
  }, [active.label]);
  useEffect(() => {
    if (!dirty) return;
    function warn(event: BeforeUnloadEvent) { event.preventDefault(); event.returnValue = ''; }
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);
  useEffect(() => () => { unlock.current?.(); unlock.current = null; }, []);
  function openAvatar() {
    const dialog = avatarDialog.current;
    if (!demo || !dialog || dialog.open) return;
    setAvatarChoice(draft.avatar);
    // Dismiss the keyboard before measuring Safari's visible viewport.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const body = document.body;
    const root = document.documentElement;
    const x = window.scrollX, y = window.scrollY;
    const before = {position:body.style.position,top:body.style.top,left:body.style.left,width:body.style.width,overflow:body.style.overflow};
    const rootOverflow = root.style.overflow;
    const viewport = window.visualViewport;
    function syncViewport() {
      // Measure the actual visible viewport, including Safari toolbar changes.
      dialog!.style.setProperty('--sheet-top', `${viewport?.offsetTop ?? 0}px`);
      dialog!.style.setProperty('--sheet-left', `${viewport?.offsetLeft ?? 0}px`);
      dialog!.style.setProperty('--sheet-width', `${viewport?.width ?? window.innerWidth}px`);
      dialog!.style.setProperty('--sheet-height', `${viewport?.height ?? window.innerHeight}px`);
    }
    Object.assign(body.style,{position:'fixed',top:`-${y}px`,left:`-${x}px`,width:'100%',overflow:'hidden'});
    root.style.overflow = 'hidden';
    syncViewport();
    viewport?.addEventListener('resize',syncViewport);
    viewport?.addEventListener('scroll',syncViewport);
    window.addEventListener('resize',syncViewport);
    unlock.current = () => {
      viewport?.removeEventListener('resize',syncViewport);
      viewport?.removeEventListener('scroll',syncViewport);
      window.removeEventListener('resize',syncViewport);
      Object.assign(body.style,before);
      root.style.overflow = rootOverflow;
      window.scrollTo(x,y);
    };
    try {
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>('.settings-sheet-heading button')?.focus({preventScroll:true});
      syncViewport();
    } catch {
      unlock.current?.(); unlock.current = null;
      setError(true); setFeedback('Unable to open the avatar picker. Please try again.');
    }
  }
  function restoreAvatarPage() {
    if (!unlock.current) return;
    const release = unlock.current; unlock.current = null;
    release();
    avatarTrigger.current?.focus({preventScroll:true});
  }
  function closeAvatar() {
    avatarDialog.current?.close();
    restoreAvatarPage();
  }
  function update<K extends keyof DemoProfile>(key: K, value: DemoProfile[K]) {
    setDraft(current => ({ ...current, [key]: value }));
    setFeedback('');
    setError(false);
  }
  function save() {
    if (!demo) return;
    const next = { ...draft, name: draft.name.trim() };
    if (!next.name || next.name.length > 60) {
      setError(true); setFeedback('Enter a test display name between 1 and 60 characters.'); return;
    }
    if (!writeDemoProfile(next)) {
      setError(true); setFeedback('Unable to save test settings in this browser tab.'); return;
    }
    setSaved(next); setDraft(next); setError(false);
    setFeedback('Changes saved for this demo session only.');
  }
  function reset() {
    if (!resetDemoProfile()) { setError(true); setFeedback('Unable to reset this test profile.'); return; }
    const next = readDemoProfile();
    setSaved(next); setDraft(next); setConfirmReset(false); setError(false);
    setFeedback('Demo settings restored to their defaults.');
  }
  function signOut() {
    if (clearDemoSession()) window.location.replace('./');
    else { setError(true); setFeedback('Unable to clear the test session. Close this tab to end it.'); }
  }
  const selectedAvatar = avatarDetails(avatarChoice);
  const draftAvatar = avatarDetails(draft.avatar);
  return <main id="main" className="account-page account-settings-page">
    <a href={overviewHref} className="account-back settings-desktop-back"><Icon name="back" size={18}/> Back to my account</a>
    <div className="account-page-heading"><div><p className="account-eyebrow">MY SIGNATURE</p><h1>{active.label}</h1></div><span className="account-guest">{demo ? 'Demo account' : 'Preview'}</span></div>
    <p className="settings-test-note"><Icon name="security" size={18}/>{demo ? 'Demo only. Use fictional details. Changes stay in this browser tab.' : 'Read-only preview. Sign in to the demo to edit.'}</p>
    <div className="settings-layout">
      <div className="settings-selector" role="group" aria-labelledby="settings-selector-label">
        <p id="settings-selector-label" className="settings-selector-label">Account settings</p>
        <AnimatedDisclosure className="settings-mobile-nav account-card" heading={<><span className="settings-selector-icon"><Icon name={active.icon} size={22}/></span><strong className="settings-selector-title">{active.label}</strong><span className="settings-selector-chevron" aria-hidden="true"><span className="settings-chevron"/></span></>}>
        <nav aria-label="Account settings menu">{sections.map(item => <a key={item.id} href={hrefFor(item.id)} aria-current={view === item.id ? 'page' : undefined}><Icon name={item.icon} size={20}/><span>{item.label}</span>{view === item.id && <span className="settings-current-marker" aria-hidden="true"/>}</a>)}</nav>
        </AnimatedDisclosure>
      </div>
      <nav className="settings-nav account-card" aria-label="Account settings">
        <a className="settings-nav-overview" href={overviewHref}><Icon name="all" size={20}/> Overview</a>
        {sections.map(item => <a key={item.id} href={hrefFor(item.id)} aria-current={view === item.id ? 'page' : undefined}><Icon name={item.icon} size={20}/><span>{item.label}</span></a>)}
      </nav>
      <div className="settings-content">
        {view === 'profile' && <form className="account-card settings-panel" onSubmit={event => { event.preventDefault(); save(); }}>
          <h2 className="settings-profile-heading">Profile details</h2><p className="settings-description settings-profile-description">Manage how your test account appears in the dashboard.</p>
          <button type="button" ref={avatarTrigger} className="settings-avatar-trigger mascot-avatar-trigger" disabled={!demo} aria-haspopup="dialog" onClick={openAvatar}><span className="settings-avatar"><MemberAvatar id={draft.avatar}/></span><span className="settings-avatar-copy"><strong>{draftAvatar.name}</strong><small>Change avatar</small></span><Icon name="next" size={18}/></button>
          {createPortal(<dialog ref={avatarDialog} className="settings-avatar-sheet mascot-avatar-sheet" aria-labelledby="avatar-sheet-title" onClose={()=>{if(!avatarDialog.current?.open)restoreAvatarPage();}} onCancel={event=>{event.preventDefault();closeAvatar();}} onClick={event=>{if(event.target===event.currentTarget)closeAvatar();}}>
            <div className="settings-sheet-panel mascot-sheet-panel">
              <div className="settings-sheet-heading"><h2 id="avatar-sheet-title">Choose your avatar</h2><button type="button" aria-label="Close avatar picker" autoFocus onClick={closeAvatar}><Icon name="close" size={22}/></button></div>
              <div className="mascot-feature" aria-live="polite">
                <div className="mascot-feature-image" key={selectedAvatar.id}><MemberAvatar id={selectedAvatar.id}/></div>
                <h3>{selectedAvatar.name}</h3><p>{selectedAvatar.description}</p>
              </div>
              <div className="mascot-options" role="group" aria-label="Choose a Signature Market character">
                {avatars.map(item=><button key={item.id} type="button" aria-label={item.name+' — '+item.food} aria-pressed={avatarChoice===item.id} onClick={()=>setAvatarChoice(item.id)}><span className="mascot-option-picture"><MemberAvatar id={item.id}/>{avatarChoice===item.id&&<span className="mascot-check" aria-hidden="true">✓</span>}</span><span className="mascot-option-label">{item.food}</span></button>)}
              </div>
              <button type="button" className="settings-primary-button mascot-confirm" onClick={()=>{update('avatar',avatarChoice);closeAvatar();}}>Use this avatar</button>
              <p className="mascot-save-note">Save changes in your profile to keep your selection.</p>
            </div>
          </dialog>, document.body)}
          <label className="settings-field">Display name<input type="text" value={draft.name} onChange={event => update('name', event.target.value)} maxLength={60} required readOnly={!demo} autoComplete="off" spellCheck={false}/></label>
          <label className="settings-field">Email address<span className="settings-locked-field"><input type="email" value={demoMember.email} readOnly autoComplete="off"/><Icon name="security" size={17}/></span><small>Changes require account verification.</small></label>
          <div className="settings-field"><span>Mobile number</span><div className="settings-locked-value"><span>Not connected</span><Icon name="security" size={17}/></div><small>Requires verified authentication.</small></div>
          <div className={`settings-actions${dirty ? " has-changes" : ""}`}><button type="button" className="settings-secondary-button settings-cancel" disabled={!dirty} onClick={() => { setDraft(saved); setFeedback(''); setError(false); }}>Cancel changes</button><button className="settings-primary-button" type="submit" disabled={!demo || !dirty}>Save changes</button></div>
        </form>}
        {view === 'notifications' && <form className="account-card settings-panel" onSubmit={event => {event.preventDefault();save();}}>
          <h2>Notification preferences</h2><p className="settings-description">Preview preference controls. These settings do not send any messages.</p>
          <div className="settings-notifications">{notificationOptions.map(item => <label key={item.key} className="settings-notification"><span><strong>{item.label}</strong><small>{item.detail}</small></span><span className="settings-switch"><input type="checkbox" role="switch" checked={draft[item.key]} disabled={!demo} onChange={event => update(item.key,event.target.checked)}/><span className="settings-switch-track" aria-hidden="true"><span className="settings-switch-thumb"/></span></span></label>)}</div>
          <div className={`settings-actions${dirty ? " has-changes" : ""}`}><button type="button" className="settings-secondary-button settings-cancel" disabled={!dirty} onClick={() => {setDraft(saved);setFeedback('');setError(false);}}>Cancel changes</button><button className="settings-primary-button" type="submit" disabled={!demo || !dirty}>Save preferences</button></div>
        </form>}
        {view === 'addresses' && <section className="account-card settings-panel"><h2>Saved delivery addresses</h2><div className="settings-empty"><span className="settings-avatar"><Icon name="location" size={28}/></span><strong>Address service not connected</strong><p>Saved addresses will be available after secure account and checkout integration. This preview does not collect addresses.</p></div></section>}
        {view === 'privacy' && <section className="account-card settings-panel"><h2>Account security</h2><p className="settings-description">This is a demo session, not a verified account.</p><div className="settings-readonly"><span>Password & verification</span><strong>Not connected</strong><small>Secure password changes and identity verification require the authentication service.</small></div><div className="settings-readonly"><span>Demo storage</span><strong>Current browser tab</strong><small>No real account information is requested or submitted to a customer database. Signing out clears test settings.</small></div>
          {demo && <div className="settings-privacy-actions"><h3>Demo account actions</h3>{confirmReset ? <div className="settings-reset-confirm"><p>Restore the test display name, avatar and notification preferences to their defaults?</p><button className="settings-secondary-button" type="button" onClick={() => setConfirmReset(false)}>Cancel</button><button className="settings-primary-button" type="button" onClick={reset}>Reset settings</button></div> : <button className="settings-secondary-button" type="button" onClick={() => setConfirmReset(true)}>Reset demo settings</button>}<button className="settings-signout" type="button" onClick={signOut}><Icon name="logout" size={19}/> Sign out of demo</button></div>}
        </section>}
        {feedback && <p className={error ? 'settings-feedback is-error' : 'settings-feedback'} role="status">{feedback}</p>}
        {!demo && <a className="settings-test-signin" href="?view=signin">Start test sign-in <Icon name="next" size={17}/></a>}
      </div>
    </div>
    <p className="account-footer">Development preview · V1.5.10</p>
  </main>;
}
