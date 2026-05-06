import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import '@/assets/style/index.scss'
import { Box, Stack } from '@mui/material'

import DashboardMenu from '@/components/affiliate-portal/menu'
import DashboardMenuH5 from '@/components/affiliate-portal/menu/menuH5'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import Fallback from '@/components/fallback'
import useUserStore from '@/models/useUserStore'
import useAgentStore from '@/models/useAgentStore'

import '@/components/affiliate-portal/index.scss'

const AffiliateDashboard = lazy(() => import('@/components/affiliate-portal/dashboard'))
const Commissions = lazy(() => import('@/components/affiliate-portal/commissions'))
const MyPerformanceClients = lazy(
  () => import('@/components/affiliate-portal/my-performance/clients'),
)
const MyPerformanceReferralCode = lazy(
  () => import('@/components/affiliate-portal/my-performance/referral-code'),
)
const MyPerformanceShortLink = lazy(
  () => import('@/components/affiliate-portal/my-performance/short-link'),
)
const PromotionReferralCode = lazy(
  () => import('@/components/affiliate-portal/promotion-tools/referral-code'),
)
const PromotionShortLink = lazy(
  () => import('@/components/affiliate-portal/promotion-tools/short-link'),
)

function AffiliatePortal() {
  const referralInfo = useUserStore((state) => state.referralInfo)
  const getCodeRows = useAgentStore((state) => state.getCodeRows)
  const { isMobile } = useEnvironmentDetection()

  useEffect(() => {
    if (referralInfo) {
      getCodeRows()
    }
  }, [referralInfo])
  return (
    <Stack
      direction={isMobile ? 'column' : 'row'}
      gap={7}
      sx={{ height: '100%', paddingLeft: { xs: 0, md: '40px' } }}
    >
      {isMobile ? <DashboardMenuH5 /> : <DashboardMenu />}
      <Box
        sx={{
          flex: 1,
          padding: isMobile ? '0 16px 16px 16px' : '0 16px 16px 0',
          marginTop: isMobile ? '-56px' : 0,
        }}
      >
        <Suspense fallback={<Fallback />}>
          <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AffiliateDashboard />} />
            <Route path="commissions" element={<Commissions />} />
            <Route path="promotion-tools/referral-code" element={<PromotionReferralCode />} />
            <Route path="promotion-tools/short-link" element={<PromotionShortLink />} />
            <Route path="my-performance/clients" element={<MyPerformanceClients />} />
            <Route path="my-performance/referral-code" element={<MyPerformanceReferralCode />} />
            <Route path="my-performance/short-link" element={<MyPerformanceShortLink />} />
          </Routes>
        </Suspense>
      </Box>
    </Stack>
  )
}

export default AffiliatePortal
