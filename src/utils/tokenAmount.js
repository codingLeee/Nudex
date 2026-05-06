import BigNumber from 'bignumber.js'

import { parseToken } from '@/utils/pair'

function formatPriceUI(value, tokenSymbol) {
  if (value === null || value === undefined) {
    return '-'
  }
  const bn = new BigNumber(value)
  if (bn.isNaN() || bn.isLessThan(0.00000001)) {
    return '0'
  }
  let digit = 2
  let num
  if (tokenSymbol) {
    const tokenDigit = new BigNumber(parseToken(tokenSymbol).decimals)
    if (tokenDigit.isLessThanOrEqualTo(5)) {
      digit = Number(tokenDigit)
    } else {
      digit = 6
    }
  }
  num = bn.toFixed(digit, BigNumber.ROUND_DOWN)
  // Remove trailing zeros but keep decimal zeros
  if (num.includes('.')) {
    num = num.replace(/(\.\d*[1-9])0+$|\.0*$/, '$1')
  }
  num = addThousandSeparator(num)

  return num
}

function addThousandSeparator(num) {
  const parts = num.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

export default formatPriceUI
