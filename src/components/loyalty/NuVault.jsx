import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import NuStarsBox from '@/components/loyalty/NuStarsBox'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './NuVault.scss'

const NuVault = () => {
  const { t, i18n } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const redeemList = [
    {
      name: t('loyalty:hoodies'),
      redeemImg: '/img/loyalty/redeem-rewards/hoodies.png',
      listStatus: false,
    },
    {
      name: t('loyalty:fee-discount'),
      redeemImg: '/img/loyalty/redeem-rewards/fee-discount.svg',
      listStatus: false,
    },
    {
      name: 'USDT',
      redeemImg: '/img/loyalty/redeem-rewards/USDT.svg',
      listStatus: false,
    },
    {
      name: t('loyalty:24-fee'),
      redeemImg: '/img/loyalty/redeem-rewards/free.svg',
      listStatus: false,
    },
    {
      name: t('loyalty:limited-edition-nft'),
      redeemImg: '/img/loyalty/redeem-rewards/NFT.png',
      listStatus: false,
    },
    {
      name: t('loyalty:private-events'),
      redeemImg: '/img/loyalty/redeem-rewards/events.png',
      listStatus: false,
    },
    {
      name: t('loyalty:Nuvo-token'),
      redeemImg: '/img/loyalty/redeem-rewards/NuToken.svg',
      listStatus: false,
    },
    {
      name: t('loyalty:profile-badges'),
      redeemImg: '/img/loyalty/redeem-rewards/badge.png',
      listStatus: false,
    },
    {
      name: t('loyalty:stickers'),
      redeemImg: '/img/loyalty/redeem-rewards/Nudexs.png',
      listStatus: false,
    },
  ]
  return (
    <NuStarsBox title={t('loyalty:redeem-rewards')} subtitle={t('loyalty:explore-rewards')}>
      {isMobile && <span className="mobile-subtitle">{t('loyalty:explore-rewards')}</span>}
      <div className={cs('redeem-rewards', { 'redeem-rewards-mobile': isMobile })}>
        {redeemList.map((e, index) => (
          <div className={`redeem-box redeem-${index + 1}`} key={index}>
            <div className="img-box">
              <img src={e.redeemImg} alt="card" />
            </div>
            <div
              className={cs('name', {
                'small-name': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
              })}
            >
              {e.name}
            </div>
            <div className="coming-btn">{t('loyalty:coming-soon')}</div>
          </div>
        ))}
      </div>
    </NuStarsBox>
  )
}

export default NuVault
