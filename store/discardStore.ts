import create from 'zustand';

interface DiscardState {
  discarded: string[];
  addToDiscard: (id: string) => void;
  clearDiscard: () => void;
}

export const useDiscardStore = create<DiscardState>((set) => ({
  discarded: [],
  addToDiscard: (id) => set((s) => ({ discarded: [...s.discarded, id] })),
  clearDiscard: () => set({ discarded: [] }),
}));

export default useDiscardStore;
