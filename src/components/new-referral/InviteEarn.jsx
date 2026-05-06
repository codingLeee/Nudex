import CopyToClipboard from 'react-copy-to-clipboard'
import { useTranslation } from 'react-i18next'
import { IconButton } from '@mui/material'
import { useMemo, useState, useEffect } from 'react'

import './InviteEarn.scss'

import useUserStore from '@/models/useUserStore'
import { nuvoLogin } from '@/utils/nuvo'
import useToast from '@/hooks/useToast'

const ReferralTop = () => {
  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const getMyInvitation = useUserStore((state) => state.getMyInvitation)
  const toast = useToast()
  const inviteUrl = useMemo(() => {
    return `${location.origin}/referral/${referralInfo?.inviteCode || ''}`
  }, [referralInfo])
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  useEffect(() => {
    // 设置目标时间为UTC时间2025年3月7日
    const target = new Date(Date.UTC(2025, 2, 7, 0, 0, 0)) // 月份从0开始，所以2代表3月

    const interval = setInterval(() => {
      const now = new Date()
      const difference = target - now

      if (difference <= 0) {
        clearInterval(interval)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatNumber = (num) => {
    return num.toString().padStart(2, '0')
  }

  return (
    <div className="referral-top">
      <img className="prize" src="/img/new-referral/prize.png" alt="prize" />
      <div className="invite-board">
        <h1>{t('new-referral:invite-and-earn')}</h1>
        <span className="subtitle">{t('new-referral:invite-friends')}</span>
        {referralInfo && (
          <>
            <div className="referral-code">
              <div className="left">{t('referral:referral-link')}</div>
              <CopyToClipboard
                className="right"
                onCopy={() => {
                  window.NuGA('CopyReferralLink_Click')
                  toast.success(t('toast.copySuccess'))
                }}
                text={inviteUrl}
              >
                <div>
                  <span>{inviteUrl}</span>
                  <IconButton size={'small'}>
                    <img src="/img/new-referral/copy.svg" />
                  </IconButton>
                </div>
              </CopyToClipboard>
            </div>
            <div className="referral-code">
              <div className="left">{t('referral:referral-code')}</div>
              <CopyToClipboard
                className="right"
                onCopy={() => {
                  window.NuGA('CopyReferralCode_Click')
                  toast.success(t('toast.copySuccess'))
                }}
                text={referralInfo?.inviteCode}
              >
                <div>
                  <span>{referralInfo?.inviteCode}</span>
                  <IconButton size={'small'}>
                    <img src="/img/new-referral/copy.svg" />
                  </IconButton>
                </div>
              </CopyToClipboard>
            </div>
          </>
        )}
        <div>
          <h2>{t('new-referral:limited-time-only')}</h2>
          <span className="subtitle2">{t('new-referral:hurry-the-clock-is-ticking')}</span>
        </div>
        <div className="countdown-container">
          <img src="/img/new-referral/time-group.svg" alt="" />
          <div className="countdown-item">
            <div className="countdown-value">{formatNumber(timeLeft.days)}</div>
            <div className="countdown-label">{t('new-referral:days')}</div>
          </div>

          <div className="countdown-item">
            <div className="countdown-value">{formatNumber(timeLeft.hours)}</div>
            <div className="countdown-label">{t('new-referral:hours')}</div>
          </div>

          <div className="countdown-item">
            <div className="countdown-value">{formatNumber(timeLeft.minutes)}</div>
            <div className="countdown-label">{t('new-referral:minutes')}</div>
          </div>

          <div className="countdown-item">
            <div className="countdown-value">{formatNumber(timeLeft.seconds)}</div>
            <div className="countdown-label">{t('new-referral:seconds')}</div>
          </div>
        </div>
        {!referralInfo && (
          <div onClick={nuvoLogin} className="login">
            <span>{t('new-referral:login')}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ReferralTop
