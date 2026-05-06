import dayjs from 'dayjs'
import { Button } from '@mui/material'
import './WinBigPrizes.scss'
import { useEffect, useMemo, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import ShareDialog from '@/components/referral/dialog/ShareDialog.jsx'
import axiosApi from '@/utils/axios'
import { useUserStore } from '@/models/useUserStore'
import { nuvoLogin } from '@/utils/nuvo'
import useActivityStore from '@/models/useActivityStore.js'
import useToast from '@/hooks/useToast'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function WinBigPrizes() {
  const { t } = useTranslation()
  const toast = useToast()
  const { isMobile } = useEnvironmentDetection()

  const referralInfo = useUserStore((state) => state.referralInfo)
  const tradingOdyssey72h = useActivityStore((state) => state.tradingOdyssey72h)
  const contestInfo = useActivityStore((state) => state.contestInfo)
  const setMyContestInfo = useActivityStore((state) => state.setMyContestInfo)
  const tradingOdysseyStatus = useActivityStore((state) => state.tradingOdysseyStatus)
  const setTradingOdysseyStatus = useActivityStore((state) => state.setTradingOdysseyStatus)
  const setJoined = useActivityStore((state) => state.setJoined)
  const joined = useActivityStore((state) => state.joined)

  const [shareDialogVisible, setShareDialogVisible] = useState(false)

  // 三个状态： notBegin inProgress end
  const [remainingTime, setRemainingTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const startTime = useMemo(() => {
    if (contestInfo) {
      return dayjs.unix(contestInfo.rewardInfo.infos['30Day_Contest'].startTime)
    }
    return dayjs('2024-12-02 00:00:00')
  }, [contestInfo])

  const endTime = useMemo(() => {
    if (contestInfo) {
      return dayjs.unix(contestInfo.rewardInfo.infos['30Day_Contest'].endTime)
    }
    return dayjs('2024-12-15 23:59:59')
  }, [contestInfo])

  const updateStatus = useCallback(() => {
    let status = ''
    if (dayjs().isBefore(startTime)) {
      status = 'notBegin'
    } else if (dayjs().isAfter(startTime) && dayjs().isBefore(endTime)) {
      status = 'inProgress'
    } else if (dayjs().isAfter(endTime)) {
      status = 'end'
    } else {
      status = 'notBegin'
    }
    sessionStorage.setItem('tradingOdysseyStatus', status)
    setTradingOdysseyStatus(status)
  }, [endTime, setTradingOdysseyStatus, startTime])

  const initDiff = useCallback(
    (targetTime) => {
      // 获取当前时间
      const now = dayjs()
      // 计算时间差（以秒为单位）
      const totalSeconds = targetTime.diff(now, 'second')

      // 如果时间差为负数，直接返回 0
      if (totalSeconds <= 0) {
        updateStatus()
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
    },
    [updateStatus],
  )

  useEffect(() => {
    updateStatus()
  }, [startTime, endTime, updateStatus])

  const getMyContestInfo = useCallback(async () => {
    const res = await axiosApi.referralApi({
      url: '/api/contest/getMyContestInfo',
    })
    if (res.code === 200) {
      if (res.data) {
        setJoined(true)
        setMyContestInfo(res.data)
        return
      }
    } else {
      setJoined(false)
      setMyContestInfo(null)
    }
  }, [setJoined, setMyContestInfo])

  useEffect(() => {
    if (referralInfo) {
      getMyContestInfo()
    }
  }, [referralInfo, getMyContestInfo])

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
  }, [endTime, initDiff, startTime])

  const joinNow = async () => {
    const res = await axiosApi.referralApi({
      url: '/api/contest/joinContest',
    })
    if (res.code === 200) {
      setJoined(true)
      toast.success(t('odyssey:win-go-claim'), { title: t('odyssey:trading-join-success') })
    } else {
      toast.error(t('odyssey:trading-try-again'), { title: t('odyssey:trading-join-failed') })
    }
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
    if (referralInfo) {
      const element = document.querySelector('#trading-competition-MyRewards')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' }) // 平滑滚动到目标元素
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
        {endTime.format('YYYY/MM/DD HH:mm')}
      </div>
      <div className="btn-box">
        <Button variant="contained" disabled size="huge">
          {t('odyssey:trading-event-ended')}{' '}
        </Button>
        {tradingOdyssey72h === 'end' && (
          <Button variant="outlined" size="huge" onClick={toMyRewards}>
            {t('odyssey:rewards-title')}{' '}
          </Button>
        )}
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
        {endTime.format('YYYY/MM/DD HH:mm')}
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
        {endTime.format('YYYY/MM/DD HH:mm')}
      </div>
      <div className="btn-box">
        {referralInfo ? (
          <Button variant="contained" disabled={joined} size="huge" onClick={joinNow}>
            {joined ? t('odyssey:trading-joined') : t('odyssey:trading-join-now')}
          </Button>
        ) : (
          <Button variant="contained" size="huge" onClick={nuvoLogin}>
            {t('public.connectWallet')}{' '}
          </Button>
        )}
        {tradingOdyssey72h === 'end' && (
          <Button variant="outlined" size="huge" onClick={toMyRewards}>
            {t('odyssey:rewards-title')}{' '}
          </Button>
        )}
        <ShareButton />
      </div>
    </div>
  )

  return (
    <div id="trading-competition-WinBigPrizes" className={isMobile ? 'mobile' : ''}>
      <main>
        {isMobile && (
          <img
            className="cup"
            src="/img/trading-competition/WinBigPrizes-mobile.png"
            alt="WinBigPrizes"
          />
        )}
        <div className="h1">{t('odyssey:win-bullish')}</div>
        <div className="h2">{t('odyssey:win-big-prizes')}</div>
        {tradingOdysseyStatus === 'end' && <StatusEnd />}
        {tradingOdysseyStatus === 'inProgress' && <InProgress />}
        {tradingOdysseyStatus === 'notBegin' && <NotBegin />}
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
