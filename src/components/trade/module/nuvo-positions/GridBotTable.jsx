import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Stack,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import GridBotAction from './GridBotAction'

export default function GridBotTable({ status }) {
  const { t } = useTranslation('grid')

  return (
    <TableContainer>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>{t('grid:table.pairs')}</TableCell>
            <TableCell>{t('grid:table.createdAt')}</TableCell>
            <TableCell>{t('grid:table.amountInvested')}</TableCell>
            <TableCell>{t('grid:table.totalReturn')}</TableCell>
            <TableCell>{t('grid:table.realizedPnl')}</TableCell>
            <TableCell>{t('grid:table.unrealizedPnl')}</TableCell>
            <TableCell>{t('grid:table.apr')}</TableCell>
            <TableCell>{t('grid:table.duration')}</TableCell>
            <TableCell>{t('grid:table.trades')}</TableCell>
            <TableCell align="right">{t('grid:table.action')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>
              <Stack direction="column" alignItems="flex-start" spacing={0.5}>
                <Typography variant="body2">BTC/USDT</Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: 'inline-block',
                    background: '#1f1f1f',
                    borderRadius: '2px',
                    padding: '2px 4px',
                  }}
                >
                  Suspend
                </Typography>
              </Stack>
            </TableCell>
            <TableCell>
              <Typography variant="body2">
                2024-01-01
                <br />
                10:00:00
              </Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2">100 USDT</Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2" color="success">
                +100 USDT
                <br />
                (+1.5%)
              </Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2" color="error">
                -100 USDT
                <br />
                (-1.5%)
              </Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2" color="error">
                -100 USDT
                <br />
                (-1.5%)
              </Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2">+28%</Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2">2 Days 1 Hour</Typography>
            </TableCell>
            <TableCell>
              <Typography variant="body2">52</Typography>
            </TableCell>
            <TableCell align="right">
              <GridBotAction status={status} />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  )
}
