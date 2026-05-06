import { toPrecisionString } from '@/components/trade/utils/funcs'
/**
 * 合并symbols币对信息
 * @param currents
 * @param symbols
 * @returns {Array}
 */
export function combineCoins(currents = [], symbols = []) {
  if (!currents.length || !Object.keys(symbols).length) return currents
  // 处理键值对类型为数组
  const symbolList = Object.values(symbols)
  // 遍历查找
  currents.forEach((item) => {
    const filter = sizer(symbolList, item)
    // 重新组装数据
    if (filter) {
      item.rankIdx = filter.rankIdx
      item.currentCoinIcon = filter.currentCoinIcon
      item.currentCoinPrecision = filter.currentCoinPrecision
      item.baseCoinPrecision = filter.baseCoinPrecision
      item.sizePrecision = filter.sizePrecision
      item.currentCoin = filter.currentCoin
      item.symbol = filter.symbol
      item.symbolDisplayName = filter.symbolDisplayName
      item.baseCoin = filter.baseCoin
      item.pricePrecision = filter.pricePrecision
      item.priceStep = filter.priceStep
      item.oraclePrice = filter.oraclePrice
      item.tagIconUrl = filter.tagIconUrl
      item.tag = filter.tag
      item.enableDisplay = filter.enableDisplay
      if (filter.entryPrice) item.entryPrice = filter.entryPrice
      if (filter.size) item.size = filter.size
      if (filter.side) item.side = filter.side
      // item.size = filter.size;
      // item.side = filter.side;
    }
  })
  return currents
}
/**
 * 币对筛选
 * @param list   列表
 * @param _item  筛选项
 **/
export function sizer(list = [], _item = {}) {
  const filter = list.filter(
    (sy) => sy.symbol === _item.symbol || sy.symbol === _item.symbolDisplayName,
  )[0]
  return filter
}
export function toPrecisionTrim(number, precision = 8) {
  const transNumber = Number(number)
  if (isNaN(transNumber)) return number
  const precisionNum = toPrecisionString(transNumber, precision) || ''
  return Number(precisionNum)
}
/**
 * SessionStorage 存储
 **/
export function getSession(key) {
  const sessionData = window.sessionStorage.getItem(key)
  if (!sessionData) return null
  return JSON.parse(sessionData)
}
/**
 * SessionStorage 读取
 **/
export function setSession(key, data) {
  if (!key || !data) return
  const sessionData = JSON.stringify(data)
  return window.sessionStorage.setItem(key, sessionData)
}
/**
 * 开始时间结束时间
 * 开始时间：0:00：00 开始
 * 结束时间：23:59:59 结束
 * @param: number 向前推移天数
 * */
export function getTimeQuantum(startTime, endTime, quantum = 30) {
  let today = new Date()
  let lastWeek = new Date().setDate(new Date().getDate() - quantum)
  if (startTime) {
    today = new Date(startTime)
  }
  if (endTime) {
    lastWeek = new Date(endTime)
  }
  // 00:00:00 开始
  const start = new Date(new Date(new Date(lastWeek).toDateString()).getTime())
  // 23:59:59 结束
  const end = new Date(new Date(new Date(today).toDateString()).getTime() + 24 * 60 * 60 * 1000 - 1)
  return { start, end }
}
export function convertToTimestamp(dateString) {
  const date = new Date(dateString)
  return date.getTime()
}
