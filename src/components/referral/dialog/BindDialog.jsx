import { useState, useEffect } from 'react'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import SuccessBound from './SuccessBound.jsx'

import '../index.scss'
import Dialog from '@/components/public/dialog'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import LogoNudex from '@/assets/img/referral/LogoNudex.svg'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import Link from '@/assets/img/referral/Link.svg'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'
import axiosApi from '@/utils/axios'

const BindDialog = (props) => {
  const { t } = useTranslation()

  const { visible, close, bindType } = props
  const toast = useToast()
  const [successBoundVisible, setSuccessBoundVisible] = useState(false)
  const referralToken = localStorage.getItem('referralToken')
  const initProfile = useUserStore((state) => state.initProfile)
  const bind = () => {
    switch (bindType) {
      case 'Telegram':
        break
      case 'Discord':
        loginDiscord()
        break
      case 'X':
        loginX()
        break
    }
  }

  useEffect(() => {
    if (visible && bindType === 'Telegram') {
      initTelegram()
    }
  }, [bindType, visible])

  const loginDiscord = () => {
    const discordUrl = new URL(
      'https://discord.com/oauth2/authorize?' +
        new URLSearchParams({
          client_id: import.meta.env.VITE_REFERRAL_DC,
          redirect_uri: location.origin + '/referral',
          response_type: 'code',
          state: 'random',
          scope: ['email', 'identify'].join(' '),
        }),
    )
    const popup = window.open(discordUrl.href, 'Discord Auth', 'width=500,height=600')
    if (!popup || popup.closed || typeof popup.closed == 'undefined') {
      alert('Popup blocked! Please allow popups for this website.')
    }
    const listener = (event) => {
      if (event.origin === location.origin) {
        const { code, state } = event.data
        if (code && state === 'random') {
          bindAccount(3, code)
          console.log('Discord code received:', code)
          popup.close()
          window.removeEventListener('message', listener)
        }
      }
    }

    window.addEventListener('message', listener)
  }
  const initTelegram = () => {
    // 文档
    // https://core.telegram.org/widgets/login
    // https://core.telegram.org/bots/api#authorizing-your-bot
    // https://api.telegram.org/bot7476570796:AAGeVfFiDpGCSCE3osMjuwLd17Zhx4C7K6M/getMe
    // 加载 Telegram Widget 的脚本
    const script = document.createElement('script')
    script.src = 'https://telegram.org/js/telegram-widget.js?22'
    script.async = true
    script.setAttribute('data-telegram-login', import.meta.env.VITE_REFERRAL_TG)
    script.setAttribute('data-size', 'medium')
    script.setAttribute('data-onauth', 'onTelegramAuth(user)')
    script.setAttribute('data-request-access', 'write')
    document.getElementById('telegram-button').appendChild(script)

    window.onTelegramAuth = function (user) {
      const code = new URLSearchParams(user).toString()
      bindAccount(2, code)
    }
  }
  const loginX = async () => {
    const authUrl = new URL(
      `https://twitter.com/i/oauth2/authorize?` +
        new URLSearchParams({
          response_type: 'code',
          client_id: import.meta.env.VITE_REFERRAL_X,
          redirect_uri: location.origin + '/referral',
          scope: ['tweet.read', 'users.read'].join(' '),
          state: 'state',
          code_challenge: 'challenge',
          code_challenge_method: 'plain',
        }),
    )
    const popup = window.open(authUrl.href, 'Twitter Auth', 'width=500,height=600')
    const listener = (event) => {
      if (event.origin === location.origin) {
        const { code, state } = event.data
        if (code && state === 'state') {
          bindAccount(1, code)
          console.log('Twitter Authorization code received:', code)
          popup.close()
          window.removeEventListener('message', listener)
        }
      }
    }

    window.addEventListener('message', listener)
  }
  const initX = async () => {
    const url = new URL(window.location.href)
    const code = url.searchParams.get('code')
    const state = url.searchParams.get('state')
    if (state !== 'state') {
      return
    }
    bindAccount(1, code)
  }
  const bindAccount = async (type, code) => {
    if (referralToken) {
      const res = await axiosApi.referralApi({
        url: '/api/user/bindAccount',
        method: 'POST',
        data: {
          bindType: type,
          code: code,
          callBack: location.origin + '/referral',
        },
      })
      if (res.code === 200) {
        initProfile()
        setSuccessBoundVisible(true)
      } else {
        toast.error(t('referral:error.' + res.code))
      }
    } else {
      toast.error(t('referral:network-error-please-try-again-later'))
    }
  }
  useEffect(() => {
    if (referralToken) {
      initX()
    }
  }, [referralToken])

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-bind-discord" onClose={close}>
      <div className="head-box">
        <div className="line"> </div>
        {bindType === 'Telegram' && <LogoTelegram className="media" />}
        {bindType === 'Discord' && <LogoDiscord className="media" />}
        {bindType === 'X' && <LogoX className="media" />}
        <Link />
        <LogoNudex />
      </div>
      <div className="subtitle">
        {t('referral:bind')} {bindType} {t('referral:to-nudex')}
      </div>
      <Button variant="contained" size="medium" className="bind-btn" onClick={bind}>
        {bindType === 'Telegram' && <div id="telegram-button"></div>}
        {t('referral:bind')}
      </Button>
      <span>
        {t('referral:bind-tip1')} <br />
        {t('referral:bind-tip2')} <br />
        {t('referral:bind-tip3')} <br />
      </span>
      <SuccessBound
        visible={successBoundVisible}
        close={() => {
          setSuccessBoundVisible(false), close()
        }}
      />
    </Dialog>
  )
}

export default BindDialog
