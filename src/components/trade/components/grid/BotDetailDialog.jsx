import { useState } from 'react'
import { Box, Button, Stack, Typography, Tab, styled } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useTranslation } from 'react-i18next'

import OverviewPannel from './OverviewPannel'
import OpenOrdersPannel from './OpenOrdersPannel'
import TradeHistoryPannel from './TradeHistoryPannel'
import BotParametersPannel from './BotParametersPannel'

import Dialog from '@/components/public/dialog'
import TokenLogo from '@/components/public/tokenLogo'

const Title = ({ botId }) => {
  const { t } = useTranslation()

  return (
    <Stack direction="row" alignItems="flex-start" spacing={1} sx={{ mt: 1.5 }}>
      <TokenLogo pairId="NUDEX_BTC_8/NUDEX_USDT_18" type="small" />
      <Stack direction="column" spacing={0.5}>
        <Typography fontSize={20} fontWeight={700} lineHeight={1}>
          BTC/USDT {t('grid:dialog.spotGrid')}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t('grid:botId')}: {botId} {t('grid:table.createdAt')}: 2024-12-12 12:00:00
        </Typography>
      </Stack>
    </Stack>
  )
}

const StyledTabList = styled(TabList)({
  height: 32,
  minHeight: 32,
  backgroundColor: 'none',
  '& .MuiTabs-indicator': { display: 'none' },
})

const StyledTab = styled(Tab)({
  textTransform: 'none',
  height: 32,
  minHeight: 32,
  color: '#909090',
  '&.Mui-selected': {
    borderRadius: '4px',
    backgroundColor: '#fff',
    color: '#000',
  },
})

const StyledTabPanel = styled(TabPanel)(({ running }) => ({
  margin: '40px 0 0',
  padding: 0,
  height: running === 'true' ? '476px' : '536px',
  overflowY: 'scroll',
}))

export default function BotDetailDialog({ botId, status, open, onClose }) {
  const { t } = useTranslation()

  const [value, setValue] = useState('1')
  const isRunning = status === 'running'

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  const handleTerminate = () => {
    onClose()
  }

  return (
    <Dialog mask maskBlur title={<Title botId={botId} />} show={open} onClose={onClose}>
      <Stack direction="column" spacing={2} sx={{ width: 840, height: 660, pt: 6 }}>
        <Box sx={{ flex: 1 }}>
          <TabContext value={value}>
            <StyledTabList onChange={handleChange} aria-label="lab API tabs example">
              <StyledTab label={t('grid:tab.overview')} value="1" />
              {isRunning && <StyledTab label={t('grid:tab.openOrders')} value="2" />}
              <StyledTab label={t('grid:tab.tradeHistory')} value="3" />
              <StyledTab label={t('grid:tab.botParameters')} value="4" />
            </StyledTabList>
            <StyledTabPanel value="1" running={isRunning.toString()}>
              <OverviewPannel />
            </StyledTabPanel>
            {isRunning && (
              <StyledTabPanel value="2" running={isRunning.toString()}>
                <OpenOrdersPannel />
              </StyledTabPanel>
            )}
            <StyledTabPanel value="3" running={isRunning.toString()}>
              <TradeHistoryPannel />
            </StyledTabPanel>
            <StyledTabPanel value="4" running={isRunning.toString()}>
              <BotParametersPannel />
            </StyledTabPanel>
          </TabContext>
        </Box>

        {isRunning && (
          <Button
            variant="contained"
            color="light"
            size="large"
            fullWidth
            onClick={handleTerminate}
          >
            {t('grid:action.terminate')}
          </Button>
        )}
      </Stack>
    </Dialog>
  )
}
