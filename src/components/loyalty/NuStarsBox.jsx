import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import './NuStarsBox.scss'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const NuStars = ({ children, title, subtitle }) => {
  const { isMobile } = useEnvironmentDetection()
  const { i18n } = useTranslation()
  return isMobile ? (
    <div className="NuStars-box-mobile">
      <header>
        <img src="/img/mobile/loyalty/title-bg.svg" alt="header" />
        <span className="title">{title}</span>
        <span className="subtitle">{subtitle}</span>
      </header>
      <img className="top-bottom" src="/img/mobile/loyalty/bg-top.svg" alt="header" />
      <main>
        <div className="content-border">{children}</div>
      </main>
      <img className="top-bottom" src="/img/mobile/loyalty/bg-bottom.svg" alt="header" />
    </div>
  ) : (
    <div className="NuStars-box">
      <header>
        <img src="/img/loyalty/bg-header.svg" alt="header" />
        <span
          className={cs('title', {
            'small-title': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
          })}
        >
          {title}
        </span>
        <span className="subtitle">{subtitle}</span>
      </header>
      <img src="/img/loyalty/bg-top.svg" alt="header" />
      <main>{children}</main>
      <img src="/img/loyalty/bg-bottom.svg" alt="header" />
    </div>
  )
}

export default NuStars
