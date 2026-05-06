import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthPendingStore = create(
  persist(
    (set) => ({
      authPending: [],
      setAuthPending: (payload) => set({ authPending: payload }),
      reset: () => set({ authPending: [] }),
    }),
    {
      name: 'useAuthPendingStore ',
    },
  ),
)

export default useAuthPendingStore
