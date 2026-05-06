import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import './style.scss'

export default function AuthDisableDialog({ show, onClose, onConfirm }) {
  const { t } = useTranslation()

  return (
    <>
      <Dialog
        show={show}
        maskBlur={true}
        title={t('trade.insuAuth')}
        className="dialog-authorize-confirm"
        onClose={() => onClose()}
      >
        <p className="content">{t('trade.insuAuthTips')}</p>

        <div className="btn-box">
          <Button onClick={() => onClose()} variant="outlined" color="secondary" size="large">
            {t('trade.cancelBtn')}
          </Button>
          <Button onClick={onConfirm} variant="contained" size="large">
            {t('trade.confirm')}
          </Button>
        </div>
      </Dialog>
    </>
  )
}
