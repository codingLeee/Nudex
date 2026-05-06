import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Typography,
  Stack,
  Grid2 as Grid,
  Button,
  Pagination,
  Tooltip,
  Select,
  MenuItem,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'

import Title from '../title'

import { parseToken } from '@/utils/pair'
import Empty from '@/components/basc-components/Empty'
import { researchUserCoupons } from '@/apis'
import NudexTips from '@/components/basc-components/NudexTips'
import Dialog from '@/components/public/dialog'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import NudexLoading from '@/components/basc-components/NudexLoading'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function Coupons() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const [status, setStatus] = useState('all')
  const [visible, setVisible] = useState(false)
  const [pageNum, setPageNum] = useState(1)
  const [detailCoupon, setDetailCoupon] = useState({})
  const { symbol } = parseToken(baseTokenOriginal)
  const statusList = [
    { value: 'all', name: t('all') },
    { value: 1, name: t('coupons.toBeEnabled') },
    { value: 2, name: t('coupons.ineffect') },
    { value: 3, name: t('coupons.expired') },
  ]

  const {
    data: { list, totalCounts } = {
      list: [],
      totalCounts: 0,
    },
    isPending,
  } = useQuery({
    queryKey: ['couponList', pageNum, status],
    queryFn: () =>
      researchUserCoupons({
        pageNum,
        pageSize: 8,
        status: status == 'all' ? '' : status,
      }),
  })

  const convertToPercentage = (num) => {
    let percentage = (num * 100).toFixed(1)
    return percentage + '%'
  }

  const getStatusVaule = (sts) => {
    return statusList.find((item) => item.value == sts)?.name
  }

  const getTextColor = (sts) => {
    switch (sts) {
      case 1:
        return 'text.lightDark'
      case 2:
        return 'text.lightDark'
      case 3:
        return 'text.primary'
      default:
        return ''
    }
  }

  const getTextGrayColor = (sts) => {
    switch (sts) {
      case 1:
        return 'text.grayOne'
      case 2:
        return 'text.grayOne'
      case 3:
        return 'text.secondary'
      default:
        return ''
    }
  }

  return (
    <Box>
      <Title title={t('coupons.couponsCenter')} />
      <Box sx={{ width: 'fit-content', margin: { xs: '12px 0 24px 0', md: '20px 0 40px 0' } }}>
        <Select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          IconComponent={ExpandMoreIcon}
          sx={{ height: 34, fontSize: { xs: 12, md: 14 } }}
        >
          {statusList.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.name}
            </MenuItem>
          ))}
        </Select>
      </Box>
      <Box
        sx={{
          overflowX: 'auto',
        }}
      >
        <Box
          sx={{
            width: { xs: '100%', md: 1144 },
            margin: '0 auto',
          }}
        >
          <Grid container spacing={3} sx={{ mt: { xs: 2, md: 4 }, borderRadius: '2px' }}>
            {list.map((item, i) => {
              return (
                <Grid size={{ xs: 12, md: 6 }} key={i}>
                  <Stack
                    direction={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    spacing={3}
                    sx={{
                      background: `url('/img/dashboard/coupons/bg${item.status == 3 ? '-expired' : ''}${isMobile ? '-mobile' : ''}.png')`,
                      backgroundSize: '100% 100%',
                      width: '100%',
                      aspectRatio: { xs: 343 / 233, md: 560 / 216 },
                      paddingY: { xs: 4, md: 3 },
                      position: 'relative',
                    }}
                  >
                    <Box sx={{ width: isMobile ? '22.5%' : '18%' }}>
                      <Typography
                        textAlign={'center'}
                        fontSize={{ xs: 14, md: 20 }}
                        fontWeight={700}
                        color={getTextColor(item.status)}
                      >
                        {item.amountTotal}
                      </Typography>
                      <Typography
                        textAlign={'center'}
                        fontSize={{ xs: 14, md: 20 }}
                        fontWeight={700}
                        color={getTextColor(item.status)}
                      >
                        {symbol}
                      </Typography>
                    </Box>
                    <Stack
                      direction={'column'}
                      justifyContent={'space-between'}
                      sx={{
                        flex: 1,
                        height: '100%',
                        minWidth: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: '100%',
                        }}
                      >
                        <Tooltip
                          enterTouchDelay={0}
                          leaveTouchDelay={1500}
                          title={item.couponName}
                          placement="top"
                          arrow
                        >
                          <Typography
                            fontSize={{ xs: 14, md: 24 }}
                            fontWeight={700}
                            color={getTextColor(item.status)}
                            sx={{
                              width: '80%',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {item.couponName}
                          </Typography>
                        </Tooltip>
                        <Typography
                          fontSize={12}
                          fontWeight={500}
                          color={getTextGrayColor(item.status)}
                        >
                          {t('coupons.expirationDate')}:&nbsp;
                          {dayjs(item.startTime).format('YYYY-MM-DD HH:mm:ss')}&nbsp;
                          {t('public.to')}
                          &nbsp;
                          {dayjs(item.endTime).format('YYYY-MM-DD HH:mm:ss')}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          fontSize={{ xs: 20, md: 32 }}
                          fontWeight={700}
                          lineHeight={1.3}
                          color={getTextColor(item.status)}
                        >
                          {t('coupons.rebateRate')} {convertToPercentage(item.rateValue)}
                        </Typography>
                        <Stack
                          direction={'row'}
                          spacing={2}
                          sx={{
                            paddingRight: 3,
                          }}
                        >
                          {(item.scope == 1 || item.scope == 3) && (
                            <Box
                              sx={{
                                background: item.status == 3 ? '#656565' : 'rgba(255,255,255,0.6)',
                                paddingX: 1,
                                paddingY: 0.5,
                                borderRadius: 1,
                              }}
                            >
                              <Typography
                                fontSize={12}
                                fontWeight={500}
                                color={getTextGrayColor(item.status)}
                              >
                                {t('coupons.spotTrading')}
                              </Typography>
                            </Box>
                          )}
                          {(item.scope == 2 || item.scope == 3) && (
                            <Box
                              sx={{
                                background: item.status == 3 ? '#656565' : 'rgba(255,255,255,0.6)',
                                paddingX: 1,
                                paddingY: 0.5,
                                borderRadius: 1,
                              }}
                            >
                              <Typography
                                fontSize={12}
                                fontWeight={500}
                                color={getTextGrayColor(item.status)}
                              >
                                {t('coupons.gridTrading')}
                              </Typography>
                            </Box>
                          )}
                          <Box
                            sx={{
                              marginLeft: 'auto !important',
                              display: { xs: 'none', md: 'block' },
                            }}
                          >
                            <Button
                              variant="contained"
                              color="light"
                              size="Small"
                              onClick={() => {
                                setDetailCoupon(item)
                                setVisible(true)
                              }}
                            >
                              {t('coupons.view')}
                            </Button>
                          </Box>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          display: { xs: 'block', md: 'none' },
                          marginRight: 3,
                        }}
                      >
                        <Button
                          variant="contained"
                          color="light"
                          size="Small"
                          fullWidth
                          onClick={() => {
                            setDetailCoupon(item)
                            setVisible(true)
                          }}
                        >
                          {t('coupons.view')}
                        </Button>
                      </Box>
                      <Stack
                        direction={'row'}
                        spacing={0.5}
                        alignItems={'center'}
                        sx={{
                          marginRight: { xs: 3, md: 0 },
                        }}
                      >
                        <Typography
                          fontSize={12}
                          fontWeight={500}
                          color={item.status == 3 ? 'text.secondary' : '#0F0F0F'}
                        >
                          {t('coupons.transactionFee', {
                            rate: convertToPercentage(item.rateValue),
                          })}
                        </Typography>
                        <NudexTips
                          minWidth={400}
                          content={
                            <Box>
                              <Typography fontSize={{ xs: 12, md: 14 }}>
                                {t('coupons.tips1')}
                              </Typography>
                              <Typography fontSize={{ xs: 12, md: 14 }}>
                                {t('coupons.tips2', { rate: convertToPercentage(item.rateValue) })}
                              </Typography>
                              <Typography fontSize={{ xs: 12, md: 14 }}>
                                {t('coupons.tips3')}
                              </Typography>
                              <Typography fontSize={{ xs: 12, md: 14 }}>
                                {t('coupons.tips4')}
                              </Typography>
                              <Typography fontSize={{ xs: 12, md: 14 }}>
                                {t('coupons.tips5')}
                              </Typography>
                              <Typography fontSize={{ xs: 12, md: 14 }}>
                                {t('coupons.tips6')}
                              </Typography>
                            </Box>
                          }
                          size={18}
                          iconColor={item.status == 3 ? 'text.secondary' : '#000'}
                        />
                      </Stack>
                    </Stack>
                    <Box
                      sx={{
                        paddingY: 0.5,
                        paddingX: 0.4,
                        background:
                          item.status == 1 ? '#FFCE4B' : item.status == 2 ? '#14C78B' : '#656565',
                        position: 'absolute',
                        right: 0,
                        top: 0,
                        color: getTextColor(item.status),
                        borderRadius: '0 8px',
                      }}
                    >
                      {getStatusVaule(item.status)}
                    </Box>
                  </Stack>
                </Grid>
              )
            })}
          </Grid>
          <NudexLoading loading={isPending} />
          {list.length == 0 && !isPending && <Empty className="w-full" />}

          {totalCounts > 0 && (
            <Pagination
              page={pageNum}
              count={Math.ceil(totalCounts / 8)}
              onChange={(e, num) => setPageNum(num)}
              color="primary"
              sx={{
                margin: { xs: '20px auto', md: '40px auto' },
                width: 'fit-content',
              }}
            />
          )}
        </Box>
      </Box>
      <Dialog
        show={visible}
        maskBlur={true}
        title={t('coupons.couponsDetails')}
        onClose={() => {
          setVisible(false)
        }}
      >
        <Box
          sx={{
            width: { xs: '100%', md: 400 },
          }}
        >
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            sx={{
              marginTop: 3,
              marginBottom: { xs: 1, md: 3 },
            }}
          >
            <Typography fontSize={14} fontWeight={500} color="text.secondary">
              {t('coupons.couponsName')}
            </Typography>
            <Tooltip
              enterTouchDelay={0}
              leaveTouchDelay={1500}
              title={detailCoupon.couponName}
              placement="top"
              arrow
            >
              <Typography
                fontSize={14}
                fontWeight={500}
                sx={{
                  maxWidth: '50%',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {detailCoupon.couponName}
              </Typography>
            </Tooltip>
          </Stack>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            sx={{
              marginBottom: { xs: 1, md: 3 },
            }}
          >
            <Typography fontSize={14} fontWeight={500} color="text.secondary">
              {t('coupons.distributionTime')}
            </Typography>
            <Typography fontSize={14} fontWeight={500}>
              {dayjs(detailCoupon.createTime).format('YYYY-MM-DD HH:mm:ss')}
            </Typography>
          </Stack>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            sx={{
              marginBottom: { xs: 1, md: 3 },
            }}
          >
            <Typography fontSize={14} fontWeight={500} color="text.secondary">
              {t('coupons.state')}
            </Typography>
            <Typography fontSize={14} fontWeight={500}>
              {getStatusVaule(detailCoupon.status)}
            </Typography>
          </Stack>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            sx={{
              marginBottom: { xs: 1, md: 3 },
            }}
          >
            <Typography fontSize={14} fontWeight={500} color="text.secondary">
              {t('coupons.value')}
            </Typography>
            <Typography fontSize={14} fontWeight={500}>
              {detailCoupon.amountTotal} {symbol}
            </Typography>
          </Stack>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            sx={{
              marginBottom: { xs: 3, md: 5 },
            }}
          >
            <Typography fontSize={14} fontWeight={500} color="text.secondary">
              {t('coupons.amountUsed')}
            </Typography>
            <Typography fontSize={14} fontWeight={500}>
              {detailCoupon.amountUsed} {symbol}
            </Typography>
          </Stack>
          <Button variant="contained" size="Large" fullWidth onClick={() => setVisible(false)}>
            {t('public.confirm')}
          </Button>
        </Box>
      </Dialog>
    </Box>
  )
}
