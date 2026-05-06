import { supportedResolutions } from '../config'

function genSymbolDetail({ symbol, pricePrecision, sizePrecision, baseCoin }) {
  return {
    ticker: symbol,
    symbol: symbol,
    name: symbol,
    description: 'L2Dex',
    type: `.${baseCoin}`,
    session: '24x7',
    timezone: 'UTC',
    minmov: 1,
    pricescale: Number(`1e${pricePrecision || 0}`),
    has_intraday: true,
    intraday_multipliers: supportedResolutions,
    volume_precision: sizePrecision || 0,
    has_weekly_and_monthly: true,
    exchange: 'L2Dex',
  }
}
export function genSymbolInfo(symbolConfig) {
  return {
    [symbolConfig.symbol]: genSymbolDetail(symbolConfig),
  }
}
export function genSymbolsInfo(symbols) {
  const symbolsInfo = {}
  symbols.forEach((symbolConfig) => {
    symbolsInfo[symbolConfig.symbol] = genSymbolDetail(symbolConfig)
  })
  return symbolsInfo
}
