export type FrameId = 'mama' | 'dad';

export type LightingMode = 'gold' | 'white' | 'rose' | 'candle' | 'off';

export type MemoryCategory = 'all' | 'ammi' | 'abu' | 'family';

export type PersonalPhotoKey =
  | 'mother'
  | 'father'
  | 'family'
  | 'withMother'
  | 'withFather';

export type PersonalPhotosState = Partial<Record<PersonalPhotoKey, string>>;

export interface LetterPhotoConfig {
  id: string;
  letter: string;
  src: string;
  objectPosition?: string;
  label?: string;
}

export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  dateLabel: string;
  category: Exclude<MemoryCategory, 'all'>;
  objectPosition?: string;
}

export interface QuoteCardItem {
  id: string;
  title: string;
  quote: string;
  attribution: string;
  category: Exclude<MemoryCategory, 'all'>;
  motif: 'heart' | 'crown' | 'star';
}

export interface ParentQuoteCard {
  id: string;
  parent: FrameId;
  eyebrow: string;
  quote: string;
  note: string;
}

export interface ParentMessage {
  id: FrameId;
  salutation: string;
  subtitle: string;
  qualities: string[];
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface IslamicDua {
  id: string;
  title: string;
  reference: string;
  arabic: string;
  transliteration: string;
  urdu: string;
  english: string;
}
