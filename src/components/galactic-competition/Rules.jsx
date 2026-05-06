import './Rules.scss'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const Rules = () => {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()

  return (
    <div
      id="galactic-competition-Rules"
      className={cs('rules-section', { 'rules-section-mobile': isMobile })}
    >
      <h1 className="title">{t('galactic:rules-title')}</h1>
      {isMobile ? (
        <img className="line" src="/img/mobile/trading-competition/line-mobile.svg" alt="line" />
      ) : (
        <img className="line" src="/img/trading-competition/line.png" alt="line" />
      )}
      <div className="rules-content">
        <div className="rule">
          <h2>1. {t('galactic:question-1')}</h2>
          <ul>
            <li>· {t('galactic:question1-answer1')} </li>
            <li>· {t('galactic:question1-answer2')} </li>
            <li>· {t('galactic:question1-answer3')}</li>
            <li>&nbsp;&nbsp;a: {t('galactic:question1-answer3-a')}</li>
            <li>&nbsp;&nbsp;b: {t('galactic:question1-answer3-b')}</li>
          </ul>
        </div>

        <div className="rule">
          <h2>2. {t('galactic:question-2')}</h2>
          <ul>
            <li>· {t('galactic:question2-answer1')}</li>
            <li>· {t('galactic:question2-answer2')}</li>
          </ul>
        </div>

        <div className="rule">
          <h2>3. {t('galactic:question-3')}</h2>
          <ul>
            <li>· {t('galactic:question3-answer1')}</li>
            <li>· {t('galactic:question3-answer2')} </li>
          </ul>
        </div>

        <div className="rule">
          <h2>4. {t('galactic:question-4')}</h2>
          <ul>
            <li>· {t('galactic:question4-answer1')}</li>
            <li>· {t('galactic:question4-answer2')}</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Rules
