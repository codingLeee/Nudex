import localforage from 'localforage'
import { useCallback } from 'react'
import { useDisconnect } from 'wagmi'
import { useNavigate } from 'react-router-dom'

import { useUserStore } from '@/models/useUserStore'
import { localstorageKeys } from '@/interfaces/localstorageKeys'
import useActivityStore from '@/models/useActivityStore'
import useAuthPendingStore from '@/models/useAuthPendingStore'
import useChartStore from '@/models/useChartStore'

export const useLogout = () => {
  const navigate = useNavigate()
  const { disconnectAsync } = useDisconnect()
  const resetUserStore = useUserStore((state) => state.reset)
  const resetActivityStore = useActivityStore((state) => state.reset)
  const resetAuthPendingStore = useAuthPendingStore((state) => state.reset)
  const resetAiChartStore = useChartStore((state) => state.reset)

  const logout = useCallback(async () => {
    await disconnectAsync().catch((err) => {
      console.log(err)
    })

    await localforage.removeItem(localstorageKeys.AccessToken_Nuvo)
    await localforage.removeItem(localstorageKeys.AccessToken_Nudex)
    localStorage.removeItem('referralToken')
    localStorage.removeItem('user_id')
    await resetUserStore()
    await resetActivityStore()
    await resetAuthPendingStore()
    await resetAiChartStore()

    navigate('/', { replace: true })
    window.location.reload()
  }, [
    disconnectAsync,
    navigate,
    resetUserStore,
    resetActivityStore,
    resetAuthPendingStore,
    resetAiChartStore,
  ])

  return { logout }
}
