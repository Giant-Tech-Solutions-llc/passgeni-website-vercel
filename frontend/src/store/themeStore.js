import { create } from "zustand";

const useThemeStore = create((set) => ({
  theme: "dark",
  changeTheme: (newTheme) => set({ theme: newTheme }),
}));

export default useThemeStore;
