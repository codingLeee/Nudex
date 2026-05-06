import { useMemo, useEffect, useCallback } from 'react'

import usePairStore from '@/models/usePairStore'
import useRealtimePairList from '@/hooks/useRealtimePairList'
import useUserStore from '@/models/useUserStore'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { nuvo } from '@/utils/nuvo'
import realtimePrivate from '@/components/trade/services/ws.realtimePrivate'
import formatPriceUI from '@/utils/pairPriceDiget'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function useAssets({ currentOnly = false } = {}) {
  const pairId = usePairStore((state) => state.pairId)
  const wsPairList = useRealtimePairList()
  const dexAssets = useUserStore((state) => state.dexAssets)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const isLogin = useIsLogin()
  const getUSD = useCallback(
    (amount, tokenOriginal) => {
      if (tokenOriginal === baseTokenOriginal) {
        if (nuvo.gt(amount, 0)) {
          return nuvo.usd(nuvo.mul(1, amount))
        }
      }
      const pairId = `${tokenOriginal}/${baseTokenOriginal}`
      const pair = wsPairList?.find((pair) => pair.pairId === pairId)
      if (pair) {
        return nuvo.usd(nuvo.mul(pair.price, amount))
      } else {
        return ''
      }
    },
    [wsPairList],
  )

  const assets = useMemo(() => {
    return dexAssets
      .filter((e) => {
        if (currentOnly) {
          return e.tokenOriginal && pairId.includes(e.tokenOriginal)
        } else {
          return true
        }
      })
      .map((asset) => ({
        ...asset,
        usd: {
          amount: getUSD(asset.amount, asset.tokenOriginal),
          frozenOut: getUSD(asset.frozenOut, asset.tokenOriginal),
          amountCanUse: getUSD(asset.amountCanUse, asset.tokenOriginal),
        },
        formatted: {
          amount: formatPriceUI(asset.amount, asset.tokenOriginal, 0),
          frozenOut: formatPriceUI(asset.frozenOut, asset.tokenOriginal, 0),
          amountCanUse: formatPriceUI(asset.amountCanUse, asset.tokenOriginal, 0),
        },
      }))
  }, [dexAssets, currentOnly, pairId, getUSD])

  useEffect(() => {
    if (!isLogin) return
    initDexAssets()

    realtimePrivate.subscribe('user.fund.refresh', initDexAssets)
    return () => {
      realtimePrivate.unsubscribe('user.fund.refresh', initDexAssets)
    }
  }, [isLogin])

  return { assets }
}
