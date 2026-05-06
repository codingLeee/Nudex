import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthorizationStore = create(
  persist(
    (set) => ({
      authShow: false,
      setAuthShow: (payload) => set({ authShow: payload }),
      authType: '',
      setAuthType: (payload) => set({ authType: payload }),
      authHash: '',
      setAuthHash: (payload) => set({ authHash: payload }),
      authPendingOrderType: '',
      setAuthPendingOrderType: (payload) => set({ authPendingOrderType: payload }),
      authPendingToken: '',
      setAuthPendingToken: (payload) => set({ authPendingToken: payload }),
    }),
    {
      name: 'useAuthorizationStore',
    },
  ),
)

export default useAuthorizationStore
