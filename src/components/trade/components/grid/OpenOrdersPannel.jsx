import {
  Box,
  Typography,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableBody,
  Stack,
  Grid2 as Grid,
  styled,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import { StyledTableHeadCell, StyledTableBodyCell } from './BotDetailTable'
import BuySellRatio from './BuySellRatio'

const OrderIndex = styled(Typography)((props) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 14,
  height: 14,
  fontSize: 12,
  fontWeight: 500,
  background: props.buy ? props.theme.palette.success.main : props.theme.palette.error.main,
  borderRadius: '2px',
}))

export default function OpenOrdersPannel() {
  const { t } = useTranslation()

  const assets = [
    { coin: 'BTC', availableBalance: 100, inOrder: 100, totalBalance: 200 },
    { coin: 'USDT', availableBalance: 100, inOrder: 100, totalBalance: 200 },
  ]

  const buyOrders = [
    { price: 100, qty: 100 },
    { price: 100, qty: 100 },
  ]

  const sellOrders = [
    { price: 100, qty: 100 },
    { price: 100, qty: 100 },
    { price: 100, qty: 100 },
    { price: 100, qty: 100 },
  ]
  return (
    <Box>
      <Box>
        <Typography fontSize={16} fontWeight={500}>
          {t('grid:dialog.assetsSummary')}
        </Typography>

        <TableContainer sx={{ mt: '16px !important', p: '0 !important' }}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableHeadCell>{t('grid:table.coin')}</StyledTableHeadCell>
                <StyledTableHeadCell>{t('grid:table.availableBalance')}</StyledTableHeadCell>
                <StyledTableHeadCell>{t('grid:table.inOrder')}</StyledTableHeadCell>
                <StyledTableHeadCell align="right">
                  {t('grid:table.totalBalance')}
                </StyledTableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {assets.map((item, index) => (
                <TableRow key={index}>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.coin}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.availableBalance}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.inOrder}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2" align="right">
                      {item.totalBalance}
                    </Typography>
                  </StyledTableBodyCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, mb: 4 }}>
          {t('grid:dialog.openOrdersTips')}
        </Typography>

        <BuySellRatio buyRatio={30} sellRatio={70} sx={{ mt: 2 }} />

        <TableContainer sx={{ mt: '16px !important', p: '0 !important' }}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableHeadCell>{t('grid:table.price')}(USDT)</StyledTableHeadCell>
                <StyledTableHeadCell align="center">{t('grid:table.qty')}(BTC)</StyledTableHeadCell>
                <StyledTableHeadCell align="right">
                  {t('grid:table.price')}(USDT)
                </StyledTableHeadCell>
              </TableRow>
            </TableHead>
          </Table>
        </TableContainer>
        <Grid container>
          <Grid size={6} sx={{ borderRight: '1px solid #404040', pr: 2 }}>
            {buyOrders.map((item, index) => (
              <Stack
                key={index}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ height: '46px', px: 1.5 }}
              >
                <Stack direction="row" alignItems="center" gap={1}>
                  <OrderIndex buy>{index + 1}</OrderIndex>
                  <Typography variant="body2">{item.price}</Typography>
                </Stack>
                <Typography variant="body2">{item.qty}</Typography>
              </Stack>
            ))}
          </Grid>
          <Grid size={6} sx={{ pl: 2 }}>
            {sellOrders.map((item, index) => (
              <Stack
                key={index}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ height: '46px', px: 1.5 }}
              >
                <Typography variant="body2">{item.qty}</Typography>
                <Stack direction="row" alignItems="center" gap={1}>
                  <Typography variant="body2">{item.price}</Typography>
                  <OrderIndex>{index + 1}</OrderIndex>
                </Stack>
              </Stack>
            ))}
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}
