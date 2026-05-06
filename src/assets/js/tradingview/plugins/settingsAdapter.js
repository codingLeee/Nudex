import _classCallCheck from '@babel/runtime/helpers/esm/classCallCheck'
import _createClass from '@babel/runtime/helpers/esm/createClass'

var SettingsAdapter = /*#__PURE__*/ (function () {
  function SettingsAdapter(storyKey) {
    _classCallCheck(this, SettingsAdapter)
    this.storyKey = void 0
    this.storySettings = void 0
    this.resolutionKey = 'chart.lastUsedTimeBasedResolution'
    this.themeKey = 'current_theme.name'
    this.escapeKeys = [
      'chartproperties',
      'chartproperties.mainSeriesProperties',
      'ChartDrawingToolbarWidget.visible', // 为实现第一次打开、及保存恢复后续状态，将该key另做配置
    ]
    this.storyKey = ''.concat(storyKey, '.adapter')
    var storySettings = localStorage.getItem(this.storyKey)
    this.storySettings = storySettings ? JSON.parse(storySettings) : {}
    localStorage.removeItem('tradingview.chartproperties')
    localStorage.removeItem('tradingview.chartproperties.mainSeriesProperties')
  }
  _createClass(SettingsAdapter, [
    {
      key: 'getInitialSettings',
      value: function getInitialSettings() {
        return this.storySettings
      },
    },
    {
      key: 'setValue',
      value: function setValue(key, value) {
        if (!this.escapeKeys.includes(key)) {
          this.storySettings[key] = value
          localStorage.setItem(this.storyKey, JSON.stringify(this.storySettings))
        }
      },
    },
    {
      key: 'removeValue',
      value: function removeValue(key) {
        if (this.storySettings[key]) {
          delete this.storySettings[key]
          localStorage.setItem(this.storyKey, JSON.stringify(this.storySettings))
        }
      },
    },
    {
      key: 'getResolution',
      value: function getResolution() {
        return this.storySettings[this.resolutionKey]
      },
    },
    {
      key: 'setResolution',
      value: function setResolution(resolution) {
        this.storySettings[this.resolutionKey] = resolution
        localStorage.setItem(this.storyKey, JSON.stringify(this.storySettings))
      },
    },
    {
      key: 'getInitAutoSaveTheme',
      value: function getInitAutoSaveTheme() {
        return this.storySettings[this.themeKey]
      },
    },
    {
      key: 'setAutoSaveTheme',
      value: function setAutoSaveTheme(theme) {
        this.storySettings[this.themeKey] = theme
        localStorage.setItem(this.storyKey, JSON.stringify(this.storySettings))
      },
    },
    {
      key: 'clear',
      value: function clear() {
        this.storySettings = {}
        localStorage.removeItem(this.storyKey)
        localStorage.removeItem(this.resolutionKey)
      },
    },
  ])
  return SettingsAdapter
})()
export { SettingsAdapter as default }
