import create from 'zustand';
import type { GameEvent } from '@/types/game';

interface EventsState {
  activeEvents: GameEvent[];
  addEvent: (e: GameEvent) => void;
  removeEvent: (id: string) => void;
  clearEvents: () => void;
}

export const useEventsStore = create<EventsState>((set) => ({
  activeEvents: [],
  addEvent: (e) => set((s) => ({ activeEvents: [...s.activeEvents, e] })),
  removeEvent: (id) => set((s) => ({ activeEvents: s.activeEvents.filter((ev) => ev.id !== id) })),
  clearEvents: () => set({ activeEvents: [] }),
}));

export default useEventsStore;
