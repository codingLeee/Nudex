import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import axiosApi from '@/utils/axios'
import { fetchTradeRank } from '@/apis'

const rewardInfo = {
  type1: {
    totaMinUsers: 1,
    totaMaxUsers: 9999,
    totalClaim: 2500,
    totalAmount: 1000,
    rank1Amount: 80,
    rank1Desc1: 'USDT',
    rank1Desc2: 'lst Place',
    rank2Amount: 60,
    rank2Desc1: 'USDT',
    rank2Desc2: '2nd Place',
    rank3Amount: 40,
    rank3Desc1: 'USDT',
    rank3Desc2: '3rd Place',
    rank4To10Amount: 17.14,
    rank4To10Desc1: 'USDT',
    rank4To10Desc2: '4th-10th',
    otherAmount: 0.28,
    otherDesc1: 'USDT',
    otherDesc2: `Awarded to the top 2,500 places`,
    participate: 10,
    participateDesc1: 'X Point',
    participateDesc2: 'All Participants',
  },
  type2: {
    totaMinUsers: 10000,
    totaMaxUsers: 14999,
    totalClaim: 5000,
    totalAmount: 2000,
    rank1Amount: 160,
    rank1Desc1: 'USDT',
    rank1Desc2: 'lst Place',
    rank2Amount: 120,
    rank2Desc1: 'USDT',
    rank2Desc2: '2nd Place',
    rank3Amount: 80,
    rank3Desc1: 'USDT',
    rank3Desc2: '3rd Place',
    rank4To10Amount: 34.28,
    rank4To10Desc1: 'USDT',
    rank4To10Desc2: '4th-10th',
    otherAmount: 0.28,
    otherDesc1: 'USDT',
    otherDesc2: `Awarded to the top 5,000 places`,
    participate: 20,
    participateDesc1: 'X Point',
    participateDesc2: 'All Participants',
  },
  type3: {
    totaMinUsers: 15000,
    totaMaxUsers: 19999,
    totalClaim: 7500,
    totalAmount: 3000,
    rank1Amount: 240,
    rank1Desc1: 'USDT',
    rank1Desc2: 'lst Place',
    rank2Amount: 180,
    rank2Desc1: 'USDT',
    rank2Desc2: '2nd Place',
    rank3Amount: 120,
    rank3Desc1: 'USDT',
    rank3Desc2: '3rd Place',
    rank4To10Amount: 51.43,
    rank4To10Desc1: 'USDT',
    rank4To10Desc2: '4th-10th',
    otherAmount: 0.28,
    otherDesc1: 'USDT',
    otherDesc2: `Awarded to the top 7,500 places`,
    participate: 30,
    participateDesc1: 'X Point',
    participateDesc2: 'All Participants',
  },
  type4: {
    totaMinUsers: 20000,
    totaMaxUsers: 99999,
    totalClaim: 10000,
    totalAmount: 5000,
    rank1Amount: 400,
    rank1Desc1: 'USDT',
    rank1Desc2: 'lst Place',
    rank2Amount: 300,
    rank2Desc1: 'USDT',
    rank2Desc2: '2nd Place',
    rank3Amount: 200,
    rank3Desc1: 'USDT',
    rank3Desc2: '3rd Place',
    rank4To10Amount: 85.71,
    rank4To10Desc1: 'USDT',
    rank4To10Desc2: '4th-10th',
    otherAmount: 0.35,
    otherDesc1: 'USDT',
    otherDesc2: `Awarded to the top 10,000 places`,
    participate: 50,
    participateDesc1: 'X Point',
    participateDesc2: 'All Participants',
  },
}

export const useActivityStore = create(
  persist(
    (set) => ({
      tradeRank: null,
      getTradeRank: async (userId) => {
        const res = await fetchTradeRank({
          userId,
        })
        set({
          tradeRank: {
            amount: res.amount,
            rank: res.rank,
          },
        })
      },
      contestInfo: null,
      getContestInfo: async () => {
        const res = await axiosApi.referralApi({
          method: 'GET',
          url: '/api/contest/getContestInfo',
        })
        if (res.code === 200) {
          if (res.data) {
            set({ contestInfo: res.data })
            // set({ curPeoples: res.data.curPeoples })
            set({ rewardInfo: res.data.rewardInfo.infos['30Day_Contest'].rewardInfos })
          }
        }
      },
      tradingOdysseyStatus: 'notBegin', // 三个状态： notBegin inProgress end
      setTradingOdysseyStatus: (payload) => set({ tradingOdysseyStatus: payload }),
      tradingOdyssey72h: 'notBegin', // 三个状态： notBegin inProgress end
      setTradingOdyssey72h: (payload) => set({ tradingOdyssey72h: payload }),
      joined: false,
      setJoined: (payload) => set({ joined: payload }),
      curPeoples: 0,
      setCurPeople: (payload) => set({ curPeoples: payload }),
      rewardInfo,
      myContestInfo: null,
      setMyContestInfo: (payload) => set({ myContestInfo: payload }),
      reset: () =>
        set({
          contestInfo: null,
          tradingOdysseyStatus: 'notBegin',
          tradingOdyssey72h: 'notBegin',
          joined: false,
          curPeoples: 0,
          rewardInfo,
          myContestInfo: null,
        }),
    }),
    {
      name: 'useActivityStore',
    },
  ),
)

export default useActivityStore
