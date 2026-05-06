import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import LoyaltyButton from './LoyaltyButton'

import NuStarsBox from '@/components/loyalty/NuStarsBox'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './EarnNuStars.scss'

const EarnNuStars = () => {
  const { t, i18n } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  return (
    <NuStarsBox title={t('loyalty:limited-time')} subtitle={t('loyalty:explore-exclusive-rewards')}>
      {isMobile && (
        <span className="mobile-subtitle">{t('loyalty:explore-exclusive-rewards')}</span>
      )}
      <div className={cs('container-earn', { 'container-earn-mobile': isMobile })}>
        <header>
          <div className="left-card">
            <div
              className={cs('left-content', {
                'small-left-content': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
              })}
            >
              <h1>{t('loyalty:limited-nft')}</h1>
              <h2>{t('loyalty:only-50')}</h2>
              <div className="coming-btn">{t('loyalty:coming-soon')}</div>
            </div>
            <div className="nft">
              <img src="/img/loyalty/nft-space.png" alt="" />
              <div className="mark">
                <span>？</span>
              </div>
              <div>NFT</div>
            </div>
          </div>
          <div className="right-card">
            <h1>50%</h1>
            <h2>
              {t('loyalty:off-NuStars')} <br /> {t('loyalty:redemptions')}
            </h2>
            <div className="coming-btn">{t('loyalty:coming-soon')}</div>
          </div>
        </header>
        <footer>
          <h1>{t('loyalty:ready-to-earn')}</h1>
          <img
            src={isMobile ? '/img/mobile/loyalty/line.svg' : '/img/loyalty/line.svg'}
            alt="line"
          />
          <LoyaltyButton />
        </footer>
      </div>
    </NuStarsBox>
  )
}

export default EarnNuStars
