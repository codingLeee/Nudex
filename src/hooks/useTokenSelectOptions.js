import { useState, useEffect } from 'react'

import { useUserStore, formatToken } from '@/models/useUserStore'

export default function useTokenSelectOptions(tokenType = 'TOKEN') {
  const depositList = useUserStore((state) => state.depositList)
  const [tokenOptions, setTokenOptions] = useState([])

  useEffect(() => {
    const uniqueTokenSymbols = new Set(
      depositList
        .filter((token) => token.tokenSymbol && token.tokenType === tokenType)
        .map((token) => token.tokenSymbol),
    )
    const tokenOptions = Array.from(uniqueTokenSymbols).map((symbol) => {
      const token = formatToken(symbol)
      const url = /USDT|METIS/.test(token) ? `/img/${token}.svg` : undefined
      return {
        id: token,
        value: token,
        url,
        tokenSymbol: symbol,
      }
    })
    setTokenOptions(tokenOptions)
  }, [depositList, tokenType])

  return tokenOptions
}
