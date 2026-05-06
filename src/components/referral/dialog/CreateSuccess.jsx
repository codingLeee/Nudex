// import { useState } from 'react'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import '../index.scss'
import Dialog from '@/components/public/dialog'
import SuccessCheck from '@/assets/img/referral/success-check.svg'

const CreateSuccess = (props) => {
  const { t } = useTranslation()

  const { visible, close } = props

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-bind-success" onClose={close}>
      <div className="content-box">
        <SuccessCheck />
        <div className="title">{t('referral:created-successfully')}</div>
        <div className="subtitle">{t('referral:go-to-discord-to-invite')}</div>
        <Button variant="contained" size="medium" onClick={close}>
          {t('referral:go-to-discord')}
        </Button>
      </div>
    </Dialog>
  )
}

export default CreateSuccess
