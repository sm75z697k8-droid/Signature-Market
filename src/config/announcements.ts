export type Announcement = { id: string; message: string; href?: string };

/** Publish only approved copy and real, available campaign destinations. */
export const announcements: readonly Announcement[] = [
  { id: 'brand', message: 'Everyday wellness, beautifully simple.' },
];
