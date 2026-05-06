import {
  Box,
  Typography,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  styled,
  TablePagination,
} from '@mui/material'
import dayjs from 'dayjs'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'

import Title from '@/components/dashboard/components/title'
import Empty from '@/components/basc-components/Empty'
import axiosApi from '@/utils/axios'
import Loading from '@/components/trade/components/loading'

const StyledTableHeadCell = styled(TableCell)(() => ({
  padding: '16px 0',
  textAlign: 'left',
  color: 'rgba(255, 255, 255, 0.6)',
  fontWeight: 400,
  fontSize: '14px',
  border: 'none',
  ':first-of-type': {
    paddingLeft: '20px',
  },
}))

const StyledTableBodyCell = styled(TableCell)(() => ({
  padding: '12px 0',
  textAlign: 'left',
  border: 'none',
  ':first-of-type': {
    paddingLeft: '20px',
  },
}))

const TableItem = ({ data, isPending }) => {
  const { t } = useTranslation()

  return (
    <TableContainer>
      <Table
        sx={{
          tableLayout: 'auto',
          width: '100%',
          margin: '20px 0',
          borderSpacing: 0,
          border: 'none',
        }}
      >
        <TableHead>
          <TableRow>
            <StyledTableHeadCell>{t('security.ipLogs.ip')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('security.ipLogs.result')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('security.ipLogs.device')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('security.ipLogs.time')}</StyledTableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isPending ? (
            <TableRow>
              <StyledTableBodyCell colSpan="4">
                <Stack
                  direction={'row'}
                  justifyContent={'center'}
                  alignItems={'center'}
                  sx={{
                    height: 200,
                  }}
                >
                  <Loading />
                </Stack>
              </StyledTableBodyCell>
            </TableRow>
          ) : data.length > 0 ? (
            data.map((item, index) => (
              <TableRow
                key={index}
                sx={{
                  '&:hover': {
                    backgroundColor: '#262626',
                  },
                }}
              >
                <StyledTableBodyCell>{item.ip}</StyledTableBodyCell>
                <StyledTableBodyCell>{item.desc}</StyledTableBodyCell>
                <StyledTableBodyCell>{item.device}</StyledTableBodyCell>
                <StyledTableBodyCell>
                  {dayjs(item.created).format('YYYY/MM/DD HH:mm:ss')}
                </StyledTableBodyCell>
              </TableRow>
            ))
          ) : (
            <TableRow className="empty">
              <StyledTableBodyCell colSpan="4">
                <Empty className="w-full" />
              </StyledTableBodyCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

const TableMobileItem = ({ data, isPending }) => {
  const { t } = useTranslation()

  return (
    <>
      {isPending ? (
        <Stack
          direction={'row'}
          justifyContent={'center'}
          alignItems={'center'}
          sx={{
            height: 200,
          }}
        >
          <Loading />
        </Stack>
      ) : data.length > 0 ? (
        <>
          {data.map((item, index) => (
            <Box key={index} sx={{ paddingTop: 2, borderBottom: '1px solid #262626' }}>
              <Typography
                textAlign={'left'}
                fontSize={14}
                sx={{
                  marginBottom: 2,
                }}
              >
                {item.device}
              </Typography>
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{
                  marginBottom: 2,
                }}
              >
                <Typography fontSize={12} color="text.secondary">
                  {t(`security.ipLogs.result`)}
                </Typography>
                <Typography fontSize={12}>{item.desc}</Typography>
              </Stack>
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{
                  marginBottom: 2,
                }}
              >
                <Typography fontSize={12} color="text.secondary">
                  {t('security.ipLogs.time')}
                </Typography>
                <Typography fontSize={12}>
                  {dayjs(item.created).format('YYYY/MM/DD HH:mm:ss')}
                </Typography>
              </Stack>
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{
                  marginBottom: 2,
                }}
              >
                <Typography fontSize={12} color="text.secondary">
                  {t('security.ipLogs.ip')}
                </Typography>
                <Typography fontSize={12}>{item.ip}</Typography>
              </Stack>
            </Box>
          ))}
        </>
      ) : (
        <Empty className="w-full" />
      )}
    </>
  )
}

const LogsList = () => {
  const { t } = useTranslation()
  const [pageSize, setPageSize] = useState(10)
  const [current, setCurrent] = useState(1)

  const {
    data: { data, total } = {
      data: [],
      total: 0,
    },
    isPending,
  } = useQuery({
    queryKey: ['deviceLogs', current, pageSize],
    queryFn: () =>
      axiosApi.nuvoApi
        .get('/api/v1/device_logs', {
          params: {
            page_no: current,
            page_size: pageSize,
          },
        })
        .then((res) => res.data),
  })

  return (
    <Box>
      <Title title={t('security.ipLogs.title')} />
      <Box sx={{ display: { xs: 'none', md: 'block' } }}>
        <TableItem isPending={isPending} data={data} />
      </Box>
      <Box sx={{ display: { xs: 'block', md: 'none', marginTop: '16px' } }}>
        <TableMobileItem isPending={isPending} data={data} />
      </Box>

      {total > 0 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          component="div"
          count={total}
          rowsPerPage={pageSize}
          page={current - 1}
          onPageChange={(_, page) => setCurrent(page + 1)}
          onRowsPerPageChange={(e) => {
            setPageSize(e.target.value)
            setCurrent(1)
          }}
        />
      )}
    </Box>
  )
}
export default LogsList
