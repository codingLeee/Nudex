import './Rankings.scss'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useUserStore from '@/models/useUserStore.js'
import { nuvo } from '@/utils/nuvo.js'
import { formatUserName } from '@/utils/commonUtil.js'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function Rankings(props) {
  const { list } = props
  const { t } = useTranslation()
  const userInfo = useUserStore((state) => state.userInfo)
  const { isMobile } = useEnvironmentDetection()

  const showTag = (item) => {
    return item?.ethAddress === userInfo?.loginEthAddress && userInfo?.loginEthAddress
  }

  const Myself = ({ show }) => {
    if (!show) return null
    return (
      <div className="tag">
        <div className="myself-tag">{t('odyssey:myself')}</div>
      </div>
    )
  }

  return (
    <div id="galactic-competition-Rankings" className={cs({ 'rankings-mobile': isMobile })}>
      <div className="h1">{t('odyssey:ranking-title')}</div>
      <div className="h2">{t('odyssey:ranking-subtitle')}</div>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}

      <div className="top-box">
        <div className="top top2">
          <img src="/img/trading-competition/ranking-top2.png" alt="top2" />
          <main>
            <div className={`address ${showTag(list[1]) ? 'myself' : ''}`}>
              <Myself show={showTag(list[1])} />
              {list[1]?.displayName
                ? formatUserName(list[1]?.displayName, 20)
                : nuvo.formatAddress(list[1]?.ethAddress || '')}
            </div>
            <div>$ {nuvo.formatScore(list[1]?.effectiveScore)}</div>
            <span>{t('odyssey:ranking-volume')}</span>
          </main>
        </div>

        <div className="top top1">
          <img src="/img/trading-competition/ranking-top1.png" alt="top1" />
          <main>
            <div className={`address ${showTag(list[0]) ? 'myself' : ''}`}>
              <Myself show={showTag(list[0])} />
              {list[0]?.displayName
                ? formatUserName(list[0]?.displayName, 20)
                : nuvo.formatAddress(list[0]?.ethAddress || '')}
            </div>
            <div>$ {nuvo.formatScore(list[0]?.effectiveScore)}</div>
            <span>{t('odyssey:ranking-volume')}</span>
          </main>
        </div>

        <div className="top top3">
          <img src="/img/trading-competition/ranking-top3.png" alt="top3" />
          <main>
            <div className={`address ${showTag(list[2]) ? 'myself' : ''}`}>
              <Myself show={showTag(list[2])} />
              {list[2]?.displayName
                ? formatUserName(list[2]?.displayName, 20)
                : nuvo.formatAddress(list[2]?.ethAddress || '')}
            </div>
            <div>$ {nuvo.formatScore(list[2]?.effectiveScore)}</div>
            <span>{t('odyssey:ranking-volume')}</span>
          </main>
        </div>
      </div>
    </div>
  )
}
