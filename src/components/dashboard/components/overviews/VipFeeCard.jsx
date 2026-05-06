import { useEffect, useMemo } from 'react'
import { Tooltip, Box, Typography, Stack } from '@mui/material'
import bignumber from 'bignumber.js'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import NudexTips from '@/components/basc-components/NudexTips'
import './style.scss'
import { nuvo } from '@/utils/nuvo'
import { useUserStore } from '@/models/useUserStore'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import Icon from '@/components/public/icon'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function VipFeeCard() {
  const { isMobile } = useEnvironmentDetection()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const initFeeList = useUserStore((state) => state.initFeeList)
  const feeList = useUserStore((state) => state.feeList)
  const userAssets = useUserStore((state) => state.userAssets)
  const levelInfo = useMemo(() => {
    const cur = feeList[userAssets?.vipLevel - 1]
    return cur || { makerRatio: 0, takerRatio: 0, maxVolume: 0, minVolume: 0 }
  }, [feeList, userAssets?.vipLevel])
  const width = useMemo(() => {
    const n = new bignumber(userAssets?.tradingVolume)
      .div(levelInfo.maxVolume)
      .times(100)
      .toFixed(3)
    return n
  }, [levelInfo.maxVolume, userAssets?.tradingVolume])

  const tooltipInfo = useMemo(() => {
    return feeList?.[userAssets?.vipLevel] || {}
  }, [feeList, userAssets?.vipLevel])

  useEffect(() => {
    initFeeList()
  }, [feeList.length, initFeeList])
  return (
    <Stack
      className="ov-vip-bg"
      sx={{
        width: { xs: '100%', sm: '40%' },
        position: 'relative',
        borderRadius: '12px',
        padding: { xs: '12px', sm: '24px' },
      }}
    >
      <img className="vipBg" src="/img/dashboard/vip-bg.png" alt="" />
      <Stack
        sx={{
          position: 'relative',
          gap: '28px',
        }}
      >
        <Stack
          sx={{
            cursor: 'pointer',
          }}
          justifyContent="space-between"
          alignItems="center"
          direction={'row'}
          onClick={() => {
            navigate('/dashboard/tradingfee')
          }}
        >
          <Typography color="#222" fontSize={24} fontWeight="bold">
            {t('dashboard.vipFee')}
          </Typography>
          <img src="/img/dashboard/arrow-right.svg" alt="" />
        </Stack>
        <Stack
          sx={{
            gap: '20px',
            zIndex: 10,
          }}
          alignItems="center"
          direction={'row'}
        >
          <img className="w-[72px]" src={`/img/dashboard/vip/${userAssets?.vipLevel || 1}.png`} />
          <Stack
            sx={{
              gap: '8px',
            }}
          >
            <Typography
              sx={{
                textTransform: 'uppercase',
              }}
              fontSize={20}
              color="#222222"
            >
              Lv.{userAssets?.vipLevel}
            </Typography>
            <Typography
              sx={{
                textTransform: 'uppercase',
              }}
              fontWeight="bold"
              color="#222222"
              fontSize={20}
            >
              {feeList[Number(userAssets?.vipLevel) - 1]?.levelName || '- -'}
            </Typography>
          </Stack>
        </Stack>
        <Stack justifyContent="space-between" direction={'row'}>
          <Box>
            <Stack
              sx={{
                flexWrap: 'nowrap',
                gap: '4px',
                marginBottom: '8px',
              }}
              alignItems="center"
              justifyContent="flex-start"
              direction={'row'}
            >
              <Typography
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                }}
                color="#222222"
                fontSize={{ xs: 16, sm: 12 }}
              >
                {t('dashboard.tradeVolume')}
              </Typography>
              {!isMobile && (
                <Tooltip placement="bottom" title={t('dashboard.tradeVolumeTips')}>
                  <Stack
                    sx={{
                      cursor: 'pointer',
                    }}
                    alignItems="center"
                  >
                    <Icon name="Warn-icon" width="16px" height="16px" />
                  </Stack>
                </Tooltip>
              )}
            </Stack>
            <Typography fontWeight="bold" fontSize={{ xs: 20, sm: 32 }} color="#222222">
              ${formatPrecisionUI(userAssets?.tradingVolume, 0)}
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                marginBottom: '8px',
              }}
              fontSize={{ xs: 12, sm: 16 }}
              color="#222222"
            >
              {t('trade.makerFee')}
            </Typography>
            <Typography fontWeight="bold" color="#222222" fontSize={{ xs: 20, sm: 32 }}>
              {nuvo.formatUnits(new bignumber(levelInfo?.makerRatio).times(100).toFixed(4))}%/
              {nuvo.formatUnits(new bignumber(levelInfo?.takerRatio).times(100).toFixed(4))}%
            </Typography>
          </Box>
        </Stack>
        {userAssets?.vipLevel !== feeList.length && (
          <Stack
            className="font-normal"
            sx={{
              gap: '12px',
            }}
            direction={'row'}
            alignItems="center"
          >
            <Typography fontSize={{ xs: 16, sm: 20 }} color="#222222">
              Lv.{userAssets?.vipLevel}
            </Typography>
            <Stack
              sx={{
                backgroundColor: '#7C7B6B',
                borderRadius: '24px',
                position: 'relative',
                width: '100%',
                height: '16px',
              }}
              direction={'row'}
            >
              <Box
                className="ov-linear-bar"
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  borderRadius: '24px',
                  height: '16px',
                  width: width,
                }}
              ></Box>
            </Stack>
            <Stack
              sx={{
                gap: '8px',
              }}
              alignItems="center"
              direction={'row'}
            >
              <Typography fontSize={{ xs: 16, sm: 20 }} color="#222222">
                Lv.{userAssets?.vipLevel + 1}
              </Typography>
              <NudexTips
                placement="top"
                content={
                  <Box>
                    <Typography>
                      {`LV${userAssets?.vipLevel + 1} ${t('dashboard.tradeVolume')} $${formatPrecisionUI(tooltipInfo?.minVolume)}`}
                    </Typography>
                    <Typography>
                      {`${t('trade.makerFee')} ${nuvo.formatUnits(
                        new bignumber(tooltipInfo?.makerRatio).times(100).toFixed(4),
                      )}%/${nuvo.formatUnits(
                        new bignumber(tooltipInfo?.takerRatio).times(100).toFixed(4),
                      )}%`}
                    </Typography>
                  </Box>
                }
              >
                <Icon height={20} width={20} name="Warn-icon" />
              </NudexTips>
            </Stack>
          </Stack>
        )}
      </Stack>
    </Stack>
  )
}
