import { useTranslation } from 'react-i18next'
import { Box, Stack, Typography } from '@mui/material'
import { useState, useEffect } from 'react'
import FlipNumbers from 'react-flip-numbers'

import useToast from '@/hooks/useToast'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import { fetchMarketSummary } from '@/apis'

function MarketSummaryItem({ title, value }) {
  const { isMobile } = useEnvironmentDetection()
  return (
    <Stack
      direction="column"
      alignItems="center"
      justifyContent="center"
      sx={{
        position: 'relative',
        height: { xs: 84, sm: 108 },
        flex: { xs: undefined, sm: 1 },
        borderRadius: '16px',
        zIndex: 1,
      }}
      gap={1}
    >
      <Typography fontSize={{ xs: 14, sm: 16 }} color="text.secondary">
        {title}
      </Typography>
      <Box
        sx={(theme) => ({
          fontWeight: { xs: 500, sm: 700 },
          fontSize: { xs: 24, sm: 32 },
          color: theme.palette.primary.main,
        })}
      >
        <FlipNumbers play width={isMobile ? 16 : 19} height={isMobile ? 24 : 32} numbers={value} />
      </Box>
      <Box
        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
      >
        <img
          src="/img/market/board-bg.png"
          style={{ borderRadius: '16px', width: '100%', height: '100%' }}
        />
      </Box>
    </Stack>
  )
}

export default function MarketSummary() {
  const { t } = useTranslation()
  const toast = useToast()

  const [info, setInfo] = useState({})

  const init = async () => {
    const res = await fetchMarketSummary().catch((error) => {
      toast.error(error?.message)
    })
    if (res) {
      setInfo(res)
    }
  }

  useEffect(() => {
    init()
  }, [])

  return (
    <Box>
      <Typography fontSize={{ xs: 24, sm: 28 }} fontWeight={700} sx={{ mb: { xs: 2, sm: 4 } }}>
        {t('public.market')}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} gap={2} sx={{ mb: { xs: 2, sm: 4 } }}>
        <MarketSummaryItem
          title={t('market.totalTokens')}
          value={formatPrecisionUI(info.totalTokens, 0) || 0}
        />
        <MarketSummaryItem
          title={t('market.totalVolume')}
          value={'$' + formatPrecisionUI(info.totalVolume, 0) || 0}
        />
        <MarketSummaryItem
          title={t('market.24hVolume')}
          value={'$' + formatPrecisionUI(info['24hVolume'], 0) || 0}
        />
      </Stack>
    </Box>
  )
}
