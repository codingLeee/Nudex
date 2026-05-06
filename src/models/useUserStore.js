import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import localforage from 'localforage'

import axiosApi from '@/utils/axios'
import { nuvo } from '@/utils/nuvo'
import {
  fetchUserFunds,
  fetchUserAssets,
  fetchDepositTokenList,
  fetchFeeList,
  fetchOwnedTokens,
  fetchListingTokens,
  fetchUserInfo,
  fetchAuthorizedAmount,
} from '@/apis'
import { parseToken } from '@/utils/pair'
import { localstorageKeys } from '@/interfaces/localstorageKeys'

const formatTokenList = (tokens) => {
  const list = tokens.map((token) => {
    let data = {
      p: 'nip-20',
      op: 'mint',
      tick: '-',
      id: 0,
      amt: 0,
      dataurl: '',
      of: '',
      contract: undefined,
      cmint: undefined,
    }
    if (token.data.startsWith('data:,')) {
      try {
        data = JSON.parse(token.data.slice(6))
      } catch (error) {
        console.error(error)
      }
    }
    const ticker = {
      name: token.ticker,
      type: data.p,
      blockNumber: token.block_number,
      maxAmount: Number(token.maxamount),
      maxMint: Number(token.mint_limit),
      dataurl: data.dataurl || '',
      officialMint: data.of || '',
      contract: data.contract,
      progress: 0,
      holders: '',
      cmint: data.cmint || undefined,
      ownedTokens: [],
    }
    return ticker
  })
  return list
}

export const formatToken = (tokenOriginal) => {
  if (tokenOriginal?.startsWith('NUDEX_')) {
    const array = tokenOriginal.split('_')
    return array[1]
  } else {
    return tokenOriginal
  }
}

const initState = {
  termsAgreed: false,
  userInfo: null,
  securityLevel: 'Low',
  securityInfo: null,
  allTokenList: [],
  userAssets: {
    userId: '',
    totalAsset: 0,
    tradingVolume: 0,
    vipLevel: 1,
  },
  dexAssets: [],
  depositList: [],
  ownedTokensList: [],
  feeList: [],
  referralInfo: null,
  myInvitation: null,
  myAchievementInfo: null,
}

