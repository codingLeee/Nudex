import { useCallback, useState, useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TablePagination,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'

import OrderDetailDialog from './OrderDetailDialog'
import OrderFilters from './OrderFilters'

import NudexCopy from '@/components/basc-components/NudexCopy'
import TokenLogo from '@/components/public/tokenLogo'
import Empty from '@/components/basc-components/Empty'
import NudexPair from '@/components/basc-components/NudexPair'
import usePairStore from '@/models/usePairStore'
import useOrderHistory from '@/hooks/useOrderHistory'

export default function OrderHistoryTable({ currentOnly, showFilter }) {
  const { t } = useTranslation()
  const [showDialog, setShowDialog] = useState(false)
  const [order, setOrder] = useState({})
  const pairId = usePairStore((state) => state.pairId)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [filter, setFilter] = useState({
    pairId: undefined,
    status: undefined,
    startTime: undefined,
    endTime: undefined,
  })

  const { orderList, total } = useOrderHistory({
    pageSize,
    pageNum,
    currentOnly,
    filter,
  })

  const handleFilterChange = useCallback((params) => {
    setFilter(params)
  }, [])

  const bindOrder = useCallback((order) => {
    setShowDialog(true)
    setOrder(order)
  }, [])

  useEffect(() => {
    setPageNum(1)
  }, [filter, currentOnly, pairId])

  return (
    <>
      {showFilter && <OrderFilters onFilterChange={handleFilterChange} />}

      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>{t('table.tokenPair')}</TableCell>
              <TableCell>{t('table.type')}</TableCell>
              <TableCell>{t('table.price')}</TableCell>
              <TableCell>{t('table.fillTotal')}</TableCell>
              <TableCell>{t('table.fillOrder')}</TableCell>
              <TableCell>{t('table.orderId')}</TableCell>
              <TableCell>{t('table.orderTime')}</TableCell>
              <TableCell>{t('table.status')}</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          {orderList.length > 0 ? (
            <TableBody>
              {orderList.map((e, i) => (
                <TableRow key={i}>
                  <TableCell className="token">
                    <TokenLogo pairId={e.pairId} type="middle" />
                    <NudexPair pairId={e.pairId} />
                  </TableCell>
                  <TableCell className={`limit ${e.orderType}`}>
                    {t(`trade.${e.tradeType}`)}
                    <br />
                    {t(`public.${e.orderType}`)}
                  </TableCell>
                  <TableCell>{e.tradeType === 'market' ? t('trade.market') : e.price}</TableCell>
                  <TableCell>
                    {e.filledQuantity}
                    <br />
                    {e.quantity}
                  </TableCell>
                  <TableCell>
                    {e.filledValue}
                    <br />
                    {e.value}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {e.orderId.slice(0, 4)}...{e.orderId.slice(-4)}
                      <NudexCopy text={e.orderId} size="small" />
                    </div>
                  </TableCell>
                  <TableCell>
                    {dayjs(Number(e.createTime)).format('YYYY-MM-DD')}
                    <br />
                    {dayjs(Number(e.createTime)).format('HH:mm:ss')}
                  </TableCell>
                  <TableCell>{t(`order.${e.status}`)}</TableCell>
                  <TableCell align="right">
                    <Button size="small" variant="text" onClick={() => bindOrder(e)}>
                      {t('table.detail')}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableRow className="empty">
                <TableCell colSpan="9">
                  <Empty className="w-full !bg-transparent " />
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </TableContainer>
      {total > 0 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          component="div"
          count={total}
          rowsPerPage={pageSize}
          page={pageNum - 1}
          onPageChange={(_, page) => setPageNum(page + 1)}
          onRowsPerPageChange={(e) => {
            setPageSize(e.target.value)
            setPageNum(1)
          }}
        />
      )}

      <OrderDetailDialog show={showDialog} onClose={() => setShowDialog(false)} order={order} />
    </>
  )
}
