import { nuvo } from './nuvo'

export const parseToken = (tokenOriginal) => {
  const result = {
    symbol: '',
    symbolOriginal: '',
    decimals: 0,
    original: tokenOriginal,
  }
  if (tokenOriginal.startsWith('NUDEX_')) {
    const array = tokenOriginal.split('_')
    result.symbol = array[1]
    result.decimals = Number(array[2])
  } else {
    result.symbol = tokenOriginal
  }
  result.symbolOriginal = result.symbol
  if (result.symbol.length > 6) {
    result.symbol = result.symbol.slice(0, 6) + '...'
  }
  return result
}

export const getPair = (pairId) => {
  const pair = {
    tokenA: '',
    tokenADecimals: 0,
    tokenASymbol: '',
    tokenAOriginal: '',
    tokenB: '',
    tokenBDecimals: 0,
    tokenBSymbol: '',
    tokenBOriginal: '',
    pair: '',
    pairOriginal: '',
  }
  if (pairId && pairId.includes('/')) {
    const [tokenAOriginal, tokenBOriginal] = pairId.split('/')
    const tokenA = parseToken(tokenAOriginal)
    pair.tokenA = tokenA.symbol
    pair.tokenASymbol = tokenA.symbolOriginal
    pair.tokenADecimals = tokenA.decimals
    pair.tokenAOriginal = tokenA.original

    const tokenB = parseToken(tokenBOriginal)
    pair.tokenB = tokenB.symbol
    pair.tokenBSymbol = tokenB.symbolOriginal
    pair.tokenBDecimals = tokenB.decimals
    pair.tokenBOriginal = tokenB.original

    pair.pair = `${pair.tokenA}/${pair.tokenB}`
    pair.pairInPath = `${pair.tokenASymbol}${pair.tokenBSymbol}`
    pair.pairOriginal = `${pair.tokenASymbol}/${pair.tokenBSymbol}`
  }
  return pair
}

export const formatPairList = (list) => {
  return list.map((e) => {
    const pair = getPair(e.pairId)
    return {
      ...pair,
      pairId: e.pairId,
      tags: e.tags || [],
      price: null,
      usdPrice: null,
      percent: null,
      isFavorite: false,
      digitMerge: e.digitMerge,
      priceDig: e.priceDig,
      minTradeBaseToken: nuvo.formatUnits(e.minTradeBaseToken, pair.tokenADecimals),
      maxTradeBaseToken: nuvo.formatUnits(e.maxTradeBaseToken, pair.tokenADecimals),
      minTradeQuoteToken: nuvo.formatUnits(e.maxTradeBaseToken, pair.tokenBDecimals),
      maxTradeQuoteToken: nuvo.formatUnits(e.maxTradeQuoteToken, pair.tokenBDecimals),
    }
  })
}
