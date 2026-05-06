import { useTranslation } from 'react-i18next'
import { Box } from '@mui/material'

import Title from '../title'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import NuvoPositions from '@/components/trade/module/nuvo-positions'

export default function Order() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  return (
    <Box sx={{ paddingTop: isMobile ? 0 : '32px' }}>
      {!isMobile && <Title title={t('menu.orders')} className="d-order-title" />}
      <NuvoPositions type="dashboard" />
    </Box>
  )
}
