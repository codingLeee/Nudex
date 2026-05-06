const pageConfigs = {
  learn: {
    title: 'NuDEX Academy | Learn AI-Driven DeFi Trading & Platform Guides',
    description:
      'Explore NuDEX Exchange academy for comprehensive guides on AI-driven DeFi trading, platform features, and use cases. Enhance your trading skills today.',
    ogTitle: 'NuDEX Exchange Academy | Learn AI DeFi Trading',
    ogDescription: 'Guides on AI-powered DeFi strategies and using NuDEX features.',
    ogType: 'article',
    h1: 'NuDEX Academy: Master AI-Driven DeFi Trading',
  },
  market: {
    title: 'NuDEX Market | Real-Time Token Prices & Trading Pairs',
    description:
      'Access real-time token prices and trading pairs on NuDEX Market. Trade across multiple chains with AI-powered insights and full asset control.',
    ogTitle: 'NuDEX Exchange Token Market',
    ogDescription: 'Track token prices and discover assets to trade securely on NuDEX Exchange.',
    ogType: 'website',
    h1: 'NuDEX Market: Real-Time Token Prices & Trading Pairs',
  },
  ai: {
    title: 'NuDEX AI | Intelligent Trading Tools for DeFi Traders',
    description: `Discover NuDEX Exchange AI's intelligent trading tools, including task automation, multi-language support, image generation, and code snippets to enhance your DeFi trading experience.`,
    ogTitle: 'NuDEX AI Tools for Traders',
    ogDescription: 'Smart DeFi tools including automation, code, image, and language utilities.',
    ogType: 'website',
    h1: 'NuDEX AI: Intelligent Trading Tools for DeFi Traders',
  },
  referral: {
    title: 'NuDEX Referral Program | Earn Rewards by Inviting Friends',
    description:
      'Join the NuDEX Exchange Referral Program and earn rewards by inviting friends. Benefit from a multi-level referral system with up to 100% trading volume rewards.',
    ogTitle: 'Refer & Earn with NuDEX',
    ogDescription: 'Invite friends and earn up to 6-levels of trading commissions.',
    ogType: 'website',
    h1: 'NuDEX Referral Program: Invite & Earn Rewards',
  },
  affiliate: {
    title: 'NuDEX Affiliate Program | Promote & Earn High Commissions',
    description:
      'Become a NuDEX affiliate and earn high commissions by promoting our decentralized exchange. Unlock the potential of DeFi with our rewarding program.',
    ogTitle: 'Become a NuDEX Affiliate',
    ogDescription: 'Promote NuDEX Exchange and earn recurring commissions.',
    ogType: 'website',
    h1: 'NuDEX Affiliate Program: Invite & Earn Rewards',
  },
  loyalty: {
    title: 'NuDEX Galaxy Club | Earn NuStars & Unlock Exclusive Rewards',
    description:
      'Join the NuDEX Galaxy Club to earn NuStars through trading, staking, and community activities. Unlock exclusive rewards and benefits.',
    ogTitle: 'NuDEX Galaxy Club | Loyalty Rewards',
    ogDescription: 'Earn NuStars and unlock exclusive benefits through engagement.',
    ogType: 'website',
    h1: 'NuDEX Galaxy Club: Earn NuStars & Exclusive Rewards',
  },
  blog: {
    title: 'NuDEX Blog | Insights on AI, DeFi, and Market Trends',
    description:
      'Stay updated with the latest insights on AI, DeFi, and market trends through the NuDEX Blog. Enhance your trading knowledge and strategies.',
    ogTitle: 'NuDEX Blog | AI & Market Strategies',
    ogDescription: 'Latest insights and trends from the world of AI, DeFi, and Web3.',
    ogType: 'website',
    h1: 'NuDEX Blog: AI, DeFi, and Market Insights',
  },
  'terms-of-service': {
    title: 'NuDEX Terms of Service | Platform Usage Agreement',
    description: `Read NuDEX Exchange's official terms and conditions for using our trading platform.`,
    ogTitle: 'NuDEX Terms of Service',
    ogDescription: 'Understand the policies governing your use of NuDEX.',
    ogType: 'website',
    h1: 'NuDEX Exchange Terms of Service',
  },
  'privacy-policy': {
    title: 'NuDEX Privacy Policy | Your Data, Your Rights',
    description:
      'Review how NuDEX Exchange collects, protects, and uses your data in compliance with privacy regulations.',
    ogTitle: 'NuDEX Privacy Policy',
    ogDescription: 'How NuDEX protects and handles your personal data.',
    ogType: 'website',
    h1: 'NuDEX Privacy Policy',
  },
  'about/litepaper': {
    title: 'NuDEX Litepaper | Vision & Architecture of AI-Powered DEX',
    description:
      'Read the NuDEX Litepaper to understand the architecture behind our AI-powered, privacy-first decentralized exchange. Learn how ZKM tech secures trading without compromising speed.',
    ogTitle: 'NuDEX Litepaper | AI-Powered DEX Architecture',
    ogDescription:
      'Discover how NuDEX uses Zero-Knowledge MIPS for secure, high-speed decentralized trading.',
    ogType: 'website',
    h1: 'NuDEX Litepaper: The Vision Behind the Platform',
  },
  'about/nuvox': {
    title: 'Meet Nuvox | The Friendly Face of NuDEX Community',
    description:
      'Nuvox is your crypto sidekick in the NuDEX community—fun, animated, and always ready to help you navigate the DeFi universe. From noob to ninja, Nuvox is here for you.',
    ogTitle: `Nuvox | NuDEX's Community Helper`,
    ogDescription: `Discover Nuvox—your helpful DeFi guide and the face of NuDEX's animated community experience.`,
    ogType: 'website',
    h1: 'Meet Nuvox: Your Crypto Sidekick',
  },
  'trade/BTCUSDT': {
    title: 'Trade BTC/USDT | NuDEX Exchange',
    description:
      'Execute secure and seamless BTC/USDT trades on NuDEX Exchange. Leverage AI-driven tools for optimized trading strategies.',
    ogTitle: 'Trade BTC/USDT | NuDEX Exchange',
    ogDescription:
      'Secure, fast, and private BTC/USDT trading powered by AI and zero-knowledge technology.',
    ogType: 'website',
    h1: 'Trade BTC/USDT on NuDEX Exchange',
  },
}

