import { HugeiconsIcon } from '@hugeicons/react';
import { Menu01Icon, SearchIcon, User02Icon, ShoppingBag01Icon } from '@hugeicons/core-free-icons';
const icons={menu:Menu01Icon,search:SearchIcon,account:User02Icon,bag:ShoppingBag01Icon};
export type IconName=keyof typeof icons;
export function Icon({name,size=24}:{name:IconName;size?:number}){
 return <HugeiconsIcon icon={icons[name]} size={size} strokeWidth={1.8} aria-hidden="true"/>;
}
