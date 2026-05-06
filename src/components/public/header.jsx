import React, { forwardRef, useEffect, useState } from 'react'
import { Button, Stack, Drawer } from '@mui/material'
import { makeStyles } from '@mui/styles'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { useAccount } from 'wagmi'
import MenuIcon from '@mui/icons-material/Menu'

import NudexLogo from './NudexLogo'
import styles from './header.style'
import './header.scss'
import ConnectGuide from './ConnectGuide'
import ConnectButton from './ConnectButton'
import HeaderMobile from './HeaderMobile'
import MenuList from './MenuList'

import useUserStore from '@/models/useUserStore'
import usePairStore from '@/models/usePairStore'
import LevelOneNavList from '@/components/header/components/LevelOneNavList'
import Icon from '@/components/public/icon'
import { nuvoLogin } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin'
import AccountMenu from '@/components/basc-components/AccountMenu'
import AssetsMenu from '@/components/basc-components/AssetsMenu'
import SwitchLanguage from '@/components/basc-components/SwitchLanguage'
import Notification from '@/components/basc-components/Notification'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import AssetsMenuPopover from '@/components/basc-components/AssetsMenuPopover'

const useStyles = makeStyles(styles)

const FAUCET_ENABLED = import.meta.env.VITE_FAUCET_ENABLED === 'true'

function HeaderRC() {
  const navigate = useNavigate()
  const isLogin = useIsLogin()
  const { t } = useTranslation()
  const classes = useStyles()
  const { address } = useAccount()
  const initUserInfo = useUserStore((state) => state.initUserInfo)
  const initFeeList = useUserStore((state) => state.initFeeList)
  const initDepositList = useUserStore((state) => state.initDepositList)
  const initAllTokenList = useUserStore((state) => state.initAllTokenList)
  const initPairList = usePairStore((state) => state.initPairList)
  const initOwnedTokens = useUserStore((state) => state.initOwnedTokens)
  const initSecurityInfo = useUserStore((state) => state.initSecurityInfo)
  const initReferral = useUserStore((state) => state.initReferral)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const initUserAssets = useUserStore((state) => state.initUserAssets)
  const deposit = () => {
    if (!isLogin) return nuvoLogin()
    navigate('/dashboard/deposit')
  }

  useEffect(() => {
    initFeeList()
    initDepositList()
    initAllTokenList().then(() => {
      initPairList()
    })
  }, [])

  useEffect(() => {
    if (isLogin) {
      initUserInfo()
      initSecurityInfo()
      initDexAssets()
      initUserAssets()
      initOwnedTokens(address)
      initReferral()
    }
  }, [isLogin])

  const { isMobile, deviceSizeTypes } = useEnvironmentDetection()

  const [open, setOpen] = useState(false)
  if (isMobile || deviceSizeTypes.mobile) return <HeaderMobile />

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      sx={{
        position: 'relative',
        height: 64,
        borderBottom: '1px solid #262626',
        px: 5,
        zIndex: 8,
      }}
    >
      <Stack className={classes.menu} alignItems={'center'} direction={'row'}>
        <Link to="/">
          <NudexLogo />
        </Link>
        {(deviceSizeTypes.large || deviceSizeTypes.midle) && (
          <ul>
            <LevelOneNavList />
            {deviceSizeTypes.large && FAUCET_ENABLED && (
              <Button
                id="trade-getTestTokens"
                variant="contained"
                startIcon={<Icon name="Faucet" width={20} />}
                onClick={() => {
                  navigate('/faucet')
                }}
                sx={{ width: 112 }}
              >
                {t('public.faucet')}
              </Button>
            )}
          </ul>
        )}
      </Stack>

      <Stack direction="row" spacing={2} alignItems="center" wrap="nowrap">
        <Notification />
        {deviceSizeTypes.large && <SwitchLanguage />}
        {(deviceSizeTypes.large || deviceSizeTypes.midle) && (
          <Button onClick={deposit} variant="contained" id="trade-deposit">
            {t('public.deposit')}
          </Button>
        )}

        {isLogin ? (
          <>
            <AssetsMenu />
            <AccountMenu />
            <AssetsMenuPopover />
          </>
        ) : (
          <>
            <ConnectButton />
            <ConnectGuide />
          </>
        )}
        {(deviceSizeTypes.midle || deviceSizeTypes.paid || deviceSizeTypes.mobile) && (
          <MenuIcon onClick={() => setOpen(true)} />
        )}
        <Drawer open={open} onClose={() => setOpen(false)} anchor={'right'}>
          <MenuList setShowOrCloseMenu={() => setOpen(false)} />
        </Drawer>
      </Stack>
    </Stack>
  )
}
export default React.memo(forwardRef(HeaderRC))
