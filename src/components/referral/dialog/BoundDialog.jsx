import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import useUserStore from '@/models/useUserStore'
import { nuvo } from '@/utils/nuvo'
import '../index.scss'
import Dialog from '@/components/public/dialog'
import ExclamationMark from '@/assets/img/referral/exclamation-mark.svg'

const BoundDialog = (props) => {
  const { t } = useTranslation()

  const navigate = useNavigate()
  const myInvitation = useUserStore((state) => state.myInvitation)

  const [ethAddress, setEthAddress] = useState('')
  const close = () => {
    props.close()
    if (location.pathname.startsWith('/trading-odyssey') || location.pathname.startsWith('/t/')) {
      navigate('/trading-odyssey')
    } else {
      navigate('/referral')
    }
  }

  useEffect(() => {
    if (myInvitation) {
      setEthAddress(myInvitation.ethAddress || '')
    }
  }, [myInvitation])

  return (
    <Dialog show={props.visible} maskBlur={true} className="dialog-bind-tip" onClose={close}>
      <main>
        <ExclamationMark className="icon" />
        <div className="title">{t('referral:you-already-have-a-referrer')}</div>
        <div className="subtitle">
          {t('referral:you-already-have-a-referrer-0x', {
            address: nuvo.formatAddress(ethAddress),
          })}
        </div>
        <Button variant="contained" size="huge" onClick={close}>
          {t('trade.confirm')}
        </Button>
      </main>
    </Dialog>
  )
}

export default BoundDialog
