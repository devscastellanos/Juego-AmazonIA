import create from 'zustand';
import type { BoardState, ZoneId } from '@/types/game';

interface BoardStateStore extends BoardState {
  setZoneCards: (zone: ZoneId, cardIds: string[]) => void;
  moveCard: (from: ZoneId, to: ZoneId, cardId: string) => void;
}

const initial: BoardState = {
  zones: {
    industry: [],
    population: [],
    territory: [],
    ecosystems: [],
    action: [],
    hand: [],
    deck: [],
    discard: [],
  },
};

export const useBoardStore = create<BoardStateStore>((set) => ({
  ...initial,
  setZoneCards: (zone, cardIds) => set((s) => ({ zones: { ...s.zones, [zone]: [...cardIds] } })),
  moveCard: (from, to, cardId) => set((s) => {
    const fromList = s.zones[from] ?? [];
    const toList = s.zones[to] ?? [];
    return {
      zones: {
        ...s.zones,
        [from]: fromList.filter((id) => id !== cardId),
        [to]: [...toList, cardId],
      },
    };
  }),
}));

export default useBoardStore;
