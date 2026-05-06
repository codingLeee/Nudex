import _createForOfIteratorHelper from '@babel/runtime/helpers/esm/createForOfIteratorHelper'
import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'
import _typeof from '@babel/runtime/helpers/esm/typeof'
/* eslint-disable */
!(function (e, t) {
  'object' == (typeof exports === 'undefined' ? 'undefined' : _typeof(exports)) &&
  'undefined' != typeof module
    ? t(exports)
    : 'function' == typeof define && define.amd
      ? define(['exports'], t)
      : t(((e = 'undefined' != typeof globalThis ? globalThis : e || self).TradingView = {}))
})(this, function (e) {
  'use strict'
  function t(e, i) {
    var n = Object.assign({}, e)
    for (var _o in i) {
      'object' != _typeof(e[_o]) || null === e[_o] || Array.isArray(e[_o])
        ? void 0 !== i[_o] && (n[_o] = i[_o])
        : (n[_o] = t(e[_o], i[_o]))
    }
    return n
  }
  var i = {
      mobile: {
        disabled_features: [
          'left_toolbar',
          'header_widget',
          'timeframes_toolbar',
          'edit_buttons_in_legend',
          'context_menus',
          'control_bar',
          'border_around_the_chart',
        ],
        enabled_features: [],
      },
    },
    n = {
      width: 800,
      height: 500,
      interval: '1D',
      timezone: 'Etc/UTC',
      container: '',
      library_path: '',
      locale: 'en',
      widgetbar: {
        details: !1,
        watchlist: !1,
        watchlist_settings: {
          default_symbols: [],
        },
      },
      overrides: {
        'mainSeriesProperties.showCountdown': !1,
      },
      studies_overrides: {},
      trading_customization: {
        position: {},
        order: {},
      },
      brokerConfig: {
        configFlags: {},
      },
      fullscreen: !1,
      autosize: !1,
      disabled_features: [],
      enabled_features: [],
      debug: !1,
      logo: {},
      time_frames: [
        {
          text: '5y',
          resolution: '1W',
        },
        {
          text: '1y',
          resolution: '1W',
        },
        {
          text: '6m',
          resolution: '120',
        },
        {
          text: '3m',
          resolution: '60',
        },
        {
          text: '1m',
          resolution: '30',
        },
        {
          text: '5d',
          resolution: '5',
        },
        {
          text: '1d',
          resolution: '1',
        },
      ],
      client_id: '0',
      user_id: '0',
      charts_storage_api_version: '1.0',
      favorites: {
        intervals: [],
        chartTypes: [],
      },
    }
  function o() {
    return 'CL v20.033 (internal id 9df149da @ 2021-11-17T10:20:51.511Z)'
  }
  var s = /*#__PURE__*/ (function () {
    function s(e) {
      _classCallCheck(this, s)
      if (
        ((this._id = 'tradingview_'.concat(
          ((1048576 * (1 + Math.random())) | 0).toString(16).substring(1),
        )),
        (this._ready = !1),
        (this._readyHandlers = []),
        (this._onWindowResize = this._autoResizeChart.bind(this)),
        !e.datafeed)
      )
        throw new Error('Datafeed is not defined')
      if (((this._options = t(n, e)), e.preset)) {
        var _t = i[e.preset]
        _t
          ? (void 0 !== this._options.disabled_features
              ? (this._options.disabled_features = this._options.disabled_features.concat(
                  _t.disabled_features,
                ))
              : (this._options.disabled_features = _t.disabled_features),
            void 0 !== this._options.enabled_features
              ? (this._options.enabled_features = this._options.enabled_features.concat(
                  _t.enabled_features,
                ))
              : (this._options.enabled_features = _t.enabled_features))
          : console.warn('Unknown preset: `' + e.preset + '`')
      }
      'Dark' === this._options.theme &&
        void 0 === this._options.loading_screen &&
        (this._options.loading_screen = {
          backgroundColor: '#131722',
        }),
        this._create()
    }
    _createClass(s, [
      {
        key: 'onChartReady',
        value: function onChartReady(e) {
          this._ready ? e.call(this) : this._readyHandlers.push(e)
        },
      },
      {
        key: 'headerReady',
        value: function headerReady() {
          var _this = this
          return this._innerWindowLoaded.then(function () {
            return _this._innerWindow().headerReady()
          })
        },
      },
      {
        key: 'onGrayedObjectClicked',
        value: function onGrayedObjectClicked(e) {
          this._innerAPI().onGrayedObjectClicked(e)
        },
      },
      {
        key: 'onShortcut',
        value: function onShortcut(e, t) {
          this._innerWindow().createShortcutAction(e, t)
        },
      },
      {
        key: 'subscribe',
        value: function subscribe(e, t) {
          this._innerAPI().subscribe(e, t)
        },
      },
      {
        key: 'unsubscribe',
        value: function unsubscribe(e, t) {
          this._innerAPI().unsubscribe(e, t)
        },
      },
      {
        key: 'chart',
        value: function chart(e) {
          return this._innerAPI().chart(e)
        },
      },
      {
        key: 'getLanguage',
        value: function getLanguage() {
          return this._options.locale
        },
      },
      {
        key: 'setSymbol',
        value: function setSymbol(e, t, i) {
          this._innerAPI().changeSymbol(e, t, i)
        },
      },
      {
        key: 'remove',
        value: function remove() {
          window.removeEventListener('resize', this._onWindowResize),
            this._readyHandlers.splice(0, this._readyHandlers.length),
            delete window[this._id],
            this._iFrame.parentNode && this._iFrame.parentNode.removeChild(this._iFrame)
        },
      },
      {
        key: 'closePopupsAndDialogs',
        value: function closePopupsAndDialogs() {
          this._innerAPI().closePopupsAndDialogs()
        },
      },
      {
        key: 'selectLineTool',
        value: function selectLineTool(e) {
          this._innerAPI().selectLineTool(e)
        },
      },
      {
        key: 'selectedLineTool',
        value: function selectedLineTool() {
          return this._innerAPI().selectedLineTool()
        },
      },
      {
        key: 'save',
        value: function save(e) {
          this._innerAPI().saveChart(e)
        },
      },
      {
        key: 'load',
        value: function load(e, t) {
          this._innerAPI().loadChart({
            json: e,
            extendedData: t,
          })
        },
      },
      {
        key: 'getSavedCharts',
        value: function getSavedCharts(e) {
          this._innerAPI().getSavedCharts(e)
        },
      },
      {
        key: 'loadChartFromServer',
        value: function loadChartFromServer(e) {
          this._innerAPI().loadChartFromServer(e)
        },
      },
      {
        key: 'saveChartToServer',
        value: function saveChartToServer(e, t, i) {
          this._innerAPI().saveChartToServer(e, t, i)
        },
      },
      {
        key: 'removeChartFromServer',
        value: function removeChartFromServer(e, t) {
          this._innerAPI().removeChartFromServer(e, t)
        },
      },
      {
        key: 'onContextMenu',
        value: function onContextMenu(e) {
          this._innerAPI().onContextMenu(e)
        },
      },
      {
        key: 'createButton',
        value: function createButton(e) {
          return this._innerWindow().createButton(e)
        },
      },
      {
        key: 'showNoticeDialog',
        value: function showNoticeDialog(e) {
          this._innerAPI().showNoticeDialog(e)
        },
      },
      {
        key: 'showConfirmDialog',
        value: function showConfirmDialog(e) {
          this._innerAPI().showConfirmDialog(e)
        },
      },
      {
        key: 'showLoadChartDialog',
        value: function showLoadChartDialog() {
          this._innerAPI().showLoadChartDialog()
        },
      },
      {
        key: 'showSaveAsChartDialog',
        value: function showSaveAsChartDialog() {
          this._innerAPI().showSaveAsChartDialog()
        },
      },
      {
        key: 'symbolInterval',
        value: function symbolInterval() {
          return this._innerAPI().getSymbolInterval()
        },
      },
      {
        key: 'mainSeriesPriceFormatter',
        value: function mainSeriesPriceFormatter() {
          return this._innerAPI().mainSeriesPriceFormatter()
        },
      },
      {
        key: 'getIntervals',
        value: function getIntervals() {
          return this._innerAPI().getIntervals()
        },
      },
      {
        key: 'getStudiesList',
        value: function getStudiesList() {
          return this._innerAPI().getStudiesList()
        },
      },
      {
        key: 'addCustomCSSFile',
        value: function addCustomCSSFile(e) {
          this._innerWindow().addCustomCSSFile(e)
        },
      },
      {
        key: 'applyOverrides',
        value: function applyOverrides(e) {
          ;(this._options = t(this._options, {
            overrides: e,
          })),
            this._innerWindow().applyOverrides(e)
        },
      },
      {
        key: 'applyStudiesOverrides',
        value: function applyStudiesOverrides(e) {
          this._innerWindow().applyStudiesOverrides(e)
        },
      },
      {
        key: 'watchList',
        value: function watchList() {
          return this._innerAPI().watchlist()
        },
      },
      {
        key: 'activeChart',
        value: function activeChart() {
          return this._innerAPI().activeChart()
        },
      },
      {
        key: 'chartsCount',
        value: function chartsCount() {
          return this._innerAPI().chartsCount()
        },
      },
      {
        key: 'layout',
        value: function layout() {
          return this._innerAPI().layout()
        },
      },
      {
        key: 'setLayout',
        value: function setLayout(e) {
          this._innerAPI().setLayout(e)
        },
      },
      {
        key: 'layoutName',
        value: function layoutName() {
          return this._innerAPI().layoutName()
        },
      },
      {
        key: 'changeTheme',
        value: function changeTheme(e, t) {
          this._innerWindow().changeTheme(e, t)
        },
      },
      {
        key: 'getTheme',
        value: function getTheme() {
          return this._innerWindow().getTheme()
        },
      },
      {
        key: 'takeScreenshot',
        value: function takeScreenshot() {
          this._innerAPI().takeScreenshot()
        },
      },
      {
        key: 'lockAllDrawingTools',
        value: function lockAllDrawingTools() {
          return this._innerAPI().lockAllDrawingTools()
        },
      },
      {
        key: 'hideAllDrawingTools',
        value: function hideAllDrawingTools() {
          return this._innerAPI().hideAllDrawingTools()
        },
      },
      {
        key: 'drawOnAllCharts',
        value: function drawOnAllCharts(e) {
          this._innerAPI().drawOnAllCharts(e)
        },
      },
      {
        key: 'magnetEnabled',
        value: function magnetEnabled() {
          return this._innerAPI().magnetEnabled()
        },
      },
      {
        key: 'magnetMode',
        value: function magnetMode() {
          return this._innerAPI().magnetMode()
        },
      },
      {
        key: 'undoRedoState',
        value: function undoRedoState() {
          return this._innerAPI().undoRedoState()
        },
      },
      {
        key: 'setIntervalLinkingEnabled',
        value: function setIntervalLinkingEnabled(e) {
          this._innerAPI().setIntervalLinkingEnabled(e)
        },
      },
      {
        key: 'setTimeFrame',
        value: function setTimeFrame(e) {
          this._innerAPI().setTimeFrame(e)
        },
      },
      {
        key: 'symbolSync',
        value: function symbolSync() {
          return this._innerAPI().symbolSync()
        },
      },
      {
        key: 'intervalSync',
        value: function intervalSync() {
          return this._innerAPI().intervalSync()
        },
      },
      {
        key: 'crosshairSync',
        value: function crosshairSync() {
          return this._innerAPI().crosshairSync()
        },
      },
      {
        key: 'timeSync',
        value: function timeSync() {
          return this._innerAPI().timeSync()
        },
      },
      {
        key: 'getAllFeatures',
        value: function getAllFeatures() {
          return this._innerWindow().getAllFeatures()
        },
      },
      {
        key: 'clearUndoHistory',
        value: function clearUndoHistory() {
          return this._innerAPI().clearUndoHistory()
        },
      },
      {
        key: 'undo',
        value: function undo() {
          return this._innerAPI().undo()
        },
      },
      {
        key: 'redo',
        value: function redo() {
          return this._innerAPI().redo()
        },
      },
      {
        key: 'startFullscreen',
        value: function startFullscreen() {
          this._innerAPI().startFullscreen()
        },
      },
      {
        key: 'exitFullscreen',
        value: function exitFullscreen() {
          this._innerAPI().exitFullscreen()
        },
      },
      {
        key: 'takeClientScreenshot',
        value: function takeClientScreenshot(e) {
          return this._innerAPI().takeClientScreenshot(e)
        },
      },
      {
        key: '_innerAPI',
        value: function _innerAPI() {
          return this._innerWindow().tradingViewApi
        },
      },
      {
        key: '_innerWindow',
        value: function _innerWindow() {
          return this._iFrame.contentWindow
        },
      },
      {
        key: '_autoResizeChart',
        value: function _autoResizeChart() {
          this._options.fullscreen && (this._iFrame.style.height = window.innerHeight + 'px')
        },
      },
      {
        key: '_create',
        value: function _create() {
          var _this2 = this
          var e = this._render()
          this._options.container_id &&
            console.warn(
              '`container_id` is now deprecated. Please use `container` instead to either still pass a string or an `HTMLElement`.',
            )
          var t = this._options.container_id || this._options.container,
            i = 'string' == typeof t ? document.getElementById(t) : t
          if (null === i)
            throw new Error('There is no such element - #'.concat(this._options.container))
          ;(i.innerHTML = e), (this._iFrame = i.querySelector('#'.concat(this._id)))
          var n = this._iFrame
          ;(this._options.autosize || this._options.fullscreen) &&
            ((n.style.width = '100%'), this._options.fullscreen || (n.style.height = '100%')),
            window.addEventListener('resize', this._onWindowResize),
            this._onWindowResize(),
            (this._innerWindowLoaded = new Promise(function (e) {
              var t = function t() {
                n.removeEventListener('load', t, !1), e()
              }
              n.addEventListener('load', t, !1)
            })),
            this._innerWindowLoaded.then(function () {
              _this2._innerWindow().widgetReady(function () {
                _this2._ready = !0
                var _iterator = _createForOfIteratorHelper(_this2._readyHandlers),
                  _step
                try {
                  for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                    var _t2 = _step.value
                    try {
                      _t2.call(_this2)
                    } catch (e) {
                      console.error(e)
                    }
                  }
                } catch (err) {
                  _iterator.e(err)
                } finally {
                  _iterator.f()
                }
                _this2._innerWindow().initializationFinished()
              })
            })
        },
      },
      {
        key: '_render',
        value: function _render() {
          var e = window
          if (
            ((e[this._id] = {
              datafeed: this._options.datafeed,
              customFormatters: this._options.custom_formatters || this._options.customFormatters,
              brokerFactory: this._options.broker_factory || this._options.brokerFactory,
              overrides: this._options.overrides,
              studiesOverrides: this._options.studies_overrides,
              tradingCustomization: this._options.trading_customization,
              disabledFeatures: this._options.disabled_features,
              enabledFeatures: this._options.enabled_features,
              brokerConfig: this._options.broker_config || this._options.brokerConfig,
              restConfig: this._options.restConfig,
              favorites: this._options.favorites,
              logo: this._options.logo,
              numeric_formatting: this._options.numeric_formatting,
              rss_news_feed: this._options.rss_news_feed,
              newsProvider: this._options.news_provider,
              loadLastChart: this._options.load_last_chart,
              saveLoadAdapter: this._options.save_load_adapter,
              loading_screen: this._options.loading_screen,
              settingsAdapter: this._options.settings_adapter,
              getCustomIndicators: this._options.custom_indicators_getter,
              additionalSymbolInfoFields: this._options.additional_symbol_info_fields,
              headerWidgetButtonsMode: this._options.header_widget_buttons_mode,
            }),
            this._options.saved_data)
          )
            (e[this._id].chartContent = {
              json: this._options.saved_data,
            }),
              this._options.saved_data_meta_info &&
                (e[this._id].chartContentExtendedData = this._options.saved_data_meta_info)
          else if (!this._options.load_last_chart && !this._options.symbol)
            throw new Error(
              "Symbol is not defined: either 'symbol' or 'load_last_chart' option must be set",
            )
          var t =
            (this._options.library_path || '') +
            ''.concat(encodeURIComponent(this._options.locale), '-tv-chart.9df149da.html#symbol=') +
            encodeURIComponent(this._options.symbol || '') +
            '&interval=' +
            encodeURIComponent(this._options.interval) +
            (this._options.timeframe
              ? '&timeframe=' + encodeURIComponent(this._options.timeframe)
              : '') +
            (this._options.toolbar_bg
              ? '&toolbarbg=' + encodeURIComponent(this._options.toolbar_bg.replace('#', ''))
              : '') +
            (this._options.studies_access
              ? '&studiesAccess=' + encodeURIComponent(JSON.stringify(this._options.studies_access))
              : '') +
            '&widgetbar=' +
            encodeURIComponent(JSON.stringify(this._options.widgetbar)) +
            (this._options.drawings_access
              ? '&drawingsAccess=' +
                encodeURIComponent(JSON.stringify(this._options.drawings_access))
              : '') +
            '&timeFrames=' +
            encodeURIComponent(JSON.stringify(this._options.time_frames)) +
            '&locale=' +
            encodeURIComponent(this._options.locale) +
            '&uid=' +
            encodeURIComponent(this._id) +
            '&clientId=' +
            encodeURIComponent(String(this._options.client_id)) +
            '&userId=' +
            encodeURIComponent(String(this._options.user_id)) +
            (this._options.charts_storage_url
              ? '&chartsStorageUrl=' + encodeURIComponent(this._options.charts_storage_url)
              : '') +
            (this._options.charts_storage_api_version
              ? '&chartsStorageVer=' + encodeURIComponent(this._options.charts_storage_api_version)
              : '') +
            (this._options.custom_css_url
              ? '&customCSS=' + encodeURIComponent(this._options.custom_css_url)
              : '') +
            (this._options.auto_save_delay
              ? '&autoSaveDelay=' + encodeURIComponent(String(this._options.auto_save_delay))
              : '') +
            '&debug=' +
            encodeURIComponent(String(this._options.debug)) +
            (this._options.snapshot_url
              ? '&snapshotUrl=' + encodeURIComponent(this._options.snapshot_url)
              : '') +
            (this._options.timezone
              ? '&timezone=' + encodeURIComponent(this._options.timezone)
              : '') +
            (this._options.study_count_limit
              ? '&studyCountLimit=' + encodeURIComponent(String(this._options.study_count_limit))
              : '') +
            (this._options.symbol_search_request_delay
              ? '&ssreqdelay=' +
                encodeURIComponent(String(this._options.symbol_search_request_delay))
              : '') +
            (this._options.compare_symbols
              ? '&compareSymbols=' +
                encodeURIComponent(JSON.stringify(this._options.compare_symbols))
              : '') +
            (this._options.theme
              ? '&theme=' + encodeURIComponent(String(this._options.theme))
              : '') +
            (this._options.header_widget_buttons_mode
              ? '&header_widget_buttons_mode=' +
                encodeURIComponent(String(this._options.header_widget_buttons_mode))
              : '') +
            (this._options.time_scale
              ? '&time_scale=' + encodeURIComponent(JSON.stringify(this._options.time_scale))
              : '')
          return (
            '<iframe id="' +
            this._id +
            '" name="' +
            this._id +
            '"  src="' +
            t +
            '"' +
            (this._options.autosize || this._options.fullscreen
              ? ''
              : ' width="' + this._options.width + '" height="' + this._options.height + '"') +
            ' title="Financial Chart" frameborder="0" allowTransparency="true" scrolling="no" allowfullscreen style="display:block;"></iframe>'
          )
        },
      },
    ])
    return s
  })()
  ;(window.TradingView = window.TradingView || {}),
    (window.TradingView.version = o),
    (e.version = o),
    (e.widget = s),
    Object.defineProperty(e, '__esModule', {
      value: !0,
    })
})
