import _slicedToArray from '@babel/runtime/helpers/esm/slicedToArray'
import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'

/* eslint-disable */
import { getColorMap } from '../overrides'
var CreateTradeLine = /*#__PURE__*/ (function () {
  function CreateTradeLine(theme) {
    _classCallCheck(this, CreateTradeLine)
    this.theme = void 0
    this.positionLineMap = new Map()
    this.orderLineMap = {
      activeOrder: new Map(),
      conditionalOrder: new Map(),
      positions: new Map(),
    }
    this.theme = theme
  } // 订单
  _createClass(CreateTradeLine, [
    {
      key: 'createOrderLine',
      value: function createOrderLine(activeChart, _ref, type) {
        var id = _ref.id,
          price = _ref.price,
          side = _ref.side,
          quantity = _ref.quantity,
          txt = _ref.txt,
          unrealisedPnl = _ref.unrealisedPnl,
          onCancel = _ref.onCancel,
          onMove = _ref.onMove,
          closeTxt = _ref.closeTxt
        try {
          var orderType = type
          var _ref2 = this.orderLineMap[orderType].get(id) || {},
            orderLine = _ref2.orderLine
          if (!orderLine) {
            var lengthMap = { positions: 20, activeOrder: 46, conditionalOrder: 80 }
            orderLine = activeChart.createOrderLine()
            orderLine
              .setLineLength(lengthMap[type] || 80)
              .setLineStyle(2)
              .setLineWidth(0.5)
          }
          orderLine
            .onCancel(function () {
              onCancel(orderLine)
            })
            .onMove(function () {
              var _orderLine$_line, _orderLine$_line$_poi
              // eslint-disable-next-line no-underscore-dangle
              onMove(
                orderLine,
                (_orderLine$_line = orderLine._line) === null || _orderLine$_line === void 0
                  ? void 0
                  : (_orderLine$_line$_poi = _orderLine$_line._points[0]) === null ||
                      _orderLine$_line$_poi === void 0
                    ? void 0
                    : _orderLine$_line$_poi.price,
              )
            })
            .setText(txt)
            .setQuantity(quantity)
            .setPrice(price)
          if (closeTxt) {
            orderLine.setCancelTooltip(closeTxt)
          }
          this.setOrderLineStyle(orderLine, side, unrealisedPnl)
          this.orderLineMap[orderType].set(id, {
            orderLine: orderLine,
            side: side,
          })
        } catch (e) {}
      },
    },
    {
      key: 'setOrderLineStyle',
      value: function setOrderLineStyle(orderLine, side, unrealisedPnl) {
        try {
          var theme = this.theme
          var colorMap = getColorMap()
          var color = side === 'Buy' ? colorMap[theme].long : colorMap[theme].short
          var mainBg = colorMap[theme].bgColor
          var pnlVal = window.isNaN(unrealisedPnl) ? null : Number(unrealisedPnl)
          var unrealisedPnlColor = pnlVal
            ? pnlVal > 0
              ? colorMap[theme].long
              : colorMap[theme].short
            : null // 暂时去除
          orderLine
            .setBodyBackgroundColor(mainBg)
            .setLineColor(color)
            .setBodyBorderColor(color)
            .setBodyTextColor(color)
            .setQuantityBorderColor(color)
            .setQuantityTextColor('#000')
            .setQuantityBackgroundColor(color)
            .setCancelButtonBorderColor(color)
            .setCancelButtonBackgroundColor(mainBg)
            .setCancelButtonIconColor(color)
        } catch (e) {}
      }, // 仓位
    },
    {
      key: 'createPositionLine',
      value: function createPositionLine(activeChart, _ref3) {
        var id = _ref3.id,
          price = _ref3.price,
          side = _ref3.side,
          txt = _ref3.txt,
          quantity = _ref3.quantity,
          unrealisedPnl = _ref3.unrealisedPnl,
          onClose = _ref3.onClose,
          onReverse = _ref3.onReverse
        try {
          var _ref4 = this.positionLineMap.get(id) || {},
            positionLine = _ref4.positionLine
          if (!positionLine) {
            positionLine = activeChart.createPositionLine()
            positionLine.setLineLength(60).setLineStyle(0).setLineWidth(0.5)
          }
          positionLine
            .onReverse(onReverse)
            .onClose(onClose)
            .setText(txt + (unrealisedPnl > 0 ? ' +' : ' ') + unrealisedPnl)
            .setQuantity(quantity)
            .setPrice(price)
          this.setPositionLineStyle(positionLine, {
            side: side,
            unrealisedPnl: unrealisedPnl,
          })
          this.positionLineMap.set(id, {
            positionLine: positionLine,
            side: side,
            unrealisedPnl: unrealisedPnl,
          })
        } catch (e) {}
      },
    },
    {
      key: 'setPositionLineStyle',
      value: function setPositionLineStyle(positionLine, _ref5) {
        var side = _ref5.side,
          unrealisedPnl = _ref5.unrealisedPnl
        try {
          var theme = this.theme
          var colorMap = getColorMap()
          var color = unrealisedPnl < 0 ? colorMap[theme].short : colorMap[theme].long
          var lineColor = side === 'Buy' ? colorMap[theme].long : colorMap[theme].short
          var mainBg = colorMap[theme].bgColor
          positionLine
            .setLineColor(lineColor)
            .setBodyTextColor(color)
            .setBodyBorderColor(color)
            .setBodyBackgroundColor(mainBg)
            .setQuantityBackgroundColor(lineColor)
            .setQuantityBorderColor(lineColor)
            .setReverseButtonIconColor(lineColor)
            .setReverseButtonBorderColor(lineColor)
            .setReverseButtonBackgroundColor(mainBg)
            .setCloseButtonIconColor(lineColor)
            .setCloseButtonBorderColor(lineColor)
            .setCloseButtonBackgroundColor(mainBg)
        } catch (e) {}
      },
    },
    {
      key: 'dealWithDirtyOrderLines',
      value: function dealWithDirtyOrderLines(newOrderList, type) {
        var _this = this
        if (['activeOrder', 'conditionalOrder', 'positions'].includes(type)) {
          var orderType = type
          if (this.orderLineMap[orderType].size) {
            var rmList = []
            var _loop = function _loop() {
              var _Array$from$_i = _slicedToArray(_Array$from[_i], 2),
                orderId = _Array$from$_i[0],
                orderLine = _Array$from$_i[1].orderLine
              if (
                !newOrderList.some(function (_ref6) {
                  var id = _ref6.id
                  return orderId === id
                })
              ) {
                if (orderLine) {
                  orderLine.remove()
                  rmList.push(orderId)
                }
              }
            }
            for (
              var _i = 0, _Array$from = Array.from(this.orderLineMap[orderType].entries());
              _i < _Array$from.length;
              _i++
            ) {
              _loop()
            }
            if (rmList.length) {
              rmList.forEach(function (orderId) {
                _this.orderLineMap[orderType].delete(orderId)
              })
            }
          }
        }
      },
    },
    {
      key: 'removeAllOrderLines',
      value: function removeAllOrderLines(type) {
        var _this2 = this
        if (['activeOrder', 'conditionalOrder', 'positions'].includes(type)) {
          var orderType = type
          if (this.orderLineMap[orderType].size) {
            this.orderLineMap[orderType].forEach(function (_ref7) {
              var orderLine = _ref7.orderLine
              if (orderLine) {
                orderLine.remove()
              }
            })
            this.orderLineMap[orderType].clear()
          }
        } else {
          ;['activeOrder', 'conditionalOrder', 'positions'].forEach(function (orderType) {
            if (_this2.orderLineMap[orderType].size) {
              _this2.orderLineMap[orderType].forEach(function (_ref8) {
                var orderLine = _ref8.orderLine
                if (orderLine) {
                  orderLine.remove()
                }
              })
              _this2.orderLineMap[orderType].clear()
            }
          })
        }
      },
    },
    {
      key: 'dealWithDirtyPositionLines',
      value: function dealWithDirtyPositionLines(newPositionList) {
        var _this3 = this
        if (this.positionLineMap.size) {
          var rmList = []
          var _loop2 = function _loop2() {
            var _Array$from2$_i = _slicedToArray(_Array$from2[_i2], 2),
              orderId = _Array$from2$_i[0],
              positionLine = _Array$from2$_i[1].positionLine
            if (
              !newPositionList.some(function (_ref9) {
                var id = _ref9.id
                return orderId === id
              })
            ) {
              if (positionLine) {
                positionLine.remove()
                rmList.push(orderId)
              }
            }
          }
          for (
            var _i2 = 0, _Array$from2 = Array.from(this.positionLineMap.entries());
            _i2 < _Array$from2.length;
            _i2++
          ) {
            _loop2()
          }
          if (rmList.length) {
            rmList.forEach(function (orderId) {
              _this3.positionLineMap.delete(orderId)
            })
          }
        }
      },
    },
    {
      key: 'removeAllPositionLines',
      value: function removeAllPositionLines() {
        if (this.positionLineMap.size) {
          this.positionLineMap.forEach(function (_ref10) {
            var positionLine = _ref10.positionLine
            if (positionLine) {
              positionLine.remove()
            }
          })
          this.positionLineMap.clear()
        }
      },
    },
    {
      key: 'changeTheme',
      value: function changeTheme(theme) {
        var _this4 = this
        this.theme = theme
        if (this.positionLineMap.size) {
          this.positionLineMap.forEach(function (_ref11) {
            var positionLine = _ref11.positionLine,
              side = _ref11.side,
              unrealisedPnl = _ref11.unrealisedPnl
            _this4.setPositionLineStyle(positionLine, {
              side: side,
              unrealisedPnl: unrealisedPnl,
            })
          })
        }
        if (this.orderLineMap.activeOrder.size) {
          this.orderLineMap.activeOrder.forEach(function (_ref12) {
            var orderLine = _ref12.orderLine,
              side = _ref12.side
            _this4.setOrderLineStyle(orderLine, side)
          })
        }
        if (this.orderLineMap.conditionalOrder.size) {
          this.orderLineMap.conditionalOrder.forEach(function (_ref13) {
            var orderLine = _ref13.orderLine,
              side = _ref13.side
            _this4.setOrderLineStyle(orderLine, side)
          })
        }
        if (this.orderLineMap.positions.size) {
          this.orderLineMap.positions.forEach(function (_ref14) {
            var orderLine = _ref14.orderLine,
              side = _ref14.side
            _this4.setOrderLineStyle(orderLine, side, _ref14.unrealisedPnl)
          })
        }
      },
    },
    {
      key: 'destroy',
      value: function destroy() {
        // 借助tradingView的界面销毁，可以不处理图表绘图部分
        this.positionLineMap.clear()
        this.orderLineMap.activeOrder.clear()
        this.orderLineMap.conditionalOrder.clear()
        this.orderLineMap.positions.clear()
      },
    },
  ])
  return CreateTradeLine
})()
export { CreateTradeLine as default }
