import { useState } from 'react';
import { Icon } from '../Icon';
import type { IconName } from '../Icon';
import logo from '../../assets/logo.png';
import './Header.css';
type Action='menu'|'account'|'bag'|'search';
const messages:Record<Action,string>={menu:'Navigation arrives in Phase 2.',account:'Customer accounts arrive in Phase 12.',bag:'Your shopping bag is empty. Cart functionality arrives in Phase 10.',search:'Product search arrives in Phase 9.'};
export function Header(){
 const [notice,setNotice]=useState<Action|null>(null);
 const [query,setQuery]=useState('');
 function toggle(action:Action){setNotice(old=>old===action?null:action)}
 function action(name:IconName,label:string){return <button type="button" className={'header-action action-'+name} aria-label={label} aria-expanded={notice===name} aria-controls="header-notice" onClick={()=>toggle(name)}><Icon name={name}/></button>}
 return <header className="site-header">
  <div className="announcement">Everyday wellness, beautifully simple.</div>
  <div className="header-surface">
   <div className="header-inner">
    {action('menu','Open menu')}
    <a className="brand" href="./" aria-label="Signature Market home"><img src={logo} width="310" height="64" alt="Signature Market"/></a>
    <form className="search-field" role="search" onSubmit={e=>{e.preventDefault();setNotice('search')}}>
     <Icon name="search" size={22}/>
     <input type="search" aria-label="Search products" placeholder="Search your healthy favourites" value={query} onChange={e=>setQuery(e.target.value)}/>
     <button type="submit" className="search-submit" aria-label="Submit search">Search</button>
    </form>
    <div className="header-actions">{action('account','My account')}{action('bag','Shopping bag')}</div>
   </div>
   <div id="header-notice" className="header-notice" hidden={!notice} role="status">{notice&&<><span>{messages[notice]}</span><button type="button" onClick={()=>setNotice(null)}>Dismiss</button></>}</div>
  </div>
 </header>;
}
