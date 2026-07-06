import create from 'zustand';
import type { Resources } from '@/types/game';

interface ResourcesState {
  resources: Resources;
  setResources: (next: Partial<Resources>) => void;
  adjustResource: (key: keyof Resources, delta: number) => void;
}

const initialResources: Resources = {
  budget: 0,
  population: 0,
  territory: 0,
  biodiversity: 0,
  politicalSupport: 0,
};

export const useResourcesStore = create<ResourcesState>((set) => ({
  resources: initialResources,
  setResources: (next) => set((state) => ({ resources: { ...state.resources, ...next } })),
  adjustResource: (key, delta) => set((state) => ({ resources: { ...state.resources, [key]: state.resources[key] + delta } })),
}));

export default useResourcesStore;
