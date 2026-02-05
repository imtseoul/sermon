export interface Sermon {
  id: string;
  title: string;
  scripture: string;
  date: string;
  series: string;
  thumbnailUrl: string;
  duration?: string;
  description?: string;
  tags?: string[];
  audioUrl?: string;
  isNew?: boolean;
}

export interface Series {
  id: string;
  title: string;
  sermonCount: number;
  thumbnailUrl: string;
  status?: 'Ongoing' | 'Completed' | 'Collection';
}

export interface BibleBook {
  name: string;
  korName: string;
  count: number;
  testament: 'OT' | 'NT';
}

// Navigation types
export type Tab = 'home' | 'sermons' | 'library' | 'menu';
