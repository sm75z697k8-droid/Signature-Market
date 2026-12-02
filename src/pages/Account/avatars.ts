export const avatars = [
  { id:'almond', name:'Almondie', food:'Almond', description:'A little sunshine in every day.' },
  { id:'cashew', name:'Cashew Crew', food:'Cashew', description:'Playful, cheeky and full of energy.' },
  { id:'pistachio', name:'Pistachio Pop', food:'Pistachio', description:'A calm little moment of happiness.' },
  { id:'blueberry', name:'Blueberry Boo', food:'Blueberry', description:'Sweet, curious and quietly cheerful.' },
  { id:'strawberry', name:'Strawberry Belle', food:'Strawberry', description:'Bright, bubbly and ready for fun.' },
] as const;
export type AvatarId = typeof avatars[number]['id'];
export const defaultAvatar: AvatarId = 'almond';
export function isAvatarId(value: unknown): value is AvatarId {
  return avatars.some(item => item.id === value);
}
export function avatarDetails(id: AvatarId) {
  return avatars.find(item => item.id === id) ?? avatars[0];
}
