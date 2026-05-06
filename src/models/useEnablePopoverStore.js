import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useEnablePopoverStore = create(
  persist(
    (set) => ({
      enableTokens: [],
      setEnableTokens: (payload) => set({ enableTokens: payload }),
      showPopover: false,
      setShowPopover: (payload) => set({ showPopover: payload }),
      closePopover: () => set({ enableTokens: [], showPopover: false }),
    }),
    {
      name: 'useEnablePopoverStore ',
    },
  ),
)

export default useEnablePopoverStore
