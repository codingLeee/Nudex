/* eslint-disable */
import keepDrawingBar from '../plugins/keepDrawingBar'
export default function onChartReady(chartInstance, _ref) {
  var localSettingKey = _ref.localSettingKey,
    commonStyleSettingKey = _ref.commonStyleSettingKey,
    needOpenDrawingBar = _ref.needOpenDrawingBar,
    localDrawingBarKey = _ref.localDrawingBarKey,
    includeIndicatorsList = _ref.includeIndicatorsList
  if (chartInstance) {
    // 存储
    if (localSettingKey) {
      chartInstance.subscribe('onAutoSaveNeeded', function () {
        chartInstance.save(function (state) {
          localStorage.setItem(localSettingKey, JSON.stringify(state)) // 存在样式同步key, 如正向样式设置需要同步到反向
          if (commonStyleSettingKey) {
            try {
              var _ref2 = state.charts[0] || {},
                timezone = _ref2.timezone,
                chartProperties = _ref2.chartProperties
              if (timezone || chartProperties) {
                localStorage.setItem(
                  commonStyleSettingKey,
                  JSON.stringify({
                    timezone: timezone,
                    chartProperties: chartProperties,
                  }),
                )
              } // eslint-disable-next-line
            } catch (e) {}
          }
        })
      })
    } // 开关画图工具侧边栏
    if (needOpenDrawingBar || localDrawingBarKey) {
      keepDrawingBar(chartInstance, needOpenDrawingBar, localDrawingBarKey)
    } // 添加或删除指标 关闭对话框
    chartInstance.subscribe('study_event', function () {
      chartInstance.closePopupsAndDialogs()
    })
    var activeChart = chartInstance.activeChart() // 切换周期时 若 显示可视区 最高最低价 存在数据获取异常
    // 使用 chartInstance.isLoading 作为获取开关
    activeChart.onIntervalChanged().subscribe(null, function () {
      chartInstance.isLoading = true
    })
    activeChart.onDataLoaded().subscribe(null, function () {
      chartInstance.isLoading = false
    }) // 显示指标
    if (includeIndicatorsList && includeIndicatorsList.length) {
      try {
        var plottedStudies = activeChart.getAllStudies() || []
        includeIndicatorsList.forEach(
          // eslint-disable-next-line
          function (_ref3, idx) {
            var name = _ref3.name,
              forceOverlay = _ref3.forceOverlay,
              lock = _ref3.lock,
              inputs = _ref3.inputs,
              overrides = _ref3.overrides,
              options = _ref3.options,
              type = _ref3.type,
              isOnce = _ref3.isOnce
            // 一次性 且未创建 || 非一次性 且 已有指标位包含
            var needCreate =
              (isOnce && !localStorage.getItem(localSettingKey)) ||
              (!isOnce &&
                !plottedStudies.some(function (study) {
                  return study.name === name
                }))
            if (needCreate) {
              activeChart
                .createStudy(name, forceOverlay, lock, inputs, overrides, options)
                .then(function (studyId) {
                  if (type && localSettingKey) {
                    localStorage.setItem(
                      ''.concat(localSettingKey, '.').concat(type),
                      studyId.toString(),
                    )
                  }
                  if (idx === includeIndicatorsList.length - 1) {
                    try {
                      activeChart.getPanes()[0].getRightPriceScales()[0].setMode(0)
                    } catch (e) {
                      //
                    }
                  }
                })
            }
          },
        )
      } catch (e) {
        //
      }
    }
  }
}
