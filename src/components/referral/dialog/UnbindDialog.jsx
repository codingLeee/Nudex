import { useState } from 'react'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import SuccessBound from './SuccessBound.jsx'

import axiosApi from '@/utils/axios'
import '../index.scss'
import Dialog from '@/components/public/dialog'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import LogoNudex from '@/assets/img/referral/LogoNudex.svg'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import UnLink from '@/assets/img/referral/UnLink.svg'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'

const UnbindDialog = (props) => {
  const { visible, close, bindType } = props
  const { t } = useTranslation()
  const toast = useToast()
  const initProfile = useUserStore((state) => state.initProfile)
  const [successBoundVisible, setSuccessBoundVisible] = useState(false)
  const referralToken = localStorage.getItem('referralToken')
  const unbind = () => {
    switch (bindType) {
      case 'Telegram':
        unbindAccount(2)
        break
      case 'Discord':
        unbindAccount(3)
        break
      case 'X':
        unbindAccount(1)
        break
    }
  }
  const unbindAccount = async (type) => {
    if (referralToken) {
      const res = await axiosApi.referralApi({
        url: '/api/user/unBind',
        method: 'POST',
        data: {
          bindType: type,
        },
      })
      if (res.code === 200) {
        setSuccessBoundVisible(true)
        initProfile()
      } else {
        toast.error(t('referral:error.' + res.code))
      }
    } else {
      toast.error(t('referral:network-error-please-try-again-later'))
    }
  }

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-bind-discord" onClose={close}>
      <div className="head-box">
        <div className="line"> </div>
        {bindType === 'Telegram' && <LogoTelegram className="media" />}
        {bindType === 'Discord' && <LogoDiscord className="media" />}
        {bindType === 'X' && <LogoX className="media" />}
        <UnLink />
        <LogoNudex />
      </div>
      <div className="subtitle">{t('referral:unbind-tip', { social: bindType })}</div>
      <Button variant="contained" size="medium" className="bind-btn" onClick={unbind}>
        {t('referral:unbind')}
      </Button>
      <span>{t('referral:once-unbound-nudex', { social: bindType })}</span>
      <SuccessBound
        visible={successBoundVisible}
        close={() => {
          setSuccessBoundVisible(false), close()
        }}
        unbind={true}
      />
    </Dialog>
  )
}

export default UnbindDialog
