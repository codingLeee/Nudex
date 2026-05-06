import { TableCell, styled } from '@mui/material'

export const StyledTableHeadCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: '#262626 !important',
  height: 40,
  boxSizing: 'border-box',
  fontSize: 12,
  fontWeight: 500,
  lineHeight: 1,
  padding: '0 12px',
  color: theme.palette.text.secondary,
}))

export const StyledTableBodyCell = styled(TableCell)(() => ({
  padding: '16px 12px',
}))
