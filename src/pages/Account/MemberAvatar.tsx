import { Icon } from '../../components/Icon';
import type { AvatarId } from './avatars';
import './MemberAvatar.css';

// Decorative avatar: the adjacent account name or choice label provides the accessible name.
export function MemberAvatar({id,size=24}:{id?:AvatarId;size?:number}) {
  return id ? <img className="member-avatar-art" src={`/avatars/${id}.webp`} alt="" width={160} height={160} draggable={false}/> : <Icon name="account" size={size}/>;
}
