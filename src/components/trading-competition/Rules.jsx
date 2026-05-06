import './Rules.scss'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const Rules = () => {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()

  return (
    <div
      id="trading-competition-Rules"
      className={cs('rules-section', { 'rules-section-mobile': isMobile })}
    >
      <h1 className="title">{t('odyssey:bullish-title')}</h1>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}
      <div className="rules-content">
        <div className="rule">
          <h2>{t('odyssey:rules-content-title1')}</h2>
          <ul>
            <li>{t('odyssey:rules-content1-h1')} </li>
            <li>{t('odyssey:rules-content1-h2')} </li>
            <li>{t('odyssey:rules-content-content1-h3')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content-content1-h3-a')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content-content1-h3-b')}</li>
          </ul>
        </div>

        <div className="rule">
          <h2>{t('odyssey:rules-content2-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content2-h1')} </li>
            <li>{t('odyssey:rules-content2-h2')} </li>
          </ul>
        </div>

        <div className="rule">
          <h2>{t('odyssey:rules-content3-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content3-h1')} </li>
            <li>{t('odyssey:rules-content3-h2')} </li>
            <li>· {t('odyssey:disclaimer-only')}</li>
            {/* <ul className="nested-list">
              <li>&nbsp;&nbsp; a. 1st Place: $500 USDT (test value)</li>
              <li>&nbsp;&nbsp; b. 2nd Place: $200 USDT (test value)</li>
              <li>&nbsp;&nbsp; c. 3rd Place: $100 USDT (test value)</li>
            </ul> */}
          </ul>
        </div>

        <div className="rule">
          <h2>{t('odyssey:rules-content4-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content4-h1')} </li>
            <li>{t('odyssey:rules-content4-h2')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content4-h2-a')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content4-h2-b')}</li>
            <li>{t('odyssey:rules-content4-h3')} </li>
            <li>{t('odyssey:rules-content4-h4')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content4-h4-a')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content4-h4-b')}</li>
          </ul>
        </div>

        {/* Rule 5 */}
        <div className="rule">
          <h2>{t('odyssey:rules-content5-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content5-h1')} </li>
          </ul>
        </div>

        {/* Rule 6 */}
        <div className="rule">
          <h2>{t('odyssey:rules-content6-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content6-h1')}</li>
            <li> &nbsp;&nbsp;{t('odyssey:rules-content6-h1-a')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content6-h1-b')}</li>
            <li>&nbsp;&nbsp;{t('odyssey:rules-content6-h1-c')}</li>
          </ul>
        </div>
        <div className="rule">
          <h2>{t('odyssey:rules-content7-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content7-h1')} </li>
            <li>{t('odyssey:rules-content7-h2')} </li>
            <li>{t('odyssey:rules-content7-h3')} </li>
          </ul>
        </div>
        <div className="rule">
          <h2>{t('odyssey:rules-content8-title')}</h2>
          <ul>
            <li>{t('odyssey:rules-content8-h1')} </li>
            <li>{t('odyssey:rules-content8-h2')} </li>
            <li>{t('odyssey:rules-content8-h3')} </li>
            <li>{t('odyssey:rules-content8-h4')} </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Rules
