import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'

import Dialog from '@/components/public/dialog'
import NudexLoading from '@/components/basc-components/NudexLoading'
import formatPrecisionUI from '@/utils/formatPrecisionUI'

const SuccessDialog = (props) => {
  const { t } = useTranslation()
  const { visible, close, confirmData } = props
  const [loading] = useState(false)

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-confirm" onClose={close}>
      {confirmData && (
        <div className="flex flex-col items-center gap-6">
          <img className="w-[42px]" src="/img/landingpage/check.svg" alt="" />
          <div className="text-[20px] font-bold">{t('withdraw.requestSubmitted')}</div>
          <div className="text-[14px] text-center">
            {t('withdraw.withdrawSubmittedTip', {
              amount: formatPrecisionUI(confirmData.amount, 0),
              token: confirmData.selectedWithdrawToken,
              address: confirmData.toAddress,
            })}
          </div>
          <Button variant="contained" fullWidth size="large" onClick={close}>
            {t('trade.confirm')}
          </Button>
        </div>
      )}
      <NudexLoading loading={loading} />
    </Dialog>
  )
}

export default SuccessDialog
