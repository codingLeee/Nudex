import _typeof from '@babel/runtime/helpers/esm/typeof'
import _toConsumableArray from '@babel/runtime/helpers/esm/toConsumableArray'
import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'

let DepthChart = /*#__PURE__*/ (function () {
  // Y轴方向边距
  // X轴方向边距
  // 坐标轴交叉宽度
  // 边缘数据到坐标轴X方向距离
  // 画布宽高
  // 绘图开始坐标
  // 中轴
  // 绘图结束坐标
  // 分段档位数
  // 坐标精度
  // 暂存鼠标事件位置
  // 设备分辨率
  // x轴档位间隔;
  function DepthChart(_ref) {
    let _this = this
    let containerId = _ref.containerId,
      dataList = _ref.dataList,
      lastPrice = _ref.lastPrice,
      configs = _ref.configs
    _classCallCheck(this, DepthChart)
    this.ctrDom = null
    this.dataPanel = null
    this.interactivePanel = null
    this.activeContext = null
    this.SIZE_PRECISION = 2
    this.LINE_GAPX = 4
    this.colorAxis = 'rgba(255, 255, 255, .2)'
    this.colorFont = 'rgba(255, 255, 255, .85)'
    this.colorLong = '#14C78B'
    this.colorShort = '#F44C62'
    this.colorCross = '#FFC0CB'
    this.colorTipsBg = '#35363B'
    this.edgeAxisY = 30
    this.edgeAxisX = 50
    this.capWidth = 10
    this.lineGapX = 4
    this.maxWidth = 0
    this.maxHeight = 0
    this.startX = 0
    this.startY = 0
    this.centerX = 0
    this.endX = 0
    this.endY = 0
    this.gearX = 0
    this.gearY = 6
    this.pricePrecision = 2
    this.sizePrecision = 2
    this.mouseMoveOffset = {
      offsetX: 0,
      offsetY: 0,
    }
    this.pixRatio = window.devicePixelRatio < 2 ? 2 : window.devicePixelRatio
    this.gearXWidth = 0
    this.maxTotal = 0
    this.lastPrice = 0
    this.buyList = []
    this.sellList = []
    this.resizeObserver = null
    this.addCSS = function () {
      let style = document.createElement('style')
      style.innerHTML =
        '\n      .x-data-panel, .x-interactive-panel {\n        box-sizing: border-box;\n        width: 100%;\n        height: 100%;\n      }\n      .x-interactive-panel {\n        position: absolute;\n        z-index: 1;\n        top: 0;\n        left: 0;\n      }\n    '
      document.head.appendChild(style)
    }
    let ctrDom = document.getElementById(containerId)
    if (ctrDom) {
      if (getComputedStyle(ctrDom).position === 'static') {
        ctrDom.style.position = 'relative'
      }
      this.ctrDom = ctrDom
      this.addCSS()
      this.addCanvas()
      if (configs && Object.keys(configs).length) {
        this.setConfig(configs)
      }
      setTimeout(function () {
        _this.resetStyle()
        _this.drawChart(lastPrice, dataList)
        _this.initInteractivePanel()
      }, 0)
      this.watchResize(containerId, function () {
        _this.resetStyle()
        _this.drawChart(null, {
          buyList: _this.buyList,
          sellList: _this.sellList,
        })
      })
    } else {
      console.error("Require 'containerId'")
    }
  }
  _createClass(
    DepthChart,
    [
      {
        key: 'drawChart',
        value: function drawChart(lastPrice, dataList) {
          if (lastPrice === null) {
            lastPrice = this.lastPrice
          } else {
            this.lastPrice = lastPrice
          }
          let sellList = dataList.sellList,
            buyList = dataList.buyList
          let armSellList = sellList.slice(0)
          let armBuyList = buyList.slice(0)
          if (armSellList.length || armBuyList.length) {
            // 有效数据
            if (armSellList.length > armBuyList.length) {
              // 卖单数据量 大于 买单数据量，以最低买单价 前插买单 sellList.length - buyList.length 项
              let gapLen = armSellList.length - armBuyList.length
              let additionItem = armBuyList[0]
                ? armBuyList[0]
                : {
                    price: 0,
                    total: 0,
                    size: 0,
                  }
              let flag = 0
              while (gapLen > flag) {
                armBuyList.unshift(additionItem)
                ++flag
              }
            } else if (armSellList.length < armBuyList.length) {
              // 买单数据量 大于 卖单数据量，以最高卖单的单价 后插买单 buyList.length - sellList.length 项
              let _gapLen = armBuyList.length - armSellList.length
              let _additionItem = armSellList.length
                ? armSellList[armSellList.length - 1]
                : {
                    price: 0,
                    total: 0,
                    size: 0,
                  }
              let _flag = 0
              while (_gapLen > _flag) {
                armSellList.push(_additionItem)
                ++_flag
              }
            }
          }
          armSellList.forEach(function (item) {
            item.price = Number(item.price)
            item.total = Number(item.total)
          })
          armBuyList.forEach(function (item) {
            item.price = Number(item.price)
            item.total = Number(item.total)
          })
          this.buyList = armBuyList
          this.sellList = armSellList
          this.drawDataPanel(lastPrice, {
            sellList: armSellList,
            buyList: armBuyList,
          })
        },
      },
      {
        key: 'resetStyle',
        value: function resetStyle() {
          if (this.ctrDom) {
            let width = this.ctrDom.clientWidth
            let height = this.ctrDom.clientHeight
            this.maxWidth = width * this.pixRatio
            this.maxHeight = height * this.pixRatio
            this.startX = this.edgeAxisX * this.pixRatio
            this.startY = this.edgeAxisY * this.pixRatio
            this.endX = this.maxWidth - this.startX + this.edgeAxisX
            this.endY = this.maxHeight - this.startY
            this.centerX = (this.endX - this.startX) / 2 + this.startX
            if (this.dataPanel) {
              this.dataPanel.width = this.maxWidth
              this.dataPanel.height = this.maxHeight
            }
            if (this.interactivePanel) {
              this.interactivePanel.width = this.maxWidth
              this.interactivePanel.height = this.maxHeight
            }
          }
        },
      },
      {
        key: 'drawDataPanel',
        value: function drawDataPanel(lastPrice, _ref2) {
          let buyList = _ref2.buyList,
            sellList = _ref2.sellList
          if (this.dataPanel) {
            let dataPanelContext = this.dataPanel.getContext('2d')
            if (dataPanelContext) {
              dataPanelContext.clearRect(0, 0, this.maxWidth, this.maxHeight)
              this.drawAxis(dataPanelContext)
              if (lastPrice && (sellList.length || buyList.length)) {
                let maxSellPrice = this.getEdgeNum(sellList, 'price', 'max')
                let minBuyPrice = this.getEdgeNum(buyList, 'price', 'min')
                let maxTotal = this.getEdgeNum(
                  [].concat(_toConsumableArray(buyList), _toConsumableArray(sellList)),
                  'total',
                  'max',
                )
                this.maxTotal = maxTotal
                this.drawAxisYNum(dataPanelContext, maxTotal)
                this.drawAxisXNum(dataPanelContext, {
                  minBuyPrice: minBuyPrice,
                  lastPrice: lastPrice,
                  maxSellPrice: maxSellPrice,
                })
                this.drawData(dataPanelContext, {
                  list: buyList,
                  type: 'buy',
                })
                this.drawData(dataPanelContext, {
                  list: sellList,
                  type: 'sell',
                })
              }
            }
            if (this.mouseMoveOffset.offsetX || this.mouseMoveOffset.offsetY) {
              this.handleMuseMove(this.mouseMoveOffset)
            }
          }
        },
      },
      {
        key: 'initInteractivePanel',
        value: function initInteractivePanel() {
          if (this.interactivePanel) {
            this.activeContext = this.interactivePanel.getContext('2d')
            this.interactivePanel.addEventListener('mousemove', this.handleMuseMove.bind(this))
            this.interactivePanel.addEventListener('mouseleave', this.handleMuseLeave.bind(this))
          }
        },
      },
      {
        key: 'handleMuseMove',
        value: function handleMuseMove(ev) {
          if (!this.lastPrice || !this.sellList.length || !this.buyList.length) {
            return
          }
          let offsetY = ev.offsetY * this.pixRatio
          let offsetX = ev.offsetX * this.pixRatio
          this.mouseMoveOffset.offsetX = ev.offsetX
          this.mouseMoveOffset.offsetY = ev.offsetY
          let activeContext = this.activeContext
          if (offsetY > this.endY + this.capWidth || offsetY < this.startY - this.capWidth) {
            if (activeContext) {
              activeContext.clearRect(0, 0, this.maxWidth, this.maxHeight)
            }
            return
          }
          if (activeContext) {
            if (
              // 卖区
              offsetX >= this.centerX + this.lineGapX &&
              offsetX <= this.endX - this.lineGapX
            ) {
              let buyStartX = 2 * this.centerX - offsetX
              this.drawActiveLineAndTips({
                offsetY: offsetY,
                buyOffsetX: buyStartX,
                sellOffsetX: offsetX - this.pixRatio,
                type: 'sell',
              })
            } else if (
              // 买区
              offsetX >= this.startX + this.lineGapX &&
              offsetX <= this.centerX - this.lineGapX
            ) {
              let sellStartX = 2 * this.centerX - offsetX
              this.drawActiveLineAndTips({
                offsetY: offsetY,
                buyOffsetX: offsetX,
                sellOffsetX: sellStartX - this.pixRatio,
                type: 'buy',
              })
            } else {
              activeContext.clearRect(0, 0, this.maxWidth, this.maxHeight)
            }
          }
        },
      },
      {
        key: 'handleMuseLeave',
        value: function handleMuseLeave() {
          if (this.activeContext) {
            this.activeContext.clearRect(0, 0, this.maxWidth, this.maxHeight)
            this.mouseMoveOffset.offsetX = 0
            this.mouseMoveOffset.offsetY = 0
          }
        },
      },
      {
        key: 'drawActiveLineAndTips',
        value: function drawActiveLineAndTips(_ref3) {
          let offsetY = _ref3.offsetY,
            buyOffsetX = _ref3.buyOffsetX,
            sellOffsetX = _ref3.sellOffsetX,
            type = _ref3.type
          let activeContext = this.activeContext
          if (activeContext) {
            let endY = this.endY + this.capWidth * 2 // 平行位置线
            activeContext.clearRect(0, 0, this.maxWidth, this.maxHeight)
            activeContext.beginPath()
            activeContext.strokeStyle = this.colorFont
            activeContext.moveTo(buyOffsetX, endY)
            activeContext.lineTo(buyOffsetX, this.startY - 2 * this.capWidth)
            activeContext.moveTo(sellOffsetX, endY)
            activeContext.lineTo(sellOffsetX, this.startY - 2 * this.capWidth)
            activeContext.stroke()
            activeContext.closePath() // 交叉数量
            let buyItemIdx = Math.floor(
              (buyOffsetX - this.startX - this.lineGapX) / this.gearXWidth,
            )
            buyItemIdx = buyItemIdx > this.buyList.length - 1 ? this.buyList.length - 1 : buyItemIdx
            let sellItemIdx = this.buyList.length - buyItemIdx - 1
            if (sellItemIdx < 0) {
              sellItemIdx = 0
            }
            let pointBuyTotal = Number(this.buyList[buyItemIdx].total)
            let pointSellTotal = Number(this.sellList[sellItemIdx].total)
            let pointBuyY =
              (1 - pointBuyTotal / this.maxTotal) * (this.endY - this.startY) + this.startY
            let pointSellY =
              (1 - pointSellTotal / this.maxTotal) * (this.endY - this.startY) + this.startY
            activeContext.beginPath()
            activeContext.fillStyle = this.colorCross
            activeContext.arc(buyOffsetX, pointBuyY, 10, 0, 2 * Math.PI, true)
            activeContext.arc(sellOffsetX, pointSellY, 10, 0, 2 * Math.PI, true)
            activeContext.fill()
            activeContext.closePath() // 底部价格
            let buyPrice = this.buyList[buyItemIdx].price
            let sellPrice = this.sellList[sellItemIdx].price
            let priceOffsetY = endY + this.edgeAxisY + 6
            activeContext.beginPath()
            activeContext.font = ''.concat(10 * this.pixRatio, 'px Poppins serif')
            activeContext.textAlign = 'center'
            activeContext.textBaseline = 'bottom'
            activeContext.fillStyle = this.colorLong
            activeContext.fillText(
              this.toThousandString(buyPrice, this.pricePrecision),
              buyOffsetX,
              priceOffsetY,
            )
            activeContext.fillStyle = this.colorShort
            activeContext.fillText(
              this.toThousandString(sellPrice, this.pricePrecision),
              sellOffsetX,
              priceOffsetY,
            )
            activeContext.closePath() // 提示框
            let offsetRecY = offsetY > (this.endY / 3) * 2 ? -120 : 0
            let offsetRecX = 0
            if (type === 'buy') {
              offsetRecX = buyOffsetX > (this.centerX / 3) * 2 ? -240 : 40
            }
            if (type === 'sell') {
              offsetRecX = buyOffsetX > ((this.endX - this.centerX) / 3) * 2 ? 40 : -240
            }
            let recX = (type === 'buy' ? buyOffsetX : sellOffsetX) + offsetRecX
            let recY = offsetY + offsetRecY
            activeContext.beginPath()
            activeContext.fillStyle = this.colorTipsBg
            activeContext.shadowOffsetX = 4
            activeContext.shadowOffsetY = 4
            activeContext.shadowBlur = 60
            activeContext.shadowColor = 'rgba(0, 0, 0, 0.2)'
            activeContext.fillRect(recX, recY, 200, 120)
            activeContext.closePath()
            let txtOffsetStartY = recY + 50
            let txtList = [
              {
                type: 'buy',
                color: this.colorLong,
                txt: 'buy: '.concat(
                  this.formatTotal(this.buyList[buyItemIdx].total, this.sizePrecision),
                ),
              },
              {
                type: 'sell',
                color: this.colorShort,
                txt: 'sell: '.concat(
                  this.formatTotal(this.sellList[sellItemIdx].total, this.sizePrecision),
                ),
              },
            ]
            if (type === 'sell') {
              txtList = txtList.reverse()
            }
            let priceRatio =
              (((type === 'buy' ? buyPrice : sellPrice) - this.lastPrice) / this.lastPrice) * 100
            for (let i = 0; i < txtList.length; ++i) {
              let _txtList$i = txtList[i],
                color = _txtList$i.color,
                _type = _txtList$i.type
              let txtStartY = txtOffsetStartY + (i === 0 ? 10 : 40)
              activeContext.beginPath()
              activeContext.fillStyle = color
              activeContext.arc(recX + 20, txtStartY, 10, 0, 2 * Math.PI, true)
              activeContext.fill()
              activeContext.closePath()
              activeContext.beginPath()
              activeContext.font = ''.concat(12 * this.pixRatio, 'px Poppins serif')
              activeContext.textAlign = 'left'
              activeContext.fillStyle = this.colorFont
              activeContext.fillText(txtList[i].txt, recX + 40, txtStartY + 10)
              if (i === 0) {
                activeContext.fillStyle = priceRatio > 0 ? this.colorLong : this.colorShort
                let priceRatioTxt = ''
                  .concat(priceRatio > 0 ? '+' : '')
                  .concat(priceRatio.toFixed(2), '%')
                activeContext.fillText(priceRatioTxt, recX + 40, txtStartY - 20)
              }
              activeContext.closePath()
              let startX =
                _type === 'buy'
                  ? buyOffsetX // ? this.startX + this.lineGapX
                  : this.centerX + this.lineGapX
              this.drawGearLine(activeContext, {
                list: _type === 'buy' ? this.buyList : this.sellList.slice(0, sellItemIdx + 1),
                color: color,
                startX: startX,
                activeLineType: _type,
                startItemIdx: _type === 'buy' ? buyItemIdx : 0,
                mouseStartX: _type === 'buy' ? buyOffsetX : sellOffsetX,
              })
            }
          }
        },
      },
      {
        key: 'drawAxis',
        value: function drawAxis(context) {
          if (context) {
            let addLength = this.capWidth * this.pixRatio
            context.lineWidth = this.pixRatio
            context.beginPath()
            context.strokeStyle = this.colorAxis // Y轴
            context.moveTo(this.startX, this.startY - 2 * addLength)
            context.lineTo(this.startX, this.endY + addLength) // X轴
            context.moveTo(this.startX - addLength, this.endY)
            context.lineTo(this.endX, this.endY) // 中轴
            context.moveTo(this.centerX, this.startY)
            context.lineTo(this.centerX, this.endY)
            context.stroke()
            context.closePath()
          }
        },
      },
      {
        key: 'drawAxisXNum',
        value: function drawAxisXNum(context, _ref4) {
          let minBuyPrice = _ref4.minBuyPrice,
            lastPrice = _ref4.lastPrice,
            maxSellPrice = _ref4.maxSellPrice
          if (context) {
            let txtAddSize = 12 * this.pixRatio
            context.beginPath()
            context.fillStyle = this.colorFont
            context.font = ''.concat(12 * this.pixRatio, 'px Poppins serif')
            context.textAlign = 'left'
            context.fillText(
              this.toThousandString(minBuyPrice, this.pricePrecision),
              this.startX + this.lineGapX,
              this.endY + txtAddSize,
            )
            context.textAlign = 'center'
            context.fillText(
              this.toThousandString(lastPrice, this.pricePrecision),
              this.centerX,
              this.endY + txtAddSize,
            )
            context.textAlign = 'right'
            context.fillText(
              this.toThousandString(maxSellPrice, this.pricePrecision),
              this.endX - this.lineGapX,
              this.endY + txtAddSize,
            )
            context.closePath()
          }
        },
      },
      {
        key: 'drawAxisYNum',
        value: function drawAxisYNum(context, maxTotal) {
          let txtAddSize = 4 * this.pixRatio
          let gapNumY = maxTotal / this.gearY
          let gapPixY = (this.endY - this.startY) / this.gearY
          context.beginPath()
          context.fillStyle = this.colorFont
          context.font = ''.concat(12 * this.pixRatio, 'px Poppins serif')
          context.textAlign = 'right'
          context.textBaseline = 'middle'
          for (let i = 0; i < this.gearY; ++i) {
            context.fillText(
              this.formatTotal(maxTotal - i * gapNumY, this.SIZE_PRECISION),
              this.startX - txtAddSize,
              this.startY + i * gapPixY,
            )
            context.rect(this.startX - 1, this.startY + i * gapPixY, 2, 2)
            context.fill()
          }
          context.closePath()
        },
      },
      {
        key: 'drawData',
        value: function drawData(context, _ref5) {
          let dataList = _ref5.list,
            type = _ref5.type
          let list = DepthChart.sortListWithKey(dataList, 'price', 'up') // 统一使用传入数据的长度作为档位值
          // const gearXType = this.gearX > list.length ? 'byGear' : 'byData';
          let gearXType = 'byData'
          let gearX = gearXType === 'byData' ? list.length + 1 : this.gearX
          let startX = type === 'buy' ? this.startX + this.lineGapX : this.centerX + this.lineGapX
          this.gearXWidth = (this.centerX - this.startX - 2 * this.lineGapX) / (gearX - 1)
          let color = type === 'buy' ? this.colorLong : this.colorShort
          this.drawGearLine(context, {
            list: list,
            startX: startX,
            color: color,
          })
        },
      },
      {
        key: 'drawGearLine',
        value: function drawGearLine(context, _ref6) {
          let list = _ref6.list,
            startX = _ref6.startX,
            color = _ref6.color,
            activeLineType = _ref6.activeLineType,
            _ref6$startItemIdx = _ref6.startItemIdx,
            startItemIdx = _ref6$startItemIdx === void 0 ? 0 : _ref6$startItemIdx,
            _ref6$mouseStartX = _ref6.mouseStartX,
            mouseStartX = _ref6$mouseStartX === void 0 ? 0 : _ref6$mouseStartX
          context.beginPath()
          context.lineWidth = this.pixRatio
          if (activeLineType) {
            context.fillStyle = DepthChart.colorToRgba(color, 0.15)
            context.strokeStyle = 'rgba(0, 0, 0, 0)'
          } else {
            let linearGradient = context.createLinearGradient(
              startX,
              this.startY,
              startX,
              this.endY,
            )
            linearGradient.addColorStop(0, DepthChart.colorToRgba(color, 0.15))
            linearGradient.addColorStop(0.95, DepthChart.colorToRgba(color, 0))
            linearGradient.addColorStop(1, DepthChart.colorToRgba(color, 0))
            context.fillStyle = linearGradient
            context.strokeStyle = color
          }
          let gearX = list.length + 1
          let gapX = this.gearXWidth
          let lastPointY = 0
          let deltaBuyX =
            startX === this.startX + this.lineGapX || activeLineType !== 'buy'
              ? 0
              : startX - this.startX - this.lineGapX
          for (let i = startItemIdx; i < gearX; ++i) {
            let pointY =
              i < list.length
                ? (1 - list[i].total / this.maxTotal) * (this.endY - this.startY) + this.startY
                : this.endY
            switch (true) {
              case i === 0:
                // 第一个点
                context.moveTo(startX, this.endY)
                context.lineTo(startX, pointY)
                context.lineTo(startX + (i + 1) * gapX - deltaBuyX, pointY)
                break
              case i < gearX - 1:
                // 中间点
                // 交互面板 买区 第一个点
                if (activeLineType === 'buy' && i === startItemIdx) {
                  context.moveTo(mouseStartX, this.endY)
                  context.lineTo(mouseStartX, pointY)
                } else {
                  context.lineTo(startX + i * gapX - deltaBuyX, pointY)
                }
                context.lineTo(startX + (i + 1) * gapX - deltaBuyX, pointY)
                break
              case i === gearX - 1:
                // 最后点
                // 交互面板 卖区 最后一个点
                if (activeLineType === 'sell') {
                  context.lineTo(mouseStartX, lastPointY)
                  context.lineTo(mouseStartX, this.endY)
                } else {
                  context.lineTo(startX + i * gapX - deltaBuyX, this.endY)
                }
                break
            }
            lastPointY = pointY
          }
          context.stroke()
          context.fill()
          context.closePath()
        },
      },
      {
        key: 'getEdgeNum',
        value: function getEdgeNum(list, key, type) {
          let edgeNum = Number(list[0][key])
          list.forEach(function (item) {
            edgeNum = Math[type](edgeNum, Number(item[key]))
          })
          return edgeNum
        },
      },
      {
        key: 'addCanvas',
        value: function addCanvas() {
          if (this.ctrDom) {
            this.dataPanel = document.createElement('canvas')
            this.interactivePanel = document.createElement('canvas')
            this.dataPanel.className = 'x-data-panel'
            this.interactivePanel.className = 'x-interactive-panel'
            this.ctrDom.appendChild(this.dataPanel)
            this.ctrDom.appendChild(this.interactivePanel)
          }
        },
      },
      {
        key: 'setConfig',
        value: function setConfig(_ref7) {
          let gearX = _ref7.gearX,
            gearY = _ref7.gearY,
            pricePrecision = _ref7.pricePrecision,
            sizePrecision = _ref7.sizePrecision,
            colorAxis = _ref7.colorAxis,
            colorFont = _ref7.colorFont,
            colorLong = _ref7.colorLong,
            colorShort = _ref7.colorShort,
            colorCross = _ref7.colorCross,
            colorTipsBg = _ref7.colorTipsBg,
            lineGapX = _ref7.lineGapX
          gearX && (this.gearX = gearX)
          gearY && (this.gearY = gearY)
          pricePrecision !== undefined && (this.pricePrecision = pricePrecision)
          sizePrecision !== undefined && (this.sizePrecision = sizePrecision)
          colorAxis && (this.colorAxis = colorAxis)
          colorFont && (this.colorFont = colorFont)
          colorLong && (this.colorLong = colorLong)
          colorShort && (this.colorShort = colorShort)
          colorCross && (this.colorCross = colorCross)
          colorTipsBg && (this.colorTipsBg = colorTipsBg)
          this.lineGapX = (lineGapX ? lineGapX : this.LINE_GAPX) * this.pixRatio
        },
      },
      {
        key: 'formatTotal',
        value: function formatTotal(total, precision) {
          let M = 1000000
          let K = 1000
          let result
          switch (true) {
            case total > M:
              result = (total / M).toFixed(precision) + 'M'
              break
            case total > K:
              result = (total / K).toFixed(precision) + 'K'
              break
            default:
              result = total.toFixed(precision)
          }
          return result
        },
      },
      {
        key: 'watchResize',
        value: function watchResize(containerId, handleResize) {
          let ctrDom = document.getElementById(containerId)
          if (ctrDom) {
            if (window.ResizeObserver) {
              let debounceHandle = DepthChart.debounce(handleResize, 200)
              let isFirstTrigger = true
              this.resizeObserver = new ResizeObserver(function (entries) {
                entries.forEach(function (entry) {
                  let _entry$target = entry.target,
                    clientWidth = _entry$target.clientWidth,
                    clientHeight = _entry$target.clientHeight
                  if (isFirstTrigger) {
                    isFirstTrigger = false
                    return
                  }
                  debounceHandle({
                    width: clientWidth,
                    height: clientHeight,
                  })
                })
              })
              this.resizeObserver.observe(ctrDom)
            }
          } else {
            console.error('Required "containerId"')
          }
        },
      },
      {
        key: 'unWatchResize',
        value: function unWatchResize() {
          if (this.resizeObserver) {
            this.resizeObserver.disconnect()
            this.resizeObserver = null
          }
        },
      },
      {
        key: 'toThousandString',
        value: function toThousandString(num, precision) {
          let tempResult = Number(num)
          if (isNaN(tempResult)) {
            return String(num)
          }
          let tempStrList = tempResult.toFixed(precision === undefined ? 2 : precision).split('.')
          return tempStrList.length === 2
            ? ''.concat(Number(tempStrList[0]).toLocaleString(), '.').concat(tempStrList[1])
            : Number(tempStrList[0]).toLocaleString()
        },
      },
    ],
    [
      {
        key: 'colorToRgba',
        value: function colorToRgba(color) {
          let opacity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1
          let RGBA = color
          if (color.includes('#')) {
            RGBA =
              'rgba(' +
              parseInt('0x' + color.slice(1, 3)) +
              ', ' +
              parseInt('0x' + color.slice(3, 5)) +
              ', ' +
              parseInt('0x' + color.slice(5, 7)) +
              ', ' +
              opacity +
              ')'
          } else if (color.includes('rgb(')) {
            RGBA = color.split(')')[0] + ', ' + opacity + ')'
          }
          return RGBA
        },
      },
      {
        key: 'throttle',
        value: function throttle(fn, delay) {
          let _this2 = this
          let timer
          let last
          return function () {
            for (
              var _len = arguments.length, argv = new Array(_len), _key = 0;
              _key < _len;
              _key++
            ) {
              argv[_key] = arguments[_key]
            }
            let now = performance.now()
            if (!last || last + delay <= now) {
              last = now
              timer && clearTimeout(timer)
              fn.apply(_this2, argv)
            } else {
              timer && clearTimeout(timer)
              timer = window.setTimeout(function () {
                last = now
                timer = undefined
                fn.apply(_this2, argv)
              }, delay)
            }
          }
        },
      },
      {
        key: 'debounce',
        value: function debounce(fn, delay) {
          let _this3 = this
          let timer
          return function () {
            for (
              var _len2 = arguments.length, argv = new Array(_len2), _key2 = 0;
              _key2 < _len2;
              _key2++
            ) {
              argv[_key2] = arguments[_key2]
            }
            timer && clearTimeout(timer)
            timer = window.setTimeout(function () {
              fn.apply(_this3, argv)
              timer = undefined
            }, delay)
          }
        },
      },
      {
        key: 'deepCopy',
        value: function deepCopy(obj) {
          let results =
            _typeof(obj) === 'object' ? (Array.isArray(obj) ? [] : obj === null ? null : {}) : obj
          if (_typeof(results) === 'object' && results !== null) {
            for (let item in obj) {
              if (Object.prototype.hasOwnProperty.call(obj, item)) {
                results[item] = DepthChart.deepCopy(obj[item])
              }
            }
          }
          return results
        },
      },
      {
        key: 'sortListWithKey',
        value: function sortListWithKey(list, key, type) {
          let tempList = DepthChart.deepCopy(list)
          return tempList.sort(DepthChart.compareListOfKey(key, type))
        },
      },
      {
        key: 'compareListOfKey',
        value: function compareListOfKey(key, type) {
          return function sortGen(m, n) {
            let _m$key, _n$key
            let a = isNaN(Number(m[key]))
              ? (_m$key = m[key]) === null || _m$key === void 0
                ? void 0
                : _m$key.toUpperCase()
              : Number(m[key])
            let b = isNaN(Number(n[key]))
              ? (_n$key = n[key]) === null || _n$key === void 0
                ? void 0
                : _n$key.toUpperCase()
              : Number(n[key])
            if (a < b) {
              return type === 'up' ? -1 : 1
            }
            if (a > b) {
              return type === 'up' ? 1 : -1
            }
            return 0
          }
        },
      },
    ],
  )
  return DepthChart
})()
export { DepthChart as default }
