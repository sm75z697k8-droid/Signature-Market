import { Icon } from '../../components/Icon';
import './SettingsMobileHeader.css';

export function SettingsMobileHeader({ backHref, title = 'My account' }: { backHref: string; title?: string }) {
  return <header className="settings-mobile-header" aria-label="Account header">
    <a href={backHref} aria-label="Back to my account"><Icon name="back" size={23}/></a>
    <span>{title}</span>
    <a href="../" aria-label="Continue shopping"><Icon name="home" size={22}/></a>
  </header>;
}
