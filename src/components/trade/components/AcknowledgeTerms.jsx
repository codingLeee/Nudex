import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import useUserStore from '@/models/useUserStore'

export default function AcknowledgeTerms() {
  const { t } = useTranslation()
  const termsAgreed = useUserStore((state) => state.termsAgreed)
  const setTermsAgreed = useUserStore((state) => state.setTermsAgreed)

  const onAccept = () => {
    setTermsAgreed(true)
  }
  const onDecline = () => {
    history.back()
  }

  return (
    <Dialog
      show={!termsAgreed}
      maskBlur={true}
      title={t('trade.agreeTitle')}
      className="dialog-detail terms"
      onClose={() => {}}
    >
      <p>{t('trade.agreeP1')}</p>
      <span>{t('trade.agreeP2')}</span>
      <p>{t('trade.agreeP3')}</p>

      <Button sx={{ mt: 3 }} variant="contained" onClick={onAccept}>
        {t('trade.agreeConfirm')}
      </Button>
      <Button variant="outlined" onClick={onDecline}>
        {t('trade.agreeCancel')}
      </Button>
    </Dialog>
  )
}
