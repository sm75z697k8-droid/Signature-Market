import { Icon } from '../Icon';
import { categories, discovery } from '../Navigation/navigation';
import type { NavigationChoice } from '../Navigation/NavigationDrawer';
import './DesktopNavigation.css';

const shortLabels: Record<(typeof categories)[number]['id'], string> = {
  nuts: 'Nuts & trail mixes',
  snacks: 'Healthy snacks',
  fruits: 'Dried fruits',
  pantry: 'Breakfast & pantry',
  beverages: 'Beverages',
  'plant-origins': 'Plant Origins',
  gifts: 'Bundles & gifts',
};

type Props = {
  menuOpen: boolean;
  onOpenMenu: () => void;
  onSelect: (choice: NavigationChoice) => void;
};

export function DesktopNavigation({ menuOpen, onOpenMenu, onSelect }: Props) {
  const select = (label: string) => onSelect({ label, kind: 'shop' });
  return (
    <nav className="desktop-navigation" aria-label="Desktop shopping categories">
      <div className="desktop-navigation-inner">
        <button type="button" className="desktop-nav-all" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="shopping-navigation" onClick={onOpenMenu}>
          <Icon name="all" size={18}/><span>All categories</span><span className="desktop-nav-chevron" aria-hidden="true"/>
        </button>
        <div className="desktop-nav-divider" aria-hidden="true"/>
        <div className="desktop-nav-categories">
          {categories.map(category => <button key={category.id} type="button" className={`desktop-nav-link desktop-nav-${category.id}`} onClick={() => select(category.label)}>{shortLabels[category.id]}</button>)}
        </div>
        <div className="desktop-nav-discovery">
          {discovery.filter(item => item.id === 'bestsellers' || item.id === 'offers').map(item => (
            <button key={item.id} type="button" className={`desktop-nav-link desktop-nav-${item.id}`} onClick={() => select(item.label)}>
              {item.id === 'offers' && <Icon name="offers" size={17}/>}<span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
