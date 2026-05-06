import { Typography, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'

import NudexCopy from '@/components/basc-components/NudexCopy'

export default function RebateFeeInfo({ couponsName, couponsId }) {
  const { t } = useTranslation()

  return (
    <Stack direction={'column'} spacing={2}>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Typography color="text.secondary">{t('coupons.couponsName')}</Typography>
        <Typography>{couponsName || '-'}</Typography>
      </Stack>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Typography color="text.secondary">{t('coupons.couponsId')}</Typography>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Typography>{couponsId || '-'}</Typography>
          {couponsId && <NudexCopy text={couponsId} size="small" />}
        </Stack>
      </Stack>
    </Stack>
  )
}
