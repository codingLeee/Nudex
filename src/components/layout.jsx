// layout
import React, { useCallback, useEffect, useMemo } from 'react'
import { makeStyles } from '@mui/styles'
import localforage from 'localforage'
import { useLocation } from 'react-router-dom'
import ReactGA from 'react-ga4'
import { useTranslation } from 'react-i18next'

import styles from './layout.style'
import HeaderRC from './public/header'
import BindReferral from './public/BindReferral'
import Upgrade from './public/upgrade'
import FooterRC from './public/footer'

import realtimePrivate from '@/components/trade/services/ws.realtimePrivate'
import NudexLoading from '@/components/basc-components/NudexLoading'
import useGlobalLoading from '@/hooks/useGlobalLoading'
import { localstorageKeys } from '@/interfaces/localstorageKeys'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { useLogout } from '@/hooks/useLogout'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useUserStore from '@/models/useUserStore'
import useNotificationStore from '@/models/useNotificationStore'
import useToast from '@/hooks/useToast'

const s = styles
const useStyles = makeStyles(s)

function LayoutRC(props) {
  const referralInfo = useUserStore((state) => state.referralInfo)
  const isLogin = useIsLogin()
  const { globalLoading } = useGlobalLoading()
  const classes = useStyles()
  const location = useLocation()
  const { logout } = useLogout()
  const isUpgrading = import.meta.env.VITE_UPGRADING
  const { isMobile } = useEnvironmentDetection()
  const initNotification = useNotificationStore((state) => state.initNotification)
  const toast = useToast()
  const { t } = useTranslation()

  const handleUnauthorized = async () => {
    toast.error(t('error:401'))
    setTimeout(() => {
      logout()
    }, 2000)
  }

  const genAccessInfo = useCallback(async () => {
    const token = await localforage.getItem(localstorageKeys.AccessToken_Nudex)
    return {
      token,
      topics: ['login'],
    }
  }, [])

  useEffect(() => {
    if (isLogin) {
      realtimePrivate.login(genAccessInfo)
    } else {
      realtimePrivate.logout()
    }
  }, [isLogin])

  // dashboard页最小宽度使用1024px
  const isDashboard = location.pathname.indexOf('dashboard') >= 0
  const isTrade = location.pathname.indexOf('trade') >= 0

  // ai页面无footer
  const isAi = location.pathname.indexOf('ai') >= 0

  const minHeight = useMemo(
    () => (isTrade ? 'calc(100vh - 94px)' : isAi ? 'calc(100vh - 64px)' : 'calc(100vh - 284px)'),
    [isTrade, isAi],
  )

  useEffect(() => {
    window.addEventListener('unauthorized', handleUnauthorized)
    return () => {
      window.removeEventListener('unauthorized', handleUnauthorized)
    }
  }, [])

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: location.pathname })
  }, [location])

  useEffect(() => {
    if (referralInfo) {
      initNotification()
    }
  }, [referralInfo])

  return (
    <div className={isDashboard ? classes.box1 : classes.box} style={props.style || {}}>
      <HeaderRC />
      {isUpgrading === 'true' && <Upgrade />}
      <div
        style={{
          minHeight,
          position: 'relative',
          marginTop: isMobile && isUpgrading !== 'true' ? 64 : 0,
        }}
      >
        {props.children}
      </div>
      <BindReferral />
      {!isAi && <FooterRC />}
      <NudexLoading loading={globalLoading} />
    </div>
  )
}
export default React.memo(LayoutRC)
