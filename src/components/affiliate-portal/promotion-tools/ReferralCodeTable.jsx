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
import { useState, useEffect } from 'react'
import CopyToClipboard from 'react-copy-to-clipboard'
import { useTranslation } from 'react-i18next'

import useToast from '@/hooks/useToast'
import useAgentStore from '@/models/useAgentStore.js'
import axiosApi from '@/utils/axios'
import CopyIcon from '@/assets/img/table_copy.svg'
import { getComparator, stableSort } from '@/utils/table'
import useUserStore from '@/models/useUserStore'

// 表头数据
const headCells = [
  { id: 'referralCode', label: 'Referral Code' },
  { id: 'referralLink', label: 'Referral Link' },
  { id: 'commissionRate', label: 'Commission Rate' },
  { id: 'nuStar', label: 'NuStar' },
  { id: 'remark', label: 'Remark' },
  { id: 'action', label: 'Action' },
]

const ReferralCodeTable = ({ updateNonce }) => {
  const { t } = useTranslation()
  const toast = useToast()
  const codeRows = useAgentStore((state) => state.codeRows)
  const getCodeRows = useAgentStore((state) => state.getCodeRows)
  const [order, setOrder] = useState('asc')
  const [orderBy, setOrderBy] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage] = useState(10)
  const referralInfo = useUserStore((state) => state.referralInfo)

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handlePageChange = (event, newPage) => {
    setPage(newPage - 1)
  }

  // 计算总页数
  const pageCount = Math.ceil(codeRows.length / rowsPerPage)

  useEffect(() => {
    if (referralInfo && updateNonce > 1) {
      getCodeRows()
    }
  }, [referralInfo, updateNonce])

  const updateDefault = async (row) => {
    if (!row.isDefault) {
      const res = await axiosApi.agentApi({
        method: 'GET',
        url: '/api/promotional/setDefaultCode',
        params: {
          id: row.id,
        },
      })
      if (res.code === 200) {
        getCodeRows()
      }
    }
  }

  return (
    <div className="table-box">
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
            {stableSort(codeRows, getComparator(order, orderBy))
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Box className="copy-box">
                      <Box>{row.referralCode}</Box>
                      <CopyToClipboard
                        onCopy={() => toast.success(t('toast.copySuccess'))}
                        text={row.referralCode}
                      >
                        <CopyIcon />
                      </CopyToClipboard>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box className="copy-box">
                      <Box sx={{ maxWidth: '133px' }}>{row.referralLink}</Box>
                      <CopyToClipboard
                        onCopy={() => toast.success(t('toast.copySuccess'))}
                        text={row.referralLink}
                      >
                        <CopyIcon />
                      </CopyToClipboard>
                    </Box>
                  </TableCell>
                  <TableCell>{row.commissionRate}%</TableCell>
                  <TableCell>{row.nuStar.toLocaleString()} NuStar</TableCell>
                  <TableCell>{row.remark}</TableCell>
                  <TableCell>
                    <Box
                      className="btn-box"
                      sx={{
                        background: row.isDefault ? 'rgba(20, 199, 139, 0.10)' : '#404040',
                        color: row.isDefault ? '#14C78B' : '',
                      }}
                      onClick={() => updateDefault(row)}
                    >
                      {row.isDefault ? 'Default' : 'Set as Default'}
                    </Box>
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

export default ReferralCodeTable
