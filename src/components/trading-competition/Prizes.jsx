import { Tooltip } from '@mui/material'
import './Prizes.scss'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import useActivityStore from '@/models/useActivityStore.js'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const PersonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="none">
    <path
      d="M7.39896 7.47807C9.00325 7.30092 10.3022 6.00181 10.4793 4.39733C10.7121 2.28501 9.06567 0.5 7.00084 0.5C5.0676 0.5 3.50042 2.06568 3.50042 3.99916V4.00084C3.50042 6.06592 5.2869 7.71089 7.39896 7.47807ZM7.00084 8.50048C4.66442 8.50048 0 9.84008 0 12.5007V14.0006C0 14.2773 0.224364 14.5 0.499337 14.5H13.5007C13.7773 14.5 14 14.2756 14 14.0006V12.5007C14.0017 9.84177 9.33727 8.50048 7.00084 8.50048Z"
      fill="currentColor"
    />
  </svg>
)

export default function Prizes() {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()
  const curPeoples = useActivityStore((state) => state.curPeoples)
  const rewardInfo = useActivityStore((state) => state.rewardInfo)

  const [activeReward, setActiveReward] = useState(rewardInfo.type1)

  const [activeNone, setActiveNone] = useState(true)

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

  useEffect(() => {
    setActiveReward(reward)
  }, [reward])

  const pools = useMemo(() => {
    return [
      {
        img: `/img/trading-competition/${isMobile && 'mobile-'}prize-pool/1.svg`,
        prize: activeReward.rank1Amount + ' USDT',
        place: t('odyssey:pool-1st'),
        question: t('odyssey:pool-1st-question'),
      },
      {
        img: `/img/trading-competition/${isMobile && 'mobile-'}prize-pool/2.svg`,
        prize: activeReward.rank2Amount + ' USDT',
        place: t('odyssey:pool-2nd'),
        question: t('odyssey:pool-2nd-question'),
      },
      {
        img: `/img/trading-competition/${isMobile && 'mobile-'}prize-pool/3.svg`,
        prize: activeReward.rank3Amount + ' USDT',
        place: t('odyssey:pool-3rd'),
        question: t('odyssey:pool-3rd-question'),
      },
      {
        img: `/img/trading-competition/${isMobile && 'mobile-'}prize-pool/4.svg`,
        prize: activeReward.rank4To10Amount + ' USDT',
        place: t('odyssey:pool-4th'),
        question: t('odyssey:pool-4th-question'),
      },
      {
        img: `/img/trading-competition/${isMobile && 'mobile-'}prize-pool/5.svg`,
        prize: activeReward.otherAmount + 'USDT',
        place: t('odyssey:pool-5th', { total: activeReward.totalClaim.toLocaleString() }),
        question: t('odyssey:pool-5th-question', {
          total: activeReward.totalClaim.toLocaleString(),
        }),
      },
      {
        img: `/img/trading-competition/${isMobile && 'mobile-'}prize-pool/6.svg`,
        prize: activeReward.participate + t('odyssey:pool-6th-points'),
        place: t('odyssey:pool-6th'),
        question: t('odyssey:pool-6th-tip'),
      },
    ]
  }, [activeReward, t])

  const prizes = useMemo(() => {
    return [
      { person: rewardInfo.type1.totaMinUsers, usdt: rewardInfo.type1.totalAmount },
      { person: rewardInfo.type2.totaMinUsers, usdt: rewardInfo.type2.totalAmount },
      { person: rewardInfo.type3.totaMinUsers, usdt: rewardInfo.type3.totalAmount },
      { person: rewardInfo.type4.totaMinUsers, usdt: rewardInfo.type4.totalAmount },
    ]
  }, [rewardInfo])

  const updateActiveReward = (person) => {
    setActiveNone(false)
    if (rewardInfo.type4.totaMinUsers === person) {
      setActiveReward(rewardInfo.type4)
    } else if (rewardInfo.type3.totaMinUsers === person) {
      setActiveReward(rewardInfo.type3)
    } else if (rewardInfo.type2.totaMinUsers === person) {
      setActiveReward(rewardInfo.type2)
    } else if (rewardInfo.type1.totaMinUsers === person) {
      setActiveReward(rewardInfo.type1)
    }
  }

  const range = useMemo(() => {
    let max
    let coefficient
    if (curPeoples >= rewardInfo.type4.totaMinUsers) {
      max = rewardInfo.type4.totaMinUsers
      coefficient = 98
    } else if (curPeoples >= rewardInfo.type3.totaMinUsers) {
      max = rewardInfo.type3.totaMinUsers
      coefficient = 64
    } else if (curPeoples >= rewardInfo.type2.totaMinUsers) {
      max = rewardInfo.type2.totaMinUsers
      coefficient = 32
    } else {
      max = rewardInfo.type2.totaMinUsers
      coefficient = 32
    }
    return (curPeoples / max) * coefficient
  }, [rewardInfo, curPeoples])

  return (
    <div id="trading-competition-Prizes" className={isMobile ? 'mobile' : ''}>
      <div className="h1">{t('odyssey:pool-title')}</div>
      <div className="h2">{t('odyssey:pool-subtitle')}</div>
      <img
        className="line"
        src={`/img/trading-competition/line${isMobile ? '-mobile' : ''}.png`}
        alt="line"
      />
      <div className="big-box">
        <div className="top-box">
          <div className="left-box">
            <div className="t1">{curPeoples.toLocaleString()}</div>
            <div className="t2">
              <span>{t('odyssey:pool-number')}</span>
              <Tooltip title={t('odyssey:disclaimer-only')} placement="top">
                <img src="/img/trading-competition/prize-pool/question.svg" alt="question" />
              </Tooltip>
            </div>
          </div>
          <div className="right-box">
            <div className="t1">{reward.totalAmount.toLocaleString()} USDT</div>
            <div className="t2">{t('odyssey:pool-amount')}</div>
          </div>
        </div>
        <div className="progressbar">
          <div className="bar" style={{ width: `${range >= 100 ? 100 : range + 1}%` }}></div>
          <div className="prizes">
            {prizes.map((e) => (
              <div
                className="prize"
                key={e.person}
                style={{ color: curPeoples >= e.person ? '#fff' : '#909090' }}
              >
                <div className="l1">
                  <span>{e.person.toLocaleString()}</span>
                  <PersonIcon />
                </div>
                <div className="l2" onClick={() => updateActiveReward(e.person)}>
                  {activeNone ? (
                    <Tooltip
                      title={t('odyssey:pool-click-tip')}
                      placement="top"
                      slotProps={{
                        tooltip: { sx: { minWidth: '389px' } },
                      }}
                    >
                      {curPeoples >= e.person ? (
                        <img
                          src="/img/trading-competition/prize-pool/achieved.svg"
                          alt="achieved"
                        />
                      ) : (
                        <img src="/img/trading-competition/prize-pool/miss.svg" alt="miss" />
                      )}
                    </Tooltip>
                  ) : (
                    <Tooltip
                      title={t('odyssey:pool-active-tip')}
                      placement="top"
                      slotProps={{
                        tooltip: { sx: { minWidth: '389px' } },
                      }}
                    >
                      {e.person === activeReward.totaMinUsers ? (
                        <img src="/img/trading-competition/prize-pool/active.svg" alt="active" />
                      ) : curPeoples >= e.person ? (
                        <img
                          src="/img/trading-competition/prize-pool/achieved.svg"
                          alt="achieved"
                        />
                      ) : (
                        <img src="/img/trading-competition/prize-pool/miss.svg" alt="miss" />
                      )}
                    </Tooltip>
                  )}
                </div>
                <div className="l3">{e.usdt.toLocaleString()} USDT</div>
              </div>
            ))}
          </div>
          <Tooltip
            title={t('odyssey:pool-click-icon-tip')}
            placement="top"
            slotProps={{
              tooltip: { sx: { minWidth: '389px' } },
            }}
          >
            {activeNone ? (
              <img
                style={{ left: `${range >= 95 ? 95 : range}%` }}
                className="on-going"
                src="/img/trading-competition/prize-pool/on-going-active.svg"
                alt="on going"
              />
            ) : (
              <img
                onClick={() => {
                  setActiveNone(true)
                  setActiveReward(reward)
                }}
                style={{ left: `${range >= 95 ? 95 : range}%` }}
                className="on-going"
                src="/img/trading-competition/prize-pool/on-going.svg"
                alt="on going"
              />
            )}
          </Tooltip>
        </div>

        <div className="h1" style={{ marginTop: isMobile ? '77px' : '137px' }}>
          {t('odyssey:pool-prizes')}{' '}
        </div>
        <div className="h2">{t('odyssey:pool-participate-prize')} </div>
        <img
          className="line"
          src={`/img/trading-competition/line${isMobile ? '-mobile' : ''}.png`}
          alt="line"
        />

        <div className="pool">
          <div className="pool-top">
            {t('odyssey:pool-top-ten-bonus', { claim: activeReward.totalClaim.toLocaleString() })}
          </div>
          <div className="pool-box">
            {pools.map((e) => (
              <div
                className="pool-item"
                key={e.place}
                style={{ backgroundImage: `url("${e.img}")` }}
              >
                <p>{e.prize}</p>
                <div className="place">
                  <span>{e.place}</span>

                  <Tooltip title={e.question} placement="top">
                    <img src="/img/trading-competition/prize-pool/question.svg" alt="question" />
                  </Tooltip>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
