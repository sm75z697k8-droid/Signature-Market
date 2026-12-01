import { Header } from './components/Header/Header';
import { AccountPage } from './pages/Account/AccountPage';

export default function App(){
  const accountPage = /(?:^|\/)account(?:\/index\.html|\/)?$/.test(window.location.pathname);
  if (accountPage) return <><a className="skip-link" href="#main">Skip to content</a><Header accountPage/><AccountPage/></>;
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" className="preview">
    <p className="preview-label">DEVELOPMENT PREVIEW · V1.5.1</p>
    <h1>Header & navigation preview</h1>
    <p>Explore the shopping menu, desktop category shortcuts or smart scrolling header.</p>
    <section className="scroll-preview" aria-label="Development scroll test">
      {['Homepage hero', 'Product categories', 'Bestsellers', 'More shopping sections'].map(label => <div className="scroll-preview-block" key={label}><span className="preview-label">LAYOUT PLACEHOLDER</span><h2>{label}</h2><p>Content will be added in its planned development phase.</p></div>)}
    </section>
  </main></>;
}
