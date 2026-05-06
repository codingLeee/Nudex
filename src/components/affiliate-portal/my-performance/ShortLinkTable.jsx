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

import CopyIcon from '@/assets/img/table_copy.svg'
import { getComparator, stableSort } from '@/utils/table'

// 创建测试数据
const createData = (
  name,
  referralCode,
  settledCommissions,
  created,
  clicks,
  signedUp,
  deposited,
  traded,
  depositAmount,
  tradingVolume,
) => {
  return {
    name,
    referralCode,
    settledCommissions,
    created,
    clicks,
    signedUp,
    deposited,
    traded,
    depositAmount,
    tradingVolume,
  }
}

const rows = Array(48)
  .fill(null)
  .map(() =>
    createData(
      'Youtube',
      'ABC123',
      '1.12345678 USDT',
      '2024-01-01 13:09:21',
      200,
      60,
      30,
      60,
      '123,123.1234 USDT',
      '3.12345678 USDT',
    ),
  )

// 表头数据
const headCells = [
  { id: 'name', label: 'Name' },
  { id: 'referralCode', label: 'Referral Code' },
  { id: 'settledCommissions', label: 'Settled Commissions', sortable: true },
  { id: 'created', label: 'Created', sortable: true },
  { id: 'clicks', label: 'Clicks', sortable: true },
  { id: 'signedUp', label: 'Signed Up', sortable: true },
  { id: 'deposited', label: 'Deposited', sortable: true },
  { id: 'traded', label: 'Traded', sortable: true },
  { id: 'depositAmount', label: 'Deposit Amount', sortable: true },
  { id: 'tradingVolume', label: 'Trading Volume', sortable: true },
]
const ShortLinkTable = () => {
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
      <div className="table-box-title">48 Results</div>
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
              .map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Box>{row.referralCode}</Box>
                      <CopyIcon style={{ cursor: 'pointer' }} />
                    </Box>
                  </TableCell>
                  <TableCell>{row.settledCommissions}</TableCell>
                  <TableCell>{row.created}</TableCell>
                  <TableCell>{row.clicks}</TableCell>
                  <TableCell>{row.signedUp}</TableCell>
                  <TableCell>{row.deposited}</TableCell>
                  <TableCell>{row.traded}</TableCell>
                  <TableCell>{row.depositAmount}</TableCell>
                  <TableCell>{row.tradingVolume}</TableCell>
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

export default ShortLinkTable
