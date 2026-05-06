import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'
import './TradingOdyssey.scss'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useGalacticStore from '@/models/useGalacticStore.js'
import { nuvoLogin, nuvo } from '@/utils/nuvo.js'
import useUserStore from '@/models/useUserStore.js'

export default function TradingOdyssey() {
  const myTradingVolume = useGalacticStore((state) => state.myTradingVolume)

  const navigate = useNavigate()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()

  return (
    <div
      id="galactic-competition-TradingOdyssey"
      className={cs('trading-odyssey', { 'trading-odyssey-mobile': isMobile })}
    >
      <h1 className="title">{t('galactic:start-your-competition')}</h1>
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
        </div>
        <div className="steps-container">
          <div className="TradingOdyssey-step">
            <div className="step-content">
              <h2> {t('galactic:Deposit')}</h2>
              <p> {t('galactic:deposit-enable')}</p>
            </div>
            {referralInfo ? (
              <Button
                variant="contained"
                size="medium"
                onClick={() => {
                  navigate('/dashboard/deposit')
                }}
              >
                {t('galactic:Deposit')}
              </Button>
            ) : (
              <Button variant="contained" size="medium" onClick={nuvoLogin}>
                {t('odyssey:trading-connect')}{' '}
              </Button>
            )}
          </div>

          <div className="TradingOdyssey-step">
            <div className="step-content">
              <h2>{t('odyssey:trading-go-trade')}</h2>
              <p>{t('galactic:you-can-increase')}</p>
            </div>
            <div className="step-extra">
              <div className="volume">
                <span className="trading-volume">$ {nuvo.formatScore(myTradingVolume)}</span>
                <p>{t('odyssey:trading-my-trading-volume')}</p>
              </div>
              <Button
                variant="contained"
                size="medium"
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
              <p>{t('galactic:after-mainnet-trading')}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
