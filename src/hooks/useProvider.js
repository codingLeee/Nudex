import { PolisClient } from '@metis.io/middleware-client'
import localforage from 'localforage'
import { useEffect, useState } from 'react'

import { localstorageKeys } from '@/interfaces/localstorageKeys'
import useIsLogin from '@/hooks/nudex/useIslogin'

export default function useProvider() {
  const isLogin = useIsLogin()
  const [provider, setProvider] = useState(null)

  const initProvider = async () => {
    const { accessToken } = await localforage.getItem(localstorageKeys.AccessToken_Nuvo)
    const polisClient = new PolisClient({
      chainId: import.meta.env.VITE_CHAIN_ID,
      appId: import.meta.env.VITE_DAPP_ID,
      apiHost: import.meta.env.VITE_NUVO_BASE_URL,
      oauthHost: import.meta.env.VITE_OAUTH2_BASE_URL,
    })
    await polisClient.connect(accessToken, true)
    setProvider(polisClient.web3Provider)
  }

  useEffect(() => {
    if (isLogin) {
      initProvider()
    }
  }, [isLogin])

  return provider
}
