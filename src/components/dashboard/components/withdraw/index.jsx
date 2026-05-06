import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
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
  Button,
  Select,
  MenuItem,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useQuery } from '@tanstack/react-query'

import NavBar from '../navbar'
import Title from '../title'

import Withdraw from './withdraw.jsx'
import ConfirmDialog from './confirmDialog.jsx'
import FAQ from './FAQ'
import Tips from './Tips'

import { formatAddress } from '@/utils/commonUtil'
import Empty from '@/components/basc-components/Empty'
import { getTimeQuantum, convertToTimestamp } from '@/components/dashboard/utils'
import DateRangePicker from '@/components/dashboard/components/datePicker'
import './style.scss'
import TokenLogo from '@/components/public/tokenLogo'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import { useUserStore } from '@/models/useUserStore'
import NudexPair from '@/components/basc-components/NudexPair'
import Loading from '@/components/trade/components/loading'
import { fetchWithdrawHistory } from '@/apis'
import { parseToken } from '@/utils/pair'
import Icon from '@/components/public/icon'
import useEventChannel from '@/hooks/useEventChannel'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import NudexCopy from '@/components/basc-components/NudexCopy'
import useChainInfo from '@/hooks/useChainInfo'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

const SHOW_DEPOSIT_INSCRIPTION = import.meta.env.VITE_SHOW_DEPOSIT_INSCRIPTION === 'true'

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

