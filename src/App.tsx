import { Header } from './components/Header/Header';

export default function App(){
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" className="preview">
    <p className="preview-label">DEVELOPMENT PREVIEW · V1.4.6</p>
    <h1>Header & navigation preview</h1>
    <p>Scroll down to compact the header, then scroll up to restore the shopping controls.</p>
    <section className="scroll-preview" aria-label="Development scroll test">
      {['Homepage hero', 'Product categories', 'Bestsellers', 'More shopping sections'].map(label => <div className="scroll-preview-block" key={label}><span className="preview-label">LAYOUT PLACEHOLDER</span><h2>{label}</h2><p>Content will be added in its planned development phase.</p></div>)}
    </section>
  </main></>;
}