export default async function handler(req, res) {
  const { path } = req.query

  const config = pageConfigs[path] || {
    title: 'NuDEX Exchange | Secure, Private, AI-Powered Trading',
    description:
      'Trade Bitcoin, Ethereum, and tokens seamlessly on NuDEX Exchange. Experience secure, AI-driven, multi-chain trading with full asset control.',
    ogTitle: 'NuDEX Exchange | Secure, Private, AI-Powered Trading',
    ogDescription:
      'Trade Bitcoin, Ethereum, and tokens with blazing-fast execution, privacy tech, and full asset control.',
    ogType: 'website',
    h1: 'NuDEX Exchange: Secure, Private, AI-Powered Trading',
  }

  const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${config.title}</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <link rel="canonical" href="https://nudex.io">
          <link rel="icon" href="/favicon.ico" type="image/x-icon">
          <meta name="description" content="${config.description}" />
          <meta property="og:title" content="${config.ogTitle}" />
          <meta property="og:description" content="${config.ogDescription}" />
          <meta property="og:url" content="https://nudex.io/${path}" />
          <meta property="og:image" content="https://nudex.io/share-graphic-1.png" />
          <meta property="og:type" content="${config.ogType}" />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@udex_official" />
          <meta name="twitter:creator" content="@udex_official" />
          <meta name="twitter:title" content="${config.ogTitle}" />
          <meta name="twitter:description" content="${config.ogDescription}" />
          <meta name="twitter:image" content="https://nudex.io/share-graphic-1.png" />
        </head>
        <body>
          <h1>${config.h1}</h1>
        </body>
      </html>
    `

  res.setHeader('Content-Type', 'text/html')
  res.send(html)
}
