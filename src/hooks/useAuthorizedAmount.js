import { useMemo, useState, useEffect } from 'react'

import usePairStore from '@/models/usePairStore'
import useUserStore from '@/models/useUserStore'
import useIsLogin from '@/hooks/nudex/useIslogin'

export default function useAuthorizedAmount() {
  const isLogin = useIsLogin()
  const [loading, setLoading] = useState(true)
  const { tokenAOriginal, tokenBOriginal } = usePairStore((state) => state.pair)
  const dexAssets = useUserStore((state) => state.dexAssets)

  const tokenA = useMemo(
    () => dexAssets.find((item) => item.tokenOriginal === tokenAOriginal),
    [dexAssets, tokenAOriginal],
  )
  const tokenB = useMemo(
    () => dexAssets.find((item) => item.tokenOriginal === tokenBOriginal),
    [dexAssets, tokenBOriginal],
  )

  useEffect(() => {
    if (dexAssets.length || !isLogin) {
      setLoading(false)
    }
  }, [dexAssets, isLogin])

  return {
    authorizeTokenA: tokenA?.authorizedAmount || '0',
    authorizeTokenB: tokenB?.authorizedAmount || '0',
    loading,
  }
}
