import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import './style.scss'
import Icon from '@/components/public/icon'

export default function InsufficientBalanceDialog({
  show,
  onClose,
  onClickDeposit,
  onClickModify,
}) {
  const { t } = useTranslation()
  return (
    <>
      <Dialog
        show={show}
        maskBlur={true}
        title={t('trade.insufficientTitle')}
        className="dialog-insufficient-confirm"
        onClose={() => onClose()}
      >
        <div className="content">
          <div onClick={onClickDeposit}>
            <div>{t('trade.deposit')}</div>
            <div>
              <Icon name="ArrowRight" width="24" height="24" />
            </div>
          </div>
          <div onClick={onClickModify} className="mt-5">
            <div>{t('trade.modifyEnableContent')}</div>
            <div>
              <Icon name="ArrowRight" width="24" height="24" />
            </div>
          </div>
        </div>
      </Dialog>
    </>
  )
}
