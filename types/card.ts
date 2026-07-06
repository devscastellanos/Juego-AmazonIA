export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface CardType {
  id: string;
  title: string;
  image?: string; // filename in /public/cards
  cost?: number;
  description?: string;
  effects?: Array<string>;
  rarity?: Rarity;
  category?: string;
}

