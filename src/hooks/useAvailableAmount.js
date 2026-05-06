import { useMemo, useState, useEffect } from 'react'

import usePairStore from '@/models/usePairStore'
import useUserStore from '@/models/useUserStore'
import useIsLogin from '@/hooks/nudex/useIslogin'

export default function useAvailableAmount() {
  const isLogin = useIsLogin()
  const pair = usePairStore((state) => state.pair)
  const dexAssets = useUserStore((state) => state.dexAssets)
  const [loading, setLoading] = useState(true)

  const dexAssetTokenA = useMemo(() => {
    const dexAsset = dexAssets.find((e) => e.tokenSymbol === pair.tokenA)
    return dexAsset
  }, [dexAssets, pair])

  const dexAssetTokenB = useMemo(() => {
    const dexAsset = dexAssets.find((e) => e.tokenSymbol === pair.tokenB)
    return dexAsset
  }, [dexAssets, pair])

  useEffect(() => {
    if (!dexAssets.length && isLogin) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
      }, 2000)
    } else if (dexAssets.length || !isLogin) {
      setLoading(false)
    }
  }, [dexAssets, isLogin])

  return {
    dexAssetTokenA,
    dexAssetTokenB,
    amountCanuseTokenA: dexAssetTokenA?.amountCanUse,
    amountCanuseTokenB: dexAssetTokenB?.amountCanUse,
    amountAuthorizedTokenA: dexAssetTokenA?.authorizedAmount,
    amountAuthorizedTokenB: dexAssetTokenB?.authorizedAmount,
    loading,
  }
}
