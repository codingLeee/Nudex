import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'

import LayoutRC from './components/layout'
import Fallback from './components/fallback'

const isTestnet = import.meta.env.VITE_NETWORK === 'testnet'

const Home = lazy(() => import('./pages/landingpage'))
const Market = lazy(() => import('./pages/market'))
const Trade = lazy(() => import('./pages/trade'))
const Dashboard = lazy(() => import('./pages/dashboard'))
const Faucet = lazy(() => import('./pages/faucet'))
const Learn = lazy(() => import('./pages/learn/learn'))
const Blog = lazy(() => import('./pages/blog'))
const BlogDetail = lazy(() => import('./pages/blog/BlogDetail'))
const LearnDetail = lazy(() => import('./pages/learn/detail'))
const Notification = lazy(() => import('./pages/notification/notification'))
const NotificationDetail = lazy(() => import('./pages/notification/detail'))
const TermsOfService = lazy(() => import('./pages/termsofservice'))
const PrivacyPolicy = lazy(() => import('./pages/privacypolicy'))
const Components = lazy(() => import('./pages/components'))
const Referral = lazy(() => import('./pages/referral'))
const NewReferral = lazy(() => import('./pages/dollar-1-for-1/referral'))
const LoyaltyPage = lazy(() => import('./pages/loyalty'))
const AffiliatePage = lazy(() => import('./pages/affiliate/affiliate'))
const AffiliatePortal = lazy(() => import('./pages/affiliate-portal'))
const AffiliateJoinPage = lazy(() => import('./pages/affiliate/join'))
const BindReferral = lazy(() => import('./components/public/BindReferral'))
const TradingCompetition = lazy(() => import('./pages/trading-competition/trading-competition'))
const GalacticCompetition = lazy(() => import('./pages/galactic-competition/galactic-competition'))
const AboutLitePaper = lazy(() => import('./pages/about/LitePaper'))
const AboutNuvox = lazy(() => import('./pages/about/nuvox'))
const GoatOnePiece = lazy(() => import('./pages/GoatOnePiece'))
const Ai = lazy(() => import('./pages/ai'))
const TestPage = lazy(() => import('./pages/TestPage'))

export default function Pages() {
  return (
    <Router>
      <LayoutRC>
        <Suspense fallback={<Fallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/market" element={<Market />} />
            <Route path="/trade/:symbol?" element={<Trade />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route path="/faucet" element={<Faucet />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/learn/:id" element={<LearnDetail />} />
            <Route path="/notification" element={<Notification />} />
            <Route path="/notification/:id" element={<NotificationDetail />} />
            <Route path="/referral" element={<Referral />} />
            <Route path="/dollar-1-for-1" element={<NewReferral />} />
            <Route path="/trading-odyssey" element={<TradingCompetition />} />
            {!isTestnet && <Route path="/galactic-competition" element={<GalacticCompetition />} />}
            <Route path="/goat-one-piece" element={<GoatOnePiece />} />
            <Route path="/loyalty" element={<LoyaltyPage />} />
            <Route path="/loyalty/:inviteCode" element={<BindReferral />} />
            <Route path="/referral/:inviteCode" element={<BindReferral />} />
            <Route path="/trading-odyssey/:inviteCode" element={<BindReferral />} />
            <Route path="/t/:media" element={<TradingCompetition />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/affiliate" element={<AffiliatePage />} />
            <Route path="/affiliate/join" element={<AffiliateJoinPage />} />
            <Route path="/affiliate-portal/*" element={<AffiliatePortal />} />
            <Route path="/components" element={<Components />} />
            <Route path="/about/litepaper" element={<AboutLitePaper />} />
            <Route path="/about/nuvox" element={<AboutNuvox />} />
            <Route path="/ai" element={<Ai />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </LayoutRC>
    </Router>
  )
}
