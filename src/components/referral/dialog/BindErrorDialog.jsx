import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import '../index.scss'
import Dialog from '@/components/public/dialog'
import ExclamationMark from '@/assets/img/referral/exclamation-mark.svg'

const BindErrorDialog = (props) => {
  const { t } = useTranslation()

  const navigate = useNavigate()
  const close = () => {
    props.close()
    if (location.pathname.startsWith('/trading-odyssey') || location.pathname.startsWith('/t/')) {
      navigate('/trading-odyssey')
    } else {
      navigate('/referral')
    }
  }
  return (
    <Dialog show={props.visible !== 0} maskBlur={true} className="dialog-bind-tip" onClose={close}>
      <main>
        <ExclamationMark className="icon" />
        {props.visible === 100102 && (
          <>
            <div className="title">{t('referral:unable-to-referral-yourself')}</div>
            <div className="subtitle">{t('referral:cannot-own-referral-link')} </div>
          </>
        )}
        {props.visible === 100103 && (
          <>
            <div className="title">{t('referral:already-associated')}</div>
            <div className="subtitle">{t('referral:already-associated-with')}</div>
          </>
        )}
        <Button variant="contained" size="huge" onClick={close}>
          {t('trade.confirm')}
        </Button>
      </main>
    </Dialog>
  )
}

export default BindErrorDialog
