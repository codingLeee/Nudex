export default function keepDrawingBar(chartInstance, openDrawingBar, localDrawingBarKey) {
  var hideDrawingBar
  if (localDrawingBarKey) {
    hideDrawingBar = localStorage.getItem(localDrawingBarKey)
    chartInstance.subscribe('toggle_sidebar', function (isHide) {
      localStorage.setItem(localDrawingBarKey, isHide ? '1' : '0')
    })
  }
  if (hideDrawingBar ? hideDrawingBar === '0' : openDrawingBar) {
    chartInstance.activeChart().executeActionById('drawingToolbarAction')
  }
}
