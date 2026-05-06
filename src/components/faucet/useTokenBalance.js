import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { useReadContract, useAccount } from 'wagmi'
import { erc20Abi } from 'viem'

export default function useTokenBalance(tokenContractAddress) {
  const [balance, setBalance] = useState(0)
  const { address } = useAccount()

  const { data: balanceData, refetch } = useReadContract({
    abi: erc20Abi,
    address: tokenContractAddress,
    functionName: 'balanceOf',
    args: [address ?? '0x0'],
    chainId: 59902,
  })

  const { data: decimalsData } = useReadContract({
    abi: erc20Abi,
    address: tokenContractAddress,
    functionName: 'decimals',
    chainId: 59902,
  })

  useEffect(() => {
    if (balanceData && decimalsData) {
      const amount = ethers.formatUnits(balanceData, decimalsData)
      setBalance(+amount)
    }
  }, [balanceData, decimalsData])

  return { balance, refetch }
}
