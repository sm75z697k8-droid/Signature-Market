// Published destinations on the original Signature Market site, support centre and app stores.
export type FooterLink = { label:string; href:string; external?:boolean };
const original = 'https://www.signaturemarket.co/my/marketplace/';
const support = 'https://signaturesnacksupport.zendesk.com/hc/en-us';
export const helpLink:FooterLink = {label:'Help centre',href:support,external:true};
export const storesLink:FooterLink = {label:'Find a store',href:original+'page/store-locator.html',external:true};
export const footerGroups:readonly {title:string;links:readonly FooterLink[]}[] = [
  {title:'Shop & explore',links:[
    {label:'My account',href:'/account/'},
    {label:'Membership benefits preview',href:'/account/?preview=member&view=membership'},
    {label:'Shop on the official website',href:original,external:true},
  ]},
  {title:'Customer care',links:[
    {label:'Contact us',href:'mailto:help@signaturemarket.co'},
    {label:'Orders & delivery help',href:support+'/categories/900000245606-My-Orders',external:true},
    {label:'Refunds information',href:support+'/categories/4494443073049-Refunds-Policy',external:true},
  ]},
  {title:'About us',links:[
    {label:'Our story',href:support+'/categories/4494771864985-About-Us',external:true},
    {label:'Corporate enquiries',href:original+'page/corporate-gift-enquiry.html',external:true},
    {label:'Community',href:original+'about/blog.html',external:true},
    {label:'SM Reuse Program',href:'https://www.signaturemarket.co/my/living/869/Drop-Your-Box-With-Us.html',external:true},
  ]},
];
export const legalLinks:readonly FooterLink[] = [
  {label:'Official privacy policy',href:original+'about/privacy.html',external:true},
  {label:'Official terms & conditions',href:original+'about/terms.html',external:true},
];
export const socialLinks = [
  {label:'Facebook',href:'https://www.facebook.com/signaturemarket',external:true},
  {label:'Instagram',href:'https://www.instagram.com/signaturemarket/',external:true},
  {label:'YouTube',href:'https://www.youtube.com/@signaturemarket598',external:true},
] as const;
export const appLinks:readonly FooterLink[] = [
  {label:'App Store',href:'https://apps.apple.com/my/app/signature-market/id1552344836',external:true},
  {label:'Google Play',href:'https://play.google.com/store/apps/details?id=com.signaturemarket',external:true},
];
// Only display payment methods once this storefront's checkout actually supports them.
export const enabledPayments:readonly {label:string;asset:string}[] = [];
export type FooterVariant='full'|'compact'|'minimal';
export function footerVariantFor(path:string,view:string|null,member:boolean,signedIn:boolean):FooterVariant {
  if (/(?:^|\/)account(?:\/index\.html|\/)?$/.test(path)) {
    if ((!signedIn && view==='signin') || (member && ['profile','addresses','notifications','privacy'].includes(view??''))) return 'minimal';
    return 'compact';
  }
  if (/^\/(?:checkout|signin|register)(?:\/|$)/.test(path)) return 'minimal';
  if (/^\/(?:search|cart)(?:\/|$)/.test(path)) return 'compact';
  return 'full';
}
