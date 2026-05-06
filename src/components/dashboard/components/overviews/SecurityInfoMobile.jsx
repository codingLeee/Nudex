import { Stack, Typography, Link } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useMemo } from 'react'
import dayjs from 'dayjs'

import useUserStore from '@/models/useUserStore'

export default function SecurityInfoMobile() {
  const { t } = useTranslation()
  const userInfo = useUserStore((state) => state.userInfo)
  const securityInfo = useUserStore((state) => state.securityInfo)
  const securityLevel = useUserStore((state) => state.securityLevel)
  const securityLevelColor = useMemo(() => {
    if (securityLevel === 'Low') return '#F44C62'
    if (securityLevel === 'Medium') return '#FFCE4B'
    if (securityLevel === 'High') return '#14C78B'
  }, [securityLevel])

  return (
    <Stack direction="column" gap={2} py={2}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="body1" color="secondary">
          {t('menu.security')}
        </Typography>
        <Typography variant="body1" color={securityLevelColor}>
          {securityLevel}
        </Typography>
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="body1" color="secondary">
          {t('security.email')}
        </Typography>
        {securityInfo?.email ? (
          <Typography variant="body1">{securityInfo?.email}</Typography>
        ) : (
          <Link underline="none" href="/dashboard/security">
            {t('security.set')}
          </Link>
        )}
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="body1" color="secondary">
          {t('security.phoneNumber')}
        </Typography>
        {securityInfo?.mobile ? (
          <Typography variant="body1">{securityInfo?.mobile}</Typography>
        ) : (
          <Link underline="none" href="/dashboard/security">
            {t('security.set')}
          </Link>
        )}
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="body1" color="secondary">
          {t('security.join')}
        </Typography>
        <Typography variant="body1">
          {dayjs(Number(userInfo?.registrationTime)).format('YYYY-MM-DD HH:mm')}
        </Typography>
      </Stack>
    </Stack>
  )
}
