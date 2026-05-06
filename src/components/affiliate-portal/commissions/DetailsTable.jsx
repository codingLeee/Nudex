import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Pagination,
  Stack,
  Box,
} from '@mui/material'
import { useState } from 'react'

import { getComparator, stableSort } from '@//utils/table'

// 处理数据
const createData = (
  date,
  commissions,
  address,
  sourceType,
  tradingPairs,
  tradingVolumeTaker,
  tradingVolumeMaker,
  totalTradingVolume,
  grossFee,
  status,
) => {
  return {
    date,
    commissions,
    address,
    sourceType,
    tradingPairs,
    tradingVolumeTaker,
    tradingVolumeMaker,
    totalTradingVolume,
    grossFee,
    status,
  }
}

const rowsTest = [
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Pending',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Myself',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Paid',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Paid',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Paid',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Paid',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Paid',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Pending',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Pending',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Pending',
  ),
  createData(
    '2024-12-12 20:30:09',
    '123.12345678 USDT',
    'Ox55...Hp2Q',
    'Client',
    'BTC/USDT',
    '123.1234 USDT',
    '12,345.1234 USDT',
    '12,345.1234 USDT',
    '300.12345678 USDT',
    'Pending',
  ),
]
const rows = [
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
  ...rowsTest,
]

// 表头数据
const headCells = [
  { id: 'date', numeric: false, label: 'Date' },
  { id: 'commissions', numeric: false, label: 'Commissions' },
  { id: 'address', numeric: false, label: 'Address' },
  { id: 'sourceType', numeric: false, label: 'Source Type' },
  { id: 'tradingPairs', numeric: false, label: 'Trading Pairs' },
  { id: 'tradingVolumeTaker', numeric: false, label: 'Trading Volume (Taker)' },
  { id: 'tradingVolumeMaker', numeric: false, label: 'Trading Volume (Maker)' },
  { id: 'totalTradingVolume', numeric: false, label: 'Total Trading Volume' },
  { id: 'grossFee', numeric: false, label: 'Gross Fee' },
  { id: 'status', numeric: false, label: 'Status' },
]

const OverviewTable = () => {
  const [order, setOrder] = useState('asc')
  const [orderBy, setOrderBy] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage] = useState(10)

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handlePageChange = (event, newPage) => {
    setPage(newPage - 1)
  }

  // 计算总页数
  const pageCount = Math.ceil(rows.length / rowsPerPage)

  return (
    <div className="table-box">
      <div className="table-box-title">
        Details
        <span>100 Results</span>
      </div>
      <TableContainer>
        <Table aria-label="sortable table">
          <TableHead>
            <TableRow>
              {headCells.map((headCell) => (
                <TableCell
                  key={headCell.id}
                  align={headCell.numeric ? 'right' : 'left'}
                  sortDirection={orderBy === headCell.id ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === headCell.id}
                    direction={orderBy === headCell.id ? order : 'asc'}
                    onClick={() => handleRequestSort(headCell.id)}
                  >
                    {headCell.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {stableSort(rows, getComparator(order, orderBy))
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow key={row.date}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.commissions}</TableCell>
                  <TableCell>{row.address}</TableCell>
                  <TableCell>{row.sourceType}</TableCell>
                  <TableCell>{row.tradingPairs}</TableCell>
                  <TableCell>{row.tradingVolumeTaker}</TableCell>
                  <TableCell>{row.tradingVolumeMaker}</TableCell>
                  <TableCell>{row.totalTradingVolume}</TableCell>
                  <TableCell>{row.grossFee}</TableCell>
                  <TableCell>
                    <Box sx={{ color: row.status === 'Paid' ? '#14C78B' : '' }}>{row.status}</Box>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <Stack spacing={2} sx={{ padding: '20px 0' }}>
          <Pagination
            count={pageCount}
            page={page + 1}
            onChange={handlePageChange}
            shape="circular"
          />
        </Stack>
      </TableContainer>
    </div>
  )
}

export default OverviewTable
