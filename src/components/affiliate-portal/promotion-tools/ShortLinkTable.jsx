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
import axiosApi from '@/utils/axios'
import useUserStore from '@/models/useUserStore.js'
import useAgentStore from '@/models/useAgentStore.js'
import CopyIcon from '@/assets/img/table_copy.svg'
import { getComparator, stableSort } from '@/utils/table'
import ShortLinkEdit from '@/components/affiliate-portal/promotion-tools/ShortLinkEdit'
import ShortLinkDelete from '@/components/affiliate-portal/promotion-tools/ShortLinkDelete'

// 表头数据
const headCells = [
  { id: 'name', label: 'Name' },
  { id: 'referralCode', label: 'Referral Code' },
  { id: 'shortLink', label: 'Short Link' },
  { id: 'destinationLink', label: 'Destination Link' },
  { id: 'remark', label: 'Remark' },
  { id: 'action', label: 'Action' },
]

const ShortLinkTable = ({ updateNonce }) => {
  const { t } = useTranslation()
  const toast = useToast()
  const [openEdit, setOpenEdit] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)
  const [order, setOrder] = useState('asc')
  const [orderBy, setOrderBy] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage] = useState(10)
  const [rows, setRows] = useState([])
  const referralInfo = useUserStore((state) => state.referralInfo)
  const codeRows = useAgentStore((state) => state.codeRows)

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handlePageChange = (event, newPage) => {
    setPage(newPage - 1)
  }

  const pageCount = Math.ceil(rows.length / rowsPerPage)

  const init = async () => {
    const res = await axiosApi.agentApi({
      method: 'GET',
      url: '/api/promotional/getMyShortLink',
    })
    if (res.code === 200) {
      setRows(res.data)
    }
  }

  const getReferralCode = (id) => {
    const row = codeRows.find((item) => item.id === id)
    return row?.referralCode || id
  }
  useEffect(() => {
    if (referralInfo && updateNonce) {
      init()
    }
  }, [referralInfo, updateNonce])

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
            {stableSort(rows, getComparator(order, orderBy))
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>
                    <Box className="copy-box">
                      <Box>{getReferralCode(row.codeIndex)}</Box>
                      <CopyToClipboard
                        onCopy={() => toast.success(t('toast.copySuccess'))}
                        text={row.codeIndex}
                      >
                        <CopyIcon />
                      </CopyToClipboard>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box className="copy-box">
                      <Box sx={{ maxWidth: '133px' }}>
                        {location.origin + '/s/' + row.shortLink}
                      </Box>
                      <CopyToClipboard
                        onCopy={() => toast.success(t('toast.copySuccess'))}
                        text={location.origin + '/s/' + row.shortLink}
                      >
                        <CopyIcon />
                      </CopyToClipboard>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box className="copy-box" sx={{ maxWidth: '153px' }}>
                      {row.destinationLink}
                    </Box>
                  </TableCell>
                  <TableCell>{row.remark}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: '8px' }}>
                      <Box className="btn-box" onClick={() => setOpenEdit(true)}>
                        Edit
                      </Box>
                      <Box className="btn-box" onClick={() => setOpenDelete(true)}>
                        Delete
                      </Box>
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
      <ShortLinkDelete open={openDelete} onClose={() => setOpenDelete(false)} />
      <ShortLinkEdit open={openEdit} onClose={() => setOpenEdit(false)} />
    </div>
  )
}

export default ShortLinkTable
