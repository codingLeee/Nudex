import { useState, useEffect } from 'react'
import { useBalance, useAccount } from 'wagmi'
import { ethers } from 'ethers'

export default function useMetisBalance() {
  const [balance, setBalance] = useState(0)

  const { address } = useAccount()
  const { data: balanceData, refetch } = useBalance({ chainId: 59902, address })

  useEffect(() => {
    if (balanceData) {
      setBalance(+ethers.formatUnits(balanceData.value, balanceData.decimals))
    }
  }, [balanceData])

  return {
    balance,
    refetch,
  }
}
