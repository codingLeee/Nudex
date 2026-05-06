import {
  Box,
  Typography,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableBody,
  Stack,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import { StyledTableHeadCell, StyledTableBodyCell } from './BotDetailTable'

export default function TradeHistoryPannel() {
  const { t } = useTranslation()

  const data = [
    { date: '2024-01-01', side: 'Buy', fillPrice: 100, filled: 100, tradingFee: 200 },
    { date: '2024-01-01', side: 'Sell', fillPrice: 100, filled: 100, tradingFee: 200 },
  ]
  return (
    <Box>
      <Box>
        <Typography fontSize={16} fontWeight={500}>
          {t('grid:dialog.arbitrageRecords')}
        </Typography>

        <Stack
          direction="column"
          alignItems="center"
          gap={1}
          sx={{ background: '#262626', py: 2, mt: 2 }}
        >
          <Typography fontSize={16} fontWeight={500} color="success">
            +6.66
          </Typography>
          <Typography fontSize={12} fontWeight={500} color="text.secondary">
            {t('grid:overview.realizedProfit')} (USDT)
          </Typography>
        </Stack>

        <TableContainer sx={{ mt: '16px !important', p: '0 !important' }}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableHeadCell>{t('grid:table.date')}</StyledTableHeadCell>
                <StyledTableHeadCell>{t('grid:table.side')}</StyledTableHeadCell>
                <StyledTableHeadCell>{t('grid:table.fillPrice')}(USDT)</StyledTableHeadCell>
                <StyledTableHeadCell>{t('grid:table.filled')}(BTC)</StyledTableHeadCell>
                <StyledTableHeadCell align="right">
                  {t('grid:table.tradingFee')}(USDT)
                </StyledTableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((item, index) => (
                <TableRow key={index}>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.date}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2" color={item.side === 'Buy' ? 'success' : 'error'}>
                      {item.side}
                    </Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.fillPrice}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2">{item.filled}</Typography>
                  </StyledTableBodyCell>
                  <StyledTableBodyCell>
                    <Typography variant="body2" align="right">
                      {item.tradingFee}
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
