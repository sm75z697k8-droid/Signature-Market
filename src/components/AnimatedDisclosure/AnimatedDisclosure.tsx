import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import './AnimatedDisclosure.css';

type Props = { className?: string; heading: ReactNode; children: ReactNode };

/** Accessible, reversible disclosure. Keep the panel mounted for the closing transition. */
export function AnimatedDisclosure({className = '', heading, children}: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div className={`animated-disclosure ${className}`.trim()} data-open={open}>
    <button type="button" className="disclosure-trigger" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(value=>!value)}>
      {heading}
    </button>
    <div id={id} className="disclosure-panel" inert={!open} aria-hidden={!open}>
      <div className="disclosure-inner">{children}</div>
    </div>
  </div>;
}
