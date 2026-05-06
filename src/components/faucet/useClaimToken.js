import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { useWriteContract, useSimulateContract } from 'wagmi'

import { extractErrorMessage } from '@/components/trade/utils/funcs/error'
import useToast from '@/hooks/useToast'

const claimContractAbi = [
  {
    name: 'claimTokens',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [],
    outputs: [],
  },
]

export default function useClaimToken(tokenAddress) {
  const { t } = useTranslation()
  const toast = useToast()

  const { writeContractAsync, isLoading } = useWriteContract()
  const { isSuccess } = useSimulateContract({
    address: tokenAddress,
    abi: claimContractAbi,
    functionName: 'claimTokens',
    chainId: 59902,
  })

  const claimToken = useCallback(async () => {
    const tx = await writeContractAsync({
      address: tokenAddress,
      abi: claimContractAbi,
      functionName: 'claimTokens',
      chainId: 59902,
    }).catch((e) => {
      const msg = extractErrorMessage(e.message)
      toast.error(msg || e.message || e.shortMessage || e?.msg)
    })

    if (tx) {
      console.log('tx', tx)
      toast.success(t('faucet:claimSuccess'))
      return Promise.resolve(tx)
    }

    return Promise.resolve(null)
  }, [writeContractAsync, tokenAddress, toast, t])

  return { claimToken, isLoading, canClaim: isSuccess }
}
