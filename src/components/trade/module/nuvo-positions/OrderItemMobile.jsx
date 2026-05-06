import { Stack, Typography } from '@mui/material'

import RebateFeeInfo from './RebateFeeInfo'

import NudexTips from '@/components/basc-components/NudexTips'
import NudexCopy from '@/components/basc-components/NudexCopy'

export default function OrderItemMobile({
  label,
  value,
  color,
  right,
  copy,
  couponsName,
  couponsId,
}) {
  return (
    <Stack direction="column" alignItems={right ? 'flex-end' : 'flex-start'}>
      <Typography
        sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
        variant="body1"
        fontSize={12}
        color={color}
      >
        {value}
        {!!couponsId && (
          <NudexTips
            minWidth={'80vw'}
            content={<RebateFeeInfo couponsName={couponsName} couponsId={couponsId} />}
          />
        )}
        {!!copy && <NudexCopy text={copy} sx={{ p: 0 }} />}
      </Typography>
      <Typography variant="body1" fontSize={12} color="secondary">
        {label}
      </Typography>
    </Stack>
  )
}
