import { useState } from 'react'
import { useSwitchChain, useWatchAsset } from 'wagmi'

import useToast from '@/hooks/useToast'

export default function useAddToWallet() {
  const toast = useToast()
  const [loading, setLoading] = useState(false)
  const { switchChain } = useSwitchChain()
  const { watchAssetAsync } = useWatchAsset()

  const addTokenToWallet = async ({ tokenAddress, symbol }) => {
    setLoading(true)

    try {
      await switchChain({ chainId: 59902 })
      const wasAdded = await watchAssetAsync({
        type: 'ERC20',
        options: {
          address: tokenAddress,
          symbol: symbol,
        },
      })

      if (wasAdded) {
        toast.success('Token successfully added to wallet')
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  return { addTokenToWallet, loading }
}
