import { Button, Stack, Box, Drawer, IconButton, Tab } from '@mui/material'
import { useState, useEffect } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Header from '../module/header'
import Tradingview from '../module/chart/tradingview'
import Depth from '../module/chart/depth'
import OrderBook from '../module/history/orderBook'
import RecentTrades from '../module/history/recentTrades'

import CreateOrder from '@/components/trade/module/createOrder'
import NuvoPositions from '@/components/trade/module/nuvo-positions'
import NudexTabs from '@/components/basc-components/NudexTabs'

export default function LayoutMobile({ buyList, sellList }) {
  const [searchParams] = useSearchParams()
  const { t } = useTranslation()
  const [tab, setTab] = useState('kline')
  const [tradeMode, setTradeMode] = useState('spot')
  const [openDrawer, setOpenDrawer] = useState(false)
  const [orderType, setOrderType] = useState('buy')

  useEffect(() => {
    const mode = searchParams.get('mode')
    if (mode) {
      setTradeMode(mode)
    }
  }, [searchParams])

  return (
    <Box sx={{ pb: '46px' }}>
      <Stack direction="column" spacing={0.5}>
        <Header />
        <Box sx={{ background: '#141414' }}>
          <NudexTabs value={tab} onChange={(_, value) => setTab(value)} sx={{ p: 2 }}>
            <Tab label={t('kline')} value="kline" />
            <Tab label={t('depth')} value="depth" />
            <Tab label={t('orderBook')} value="orderBook" />
            <Tab label={t('recentTrades')} value="recentTrades" />
          </NudexTabs>
          <Box sx={{ height: 375 }}>
            {tab === 'kline' && <Tradingview show />}
            {tab === 'depth' && <Depth show buyList={buyList} sellList={sellList} />}
            {tab === 'orderBook' && <OrderBook show buyList={buyList} sellList={sellList} />}
            {tab === 'recentTrades' && <RecentTrades show />}
          </Box>
        </Box>
        <NuvoPositions />
      </Stack>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          padding: 2,
          background: '#262626',
        }}
      >
        {tradeMode === 'spot' ? (
          <>
            <Button
              size="large"
              variant="contained"
              fullWidth
              sx={{ background: '#14C78B' }}
              onClick={() => {
                setOrderType('buy')
                setOpenDrawer(true)
              }}
            >
              {t('public.buy')}
            </Button>
            <Button
              size="large"
              variant="contained"
              fullWidth
              sx={{ background: '#F44C62' }}
              onClick={() => {
                setOrderType('sell')
                setOpenDrawer(true)
              }}
            >
              {t('public.sell')}
            </Button>
          </>
        ) : (
          <Button
            size="large"
            variant="contained"
            fullWidth
            color="primary"
            onClick={() => setOpenDrawer(true)}
          >
            {t('grid:create')}
          </Button>
        )}
      </Stack>

      <Drawer
        anchor="bottom"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        PaperProps={{
          sx: {
            minHeight: 642,
            background: '#141414',
            padding: '8px 16px 24px',
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          },
        }}
      >
        <CreateOrder defaultTradeMode={tradeMode} defaultOrderType={orderType} />
        <IconButton
          aria-label="close"
          onClick={() => setOpenDrawer(false)}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
      </Drawer>
    </Box>
  )
}
