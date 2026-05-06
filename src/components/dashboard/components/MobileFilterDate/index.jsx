import { useState } from 'react'
import { Box, Stack, Drawer, styled, Typography, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'

import CloseMenu from '@/assets/img/CloseMenu.svg'
import MobileScrollDatePicker from '@/components/basc-components/MobileScrollDatePicker'
import { getTimeQuantum } from '@/components/dashboard/utils'

const StyleDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': {
    borderRadius: '20px 20px 0 0',
    backgroundColor: '#141414',
    padding: 0,
  },
}))

const MobileFilterDate = ({ children, onchange }) => {
  const [showDrawer, setShowDrawer] = useState(false)
  const { t } = useTranslation()
  const { start, end } = getTimeQuantum()
  const [startTime, setStartTime] = useState(dayjs(start).format('YYYY-MM-DD'))
  const [endTime, setEndTime] = useState(dayjs(end).format('YYYY-MM-DD'))
  const [checkTimeType, setCheckTimeType] = useState('start')
  const [defaultDate, setDefaultDate] = useState(startTime)

  return (
    <>
      <Box
        onClick={() => {
          setShowDrawer(true)
          setCheckTimeType('start')
          setDefaultDate(startTime)
        }}
      >
        {children}
      </Box>
      <StyleDrawer anchor={'bottom'} open={showDrawer} onClose={() => setShowDrawer(false)}>
        <Box>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            sx={{
              height: 72,
              padding: '0 12px',
            }}
          >
            <Typography fontSize={20} fontWeight={700}>
              {t('public.filter')}
            </Typography>
            <CloseMenu className="close" onClick={() => setShowDrawer(false)}></CloseMenu>
          </Stack>
          <Box
            sx={{
              overflow: 'auto',
              padding: '0px 12px 24px 12px',
            }}
          >
            <Typography
              sx={{
                marginBottom: 1,
              }}
            >
              {t('public.date')}
            </Typography>
            <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'}>
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                onClick={() => {
                  setCheckTimeType('start')
                  setDefaultDate(startTime)
                }}
                sx={{
                  flex: 1,
                  color: checkTimeType === 'start' ? 'text.primary' : 'text.secondary',
                }}
              >
                {startTime}
              </Button>
              <Typography width={40} textAlign={'center'}>
                To
              </Typography>
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                onClick={() => {
                  setCheckTimeType('end')
                  setDefaultDate(endTime)
                }}
                sx={{
                  flex: 1,
                  color: checkTimeType === 'end' ? 'text.primary' : 'text.secondary',
                }}
              >
                {endTime}
              </Button>
            </Stack>
            <Box
              sx={{
                marginBottom: 3,
              }}
            >
              <MobileScrollDatePicker
                defaultTime={defaultDate}
                onchange={(e) => {
                  checkTimeType === 'start' ? setStartTime(e) : setEndTime(e)
                }}
              />
            </Box>
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={() => {
                onchange([startTime, endTime])
                setShowDrawer(false)
              }}
            >
              {t('public.confirm')}
            </Button>
          </Box>
        </Box>
      </StyleDrawer>
    </>
  )
}

export default MobileFilterDate
