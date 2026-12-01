import { HugeiconsIcon } from '@hugeicons/react';
import { Menu01Icon, SearchIcon, User02Icon, ShoppingBag01Icon, GridViewIcon, FireIcon, SparklesIcon, DiscountTag01Icon, OrganicFoodIcon, CookieIcon, Apple01Icon, Bread01Icon, Coffee01Icon, Leaf01Icon, GiftIcon, MapsLocation01Icon, HeadsetIcon, Cancel01Icon, PackageIcon, FavouriteIcon, Ticket01Icon, RefreshIcon, Wallet01Icon, Notification01Icon, Shield01Icon, Mail01Icon, ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
const icons={menu:Menu01Icon,search:SearchIcon,account:User02Icon,bag:ShoppingBag01Icon,all:GridViewIcon,bestsellers:FireIcon,new:SparklesIcon,offers:DiscountTag01Icon,nuts:OrganicFoodIcon,snacks:CookieIcon,fruits:Apple01Icon,pantry:Bread01Icon,beverages:Coffee01Icon,plant:Leaf01Icon,gifts:GiftIcon,store:MapsLocation01Icon,help:HeadsetIcon,close:Cancel01Icon,orders:PackageIcon,wishlist:FavouriteIcon,voucher:Ticket01Icon,again:RefreshIcon,wallet:Wallet01Icon,notification:Notification01Icon,security:Shield01Icon,mail:Mail01Icon,back:ArrowLeft01Icon,next:ArrowRight01Icon};
export type IconName=keyof typeof icons;
export function Icon({name,size=24,strokeWidth=1.8}:{name:IconName;size?:number;strokeWidth?:number}){
 return <HugeiconsIcon icon={icons[name]} size={size} strokeWidth={strokeWidth} aria-hidden="true"/>;
}
