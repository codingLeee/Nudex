import React, { useCallback, useEffect, useState } from 'react'
import { Button, Tooltip, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import SymbolSelect from './symbolSelect'
import HeaderMobile from './HeaderMobile'

import Icon from '@/components/public/icon'
import NudexPair from '@/components/basc-components/NudexPair'
import TokenLogo from '@/components/public/tokenLogo'
import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import formatPriceUI from '@/utils/pairPriceDiget'
import usePairPriceColor from '@/hooks/usePairPriceColor'
import { getPair } from '@/utils/pair'
import usePairStore from '@/models/usePairStore'
import useEventChannel from '@/hooks/useEventChannel'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

function Header() {
  const { t } = useTranslation()
  const { emit } = useEventChannel()
  const pairId = usePairStore((state) => state.pairId)
  const setPairPrice = usePairStore((state) => state.setPairPrice)
  const [showSymbolSelect, setShowSymbolSelect] = useState(false)
  const pairPriceColor = usePairPriceColor()
  const { isMobile } = useEnvironmentDetection()

  const [detailMap, setDetailMap] = useState({
    price: 0,
    the24hChange: 0,
    the24hHigh: 0,
    the24hLow: 0,
    the24hQuantity: 0,
    the24hVolume: 0,
  })

  const onSubscribe = useCallback(
    ({ data }) => {
      if (!data) {
        return {
          price: 0,
          the24hChange: 0,
          the24hHigh: 0,
          the24hLow: 0,
          the24hQuantity: 0,
          the24hVolume: 0,
        }
      }
      const o = { ...detailMap }
      const keys = Object.keys(data)
      if (keys.length) {
        keys.forEach((key) => {
          let v = data[key]
          if (key === '24hQuantity') {
            o.the24hQuantity = formatPrecisionUI(v, 0)
          } else if (key === '24hChange') {
            o.the24hChange =
              Number(v) >= 0 ? '+' + (Number(v) * 100).toFixed(2) : (Number(v) * 100).toFixed(2)
          } else if (key === '24hHigh') {
            o.the24hHigh = formatPriceUI(v, pairId, 0)
          } else if (key === '24hLow') {
            o.the24hLow = formatPriceUI(v, pairId, 0)
          } else if (key === '24hVolume') {
            o.the24hVolume = formatPrecisionUI(v, 0)
          } else if (key === 'chainPrice') {
            o.price = v
            setPairPrice(o.price)
          }
        })
      }
      setDetailMap(o)
    },
    [detailMap, pairId, setPairPrice],
  )

  useEffect(() => {
    setDetailMap({
      price: 0,
      the24hChange: 0,
      the24hHigh: 0,
      the24hLow: 0,
      the24hQuantity: 0,
      the24hVolume: 0,
    })
    setPairPrice(0)
    const topic = `tokenDetail.${pairId}`
    realtimePublic.subscribe(topic, onSubscribe)
    return () => {
      realtimePublic.unsubscribe(topic, onSubscribe)
    }
  }, [pairId])

  if (isMobile) {
    return <HeaderMobile pairId={pairId} pairPriceColor={pairPriceColor} detailMap={detailMap} />
  }

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      p={2}
      m={2}
      mb={0}
      sx={{ borderRadius: '12px', backgroundColor: '#141414' }}
    >
      <SymbolSelect show={showSymbolSelect} onHide={() => setShowSymbolSelect(false)} />
      <Stack direction="row" alignItems="center" gap={5} py={1}>
        <Stack
          direction="row"
          alignItems="center"
          gap={1}
          onClick={(event) => {
            event.stopPropagation()
            setShowSymbolSelect(true)
          }}
          sx={{ cursor: 'pointer' }}
          id="trade-selectPair"
        >
          <TokenLogo pairId={pairId} type="large" />
          <NudexPair pairId={pairId} fontSize={16} fontWeight={700} />
          <Icon name="ArrowDown" width={16} height={16} />
        </Stack>
        <Typography color={pairPriceColor} fontSize={20} fontWeight={700}>
          {formatPriceUI(detailMap.price, pairId, 18)}
        </Typography>
        <Stack direction="column">
          <Typography color={detailMap.the24hChange >= 0 ? 'success' : 'error'}>
            {detailMap.the24hChange}%
          </Typography>
          <Typography color="secondary">{t('trade.24hChange')}</Typography>
        </Stack>
        <Stack direction="column">
          <Typography>{detailMap.the24hHigh}</Typography>
          <Typography color="secondary">{t('trade.24hHigh')}</Typography>
        </Stack>
        <Stack direction="column">
          <Typography>{detailMap.the24hLow}</Typography>
          <Typography color="secondary">{t('trade.24hLow')}</Typography>
        </Stack>
        <Stack direction="column">
          <Typography>{detailMap.the24hQuantity}</Typography>
          <Typography color="secondary">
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
          <Typography>{detailMap.the24hVolume}</Typography>
          <Typography color="secondary">
            {t('market.24hVolume')}
            {`(${getPair(pairId).tokenB})`}
          </Typography>
        </Stack>
      </Stack>
      <Button
        variant="text"
        sx={{ color: '#fff', ml: 'auto' }}
        startIcon={<Icon name="Book" width={19} height={18} color="#fff" />}
        onClick={() => emit('trade-guide')}
      >
        {t('public.tradingGuide')}
      </Button>
    </Stack>
  )
}
export default React.memo(Header)
