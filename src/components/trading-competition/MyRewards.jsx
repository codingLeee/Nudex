import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import axiosApi from '@/utils/axios'
import './MyRewards.scss'
import ContainerBox from '@/components/trading-competition/containerBox/index.jsx'
import useActivityStore from '@/models/useActivityStore.js'
import useUserStore from '@/models/useUserStore'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function MyRewards() {
  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const curPeoples = useActivityStore((state) => state.curPeoples)
  const rewardInfo = useActivityStore((state) => state.rewardInfo)
  const { isMobile } = useEnvironmentDetection()

  const reward = useMemo(() => {
    if (curPeoples >= rewardInfo.type4.totaMinUsers) {
      return rewardInfo.type4
    } else if (curPeoples >= rewardInfo.type3.totaMinUsers) {
      return rewardInfo.type3
    } else if (curPeoples >= rewardInfo.type2.totaMinUsers) {
      return rewardInfo.type2
    } else {
      return rewardInfo.type1
    }
  }, [rewardInfo, curPeoples])

  const [rewardList, setRewardList] = useState([])

  const getMyReward = async () => {
    const res = await axiosApi.referralApi({
      url: '/api/contest/getMyReward',
    })
    if (res.code === 200) {
      setRewardList(res.data)
    }
  }

  const o = useMemo(() => {
    const d = {
      1: t('odyssey:my-participate1'), // 72h第一名
      2: t('odyssey:my-participate2'), // 72h有效参与奖励--加入后有交易量
      3: t('odyssey:my-participate3'), // 全部活动第一名奖励
      4: t('odyssey:my-participate4'), // 全部活动第二名奖励
      5: t('odyssey:my-participate5'), // 全部活动第三名奖励
      6: t('odyssey:my-participate6'), // 全部活动第4-10名奖励
      7: t('odyssey:my-participate7', { claim: reward.totalClaim }), // 全部活动前固定人数奖励，如1级前2500名
      8: t('odyssey:my-participate8'), // 全部活动有效参与奖励---加入后有交易量
    }
    return d
  }, [reward, t])

  const p = {
    1: 'USDT',
    2: t('odyssey:rewards-fee'),
    3: 'USDT',
    4: 'USDT',
    5: 'USDT',
    6: 'USDT',
    7: 'USDT',
    8: t('odyssey:pool-6th-points'),
  }

  useEffect(() => {
    if (referralInfo) {
      getMyReward()
    }
  }, [referralInfo])
  return (
    <div
      id="trading-competition-MyRewards"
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
                      <div className="trading-volume">
                        {e.rewardAmount} {p[e.rewardType]}
                      </div>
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
