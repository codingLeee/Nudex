import { useMemo } from 'react'
import { Avatar, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import useUserStore from '@/models/useUserStore'

export default function SecurityLevelCard() {
  const { t } = useTranslation()
  const securityLevel = useUserStore((state) => state.securityLevel)
  const securityLevelColor = useMemo(() => {
    if (securityLevel === 'Low') return '#F44C62'
    if (securityLevel === 'Medium') return '#FFCE4B'
    if (securityLevel === 'High') return '#14C78B'
  }, [securityLevel])

  const securityLevelText = useMemo(() => {
    if (securityLevel === 'Low') return t('dashboard.lowSecurity')
    if (securityLevel === 'Medium') return t('dashboard.mediumSecurity')
    if (securityLevel === 'High') return t('dashboard.highSecurity')
  }, [securityLevel, t])

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      gap={0.25}
      sx={{
        width: 280,
        height: 98,
        backgroundColor: '#1F1F1F',
        borderRadius: '12px',
      }}
      direction={'column'}
    >
      <Avatar sx={{ backgroundColor: securityLevelColor, fontSize: 20, fontWeight: 700 }}>
        {securityLevel.charAt(0)}
      </Avatar>
      <Typography
        sx={{
          color: securityLevelColor,
        }}
      >
        {securityLevelText}
      </Typography>
    </Stack>
  )
}
