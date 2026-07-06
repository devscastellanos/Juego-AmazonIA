import create from 'zustand';
import type { TurnState, Phase } from '@/types/game';

interface TurnStore extends TurnState {
  setPhase: (phase: Phase) => void;
  nextTurn: () => void;
  setCurrentPlayer: (id?: string) => void;
}

const initial: TurnState = {
  turnNumber: 1,
  phase: 'setup',
  currentPlayerId: undefined,
  maxTurns: 20,
};

export const useTurnStore = create<TurnStore>((set) => ({
  ...initial,
  setPhase: (phase) => set({ phase }),
  nextTurn: () => set((s) => ({ turnNumber: s.turnNumber + 1 })),
  setCurrentPlayer: (id) => set({ currentPlayerId: id }),
}));

export default useTurnStore;
