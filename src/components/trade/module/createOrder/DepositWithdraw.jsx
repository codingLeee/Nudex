import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import DepositDialog from '@/components/trade/components/depositDialog'
import WithdrawDialog from '@/components/trade/components/withdrawDialog'
import { nuvoLogin } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin'

export const DepositWithdraw = () => {
  const { t } = useTranslation()
  const [showDeposit, setShowDeposit] = useState(false)
  const [showWithdraw, setShowWithdraw] = useState(false)
  const isLogin = useIsLogin()

  const withdraw = async () => {
    if (!isLogin) return nuvoLogin()
    setShowWithdraw(true)
  }
  const deposit = () => {
    if (!isLogin) return nuvoLogin()
    setShowDeposit(true)
  }

  return (
    <div className="deposit-withdraw">
      <div className="button color" onClick={deposit}>
        <span>{t('public.deposit')}</span>
      </div>
      <div className="button color" onClick={withdraw}>
        <span>{t('public.withdraw')}</span>
      </div>
      <DepositDialog show={showDeposit} onClose={() => setShowDeposit(false)} />
      <WithdrawDialog show={showWithdraw} onClose={() => setShowWithdraw(false)} />
    </div>
  )
}
