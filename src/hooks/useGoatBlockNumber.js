import { useBlockNumber } from 'wagmi'

import goatTestnet from '@/config/goatTestnetChain'

export default function useGoatBlockNumber() {
  const { data: blockNumber } = useBlockNumber({
    chainId: goatTestnet.id,
    query: {
      staleTime: 1000 * 60, // 1min
    },
  })

  return blockNumber
}
