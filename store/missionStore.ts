import create from 'zustand';
import type { Mission } from '@/types/game';

interface MissionState {
  missions: Mission[];
  currentMissionId?: string;
  setMissions: (m: Mission[]) => void;
  setCurrentMission: (id?: string) => void;
  updateProgress: (id: string, progress: number) => void;
}

export const useMissionStore = create<MissionState>((set) => ({
  missions: [],
  currentMissionId: undefined,
  setMissions: (m) => set({ missions: m }),
  setCurrentMission: (id) => set({ currentMissionId: id }),
  updateProgress: (id, progress) => set((s) => ({ missions: s.missions.map((ms) => (ms.id === id ? { ...ms, progress } : ms)) })),
}));

export default useMissionStore;
