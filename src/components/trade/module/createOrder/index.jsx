import { useState, useEffect, useMemo } from 'react'
import { Tab, Typography, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'

import GridTypeTabs from '../../components/grid/GridTypeTabs'
import OrderTypeTabs from '../../components/spot/OrderTypeTabs'

import EnableSteps from './EnableSteps'
import TradeGuide from './TradeGuide'
import CreateGridOrder from './CreateGridOrder'
import CreateSpotOrder from './CreateSpotOrder'

import NudexTabs from '@/components/basc-components/NudexTabs'
import { nuvoLogin } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { useUserStore } from '@/models/useUserStore'
import AuthConfirmTypeDialog from '@/components/dashboard/components/authConfirmTypeDialog'
import AuthDisableDialog from '@/components/dashboard/components/authDisableDialog'
import usePairStore from '@/models/usePairStore'
import AuthOperateDialog from '@/components/dashboard/components/authOperateDialog'
import InsufficientBalanceDialog from '@/components/trade/components/insufficientBalanceDialog'
import { AuthType } from '@/components/dashboard/components/authOperateDialog/enum'
import Icon from '@/components/public/icon'
import useAvailableAmount from '@/hooks/useAvailableAmount'
import useCurrentTokenStatus from '@/hooks/useCurrentTokenStatus'

export default function CreateOrder({ defaultTradeMode = 'spot', defaultOrderType = 'buy' }) {
  const isGridTradeEnabled = import.meta.env.VITE_GRID_TRADE_ENABLED === 'true'
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const termsAgreed = useUserStore((state) => state.termsAgreed)
  const pair = usePairStore((state) => state.pair)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const [tradeMode, setTradeMode] = useState(defaultTradeMode)
  const [orderType, setOrderType] = useState(defaultOrderType)
  const isLogin = useIsLogin()
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [showAuthSureDialog, setShowAuthSureDialog] = useState(false)
  const [showAuthorizeConfirm, setShowAuthorizeConfirm] = useState(false)
  const [authOperateType, setAuthOperateType] = useState(AuthType.ENABLED)
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false)
  const isSell = useMemo(() => tradeMode === 'spot' && orderType === 'sell', [orderType, tradeMode])
  const {
    dexAssetTokenA,
    dexAssetTokenB,
    amountAuthorizedTokenA,
    amountAuthorizedTokenB,
    loading: authLoading,
  } = useAvailableAmount()
  const { isDesposited, isAuthorized } = useCurrentTokenStatus(isSell)

  // 当前token
  const currentToken = useMemo(() => {
    return !isSell ? pair.tokenB : pair.tokenA
  }, [isSell, pair])

  const confirmOperateAuth = () => {
    setShowAuthorizeConfirm(false)
    setAuthOperateType(AuthType.ENABLED)
    setShowAuthDialog(true)
  }

  useEffect(() => {
    const mode = searchParams.get('mode')
    if (mode) {
      setTradeMode(mode)
    }
  }, [searchParams])

  return (
    <div className="view-create-order">
      {termsAgreed && <TradeGuide isDesposited={isDesposited} isDisableAuth={!isAuthorized} />}

      <NudexTabs value={tradeMode} onChange={(_, value) => setTradeMode(value)}>
        <Tab value="spot" label={t('trade.spot')} />
        {isGridTradeEnabled && <Tab value="grid" label={t('trade.grid')} />}
        <Tab
          value="margin"
          label={
            <Stack direction="row" alignItems="flex-end" gap={0.5}>
              {t('trade.margin')}
              <Typography fontSize={12} color="secondary" fontStyle="italic">
                -{t('trade.coming')}
              </Typography>
            </Stack>
          }
          disabled
        />
      </NudexTabs>

      {tradeMode === 'spot' && <OrderTypeTabs orderType={orderType} setOrderType={setOrderType} />}
      {tradeMode === 'grid' && <GridTypeTabs />}
      {authLoading ? (
        <Stack alignItems="center" justifyContent="center" mt={25}>
          <Icon name="ToastLoading" className="tradeLoading" />
        </Stack>
      ) : (
        <>
          {!isDesposited || !isAuthorized ? (
            <EnableSteps
              isDesposited={isDesposited}
              isDisableAuth={!isAuthorized}
              currentToken={currentToken}
              isSell={isSell}
              onEnable={() => {
                setAuthOperateType(AuthType.ENABLED)
                setShowAuthDialog(true)
              }}
            />
          ) : tradeMode === 'spot' ? (
            <CreateSpotOrder
              orderType={orderType}
              onInsufficient={() => setShowInsufficientDialog(true)}
              onEditAvailableAmount={() => setShowAuthSureDialog(true)}
            />
          ) : (
            <CreateGridOrder
              onInsufficient={() => setShowInsufficientDialog(true)}
              onEditAvailableAmount={() => setShowAuthSureDialog(true)}
            />
          )}
        </>
      )}

      <AuthConfirmTypeDialog
        show={showAuthSureDialog}
        onClose={() => setShowAuthSureDialog(false)}
        currentToken={currentToken}
        frozenOut={isSell ? dexAssetTokenA?.frozenOut : dexAssetTokenB?.frozenOut}
        isSell={isSell}
        pair={pair}
        enableAmount={isSell ? amountAuthorizedTokenA : amountAuthorizedTokenB}
        onClickDeactivate={() => {
          setShowAuthSureDialog(false)
          setAuthOperateType(AuthType.DISABLED)
          setShowAuthDialog(true)
        }}
        onClickModify={() => {
          setShowAuthSureDialog(false)
          setAuthOperateType(AuthType.MODIFY)
          setShowAuthDialog(true)
        }}
      />

      <AuthDisableDialog
        show={showAuthorizeConfirm}
        onClose={() => setShowAuthorizeConfirm(false)}
        onConfirm={confirmOperateAuth}
      />

      <AuthOperateDialog
        show={showAuthDialog}
        authType={authOperateType}
        onClose={() => setShowAuthDialog(false)}
        onOpen={() => setShowAuthDialog(true)}
        onSuccess={() => {
          initDexAssets()
        }}
        tokenOriginal={!isSell ? pair.tokenBOriginal : pair.tokenAOriginal}
      />

      <InsufficientBalanceDialog
        show={showInsufficientDialog}
        onClose={() => setShowInsufficientDialog(false)}
        onClickDeposit={() => {
          if (!isLogin) return nuvoLogin()
          navigate('/dashboard/deposit')
        }}
        onClickModify={() => {
          setAuthOperateType(AuthType.MODIFY)
          setShowInsufficientDialog(false)
          setShowAuthDialog(true)
        }}
      />
    </div>
  )
}
