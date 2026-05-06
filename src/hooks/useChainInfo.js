import { useChains } from 'wagmi'
import { useCallback } from 'react'

export default function useChainInfo() {
  const chains = useChains()

  const getExplorer = useCallback(
    (chainId) => {
      const explorer = chains.find((chain) => chain.id === Number(chainId))

      return explorer?.blockExplorers.default.url
    },
    [chains],
  )

  const getChainLogo = useCallback(
    (chainId) => {
      const chain = chains.find((chain) => chain.id === Number(chainId))
      if (!chain) return '/img/chains/METIS.svg'

      const name = chain.nativeCurrency.symbol.toLowerCase()
      const defaultLogo = /goat|btc/i.test(name)
        ? '/img/chains/GOAT.svg'
        : /eth/i.test(name)
          ? '/img/chains/ETH.svg'
          : /bnb/i.test(name)
            ? '/img/chains/BNB.svg'
            : '/img/chains/METIS.svg'
      return defaultLogo
    },
    [chains],
  )

  return { getExplorer, getChainLogo }
}
