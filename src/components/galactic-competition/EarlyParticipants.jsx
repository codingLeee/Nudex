import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import './EarlyParticipants.scss'

export default function EarlyParticipants() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()

  return (
    <div
      id="galactic-competition-EarlyParticipants"
      className={cs({ 'EarlyParticipants-mobile': isMobile })}
    >
      <div className="h1">{t('galactic:participate-win')}</div>
      <div className="h2">{t('galactic:users-who-participate')}</div>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}
      <div className="rect-box">
        <main>
          <div className="left">
            <main>
              <img src="/img/galactic-competition/USDT.svg" alt="icon" />
              <div className="t1">{t('galactic:10-usdt')}</div>
              <div className="t2">{t('galactic:trade-100u')} </div>
            </main>
          </div>
          <div className="right">
            <div className="t1">{t('galactic:trade-and-earn')}</div>
            <div className="t2">{t('galactic:first-come')} </div>
            <div className="t3">1.{t('galactic:trade-and-get')}</div>
            <div className="t3">2.{t('galactic:all-eligible')} </div>
            <div className="t3">3.{t('galactic:come-until')}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
