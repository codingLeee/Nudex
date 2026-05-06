import { useMemo } from 'react'

import usePairStore from '@/models/usePairStore'
import useUserStore from '@/models/useUserStore'
import useAuthPendingStore from '@/models/useAuthPendingStore'

export default function useCurrentTokenStatus(isSell) {
  const pair = usePairStore((state) => state.pair)
  const dexAssets = useUserStore((state) => state.dexAssets)
  const authPending = useAuthPendingStore((state) => state.authPending)

  const isDesposited = useMemo(() => {
    const tokenOriginal = isSell ? pair.tokenAOriginal : pair.tokenBOriginal
    return !!dexAssets.some((item) => item.tokenOriginal === tokenOriginal)
  }, [dexAssets, isSell, pair.tokenAOriginal, pair.tokenBOriginal])

  const isAuthorized = useMemo(() => {
    const tokenOriginal = isSell ? pair.tokenAOriginal : pair.tokenBOriginal
    return dexAssets.find((item) => item.tokenOriginal === tokenOriginal)?.authorizedAmount !== '0'
  }, [dexAssets, isSell, pair.tokenAOriginal, pair.tokenBOriginal])

  const isAuthPending = useMemo(() => {
    const tokenOriginal = isSell ? pair.tokenAOriginal : pair.tokenBOriginal
    return !!authPending.find((item) => item.tokenOriginal === tokenOriginal)
  }, [authPending, isSell, pair])

  return {
    isDesposited,
    isAuthorized,
    isAuthPending,
  }
}
