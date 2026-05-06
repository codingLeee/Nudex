import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useUserStore from '../../models/useUserStore'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import InviteEarn from '@/components/new-referral/InviteEarn'
import AboutEvent from '@/components/new-referral/AboutEvent'
import Leaderboard from '@/components/new-referral/leaderboard'
import FAQ from '@/components/new-referral/FAQ'

import './referral.scss'

const Referral = () => {
  const referralInfo = useUserStore((state) => state.referralInfo)
  const getMyInvitation = useUserStore((state) => state.getMyInvitation)
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()

  return (
    <div className={cs('new-referral', isMobile && 'mobile')}>
      <img className="bg-referral" src="/img/new-referral/bg.png" alt="" />
      <main>
        <InviteEarn />
        <AboutEvent />
        <Leaderboard />
        <FAQ />
      </main>
    </div>
  )
}

export default Referral
