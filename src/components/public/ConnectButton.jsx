import { useCallback, useState, useEffect } from 'react'
import { useAccount, useSignMessage, useDisconnect, useAccountEffect, useConnect } from 'wagmi'
import { LoadingButton } from '@mui/lab'
import { useTranslation } from 'react-i18next'
import localforage from 'localforage'

import ConnectModal from '../wallet/ConnectModal'
import ConfirmationDialog from '../wallet/ConfirmationDialog'

import { fetchSignMessage, fetchLoginCode, acceptLogin } from '@/apis/nuvo'
import { fetchLoginToken } from '@/apis'
import { getFingerprintCode } from '@/utils/nuvo'
import useToast from '@/hooks/useToast'
import useUserStore from '@/models/useUserStore'
import useEventChannel from '@/hooks/useEventChannel'
import { localstorageKeys } from '@/interfaces/localstorageKeys'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function ConnectButton() {
  const { isConnected, address, connector } = useAccount()
  const { isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const { signMessageAsync } = useSignMessage()
  const { on } = useEventChannel()
  const toast = useToast()
  const { t } = useTranslation()
  const [isLogin, setIsLogin] = useState(false)
  const [needLogin, setNeedLogin] = useState(false)
  const [open, setOpen] = useState(false)
  const [openConfirmation, setOpenConfirmation] = useState(false)
  const [token, setToken] = useState('')
  const [loginCode, setLoginCode] = useState('')
  const initUserInfo = useUserStore((state) => state.initUserInfo)
  const inputReferralCode = useUserStore((state) => state.inputReferralCode)
  const setInputReferralCode = useUserStore((state) => state.setInputReferralCode)
  const { isMobile } = useEnvironmentDetection()

  const handleAccept = async () => {
    setOpenConfirmation(false)
    await acceptLogin({ token })
    finalLogin({ code: loginCode })
  }

  const handleDecline = () => {
    setOpenConfirmation(false)
    disconnect()
    setIsLogin(false)
  }

  const finalLogin = useCallback(
    async ({ code }) => {
      const encodedCode = await getFingerprintCode(code)
      const tokenRes = await fetchLoginToken({
        code: encodedCode,
        invitationCode: inputReferralCode,
      }).catch((e) => {
        if (e.code == '60004') {
          toast.error(t('error:60004'))
        } else if (e.code == '4509') {
          toast.error(t('error:4509'))
        } else {
          toast.error(e.msg)
        }

        disconnect()
        setInputReferralCode('')
      })

      if (!tokenRes?.nuvoToken || !tokenRes?.token) return setIsLogin(false)

      await localforage.setItem(localstorageKeys.AccessToken_Nuvo, tokenRes.nuvoToken)
      await localforage.setItem(localstorageKeys.AccessToken_Nudex, `Bearer ${tokenRes.token}`)

      initUserInfo()
      setIsLogin(false)
    },
    [disconnect, initUserInfo, t, toast, inputReferralCode],
  )

  const login = useCallback(async () => {
    setIsLogin(true)
    // TODO：wallet type
    const walletType = /bitget/i.test(connector.name) ? 'BITGET' : 'METAMASK'
    const res = await fetchSignMessage({ address, walletType })
    if (!res?.msg) return setIsLogin(false)

    const signature = await signMessageAsync({ message: res.msg }).catch((e) => {
      toast.error(e.shortMessage)
      disconnect()
    })
    if (!signature) return setIsLogin(false)

    const codeRes = await fetchLoginCode({ address, walletType, signature })
    if (!codeRes?.code) return setIsLogin(false)

    if (!codeRes.is_authorized) {
      setOpenConfirmation(true)
      setToken(codeRes.token)
      setLoginCode(codeRes.code)
      return
    }

    finalLogin({ code: codeRes.code })
  }, [address, connector?.name, disconnect, finalLogin, signMessageAsync, toast])

  useAccountEffect({
    onConnect: () => {
      setNeedLogin(true)
    },
    onDisconnect: () => {
      setNeedLogin(false)
    },
  })

  useEffect(() => {
    if (isConnected && needLogin) {
      login()
      setNeedLogin(false)
    }
  }, [isConnected, needLogin, login])

  useEffect(() => {
    on('login', () => {
      if (address) {
        disconnect()
      }
      setOpen(true)
    })
  }, [on, address, disconnect])

  return (
    <>
      <LoadingButton
        loading={isPending || isLogin}
        onClick={() => setOpen(true)}
        variant="outlined"
        color="light"
        sx={{
          boxSizing: 'border-box',
          border: '2px solid transparent',
          position: 'relative',
          background: '#000',
          backgroundClip: 'padding-box',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: '-2px',
            background: 'linear-gradient(90deg, #00BCFC 0.04%, #FF00FF 99.96%)',
            zIndex: -1,
            borderRadius: 'inherit',
            transition: 'all 0.3s ease',
          },
        }}
      >
        {isMobile ? t('public.connect') : t('public.connectWallet')}
      </LoadingButton>
      <ConnectModal open={open} onClose={() => setOpen(false)} />
      <ConfirmationDialog
        open={openConfirmation}
        onClose={handleDecline}
        onAccept={handleAccept}
        onDecline={handleDecline}
      />
    </>
  )
}
