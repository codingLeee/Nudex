import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import NuStarsBox from '@/components/loyalty/NuStarsBox'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './NuStarsPrizes.scss'

const NuStarsPrizes = () => {
  const { t, i18n } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const rewardsList = [
    {
      contentImg: '/img/loyalty/In-kind-rewards.png',
      content: t('loyalty:in-kind'),
    },
    {
      contentImg: '/img/loyalty/TokenRewards.png',
      content: t('loyalty:token-rewards'),
    },
    {
      contentImg: '/img/loyalty/TradingOffers.png',
      content: t('loyalty:trading-offers'),
    },
    {
      contentImg: '/img/loyalty/SpecialRewards.png',
      content: t('loyalty:special-rewards'),
    },
  ]
  return (
    <NuStarsBox title={t('loyalty:what-is-NuStars')} subtitle={t('loyalty:NuStars-answer')}>
      <div className={cs('process-container', { 'process-container-mobile': isMobile })}>
        {isMobile && <span className="mobile-subtitle">{t('loyalty:NuStars-answer')}</span>}
        <header>
          <div className="step">
            <div className="circle-NuStar blue">
              <span className="step-number">01</span>
              <span className="step-title">{t('loyalty:earning')}</span>
            </div>
            <ul className="step-list ul-1">
              <li>
                <p>•</p>
                {t('loyalty:trading-activities')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:inviting-friends')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:dao-participation')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:engagement')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:special-events')}
              </li>
            </ul>
          </div>
          <img className="arrow" src="/img/loyalty/Union.svg" alt="union" />
          <div className="step">
            <div className="circle-NuStar purple">
              <span className="step-number">02</span>
              <span className="step-title">{t('loyalty:accumulation')}</span>
            </div>
            <ul className="step-list ul-2">
              <li>
                <p>•</p>
                {t('loyalty:ul-1')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:ul-2')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:ul-3')}
              </li>
            </ul>
          </div>
          <img className="arrow" src="/img/loyalty/Union.svg" alt="union" />
          <div className="step">
            <div className="circle-NuStar green">
              <span className="step-number">03</span>
              <span className="step-title">{t('loyalty:NuVault')}</span>
            </div>
            <ul className="step-list ul-3">
              <li>
                <p>•</p>
                {t('loyalty:Merchandise')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:virtual-assets')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:trading-perks')}
              </li>
              <li>
                <p>•</p>
                {t('loyalty:offers')}
              </li>
            </ul>
          </div>
        </header>
        <footer>
          <h1>{t('loyalty:prizes')}</h1>
          <img
            className="line"
            src={isMobile ? '/img/mobile/loyalty/line.svg' : '/img/loyalty/line.svg'}
            alt="line"
          />
          <div className="rewards-box">
            {rewardsList.map((item, index) => (
              <div key={index} className="rewards-card">
                <img src={item.contentImg} alt="reward" />
                <div
                  // className="content"
                  className={cs('content', {
                    'small-content': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
                  })}
                >
                  {item.content}
                </div>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </NuStarsBox>
  )
}

export default NuStarsPrizes
