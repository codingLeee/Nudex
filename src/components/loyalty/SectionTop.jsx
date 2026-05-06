// import { useState } from 'react'
import './SectionTop.scss'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import LoyaltyButton from './LoyaltyButton'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import { nuvo } from '@/utils/nuvo'
import NudexTips from '@/components/basc-components/NudexTips'

const SectionTop = (props) => {
  const { totalNuStars, activeNuStars } = props
  const { isMobile } = useEnvironmentDetection()
  const { t, i18n } = useTranslation()
  // const [isLoaded, setIsLoaded] = useState(false)
  // const handleLoadedData = () => {
  //   setIsLoaded(true)
  // }
  return (
    <>
      {isMobile ? (
        <div id="section-top-mobile" className="page">
          <img className="mobile-bg" src="/img/mobile/loyalty/banner.png" alt="" />
          <div className="container-mobile">
            <div
              className={cs('banner-title-mobile', {
                'small-banner-title': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
              })}
            >
              <span className="title">{t('loyalty:join-Nudex')}</span>
              <span className="subtitle">{t('loyalty:earn-points')}</span>
            </div>
          </div>
          <div className="board-data">
            <div className="board">
              <div className="board-top">
                <div className="data">
                  <h1>{nuvo.formatNumber(activeNuStars) || '-'}</h1>
                  <p>
                    {t('loyalty:active-NuStar')}
                    <NudexTips className="tips" content={t('loyalty:active-tip')} />
                  </p>{' '}
                </div>
                <div className="data">
                  <h1>{nuvo.formatNumber(totalNuStars) || '-'}</h1>
                  <p>
                    {t('loyalty:lifetime-NuStar')}

                    <NudexTips className="tips" content={t('loyalty:lifetime-tip')} />
                  </p>
                </div>
              </div>
              <LoyaltyButton />
            </div>
          </div>
        </div>
      ) : (
        <div id="section-top" className="page">
          <video
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            // onLoadedData={handleLoadedData}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              // height: '100%',
              objectFit: 'cover',
              zIndex: 0,
              display: 'block',
            }}
          >
            <source src="/img/loyalty/background.mp4" type="video/mp4" />
          </video>
          <div
            className={cs('banner-title', {
              'small-banner-title': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
            })}
          >
            <span className="title">{t('loyalty:join-Nudex')}</span>
            <span className="subtitle">{t('loyalty:earn-points')}</span>
          </div>
          <div className="NuCoin">{/* <img src="/img/loyalty/NuCoin.png" alt="NuCoin" /> */}</div>
          <div className="board-data">
            <div className="board">
              <div className="board-top">
                <div className="data">
                  <h1>{nuvo.formatNumber(activeNuStars) || '-'}</h1>
                  <p>
                    {t('loyalty:active-NuStar')}{' '}
                    <NudexTips className="tips" content={t('loyalty:active-tip')} />
                  </p>
                </div>
                <div className="data">
                  <h1>{nuvo.formatNumber(totalNuStars) || '-'}</h1>
                  <p>
                    {t('loyalty:lifetime-NuStar')}{' '}
                    <NudexTips className="tips" content={t('loyalty:lifetime-tip')} />
                  </p>
                </div>
              </div>
              <LoyaltyButton />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default SectionTop
