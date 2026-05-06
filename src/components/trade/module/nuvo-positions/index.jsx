import { useState, useEffect } from 'react'
import { Box, FormControlLabel, Checkbox, Button, Stack, Tab } from '@mui/material'
import { useTranslation } from 'react-i18next'

import OpenOrdersTable from './OpenOrdersTable'
import OpenOrdersTableMobile from './OpenOrdersTableMobile'
import OrderHistoryTable from './OrderHistoryTable'
import OrderHistoryTableMobile from './OrderHistoryTableMobile'
import PositionsTable from './PositionsTable'
import PositionsTableMobile from './PositionsTableMobile'
import GridBotTable from './GridBotTable'

import { useUserStore } from '@/models/useUserStore'
import Dialog from '@/components/public/dialog'
import NudexTabs from '@/components/basc-components/NudexTabs'
import './index.scss'
import { cancelAllOrder } from '@/apis'
import usePairStore from '@/models/usePairStore'
import useToast from '@/hooks/useToast'
import useEventChannel from '@/hooks/useEventChannel'
import GridSelect from '@/components/trade/components/grid/GridSelect'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function NuvoPositions({ type }) {
  const isGridTradeEnabled = import.meta.env.VITE_GRID_TRADE_ENABLED === 'true'
  const { isMobile } = useEnvironmentDetection()
  const toast = useToast()
  const { t } = useTranslation()
  const { on } = useEventChannel()

  const [tab, setTab] = useState('openOrders')
  const [currentOnly, setCurrentOnly] = useState(false)
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const pairId = usePairStore((state) => state.pairId)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const [totalOpenOrders, setTotalOpenOrders] = useState(0)
  const isDashboard = type === 'dashboard'
  const [gridBotStatus, setGridBotStatus] = useState('running')

  const cancelAll = async () => {
    setShowCancelDialog(false)
    const success = await cancelAllOrder({ pairId }).catch((err) => {
      toast.error(err.msg)
    })

    if (success) {
      initDexAssets()
      toast.success(t('trade.cancelAllSuccess'))
    }
  }

  const updateTab = (item) => {
    setTab(item)
  }

  useEffect(() => {
    on('grid:order:create', () => {
      setTab('gridBot')
    })
  }, [])

  return (
    <Box
      className={`view-positions nuvo-positions ${type || ''}`}
      id="formCtr"
      sx={{ margin: { xs: '0 -16px', sm: 0 } }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent={{ xs: 'flex-start', sm: 'space-between' }}
        sx={{ px: 2 }}
      >
        <NudexTabs
          variant="scrollable"
          scrollButtons="auto"
          value={tab}
          onChange={(_, value) => updateTab(value)}
        >
          <Tab value="openOrders" label={`${t('trade.openOrders')} (${totalOpenOrders})`} />
          <Tab value="orderHistory" label={t('trade.orderHistory')} />
          <Tab value="positions" label={t('trade.positions')} />
          {isGridTradeEnabled && <Tab value="gridBot" label={t('trade.gridBot')} />}
        </NudexTabs>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={{ xs: 'space-between', sm: 'flex-start' }}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
          gap={2}
        >
          {!isDashboard && tab !== 'gridBot' && (
            <FormControlLabel
              control={<Checkbox onChange={() => setCurrentOnly(!currentOnly)} />}
              label={t('trade.currentToken')}
            />
          )}
          {tab === 'openOrders' && totalOpenOrders > 0 && (
            <Button
              variant="text"
              onClick={() => {
                setShowCancelDialog(true)
              }}
              sx={{ mr: { xs: -1, sm: 0 }, ml: 'auto' }}
            >
              {t('trade.cancelAll')}
            </Button>
          )}
          {tab === 'gridBot' && (
            <GridSelect
              value={gridBotStatus}
              onChange={setGridBotStatus}
              options={[
                { label: t('grid:status.running'), value: 'running' },
                { label: t('grid:status.history'), value: 'history' },
              ]}
              sx={{ color: '#fff' }}
            />
          )}
        </Stack>
      </Stack>

      {tab === 'openOrders' && (
        <>
          {isMobile ? (
            <OpenOrdersTableMobile currentOnly={currentOnly} setTotal={setTotalOpenOrders} />
          ) : (
            <OpenOrdersTable currentOnly={currentOnly} setTotal={setTotalOpenOrders} />
          )}
        </>
      )}
      {tab === 'positions' && (
        <>
          {isMobile ? (
            <PositionsTableMobile currentOnly={currentOnly} />
          ) : (
            <PositionsTable currentOnly={currentOnly} />
          )}
        </>
      )}
      {tab === 'orderHistory' && (
        <>
          {isMobile ? (
            <OrderHistoryTableMobile currentOnly={currentOnly} showFilter={isDashboard} />
          ) : (
            <OrderHistoryTable currentOnly={currentOnly} showFilter={isDashboard} />
          )}
        </>
      )}
      {tab === 'gridBot' && <GridBotTable status={gridBotStatus} />}
      <Dialog
        show={showCancelDialog}
        maskBlur={true}
        title={t('trade.cancelAll')}
        className="dialog-cancel"
        onClose={() => setShowCancelDialog(false)}
      >
        <div>{t('trade.confirmTip')}</div>
        <Stack direction="row" spacing={2}>
          <Button
            fullWidth
            size="large"
            variant="outlined"
            onClick={() => setShowCancelDialog(false)}
          >
            {t('public.cancel')}
          </Button>
          <Button fullWidth size="large" variant="contained" onClick={cancelAll}>
            {t('trade.confirm')}
          </Button>
        </Stack>
      </Dialog>
    </Box>
  )
}
