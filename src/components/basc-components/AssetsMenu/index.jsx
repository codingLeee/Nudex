import { Button, MenuItem, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

import NudexMenu from '@/components/basc-components/NudexMenu'
import TokenizeIcon from '@/assets/img/header/ic_tokenize.svg'
import DownloadIcon from '@/assets/img/header/download.svg'
import UploadIcon from '@/assets/img/header/upload.svg'
import OrderIcon from '@/assets/img/header/list_alt.svg'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import { useUserStore } from '@/models/useUserStore'

const AssetsMenu = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const userAssets = useUserStore((state) => state.userAssets)
  const initUserAssets = useUserStore((state) => state.initUserAssets)

  useEffect(() => {
    initUserAssets()
  }, [])

  return (
    <div className="mx-4">
      <NudexMenu
        label={t('public.assets')}
        listDisplay={
          <div>
            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/overview')
              }}
            >
              <div>
                <div className="text-[12px] text-[rgba(255,255,255,0.6)]">
                  {t('public.totalAssets')}
                </div>
                <Typography fontSize={28} fontWeight={600} color="primary">
                  ${formatPrecisionUI(userAssets.totalAsset, 0)}
                </Typography>
              </div>
            </MenuItem>
            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/deposit')
              }}
            >
              <DownloadIcon className="mr-1" />
              <div>{t('public.depositCryptoTokens')}</div>
            </MenuItem>
            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/deposit/?tokenType=INSCRIPTION')
              }}
            >
              <TokenizeIcon className="mr-1" />
              <div>{t('public.depositInscription')}</div>
            </MenuItem>

            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/withdraw')
              }}
            >
              <UploadIcon className="mr-1" />
              <div> {t('public.withdraw')}</div>
            </MenuItem>
            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/orders')
              }}
            >
              <OrderIcon className="mr-1" />
              <div> {t('public.order')}</div>
            </MenuItem>
            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/trade/')
              }}
            >
              <Button variant="contained" fullWidth>
                {t('public.tradeToken')}
              </Button>
            </MenuItem>
          </div>
        }
      />
    </div>
  )
}
export default AssetsMenu
