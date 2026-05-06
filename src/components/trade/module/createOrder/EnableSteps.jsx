import { useMemo } from 'react'
import { Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { LoadingButton } from '@mui/lab'
import { useNavigate } from 'react-router-dom'

import { useUserStore } from '@/models/useUserStore'
import { nuvoLogin } from '@/utils/nuvo'
import { NudexStep, Step, StepTitle, StepContent } from '@/components/basc-components/NudexStep'
import usePairStore from '@/models/usePairStore'
import useAuthPendingStore from '@/models/useAuthPendingStore'
import useIsLogin from '@/hooks/nudex/useIslogin'

export default function EnableSteps({
  isDesposited,
  isDisableAuth,
  currentToken,
  isSell,
  onEnable,
}) {
  const { t } = useTranslation()
  const isLogin = useIsLogin()
  const pair = usePairStore((state) => state.pair)
  const authPending = useAuthPendingStore((state) => state.authPending)
  const navigate = useNavigate()
  const depositList = useUserStore((state) => state.depositList)

  const step = useMemo(() => {
    if (!isDesposited) {
      return 1
    } else if (isDesposited && isDisableAuth) {
      return 2
    }
  }, [isDesposited, isDisableAuth])

  // 用于判断启用是否处于pending
  const authPendingInfo = useMemo(() => {
    const tokenOriginal = !isSell ? pair.tokenBOriginal : pair.tokenAOriginal
    return authPending.find((item) => item.tokenOriginal === tokenOriginal)
  }, [authPending, isSell, pair])

  return (
    <div className="mt-10">
      <NudexStep activeStep={step} showTick>
        <Step>
          <StepTitle className="text-[16px]">
            {t('trade.depositToken', {
              token: currentToken,
            })}
          </StepTitle>
          <StepContent className="mt-3 text-[rgba(255,255,255,0.4)] text-[12px] leading-5">
            <p className="mb-5">{t('trade.depositTokenTips')}</p>
            <Button
              variant="contained"
              className="w-full"
              onClick={(e) => {
                if (!isLogin) return nuvoLogin()
                e.stopPropagation()
                const tokenOriginal = !isSell ? pair.tokenBOriginal : pair.tokenAOriginal
                const list = depositList.find((item) => item.tokenSymbol === tokenOriginal)
                if (list.tokenType == 'TOKEN') {
                  navigate('/dashboard/deposit')
                } else {
                  navigate(
                    `/dashboard/deposit?tokenType=INSCRIPTION&tokenSymbol=${pair.tokenAOriginal}`,
                  )
                }
              }}
            >
              {t('trade.depositToken', {
                token: currentToken,
              })}
            </Button>
          </StepContent>
        </Step>
        <Step>
          <StepTitle className="text-[16px]" id={step == 1 ? 'trade-enable' : ''}>
            {t('deposit.enableSingleToken', {
              token: currentToken,
            })}
            &nbsp;
            {currentToken}
          </StepTitle>
          <StepContent className="mt-3 text-[rgba(255,255,255,0.4)] text-[12px] leading-5">
            <p className="mb-5">{t('trade.enableTokenTips')}</p>
            {authPendingInfo ? (
              <LoadingButton
                className="w-full flex justify-center items-center"
                variant="contained"
                loading
                loadingPosition="center"
              >
                {t('trade.enableProgress')}
              </LoadingButton>
            ) : (
              <Button
                id={step == 2 ? 'trade-enable' : ''}
                variant="contained"
                className="w-full"
                onClick={onEnable}
              >
                {t('deposit.enableSingleToken')}
                &nbsp;
                <span>{currentToken}</span>
              </Button>
            )}
          </StepContent>
        </Step>
      </NudexStep>
    </div>
  )
}
