import { useMemo, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

import axiosApi from '@/utils/axios'
import useUserStore from '@/models/useUserStore'
import './AboutEvent.scss'

const AboutEvent = () => {
  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const [invitation, setInvitation] = useState(0)
  const [validInvitation, setValidInvitation] = useState(0)
  const getMyInviteInfo = async () => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/invite/getMyInviteInfo',
    })
    if (res.code === 200) {
      setInvitation(res.data.invitationAmount)
      setValidInvitation(res.data.vaildInvitationAmount)
    }
  }
  useEffect(() => {
    if (referralInfo) {
      getMyInviteInfo()
    }
  }, [referralInfo])

  // 确定当前活动阶段和进度
  const { activePhase, progress } = useMemo(() => {
    const now = new Date()

    // 定义三个阶段的日期范围
    const phase1Start = new Date('2025-02-28T00:00:00')
    const phase1End = new Date('2025-03-07T23:59:59')

    const phase2Start = new Date('2025-03-07T00:00:00')
    const phase2End = new Date('2025-03-18T23:59:59')

    const phase3Start = new Date('2025-03-18T00:00:00')
    const phase3End = new Date('2025-03-25T23:59:59')

    let phase = 0
    let progressPercent = 0

    // 判断当前处于哪个阶段
    if (now >= phase1Start && now <= phase1End) {
      phase = 1
      progressPercent = 20
    } else if (now >= phase2Start && now <= phase2End) {
      phase = 2
      progressPercent = 50
    } else if (now >= phase3Start && now <= phase3End) {
      phase = 3
      progressPercent = 100
    } else if (now > phase3End) {
      // 活动已结束
      phase = 3
      progressPercent = 100
    }

    return {
      activePhase: phase,
      progress: progressPercent,
    }
  }, [])

  // 判断时间线项目是否应该有active属性（当前时间小于阶段开始时间）
  const shouldHaveActive = (phaseNumber) => {
    const now = new Date()

    // 定义各阶段的开始时间
    const phase1Start = new Date('2025-02-28T00:00:00')
    const phase2Start = new Date('2025-03-07T00:00:00')
    const phase3Start = new Date('2025-03-18T00:00:00')

    switch (phaseNumber) {
      case 1:
        return now < phase1Start
      case 2:
        return now < phase2Start
      case 3:
        return now < phase3Start
      default:
        return false
    }
  }

  return (
    <div className="event-board">
      <img className="nu" src="/img/new-referral/nu.png" alt="" />
      <motion.div
        initial={{ opacity: 0, y: 150 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full"
      >
        <h1>{t('new-referral:about-the-event')}</h1>

        {/* 活动时间线部分 */}
        <div className="timeline-container">
          <div className="timeline-line">
            <div className="timeline-progress" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="timeline-items">
            <div className={`timeline-item ${shouldHaveActive(1) ? 'active' : ''}`}>
              <div className="timeline-date">
                <div>
                  {t('new-referral:feb')}25- <br />
                  {t('new-referral:mar')}7
                </div>
              </div>
              <div className="timeline-label">{t('new-referral:invitation')}</div>
            </div>

            <div className={`timeline-item ${shouldHaveActive(2) ? 'active' : ''}`}>
              <div className="timeline-date">
                <div>
                  {t('new-referral:mar')}7-
                  <br />
                  {t('new-referral:mar')}18
                </div>
              </div>
              <div className="timeline-label">{t('new-referral:trading')}</div>
            </div>

            <div className={`timeline-item ${shouldHaveActive(3) ? 'active' : ''}`}>
              <div className="timeline-date">
                <div>
                  {t('new-referral:mar')}18-
                  <br />
                  {t('new-referral:mar')}25
                </div>
              </div>
              <div className="timeline-label">{t('new-referral:rewards-settlement')}</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 参与步骤部分 */}
      <motion.div
        initial={{ opacity: 0, y: 150 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full"
      >
        <h2>{t('new-referral:how-to-participate')}</h2>
      </motion.div>
      <div className="steps-container">
        <motion.div
          initial={{ opacity: 0, y: 250 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-description">{t('new-referral:invite-friends-through')}</div>
            <div className="step-icon">
              <img src="/img/new-referral/icon-invite.png" alt="Invite friends" />
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 250 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="w-full"
        >
          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-description">{t('new-referral:your-friend-completes')}</div>
            <div className="step-icon">
              <img src="/img/new-referral/icon-trade.png" alt="Complete trade" />
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 250 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="w-full"
        >
          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-description">{t('new-referral:each-user-who-completes')}</div>
            <div className="step-icon">
              <img src="/img/new-referral/icon-reward.png" alt="Receive reward" />
            </div>
          </div>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 150 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full flex flex-col items-center"
      >
        <img className="line" src="/img/new-referral/line.svg" alt="line" />
        {/* 进度跟踪部分 */}
        <div className="title">{t('new-referral:tracking-progress')}</div>
        <div className="progress-container">
          <div className="progress-item">
            <div className="num">{invitation}</div>
            <div className="label">{t('new-referral:users-invited')}</div>
          </div>
          {/* <div className="progress-item">
          <div className="num">{validInvitation}</div>
          <div className="label">{t('new-referral:valid-users-invited')}</div>
        </div> */}
        </div>
      </motion.div>
    </div>
  )
}

export default AboutEvent