const TableItem = ({ isPending, dataList }) => {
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
            <StyledTableHeadCell>{t('withdraw.address')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.orderId')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.txId')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.time')}</StyledTableHeadCell>
            <StyledTableHeadCell>{t('table.status')}</StyledTableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isPending ? (
            <TableRow>
              <StyledTableBodyCell colSpan="9">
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
          ) : dataList.length > 0 ? (
            dataList.map((item, index) => (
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
                    <TokenLogo pairId={`${item.token}/${baseTokenOriginal}`} type="middle" />
                    <NudexPair pairId={`${item.token}/${baseTokenOriginal}`} hideTokenB />
                  </Stack>
                </StyledTableBodyCell>
                <StyledTableBodyCell>{item.tokenType}</StyledTableBodyCell>
                <StyledTableBodyCell>{item.amount}</StyledTableBodyCell>
                <StyledTableBodyCell>{item.chain}</StyledTableBodyCell>

                <StyledTableBodyCell>
                  {' '}
                  <a
                    className="text-[#fff] hover:underline"
                    href={`${getExplorer(item.chainId)}/address/${item.receiveAddress}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.receiveAddress)}
                  </a>
                </StyledTableBodyCell>
                <StyledTableBodyCell>
                  {item.orderId.slice(0, 4)}...{item.orderId.slice(-4)}
                  <NudexCopy text={item.orderId} size="small" />
                </StyledTableBodyCell>
                <StyledTableBodyCell>
                  {' '}
                  <a
                    className="text-[#fff] hover:underline"
                    href={`${getExplorer(item.chainId)}/tx/${item.txId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.txId) || '- -'}
                  </a>
                </StyledTableBodyCell>
                <StyledTableBodyCell>{item.orderTime}</StyledTableBodyCell>
                <StyledTableBodyCell>{item.status}</StyledTableBodyCell>
              </TableRow>
            ))
          ) : (
            <TableRow className="empty">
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

const TableMobileItem = ({ isPending, dataList }) => {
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
      ) : dataList.length > 0 ? (
        <>
          {dataList.map((item, index) => (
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
                  <TokenLogo pairId={`${item.token}/${baseTokenOriginal}`} type="middle" />
                  <NudexPair pairId={`${item.token}/${baseTokenOriginal}`} hideTokenB />
                </Stack>
                <Typography textAlign={'right'}>{t(`deposit.${item.status}`)}</Typography>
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
                    className="text-[#fff] hover:underline"
                    href={`${getExplorer(item.chainId)}/address/${item.receiveAddress}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.receiveAddress)}
                  </a>
                  <Typography textAlign={'right'} fontSize={12} color="text.secondary">
                    {t('withdraw.address')}
                  </Typography>
                </Box>
                {/* <Box>
                  <a
                    className="text-[#fff] underline text-[12px]"
                    href={`https://sepolia-explorer.metisdevops.link/tx/${item.txId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.txId)}
                  </a>
                  <Typography textAlign={'right'} fontSize={12} color="text.secondary">
                    {t('table.txId')}
                  </Typography>
                </Box> */}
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
                  <Typography fontSize={12}>
                    {item.orderId.slice(0, 4)}...{item.orderId.slice(-4)}
                    <NudexCopy text={item.orderId} size="small" />
                  </Typography>
                  <Typography fontSize={12} color="text.secondary">
                    {t('table.orderId')}
                  </Typography>
                </Box>
                <Box>
                  {' '}
                  <a
                    className="text-[#fff] hover:underline"
                    href={`${getExplorer(item.chainId)}/tx/${item.txId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {formatAddress(item.txId) || '- -'}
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

export default function WithDraw() {
  const allDepositList = useUserStore((state) => state.depositList)
  const withdrawList = useMemo(() => allDepositList.filter((item) => item.canWd), [allDepositList])
  const [confirmDialogVisible, setConfirmDialogVisible] = useState(false)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize, setPageSize] = useState(10) // 默认每页显示10条数据
  const [initialOption, setInitialOption] = useState(0)
  const [assets, setAssets] = useState('all')
  const [status, setStatus] = useState('all')
  const [tabIdx, setTabIdx] = useState(0)
  const { start, end } = getTimeQuantum()
  const [startTime, setStartTime] = useState(start)
  const [endTime, setEndTime] = useState(end)
  const { t } = useTranslation()
  const navList = [
    t('public.cryptoToken'),
    SHOW_DEPOSIT_INSCRIPTION ? t('public.inscriptionToken') : null,
  ]
  const { emit } = useEventChannel()
  const { isMobile } = useEnvironmentDetection()
  const assetsOptions = useMemo(() => {
    const uniqueAssets = [...new Set(withdrawList.map((item) => item.tokenSymbol))]
    return [
      { name: t('deposit.allTokens'), value: 'all' },
      ...uniqueAssets.map((asset) => ({ name: parseToken(asset).symbol, value: asset })),
    ]
  }, [withdrawList, t])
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
    // 解析 ISO 格式日期
    const date = new Date(dateString)
    // 格式化为 YYYY-MM-DD HH:mm:ss 格式
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
  }

  const transformHistoryData = (historyList) => {
    return historyList.map((item) => {
      let token = item.tokenSymbol

      let amount = ''
      if (item.tokenType === 'TOKEN') {
        amount = formatPrecisionUI(item.amount)
      } else if (item.tokenType === 'INSCRIPTION') {
        amount = formatPrecisionUI(item.amount, 0)
      }

      return {
        token: token || '',
        tokenType:
          item.tokenType === 'TOKEN' ? t('deposit.cryptoTitle') : t('deposit.inscriptionTitle'),
        amount: amount || '0',
        chain: item.chainName || '',
        chainId: item.chainId || '',
        orderId: item.id || '',
        txId: item.txHash || '',
        orderTime: convertDateFormat(item.createTime) || '-',
        status: t(`deposit.${item.pstatus}`) || '',
        receiveAddress: item.receiveAddress || '-',
      }
    })
  }

  const {
    data: { list, totalCounts } = {
      list: [],
      totalCounts: 0,
      totalPages: 0,
    },
  } = useQuery({
    queryKey: ['withDrawHistory', startTime, endTime, assets, status, pageNum, pageSize],
    queryFn: () =>
      fetchWithdrawHistory({
        startTime: convertToTimestamp(startTime),
        endTime: convertToTimestamp(endTime),
        tokenSymbol: assets === 'all' ? null : assets,
        status: status === 'all' ? null : status,
        pageSize,
        pageNum,
      }),
    staleTime: 1000 * 10, // 10 seconds
  })

  const dataList = useMemo(() => {
    if (list?.length) {
      const menuList = transformHistoryData(list)
      return menuList
    } else {
      return []
    }
  }, [list])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tokenSymbol = params.get('tokenSymbol')
    if (window.location.href.includes('tokenType=TOKEN')) {
      setTabIdx(0)
      if (tokenSymbol) {
        setInitialOption({
          tabIdx: 0,
          token: tokenSymbol,
        })
      }
    }
    if (window.location.href.includes('tokenType=INSCRIPTION')) {
      setTabIdx(1)
      if (tokenSymbol) {
        setInitialOption({
          tabIdx: 1,
          token: tokenSymbol,
        })
      }
    }
  }, [window.location])

  return (
    <>
      <Box fontWeight={400}>
        <Title title={t('public.withdraw')} />
        <ConfirmDialog
          visible={confirmDialogVisible}
          close={() => {
            setConfirmDialogVisible(false)
          }}
        />
        <Box
          backgroundColor={{ xs: 'none', md: 'background.default' }}
          sx={{
            width: '100%',
            padding: { xs: 0, md: '12px 0' },
            borderRadius: { xs: 0, md: 3 },
          }}
        >
          <Stack direction={'row'}>
            <Box
              sx={{
                width: { xs: '100%', md: '600px' },
                height: '100%',
                padding: { xs: '0', md: '10px 40px' },
                borderRight: { xs: 'none', md: '1px solid #ffffff33' },
                flexShrink: 0,
              }}
            >
              <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
                <NavBar
                  list={navList}
                  currentIdx={tabIdx}
                  onChange={setTabIdx}
                  className="withdraw-nav"
                />
                <Button
                  variant="text"
                  size="small"
                  width="20px"
                  sx={{
                    color: '#fff',
                    justifyContent: { xs: 'end', md: 'center' },
                    padding: 0,
                    marginRight: { xs: 0, md: '8px' },
                  }}
                  startIcon={<Icon name="Book" width={19} height={18} color="#fff" />}
                  onClick={() => emit('withdraw-guide')}
                >
                  {!isMobile && (
                    <React.Fragment>
                      {tabIdx === 0 ? t('withdraw.cryptoGuide') : t('withdraw.inscriptionGuide')}
                    </React.Fragment>
                  )}
                </Button>
              </Stack>
              <Box sx={{ display: { xs: 'block', md: 'none' } }}>
                {<Tips tabIdx={tabIdx}></Tips>}
              </Box>
              <Withdraw tabIdx={tabIdx} initialOption={initialOption} />
              <Box sx={{ display: { xs: 'block', md: 'none' } }}>{<FAQ />}</Box>
            </Box>
            <Box
              sx={{
                paddingTop: 3,
                display: { xs: 'none', md: 'block' },
                flex: 1,
              }}
            >
              <Tips tabIdx={tabIdx}></Tips>
              <FAQ />
            </Box>
          </Stack>
        </Box>
        <Title title={t('withdraw.history')} />
        <Stack direction={'row'} justifyContent={'start'} alignContent={'center'}>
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
              marginLeft: { xs: 'auto', md: 2 },
            }}
          >
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <DateRangePicker
                onDateChange={handleDateChange}
                startTime={startTime}
                endTime={endTime}
              />
            </Box>
            <Stack
              direction={'row'}
              justifyContent={'end'}
              alignContent={'center'}
              sx={{ display: { xs: 'block', md: 'none' }, height: '100%' }}
            >
              <Icon name="Filter" width={20} height={20} />
            </Stack>
          </Box>
        </Stack>
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <TableItem isPending={false} dataList={dataList} />
        </Box>
        <Box sx={{ display: { xs: 'block', md: 'none', marginTop: '16px' } }}>
          <TableMobileItem isPending={false} dataList={dataList} />
        </Box>
        {totalCounts > 0 && (
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50, 100]}
            component="div"
            count={totalCounts}
            rowsPerPage={pageSize}
            page={pageNum - 1}
            onPageChange={(_, page) => setPageNum(page + 1)}
            onRowsPerPageChange={(e) => {
              setPageSize(e.target.value)
              setPageNum(1)
            }}
          />
        )}
      </Box>
    </>
  )
}
