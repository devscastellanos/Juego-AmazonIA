import type { CardData, CardRepository } from '@/interfaces/repositories';
import cardsJson from '@/data/cards/cards.json';
import type { RarityEnum, CategoryEnum } from '@/types/enums';

// Simple in-memory repository that loads cards from JSON.
// Designed to support large sets: use array operations and provide pagination helpers.

export class InMemoryCardRepository implements CardRepository {
  private cards: CardData[];

  constructor(initial?: CardData[]) {
    this.cards = initial ?? (cardsJson as CardData[]);
  }

  async getAll(): Promise<CardData[]> {
    return this.cards;
  }

  async getById(id: string): Promise<CardData | null> {
    const found = this.cards.find((c) => c.id === id) ?? null;
    return found;
  }

  async queryByRarity(rarity: RarityEnum): Promise<CardData[]> {
    return this.cards.filter((c) => c.rarity === rarity);
  }

  async queryByCategory(category: CategoryEnum): Promise<CardData[]> {
    return this.cards.filter((c) => c.category === category);
  }

  async count(): Promise<number> {
    return this.cards.length;
  }

  // Additional helpers
  async paginate(page = 1, perPage = 50): Promise<{ items: CardData[]; total: number }>{
    const total = this.cards.length;
    const start = (page - 1) * perPage;
    const items = this.cards.slice(start, start + perPage);
    return { items, total };
  }
}

// Default exported repository instance
export const cardRepository = new InMemoryCardRepository();

export default cardRepository;
