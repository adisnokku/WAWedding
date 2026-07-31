export type RelationshipTag = 'Family' | 'Friends' | 'Colleague' | 'Loved Ones' | 'VIP';

export interface Wish {
  id: string;
  sender: string;
  relationship: RelationshipTag;
  message: string;
  photoUrl?: string;
  createdAt: string; // ISO string or relative format like "2 mins ago"
  likes: number;
  isPinned?: boolean;
  avatarLetter?: string;
  avatarBgColor?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
}

export interface WeddingDetails {
  coupleNames: string;
  thaiNames: string;
  date: string;
  location: string;
  schedules: ScheduleItem[];
  themeColors: { color: string; name: string }[];
}
