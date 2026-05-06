import React from 'react'
import { Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import TokenLogo from '@/components/public/tokenLogo'
import NudexPair from '@/components/basc-components/NudexPair'
import useAssets from '@/hooks/useAssets'
import NudexTips from '@/components/basc-components/NudexTips'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

const AssetItem = ({ label, value, usdValue, color, right, tips }) => {
  const { t } = useTranslation()
  return (
    <Stack direction="column" alignItems={right ? 'flex-end' : 'flex-start'}>
      <Typography variant="body1" fontSize={12} color={color}>
        {value}
      </Typography>
      <Typography variant="body1" fontSize={12} color="secondary">
        ≈{usdValue}
      </Typography>
      <Stack direction="row" alignItems="center" gap={0.5} sx={{ color: 'secondary' }}>
        <Typography variant="body1" fontSize={12} color="secondary" sx={{ display: 'flex' }}>
          {label}
          {tips && (
            <NudexTips
              content={
                <div>
                  <div>{t('trade.availableTip1')}</div>
                  <div>{t('trade.availableTip2')}</div>
                  <div>{t('trade.availableTip3')}</div>
                </div>
              }
            />
          )}
        </Typography>
      </Stack>
    </Stack>
  )
}

const Asset = ({ asset }) => {
  const { t } = useTranslation()
  return (
    <Stack direction="column" gap={1} sx={{ p: 2, borderBottom: '1px solid #262626' }}>
      <Stack direction="row" alignItems="center" gap={1}>
        <TokenLogo pairId={`${asset.tokenOriginal}/${baseTokenOriginal}`} type="small" />
        <NudexPair pairId={`${asset.tokenOriginal}/${baseTokenOriginal}`} hideTokenB />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <AssetItem
          label={t('trade.quantity')}
          value={asset.formatted.amount}
          usdValue={asset.usd.amount}
        />
        <AssetItem
          label={t('table.inUse')}
          value={asset.formatted.frozenOut}
          usdValue={asset.usd.frozenOut}
          right
        />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <AssetItem
          label={t('public.available')}
          value={asset.formatted.amountCanUse}
          usdValue={asset.usd.amountCanUse}
          tips
        />
      </Stack>
    </Stack>
  )
}

function PositionsTableMobile({ currentOnly }) {
  const { assets } = useAssets({ currentOnly })

  return (
    <Stack direction="column" gap={0}>
      {assets.map((asset) => (
        <Asset key={asset.tokenOriginal} asset={asset} />
      ))}
    </Stack>
  )
}
export default React.memo(PositionsTableMobile)
