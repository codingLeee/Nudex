import './style.scss'
import { useState } from 'react'
import { Typography, Menu, MenuItem, Stack, IconButton } from '@mui/material'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import BtnGroup from '../BtnGroup'

import TokenLogo from '@/components/public/tokenLogo'
import NudexPair from '@/components/basc-components/NudexPair'
import NudexTips from '@/components/basc-components/NudexTips'
import useUserStore from '@/models/useUserStore'
import useAssets from '@/hooks/useAssets'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

const AssetItem = ({ label, value, color, right, tips }) => {
  const { t } = useTranslation()
  return (
    <Stack direction="column" alignItems={right ? 'flex-end' : 'flex-start'}>
      <Typography variant="body1" fontSize={12} color={color}>
        {value}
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

const Action = ({ asset }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const initAssets = useUserStore((state) => state.initAssets)
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }
  return (
    <>
      <IconButton onClick={handleClick} sx={{ mr: -1 }}>
        <MoreHorizIcon color={open ? 'primary' : 'inherit'} />
      </IconButton>
      <Menu open={open} onClose={handleClose} anchorEl={anchorEl}>
        <MenuItem
          onClick={() => {
            handleClose()
            navigate(
              `/dashboard/deposit?tokenType=${asset.tokenType}&tokenSymbol=${asset.tokenOriginal}`,
            )
          }}
        >
          <Typography variant="body1" color="primary">
            {t('public.deposit')}
          </Typography>
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose()
            navigate(
              `/dashboard/withdraw?tokenType=${asset.tokenType}&tokenSymbol=${asset.tokenOriginal}`,
            )
          }}
        >
          <Typography variant="body1" color="primary">
            {t('public.withdraw')}
          </Typography>
        </MenuItem>
        <MenuItem>
          <BtnGroup
            tokenSymbol={asset.tokenOriginal}
            item={asset}
            refreshAuth={() => {
              initAssets()
            }}
          />
        </MenuItem>
      </Menu>
    </>
  )
}

const Asset = ({ asset, showActiveBorder }) => {
  const { t } = useTranslation()
  return (
    <Stack
      direction="column"
      gap={1}
      className="scroll-show"
      sx={{
        p: '16px 16px',
        borderBottom: '1px solid #262626',
        background: showActiveBorder
          ? 'linear-gradient(89.95deg, rgba(0, 188, 252, 0.25) 0.04%, rgba(255, 0, 255, 0.25) 99.96%)'
          : 'transparent',
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" gap={1}>
          <TokenLogo pairId={`${asset.tokenOriginal}/${baseTokenOriginal}`} type="small" />
          <NudexPair pairId={`${asset.tokenOriginal}/${baseTokenOriginal}`} hideTokenB />
        </Stack>
        <Action asset={asset} />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <AssetItem label={t('trade.quantity')} value={asset.formatted.amount} />
        <AssetItem label={t('table.equity')} value={asset.usd.amount} right />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <AssetItem label={t('table.inUse')} value={asset.formatted.frozenOut} />
        <AssetItem
          label={t('public.available')}
          value={asset.formatted.amountCanUse}
          usdValue={asset.usd.amountCanUse}
          right
          tips
        />
      </Stack>
    </Stack>
  )
}

export default function TradableAssetsMobile({ activeBorderIndex = [] }) {
  const { assets } = useAssets()

  return (
    <Stack direction="column" gap={0}>
      {assets.map((asset, idx) => (
        <Asset
          key={asset.tokenOriginal}
          asset={asset}
          showActiveBorder={activeBorderIndex.includes(idx)}
        />
      ))}
    </Stack>
  )
}
