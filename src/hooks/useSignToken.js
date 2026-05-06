import { useTranslation } from 'react-i18next'
import { useSignTypedData, useSwitchChain } from 'wagmi'

import useToast from './useToast'

import { signAuthorize, fetchSignContent } from '@/apis'

const chainId = import.meta.env.VITE_CHAIN_ID

const approveTypes = {
  EIP712Domain: [
    { name: 'name', type: 'string' },
    { name: 'version', type: 'string' },
    { name: 'chainId', type: 'uint256' },
    { name: 'verifyingContract', type: 'address' },
  ],
  ApproveDelegate: [
    { name: 'from', type: 'address' },
    { name: 'to', type: 'address' },
    { name: 'inscription', type: 'string' },
    { name: 'amount', type: 'string' },
  ],
}

const revokeTypes = {
  EIP712Domain: [
    { name: 'name', type: 'string' },
    { name: 'version', type: 'string' },
    { name: 'chainId', type: 'uint256' },
    { name: 'verifyingContract', type: 'address' },
  ],
  RevokeDelegate: [
    { name: 'from', type: 'address' },
    { name: 'to', type: 'address' },
    { name: 'inscription', type: 'string' },
  ],
}

export default function useSignToken() {
  const { signTypedDataAsync } = useSignTypedData()
  const { t } = useTranslation()
  const toast = useToast()
  const { switchChainAsync } = useSwitchChain()

  async function sign(data, amount) {
    const domain = {
      name: 'NudexAuthorize',
      version: '1',
      chainId,
      verifyingContract: data.contractAddress,
    }

    const types = amount ? approveTypes : revokeTypes
    const primaryType = amount ? 'ApproveDelegate' : 'RevokeDelegate'

    const inscription = data.ticker.split('_')[1]
    const message = {
      from: data.from,
      to: data.to,
      inscription,
      ...(amount && { amount }),
    }

    await switchChainAsync({ chainId: Number(chainId) }).catch((e) => {
      console.log(e)
    })

    const signature = await signTypedDataAsync({
      domain,
      types,
      primaryType,
      message,
    }).catch((e) => {
      console.log(e)
    })

    return signature
  }

  const signToken = async (ticker, amt, authType = 'trade') => {
    try {
      const data = await fetchSignContent({
        ticker,
        authType,
      })

      if (data) {
        const signature = await sign(data, amt)

        if (!signature) {
          toast.error(t('deposit.userRejicted'))
          return
        }

        const txHash = await signAuthorize({
          signature,
          ticker,
          chainId,
          isRevoke: amt === undefined, // 是否取消授权
          amt,
          type: '712',
          authType,
        })

        if (txHash) {
          return txHash
        }
      }
    } catch (error) {
      toast.error(error.msg)
    }
    return false
  }

  const unsignToken = async (ticker) => {
    return signToken(ticker, undefined)
  }

  return {
    signToken,
    unsignToken,
  }
}
