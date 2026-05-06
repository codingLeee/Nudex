import { Box, Grid2 as Grid, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

const OverviewItem = ({ title, value, color }) => {
  return (
    <Stack direction="column" spacing={0.5} alignItems="center">
      <Typography fontSize={16} fontWeight={500} color={color}>
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    </Stack>
  )
}

const AdvancedItem = ({ title, value }) => {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 1 }}>
      <Typography variant="body1" color="text.secondary">
        {title}
      </Typography>
      <Typography variant="body1">{value}</Typography>
    </Stack>
  )
}

export default function BotParametersPannel() {
  const { t } = useTranslation()

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={3}>
          <OverviewItem title={`${t('grid:overview.priceRange')}(USDT)`} value="100-200" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={t('grid:overview.numberOfGrids')} value="8/Arithmetic Sequence" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={t('grid:overview.buySellAmountPerGrid')} value="10" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={t('grid:overview.rateOfReturnPerGrid')} value="10.51%-42.04%" />
        </Grid>
      </Grid>

      <Grid container spacing={0} sx={{ mt: 4, backgroundColor: '#262626', borderRadius: '2px' }}>
        <Grid size={6} sx={{ borderRight: '1px solid #404040', p: 1 }}>
          <AdvancedItem title={t('grid:botId')} value="123456" />
          <AdvancedItem title={t('grid:startCondition')} value={`${t('grid:triggerPrice')} 100`} />
          <AdvancedItem
            title={t('grid:terminationCondition')}
            value={`${t('grid:triggerPrice')} 100`}
          />
        </Grid>
        <Grid size={6} sx={{ p: 1 }}>
          <AdvancedItem title={t('grid:takeProfitPrice')} value="100" />
          <AdvancedItem title={t('grid:stopLossPrice')} value="100" />
        </Grid>
      </Grid>
    </Box>
  )
}
