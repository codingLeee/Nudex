// import { useState } from 'react'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import '../index.scss'
import Dialog from '@/components/public/dialog'
import SuccessLink from '@/assets/img/referral/SuccessLink.svg'
import SuccessUnlink from '@/assets/img/referral/SuccessUnlink.svg'

const SuccessBound = (props) => {
  const { t } = useTranslation()

  const { visible, close, unbind } = props

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-bind-success" onClose={close}>
      <div className="content-box">
        {unbind ? <SuccessUnlink /> : <SuccessLink />}
        <div className="title">
          {unbind ? t('referral:successfully-unbind') : t('referral:successfully-bind')}
        </div>
        <div className="subtitle">
          {unbind ? t('referral:you-can-bind') : t('referral:your-account-is-now-bound')}
        </div>
        <Button variant="contained" size="medium" onClick={close}>
          {t('trade.confirm')}
        </Button>
      </div>
    </Dialog>
  )
}

export default SuccessBound
