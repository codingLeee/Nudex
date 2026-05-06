import { useTranslation } from 'react-i18next'
import cs from 'classnames'
import { useEffect } from 'react'

import useUserStore from '../models/useUserStore'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import InviteTopCard from '@/components/referral/InviteTopCard'
import MyInvation from '@/components/referral/MyInvation'
import Record from '@/components/referral/Record'
import ReferralRanking from '@/components/referral/ReferralRanking'

import './referral.scss'

const Referral = () => {
  const referralInfo = useUserStore((state) => state.referralInfo)
  const getMyInvitation = useUserStore((state) => state.getMyInvitation)
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()

  const urlParams = new URLSearchParams(window.location.search)
  const code = urlParams.get('code')
  const state = urlParams.get('state')

  if (code && state && window.opener) {
    window.opener.postMessage({ code, state }, window.location.origin)
    window.history.replaceState({}, document.title, location.pathname)
    setTimeout(() => window.close(), 100)
  }

  const renderSteps = (isMobile) => (
    <div className={isMobile ? 'mobile-steps' : 'invitation-steps'}>
      <div className="line"></div>
      <main>
        {['step1', 'step2', 'step2'].map((step, index) => (
          <div className="step" key={index}>
            <img src={`/img/referral/${step}.svg`} alt={step} />
            <div className={isMobile ? 'right' : ''}>
              <span>
                {t(
                  `referral:${index === 0 ? 'invite-friends' : index === 1 ? 'friend-trading' : 'get-rewards'}`,
                )}
              </span>
              <span className="sub">
                {t(
                  `referral:${index === 0 ? 'your-friend-uses' : index === 1 ? 'the-cumulative-transaction' : 'both-parties-receive'}`,
                )}
              </span>
            </div>
          </div>
        ))}
      </main>
    </div>
  )

  const rules = [
    '1-all-statistics',
    '2-once-a-friend',
    '3-invited-friends-will',
    '4-the-maximum-invitation',
    'first-level-referral',
    'second-level-referral',
    'third-level-referral',
    'fourth-level-referral',
    'fifth-level-referral-users',
    'sixth-level-referral-users',
    'detected-will-cancel',
    '5-users-cannot-invite',
    '6-due-to-market-conditions',
  ]

  useEffect(() => {
    if (referralInfo) {
      getMyInvitation()
    }
  }, [referralInfo])

  useEffect(() => {
    let time = Date.now()
    window.NuGA('PageView_Referral')
    const timer = setTimeout(() => {
      window.NuGA('PageStay_Referral')
    }, 5000)

    let send50 = false
    let send100 = false

    const scrollHandler = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const scrollPercentage = (scrolled / scrollHeight) * 100
      if (send50 === false && scrollPercentage >= 50) {
        window.NuGA('ScrollDepth_0.5_Referral')
        send50 = true
      }
      if (send100 === false && scrollPercentage >= 100) {
        window.NuGA('ScrollDepth_1_Referral')
        send100 = true
      }
    }

    window.addEventListener('scroll', scrollHandler)

    return () => {
      const sum = Date.now() - time
      if (sum > 2000) {
        window.NuGA('PageStay_Duration_Referral', {
          stayTime: sum,
        })
      }
      clearTimeout(timer)
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [])

  return (
    <div className={cs('referral', isMobile && 'mobile')}>
      <InviteTopCard />
      <MyInvation />
      <Record />
      <main>
        <div className="title" style={{ marginTop: isMobile ? 40 : 80 }}>
          {t('referral:referral-steps')}
        </div>
        {renderSteps(isMobile)}
        <ReferralRanking />
        <div className="title" style={{ marginTop: 80 }}>
          {t('referral:referral-rules')}
        </div>
        <div className="referral-rules">
          {rules.map((rule, index) => (
            <li key={index}>{t(`referral:${rule}`)}</li>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Referral
