import create from 'zustand';
import type { DeckState } from '@/types/game';

interface DeckStore extends DeckState {
  setDrawPile: (ids: string[]) => void;
  draw: (count?: number) => string[]; // pops from draw pile
  addToTop: (id: string) => void;
  addToDiscard: (id: string) => void;
}

const initial: DeckState = {
  drawPile: [],
  discardPile: [],
};

export const useDeckStore = create<DeckStore>((set) => ({
  ...initial,
  setDrawPile: (ids) => set({ drawPile: [...ids] }),
  draw: (count = 1) => {
    let drawn: string[] = [];
    set((s) => {
      const take = s.drawPile.slice(-count);
      drawn = take;
      return { drawPile: s.drawPile.slice(0, Math.max(0, s.drawPile.length - count)) };
    });
    return drawn;
  },
  addToTop: (id) => set((s) => ({ drawPile: [...s.drawPile, id] })),
  addToDiscard: (id) => set((s) => ({ discardPile: [...s.discardPile, id] })),
}));

export default useDeckStore;
