import BigNumber from 'bignumber.js'
import { isNil } from 'lodash/lang'

import { nuvo } from '@/utils/nuvo'

function formatTokenPriceUI(value, decimals = 18, toKMB = false) {
  const _decimals = isNil(decimals) ? 18 : decimals
  if (value === null || value === undefined) {
    return '--'
  }
  const formattedValue = nuvo.formatUnits(value, _decimals)
  const bn = new BigNumber(formattedValue)

  if (bn.isNaN() || bn.isLessThan(0.00000001)) {
    return '0'
  }
  let num
  let suffix = ''
  num = bn.toFixed(2, BigNumber.ROUND_DOWN)
  if (toKMB) {
    if (bn.isGreaterThanOrEqualTo(1000000000)) {
      num = bn.dividedBy(1000000000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = 'B'
    } else if (bn.isGreaterThanOrEqualTo(1000000)) {
      num = bn.dividedBy(1000000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = 'M'
    } else if (bn.isGreaterThanOrEqualTo(1000)) {
      num = bn.dividedBy(1000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = 'K'
    }
  }
  num = addThousandSeparator(num)
  return `${num}${suffix}`
}
function addThousandSeparator(num) {
  const parts = num.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

export default formatTokenPriceUI
