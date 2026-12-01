import { useEffect, useId, useRef } from 'react';
import { Icon } from '../../components/Icon';
import logo from '../../assets/logo.png';
import { tierNames } from './membershipTiers';
import type { MembershipTier } from './membershipTiers';
import './DigitalMembershipCard.css';

type Props = { tier: MembershipTier };

export function DigitalMembershipCard({ tier }: Props) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const unlockRef = useRef<(() => void) | null>(null);

  function releaseScroll() {
    const unlock = unlockRef.current;
    unlockRef.current = null;
    unlock?.();
  }

  function openCard() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    const body = document.body;
    const y = window.scrollY;
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow };
    dialog.showModal();
    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    unlockRef.current = () => {
      Object.assign(body.style, previous);
      window.scrollTo(0, y);
    };
    closeRef.current?.focus({ preventScroll: true });
  }

  function closeCard() {
    dialogRef.current?.close();
    releaseScroll();
    triggerRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) dialog.close();
      releaseScroll();
    };
  }, []);

  return <>
    <button ref={triggerRef} type="button" className="digital-member-card digital-member-trigger" aria-haspopup="dialog" aria-controls={id} onClick={openCard}>
      <span className="digital-member-icon"><Icon name="barcode" size={24}/></span>
      <span className="digital-member-copy"><strong>Digital membership card</strong><small>Open full-screen card</small></span>
      <span className="digital-member-chevron"><Icon name="next" size={18}/></span>
    </button>
    <dialog ref={dialogRef} id={id} className="member-display" aria-labelledby={id + '-title'} aria-describedby={id + '-notice'} onCancel={event => { event.preventDefault(); closeCard(); }} onClick={event => { if (event.target === event.currentTarget) closeCard(); }}>
      <div className="member-display-panel">
        <header className="member-display-heading">
          <div><p>MY SIGNATURE</p><h2 id={id + '-title'}>Membership card</h2></div>
          <button ref={closeRef} type="button" className="member-display-close" aria-label="Close membership card" onClick={closeCard}><Icon name="close" size={24}/></button>
        </header>
        <div className="member-display-body">
          <section className="member-scan-card" aria-label="Membership display preview">
            <div className="member-scan-brand"><img src={logo} width="660" height="94" alt="Signature Market"/></div>
            <span className="member-scan-tier" data-tier={tier}>{tierNames[tier]} membership</span>
            <div className="member-scan-placeholder">
              <div className="member-scan-symbol" aria-hidden="true"><Icon name="barcode" size={44}/></div>
              <strong>Barcode unavailable</strong>
              <span>Membership ID not connected</span>
            </div>
            <div className="member-scan-caption"><Icon name="security" size={17}/> Development preview · Not valid in store</div>
          </section>
          <p className="member-display-note" id={id + '-notice'}>Once connected, this screen will display your verified membership barcode for staff to scan in store. No real membership ID or barcode is available yet.</p>
        </div>
        <footer className="member-display-footer"><button type="button" onClick={closeCard}>Done</button></footer>
      </div>
    </dialog>
  </>;
}
