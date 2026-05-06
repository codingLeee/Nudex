import { create } from 'zustand'

export const useGlobalLoadingStore = create((set) => ({
  globalLoading: false,
  setGlobalLoading: (payload) => set({ globalLoading: payload }),
}))

export default useGlobalLoadingStore
