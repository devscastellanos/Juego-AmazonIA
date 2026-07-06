import type { RarityEnum, CategoryEnum } from '@/types/enums';

export interface CardData {
  id: string;
  title: string;
  image?: string;
  cost?: number;
  description?: string;
  effects?: string[];
  rarity?: RarityEnum | string;
  category?: CategoryEnum | string;
}

export interface CardRepository {
  getAll: () => Promise<CardData[]>;
  getById: (id: string) => Promise<CardData | null>;
  queryByRarity: (rarity: RarityEnum) => Promise<CardData[]>;
  queryByCategory: (category: CategoryEnum) => Promise<CardData[]>;
  count: () => Promise<number>;
}
