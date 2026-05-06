import { useMemo, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import './MyRewards.scss'
import useUserStore from '@/models/useUserStore'
import useGalacticStore from '@/models/useGalacticStore.js'
import ContainerBox from '@/components/trading-competition/containerBox/index.jsx'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function MyRewards() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const userInfo = useUserStore((state) => state.userInfo)
  const getReachRank = useGalacticStore((state) => state.getReachRank)
  const galacticStatus = useGalacticStore((state) => state.galacticStatus)
  const getAmountRank = useGalacticStore((state) => state.getAmountRank)
  const reachRank = useGalacticStore((state) => state.reachRank)
  const amountRank = useGalacticStore((state) => state.amountRank)

  const [rewardList, setRewardList] = useState([])

  const o = useMemo(() => {
    const d = {
      11: t('odyssey:my-participate11'),
      12: t('odyssey:my-participate12', { number: amountRank }),
    }
    return d
  }, [t, amountRank])

  useEffect(() => {
    const list = []
    if (reachRank) {
      if (reachRank <= 4000) {
        list.push({ rewardType: 11, rewardAmount: 10 })
      }
    }

    if (amountRank && galacticStatus === 'end') {
      if (amountRank <= 1) {
        list.push({ rewardType: 12, rewardAmount: 3000 })
      } else if (amountRank <= 2) {
        list.push({ rewardType: 12, rewardAmount: 2000 })
      } else if (amountRank <= 3) {
        list.push({ rewardType: 12, rewardAmount: 1000 })
      } else if (amountRank <= 5) {
        list.push({ rewardType: 12, rewardAmount: 500 })
      } else if (amountRank <= 10) {
        list.push({ rewardType: 12, rewardAmount: 300 })
      } else if (amountRank <= 20) {
        list.push({ rewardType: 12, rewardAmount: 100 })
      } else if (amountRank <= 30) {
        list.push({ rewardType: 12, rewardAmount: 50 })
      }
    }
    setRewardList(list)
  }, [reachRank, amountRank, galacticStatus])

  useEffect(() => {
    if (userInfo?.loginEthAddress) {
      getReachRank(userInfo?.loginEthAddress)
      getAmountRank(userInfo?.loginEthAddress)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.loginEthAddress])

  return (
    <div
      id="galactic-competition-MyRewards"
      className={cs('trading-odyssey', { 'trading-odyssey-mobile': isMobile })}
    >
      <h1 className="title">{t('odyssey:rewards-title')}</h1>
      <div className="subtitle">{t('odyssey:rewards-subtitle')} </div>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}
      <main>
        {rewardList && rewardList.length > 0 ? (
          <ContainerBox>
            <div className="flex flex-col gap-6">
              {rewardList.map((e, index) => (
                <ContainerBox key={index} type="small">
                  <div className="rewards-box">
                    <div className="rewards-content">
                      <h2>{o[e.rewardType]}</h2>
                      <p>{t('odyssey:rewards-issued')}</p>
                    </div>
                    <div className="volume">
                      <div className="trading-volume">{e.rewardAmount.toLocaleString()} USDT</div>
                    </div>
                  </div>
                </ContainerBox>
              ))}
            </div>
          </ContainerBox>
        ) : (
          <div className="no-rewards">
            <img src="/img/trading-competition/no-rewards.svg" alt="nodata" />
            {t('odyssey:rewards-none')}
          </div>
        )}
      </main>
    </div>
  )
}
