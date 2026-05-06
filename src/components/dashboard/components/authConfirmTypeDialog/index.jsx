import { Tooltip, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import TokenLogo from '@/components/public/tokenLogo'
import formatPriceUI from '@/utils/pairPriceDiget'
import './style.scss'

export default function AuthConfirmTypeDialog({
  show,
  onClose,
  currentToken,
  isSell,
  pair,
  enableAmount,
  frozenOut,
  onClickDeactivate,
  onClickModify,
}) {
  const { t } = useTranslation()

  return (
    <>
      <Dialog
        show={show}
        maskBlur={true}
        title={t('deposit.enabledToken', {
          token: currentToken,
        })}
        className="dialog-authType-confirm"
        onClose={() => onClose()}
      >
        <div className="logo">
          <TokenLogo pairId={!isSell ? pair.tokenBOriginal : pair.tokenAOriginal} type="large" />
        </div>

        <Tooltip placement="top" title={currentToken.includes('...') && currentToken}>
          <div className="token">{currentToken}</div>
        </Tooltip>

        <div className="amount">
          <div>
            <div className="des">{t('deposit.enableAmount')}</div>
            <div className="quanity">
              {!isSell ? (
                <div>
                  {formatPriceUI(enableAmount, pair.tokenBOriginal, 0)} {pair.tokenB}
                </div>
              ) : (
                <div>
                  {formatPriceUI(enableAmount, pair.tokenAOriginal, 0)}&nbsp;
                  <Tooltip placement="top" title={pair.tokenA.includes('...') && pair.tokenASymbol}>
                    <span>{pair.tokenA}</span>
                  </Tooltip>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="btn-box">
          <Button
            onClick={() => {
              onClickDeactivate()
            }}
            variant="outlined"
            color="secondary"
            size="large"
            disabled={!!+frozenOut}
          >
            {t('trade.deactivate')}
          </Button>
          <Button
            onClick={() => {
              onClickModify()
            }}
            variant="contained"
            size="large"
          >
            {t('deposit.modify')}
          </Button>
        </div>
      </Dialog>
    </>
  )
}
