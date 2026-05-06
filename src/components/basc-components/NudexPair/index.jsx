import { Tooltip, Typography } from '@mui/material'
import { useMemo } from 'react'

import { getPair } from '@/utils/pair'

export default function NudexPair({ pairId, hideTokenB = false, fontSize = 14, fontWeight = 500 }) {
  const formatTitle = useMemo(() => {
    const pair = getPair(pairId)
    if (pair.pair.includes('...')) {
      if (hideTokenB) {
        return pair.tokenASymbol
      } else {
        return pair.pairOriginal
      }
    }
    return ''
  }, [pairId, hideTokenB])

  return (
    <Typography fontSize={fontSize} fontWeight={fontWeight}>
      <Tooltip placement="top" title={formatTitle}>
        <span>{getPair(pairId).tokenA}</span>
      </Tooltip>
      {!hideTokenB && <span>/{getPair(pairId).tokenB}</span>}
    </Typography>
  )
}
