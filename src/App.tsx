import { SiteFooter } from './components/Footer/SiteFooter';
import { footerVariantFor } from './components/Footer/footerConfig';
import { Header } from './components/Header/Header';
import { AccountPage } from './pages/Account/AccountPage';
import { isSettingsView } from './pages/Account/AccountSettingsPage';
import { SettingsMobileHeader } from './pages/Account/SettingsMobileHeader';
import { readDemoSession } from './pages/Account/demoSession';
import { memberPreviewHref, previewTier } from './pages/Account/storeCredit';

export default function App(){
  const accountPage = /(?:^|\/)account(?:\/index\.html|\/)?$/.test(window.location.pathname);
  if (accountPage) {
    const params = new URLSearchParams(window.location.search);
    const demo = readDemoSession();
    const settings = (isSettingsView(params.get("view")) || params.get("view") === "membership" || params.get("view") === "credit") && (demo !== null || params.get("preview") === "member");
    const footerVariant = footerVariantFor(window.location.pathname,params.get('view'),demo!==null||params.get('preview')==='member',demo!==null);
    return <><a className="skip-link" href="#main">Skip to content</a>{settings ? <><div className="settings-storefront-header"><Header accountPage/></div><SettingsMobileHeader title={params.get("view") === "membership" ? "Membership" : params.get("view") === "credit" ? "Store credit" : "My account"} backHref={demo ? "./" : memberPreviewHref(previewTier(params.get("tier")))}/></> : <Header accountPage/>}<AccountPage/><SiteFooter variant={footerVariant}/></>;
  }
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" className="preview">
    <p className="preview-label">DEVELOPMENT PREVIEW · V1.5.10</p>
    <h1>Header & navigation preview</h1>
    <p>Explore the shopping menu, desktop category shortcuts or smart scrolling header.</p>
    <section className="scroll-preview" aria-label="Development scroll test">
      {['Homepage hero', 'Product categories', 'Bestsellers', 'More shopping sections'].map(label => <div className="scroll-preview-block" key={label}><span className="preview-label">LAYOUT PLACEHOLDER</span><h2>{label}</h2><p>Content will be added in its planned development phase.</p></div>)}
    </section>
  </main><SiteFooter variant="full"/></>;
}
