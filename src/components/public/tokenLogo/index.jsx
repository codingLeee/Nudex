import { useMemo } from 'react'
import { Avatar } from '@mui/material'

import { useUserStore } from '@/models/useUserStore'
import './style.scss'
import usePairStore from '@/models/usePairStore'

const icons = [
  'ATOM',
  'AVAX',
  'BNB',
  'BTC',
  'CAKE',
  'DOGE',
  'ETH',
  'PEPE',
  'SCR',
  'SOL',
  'STRK',
  'SUI',
  'TIA',
  'USDT',
  'XRP',
]

/**
 * @param {string} pairId - The pair ID.
 * @param {string} type - The type of the logo. 'middle' | 'small' | 'large'.
 * @returns {React.ReactNode} The token logo.
 */
export default function TokenLogo({ pairId, type = 'middle' }) {
  const allTokenList = useUserStore((state) => state.allTokenList)
  const officialPartner = usePairStore((state) => state.officialPartner)
  const symbol = pairId.split('_')[1]
  const token = allTokenList.find((item) => item.name === symbol)
  const size = type === 'middle' ? 32 : type === 'small' ? 24 : 40

  const tokenUrl = useMemo(() => {
    const icon = symbol.toUpperCase().split('-')[0]
    if (['USDT', 'USDC', 'METIS', 'BTC'].includes(icon)) {
      return `/img/${icon}.svg`
    }

    if (icons.includes(icon)) {
      return `/img/coins/${icon}.png`
    }

    return token?.dataurl
  }, [token, symbol])

  return (
    <Avatar
      src={tokenUrl}
      alt={symbol}
      sx={{ width: size, height: size }}
      className={`${type}-logo ${officialPartner(pairId)}-logo`}
    >
      {symbol.slice(0, 1)}
    </Avatar>
  )
}
