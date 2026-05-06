import { Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

export default function Tips({ tabIdx }) {
  const { t } = useTranslation()

  return (
    <Stack
      gap={{ xs: 1, md: 2 }}
      sx={{
        width: { xs: '100%', md: 'calc(100% - 80px)' },
        marginX: { xs: 0, md: 5 },
        color: '#B613E7',
        padding: { xs: 1.6, md: 3 },
        background: 'rgba(255, 206, 72, 0.04)',
        borderRadius: '10px',
        marginBottom: { xs: 3, md: 5 },
      }}
    >
      <Typography color="warning" fontWeight={700} fontSize={{ xs: 16, md: 20 }}>
        {t('toast.tips')}
      </Typography>
      <Typography color="warning" fontSize={{ xs: 12, md: 14 }}>
        {tabIdx === 0 ? t('withdraw.tokenDepositTip') : t('withdraw.inscriptionDepositTip')}
      </Typography>
    </Stack>
  )
}
