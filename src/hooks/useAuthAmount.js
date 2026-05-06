import { useState, useMemo, useEffect } from 'react'

import useIsLogin from '@/hooks/nudex/useIslogin'
import useUserStore from '@/models/useUserStore'

export default function useAuthAmount(tokenOriginal) {
  const isLogin = useIsLogin()
  const dexAssets = useUserStore((state) => state.dexAssets)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const [loading, setLoading] = useState(true)

  const token = useMemo(
    () => dexAssets.find((item) => item.tokenOriginal === tokenOriginal),
    [dexAssets, tokenOriginal],
  )

  useEffect(() => {
    if (dexAssets.length || !isLogin) {
      setLoading(false)
    }
  }, [dexAssets, isLogin])

  return {
    authorizeToken: token?.authorizedAmount || '0',
    authLoading: loading,
    refetch: initDexAssets,
  }
}
