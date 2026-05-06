import useGalacticStore from '@/models/useGalacticStore'
import Prizes from '@/components/galactic-competition/Prizes'
import EarlyParticipants from '@/components/galactic-competition/EarlyParticipants'
import WinBigPrizes from '@/components/galactic-competition/WinBigPrizes'
import TradingOdyssey from '@/components/galactic-competition/TradingOdyssey'
import MyRewards from '@/components/galactic-competition/MyRewards'
import RankingTable from '@/components/galactic-competition/RankingTable'
import Rules from '@/components/galactic-competition/Rules'

import './galactic-competition.scss'

const TradingCompetitionPage = () => {
  const galacticStatus = useGalacticStore((state) => state.galacticStatus)
  return (
    <div id="galactic-competition-page">
      <WinBigPrizes />
      <EarlyParticipants />
      <Prizes />
      <TradingOdyssey />
      {galacticStatus !== 'notBegin' && <MyRewards />}
      <RankingTable />
      <Rules />
    </div>
  )
}

export default TradingCompetitionPage
