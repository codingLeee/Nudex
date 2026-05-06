import { useMemo, useCallback, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@mui/material'

import Table from '../table'
import BtnGroup from '../BtnGroup'

import TradableAssetsMobile from './TradableAssetsMobile'

import Empty from '@/components/basc-components/Empty'
import './style.scss'
import TokenLogo from '@/components/public/tokenLogo'
import NudexPair from '@/components/basc-components/NudexPair'
import useUserStore from '@/models/useUserStore'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useAssets from '@/hooks/useAssets'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function TradableAssets() {
  const tableContainerRef = useRef(null)
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const { assets } = useAssets()
  const navigate = useNavigate()
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const location = useLocation()

  const activeTokens = useMemo(() => {
    const { tokenSymbols } = location.state || {}
    return tokenSymbols ? tokenSymbols : []
  }, [location])

  useEffect(() => {
    const handleBeforeUnload = () => {
      navigate(location.pathname, { replace: true, state: null })
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  const refreshAuth = useCallback(() => {
    initDexAssets()
  }, [initDexAssets])

  const renderList = useMemo(() => {
    const list = [
      {
        name: t('public.tokens'),
        sort: true,
        key: 'tokenSymbol',
        render: (item) => (
          <td key={item.tokenOriginal}>
            <div className="flex justify-start items-center gap-2">
              <TokenLogo pairId={`${item.tokenOriginal}/${baseTokenOriginal}`} type="middle" />
              <NudexPair pairId={`${item.tokenOriginal}/${baseTokenOriginal}`} hideTokenB />
            </div>
          </td>
        ),
      },
      {
        name: t('table.amount'),
        sort: true,
        key: 'amount',
        render: (item, key) => <td key={key}>{item.formatted.amount}</td>,
      },
      {
        name: t('table.equity'),
        sort: true,
        key: 'equity',
        render: (item, key) => <td key={key}>{item.usd.amount}</td>,
      },
      {
        name: t('table.inUse'),
        sort: true,
        key: 'frozenOut',
        render: (item, key) => <td key={key}>{item.formatted.frozenOut}</td>,
      },
      {
        name: t('public.available'),
        sort: true,
        key: 'amountCanUse',
        render: (item, key) => <td key={key}>{item.formatted.amountCanUse}</td>,
      },
      {
        name: '',
        key: 'tradeCount',
        render: (item, key) => (
          <td key={key}>
            <div className="flex justify-end gap-4">
              <Button
                variant="outlined"
                size="small"
                onClick={(e) => {
                  e.stopPropagation()
                  if (item.tokenType == 'TOKEN') {
                    navigate('/dashboard/deposit')
                  } else {
                    navigate(
                      `/dashboard/deposit?tokenType=${item.tokenType}&tokenSymbol=${item.tokenOriginal}`,
                    )
                  }
                }}
              >
                {t('public.deposit')}
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(
                    `/dashboard/withdraw?tokenType=${item.tokenType}&tokenSymbol=${item.tokenOriginal}`,
                  )
                }}
              >
                {t('public.withdraw')}
              </Button>
              <BtnGroup
                tokenSymbol={item.tokenOriginal}
                item={item}
                refreshAuth={() => refreshAuth(item.tokenOriginal)}
              />
            </div>
          </td>
        ),
      },
    ]
    return list
  }, [navigate, refreshAuth, t])

  // 滚动到当前激活的行
  const scrollToActiveRow = useCallback(() => {
    const activeElement = document.querySelector('.scroll-show')
    if (!activeElement) return null
    const rect = activeElement.getBoundingClientRect()
    const distanceFromTop = rect.top + window.pageYOffset
    window.scrollTo({ top: distanceFromTop - 40, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    requestAnimationFrame(() => {
      scrollToActiveRow()
    })
  }, [activeTokens])

  const activeBorderIndex = useMemo(() => {
    if (!activeTokens || activeTokens.length == 0) return
    const resultIndexes = assets.reduce((t, obj, index) => {
      if (activeTokens.includes(obj.tokenSymbolOriginal)) {
        t.push(index)
      }
      return t
    }, [])
    return resultIndexes
  }, [activeTokens, assets])

  return (
    <div className={`d-tableview overview-table`} ref={tableContainerRef}>
      {assets.length > 0 ? (
        isMobile ? (
          <TradableAssetsMobile activeBorderIndex={activeBorderIndex} />
        ) : (
          <Table
            dataList={assets}
            isPadding={false}
            tableList={renderList}
            isClick={true}
            activeBorderIndex={activeBorderIndex}
          />
        )
      ) : (
        <Empty className="overview-empty" />
      )}
    </div>
  )
}
