import create from 'zustand';

interface SelectedCardState {
  selectedCardId: string | null;
  selectCard: (id: string | null) => void;
  clearSelection: () => void;
  toggleSelect: (id: string) => void;
}

export const useSelectedCardStore = create<SelectedCardState>((set) => ({
  selectedCardId: null,
  selectCard: (id) => set({ selectedCardId: id }),
  clearSelection: () => set({ selectedCardId: null }),
  toggleSelect: (id) => set((s) => ({ selectedCardId: s.selectedCardId === id ? null : id })),
}));

export default useSelectedCardStore;
