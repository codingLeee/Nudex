import _slicedToArray from '@babel/runtime/helpers/esm/slicedToArray'
import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'

var colorMap = {
  dark: '#FFFFFF',
  light: '#333333',
}
var iconMap = {
  high: 61813,
  low: 61814, // ↑
}
var VisibleRangeChanged = /*#__PURE__*/ (function () {
  function VisibleRangeChanged(chartInstance, theme, newestShapes) {
    _classCallCheck(this, VisibleRangeChanged)
    this.newestPoints = []
    this.newestShapes = void 0
    this.theme = void 0
    this.chartInstance = void 0
    this.newestPoints = []
    this.newestShapes = newestShapes || []
    this.chartInstance = chartInstance
    this.theme = theme
  } // data: [[time, open, high, low, close]]
  _createClass(VisibleRangeChanged, [
    {
      key: 'getVisibleRangeEdgePoint',
      value: function getVisibleRangeEdgePoint(_ref) {
        var data = _ref.data
        var needReset = false
        var points = null
        var newestPoints = this.newestPoints
        if (data.length) {
          points = data.reduce(
            function (points, item) {
              var _points = _slicedToArray(points, 2),
                highP = _points[0],
                lowP = _points[1]
              if (!highP[2] || item[2] > highP[2]) {
                highP = item
              }
              if (!lowP[3] || item[3] < lowP[3]) {
                lowP = item
              }
              return [Array.from(highP), Array.from(lowP)]
            },
            [[], []],
          )
          var highTimestamp = points[0][0]
          var lowTimestamp = points[1][0]
          needReset = !(newestPoints[0] === highTimestamp && newestPoints[1] === lowTimestamp)
          newestPoints[0] = highTimestamp
          newestPoints[1] = lowTimestamp
        }
        return {
          needReset: needReset,
          points: points,
        }
      },
    },
    {
      key: 'removeLastEdgeShape',
      value: function removeLastEdgeShape() {
        var shapeList = this.newestShapes
        if (shapeList && shapeList.length) {
          var activeChart = this.chartInstance.activeChart()
          shapeList.forEach(function (shapeId) {
            activeChart.removeEntity(shapeId)
          })
          this.newestShapes.length = 0
        }
      }, // points: [ high - [time, open, high, low, close], low -]
    },
    {
      key: 'createEdgeShape',
      value: function createEdgeShape(points, theme) {
        var _this = this
        // 清除已有最高最低shapes
        this.removeLastEdgeShape() // 价格轴存在反转的设置，暂时不考虑
        var isReverted = false
        var activeChart = this.chartInstance.activeChart()
        points.forEach(function (point, idx) {
          ;['icon', 'text'].forEach(function (shape) {
            var options = [
              {
                time: point[0],
                price: point[idx === 0 ? 2 : 3],
              },
              {
                shape: shape,
                text: point[idx === 0 ? 2 : 3],
                lock: true,
                disableSelection: true,
                showInObjectsTree: false,
                overrides: {
                  color: colorMap[theme],
                  size: 8,
                  fontsize: 10,
                  icon: iconMap[
                    idx === 0 ? (isReverted ? 'low' : 'high') : isReverted ? 'high' : 'low'
                  ],
                  title: 'x_edgeShape',
                },
              },
            ]
            var shapeId = activeChart.createShape.apply(activeChart, options)
            activeChart.getShapeById(shapeId).bringToFront()
            _this.newestShapes.push(shapeId)
          })
        })
      },
    },
    {
      key: 'unsubscribe',
      value: function unsubscribe() {
        this.removeLastEdgeShape()
        try {
          this.chartInstance.activeChart().onVisibleRangeChanged().unsubscribeAll(null)
        } catch (e) {
          console.error(e)
        }
      },
    },
    {
      key: 'onVisibleRangeChange',
      value: function onVisibleRangeChange() {
        var _this2 = this
        var activeChart = this.chartInstance.activeChart()
        activeChart.onVisibleRangeChanged().subscribe(null, function (_ref2) {
          var from = _ref2.from,
            to = _ref2.to
          setTimeout(function () {
            activeChart
              .exportData({
                from: from,
                to: to,
                includedStudies: [],
              })
              .then(function (res) {
                var result = _this2.getVisibleRangeEdgePoint(res)
                if (result.needReset) {
                  _this2.createEdgeShape(result.points, _this2.theme)
                }
              })
          })
        })
      },
    },
    {
      key: 'changeShapeWithTheme',
      value: function changeShapeWithTheme(theme) {
        this.theme = theme
        var activeChart = this.chartInstance.activeChart()
        this.newestShapes.forEach(function (shapeId) {
          activeChart.getShapeById(shapeId).setProperties({
            color: colorMap[theme],
          })
        })
      },
    },
    {
      key: 'dispose',
      value: function dispose() {
        this.unsubscribe()
        this.removeLastEdgeShape()
        this.newestPoints.length = 0
      },
    },
    {
      key: 'destroy',
      value: function destroy() {
        this.dispose()
        this.chartInstance = null
      },
    },
  ])
  return VisibleRangeChanged
})()
export { VisibleRangeChanged as default }
