/* eslint-disable */
import _toConsumableArray from '@babel/runtime/helpers/esm/toConsumableArray'
import _objectSpread from '@babel/runtime/helpers/esm/objectSpread2'
import SettingsAdapter from '../plugins/settingsAdapter'
import getOverridesByTheme from '../overrides'
import Datafeed from '../datafeed/Datafeed'
import {
  disableFeatures as localDisableFeatures,
  enableFeatures as localEnableFeatures,
  favoriteResolutions as localFavoriteResolutions,
} from '../config'
import { widget as LocalWidget } from '../tv_lib/v16/charting_library.min'
export default function createWidget(config, chartScope, Widget) {
  var _config$tradingViewVe = config.tradingViewVersion,
    tradingViewVersion = _config$tradingViewVe === void 0 ? 16 : _config$tradingViewVe,
    containerId = config.containerId,
    libraryPath = config.libraryPath,
    symbol = config.symbol,
    _config$initInterval = config.initInterval,
    initInterval = _config$initInterval === void 0 ? '30' : _config$initInterval,
    adjustInterval = config.adjustInterval,
    symbols = config.symbols,
    getBars = config.getBars,
    _subscribeBars = config.subscribeBars,
    unsubscribeBars = config.unsubscribeBars,
    supportedResolutions = config.supportedResolutions,
    disableFeatures = config.disableFeatures,
    enableFeatures = config.enableFeatures,
    _config$locale = config.locale,
    locale = _config$locale === void 0 ? 'en' : _config$locale,
    _config$theme = config.theme,
    theme = _config$theme === void 0 ? 'dark' : _config$theme,
    overrides = config.overrides,
    studiesOverrides = config.studiesOverrides,
    localSettingKey = config.localSettingKey,
    commonStyleSettingKey = config.commonStyleSettingKey,
    customIndicators = config.customIndicators,
    loadingBg = config.loadingBg,
    favoriteResolutions = config.favoriteResolutions,
    favoriteChartTypes = config.favoriteChartTypes // 存储覆盖实例，
  // 如果有commonStyleSettingKey，说明需要多处共用设置、优先取commonStyleSettingKey，但前提是要localSettingKey 存在
  var settingsAdapterInstance = localSettingKey
    ? new SettingsAdapter(commonStyleSettingKey || localSettingKey)
    : null // 有通用样式设置需求时，需要同步通用样式设置
  var commonSettingString
  if (commonStyleSettingKey) {
    commonSettingString = localStorage.getItem(commonStyleSettingKey)
  } // 本地图表存储
  var localSaveStateString = localSettingKey ? localStorage.getItem(localSettingKey) : ''
  var localSaveState = localSaveStateString ? JSON.parse(localSaveStateString) : null // 同步通用设置
  if (commonSettingString && localSaveState) {
    try {
      var commonSettingObj = JSON.parse(commonSettingString)
      var chartProperties = commonSettingObj.chartProperties,
        timezone = commonSettingObj.timezone // 传入的主题 与本地存储的主题不一致 清空主题相关设置
      var autoSaveTheme = settingsAdapterInstance
        ? settingsAdapterInstance.getInitAutoSaveTheme()
        : undefined
      if (autoSaveTheme && autoSaveTheme !== theme) {
        delete localSaveState.charts[0].chartProperties
        settingsAdapterInstance.setAutoSaveTheme(theme)
        if (commonStyleSettingKey) {
          delete commonSettingObj.chartProperties
          localStorage.setItem(commonStyleSettingKey, JSON.stringify(commonSettingObj))
          delete localSaveState.charts[0].chartProperties
          localStorage.setItem(localSettingKey, JSON.stringify(localSaveState))
        }
      } else if (chartProperties) {
        localSaveState.charts[0].chartProperties = chartProperties
      }
      if (timezone) {
        localSaveState.charts[0].timezone = timezone
      } // eslint-disable-next-line
    } catch (e) {}
  } // 样式覆盖
  var themeOverrides = null
  if (!overrides || !studiesOverrides) {
    themeOverrides = getOverridesByTheme(theme)
  } // 周期优先级 adjustInterval > settingsAdapterInstance.getResolution() > initInterval，
  var realInterval
  if (adjustInterval) {
    realInterval = adjustInterval
    if (settingsAdapterInstance && settingsAdapterInstance.getResolution() !== adjustInterval) {
      settingsAdapterInstance.setResolution(adjustInterval)
    }
  } else {
    realInterval = settingsAdapterInstance
      ? settingsAdapterInstance.getResolution() || initInterval || '30'
      : initInterval || '30'
  } // 存储覆盖
  var settings_adapter = settingsAdapterInstance
    ? {
        settings_adapter: {
          initialSettings: settingsAdapterInstance.getInitialSettings(),
          setValue: function setValue(key, value) {
            // TV初始化会自动调用 此处 setValue方法，使用tvWidgets[containerId]._ready排查自动调用
            // eslint-disable-next-line no-underscore-dangle
            if (chartScope.chartWidget && chartScope.chartWidget._ready) {
              settingsAdapterInstance.setValue(key, value)
            }
          },
          removeValue: function removeValue(key) {
            settingsAdapterInstance.removeValue(key)
          },
        },
      }
    : {}
  var widgetOption = _objectSpread(
    _objectSpread(
      {
        debug: false,
        symbol: symbol,
        interval: realInterval,
        datafeed: new Datafeed({
          version: tradingViewVersion,
          symbols: symbols,
          supportedResolutions: supportedResolutions,
          getBars: getBars,
          subscribeBars: function subscribeBars(
            symbolInfo,
            resolution,
            onRealtimeCallback,
            subscribeUID,
            onResetCacheNeededCallback,
          ) {
            _subscribeBars(
              symbolInfo,
              resolution,
              onRealtimeCallback,
              subscribeUID,
              onResetCacheNeededCallback,
            ) // 暴露 onResetCacheNeededCallback 由于 chart().resetData()
            // 调用onResetCacheNeededCallback()后 执行：unsubscribeBars、getBars
            // 调用chart().resetData()后 执行：subscribeBars...
            chartScope.onResetCacheNeededCallbackList.push(onResetCacheNeededCallback)
          },
          unsubscribeBars: unsubscribeBars,
        }),
        library_path: libraryPath || '/tradingview/',
        locale: locale,
        fullscreen: false,
        autosize: true,
        theme: theme,
        custom_css_url: './custom.css?v=0.1.0',
        timezone: 'UTC',
        time_frames: [],
        saved_data: localSaveState,
        auto_save_delay: 0.4,
        disabled_features: disableFeatures ? disableFeatures : localDisableFeatures,
        enabled_features: enableFeatures ? enableFeatures : localEnableFeatures,
        loading_screen: loadingBg || (themeOverrides && themeOverrides.loadingBg),
        overrides: overrides || (themeOverrides && themeOverrides.overrides),
        studies_overrides: studiesOverrides || (themeOverrides && themeOverrides.studiesOverrides),
        favorites: {
          intervals: favoriteResolutions || localFavoriteResolutions,
          chartTypes: favoriteChartTypes || ['Line'],
        },
        time_scale: {
          min_bar_spacing: 0.8,
        },
      },
      settings_adapter,
    ),
    customIndicators,
  )
  widgetOption[tradingViewVersion > 18 ? 'container' : 'container_id'] = containerId
  return Widget ? new Widget(widgetOption) : new LocalWidget(widgetOption)
}
