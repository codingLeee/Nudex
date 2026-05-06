import { useEffect, useMemo, useState } from 'react'
import bignumber from 'bignumber.js'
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
  Tooltip,
} from '@mui/material'
import { useTranslation } from 'react-i18next'

import Title from '../title'
import NavBar from '../navbar'
import TableArrow from '../../../../../public/img/dashboard/table-arrow.svg'

import Icon from '@/components/public/icon'
import Empty from '@/components/basc-components/Empty'
import { useUserStore, formatToken } from '@/models/useUserStore'
import { nuvo } from '@/utils/nuvo'
import TokenLogo from '@/components/public/tokenLogo'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import NudexTips from '@/components/basc-components/NudexTips'
import NudexPair from '@/components/basc-components/NudexPair'
import NudexProgressBar from '@/components/basc-components/NudexProgressBar'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

const CustomTypography = styled(Typography)({
  color: '#222',
})

const StyledTableHeadCell = styled(TableCell)(({ theme }) => ({
  padding: '12px 0px',
  textAlign: 'left',
  color: 'rgba(255, 255, 255, 0.6)',
  fontWeight: 400,
  fontSize: 12,
  border: 'none',
  [theme.breakpoints.up('sm')]: {
    fontSize: 14,
    padding: '16px 0',
  },
}))

const StyledTableBodyCell = styled(TableCell)(({ theme }) => ({
  padding: '12px 0px',
  textAlign: 'left',
  border: 'none',
  fontSize: 12,
  [theme.breakpoints.up('sm')]: {
    fontSize: 14,
    padding: '18px 4px',
  },
}))

