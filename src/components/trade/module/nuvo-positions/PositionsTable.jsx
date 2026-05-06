import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import TokenLogo from '@/components/public/tokenLogo'
import Empty from '@/components/basc-components/Empty'
import NudexPair from '@/components/basc-components/NudexPair'
import NudexTips from '@/components/basc-components/NudexTips'
import useAssets from '@/hooks/useAssets'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

function PositionsTable({ currentOnly }) {
  const { t } = useTranslation()
  const { assets } = useAssets({ currentOnly })

  return (
    <TableContainer>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>{t('public.token')}</TableCell>
            <TableCell>{t('trade.quantity')}</TableCell>
            <TableCell>{t('table.inUse')}</TableCell>
            <TableCell align="right">
              <div className="inline-flex items-center">
                {t('public.available')}
                <NudexTips
                  className="ml-2"
                  content={
                    <div>
                      <div>{t('trade.availableTip1')}</div>
                      <div>{t('trade.availableTip2')}</div>
                      <div>{t('trade.availableTip3')}</div>
                    </div>
                  }
                />
              </div>
            </TableCell>
          </TableRow>
        </TableHead>
        {assets.length > 0 ? (
          <TableBody>
            {assets.map((e) => (
              <TableRow key={e.tokenSymbol}>
                <TableCell className="token">
                  <TokenLogo pairId={`${e.tokenOriginal}/${baseTokenOriginal}`} type="middle" />
                  <NudexPair pairId={`${e.tokenOriginal}/${baseTokenOriginal}`} hideTokenB />
                </TableCell>
                <TableCell>
                  <Typography>{e.formatted.amount}</Typography>
                  <Typography color="secondary">≈{e.usd.amount}</Typography>
                </TableCell>
                <TableCell>
                  <Typography>{e.formatted.frozenOut}</Typography>
                  <Typography color="secondary">≈{e.usd.frozenOut}</Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography>{e.formatted.amountCanUse}</Typography>
                  <Typography color="secondary">≈{e.usd.amountCanUse}</Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        ) : (
          <TableBody>
            <TableRow className="empty">
              <TableCell colSpan="4">
                <Empty className="w-full !bg-transparent " />
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </TableContainer>
  )
}
export default React.memo(PositionsTable)
