var type_markPrice = 'markPrice'
/**
 * 遍历本地存储 修改 标记价格上移对比，返回上一次
 * @param localKey
 * @param markPriceTicker
 * @param keepVisibleRangeShape
 * @param initialTimeScale
 */
export default function tripLocalSettings(localKey, _ref) {
  var markPriceTicker = _ref.markPriceTicker,
    keepVisibleRangeShape = _ref.keepVisibleRangeShape,
    initialTimeScale = _ref.initialTimeScale
  var lastStore = localStorage.getItem(localKey)
  var modifyFlag = false
  var lastEdgeShapes = []
  if (lastStore) {
    var lastStoreObj = JSON.parse(lastStore)
    var _lastStoreObj$charts = lastStoreObj.charts,
      charts = _lastStoreObj$charts === void 0 ? [] : _lastStoreObj$charts
    var edgeShapeIdxList = []
    charts.forEach(function (chart) {
      var _chart$panes = chart.panes,
        panes = _chart$panes === void 0 ? [] : _chart$panes
      panes.forEach(function (_ref2) {
        var sources = _ref2.sources
        sources.forEach(function (_ref3, idx) {
          var type = _ref3.type,
            state = _ref3.state,
            id = _ref3.id
          // start: 作对比功能时-删除
          if (markPriceTicker && type === 'study_Compare') {
            localStorage.setItem(''.concat(localKey, '.').concat(type_markPrice), id)
          } // end: 作对比功能时-删除
          if (
            markPriceTicker &&
            type === 'study_Compare' &&
            markPriceTicker !== state.inputs.symbol
          ) {
            state.inputs.symbol = markPriceTicker
            modifyFlag = true
          } // 可视区最高最低 shape
          if (state.title === 'x_edgeShape') {
            edgeShapeIdxList.push(idx)
            if (keepVisibleRangeShape) {
              lastEdgeShapes.push(id)
            }
          }
        })
        if (!keepVisibleRangeShape && edgeShapeIdxList.length) {
          modifyFlag = true
          edgeShapeIdxList.forEach(function (shapeIdx, index) {
            sources.splice(shapeIdx - index, 1)
          })
        }
      })
      if (initialTimeScale) {
        modifyFlag = true
        chart.timeScale.m_barSpacing = initialTimeScale
      }
    })
    if (modifyFlag) {
      localStorage.setItem(localKey, JSON.stringify(lastStoreObj))
    }
  }
  return {
    lastEdgeShapes: lastEdgeShapes,
  }
}
