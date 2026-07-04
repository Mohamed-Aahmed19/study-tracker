import { create } from "zustand";

export const useTimerStore = create((set) => ({
  focusTime: 25,
  setFocusTime: (value) => set({ focusTime: value }),
}));
