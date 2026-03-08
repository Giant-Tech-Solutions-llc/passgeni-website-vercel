import { create } from "zustand";

const useLoaderStore = create((set) => ({
  loading: false,
  showLoading: () => set({ loading: true }),
  hideLoading: () => set({ loading: false }),
}));

export default useLoaderStore;
