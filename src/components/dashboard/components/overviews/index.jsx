import { useEffect, useState } from 'react'
import { Stack, Box, Typography, Link, Avatar, IconButton } from '@mui/material'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'

import AssetsTrend from './AssetsTrend'
import VipFeeCard from './VipFeeCard'
import TradableAssets from './TradableAssets'
import SecurityInfoMobile from './SecurityInfoMobile'
import SecurityLevelCard from './SecurityLevelCard'

import './style.scss'
import { useUserStore } from '@/models/useUserStore'
import { formatAddress, formatUserName } from '@/utils/commonUtil'
import ImgDefault from '@/assets/img/avatar.png'
import EditUserNameDialog from '@/components/dashboard/components/overviews/EditUserName'
import NudexCopy from '@/components/basc-components/NudexCopy'
import MediaBox from '@/components/referral/dialog/MediaBox.jsx'
import EditIcon from '@/assets/img/edit.svg'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function Overviews() {
  const { isMobile } = useEnvironmentDetection()
  const nudexUserInfo = useUserStore((state) => state.userInfo)
  const securityInfo = useUserStore((state) => state.securityInfo)
  const [editUserNameDialogVisible, setEditUserNameDialogVisible] = useState(false)
  const { t } = useTranslation()
  const initFeeList = useUserStore((state) => state.initFeeList)
  const feeList = useUserStore((state) => state.feeList)

  useEffect(() => {
    initFeeList()
  }, [feeList.length, initFeeList])

  return (
    <Box className={`${isMobile ? 'd-overviews-h5' : 'd-overviews'}`}>
      <Stack className="ov-content-ctr" spacing={{ xs: 1, sm: 2, md: 4 }}>
        <Stack
          sx={{
            marginBottom: '50px',
          }}
          justifyContent="space-between"
          alignItems="center"
          direction="row"
        >
          <Stack direction="row" justifyContent="space-between" gap={{ xs: 2, sm: 4 }}>
            <Avatar
              src={ImgDefault}
              sx={{ width: { xs: 56, sm: 64 }, height: { xs: 56, sm: 64 } }}
            />
            <Stack direction="column" gap={{ xs: 0.5, sm: 1 }}>
              <Stack gap={{ xs: 1, sm: 2 }} direction="row" alignItems="center">
                <Typography
                  sx={{
                    fontSize: { xs: 16, sm: 32 },
                    fontWeight: 'bold',
                  }}
                >
                  {t('dashboard.hello')},{' '}
                  {formatUserName(nudexUserInfo?.displayName, 30) ||
                    formatAddress(nudexUserInfo?.loginEthAddress)}
                </Typography>

                <IconButton
                  color="primary"
                  onClick={() => {
                    setEditUserNameDialogVisible(true)
                  }}
                >
                  <EditIcon width={isMobile ? 16 : 24} height={isMobile ? 16 : 24} />
                </IconButton>
              </Stack>
              <Stack gap={{ xs: 1, sm: 2 }} direction="row">
                <MediaBox />
                <Stack gap={1} alignItems="center" direction="row">
                  <Typography fontSize={16}>
                    {formatAddress(nudexUserInfo?.loginEthAddress)}
                  </Typography>
                  <NudexCopy text={nudexUserInfo?.loginEthAddress} size="small" />
                </Stack>
                {!isMobile && (
                  <Stack alignItems="center" direction="row" gap={2}>
                    {securityInfo?.email ? (
                      <Typography fontSize={16}>{securityInfo?.email}</Typography>
                    ) : (
                      <Link href="/dashboard/security" underline="hover" fontSize={16}>
                        {t('dashboard.setEmail')}
                      </Link>
                    )}
                    {securityInfo?.mobile ? (
                      <Typography fontSize={16}>{securityInfo.mobile}</Typography>
                    ) : (
                      <Link href="/dashboard/security" underline="hover" fontSize={16}>
                        {t('dashboard.setPhone')}
                      </Link>
                    )}
                    <Typography fontSize={16}>
                      {nudexUserInfo?.registrationTime
                        ? dayjs(Number(nudexUserInfo?.registrationTime)).format('YYYY/MM/DD HH:mm')
                        : ''}
                    </Typography>
                  </Stack>
                )}
              </Stack>
            </Stack>
          </Stack>

          {!isMobile && <SecurityLevelCard />}
        </Stack>
        {isMobile && <SecurityInfoMobile />}
        <Stack
          sx={{
            justifyContent: 'space-between',
            gap: 2,
            width: '100%',
          }}
          direction={{ sx: 'row', sm: 'row' }}
        >
          <AssetsTrend />
          <VipFeeCard />
        </Stack>
      </Stack>
      <Typography
        color="primary"
        sx={{ textDecorationLine: 'underline' }}
        mt={{ xs: 3, sm: 4 }}
        mb={1}
      >
        {t('dashboard.tradeableAssets')}
      </Typography>

      <TradableAssets />

      <EditUserNameDialog
        oldName={nudexUserInfo?.displayName}
        visible={editUserNameDialogVisible}
        close={() => {
          setEditUserNameDialogVisible(false)
        }}
      />
    </Box>
  )
}
