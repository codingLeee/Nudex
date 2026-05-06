import { getStoreItem, setStoreItem } from '@/components/trade/utils/funcs/tradeStore'

export function getNewStateOfVolumeColor(localKey, longColor, shortColor) {
  const state = localStorage.getItem(localKey) || ''
  try {
    const stateObj = JSON.parse(state)
    let hasReset = false
    stateObj.charts.forEach((chart) => {
      chart.panes.forEach((pane) => {
        pane.sources.forEach((source) => {
          if (source.type === 'study_Volume') {
            if (
              source.state.palettes.volumePalette.colors['0'].color !== shortColor ||
              source.state.palettes.volumePalette.colors['1'].color !== longColor
            ) {
              source.state.palettes.volumePalette.colors['0'].color = shortColor
              source.state.palettes.volumePalette.colors['1'].color = longColor
              // console.log(source.state.palettes.volumePalette.colors['0'].color);
              // console.log(source.state.palettes.volumePalette.colors['1'].color);
              hasReset = true
              localStorage.setItem(localKey, JSON.stringify(stateObj))
            }
            return
          }
        })
      })
    })
    return hasReset ? stateObj : null
  } catch (e) {
    return null
  }
}
export function getNewStateOfVolumeColor2(localKey, lastColorMap, newColorMap) {
  let stateString = localStorage.getItem(localKey) || ''
  if (stateString) {
    try {
      let hasReset = false
      if (lastColorMap.long !== newColorMap.long || lastColorMap.short !== newColorMap.short) {
        if (lastColorMap.long === newColorMap.short || lastColorMap.long === newColorMap.short) {
          const rpColor = '#12345z'
          stateString = stateString.replace(new RegExp(lastColorMap.long, 'ig'), rpColor)
          stateString = stateString.replace(new RegExp(lastColorMap.short, 'ig'), newColorMap.short)
          stateString = stateString.replace(new RegExp(rpColor, 'ig'), newColorMap.long)
        } else {
          stateString = stateString.replace(new RegExp(lastColorMap.long, 'ig'), newColorMap.long)
          stateString = stateString.replace(new RegExp(lastColorMap.short, 'ig'), newColorMap.short)
        }
        hasReset = true
      }
      if (hasReset) {
        localStorage.setItem(localKey, stateString)
      }
      return hasReset ? JSON.parse(stateString) : null
    } catch (e) {
      return null
    }
  }
  return null
}
// 替换主题颜色
export function resetTVBg(localKey) {
  const bgKey = 'set-141414'
  const hasResetBg = getStoreItem(bgKey)
  if (!hasResetBg) {
    let stateString = localStorage.getItem(localKey) || ''
    if (stateString) {
      stateString = stateString.replace('#17181E', '#141414')
      localStorage.setItem(localKey, stateString)
      setStoreItem(bgKey, 'true')
    }
  }
}
