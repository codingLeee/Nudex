import { useState } from 'react'
import { Box, Grid, Card, Typography, Button, ToggleButton, ToggleButtonGroup } from '@mui/material'
import { LineChart, Line, XAxis, YAxis, Area, Tooltip, ResponsiveContainer, Legend } from 'recharts'

import CopyIcon from '@/assets/img/table_copy.svg'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const dataRecentSignedUp = [
  { date: '2025-01-01', value: 0 },
  { date: '2025-01-03', value: 20000 },
  { date: '2025-01-05', value: 50000 },
  { date: '2025-01-07', value: 30000 },
]

const dataTradingVolume = [
  { date: '2025-01-01', client: 0, myself: 0 },
  { date: '2025-01-03', client: 25000, myself: 15000 },
  { date: '2025-01-05', client: 50000, myself: 30000 },
  { date: '2025-01-07', client: 40000, myself: 25000 },
]

const AffiliateDashboard = () => {
  const [timeRange, setTimeRange] = useState('24H')

  const handleTimeChange = (event, newTimeRange) => {
    if (newTimeRange !== null) {
      setTimeRange(newTimeRange)
    }
  }
  const { isMobile } = useEnvironmentDetection()
  return (
    <Box display="flex" minHeight="100vh">
      <Box component="main" sx={{ flexGrow: 1, p: isMobile ? 0 : 3, color: '#fff' }}>
        <Typography variant="h5" mb={2} mt={2} fontWeight={700}>
          Dashboard
        </Typography>

        {/* Overview 面板 */}
        <Card sx={{ bgcolor: '#1e1e1e', p: isMobile ? 2 : 3, mb: 3 }}>
          <Box
            display="flex"
            flexDirection={isMobile ? 'column' : ''}
            justifyContent="space-between"
            alignItems={isMobile ? 'start' : 'center'}
            gap={1}
          >
            <Typography variant="h6">Overview</Typography>
            <ToggleButtonGroup
              value={timeRange}
              exclusive
              onChange={handleTimeChange}
              sx={{
                backgroundColor: '#252525',
                borderRadius: '8px',
                '& .MuiToggleButton-root': {
                  color: '#fff',
                  borderColor: '#252525',
                  '&.Mui-selected': {
                    backgroundColor: '#fff',
                    color: '#000',
                  },
                },
              }}
              size="small"
            >
              {['24H', '7D', '1M', '1Y', 'All'].map((range) => (
                <ToggleButton key={range} value={range} width="100px">
                  {range}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Box>

          <Grid container spacing={2} mt={2}>
            {[
              { label: 'No. of Sign-ups', value: '10,000' },
              { label: 'No. of deposited', value: '10,000' },
              { label: 'No. of traders', value: '10,000' },
              { label: 'Total Trading Volume', value: '10,000 USDT' },
              { label: 'Own trading volume', value: '10,000 USDT' },
            ].map((item, index) => (
              <Grid item xs={6} md={2.4} key={index}>
                <Typography variant="h6">{item.value}</Typography>
                <Typography variant="body2" color="#909090">
                  {item.label}
                </Typography>
              </Grid>
            ))}
          </Grid>

          {/* 奖励数据 */}
          <Grid container spacing={2} mt={2}>
            {[
              { label: 'Total Commission', value: '10,000', unit: 'USDT' },
              { label: 'Self-rebate', value: '10,000', unit: 'USDT' },
              { label: 'NuStar', value: '10,000', unit: 'NuStar' },
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    bgcolor: '#1e1e1e',
                    p: 2,
                    borderRadius: '8px',
                    border: '1px solid #404040',
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '24px',
                        color: '#B613E7',
                        display: 'flex',
                        gap: '4px',
                        alignItems: 'baseline',
                      }}
                    >
                      {item.value}
                      <span style={{ fontSize: '14px' }}>{item.unit}</span>
                    </Typography>
                    <Typography
                      variant="body2"
                      color="#909090"
                      sx={{
                        mt: 0.5,
                        fontSize: '14px',
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Card>

        {/* 邀请码 & 佣金区块 */}
        <Grid container spacing={2}>
          {/* 邀请码 */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                bgcolor: '#1e1e1e',
                p: 2,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                // marginBottom={2}
              >
                <Typography variant="h6">My Invitation</Typography>
                <Button variant="text" color="primary" sx={{ mt: 1 }}>
                  Manage
                </Button>
              </Box>
              <Box flexGrow={1} display="flex" flexDirection="column" justifyContent="center">
                <Typography variant="h4" mt={1}>
                  ABC123
                  <CopyIcon style={{ cursor: 'pointer' }} />
                </Typography>
                <Typography variant="body2" color="gray">
                  Referral Code
                </Typography>
                <Typography variant="body2" mt={1} color="gray">
                  http://testnet.nudex.io/ref=ABC123
                  <CopyIcon style={{ cursor: 'pointer' }} />
                </Typography>
              </Box>
            </Card>
          </Grid>

          {/* 佣金 & NuStar */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                bgcolor: '#1e1e1e',
                p: 2,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Typography variant="h6">My Commission and NuStar</Typography>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexGrow={1}
                // marginBottom={2}
              >
                <Box>
                  <Typography variant="h4" color="green" mt={1}>
                    50%
                  </Typography>
                  <Typography variant="body2" color="gray">
                    My Commission Rate
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="cyan" mt={1}>
                    Every 100 USDT Trading Volume = 1 NuStar
                  </Typography>
                  <Typography variant="body2" color="gray">
                    My NuStar Rate
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3} mt={1}>
          {/* 最近注册人数图表 */}
          <Grid item xs={12} md={6}>
            <Card sx={{ bgcolor: '#1e1e1e', p: 3 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                marginBottom={2}
              >
                <Typography variant="h6">Recent Signed-Up</Typography>
                <ToggleButtonGroup
                  value={timeRange}
                  exclusive
                  onChange={handleTimeChange}
                  sx={{
                    backgroundColor: '#252525',
                    borderRadius: '8px',
                    '& .MuiToggleButton-root': {
                      color: '#fff',
                      borderColor: '#252525',
                      '&.Mui-selected': {
                        backgroundColor: '#fff',
                        color: '#000',
                      },
                    },
                  }}
                  size="small"
                >
                  {['1M', '1Y', 'All'].map((range) => (
                    <ToggleButton key={range} value={range}>
                      {range}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Box>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={dataRecentSignedUp}>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#14C78B"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Grid>

          {/* 交易量图表 */}
          <Grid item xs={12} md={6}>
            <Card sx={{ bgcolor: '#1e1e1e', p: 3 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                marginBottom={2}
              >
                <Typography variant="h6">Trading Volume</Typography>
                <ToggleButtonGroup
                  value={timeRange}
                  exclusive
                  onChange={handleTimeChange}
                  sx={{
                    backgroundColor: '#252525',
                    borderRadius: '8px',
                    '& .MuiToggleButton-root': {
                      color: '#fff',
                      borderColor: '#252525',
                      '&.Mui-selected': {
                        backgroundColor: '#fff',
                        color: '#000',
                      },
                    },
                  }}
                  size="small"
                >
                  {['1M', '1Y', 'All'].map((range) => (
                    <ToggleButton key={range} value={range}>
                      {range}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Box>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={dataTradingVolume}>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="client"
                    stroke="#FFCE4B"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="myself"
                    stroke="#B613E7"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Grid>
        </Grid>
        <Grid container spacing={3} mt={1}>
          {/* 交易量图表 */}
          <Grid item xs={12} md={6}>
            <Card sx={{ bgcolor: '#1e1e1e', p: 3 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                marginBottom={2}
              >
                <Typography variant="h6">Commissions</Typography>
                <ToggleButtonGroup
                  value={timeRange}
                  exclusive
                  onChange={handleTimeChange}
                  sx={{
                    backgroundColor: '#252525',
                    borderRadius: '8px',
                    '& .MuiToggleButton-root': {
                      color: '#fff',
                      borderColor: '#252525',
                      '&.Mui-selected': {
                        backgroundColor: '#fff',
                        color: '#000',
                      },
                    },
                  }}
                  size="small"
                >
                  {['1M', '1Y', 'All'].map((range) => (
                    <ToggleButton key={range} value={range}>
                      {range}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Box>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={dataTradingVolume}>
                  <XAxis axisLine={false} tickLine={false} dy={10} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="client"
                    fill="#F0F"
                    fillOpacity={0.1}
                    stroke="#F0F"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="client"
                    stroke="#F0F"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="myself"
                    stroke="#B613E7"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

export default AffiliateDashboard
