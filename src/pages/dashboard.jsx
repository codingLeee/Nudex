import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import '@/assets/style/index.scss'
import { Box, Stack } from '@mui/material'

import DashboardMenu from '@/components/dashboard/components/menu'
import DashboardMenuH5 from '@/components/dashboard/components/menu/menuH5'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import Fallback from '@/components/fallback'

const Overview = lazy(() => import('@/components/dashboard/components/overviews'))
const Order = lazy(() => import('@/components/dashboard/components/order'))
const WithDraw = lazy(() => import('@/components/dashboard/components/withdraw'))
const Deposit = lazy(() => import('@/components/dashboard/components/deposit'))
const TradingFee = lazy(() => import('@/components/dashboard/components/trading'))
const Security = lazy(() => import('@/components/dashboard/components/security'))
const Coupons = lazy(() => import('@/components/dashboard/components/coupons'))

function DashboardPage() {
  const { isMobile } = useEnvironmentDetection()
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
          minWidth: 0,
        }}
      >
        <Suspense fallback={<Fallback />}>
          <Routes>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="orders" element={<Order />} />
            <Route path="withdraw" element={<WithDraw />} />
            <Route path="deposit" element={<Deposit />} />
            <Route path="coupons" element={<Coupons />} />
            <Route path="tradingfee" element={<TradingFee />} />
            <Route path="security" element={<Security />} />
          </Routes>
        </Suspense>
      </Box>
    </Stack>
  )
}

export default DashboardPage
