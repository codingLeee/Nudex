import { useTranslation } from 'react-i18next'
import { useMemo } from 'react'

import { LANG_LIST } from '@/i18n'

const isGridTradeEnabled = import.meta.env.VITE_GRID_TRADE_ENABLED === 'true'
const isAIEnabled = import.meta.env.VITE_AI_ENABLED === 'true'
const isMainnet = import.meta.env.VITE_NETWORK === 'mainnet'
const isTestnet = import.meta.env.VITE_NETWORK === 'testnet'

const {
  VITE_X_ENGLISH_URL,
  VITE_X_CHINESE_URL,
  VITE_NUVOX_URL,
  VITE_DISCORD_URL,
  VITE_TELEGRAM_URL,
  VITE_LINKEDIN_URL,
  VITE_MEDIUM_URL,
  VITE_TIKTOK_URL,
  VITE_YOUTUBE_URL,
} = import.meta.env

export default function useNavMenu() {
  const { t, i18n } = useTranslation()

  const langName = useMemo(
    () => LANG_LIST.find((item) => item.lang === i18n.language)?.name,
    [i18n.language],
  )

  const market = useMemo(() => {
    return {
      show: true,
      key: 'menu.market',
      display: t('public.market'),
      path: '/market',
    }
  }, [t])

  const notification = useMemo(() => {
    return {
      show: true,
      key: 'menu.notification',
      display: t('notification'),
      path: '/notification',
    }
  }, [t])

  const ai = useMemo(() => {
    return {
      show: true,
      key: 'menu.ai',
      display: 'AI',
      path: '/ai',
      disabled: !isAIEnabled,
    }
  }, [])

  const trade = useMemo(() => {
    return {
      show: true,
      key: 'menu.trade',
      display: t('public.trade'),
      path: isGridTradeEnabled ? '' : '/trade',
      children: isGridTradeEnabled
        ? [
            {
              show: true,
              key: 'menu.spot',
              display: t('public.spot'),
              path: '/trade?mode=spot',
              icon: 'spot',
            },
            {
              show: true,
              key: 'menu.gridBot',
              display: t('public.spotGrid'),
              path: '/trade?mode=grid',
              icon: 'grid',
            },
          ]
        : null,
    }
  }, [t])

  const competition = useMemo(() => {
    return {
      show: !isTestnet,
      key: 'menu.competition',
      display: t('galactic:mainnet-competition'),
      path: '/galactic-competition',
      disabled: isMainnet,
    }
  }, [t])

  const promotions = useMemo(() => {
    return {
      show: true,
      key: 'menu.Promotions',
      display: t('menu.promotions'),
      path: '',
      children: [
        {
          show: true,
          key: 'menu.referral',
          display: t('public.referral'),
          path: '/referral',
          icon: 'Referral',
        },
        {
          show: true,
          key: 'menu.affiliate',
          display: t('affiliate:affiliate'),
          path: '/affiliate',
          icon: 'Affiliate',
        },
        {
          show: true,
          key: 'menu.loyalty',
          display: 'Loyalty',
          path: '/loyalty',
          icon: 'Loyalty',
        },
        {
          show: !isMainnet,
          key: 'menu.trading-odyssey',
          display: t('public.trading-odyssey'),
          path: '/trading-odyssey',
          icon: 'Odyssey',
        },
        {
          show: true,
          key: 'menu.goat-one-piece',
          display: 'Goat One Piece',
          path: '/goat-one-piece',
          icon: 'Goat',
        },
        {
          show: !isMainnet,
          key: 'menu.one-for-one',
          display: '$1 for 1',
          path: '/dollar-1-for-1',
          icon: 'Dollar',
        },
      ].filter((e) => e),
    }
  }, [t])

  const more = useMemo(() => {
    return {
      show: true,
      key: 'menu.more',
      display: t('home.exhibit.more'),
      path: '',
      children: [
        {
          show: true,
          key: 'menu.about',
          display: t('public.about'),
          path: '',
          icon: 'About',
          children: [
            {
              show: true,
              key: 'menu.nuvoPage',
              display: 'NUVO',
              isBlank: true,
              path: 'https://www.nuvosphere.io/',
              icon: 'nuvo',
            },
            {
              show: true,
              key: 'menu.nuvox',
              display: 'NuVOX',
              path: '/about/nuvox',
              icon: 'mark',
            },
            {
              show: false,
              key: 'menu.litepaper',
              display: t('public.litepaper'),
              path: '/about/litepaper',
              icon: 'lite',
            },
          ],
        },

        {
          show: true,
          key: 'menu.community',
          display: t('public.community'),
          path: '',
          icon: 'Community',
          children: [
            {
              show: true,
              key: 'menu.xEnglish',
              display: t('public.xEnglish'),
              isBlank: true,
              path: VITE_X_ENGLISH_URL,
              icon: 'x',
            },
            {
              show: true,
              key: 'menu.xChinese',
              display: t('public.xChinese'),
              isBlank: true,
              path: VITE_X_CHINESE_URL,
              icon: 'x',
            },
            {
              show: true,
              key: 'menu.nuvox-x',
              display: 'Nuvox X',
              isBlank: true,
              path: VITE_NUVOX_URL,
              icon: 'x',
            },
            {
              show: true,
              key: 'menu.discord',
              display: 'Discord',
              isBlank: true,
              path: VITE_DISCORD_URL,
              icon: 'discord',
            },
            {
              show: true,
              key: 'menu.telegram',
              display: 'Telegram',
              isBlank: true,
              path: VITE_TELEGRAM_URL,
              icon: 'tg',
            },
            {
              show: true,
              key: 'menu.linkedin',
              display: 'LinkedIn',
              isBlank: true,
              path: VITE_LINKEDIN_URL,
              icon: 'ins',
            },
            {
              show: true,
              key: 'menu.medium',
              display: 'Medium',
              isBlank: true,
              path: VITE_MEDIUM_URL,
              icon: 'medium',
            },
            {
              show: false,
              key: 'menu.tikTok',
              display: 'TikTok',
              isBlank: true,
              path: VITE_TIKTOK_URL,
              icon: 'tikTok',
            },
            {
              show: true,
              key: 'menu.youtube',
              display: 'YouTube',
              isBlank: true,
              path: VITE_YOUTUBE_URL,
              icon: 'youtube',
            },
          ],
        },
        {
          show: true,
          key: 'menu.blog',
          display: 'Blog',
          path: '/blog',
          icon: 'Blog',
        },
        {
          show: true,
          key: 'menu.learn',
          display: t('public.learn'),
          path: '/learn',
          icon: 'Learn',
        },
        {
          show: true,
          key: 'menu.testnet',
          display: 'Testnet',
          path: 'https://testnet.nudex.io',
          icon: 'Testnet',
          isBlank: true,
        },
      ],
    }
  }, [t])

  const languages = useMemo(() => {
    return {
      show: true,
      key: 'menu.languages',
      display: langName,
      path: '',
      children: LANG_LIST.map((item) => ({
        show: true,
        key: item.lang,
        display: item.name,
        path: '',
        lang: item.lang,
      })),
    }
  }, [langName])

  return {
    trade,
    market,
    promotions,
    competition,
    more,
    languages,
    ai,
    notification,
  }
}
