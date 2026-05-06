import { useEffect } from 'react'
import localforage from 'localforage'

import './index.scss'

import { localstorageKeys } from '@/interfaces/localstorageKeys'
import useGlobalLoading from '@/hooks/useGlobalLoading'
import { useUserStore } from '@/models/useUserStore'
import NudexLoading from '@/components/basc-components/NudexLoading'
import { fetchUserInfo, fetchLoginToken } from '@/apis'
import { getFingerprintCode } from '@/utils/nuvo'
import usePairStore from '@/models/usePairStore'
import useToast from '@/hooks/useToast'

const NuvoIframe = () => {
  const toast = useToast()
  const setUserInfo = useUserStore((state) => state.setUserInfo)
  const initSecurityInfo = useUserStore((state) => state.initSecurityInfo)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const initUserAssets = useUserStore((state) => state.initUserAssets)
  const initAllTokenList = useUserStore((state) => state.initAllTokenList)
  const initOwnedTokens = useUserStore((state) => state.initOwnedTokens)
  const initReferral = useUserStore((state) => state.initReferral)
  const initPairList = usePairStore((state) => state.initPairList)
  const initFeeList = useUserStore((state) => state.initFeeList)
  const initDepositList = useUserStore((state) => state.initDepositList)
  const { globalLoading, setGlobalLoading } = useGlobalLoading()

  const initOauth2 = async () => {
    const oauth2 = window.document.querySelector('#Oauth2')
    const iframe = oauth2.querySelector('iframe')
    const url = new URL(import.meta.env.VITE_OAUTH2_BASE_URL)
    url.searchParams.set('app_id', import.meta.env.VITE_DAPP_ID)
    url.searchParams.set('return_url', window.location.origin)
    iframe.src = url.href
    oauth2.addEventListener('click', () => {
      oauth2.style.display = 'none'
    })
  }
  const getUserInfo = async () => {
    const accessToken = await localforage.getItem(localstorageKeys.AccessToken_Nudex)
    if (accessToken) {
      const userInfo = await fetchUserInfo()
      if (userInfo) {
        setUserInfo(userInfo)
        // if (!useUserStore.getState().userInfo) {
        initReferral(accessToken)
        initDexAssets()
        initUserAssets()
        initOwnedTokens(userInfo.loginEthAddress)
        // }

        if (!useUserStore.getState().securityInfo) {
          initSecurityInfo()
        }
      } else {
        await localforage.removeItem(localstorageKeys.AccessToken_Nudex)
        await localforage.removeItem(localstorageKeys.AccessToken_Nuvo)
        window.location.reload()
      }
    } else {
      // TODO: router guard
      const href = window.location.href
      if (href.includes('/dashboard/')) {
        window.location.href = '/'
      }
    }
  }

  const login = async (code) => {
    setGlobalLoading(true)
    const res = await fetchLoginToken(await getFingerprintCode(code)).catch((error) => {
      toast.error(error?.msg)
    })

    if (res) {
      const { nuvoToken, token } = res
      if (nuvoToken && token) {
        await localforage.setItem(localstorageKeys.AccessToken_Nuvo, nuvoToken)
        await localforage.setItem(localstorageKeys.AccessToken_Nudex, `Bearer ${token}`)
        getUserInfo()
        initSecurityInfo()
      }
    }

    setGlobalLoading(false)
  }

  const initLogin = () => {
    const url = new URL(window.location.href)
    const code = url.searchParams.get('code')
    const state = url.searchParams.get('state')
    if (code && !state) {
      login(code)
      url.searchParams.delete('code')
      window.history.replaceState({}, '', url.toString())
    }
  }

  useEffect(() => {
    initOauth2()
    getUserInfo()
    initFeeList()
    initDepositList()
    initAllTokenList().then(() => {
      initPairList()
    })
    initLogin()
    window.addEventListener('message', async (event) => {
      const oauth2 = window.document.querySelector('#Oauth2')
      const iframe = oauth2.querySelector('iframe')
      if (event.origin === new URL(iframe.src).origin) {
        if (event.data === 'close') {
          oauth2.style.display = 'none'
        } else if (event.data?.type === 'login-success') {
          login(event.data.code)
        }
      }
    })
  }, [])

  return (
    <div id="Oauth2">
      <iframe id="Oauth2-iframe"></iframe>
      <NudexLoading loading={globalLoading} />
    </div>
  )
}

export default NuvoIframe
