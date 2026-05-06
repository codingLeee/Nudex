import { useEffect } from 'react'
import './Prizes.scss'
import { useTranslation } from 'react-i18next'

import NudexTips from '@/components/basc-components/NudexTips'
import useUserStore from '@/models/useUserStore'
import useGalacticStore from '@/models/useGalacticStore.js'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function Prizes() {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()
  const userInfo = useUserStore((state) => state.userInfo)
  const totalCounts = useGalacticStore((state) => state.totalCounts)
  const getUserDate = useGalacticStore((state) => state.getUserDate)
  const rankingData = [
    {
      rank: 1,
      prizePerRank: '3,000 USDT',
      totalAllocation: '3,000 USDT',
      accumulatedNumber: '3,000 USDT',
    },
    {
      rank: 2,
      prizePerRank: '2,000 USDT',
      totalAllocation: '2,000 USDT',
      accumulatedNumber: '5,000 USDT',
    },
    {
      rank: 3,
      prizePerRank: '1,000 USDT',
      totalAllocation: '1,000 USDT',
      accumulatedNumber: '6,000 USDT',
    },
    {
      rank: t('galactic:4th-5th-place', '4th - 5th Place'),
      prizePerRank: '500 USDT',
      totalAllocation: '1,000 USDT',
      accumulatedNumber: '7,000 USDT',
    },
    {
      rank: t('galactic:6th-10th-place', '6th - 10th Place'),
      prizePerRank: '300 USDT',
      totalAllocation: '1,500 USDT',
      accumulatedNumber: '8,500 USDT',
    },
    {
      rank: t('galactic:11th-20th-place', '11th - 20th Place'),
      prizePerRank: '100 USDT',
      totalAllocation: '1,000 USDT',
      accumulatedNumber: '9,500 USDT',
    },
    {
      rank: t('galactic:21th-30th-place', '21th - 30th Place'),
      prizePerRank: '50 USDT',
      totalAllocation: '500 USDT',
      accumulatedNumber: '10,000 USDT',
    },
  ]

  const renderTopThree = () => {
    return rankingData.slice(0, 3).map((item, index) => (
      <div key={index} className={`ranking-row top-rank rank-${item.rank}`}>
        <div className="rank-column">
          <div className="rank-badge">
            <img
              className="rank-icon"
              src={`/img/galactic-competition/top-${item.rank}.svg`}
              alt="line"
            />
          </div>
          {/* <span className="rank-number">{item.rank}</span> */}
        </div>
        <div className="prize-column">{item.prizePerRank}</div>
        <div className="allocation-column">{item.totalAllocation}</div>
        <div className="accumulated-column">{item.accumulatedNumber}</div>
      </div>
    ))
  }
  const renderOtherRanks = () => {
    return rankingData.slice(3).map((item, index) => (
      <div key={index + 3} className="ranking-row other-rank">
        <div className="rank-column">{item.rank}</div>
        <div className="prize-column">{item.prizePerRank}</div>
        <div className="allocation-column">{item.totalAllocation}</div>
        <div className="accumulated-column">{item.accumulatedNumber}</div>
      </div>
    ))
  }

  useEffect(() => {
    if (userInfo?.loginEthAddress) {
      getUserDate(userInfo?.loginEthAddress)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.loginEthAddress])

  return (
    <div id="galactic-competition-Prizes" className={isMobile ? 'mobile' : ''}>
      <div className="h1">{t('galactic:prizes-title')}</div>
      <div className="h2">{t('galactic:the-top-traders')}</div>
      <img
        className="line"
        src={`/img/trading-competition/line${isMobile ? '-mobile' : ''}.png`}
        alt="line"
      />
      <div className="big-box">
        <div className="top-box">
          <div className="left-box">
            <div className="t1">{totalCounts.toLocaleString()}</div>
            <div className="t2">
              <span>{t('odyssey:pool-number')}</span>
              <NudexTips content={t('galactic:join-mainnet-tip')} iconColor="rgba(255,255,255,0.6)">
                <img src="/img/trading-competition/prize-pool/question.svg" alt="question" />
              </NudexTips>
            </div>
          </div>
          <div className="right-box">
            <div className="t1">{t('galactic:prize')}</div>
            <div className="t2">
              <span> {t('galactic:prize-pool')}</span>
              <NudexTips content={t('galactic:top-tip')}>
                <img src="/img/trading-competition/prize-pool/question.svg" alt="question" />
              </NudexTips>
            </div>
          </div>
        </div>
        <div className="ranking-table-container">
          <div className="ranking-header">
            <div className="rank-column">{t('galactic:ranking')}</div>
            <div className="prize-column">{t('galactic:prize-per-rank')}</div>
            <div className="allocation-column">{t('galactic:total-allocation')}</div>
            <div className="accumulated-column">{t('galactic:accumulated-number')}</div>
          </div>

          <div className="ranking-body">
            {renderTopThree()}
            {renderOtherRanks()}
          </div>
        </div>
      </div>
    </div>
  )
}