export const useUserStore = create(
  persist(
    (set, get) => ({
      ...initState,
      setTermsAgreed: (payload) => set({ termsAgreed: payload }),
      setUserInfo: (payload) => set({ userInfo: { ...payload } }),
      initUserInfo: async () => {
        const res = await fetchUserInfo()
        if (res) {
          localStorage.setItem('user_id', res.userId)
          set({ userInfo: res })
        }
      },
      initSecurityInfo: async () => {
        const res = await axiosApi.nuvoApi.get('/api/v1/oauth2/settings/security_info')
        if (res?.code === 200) {
          set({ securityInfo: res.data })

          const info = res.data
          const securityFeatures = [
            info.gg_open || info.sms_open,
            info.anti_code_open,
            info.wallet_pwd_open,
            !!info.email,
            info.new_ip_verify,
          ]
          const count = securityFeatures.filter(Boolean).length
          if (count <= 2) {
            set({ securityLevel: 'Low' })
          } else if (count > 2 && count < 5) {
            set({ securityLevel: 'Medium' })
          } else {
            set({ securityLevel: 'High' })
          }
        }
      },
      initAllTokenList: async () => {
        const tokens = await fetchListingTokens()
        if (tokens.length) {
          const list = formatTokenList(tokens)
          set({ allTokenList: list })
        }
      },
      initUserAssets: async () => {
        const res = await fetchUserAssets()
        if (res) {
          set({ userAssets: res })
        }
      },
      setDexAssets: (payload) => set({ dexAssets: { ...payload } }),
      initDexAssets: async () => {
        const { list } = await fetchUserFunds()
        if (list) {
          const res = await fetchAuthorizedAmount({
            ticker: list.map((e) => e.tokenSymbol).join(','),
            authType: 'trade',
          })
          const res2 = await fetchAuthorizedAmount({
            ticker: list.map((e) => e.tokenSymbol).join(','),
            authType: 'withdraw',
          })
          const format = (e) => {
            const token = parseToken(e.tokenSymbol)
            const amount = nuvo.formatUnits(e.amount, token.decimals)
            // 已经减去冻结
            const authorizedAmount = nuvo.formatUnits(
              Math.max(res.find((item) => item.ticker === token.original)?.amount, 0),
              token.decimals,
            )
            const withdrawAuthorizedAmount = nuvo.formatUnits(
              Math.max(res2.find((item) => item.ticker === token.original)?.amount, 0),
              token.decimals,
            )
            const frozenIn = nuvo.formatUnits(e.frozenIn, token.decimals)
            let frozenOut = nuvo.formatUnits(e.frozenOut, token.decimals)
            frozenOut = nuvo.lte(frozenOut) ? '0' : frozenOut

            const available = Math.min(nuvo.sub(amount, frozenOut), authorizedAmount)
            const amountCanUse = nuvo.gt(available, 0) ? available : '0'
            const withdrawableAmount = Math.max(nuvo.sub(amount, frozenOut), 0)
            return {
              tokenOriginal: token.original,
              tokenDecimals: token.decimals,
              tokenSymbol: token.symbol,
              tokenSymbolOriginal: token.symbolOriginal,
              tokenType: e.tokenType,
              amount, // 总资产
              amountCanUse, // 可用资产
              authorizedAmount, // 授权资产
              frozenIn, // 充值冻结中
              frozenOut, // 交易冻结中
              withdrawableAmount, // 可提现资产
              withdrawAuthorizedAmount, // 提现授权资产
            }
          }

          set({ dexAssets: list.map(format) })
        }
      },
      initDepositList: async () => {
        const list = await fetchDepositTokenList().catch(() => {
          return []
        })

        if (list?.length) {
          set({ depositList: list })
        } else {
          set({ depositList: [] })
        }
      },
      initOwnedTokens: async (address) => {
        const tokens = await fetchOwnedTokens(address)
        set({ ownedTokensList: tokens })
      },
      setOwnedTokensList: (payload) => set({ ownedTokensList: payload || [] }),
      initFeeList: async () => {
        const data = await fetchFeeList().catch(() => {})
        if (data) {
          set({ feeList: data })
        }
      },
      inputReferralCode: '',
      setInputReferralCode: (payload) => set({ inputReferralCode: payload }),
      initReferral: async () => {
        const accessToken = await localforage.getItem(localstorageKeys.AccessToken_Nudex)
        const res = await axiosApi.referralApi({
          method: 'POST',
          url: '/api/user/login',
          headers: { Authorization: accessToken },
        })
        const referralToken = res.data?.token
        if (referralToken) {
          localStorage.setItem('referralToken', referralToken)
          const inviteCode = get().inputReferralCode
          if (inviteCode) {
            await axiosApi
              .referralApi({
                method: 'GET',
                url: '/api/invite/bindRelationship',
                params: {
                  code: inviteCode,
                },
              })
              .catch(() => {})
            set({ inputReferralCode: '' })
          }
          await get().initProfile()
          await get().getMyInvitation()
          get().getMyAchievementInfo()
        }
      },
      initProfile: async () => {
        const res = await axiosApi.referralApi({
          method: 'GET',
          url: '/api/user/profile',
        })
        const inviteCode = res.data?.inviteCode || ''
        if (inviteCode) {
          res.data.inviteCode = inviteCode.toUpperCase()
          set({ referralInfo: res.data })
          if (sessionStorage.fromMedia && !res.data.media) {
            axiosApi.referralApi({
              method: 'GET',
              url: '/api/user/bindMedia',
              params: { bindType: sessionStorage.fromMedia },
            })
          }
        }
      },
      getMyInvitation: async () => {
        const res = await axiosApi.referralApi({
          method: 'GET',
          url: '/api/invite/getMyInvitation',
        })
        if (res.code === 200) {
          set({ myInvitation: res.data })
        }
      },
      getMyAchievementInfo: async () => {
        const res = await axiosApi.referralApi({
          method: 'GET',
          url: '/api/achievement/getMyArchievementInfo',
        })
        if (res.code === 200) {
          set({ myAchievementInfo: res.data })
        }
      },
      reset: () => {
        const { termsAgreed } = get()
        set({
          ...initState,
          termsAgreed,
        })
      },
    }),
    {
      name: 'userStore',
      partialize: (state) => {
        const { referralInfo, ...persistedState } = state
        return persistedState
      },
    },
  ),
)

export default useUserStore
