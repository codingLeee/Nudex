import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import MediaPopoverOther from './dialog/MediaPopoverOther.jsx'

import axiosApi from '@/utils/axios'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import './MyInvation.scss'
import NudexTips from '@/components/basc-components/NudexTips'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import useUserStore from '@/models/useUserStore'
import { nuvo } from '@/utils/nuvo'
import { formatUserName } from '@/utils/commonUtil.js'

const MyInvation = () => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const myInvitation = useUserStore((state) => state.myInvitation)
  const volumeTips = t('referral:volume-tips')
  const tradersTips = t('referral:traders-tips')
  const referrerTips = t('referral:referrer-tips')

  const [totalNuStars, setTotalNuStars] = useState(0)

  const getTotalAvailableScore = async () => {
    const { data: res } = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/score/getTotalAvailableScore',
      params: {
        isReferral: true,
      },
    })
    if (res.code === 200) {
      setTotalNuStars(Number(res.data.total) || 0)
    }
  }

  useEffect(() => {
    if (referralInfo) {
      getTotalAvailableScore()
    }
  }, [referralInfo])

  return referralInfo ? (
    <div className={cs('invitation-board', isMobile && 'mobile')}>
      <header>
        <div className="title" onClick={() => window._GA('OOKK')}>
          {t('referral:my-referrals')}
        </div>
      </header>
      <main>
        <div className="board">
          <div className="row">{totalNuStars.toLocaleString()} NuStars</div>
          <div className="text">
            {t('referral:total-NuStars')}
            <NudexTips
              className="tips"
              content={t('referral:total-NuStars-tip')}
              minWidth="380px"
            />
          </div>
        </div>
        <div className="board">
          <div className="row">
            {myInvitation?.totalTranscationByInvitation?.toLocaleString() || 0} USDT
          </div>
          <div className="text">
            {t('referral:total-transaction-volume')}
            <NudexTips className="tips" content={volumeTips} minWidth="380px" />
          </div>
        </div>
        <div className="board">
          <div className="row">{myInvitation?.inviteesTraders?.toLocaleString() || 0}</div>
          <div className="text">
            {t('referral:number-of-referred-traders')}
            <NudexTips className="tips" content={tradersTips} />
          </div>
        </div>
        <div className="board">
          <div className="row">
            {myInvitation?.displayName
              ? formatUserName(myInvitation?.displayName, 20)
              : myInvitation?.ethAddress
                ? nuvo.formatAddress(myInvitation?.ethAddress)
                : '--'}
            <MediaPopoverOther bindType="Telegram" userInfo={myInvitation}>
              <LogoTelegram className="media" />
            </MediaPopoverOther>
            <MediaPopoverOther bindType="Discord" userInfo={myInvitation}>
              <LogoDiscord className="media" />
            </MediaPopoverOther>
            <MediaPopoverOther bindType="X" userInfo={myInvitation}>
              <LogoX className="media" />
            </MediaPopoverOther>
          </div>
          <div className="text">
            {t('referral:referrer')} <NudexTips className="tips" content={referrerTips} />
          </div>
        </div>
      </main>
    </div>
  ) : (
    <></>
  )
}

export default MyInvation
