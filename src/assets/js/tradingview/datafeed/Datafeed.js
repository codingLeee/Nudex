import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'

import { supportedResolutions as localSupportedResolutions } from '../config'
import { formatResolution } from '../utils'

var Datafeed = /*#__PURE__*/ (function () {
  function Datafeed(feedOptions) {
    _classCallCheck(this, Datafeed)
    this.supportedResolutions = void 0
    this.symbols = void 0
    this.getBars = void 0
    this.subscribeBars = void 0
    this.unsubscribeBars = void 0
    var version = feedOptions.version,
      symbols = feedOptions.symbols,
      getBars = feedOptions.getBars,
      supportedResolutions = feedOptions.supportedResolutions,
      subscribeBars = feedOptions.subscribeBars,
      unsubscribeBars = feedOptions.unsubscribeBars
    this.supportedResolutions = supportedResolutions || localSupportedResolutions
    this.symbols = symbols
    this.getBars = function (symbolInfo, resolution) {
      var from, to, onHistoryCallback, onErrorCallback, firstDataRequest
      for (
        var _len = arguments.length, params = new Array(_len > 2 ? _len - 2 : 0), _key = 2;
        _key < _len;
        _key++
      ) {
        params[_key - 2] = arguments[_key]
      }
      if (version > 18) {
        var _params$ = params[0]
        from = _params$.from
        to = _params$.to
        firstDataRequest = _params$.firstDataRequest
        onHistoryCallback = params[1]
        onErrorCallback = params[2]
      } else {
        from = params[0]
        to = params[1]
        onHistoryCallback = params[2]
        onErrorCallback = params[3]
        firstDataRequest = params[4]
      }
      getBars(
        symbolInfo,
        formatResolution(resolution),
        from,
        to,
        onHistoryCallback,
        onErrorCallback,
        firstDataRequest,
      )
    }
    this.subscribeBars = function (
      symbolInfo,
      resolution,
      onRealtimeCallback,
      subscriberUID,
      onResetCacheNeededCallback,
    ) {
      subscribeBars(
        symbolInfo,
        formatResolution(resolution),
        onRealtimeCallback,
        subscriberUID,
        onResetCacheNeededCallback,
      )
    }
    this.unsubscribeBars = unsubscribeBars
  }
  _createClass(Datafeed, [
    {
      key: 'onReady',
      value: function onReady(configurationData) {
        var _this = this
        setTimeout(function () {
          // 保证执行
          configurationData({
            exchanges: [],
            symbolsTypes: [],
            supported_resolutions: _this.supportedResolutions,
            supports_marks: false,
            supports_search: false,
            supports_time: true,
            supports_timescale_marks: false,
            has_no_volume: false,
          })
        })
      },
    },
    {
      key: 'resolveSymbol',
      value: function resolveSymbol(symbolName, onSymbolResolvedCallback, onResolveErrorCallback) {
        var _this2 = this
        setTimeout(function () {
          // 保证执行
          var symbolInfo = null
          Object.keys(_this2.symbols).some(function (name) {
            if (name.includes(symbolName)) {
              symbolInfo = _this2.symbols[name]
              return true
            }
            return false
          })
          if (symbolInfo) {
            onSymbolResolvedCallback(symbolInfo)
          } else {
            onResolveErrorCallback()
          }
        })
      },
    },
    {
      key: 'searchSymbols',
      value: function searchSymbols(userInput, exchange, symbolType, onResultReadyCallback) {
        var _this3 = this
        var result = []
        Object.keys(this.symbols).forEach(function (symbolName) {
          if (symbolName.includes(userInput)) {
            result.push(_this3.symbols[symbolName])
          }
        })
        onResultReadyCallback(result)
      },
    },
  ])
  return Datafeed
})()
export { Datafeed as default }
