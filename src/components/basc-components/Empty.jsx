import { useTranslation } from 'react-i18next'
import { Stack, Typography } from '@mui/material'

import Icon from '@/components/public/icon'

export default function Empty(props) {
  const { t } = useTranslation()
  const { className = '', sx, children } = props
  return (
    <Stack
      gap={1}
      direction="column"
      alignItems="center"
      className={`${className}`}
      sx={{ py: 5, ...sx }}
    >
      <Icon name="Empty" width={24} height={24} />
      <Typography variant="body1" color="text.secondary">
        {children ? children : t('public.noData')}
      </Typography>
    </Stack>
  )
}
