import create from 'zustand';
import type { Player } from '@/types/game';

interface PlayerState {
  players: Player[];
  localPlayerId?: string;
  setPlayers: (players: Player[]) => void;
  setLocalPlayerId: (id: string) => void;
  updatePlayer: (id: string, patch: Partial<Player>) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  players: [],
  localPlayerId: undefined,
  setPlayers: (players) => set({ players }),
  setLocalPlayerId: (id) => set({ localPlayerId: id }),
  updatePlayer: (id, patch) => set((state) => ({
    players: state.players.map((p) => (p.id === id ? { ...p, ...patch } : p)),
  })),
}));

export default usePlayerStore;
