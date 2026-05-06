import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'

import getOverridesByTheme from './overrides'
import tripLocalSettings from './plugins/tripLocalSettings'
import _onChartReady from './functions/onChartReady'
import CreateTradeLine from './functions/createTradeLine'
import VisibleRangeChanged from './functions/onVisibleRangeChanged'
import createWidget from './functions/createWidget'

var TVChart = /*#__PURE__*/ (function () {
  function TVChart(config, Widget) {
    _classCallCheck(this, TVChart)
    this.isReady = false
    this.hoverLine = null
    this.hoverLineFlag = true
    this.tradeLineInstance = null
    this.visibleRangeChangedInstance = null
    this.onResetCacheNeededCallbackList = []
    this.chartWidget = null
    var localSettingKey = config.localSettingKey,
      markPriceTicker = config.markPriceTicker,
      initialTimeScale = config.initialTimeScale
    var _tripLocalSettings = tripLocalSettings(localSettingKey, {
        markPriceTicker: markPriceTicker,
        keepVisibleRangeShape: false,
        initialTimeScale: initialTimeScale,
      }),
      lastEdgeShapes = _tripLocalSettings.lastEdgeShapes
    this.onResetCacheNeededCallbackList = [] // 重置数据时调用，实现重新订阅，在subscribeBars内 赋值
    this.chartWidget = this.createChart(config, Widget)
    this.onChartReady(config, lastEdgeShapes)
  }
  _createClass(TVChart, [
    {
      key: 'createChart',
      value: function createChart(config, Widget) {
        if (this.chartWidget) {
          return this.chartWidget
        }
        return createWidget(config, this, Widget)
      },
    },
    {
      key: 'onChartReady',
      value: function onChartReady(config, lastEdgeShapes) {
        var _this = this
        var tradingViewVersion = config.tradingViewVersion,
          theme = config.theme,
          localSettingKey = config.localSettingKey,
          commonStyleSettingKey = config.commonStyleSettingKey,
          localDrawingBarKey = config.localDrawingBarKey,
          enableOpenDrawingBar = config.enableOpenDrawingBar,
          enableVisibleRangeShape = config.enableVisibleRangeShape,
          includeIndicatorsList = config.includeIndicatorsList,
          handleHeaderReady = config.handleHeaderReady,
          handleChartReady = config.handleChartReady,
          enableHoverLine = config.enableHoverLine,
          timezone = config.timezone
        this.tradeLineInstance = new CreateTradeLine(theme || 'dark')
        this.chartWidget.onChartReady(function () {
          if (handleHeaderReady) {
            _this.chartWidget.headerReady().then(function () {
              try {
                handleHeaderReady()
              } catch (e) {
                //
              }
            })
          }
          if (tradingViewVersion >= 18) {
            _this.visibleRangeChangedInstance = new VisibleRangeChanged(
              _this.chartWidget,
              theme,
              lastEdgeShapes,
            )
            if (enableVisibleRangeShape) {
              _this.visibleRangeChangedInstance.onVisibleRangeChange()
            }
          }
          _onChartReady(_this.chartWidget, {
            localSettingKey: localSettingKey,
            commonStyleSettingKey: commonStyleSettingKey,
            needOpenDrawingBar: enableOpenDrawingBar,
            localDrawingBarKey: localDrawingBarKey,
            includeIndicatorsList: includeIndicatorsList,
          })
          if (enableHoverLine) {
            _this.createHoverLine(tradingViewVersion)
          }
          if (handleChartReady) {
            try {
              handleChartReady()
            } catch (e) {
              //
            }
          }
          var activeChart = _this.chartWidget.activeChart()
          if (timezone && !localStorage.getItem(localSettingKey)) {
            activeChart.setTimezone(timezone)
          }
          activeChart.onSymbolChanged().subscribe(null, function () {
            _this.onResetCacheNeededCallbackList.length = 0
          })
          activeChart.onIntervalChanged().subscribe(null, function () {
            _this.onResetCacheNeededCallbackList.length = 0
          })
          _this.isReady = true
        })
      },
    },
    {
      key: 'createHoverLine',
      value: function createHoverLine(tradingViewVersion) {
        // 十字线移动
        if (this.chartWidget) {
          var activeChart = this.chartWidget.activeChart()
          if (tradingViewVersion > 18) {
            activeChart.crossHairMoved().subscribe(null, this.handleCrossHairMove.bind(this))
          } else {
            activeChart.crossHairMoved(this.handleCrossHairMove.bind(this))
          }
        }
      },
    },
    {
      key: 'handleCrossHairMove',
      value: function handleCrossHairMove(options) {
        if (this.hoverLineFlag) {
          var price = options.price
          var activeChart = this.chartWidget.activeChart()
          if (price && activeChart.dataReady()) {
            if (!this.hoverLine) {
              var tempLine = activeChart.createPositionLine()
              try {
                // 排除设置失败的情况
                tempLine.setText('').setQuantity('').setLineColor('#363a45').setExtendLeft(false)
                this.hoverLine = tempLine
              } catch (e) {
                if (tempLine) {
                  tempLine.remove()
                  this.hoverLine = null
                }
              }
            }
            if (this.hoverLine) {
              this.hoverLine.setPrice(price)
            }
          }
        }
      },
    },
    {
      key: 'createButton',
      value: function createButton(options) {
        return this.chartWidget.createButton(options)
      },
    },
    {
      key: 'changeTheme',
      value: function changeTheme(_ref) {
        var _this2 = this
        var theme = _ref.theme,
          overrides = _ref.overrides,
          studiesOverrides = _ref.studiesOverrides
        if (this.isReady && this.chartWidget) {
          var activeChart = this.chartWidget.activeChart()
          var lastTimezone = activeChart.getTimezone()
          this.chartWidget.changeTheme(theme)
          this.tradeLineInstance.changeTheme(theme)
          if (this.visibleRangeChangedInstance) {
            this.visibleRangeChangedInstance.changeShapeWithTheme(theme)
          }
          setTimeout(function () {
            if (_this2.chartWidget) {
              _this2.chartWidget.applyOverrides(overrides || getOverridesByTheme(theme).overrides)
              if (studiesOverrides) {
                _this2.chartWidget.applyStudiesOverrides(studiesOverrides)
              }
              activeChart.setTimezone(lastTimezone)
            }
          }, 0)
        }
      },
    },
    {
      key: 'createPositionLine',
      value: function createPositionLine(options) {
        if (this.isReady && this.chartWidget) {
          var activeChart = this.chartWidget.activeChart()
          if (activeChart && activeChart.dataReady()) {
            this.tradeLineInstance.createPositionLine(activeChart, options)
          }
        }
      },
    },
    {
      key: 'createOrderLine',
      value: function createOrderLine(options, type) {
        if (this.isReady && this.chartWidget) {
          var activeChart = this.chartWidget.activeChart()
          if (activeChart && activeChart.dataReady()) {
            this.tradeLineInstance.createOrderLine(activeChart, options, type)
          }
        }
      },
    },
    {
      key: 'removeAllPositionLines',
      value: function removeAllPositionLines() {
        if (this.isReady && this.chartWidget) {
          this.tradeLineInstance.removeAllPositionLines()
        }
      },
    },
    {
      key: 'removeAllOrderLines',
      value: function removeAllOrderLines(type) {
        if (this.isReady && this.chartWidget) {
          this.tradeLineInstance.removeAllOrderLines(type)
        }
      },
    },
    {
      key: 'dealWithDirtyOrderLines',
      value: function dealWithDirtyOrderLines(newOrderList, type) {
        if (this.isReady && this.chartWidget) {
          this.tradeLineInstance.dealWithDirtyOrderLines(newOrderList, type)
        }
      },
    },
    {
      key: 'dealWithDirtyPositionLines',
      value: function dealWithDirtyPositionLines(newPositionList) {
        if (this.isReady && this.chartWidget) {
          this.tradeLineInstance.dealWithDirtyPositionLines(newPositionList)
        }
      },
    },
    {
      key: 'toggleRangeShape',
      value: function toggleRangeShape(show) {
        if (this.isReady && this.chartWidget && this.visibleRangeChangedInstance) {
          this.visibleRangeChangedInstance[show ? 'onVisibleRangeChange' : 'dispose']()
        }
      },
    },
    {
      key: 'toggleHoverLine',
      value: function toggleHoverLine(open) {
        this.hoverLineFlag = open
        if (!open) {
          this.removeHoverLine()
        }
      },
    },
    {
      key: 'removeHoverLine',
      value: function removeHoverLine() {
        var _this3 = this
        setTimeout(function () {
          if (_this3.hoverLine) {
            try {
              _this3.hoverLine.remove()
              _this3.hoverLine = null
            } catch (e) {
              //
            }
          }
        }, 0)
      },
    },
    {
      key: 'getHoverLinePrice',
      value: function getHoverLinePrice() {
        var _this$hoverLine$_line, _this$hoverLine$_line2
        // eslint-disable-next-line
        return this.hoverLine
          ? (_this$hoverLine$_line = this.hoverLine._line) === null ||
            _this$hoverLine$_line === void 0
            ? void 0
            : (_this$hoverLine$_line2 = _this$hoverLine$_line._points[0]) === null ||
                _this$hoverLine$_line2 === void 0
              ? void 0
              : _this$hoverLine$_line2.price
          : undefined
      },
    },
    {
      key: 'portal_unsubscribes',
      value: function portal_unsubscribes() {
        if (this.isReady && this.chartWidget) {
          while (this.onResetCacheNeededCallbackList.length) {
            var onResetCacheNeededCallback = this.onResetCacheNeededCallbackList.pop()
            try {
              onResetCacheNeededCallback()
            } catch (e) {
              console.error('执行传送门取消订阅失败')
            }
          }
        }
      },
    },
    {
      key: 'resetData',
      value: function resetData() {
        if (this.isReady && this.chartWidget) {
          this.portal_unsubscribes()
          this.chartWidget.activeChart().resetData()
        }
      },
    },
    {
      key: 'openCompareOrAddDialog',
      value: function openCompareOrAddDialog() {
        if (this.isReady && this.chartWidget) {
          this.chartWidget.activeChart().executeActionById('compareOrAdd')
        }
      },
    },
    {
      key: 'getChartReady',
      value: function getChartReady() {
        return this.isReady
      },
    },
    {
      key: 'destroy',
      value: function destroy() {
        if (this.visibleRangeChangedInstance) {
          this.visibleRangeChangedInstance.destroy()
          this.visibleRangeChangedInstance = null
        }
        if (this.tradeLineInstance) {
          this.tradeLineInstance.destroy()
          this.tradeLineInstance = null
        }
        this.isReady = false
        if (this.chartWidget) {
          this.chartWidget.remove()
        }
        this.chartWidget = null
        this.onResetCacheNeededCallbackList = null
      },
    },
  ])
  return TVChart
})()
export { TVChart as default }
