import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { getPair, formatPairList } from '@/utils/pair'
import { fetchPairList } from '@/apis'
/**
 * 公共交易数据，与用户无关
 * @property {string} pairId - 交易对ID
 * @property {function} setPairId - 设置交易对ID
 * @property {object} pair - 交易对信息
 * @property {function} setPair - 设置交易对信息
 */

export const usePairStore = create(
  persist(
    (set, get) => ({
      pairId: 'NUDEX_BTC_18/NUDEX_USDT_18',
      setPairId: (payload) => {
        set({ pairId: payload })
        const pair = get().pairList.find((e) => e.pairId === payload)
        const minTradeBaseToken = pair?.minTradeBaseToken || '0.001'
        const amountDig = minTradeBaseToken.split('.')[1]?.length || 0
        set({
          pair: {
            ...getPair(payload),
            priceDig: pair?.priceDig || 4,
            amountDig,
            minAmount: minTradeBaseToken,
          },
        })
      },
      pair: {
        tokenA: '',
        tokenADecimals: 0,
        tokenASymbol: '',
        tokenAOriginal: '',
        tokenB: '',
        tokenBDecimals: 0,
        tokenBSymbol: '',
        tokenBOriginal: '',
        pair: '',
        pairOriginal: '',
        priceDig: 4,
        amountDig: 3,
        minAmount: '0.001',
      },
      pairPrice: '0',
      setPairPrice: (payload) => set({ pairPrice: payload }),
      outerPrice: 0,
      setOuterPrice: (payload) => set({ outerPrice: payload }),
      sellOnePrice: 0,
      setSellOnePrice: (payload) => set({ sellOnePrice: payload }),
      buyOnePrice: 0,
      setBuyOnePrice: (payload) => set({ buyOnePrice: payload }),
      pairList: [],
      setPairList: (payload) => set({ pairList: [...payload] }),
      initPairList: async () => {
        const data = await fetchPairList({
          pageSize: 100,
          pageNum: 1,
        }).catch(() => {})

        if (data?.list) {
          set({ pairList: formatPairList(data.list) })
        }
      },
      // TODO: move
      officialPartner: (pairId) => {
        const tags = get().pairList.find((e) => e.pairId === pairId)?.tags
        if (tags?.includes('partner')) {
          return 'partner'
        } else if (tags?.includes('official')) {
          return 'official'
        }
        return ''
      },
      getPairDig: (pairId) => {
        const pair = get().pairList.find((e) => e.pairId === pairId)
        return pair?.priceDig || 4
      },
    }),
    {
      name: 'pairStore',
    },
  ),
)

export default usePairStore
