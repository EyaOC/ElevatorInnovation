import { create } from 'zustand';

interface AdminModeState {
  isAdminMode: boolean;
  toggleAdminMode: () => void;
  setAdminMode: (mode: boolean) => void;
}

export const useAdminMode = create<AdminModeState>((set) => ({
  isAdminMode: false,
  toggleAdminMode: () => set((state) => ({ isAdminMode: !state.isAdminMode })),
  setAdminMode: (mode: boolean) => set({ isAdminMode: mode }),
}));
