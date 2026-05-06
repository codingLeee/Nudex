import useActivityStore from '@/models/useActivityStore'
import useUserStore from '@/models/useUserStore'
import Prizes from '@/components/trading-competition/Prizes'
import EarlyParticipants from '@/components/trading-competition/EarlyParticipants'
import WinBigPrizes from '@/components/trading-competition/WinBigPrizes'
import TradingOdyssey from '@/components/trading-competition/TradingOdyssey'
import MyRewards from '@/components/trading-competition/MyRewards'
import RankingTable from '@/components/trading-competition/RankingTable'
import Rules from '@/components/trading-competition/Rules'

import './trading-competition.scss'

const TradingCompetitionPage = () => {
  const tradingOdyssey72h = useActivityStore((state) => state.tradingOdyssey72h)
  const referralInfo = useUserStore((state) => state.referralInfo)
  return (
    <div id="trading-competition-page">
      <WinBigPrizes />
      {tradingOdyssey72h === 'end' ? (
        <>
          <Prizes />
          <EarlyParticipants />
          {referralInfo && <MyRewards />}
        </>
      ) : (
        <>
          <EarlyParticipants />
          <Prizes />
        </>
      )}
      <TradingOdyssey />
      {tradingOdyssey72h !== 'notBegin' && <RankingTable />}
      <Rules />
    </div>
  )
}

export default TradingCompetitionPage
