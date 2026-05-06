import { Box } from '@mui/material'

import MarketSummary from '@/components/market/MarketSummary'
import ListingPairs from '@/components/market/ListingPairs'

function MarketPage() {
  return (
    <Box sx={{ padding: { xs: '24px 16px', sm: '24px 40px' } }}>
      <MarketSummary />
      <ListingPairs />
    </Box>
  )
}

export default MarketPage
