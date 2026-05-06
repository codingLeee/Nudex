import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useActivityStore from '@/models/useActivityStore'
import './EarlyParticipants.scss'

export default function EarlyParticipants() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const contestInfo = useActivityStore((state) => state.contestInfo)
  const tradingOdyssey72h = useActivityStore((state) => state.tradingOdyssey72h)
  const setTradingOdyssey72h = useActivityStore((state) => state.setTradingOdyssey72h)
  const initDiff = (endTime) => {
    // 获取当前时间
    const now = dayjs()
    // 计算时间差（以秒为单位）
    const totalSeconds = endTime.diff(now, 'second')

    // 如果时间差为负数，直接返回 0
    if (totalSeconds <= 0) {
      updateStatus()
      return { hours: 0, minutes: 0, seconds: 0 }
    }

    // 计算小时、分钟和秒
    const hours = Math.floor(totalSeconds / (60 * 60))
    const remainingSecondsAfterHours = totalSeconds % (60 * 60)
    const minutes = Math.floor(remainingSecondsAfterHours / 60)
    const seconds = remainingSecondsAfterHours % 60

    return { hours, minutes, seconds }
  }

  const startTime = useMemo(() => {
    if (contestInfo) {
      return dayjs.unix(contestInfo.rewardInfo.infos['72H_Contest'].startTime)
    }
    return dayjs('2024-12-02 00:00:00')
  }, [contestInfo])

  const endTime = useMemo(() => {
    if (contestInfo) {
      return dayjs.unix(contestInfo.rewardInfo.infos['72H_Contest'].endTime)
    }
    return dayjs('2024-12-04 23:59:59')
  }, [contestInfo])

  const updateStatus = () => {
    if (dayjs().isBefore(startTime)) {
      setTradingOdyssey72h('notBegin')
    } else if (dayjs().isAfter(startTime) && dayjs().isBefore(endTime)) {
      setTradingOdyssey72h('inProgress')
    } else if (dayjs().isAfter(endTime)) {
      setTradingOdyssey72h('end')
    } else {
      setTradingOdyssey72h('notBegin')
    }
  }

  useEffect(() => {
    updateStatus()
  }, [startTime, endTime])

  const [earlyTime, setEarlyTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const intervalId = setInterval(() => {
      setEarlyTime(initDiff(endTime)) // 目标时间
    }, 1000)

    // 清理定时器
    return () => clearInterval(intervalId)
  }, [])

  return (
    <div
      id="trading-competition-EarlyParticipants"
      className={cs({ 'EarlyParticipants-mobile': isMobile })}
    >
      <div className="h1">{t('odyssey:bonus-title')}</div>
      <div className="h2">{t('odyssey:bonus-subtitle')} </div>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}
      <div className={`rect-box ${tradingOdyssey72h}`}>
        {tradingOdyssey72h === 'inProgress' && (
          <header>
            <img src="/img/trading-competition/clock.svg" alt="clock" />
            <div className="tip">{t('odyssey:bonus-end-in')}</div>
            <div className="time-box">
              <div>{earlyTime.hours || 0}</div>
              <span>H</span>
              <div>{earlyTime.minutes || 0}</div>
              <span>M</span>
              <div>{earlyTime.seconds || 0}</div>
              <span>S</span>
            </div>
          </header>
        )}
        {tradingOdyssey72h === 'end' && <header>{t('odyssey:bonus-ended')}</header>}
        <main>
          <div className="left">
            <main>
              <img src="/img/trading-competition/left.svg" alt="icon" />
              <div className="t1">{t('odyssey:bonus-amount')}</div>
              <div className="t2">{t('odyssey:bonus-left-content')} </div>
            </main>
          </div>
          <div className="right">
            <main>
              <img src="/img/trading-competition/right.svg" alt="icon" />
              <div className="t1">{t('odyssey:bonus-trading-credit')}</div>
              <div className="t2">{t('odyssey:bonus-right-content')} </div>
            </main>
          </div>
        </main>
      </div>
    </div>
  )
}
