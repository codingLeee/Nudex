import BigNumber from 'bignumber.js'

import { nuvo } from '@/utils/nuvo'

function formatPrecisionUI(value, decimals = 18) {
  if (value === null || value === undefined || value === '-') {
    return '--'
  }
  const currentLang = localStorage.getItem('lang')
  const formattedValue = nuvo.formatUnits(value, decimals)
  const bn = new BigNumber(formattedValue)

  if (bn.isNaN() || bn.isLessThan(0.00000001)) {
    return '0'
  }

  let num
  let suffix = ''

  if (bn.isGreaterThanOrEqualTo(100000000)) {
    num = bn.toFixed(0, BigNumber.ROUND_DOWN)
  } else if (bn.isGreaterThanOrEqualTo(100)) {
    num = bn.toFixed(2, BigNumber.ROUND_DOWN)
  } else if (bn.isGreaterThanOrEqualTo(0.1)) {
    num = bn.toFixed(4, BigNumber.ROUND_DOWN)
  } else if (bn.isGreaterThanOrEqualTo(0.0001)) {
    num = bn.toFixed(6, BigNumber.ROUND_DOWN)
  } else {
    num = bn.toFixed(8, BigNumber.ROUND_DOWN)
  }

  // 移除尾随零，但保留小数点后面的零
  if (num.includes('.')) {
    num = num.replace(/(\.\d*[1-9])0+$|\.0*$/, '$1')
  }

  // Apply suffix if necessary
  // if (bn.isGreaterThanOrEqualTo(1000000)) {
  if (currentLang === 'zh-CN') {
    if (bn.isGreaterThanOrEqualTo(100000000)) {
      num = bn.dividedBy(100000000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = '亿'
    } else if (bn.isGreaterThanOrEqualTo(10000)) {
      num = bn.dividedBy(10000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = '万'
    }
  } else if (currentLang === 'zh-TW') {
    if (bn.isGreaterThanOrEqualTo(100000000)) {
      num = bn.dividedBy(100000000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = '億'
    } else if (bn.isGreaterThanOrEqualTo(10000)) {
      num = bn.dividedBy(10000).toFixed(2, BigNumber.ROUND_DOWN)
      suffix = '萬'
    }
  } else {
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
  // }

  // Apply thousand separator
  num = addThousandSeparator(num)

  return `${num}${suffix}`
}

function addThousandSeparator(num) {
  const parts = num.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}

export default formatPrecisionUI
