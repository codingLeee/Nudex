import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { formatAddress } from '@/utils/commonUtil'
import { useUserStore } from '@/models/useUserStore'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './join.scss'

const AffiliateJoinPage = () => {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const nudexUserInfo = useUserStore((state) => state.userInfo)
  const securityInfo = useUserStore((state) => state.securityInfo)

  const [contact, setContact] = useState('')
  const [email, setEmail] = useState('')
  const [socialMedia, setSocialMedia] = useState('')

  useEffect(() => {
    if (securityInfo?.email) {
      setEmail(securityInfo?.email)
    }
  }, [securityInfo?.email])
  return (
    <div id="page-affiliate-join" className={isMobile ? 'mobile' : ''}>
      <div className="left">
        <div className="title">{t('affiliate:join-the-nudex-partner')}</div>
        <span>{t('affiliate:unlock-the-potential')}</span>
      </div>
      <div className="right">
        <div className="title">{t('affiliate:your-information')}</div>
        <div className="input-box">
          <span>{t('affiliate:your-address')}</span>
          <input type="text" value={formatAddress(nudexUserInfo?.loginEthAddress)} />
        </div>
        <div className="input-box">
          <span>{t('translation:security.email')}</span>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={200}
          />
          {!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email) && (
            <div className="error-box">{t('affiliate:please-enter-a-valid-email-address')}</div>
          )}
        </div>
        <div className="input-box">
          <span>{t('affiliate:other-means-of-contact')}</span>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            maxLength={200}
          />
        </div>
        <div className="input-box">
          <span>{t('affiliate:social-media-channel')}</span>
          <input
            type="text"
            value={socialMedia}
            onChange={(e) => setSocialMedia(e.target.value)}
            maxLength={200}
          />
        </div>
        <div className="join">{t('affiliate:submit')}</div>
      </div>
    </div>
  )
}

export default AffiliateJoinPage
