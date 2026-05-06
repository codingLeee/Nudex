import {
  Box,
  Grid2 as Grid,
  Stack,
  Typography,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableBody,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import { StyledTableHeadCell, StyledTableBodyCell } from './BotDetailTable'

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

export default function OverviewPannel() {
  const { t } = useTranslation()

  const data = [
    { date: '2024-01-01', action: 'Initial', amount: 100 },
    { date: '2024-01-01', action: 'Suspend', amount: 100 },
    { date: '2024-01-01', action: 'Create a Bot', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
    { date: '2024-01-01', action: 'Buy', amount: 100 },
  ]
  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={3}>
          <OverviewItem
            title={`${t('grid:overview.totalReturn')}(USDT)`}
            value="-6.17(-1.48%)"
            color="error"
          />
        </Grid>
        <Grid size={3}>
          <OverviewItem
            title={`${t('grid:overview.realizedPnl')}(USDT)`}
            value="-6.17"
            color="success"
          />
        </Grid>
        <Grid size={3}>
          <OverviewItem
            title={`${t('grid:overview.unrealizedPnl')}(USDT)`}
            value="-6.17"
            color="error"
          />
        </Grid>
        <Grid size={3}>
          <OverviewItem title="APR" value="10.00%" color="success" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={`${t('grid:overview.totalInvestment')}(USDT)`} value="100.00" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={`${t('grid:overview.trades')}`} value="100" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={`${t('grid:overview.duration')}`} value="2 Days" />
        </Grid>
        <Grid size={3}>
          <OverviewItem title={`${t('grid:overview.priceRange')}(USDT)`} value="100-200" />
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <Typography fontSize={16} fontWeight={500}>
          {t('grid:dialog.actionRecords')}
        </Typography>

        <TableContainer sx={{ mt: '16px !important', p: '0 !important' }}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableHeadCell>{t('grid:table.date')}</StyledTableHeadCell>
                <StyledTableHeadCell>{t('grid:table.action')}</StyledTableHeadCell>
                <StyledTableHeadCell align="right">{t('grid:amount')}</StyledTableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, index) => (
                <TableRow key={index}>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.date}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.action}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2" align="right">
                      {item.amount}
                    </Typography>
                  </StyledTableBodyCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  )
}
