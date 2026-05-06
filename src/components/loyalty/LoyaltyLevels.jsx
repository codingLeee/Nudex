import { useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import cs from 'classnames'

import useIsLogin from '@/hooks/nudex/useIslogin'
import { nuvoLogin, nuvo } from '@/utils/nuvo'
import NuStarsBox from '@/components/loyalty/NuStarsBox'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './LoyaltyLevels.scss'

const LoyaltyLevels = (props) => {
  const { totalNuStars } = props
  const { isMobile } = useEnvironmentDetection()
  const { t, i18n } = useTranslation()
  const isLogin = useIsLogin()
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentLevel, setCurrentLevel] = useState('')
  const [currentLevelIndex, setCurrentLevelIndex] = useState(10)
  const [progress, setProgress] = useState(0)
  const [startPoints, setStartPoints] = useState(0)
  const [endPoints, setEndPoints] = useState(0)
  const handleLoadedData = () => {
    setIsLoaded(true)
  }
  const levels = [
    { name: t('loyalty:lv10'), points: [75001, Infinity] },
    { name: t('loyalty:lv9'), points: [50001, 75000] },
    { name: t('loyalty:lv8'), points: [35001, 50000] },
    { name: t('loyalty:lv7'), points: [20001, 35000] },
    { name: t('loyalty:lv6'), points: [10001, 20000] },
    { name: t('loyalty:lv5'), points: [5001, 10000] },
    { name: t('loyalty:lv4'), points: [2501, 5000] },
    { name: t('loyalty:lv3'), points: [1001, 2500] },
    { name: t('loyalty:lv2'), points: [501, 1000] },
    { name: t('loyalty:lv1'), points: [1, 500] },
  ]
  useEffect(() => {
    const userLevel = levels.find(
      (level) => totalNuStars >= level.points[0] && totalNuStars <= level.points[1],
    )
    if (userLevel) {
      setCurrentLevel(userLevel.name)
      const levelIndex = levels.indexOf(userLevel)
      setCurrentLevelIndex(levelIndex)
      console.log('levelIndex', userLevel)
      const start = userLevel.points[0]
      const end = levels[levelIndex]?.points[1] || Infinity
      setStartPoints(start)
      setEndPoints(end)
      const calculatedProgress =
        end === Infinity ? 100 : ((totalNuStars - start) / (end - start)) * 100
      setProgress(Math.min(100, calculatedProgress))
    } else {
      setCurrentLevel(0)
      setProgress(0)
      setStartPoints(0)
      setEndPoints(0)
    }
  }, [totalNuStars, levels, t])
  return (
    <NuStarsBox title={t('loyalty:loyalty-levels')} subtitle={t('loyalty:level-subtitle')}>
      <div className={cs('level-boxes', { 'level-boxes-mobile': isMobile })}>
        {isMobile && <span className="subtitle">{t('loyalty:level-subtitle')}</span>}
        <div
          className={cs('left-table', {
            'small-left-table': ['zh-TW', 'zh-CN'].includes(i18n.language),
          })}
        >
          <div className="table-container">
            <table
              className={cs('custom-table', {
                'small-custom-table': !['zh-TW', 'zh-CN'].includes(i18n.language),
              })}
            >
              <thead>
                <tr>
                  <th>{t('loyalty:level-tier')}</th>
                  <th>{t('loyalty:points-NuStar')}</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((level, index) => (
                  <tr
                    key={index}
                    className={index === currentLevelIndex && isLogin ? 'highlight-row' : ''}
                  >
                    <td>{level.name}</td>
                    <td>
                      {level.points[0]}
                      {level.points[1] === Infinity ? '+' : '-' + level.points[1]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="right-board">
          <div className="my-level">
            <div className={`title ${isLogin ? 'unLogin' : ''}`}>
              {isLogin ? (
                <>
                  {t('loyalty:my-level')}:{' '}
                  {currentLevel ? <span className="level">{currentLevel}</span> : '--'}
                </>
              ) : (
                <Trans i18nKey="loyalty:connectWalletMessage">
                  <span className="connect" onClick={nuvoLogin}></span>{' '}
                </Trans>
              )}
            </div>
            <div className="upgrade-box">
              <div className="info">
                {t('loyalty:upgrade-requires', {
                  amount:
                    isLogin && totalNuStars > 0
                      ? nuvo.formatNumber(endPoints - totalNuStars)
                      : '--',
                })}
              </div>
              <div className="upgrade-bar">
                <div
                  className="bar"
                  style={{
                    width: `${progress}%`,
                  }}
                ></div>
              </div>
              <div className="sign">
                <div>{startPoints || '-'}</div>
                <div>{endPoints || '-'}</div>
              </div>
            </div>
          </div>
          <video
            className="cosmonaut"
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            onLoadedData={handleLoadedData}
            style={{
              display: isLoaded ? 'block' : 'none',
            }}
          >
            <source src="/img/loyalty/hxx.mp4" type="video/mp4" />
          </video>
          {/* <img className="cosmonaut" src="/img/loyalty/narrow.webp" alt="cosmonaut" /> */}
          {/* <img className="cosmonaut" src="/img/loyalty/cosmonaut.png" alt="cosmonaut" /> */}
        </div>
      </div>
    </NuStarsBox>
  )
}

export default LoyaltyLevels
