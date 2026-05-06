import React, { useEffect, useMemo, useRef } from 'react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { Stack, Typography } from '@mui/material'
import { Box } from '@mui/system'

import { DEFAULT_TXT, WS_TOPIC_recentTrades } from '../../../constant'

import useUpdateTradesData from '@/components/trade/utils/hooks/updateTradesByWS'
import formatPriceUI from '@/utils/pairPriceDiget'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import { nuvo } from '@/utils/nuvo'
import usePairStore from '@/models/usePairStore'

const MAX_LENGTH = 30

function RecentTrades({ show }) {
  const { t } = useTranslation()
  const pairId = usePairStore((state) => state.pairId)
  const pair = usePairStore((state) => state.pair)
  const lastSymbolRef = useRef() // 记录上一个币对名称

  const topic = useMemo(() => {
    return show ? WS_TOPIC_recentTrades(pairId) : ''
  }, [pairId, show])
  const [tradesList] = useUpdateTradesData(topic)
  const tradesShowList = useMemo(() => {
    const isRightSymbol = lastSymbolRef.current === undefined || lastSymbolRef.current === pairId
    if (isRightSymbol && tradesList && tradesList.length) {
      return MAX_LENGTH >= tradesList.length ? tradesList : tradesList.slice(0, MAX_LENGTH)
    }
    return new Array(MAX_LENGTH).fill({})
  }, [pairId, tradesList])

  useEffect(() => {
    if (pairId) {
      lastSymbolRef.current = pairId
    }
  }, [pairId])

  return (
    <Stack direction="column" sx={{ height: '100%' }}>
      <Stack direction="row" alignItems="center" px={2} py={1.5}>
        <Typography flex={1} fontSize={12} fontWeight={400} color="secondary">
          {t('orderbook.price', { type: pair.tokenBSymbol })}
        </Typography>
        <Typography flex={1} fontSize={12} fontWeight={400} color="secondary">
          {t('orderbook.quantity', { type: pair.tokenASymbol })}
        </Typography>
        <Typography align="right" flex={1} fontSize={12} fontWeight={400} color="secondary">
          {t('orderbook.time')}
        </Typography>
      </Stack>
      <Box sx={{ flex: 1, overflowX: 'hidden', overflowY: 'auto', scrollbarWidth: 'none' }}>
        {tradesShowList.map((item, idx) => (
          <Stack
            key={`${item.i}${idx}`}
            direction="row"
            alignItems="center"
            px={2}
            sx={{
              '&:hover': { backgroundColor: '#1f1f1f' },
              cursor: 'pointer',
              height: 24,
            }}
          >
            <Typography
              className={item.S === 'BUY' ? 'com-color-long' : 'com-color-short'}
              fontSize={12}
              fontWeight={400}
              flex={1}
            >
              {item.p ? formatPriceUI(item.p, item.s) : DEFAULT_TXT}
            </Typography>
            <Typography flex={1} fontSize={12} fontWeight={400}>
              {item.v
                ? formatPrecisionUI(nuvo.formatUnits(item.v, pair.tokenADecimals), 0)
                : DEFAULT_TXT}
            </Typography>
            <Typography flex={1} align="right" fontSize={12} fontWeight={400}>
              {item.T ? dayjs(Number(item.T)).format('MM-DD HH:mm:ss') : DEFAULT_TXT}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  )
}
export default React.memo(RecentTrades)
