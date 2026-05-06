import dayjs from 'dayjs'
import { Button } from '@mui/material'
import './WinBigPrizes.scss'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import ShareDialog from '@/components/referral/dialog/ShareDialog.jsx'
import { nuvoLogin } from '@/utils/nuvo'
import useGalacticStore, { startTime, endTime } from '@/models/useGalacticStore.js'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useIsLogin from '@/hooks/nudex/useIslogin'

export default function WinBigPrizes() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const isLogin = useIsLogin()
  const navigate = useNavigate()

  const setItem = useGalacticStore((state) => state.setItem)
  const galacticStatus = useGalacticStore((state) => state.galacticStatus)

  const [shareDialogVisible, setShareDialogVisible] = useState(false)

  // 三个状态： notBegin inProgress end
  const [remainingTime, setRemainingTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const initDiff = (targetTime) => {
    // 获取当前时间
    const now = dayjs()
    // 计算时间差（以秒为单位）
    const totalSeconds = targetTime.diff(now, 'second')

    // 如果时间差为负数，直接返回 0
    if (totalSeconds <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    // 计算天数、小时、分钟和秒
    const days = Math.floor(totalSeconds / (24 * 60 * 60))
    const remainingSecondsAfterDays = totalSeconds % (24 * 60 * 60)
    const hours = Math.floor(remainingSecondsAfterDays / (60 * 60))
    const remainingSecondsAfterHours = remainingSecondsAfterDays % (60 * 60)
    const minutes = Math.floor(remainingSecondsAfterHours / 60)
    const seconds = remainingSecondsAfterHours % 60
    return { days, hours, minutes, seconds }
  }

  useEffect(() => {
    let status = 'notBegin'
    if (dayjs().isBefore(startTime)) {
      status = 'notBegin'
    } else if (dayjs().isAfter(startTime) && dayjs().isBefore(endTime)) {
      status = 'inProgress'
    } else if (dayjs().isAfter(endTime)) {
      status = 'end'
    } else {
      status = 'notBegin'
    }
    setItem('galacticStatus', status)
  }, [setItem])

  useEffect(() => {
    const intervalId = setInterval(() => {
      let time = endTime
      if (sessionStorage.getItem('tradingOdysseyStatus') === 'notBegin') {
        time = startTime
      }
      setRemainingTime(initDiff(time)) // 目标时间
    }, 1000)

    // 清理定时器
    return () => clearInterval(intervalId)
  }, [])

  const tradeNow = () => {
    navigate('/trade')
  }

  const TimeBox = () => (
    <div className="time-box">
      <div>{remainingTime.days || 0}</div>
      <span>{t('odyssey:win-time-D')}</span>
      <div>{remainingTime.hours || 0}</div>
      <span>{t('odyssey:win-time-H')}</span>
      <div>{remainingTime.minutes || 0}</div>
      <span>{t('odyssey:win-time-M')}</span>
      <div>{remainingTime.seconds || 0}</div>
      <span>{t('odyssey:win-time-S')}</span>
    </div>
  )

  const toMyRewards = () => {
    if (isLogin) {
      const element = document.querySelector('#trading-competition-MyRewards')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      nuvoLogin()
    }
  }

  const ShareButton = () => (
    <Button variant="outlined" size="huge" onClick={() => setShareDialogVisible(true)}>
      <img
        style={{ marginRight: !isMobile ? '8px' : '' }}
        src="/img/trading-competition/share.svg"
        alt="share"
      />
      {!isMobile && <span>{t('odyssey:win-share')}</span>}
    </Button>
  )

  const StatusEnd = () => (
    <div className="status end">
      <div className="h3">{t('odyssey:trading-event-ended')}</div>
      <div className="h4">
        {t('odyssey:win-event-time')} {startTime.format('YYYY/MM/DD HH:mm')} -{' '}
        {endTime.format('YYYY/MM/DD HH:mm')} UTC+8
      </div>
      <div className="btn-box">
        <Button variant="contained" disabled size="huge">
          {t('odyssey:trading-event-ended')}
        </Button>
        <Button variant="outlined" size="huge" onClick={toMyRewards}>
          {t('odyssey:rewards-title')}
        </Button>
        <ShareButton />
      </div>
    </div>
  )
  const NotBegin = () => (
    <div className="status notBegin">
      <div className="h3">{t('odyssey:win-event-start')}</div>
      <TimeBox />
      <div className="h4">
        {t('odyssey:win-event-time')} {startTime.format('YYYY/MM/DD HH:mm')} -{' '}
        {endTime.format('YYYY/MM/DD HH:mm')} UTC+8
      </div>
      <div className="btn-box">
        <Button variant="contained" disabled size="huge">
          {t('odyssey:trading-event-started')}{' '}
        </Button>
        <ShareButton />
      </div>
    </div>
  )
  const InProgress = () => (
    <div className="status InProgress">
      <div className="h3">{t('odyssey:win-event-ends-in')}</div>
      <TimeBox />
      <div className="h4">
        {t('odyssey:win-event-time')} {startTime.format('YYYY/MM/DD HH:mm')} -{' '}
        {endTime.format('YYYY/MM/DD HH:mm')} UTC+8
      </div>
      <div className="btn-box">
        {isLogin ? (
          <Button variant="contained" size="huge" onClick={tradeNow}>
            {t('odyssey:trading-trade-now')}
          </Button>
        ) : (
          <Button variant="contained" size="huge" onClick={nuvoLogin}>
            {t('public.connectWallet')}{' '}
          </Button>
        )}
        <Button variant="outlined" size="huge" onClick={toMyRewards}>
          {t('odyssey:rewards-title')}
        </Button>
        <ShareButton />
      </div>
    </div>
  )

  return (
    <div id="galactic-competition-WinBigPrizes" className={isMobile ? 'mobile' : ''}>
      <main>
        {isMobile ? (
          <img className="mobile-cup" src="/img/galactic-competition/mobile-cup-bg.png" alt="cup" />
        ) : (
          <img className="cup" src="/img/galactic-competition/cup-bg.png" alt="cup" />
        )}
        <div className="h1">
          {t('galactic:nudex-mainnet')} <br /> {t('galactic:trading-competition')}
        </div>
        <div className="h2">{t('galactic:subtitle')}</div>
        {galacticStatus === 'end' && <StatusEnd />}
        {galacticStatus === 'inProgress' && <InProgress />}
        {galacticStatus === 'notBegin' && <NotBegin />}
      </main>
      <ShareDialog
        visible={shareDialogVisible}
        close={() => {
          setShareDialogVisible(false)
        }}
      />
    </div>
  )
}
