import { create } from 'zustand'
// import { persist } from 'zustand/middleware'

import axiosApi from '@/utils/axios'

export const useAgentStore = create(
  // persist(
  (set) => ({
    codeRows: [],
    // setCodeRows: (payload) => set({ codeRows: payload }),
    getCodeRows: async () => {
      const res = await axiosApi.agentApi({
        method: 'GET',
        url: '/api/promotional/getMyCodes',
      })
      if (res.code === 200) {
        const list = []
        for (const e of res.data) {
          list.push({
            id: e.id,
            referralCode: e.code,
            referralLink: 'https://testnet.nudex.io/ref=' + e.code,
            commissionRate: e.commissionRate,
            nuStar: e.nuStar,
            remark: e.reMark,
            isDefault: e.isDefault,
          })
        }
        set({ codeRows: list.sort((a, b) => b.isDefault - a.isDefault) })
      }
    },
  }),
  {
    name: 'useAgentStore',
  },
  // ),
)

export default useAgentStore
