import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import { useEffect } from 'react'
import './TradingOdyssey.scss'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import axiosApi from '@/utils/axios.js'
import useActivityStore from '@/models/useActivityStore.js'
import { nuvoLogin } from '@/utils/nuvo.js'
import useUserStore from '@/models/useUserStore.js'
import useToast from '@/hooks/useToast'

export default function TradingOdyssey() {
  const getContestInfo = useActivityStore((state) => state.getContestInfo)
  const tradeRank = useActivityStore((state) => state.tradeRank)
  const getTradeRank = useActivityStore((state) => state.getTradeRank)
  const toast = useToast()
  const tradingOdysseyStatus = useActivityStore((state) => state.tradingOdysseyStatus)
  const setJoined = useActivityStore((state) => state.setJoined)
  const joined = useActivityStore((state) => state.joined)
  const navigate = useNavigate()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const userInfo = useUserStore((state) => state.userInfo)
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()

  const joinNow = async () => {
    const res = await axiosApi.referralApi({
      url: '/api/contest/joinContest',
    })
    if (res.code === 200) {
      setJoined(true)
      toast.success(`${t('odyssey:trading-join-claim-toast')}`, {
        title: `${t('odyssey:trading-join-success')}`,
      })
    } else {
      toast.error(`${t('odyssey:trading-try-again')}`, {
        title: `${t('odyssey:trading-join-failed')}`,
      })
    }
  }

  useEffect(() => {
    getContestInfo()
  }, [getContestInfo])
  useEffect(() => {
    if (userInfo?.userId) {
      getTradeRank(userInfo.userId)
    }
  }, [getTradeRank, userInfo?.userId])

  return (
    <div
      id="trading-competition-TradingOdyssey"
      className={cs('trading-odyssey', { 'trading-odyssey-mobile': isMobile })}
    >
      <h1 className="title">{t('odyssey:trading-start-title')}</h1>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}
      <img className="bg1" src="/img/trading-competition/ody-bg1.png" alt="line" />
      <img className="bg2" src="/img/trading-competition/ody-bg2.png" alt="line" />
      <main>
        <div className="step-number-container">
          <div className="step-line"></div>
          <div className="step-number">1</div>
          <div className="step-number num-2">2</div>
          <div className="step-number num-3">3</div>
          <div className="step-number num-4">4</div>
        </div>
        <div className="steps-container">
          <div className="TradingOdyssey-step">
            <div className="step-content">
              <h2>{t('odyssey:trading-sine-up-odyssey')}</h2>
              <p>{t('odyssey:trading-connect-your-wallet')}</p>
            </div>
            {tradingOdysseyStatus === 'notBegin' ? (
              <Button variant="contained" disabled size="medium">
                {t('odyssey:trading-event-started')}{' '}
              </Button>
            ) : tradingOdysseyStatus === 'end' ? (
              <Button variant="contained" disabled size="medium">
                {t('odyssey:trading-event-ended')}{' '}
              </Button>
            ) : referralInfo ? (
              <Button variant="contained" disabled={joined} size="medium" onClick={joinNow}>
                {joined ? `${t('odyssey:trading-joined')}` : `${t('odyssey:trading-join-now')}`}
              </Button>
            ) : (
              <Button variant="contained" size="medium" onClick={nuvoLogin}>
                {t('odyssey:trading-connect')}{' '}
              </Button>
            )}
          </div>

          <div className="TradingOdyssey-step">
            <div className="step-content">
              <h2>{t('odyssey:trading-claim-test-tokens')}</h2>
              <p>{t('odyssey:trading-claim-the-faucet')} </p>
            </div>
            <Button
              variant="contained"
              size="medium"
              disabled={tradingOdysseyStatus !== 'inProgress'}
              onClick={() => {
                navigate('/faucet')
              }}
            >
              {t('odyssey:trading-faucet-token')}{' '}
            </Button>
          </div>

          <div className="TradingOdyssey-step">
            <div className="step-content">
              <h2>{t('odyssey:trading-go-trade')}</h2>
              <p>{t('odyssey:trading-step3-subtitle')} </p>
            </div>
            <div className="step-extra">
              <div className="volume">
                <span className="trading-volume">
                  {/* $ {(referralInfo ? myContestInfo?.amount || 0 : 0).toLocaleString()} */}
                  {tradeRank?.amount.toLocaleString() || 0}
                </span>
                <p>{t('odyssey:trading-my-trading-volume')}</p>
              </div>
              <Button
                variant="contained"
                size="medium"
                disabled={tradingOdysseyStatus !== 'inProgress'}
                onClick={() => {
                  navigate('/trade')
                }}
              >
                {t('odyssey:trading-trade-now')}
              </Button>
            </div>
          </div>

          <div className="TradingOdyssey-step">
            <div className="step-content">
              <h2>{t('odyssey:trading-get-rewards')}</h2>
              <p>{t('odyssey:trading-step4.subtitle')} </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
