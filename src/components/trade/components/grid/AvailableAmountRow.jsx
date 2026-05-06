import { Stack, Typography, Tooltip } from '@mui/material'
import { useTranslation } from 'react-i18next'
import HelpIcon from '@mui/icons-material/Help'

import Icon from '@/components/public/icon'
import usePairStore from '@/models/usePairStore'
import formatPriceUI from '@/utils/pairPriceDiget'
import useAvailableAmount from '@/hooks/useAvailableAmount'

export default function AvailableAmountRow({ isSell, onEdit, sx, fontSize = 12 }) {
  const { t } = useTranslation()
  const pair = usePairStore((state) => state.pair)
  const { amountCanuseTokenA, amountCanuseTokenB } = useAvailableAmount()

  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={sx}>
      <Stack direction="row" alignItems="center" gap={0.5}>
        <Typography color="text.secondary" fontSize={fontSize} fontWeight={500}>
          {t('public.available')}
        </Typography>
        <Tooltip
          enterTouchDelay={0}
          leaveTouchDelay={1500}
          title={
            <div>
              <div>{t('trade.availableTip1')}</div>
              <div>{t('trade.availableTip2')}</div>
              <div>{t('trade.availableTip3')}</div>
            </div>
          }
          placement="top"
          arrow
        >
          <HelpIcon color="secondary" sx={{ fontSize: '14px' }} />
        </Tooltip>
      </Stack>
      <Stack direction="row" alignItems="center" gap={0.5}>
        {isSell ? (
          <Typography fontSize={fontSize}>
            {formatPriceUI(amountCanuseTokenA, pair.tokenAOriginal, 0)} {pair.tokenA}
          </Typography>
        ) : (
          <Typography fontSize={fontSize}>
            {formatPriceUI(amountCanuseTokenB, pair.tokenBOriginal, 0)} {pair.tokenB}
          </Typography>
        )}
        <Icon
          id="trade-deactivate"
          name="Editcolor"
          width={19}
          height={18}
          className="cursor-pointer"
          onClick={onEdit}
        />
      </Stack>
    </Stack>
  )
}
