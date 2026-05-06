import Big from 'bignumber.js'
import FingerprintJS from '@fingerprintjs/fingerprintjs'
import { UAParser } from 'ua-parser-js'
import { toUtf8Bytes, sha512 } from 'ethers'

// 保留小数点 36 位
Big.DP = 36

export const nuvoLogin = async () => {
  // const oauth2 = document.querySelector('#Oauth2')
  // oauth2.style.display = 'flex'

  const eventChannel = new BroadcastChannel('nudex')
  eventChannel.postMessage({ event: 'login' })
}

const xorString = (content, char) => {
  let result = ''
  for (let i = 0; i < content.length; i++) {
    let char1 = content.charCodeAt(i)
    let xorResult = char1 ^ char
    result += String.fromCharCode(xorResult)
  }
  return result
}

// const xorDecode = (content, char) => {
//   let result = ''
//   for (let i = 0; i < content.length; i++) {
//     let char1 = content.charCodeAt(i)
//     let xorResult = char1 ^ char
//     result += String.fromCharCode(xorResult)
//   }
//   return result
// }

const base64Encode = (content) => {
  let encoder = new TextEncoder()
  let bytes = encoder.encode(content)
  let binary = String.fromCharCode.apply(null, bytes)
  return btoa(binary)
}

// const base64Decode = (content) => {
//   let decodedData = atob(content)
//   let byteArray = new Uint8Array(decodedData.length)
//   for (let i = 0; i < decodedData.length; i++) {
//     byteArray[i] = decodedData.charCodeAt(i)
//   }
//   let decoder = new TextDecoder('utf-8')
//   return decoder.decode(byteArray)
// }

export const getFingerprintCode = async (code) => {
  const parser = new UAParser(navigator.userAgent)
  // https://fingerprintjs.github.io/fingerprintjs/
  const fingerprint = await FingerprintJS.load()
  // 获取指纹信息
  const fp = await fingerprint.get()
  const ua = parser.getResult()
  console.log('Fingerprint:', fp.visitorId, fp)
  console.log('UAParser:', ua)
  const rawParam = {
    code,
    userAgent: ua.ua,
    screenResolution: JSON.stringify([screen.width, screen.height]),
    platform: fp.components.platform.value,
    canvasInfo: sha512(toUtf8Bytes(fp.components.canvas.value.geometry)),
    timezone: fp.components.timezone.value,
    visitorIdF: fp.visitorId,
    confidence: JSON.stringify(fp.confidence),
    browser: ua.browser.name,
    browserVersion: ua.browser.version,
    isMobile: ua.device.type === 'mobile',
    os: ua.os.name,
    osVersion: ua.os.version,
    engine: ua.engine.name,
  }
  const rawParamString = JSON.stringify(rawParam)
  const xorChar = 1
  const xorResult = xorString(rawParamString, xorChar)
  const base64Result = base64Encode(xorResult)
  return base64Result
  // const loginParam = {
  //   code: base64Result,
  // }
  // console.log('verify', JSON.parse(xorDecode(base64Decode(loginParam.code), xorChar)))
}

export const nuvo = {
  formatScore(score) {
    if (Number(score)) {
      return Number(Number(score)?.toFixed(2)).toLocaleString()
    }
    return '0'
  },
  firstUpper(s) {
    return s.slice(0, 1).toUpperCase() + s.slice(1).toLowerCase()
  },

  formatAddress(address) {
    return address.slice(0, 6) + '...' + address.slice(-4)
  },

  formatUnits(value, decimals = 18) {
    let result = '0'
    try {
      result = this.div(value, new Big(10).pow(decimals))
    } catch (error) {
      console.error('formatUnits', error)
    }
    return result
  },

  parseUnits(value, decimals = 18) {
    let result = '0'
    try {
      result = this.mul(value, new Big(10).pow(decimals))
    } catch (error) {
      console.error('parseUnits', error)
    }
    return result
  },

  usd(n = 0) {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    })
    return formatter.format(n)
  },

  // 乘法 multiply
  mul(a = 0, b = 0) {
    try {
      a = new Big(a)
      b = new Big(b)
      const total = a.times(b)
      return total.toFixed()
    } catch (error) {
      return 0
    }
  },

  // 加法 add
  add(a = 0, b = 0) {
    try {
      a = new Big(a)
      b = new Big(b)
      const total = a.plus(b)
      return total.toFixed()
    } catch (error) {
      return 0
    }
  },

  // 减法 subtract
  sub(a = 0, b = 0) {
    try {
      a = new Big(a)
      b = new Big(b)
      const total = a.minus(b)
      return total.toFixed()
    } catch (error) {
      return 0
    }
  },

  // 除法 divide
  div(a = 0, b = 1, decimals) {
    try {
      a = new Big(a)
      b = new Big(b)
      if (b.eq(0)) {
        throw new Error('Division by zero')
      }
      const total = a.div(b)
      return this.toFixed(total, decimals)
    } catch (error) {
      return 0
    }
  },
  toFixed(v, decimals) {
    let n = new Big(v)
    n = new Big(n.toFixed(decimals))
    return new Big(n).toFixed()
  },
  // 小于 <
  lt(a = 0, b = 0) {
    a = new Big(a)
    b = new Big(b)
    return a.lt(b)
  },
  // 小于 <=
  lte(a = 0, b = 0) {
    a = new Big(a)
    b = new Big(b)
    return a.lte(b)
  },
  // 大于 >
  gt(a = 0, b = 0) {
    a = new Big(a)
    b = new Big(b)
    return a.gt(b)
  },
  // 大于 <=
  gte(a = 0, b = 0) {
    a = new Big(a)
    b = new Big(b)
    return a.gte(b)
  },
  // 保留小数，截断
  truncateDecimalPlaces(value, decimal) {
    value = new Big(value)
    return value.decimalPlaces(decimal, Big.ROUND_DOWN).toFixed()
  },
  formatNumber(num) {
    // 如果是整数，直接返回
    if (num % 1 === 0) {
      return num
    }
    // 如果有小数，保留两位小数
    return parseFloat(num.toFixed(2))
  },
}
