import { create } from 'zustand'
import dayjs from 'dayjs'
import utc from 'dayjs-plugin-utc'

import instance from '@/apis/instance'

dayjs.extend(utc)

// 创建 2025年3月12日 的日期对象，并设置为 UTC+8 时区
export const startTime = dayjs('2025-03-12 00:00:00').utc().utcOffset(8)
export const endTime = dayjs('2025-03-18 00:00:00').utc().utcOffset(8)

export const useGalacticStore = create((set, get) => ({
  galacticStatus: 'notBegin',
  totalCounts: 0,
  myTradingVolume: 0,
  reachRank: 0,
  amountRank: 0,
  setItem: (key, value) => set((state) => ({ ...state, [key]: value })),
  // 获取单个用户交易大赛数据
  async getUserDate(address) {
    const res = await instance({
      method: 'GET',
      url: '/api/v1/trade-compete/user-data',
      params: {
        userId: '',
        address,
        startTime: startTime.valueOf(),
        endTime: endTime.valueOf(),
      },
    })
    if (res.total) {
      set({ myTradingVolume: res.total })
    }
  },
  // 获取交易量排名前100名
  async getAmountList() {
    const res = await instance({
      method: 'GET',
      url: '/api/v1/trade-compete/get-amount-list',
      params: {
        pageSize: 100,
        pageNum: 1,
        startTime: startTime.valueOf(),
        endTime: endTime.valueOf(),
      },
    })
    if (res.list) {
      set({ totalCounts: res.totalCounts })
      res.list = res.list.map((e) => {
        return {
          ...e,
          ethAddress: e.address,
          effectiveScore: e.total,
        }
      })
    }

    return res
  },
  // 获取用户达成100U交易额时间排名名次
  async getReachRank(address) {
    const res = await instance({
      method: 'GET',
      url: '/api/v1/trade-compete/reach-rank',
      params: {
        userId: '',
        address,
        startTime: startTime.valueOf(),
        endTime: endTime.valueOf(),
      },
    })
    if (res.rank) {
      set({ reachRank: res.rank })
    }
  },
  // 获取用户交易量排名名次
  async getAmountRank(address) {
    const res = await instance({
      method: 'GET',
      url: '/api/v1/trade-compete/amount-rank',
      params: {
        userId: '',
        address,
        startTime: startTime.valueOf(),
        endTime: endTime.valueOf(),
      },
    })
    if (res.rank) {
      set({ amountRank: res.rank })
    }
  },
}))

export default useGalacticStore
