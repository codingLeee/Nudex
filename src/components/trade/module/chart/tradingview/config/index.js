import { KLINE_LOCAL_KEY } from '../../../../constant'

import { enableFeatures, disableFeatures } from './sub_features'

export * from './sub_resolutions'
export const defaultKlineConfig = {
  tradingViewVersion: 26,
  containerId: 'tvCtr',
  libraryPath: '/chart_library/',
  theme: 'dark',
  interval: '30',
  locale: 'en',
  localSettingKey: KLINE_LOCAL_KEY,
  enableOpenDrawingBar: false,
  localDrawingBarKey: `${KLINE_LOCAL_KEY}.drawing_bar.hide`,
  includeIndicatorsList: [],
  initialTimeScale: 8,
  enableFeatures,
  disableFeatures,
}
export function getDefaultKlineConfig({ quickTrade }) {
  let tempEnableFeatures = [...enableFeatures]
  if (quickTrade) {
    tempEnableFeatures.push('chart_crosshair_menu')
  }
  return {
    tradingViewVersion: 20,
    containerId: 'tvCtr',
    libraryPath: '/chart_library/',
    theme: 'dark',
    interval: '30',
    locale: 'en',
    localSettingKey: KLINE_LOCAL_KEY,
    enableOpenDrawingBar: false,
    localDrawingBarKey: `${KLINE_LOCAL_KEY}.drawing_bar.hide`,
    includeIndicatorsList: [],
    initialTimeScale: 8,
    enableFeatures: tempEnableFeatures,
    disableFeatures,
  }
}
export function getTimezone() {
  let timezone = ''
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch (e) {
    console.log('--error--', e)
  }
  return timezone
}
