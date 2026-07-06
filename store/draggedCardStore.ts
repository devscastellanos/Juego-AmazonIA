import create from 'zustand';
import type { DraggedCardState } from '@/types/game';

interface DragStore extends DraggedCardState {
  setDraggedCard: (cardId: string | null, fromZone?: string | null) => void;
  clear: () => void;
}

export const useDraggedCardStore = create<DragStore>((set) => ({
  cardId: null,
  fromZone: null,
  setDraggedCard: (cardId, fromZone = null) => set({ cardId, fromZone }),
  clear: () => set({ cardId: null, fromZone: null }),
}));

export default useDraggedCardStore;
