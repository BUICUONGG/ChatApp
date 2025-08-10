import { create } from "zustand";

interface useThemeStore {
  theme?: string;
  setTheme?: (theme: string) => void;
}
export const useThemeStore = create<useThemeStore>((set) => ({
  theme: localStorage.getItem("chat-theme") || "coffee",
  setTheme: (theme: string) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));
