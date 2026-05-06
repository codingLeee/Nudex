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
} from '@mui/material'
import { useState } from 'react'

import { getComparator, stableSort } from '@/utils/table'
// 创建测试数据
const createData = (
  address,
  settledCommission,
  joinedNuDEX,
  source,
  firstTimeDeposited,
  firstTimeTraded,
  totalTradingVolume,
  remark,
) => {
  return {
    address,
    settledCommission,
    joinedNuDEX,
    source,
    firstTimeDeposited,
    firstTimeTraded,
    totalTradingVolume,
    remark,
  }
}

const rows = Array(20)
  .fill(null)
  .map(() =>
    createData(
      '0x55...Hp2Q',
      '1.12345678 USDT',
      '2024-01-01 13:09:21',
      'ABC123',
      '2024-01-01 13:09:21',
      '2024-01-01 13:09:21',
      '100.12345678 USDT',
      'Remark 1',
    ),
  )

// 表头数据
const headCells = [
  { id: 'address', label: 'Address' },
  { id: 'settledCommission', label: 'Settled Commission', sortable: true },
  { id: 'joinedNuDEX', label: 'Joined NuDEX' },
  { id: 'source', label: 'Source' },
  { id: 'firstTimeDeposited', label: 'First Time Deposited', sortable: true },
  { id: 'firstTimeTraded', label: 'First Time Traded', sortable: true },
  { id: 'totalTradingVolume', label: 'Total Trading Volume', sortable: true },
  { id: 'remark', label: 'Remark' },
]

const ReferralCodeTable = () => {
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
      <div className="table-box-title">20 Results</div>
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
                  <TableCell>{row.address}</TableCell>
                  <TableCell>{row.settledCommission}</TableCell>
                  <TableCell>{row.joinedNuDEX}</TableCell>
                  <TableCell>{row.source}</TableCell>
                  <TableCell>{row.firstTimeDeposited}</TableCell>
                  <TableCell>{row.firstTimeTraded}</TableCell>
                  <TableCell>{row.totalTradingVolume}</TableCell>
                  <TableCell>{row.remark}</TableCell>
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

export default ReferralCodeTable
