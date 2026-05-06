import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'

import Dialog from '@/components/public/dialog'
import TokenLogo from '@/components/public/tokenLogo'
import formatPriceUI from '@/utils/pairPriceDiget'
import usePairStore from '@/models/usePairStore'

export default function OrderConfirmDialog({
  show,
  onClose,
  dialogTitle,
  pairId,
  pair,
  orderType,
  tradeType,
  price,
  amount,
  fee,
  total,
  onConfirm,
}) {
  const { t } = useTranslation()
  const officialPartner = usePairStore((state) => state.officialPartner)

  return (
    <Dialog
      show={show}
      maskBlur={true}
      title={dialogTitle}
      className="dialog-order"
      onClose={onClose}
    >
      <div className="content-header">
        <TokenLogo pairId={pairId} type="middle" />
        <div className="official-tag">
          <div className="title">
            <span className="tokenA">{pair.tokenA}</span>
            <span className="tokenB">/{pair.tokenB}</span>
            <span className={orderType}>{orderType}</span>
          </div>
          <div className="flex flex-col gap-1">
            {officialPartner(pairId) && (
              <img
                className={`${officialPartner(pairId) === 'partner' ? 'w-[70px]' : 'w-[62px]'}`}
                src={`/img/${officialPartner(pairId)}.svg`}
              />
            )}
          </div>
        </div>
      </div>

      <div className="info-box">
        <div className="info">
          <div className="left">{t('table.price')}</div>
          {tradeType === 'limit' ? (
            <div className="right">
              {formatPriceUI(price, pair.tokenBOriginal, 0)} {pair.tokenB}
            </div>
          ) : (
            <div className="right">
              {tradeType === 'limit' ? t('trade.limit') : t('trade.market')}
            </div>
          )}
        </div>
        <div className="info">
          <div className="left">{t('trade.quantity')}</div>
          <div className="right">
            {formatPriceUI(amount, pair.tokenAOriginal, 0)} {pair.tokenA} Token
          </div>
        </div>
        <div className="info">
          <div className="left">{t('trade.makerFee')}</div>
          <div className="right">
            {fee.makerRatio}/{fee.takerRatio}
          </div>
        </div>

        {tradeType === 'limit' && (
          <div className="info">
            <div className="left">{t('public.total')}</div>
            <div className="right">
              {formatPriceUI(total, pair.tokenBOriginal, 0)} {pair.tokenB}
            </div>
          </div>
        )}
      </div>

      <Button fullWidth size="large" variant="contained" onClick={onConfirm}>
        {t('trade.confirm')}
      </Button>
    </Dialog>
  )
}
