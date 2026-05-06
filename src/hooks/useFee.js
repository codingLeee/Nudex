import { useMemo } from 'react'

import { useUserStore } from '@/models/useUserStore'
import { nuvo } from '@/utils/nuvo'

/**
 * 获取交易费率
 * @returns {Object} 交易费率对象，包含以下属性：
 * @property {number} taker - taker费率
 * @property {string} takerRatio - taker费率百分比字符串
 * @property {number} maker - maker费率
 * @property {string} makerRatio - maker费率百分比字符串
 */
export default function useFee() {
  const userAssets = useUserStore((state) => state.userAssets)
  const feeList = useUserStore((state) => state.feeList)

  const fee = useMemo(() => {
    const vipLevel = String(userAssets?.vipLevel || 1)
    const item = feeList?.find((e) => e.level === vipLevel)
    let result = {
      taker: 0.002,
      takerRatio: '0.2%',
      maker: 0.0001,
      makerRatio: '0.01%',
    }
    if (item) {
      const takerRatio = nuvo.formatUnits(item.takerRatio)
      const makerRatio = nuvo.formatUnits(item.makerRatio)
      result.taker = Number(takerRatio)
      result.takerRatio = nuvo.mul(takerRatio, 100) + '%'
      result.maker = Number(makerRatio)
      result.makerRatio = nuvo.mul(makerRatio, 100) + '%'
    }
    return result
  }, [feeList, userAssets])

  return fee
}
