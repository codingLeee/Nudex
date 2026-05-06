import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Typography,
  Stack,
  TablePagination,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  styled,
  Select,
  MenuItem,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'

import Title from '../title'

import DepositForm from './DepositForm'
import MobileFilterDate from './../MobileFilterDate'

import { formatAddress } from '@/utils/commonUtil'
import Empty from '@/components/basc-components/Empty'
import { getTimeQuantum } from '@/components/dashboard/utils'
import DateRangePicker from '@/components/dashboard/components/datePicker'
import './style.scss'
import TokenLogo from '@/components/public/tokenLogo'
import { formatToken, useUserStore } from '@/models/useUserStore'
import Loading from '@/components/trade/components/loading'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import NudexPair from '@/components/basc-components/NudexPair'
import { fetchUserDepositList } from '@/apis'
import useTokenSelectOptions from '@/hooks/useTokenSelectOptions'
import useChainInfo from '@/hooks/useChainInfo'
import Icon from '@/components/public/icon'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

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

const TableItem = ({ isPending, historyList }) => {
  const { t } = useTranslation()
  const { getExplorer } = useChainInfo()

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
            <StyledTableHeadCell>{t('public.token')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.tokenType')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.amount')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('public.network')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.txId')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.time')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.status')}</StyledTableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isPending ? (
            <TableRow>
              <StyledTableBodyCell colSpan="7">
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
          ) : historyList.length > 0 ? (
            historyList.map((item, index) => (
              <TableRow
                key={index}
                sx={{
                  '&:hover': {
                    backgroundColor: '#262626',
                  },
                }}
              >
                <StyledTableBodyCell>
                  <Stack direction={'row'} alignItems={'center'} spacing={1}>
                    <TokenLogo
                      pairId={`NUDEX_${item.token}_0/${baseTokenOriginal}`}
                      type="middle"
                    />
                    <NudexPair pairId={`NUDEX_${item.token}_0/${baseTokenOriginal}`} hideTokenB />
                  </Stack>
                </StyledTableBodyCell>
                <StyledTableBodyCell className="capitalize">
                  {t(`deposit.${item.tokenType}`)}
                </StyledTableBodyCell>
                <StyledTableBodyCell>{item.amount}</StyledTableBodyCell>
                <StyledTableBodyCell>{item.chain}</StyledTableBodyCell>
                <StyledTableBodyCell>
                  <a
                    className="text-[#fff] underline"
                    href={`${getExplorer(item.chainId)}/tx/${item.txId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.txId)}
                  </a>
                </StyledTableBodyCell>
                <StyledTableBodyCell>{item.orderTime}</StyledTableBodyCell>
                <StyledTableBodyCell>
                  {t(`deposit.${item.status}`)}
                  {item.status === 'created'
                    ? `(${item.confirmBlock}/${item.minDepArrivalConfirm})`
                    : ''}
                </StyledTableBodyCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <StyledTableBodyCell colSpan="7">
                <Empty className="w-full" />
              </StyledTableBodyCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

const TableMobileItem = ({ isPending, historyList }) => {
  const { t } = useTranslation()
  const { getExplorer } = useChainInfo()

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
      ) : historyList.length > 0 ? (
        <>
          {historyList.map((item, index) => (
            <Box key={index} sx={{ paddingY: 2, borderBottom: '1px solid #262626' }}>
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{
                  marginBottom: 2,
                }}
              >
                <Stack direction={'row'} alignItems={'center'} spacing={1}>
                  <TokenLogo pairId={`NUDEX_${item.token}_0/${baseTokenOriginal}`} type="middle" />
                  <NudexPair pairId={`NUDEX_${item.token}_0/${baseTokenOriginal}`} hideTokenB />
                </Stack>
                <Typography textAlign={'right'}>
                  {t(`deposit.${item.status}`)}
                  {item.status === 'created'
                    ? `(${item.confirmBlock}/${item.minDepArrivalConfirm})`
                    : ''}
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
                <Box>
                  <Typography fontSize={12}>{t(`deposit.${item.tokenType}`)}</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    {t('table.tokenType')}
                  </Typography>
                </Box>
                <Box>
                  <Typography textAlign={'right'} fontSize={12}>
                    {item.amount}
                  </Typography>
                  <Typography textAlign={'right'} fontSize={12} color="text.secondary">
                    {t('table.amount')}
                  </Typography>
                </Box>
              </Stack>
              <Stack
                direction={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                sx={{
                  marginBottom: 2,
                }}
              >
                <Box>
                  <Typography fontSize={12}>{item.chain}</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    {t('public.network')}
                  </Typography>
                </Box>
                <Box>
                  <a
                    className="text-[#fff] underline text-[12px]"
                    href={`${getExplorer(item.chainId)}/tx/${item.txId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.txId)}
                  </a>
                  <Typography textAlign={'right'} fontSize={12} color="text.secondary">
                    {t('table.txId')}
                  </Typography>
                </Box>
              </Stack>

              <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                <Box>
                  <Typography fontSize={12}>{item.orderTime}</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    {t('table.time')}
                  </Typography>
                </Box>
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

const CustomTablePagination = styled(TablePagination)(({ theme }) => ({
  '& .MuiTablePagination-selectLabel': {
    display: 'none',
    [theme.breakpoints.up('sm')]: {
      display: 'block',
    },
  },
}))

export default function Deposit() {
  const [assets, setAssets] = useState('all')
  const [status, setStatus] = useState('all')
  const [pageSize, setPageSize] = useState(10)
  const [current, setCurrent] = useState(1)
  const { start, end } = getTimeQuantum()
  const [startTime, setStartTime] = useState(start)
  const [endTime, setEndTime] = useState(end)
  const { t } = useTranslation()
  const tokenOptions = useTokenSelectOptions()
  const inscriptionOptions = useTokenSelectOptions('INSCRIPTION')
  const depositList = useUserStore((state) => state.depositList)

  const {
    data: { list, totalCounts } = {
      list: [],
      totalCounts: 0,
      totalPages: 0,
    },
    isPending,
  } = useQuery({
    queryKey: ['depositHistory', startTime, endTime, assets, status, current, pageSize],
    queryFn: () =>
      fetchUserDepositList({
        startTime: startTime.getTime(),
        endTime: endTime.getTime(),
        tokenSymbol: assets === 'all' ? undefined : assets,
        status: status === 'all' ? undefined : status,
        pageSize,
        pageNum: current,
      }),
    staleTime: 1000 * 10, // 10 seconds
  })

  const assetsOptions = useMemo(() => {
    return [
      { name: t('deposit.allTokens'), value: 'all' },
      ...tokenOptions.map((i) => ({ name: i.value, value: i.tokenSymbol })),
      ...inscriptionOptions.map((i) => ({ name: i.value, value: i.tokenSymbol })),
    ]
  }, [inscriptionOptions, t, tokenOptions])

  const statusOptions = useMemo(() => {
    return [
      { name: t('deposit.allStatus'), value: 'all' },
      { name: t('deposit.pending'), value: 'pending' },
      { name: t('deposit.confirming'), value: 'confirming' },
      { name: t('deposit.success'), value: 'success' },
      { name: t('deposit.fail'), value: 'fail' },
    ]
  }, [t])

  const handleDateChange = useCallback((dates) => {
    const date1 = dates[0]
    const date2 = dates[1]
    setStartTime(new Date(date1))
    setEndTime(new Date(date2))
  }, [])

  const convertDateFormat = (dateString) => {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
  }

  const transformHistoryData = (listData) => {
    return listData.map((item) => {
      const decimals = item.tokenSymbol.split('_')[2]
      const amount = formatPrecisionUI(item.amount, decimals)

      return {
        token: formatToken(item.tokenSymbol) || '',
        tokenType: item.tokenType.toLowerCase() || '',
        amount: amount || '0',
        chain: item.chainName || '',
        chainId: item.chainId || '',
        txId: item.txHash || '',
        orderTime: convertDateFormat(item.createTime) || '-',
        status: item.pstatus || '',
        confirmBlock: item.confirmBlock || 0,
        minDepArrivalConfirm:
          depositList.find(
            (i) => i.tokenSymbol === item.tokenSymbol && +i.chainId === +item.chainId,
          )?.minDepArrivalConfirm || 0,
      }
    })
  }

  useEffect(() => {
    setCurrent(1)
  }, [status, startTime, endTime, assets])

  const historyList = useMemo(() => {
    if (list?.length) {
      const menuList = transformHistoryData(list)
      const sortedMenuList = menuList.sort((a, b) => {
        return new Date(b.orderTime) - new Date(a.orderTime)
      })
      return sortedMenuList
    } else {
      return []
    }
  }, [list])

  return (
    <>
      <Box fontWeight={400}>
        <Title title={t('public.deposit')} />
        <Box
          backgroundColor={{ xs: 'none', md: 'background.default' }}
          sx={{
            width: '100%',
            padding: { xs: 0, md: '12px 0' },
            borderRadius: { xs: 0, md: 3 },
          }}
        >
          <DepositForm />
        </Box>
        <Title title={t('deposit.depositHistory')} />
        <Stack direction={'row'} justifyContent={'start'} alignItems={'center'}>
          <Select
            value={assets}
            onChange={(event) => setAssets(event.target.value)}
            IconComponent={ExpandMoreIcon}
            sx={{ height: 34, fontSize: { xs: 12, md: 14 } }}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 280,
                },
              },
            }}
          >
            {assetsOptions.map((item) => (
              <MenuItem key={item.value} value={item.value}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
          <Select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            IconComponent={ExpandMoreIcon}
            sx={{ height: 34, fontSize: { xs: 12, md: 14 }, marginLeft: 2 }}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 280,
                },
              },
            }}
          >
            {statusOptions.map((item) => (
              <MenuItem key={item.value} value={item.value}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
          <Box
            sx={{
              marginLeft: { xs: 'auto ', md: 2 },
            }}
          >
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <DateRangePicker
                onDateChange={handleDateChange}
                startTime={startTime}
                endTime={endTime}
              />
            </Box>
            <Box sx={{ display: { xs: 'block', md: 'none' } }}>
              <MobileFilterDate onchange={(e) => handleDateChange(e)}>
                <Icon name="Filter" width={20} height={20} />
              </MobileFilterDate>
            </Box>
          </Box>
        </Stack>

        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <TableItem isPending={isPending} historyList={historyList} />
        </Box>
        <Box sx={{ display: { xs: 'block', md: 'none', marginTop: '16px' } }}>
          <TableMobileItem isPending={isPending} historyList={historyList} />
        </Box>
        <Box>
          {totalCounts > 0 && (
            <CustomTablePagination
              rowsPerPageOptions={[5, 10, 25, 50, 100]}
              component="div"
              count={totalCounts}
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
      </Box>
    </>
  )
}
