import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import bignumber from 'bignumber.js'
import * as echarts from 'echarts'
import { graphic } from 'echarts/core'
import { useTranslation } from 'react-i18next'
import { Button, Box, Typography, Stack } from '@mui/material'

import formatPrecisionUI from '@/utils/formatPrecisionUI'
import { fetchUserAssetsChart } from '@/apis'

export default function AssetsTrend() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [chartData, setChartData] = useState([])
  const [activeAssets, setActiveAssets] = useState([])
  const [currentTimeSet, setCurrentTimeSet] = useState('7d')
  const [rate, setRate] = useState(0)
  const [activeTime, setActiveTime] = useState('-')

  const handleChangeTimeFrame = (frame) => {
    getChartData(timeFrames[frame])
    setCurrentTimeSet(frame)
  }
  const timeFrames = useMemo(() => {
    return {
      '7d': {
        interval: 1,
        intervalType: 'day',
        dayLength: 7,
      },
      '30d': {
        interval: 1,
        intervalType: 'day',
        dayLength: 30,
      },
      '3m': {
        interval: 1,
        intervalType: 'day',
        dayLength: 90,
      },
    }
  }, [])

  const getChartData = async (data) => {
    const { interval, intervalType, dayLength } = data
    try {
      const res = await fetchUserAssetsChart({
        interval,
        intervalType,
      })

      let d = res || []
      // const yesterday = dayjs().subtract(1, 'day')
      const now = dayjs()
      // 生成时间戳数组
      const timestamps = Array.from({ length: dayLength }, (_, i) =>
        now.subtract(i, 'day').startOf('day').valueOf(),
      ).reverse()
      let timeList = []
      let data = []
      let times = []
      for (const x of timestamps) {
        const item = d.find((y) => dayjs(y?.time).startOf('day').isSame(dayjs(x)))
        const amount = item?.amount || 0
        timeList.push({
          time: item?.time || x,
          amount: item?.amount.length > 28 ? 0 : amount,
        })
        data.push(item?.amount.length > 28 ? 0 : amount)
        times.push(item?.time || x)
      }
      setChartData(timeList)
      const lastTime = d[d.length - 1]?.amount
      setActiveAssets(lastTime ? lastTime : '0')
      setActiveTime(dayjs(d[d.length - 1]?.time).format('YYYY-MM-DD HH:mm'))
      drawPieChart(times, data, timeList)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    getChartData(timeFrames[currentTimeSet])
  }, [])

  useEffect(() => {
    if (chartData.length > 0) {
      chartDom.current.addEventListener('mouseout', () => {
        // 鼠标离开时恢复为最新的数据，并使用原点值计算涨跌
        const latestData = chartData[chartData.length - 1]
        const originAmount = chartData[0]?.amount || 0 // 原点的值
        const currentAmount = latestData?.amount || 0

        let percentageChange = '0'

        if (originAmount === 0 && currentAmount > 0) {
          percentageChange = '100'
        } else if (originAmount > 0 && currentAmount === 0) {
          percentageChange = '-100'
        } else if (originAmount > 0 && currentAmount > 0) {
          const change = new bignumber(currentAmount).minus(originAmount)
          percentageChange = change.div(originAmount).times(100).toFixed(2)
        }

        setRate(percentageChange)
        if (latestData) {
          setActiveAssets(latestData.amount)
          setActiveTime(dayjs(latestData.time).format('YYYY/MM/DD HH:mm'))
        }
      })
    }
  }, [chartData])

  const currentData = useCallback(
    (params, chartData) => {
      const { data, axisValue } = params[0]
      if (data) {
        const currentIndex = chartData.findIndex((item) => Number(item.time) === Number(axisValue))
        if (currentIndex > 0) {
          const previousAmount = chartData[0].amount
          const currentAmount = data
          let percentageChange = '0'

          if (previousAmount === 0 && currentAmount > 0) {
            // 从0到非零值，显示为100%
            percentageChange = '100'
          } else if (previousAmount > 0) {
            const change = new bignumber(currentAmount).minus(previousAmount)
            percentageChange = change.div(previousAmount).times(100).toFixed(2)
          }

          setRate(percentageChange)
        } else {
          setRate('0')
        }
        setActiveTime(dayjs(Number(axisValue)).format('YYYY/MM/DD HH:mm'))
        setActiveAssets(data)
      } else {
        setRate(0)
        setActiveTime(dayjs(Number(axisValue)).format('YYYY/MM/DD HH:mm'))
        setActiveAssets('0')
      }
    },
    [chartData],
  )

  const chartDom = useRef(null)
  const chartInstance = useRef(null)
  const drawPieChart = (xAxis, data, chartData) => {
    const options = {
      grid: {
        left: '20px',
        right: '20px',
        top: '5px',
        bottom: '20px',
      },
      tooltip: {
        trigger: 'axis',
        confine: true,
        formatter: function (params) {
          currentData(params, chartData)
          return null
        },
      },
      xAxis: {
        type: 'category',
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        boundaryGap: false,
        data: xAxis,
        axisLabel: {
          showMinLabel: true,
          showMaxLabel: true,
          show: true,
          formatter: (val) => {
            return dayjs(Number(val)).format('MM/DD')
          },
        },
      },
      yAxis: {
        show: false,
        type: 'value',
        splitLine: null,
        min: 'dataMin',
        max: 'dataMax',
      },
      series: [
        {
          type: 'line',
          smooth: true,
          areaStyle: {
            origin: 'start',
            normal: {
              color: new graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: 'rgb(88,226,194,0.4)',
                },
                {
                  offset: 1,
                  color: 'rgb(65,122,107,0)',
                },
              ]),
            },
          },
          color: '#58e2c2',
          data: data,
          showSymbol: false,
          connectNulls: true,
        },
      ],
    }
    if (!chartDom.current) return
    chartInstance.current = echarts.init(chartDom.current)
    chartInstance.current.setOption(options)
    window.onresize = () => {
      chartInstance.current.resize()
    }
  }

  return (
    <Box
      sx={{
        width: { xs: '100%', sm: '58%' },
        backgroundColor: { xs: '#1f1f1f', sm: '#332D3D' },
        borderRadius: '12px',
        padding: { xs: '12px 16px', sm: '28px 40px' },
      }}
    >
      <Typography color="secondary" fontSize={16} sx={{ pb: 1 }}>
        {t('public.totalAssets')}
      </Typography>
      <Stack
        sx={{
          justifyContent: { xs: 'space-between', md: 'center' },
          marginBottom: '28px',
        }}
        alignItems="center"
        direction={{ xs: 'column', md: 'row' }}
      >
        <Stack
          direction="row"
          sx={{
            gap: 1,
            marginBottom: { xs: '16px', md: 0 },
            width: '100%',
          }}
          alignItems="center"
        >
          <Typography fontSize={{ lg: 32, xs: 20 }} fontWeight="700" sx={{ lineHeight: 1 }}>
            ${formatPrecisionUI(activeAssets, 0)}
          </Typography>
        </Stack>
        <Stack
          sx={{
            justifyContent: { xs: 'space-between', md: 'flex-end' },
            width: ' 100%',
          }}
          direction="row"
          spacing={2}
        >
          <Button
            variant="contained"
            size="medium"
            onClick={() => {
              navigate('/dashboard/deposit')
            }}
            sx={{
              width: {
                xs: '45%',
                md: 'auto',
              },
            }}
          >
            {t('public.deposit')}
          </Button>
          <Button
            variant="outlined"
            color="light"
            size="medium"
            onClick={() => {
              navigate('/dashboard/withdraw')
            }}
            sx={{
              width: {
                xs: '45%',
                md: 'auto',
              },
            }}
          >
            {t('public.withdraw')}
          </Button>
        </Stack>
      </Stack>
      <Stack
        sx={{
          justifyContent: 'space-between',

          alignItems: 'center',
        }}
        direction="row"
      >
        <Stack
          sx={{
            gap: '10px',
          }}
          direction="row"
          alignItems="center"
        >
          <Stack
            sx={{
              gap: '8px',
            }}
            alignItems="center"
            direction="row"
          >
            <Typography color={rate < 0 ? 'error' : 'success'} fontSize="20">
              {rate < 0 ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <mask
                    id="mask0_3345_23953"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="24"
                    height="24"
                  >
                    <rect width="24" height="24" fill="#D9D9D9" />
                  </mask>
                  <g mask="url(#mask0_3345_23953)">
                    <path
                      d="M16 18V16H18.6L13.4 10.85L9.4 14.85L2 7.4L3.4 6L9.4 12L13.4 8L20 14.6V12H22V18H16Z"
                      fill="#F44C62"
                    />
                  </g>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <mask
                    id="mask0_3345_21921"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="24"
                    height="24"
                  >
                    <rect width="24" height="24" fill="#D9D9D9" />
                  </mask>
                  <g mask="url(#mask0_3345_21921)">
                    <path
                      d="M3.4 18L2 16.6L7.3 11.3C7.88333 10.7167 8.59167 10.425 9.425 10.425C10.2583 10.425 10.9667 10.7167 11.55 11.3L12.7 12.45C12.9 12.65 13.1375 12.75 13.4125 12.75C13.6875 12.75 13.925 12.65 14.125 12.45L18.575 8H16V6H22V12H20V9.425L15.525 13.875C14.9417 14.4583 14.2333 14.75 13.4 14.75C12.5667 14.75 11.8583 14.4583 11.275 13.875L10.1 12.7C9.91667 12.5167 9.68333 12.425 9.4 12.425C9.11667 12.425 8.88333 12.5167 8.7 12.7L3.4 18Z"
                      fill="#14C78B"
                    />
                  </g>
                </svg>
              )}
            </Typography>
            <Typography color={rate < 0 ? '#F44C62' : '#14C78B'} fontSize="20">
              {rate}%
            </Typography>
          </Stack>
          <Typography color="secondary" fontSize={14}>
            {activeTime}
          </Typography>
        </Stack>
        <Stack
          sx={{
            gap: '8px',
          }}
          direction="row"
        >
          {Object.keys(timeFrames).map((frame) => (
            <Typography
              key={frame}
              onClick={() => handleChangeTimeFrame(frame)}
              fontSize="14"
              fontWeight="bold"
              sx={{ cursor: 'pointer' }}
              color={currentTimeSet === frame ? 'primary' : 'secondary'}
            >
              {frame}
            </Typography>
          ))}
        </Stack>
      </Stack>
      <Box
        ref={chartDom}
        sx={{
          height: '172px',
          width: '100%',
        }}
      />
    </Box>
  )
}
