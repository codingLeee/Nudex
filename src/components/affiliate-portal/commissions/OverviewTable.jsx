import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material'
import { useState } from 'react'

import { getComparator, stableSort } from '@/utils/table'
// 处理数据
const createData = (
  sourceType,
  commissions,
  tradingVolumeTaker,
  tradingVolumeMaker,
  totalTradingVolume,
  grossFee,
) => {
  return {
    sourceType,
    commissions,
    tradingVolumeTaker,
    tradingVolumeMaker,
    totalTradingVolume,
    grossFee,
  }
}

const rows = [
  createData('Client', '123.12345678', '12,345.1234', '0', '12,345.1234', '300.12345678'),
  createData('Myself', '126.12345678', '0', '11,345.1234', '12,345.1234', '300.12345678'),
  createData('Total', '124.12345678', '0', '15,345.1234', '12,345.1234', '300.12345678'),
]

// 表头数据
const headCells = [
  { id: 'sourceType', numeric: false, label: 'Source Type' },
  { id: 'commissions', numeric: false, label: 'Commissions' },
  { id: 'tradingVolumeTaker', numeric: false, label: 'Trading Volume(Taker)' },
  { id: 'tradingVolumeMaker', numeric: false, label: 'Trading Volume(Maker)' },
  { id: 'totalTradingVolume', numeric: false, label: 'Total Trading Volume' },
  { id: 'grossFee', numeric: false, label: 'Gross Fee' },
]
const OverviewTable = () => {
  const [order, setOrder] = useState('asc')
  const [orderBy, setOrderBy] = useState('')

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  return (
    <div className="table-box">
      <div className="table-box-title">Overview</div>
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
            {stableSort(rows, getComparator(order, orderBy)).map((row) => (
              <TableRow key={row.name}>
                <TableCell component="th" scope="row">
                  {row.sourceType}
                </TableCell>
                <TableCell>{row.commissions} USDT</TableCell>
                <TableCell>{row.tradingVolumeTaker} USDT</TableCell>
                <TableCell>{row.tradingVolumeMaker} USDT</TableCell>
                <TableCell>{row.totalTradingVolume} USDT</TableCell>
                <TableCell>{row.grossFee} USDT</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}
export default OverviewTable
