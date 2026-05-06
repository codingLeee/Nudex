import React, { useState } from 'react'
import { Tooltip, Stack, Typography, IconButton } from '@mui/material'
import { useTranslation } from 'react-i18next'

import SymbolSelect from './symbolSelect'

import Icon from '@/components/public/icon'
import NudexPair from '@/components/basc-components/NudexPair'
import TokenLogo from '@/components/public/tokenLogo'
import formatPriceUI from '@/utils/pairPriceDiget'
import { getPair } from '@/utils/pair'
import useEventChannel from '@/hooks/useEventChannel'

function HeaderMobile({ pairId, pairPriceColor, detailMap }) {
  const [showSymbolSelect, setShowSymbolSelect] = useState(false)
  const { t } = useTranslation()
  const { emit } = useEventChannel()

  return (
    <Stack
      direction="column"
      p={2}
      gap={1}
      sx={{ borderRadius: '12px', backgroundColor: '#141414' }}
    >
      <SymbolSelect show={showSymbolSelect} onHide={() => setShowSymbolSelect(false)} />
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack
          direction="row"
          alignItems="center"
          gap={1}
          onClick={(event) => {
            event.stopPropagation()
            setShowSymbolSelect(true)
          }}
          sx={{ cursor: 'pointer' }}
        >
          <TokenLogo pairId={pairId} type="small" />
          <NudexPair pairId={pairId} fontSize={16} fontWeight={700} />
          <Icon name="ArrowDown" width={16} height={16} />
        </Stack>
        <IconButton onClick={() => emit('trade-guide')}>
          <Icon name="Book" width={19} height={18} color="#fff" />
        </IconButton>
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="column">
          <Typography color={pairPriceColor} fontSize={24} fontWeight={700}>
            {formatPriceUI(detailMap.price, pairId, 18)}
          </Typography>
          <Typography color={detailMap.the24hChange >= 0 ? 'success' : 'error'}>
            {detailMap.the24hChange}%
          </Typography>
        </Stack>

        <Stack direction="row" gap={2}>
          <Stack direction="column" gap={1.5}>
            <Stack direction="column">
              <Typography fontSize={12}>{detailMap.the24hHigh}</Typography>
              <Typography fontSize={12} color="secondary">
                {t('trade.24hHigh')}
              </Typography>
            </Stack>
            <Stack direction="column">
              <Typography fontSize={12}>{detailMap.the24hLow}</Typography>
              <Typography fontSize={12} color="secondary">
                {t('trade.24hLow')}
              </Typography>
            </Stack>
          </Stack>
          <Stack direction="column" gap={1.5}>
            <Stack direction="column">
              <Typography fontSize={12}>{detailMap.the24hQuantity}</Typography>
              <Typography fontSize={12} color="secondary">
                {t('trade.24hQuantity')}
                <Tooltip
                  placement="top"
                  title={getPair(pairId).tokenA.includes('...') && getPair(pairId).tokenASymbol}
                >
                  <span>{`(${getPair(pairId).tokenA})`}</span>
                </Tooltip>
              </Typography>
            </Stack>
            <Stack direction="column">
              <Typography fontSize={12}>{detailMap.the24hVolume}</Typography>
              <Typography fontSize={12} color="secondary">
                {t('market.24hVolume')}
                {`(${getPair(pairId).tokenB})`}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  )
}
export default React.memo(HeaderMobile)