export default function TradingFee() {
  const { t } = useTranslation()
  const userAssets = useUserStore((state) => state.userAssets)
  const feeList = useUserStore((state) => state.feeList)
  const initFeeList = useUserStore((state) => state.initFeeList)
  const [tabIdx, setTabIdx] = useState(0)
  const currentLevel = useMemo(() => {
    const cur = feeList[userAssets?.vipLevel - 1]
    return cur || { makerRatio: 0, takerRatio: 0, maxVolume: 0, minVolume: 0 }
  }, [feeList, userAssets?.vipLevel])

  const makerFee = useMemo(() => {
    const n = nuvo.formatUnits(new bignumber(currentLevel?.makerRatio).times(100).toFixed(4))
    return n
  }, [currentLevel])

  const takerFee = useMemo(() => {
    const n = nuvo.formatUnits(new bignumber(currentLevel?.takerRatio).times(100).toFixed(4))
    return n
  }, [currentLevel])

  const depositList = useUserStore((state) => state.depositList)

  const nextLevel = useMemo(() => {
    const cur = feeList[userAssets?.vipLevel]
    return cur || { makerRatio: 0, takerRatio: 0, maxVolume: 0, minVolume: 0 }
  }, [feeList, userAssets?.vipLevel])

  const width = useMemo(() => {
    const n = new bignumber(userAssets?.tradingVolume)
      .div(nextLevel.maxVolume)
      .times(100)
      .toFixed(3)
    return n
  }, [nextLevel.maxVolume, userAssets?.tradingVolume])

  const formatList = depositList.reduce((acc, curr) => {
    const { tokenSymbol, ...rest } = curr

    const existingToken = acc.find((item) => item.tokenSymbol === tokenSymbol)

    if (existingToken) {
      existingToken.info.push(rest)
    } else {
      acc.push({
        tokenSymbol,
        info: [rest],
      })
    }

    return acc
  }, [])

  useEffect(() => {
    initFeeList()
  }, [])

  const SpotHeader = (
    <TableHead>
      <TableRow>
        <StyledTableHeadCell
          sx={{
            position: 'sticky',
            left: 0,
            paddingLeft: { xs: 0, md: 3 },
            background: { xs: 'rgba(15, 15, 15)', md: 'none' },
            minWidth: 80,
          }}
        >
          {t('vip.spot.tier')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 100,
          }}
        >
          {t('vip.spot.tierName')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 200,
          }}
        >
          <Stack direction={'row'} alignItems={'center'} spacing={{ xs: 0.4, md: 1 }}>
            <Typography component={'p'} fontSize={{ xs: 12, md: 14 }}>
              {t('vip.spot.30Day')}
            </Typography>
            <NudexTips content={t('vip.spot.spotTip')} />
          </Stack>
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 100,
          }}
        >
          <Stack direction={'row'} alignItems={'center'} spacing={{ xs: 0.4, md: 1 }}>
            <Typography component={'span'} fontSize={{ xs: 12, md: 14 }}>
              {t('trade.maker')}
            </Typography>
            <NudexTips content={t('vip.spot.liquidityTip')} />
          </Stack>
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 100,
          }}
        >
          <Stack direction={'row'} alignItems={'center'} spacing={{ xs: 0.4, md: 1 }}>
            <Typography component={'span'} fontSize={{ xs: 12, md: 14 }}>
              {t('trade.fee')}
            </Typography>
            <NudexTips content={t('vip.spot.takerTip')} />
          </Stack>
        </StyledTableHeadCell>
      </TableRow>
    </TableHead>
  )

  const DepositHeader = (
    <TableHead>
      <TableRow>
        <StyledTableHeadCell
          sx={{
            position: 'sticky',
            left: 0,
            paddingLeft: { xs: 0, md: 3 },
            background: { xs: 'rgba(15, 15, 15)', md: 'none' },
            minWidth: 120,
          }}
        >
          {t('public.token')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 100,
          }}
        >
          {t('public.network')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 100,
          }}
        >
          {t('vip.depositFee')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 100,
          }}
        >
          {t('vip.minDeposit')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 150,
          }}
        >
          {t('vip.withdrawFee')}
        </StyledTableHeadCell>
        <StyledTableHeadCell
          sx={{
            minWidth: 150,
          }}
        >
          {t('vip.minWithdraw')}
        </StyledTableHeadCell>
      </TableRow>
    </TableHead>
  )

  const SpotTable = (
    <>
      {feeList.length > 0 ? (
        <TableBody>
          {feeList.map((item, index) => (
            <TableRow
              key={index}
              sx={{
                position: `${index + 1 === Number(userAssets?.vipLevel) ? 'relative' : ''}`,
                '&:hover': {
                  backgroundColor: '#262626',
                },
              }}
            >
              <StyledTableBodyCell
                sx={{
                  position: 'sticky',
                  left: 0,
                  paddingLeft: { xs: 1, md: 3 },
                  background: { xs: 'rgba(15, 15, 15)', md: 'none' },
                }}
              >
                {index + 1 === Number(userAssets?.vipLevel) && (
                  <Stack
                    direction={'row'}
                    alignItems={'center'}
                    sx={{
                      position: 'absolute',
                      left: { xs: 0, md: '10px' },
                      top: 0,
                      width: 6,
                      height: '100%',
                      color: 'primary.main',
                    }}
                  >
                    <TableArrow />
                  </Stack>
                )}{' '}
                <Typography
                  component={'span'}
                  color={`${index + 1 === Number(userAssets?.vipLevel) ? 'primary' : ''}`}
                  fontSize={{ xs: 12, md: 14 }}
                >
                  LV.{item.level}
                </Typography>
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                <Typography
                  component={'span'}
                  color={`${index + 1 === Number(userAssets?.vipLevel) ? 'primary' : ''}`}
                  fontSize={{ xs: 12, md: 14 }}
                >
                  {item.levelName}
                </Typography>
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                {index === 0
                  ? '<' + formatPrecisionUI(item.maxVolume)
                  : '≥' + formatPrecisionUI(item.minVolume)}
              </StyledTableBodyCell>
              <StyledTableBodyCell>{formatPrecisionUI(item.makerRatio, 16)}%</StyledTableBodyCell>
              <StyledTableBodyCell>{formatPrecisionUI(item.takerRatio, 16)}%</StyledTableBodyCell>
            </TableRow>
          ))}
        </TableBody>
      ) : (
        <TableBody>
          <TableRow className="empty">
            <StyledTableBodyCell colSpan="6">
              <Empty className="w-full" />
            </StyledTableBodyCell>
          </TableRow>
        </TableBody>
      )}
    </>
  )

  const DepositTable = (
    <>
      {formatList.length > 0 ? (
        <TableBody>
          {formatList.map((item, index) => (
            <TableRow
              key={index}
              sx={{
                '&:hover': {
                  backgroundColor: '#262626',
                },
              }}
            >
              <StyledTableBodyCell
                sx={{
                  position: 'sticky',
                  left: 0,
                  paddingLeft: { xs: 0, md: 3 },
                  background: { xs: 'rgba(15, 15, 15)', md: 'none' },
                }}
              >
                <Stack direction={'row'} alignItems={'center'} spacing={1}>
                  <TokenLogo pairId={`${item.tokenSymbol}/${baseTokenOriginal}`} type="middle" />
                  <NudexPair pairId={`${item.tokenSymbol}/${baseTokenOriginal}`} hideTokenB />
                </Stack>
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                {item.info.map((x, index) => {
                  return (
                    <Typography
                      key={index}
                      sx={{
                        paddingY: '4px',
                      }}
                      fontSize={{ xs: 12, md: 14 }}
                    >
                      {x.chainName}
                    </Typography>
                  )
                })}
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                {item.info.map((_, index) => {
                  return (
                    <Typography
                      key={index}
                      sx={{
                        paddingY: '4px',
                      }}
                      fontSize={{ xs: 12, md: 14 }}
                    >
                      Free
                    </Typography>
                  )
                })}
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                {item.info.map((x, index) => {
                  return (
                    <Typography
                      key={index}
                      sx={{
                        paddingY: 0.5,
                        lineHeight: 1,
                      }}
                      fontSize={{ xs: 12, md: 14 }}
                    >
                      <Tooltip
                        placement="top"
                        title={
                          formatPrecisionUI(x.depositMin, x.tokenDecimal) +
                          ' ' +
                          formatToken(item.tokenSymbol)
                        }
                      >
                        <Typography
                          component={'span'}
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            width: 90,
                          }}
                          fontSize={{ xs: 12, md: 14 }}
                        >
                          {formatPrecisionUI(x.depositMin, x.tokenDecimal) +
                            ' ' +
                            formatToken(item.tokenSymbol)}
                        </Typography>
                      </Tooltip>
                    </Typography>
                  )
                })}
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                {item.info.map((x, index) => {
                  return (
                    <Typography
                      key={index}
                      sx={{
                        paddingY: 0.5,
                        lineHeight: 1,
                      }}
                    >
                      <Tooltip
                        placement="top"
                        title={
                          formatPrecisionUI(x.withdrawFee, x.tokenDecimal) +
                          ' ' +
                          formatToken(item.tokenSymbol)
                        }
                      >
                        <Typography
                          component={'span'}
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            width: 90,
                          }}
                          fontSize={{ xs: 12, md: 14 }}
                        >
                          {formatPrecisionUI(x.withdrawFee, x.tokenDecimal) +
                            ' ' +
                            formatToken(item.tokenSymbol)}
                        </Typography>
                      </Tooltip>
                    </Typography>
                  )
                })}
              </StyledTableBodyCell>
              <StyledTableBodyCell>
                {item.info.map((x, index) => {
                  return (
                    <Typography
                      key={index}
                      sx={{
                        paddingY: 0.5,
                        lineHeight: 1,
                      }}
                    >
                      <Tooltip
                        placement="top"
                        title={
                          formatPrecisionUI(x.withdrawMin, x.tokenDecimal) +
                          ' ' +
                          formatToken(item.tokenSymbol)
                        }
                      >
                        <Typography
                          component={'span'}
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            width: 90,
                          }}
                          fontSize={{ xs: 12, md: 14 }}
                        >
                          {formatPrecisionUI(x.withdrawMin, x.tokenDecimal) +
                            ' ' +
                            formatToken(item.tokenSymbol)}
                        </Typography>
                      </Tooltip>
                    </Typography>
                  )
                })}
              </StyledTableBodyCell>
            </TableRow>
          ))}
        </TableBody>
      ) : (
        <TableBody>
          <TableRow>
            <StyledTableBodyCell colSpan="5">
              <Empty className="w-full" />
            </StyledTableBodyCell>
          </TableRow>
        </TableBody>
      )}
    </>
  )

  const TableItem = ({ tabIdx }) => {
    return (
      <TableContainer
        sx={{
          overflowX: 'auto',
        }}
      >
        <Table
          sx={{
            tableLayout: 'auto',
            width: '100%',
            margin: { xs: '0 0 20px 0', md: '20px 0' },
            borderSpacing: 0,
            border: 'none',
          }}
        >
          {tabIdx === 0 ? SpotHeader : DepositHeader}
          {tabIdx === 0 ? SpotTable : DepositTable}
        </Table>
      </TableContainer>
    )
  }

  return (
    <>
      <Box>
        <Title title={t('vip.benefit')} />
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          alignItems={{ xs: 'start', md: 'center' }}
          justifyContent={'space-between'}
          spacing={{ xs: 3, md: 4 }}
          sx={{
            width: '100%',
            padding: { xs: '12px 24px', md: '30px 60px' },
            alignSelf: 'stretch',
            borderRadius: 3,
            overflow: 'hidden',
            background: 'radial-gradient(113% 96.43% at 41.69% -3.51%, #fff 0%, #e7e8c2 100%)',
            boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              transform: { xs: 'translate(0, -50%)', md: 'translate(0, 0)' },
              width: { xs: '100%', md: '50%' },
              left: { xs: 0, md: 100 },
              top: { xs: '50%', md: 0 },
              zIndex: 10,
              opacity: 0.2,
            }}
          >
            <img className="w-full" src="/img/dashboard/vip-bg.png" alt="" />
          </Box>
          <Stack
            direction={'row'}
            spacing={{ xs: 2, md: 3.5 }}
            alignItems={'center'}
            sx={{
              position: 'relative',
              zIndex: 20,
            }}
          >
            <Box
              sx={{
                width: { xs: '72px', md: '114px' },
              }}
            >
              <img
                className="w-full"
                src={`/img/dashboard/vip/${userAssets?.vipLevel || 1}.png`}
                alt="vip"
              />
            </Box>

            <Box>
              <CustomTypography lineHeight={1} fontSize={{ xs: 20, md: 28 }} fontWeight={400}>
                LV.{userAssets?.vipLevel || 1}
              </CustomTypography>
              <CustomTypography
                lineHeight={1}
                fontWeight={700}
                fontSize={{ xs: 24, md: 32 }}
                sx={{
                  textTransform: 'uppercase',
                }}
              >
                {feeList[Number(userAssets?.vipLevel) - 1]?.levelName || '- -'}
              </CustomTypography>
            </Box>
          </Stack>
          <Box
            sx={{
              width: { xs: '100%', md: '580px' },
              zIndex: 20,
            }}
          >
            <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'}>
              <Box>
                <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
                  <CustomTypography
                    fontWeight={400}
                    fontSize={{ xs: 12, md: 16 }}
                    fontStyle={'normal'}
                    sx={{
                      lineHeight: 1.5,
                    }}
                  >
                    {t('dashboard.tradeVolume')}
                  </CustomTypography>
                  <NudexTips placement="top" content={t('dashboard.tradeVolumeTips')}>
                    <Icon height={16} width={16} name="Warn-icon" />
                  </NudexTips>
                </Stack>

                <CustomTypography
                  textAlign={'left'}
                  fontSize={{ xs: 20, md: 40 }}
                  fontWeight={700}
                  lineHeight={1}
                  sx={{
                    marginTop: 1,
                  }}
                >
                  ${formatPrecisionUI(userAssets?.tradingVolume, 0)}
                </CustomTypography>
              </Box>
              <Box
                sx={{
                  display: { xs: 'none', md: 'flex' },
                }}
              >
                <Stack
                  direction={'row'}
                  alignItems={'center'}
                  justifyContent={'space-between'}
                  spacing={4}
                >
                  <Box>
                    <CustomTypography textAlign={'right'} fontSize={{ xs: 12, md: 16 }}>
                      {t('trade.maker')}
                    </CustomTypography>
                    <CustomTypography
                      textAlign={'right'}
                      fontSize={{ xs: 20, md: 40 }}
                      fontWeight={700}
                      lineHeight={1}
                      sx={{
                        marginTop: 1,
                      }}
                    >
                      {makerFee}%
                    </CustomTypography>
                  </Box>
                  <Box>
                    <CustomTypography textAlign={'right'} fontSize={{ xs: 12, md: 16 }}>
                      {t('trade.fee')}
                    </CustomTypography>
                    <CustomTypography
                      textAlign={'right'}
                      fontSize={{ xs: 20, md: 40 }}
                      fontWeight={700}
                      lineHeight={1}
                      sx={{
                        marginTop: 1,
                      }}
                    >
                      {takerFee}%
                    </CustomTypography>
                  </Box>
                </Stack>
              </Box>
              <Box
                sx={{
                  display: { xs: 'block', md: 'none' },
                }}
              >
                <CustomTypography textAlign={'right'} fontSize={{ xs: 12, md: 16 }}>
                  {t('table.maker')}/{t('trade.fee')}
                </CustomTypography>
                <CustomTypography
                  textAlign={'right'}
                  fontSize={{ xs: 20, md: 40 }}
                  fontWeight={700}
                  lineHeight={1}
                  sx={{
                    marginTop: 1,
                  }}
                >
                  {makerFee}%/{takerFee}%
                </CustomTypography>
              </Box>
            </Stack>
            {userAssets?.vipLevel !== feeList.length && (
              <>
                <Box
                  sx={{
                    display: { xs: 'none', md: 'block' },
                  }}
                >
                  <Box
                    sx={{
                      marginTop: 3,
                      marginBottom: { xs: 0, md: 2 },
                    }}
                  >
                    <NudexProgressBar progress={width} />
                  </Box>
                  <Stack direction={'row'} justifyContent={'space-between'}>
                    <CustomTypography fontSize={20} fontWeight={400}>
                      Lv.{userAssets?.vipLevel}
                    </CustomTypography>
                    <Box>
                      <CustomTypography fontWeight={400} fontSize={20} textAlign={'end'}>
                        Lv.{userAssets?.vipLevel + 1}
                        {' $'}
                        {formatPrecisionUI(nextLevel?.minVolume)}
                      </CustomTypography>
                      <CustomTypography fontWeight={400} fontSize={12}>
                        {t('trade.maker')}{' '}
                        {nuvo.formatUnits(
                          new bignumber(nextLevel?.makerRatio).times(100).toFixed(4),
                        )}
                        % ,{t('trade.fee')}{' '}
                        {nuvo.formatUnits(
                          new bignumber(nextLevel?.takerRatio).times(100).toFixed(4),
                        )}
                        %
                      </CustomTypography>
                    </Box>
                  </Stack>
                </Box>

                <Box
                  sx={{
                    display: { xs: 'block', md: 'none' },
                  }}
                >
                  <Stack
                    direction={'row'}
                    alignItems={'center'}
                    spacing={0.5}
                    sx={{
                      marginTop: 3,
                      marginBottom: { xs: 0, md: 2 },
                    }}
                  >
                    <CustomTypography fontSize={20} fontWeight={400}>
                      Lv.{userAssets?.vipLevel}
                    </CustomTypography>
                    <NudexProgressBar progress={width} />
                    <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
                      <CustomTypography fontWeight={400} fontSize={20} textAlign={'end'}>
                        Lv.{userAssets?.vipLevel + 1}
                      </CustomTypography>
                      <NudexTips
                        placement="top-start"
                        content={
                          <Box>
                            <Typography>
                              {`LV${userAssets?.vipLevel + 1} ${t('dashboard.tradeVolume')} $${formatPrecisionUI(nextLevel?.minVolume)}`}
                            </Typography>
                            <Typography>{`${t('trade.makerFee')}`}</Typography>
                            <Typography>
                              {` ${nuvo.formatUnits(
                                new bignumber(nextLevel?.makerRatio).times(100).toFixed(4),
                              )}%/${nuvo.formatUnits(
                                new bignumber(nextLevel?.takerRatio).times(100).toFixed(4),
                              )}%`}
                            </Typography>
                          </Box>
                        }
                      >
                        <Icon height={20} width={20} name="Warn-icon" />
                      </NudexTips>
                    </Stack>
                  </Stack>
                </Box>
              </>
            )}
          </Box>
        </Stack>
        <Title title={t('vip.feeTiers')} />
        <NavBar
          list={[t('trade.spot'), t('vip.depositWithdraw')]}
          currentIdx={tabIdx}
          onChange={setTabIdx}
          className="deposit-nav !pl-0 !border-none"
        />
        <TableItem tabIdx={tabIdx} />
      </Box>
    </>
  )
}
