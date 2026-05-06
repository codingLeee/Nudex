import { useState, useEffect } from 'react'
import { Box, Stack } from '@mui/material'
import Picker from 'rmc-picker'
import 'rmc-picker/assets/index.css'
import './index.scss'

const MobileScrollDatePicker = ({ defaultTime, onchange }) => {
  const [year, setYear] = useState()
  const [month, setMonth] = useState()
  const [day, setDay] = useState()

  useEffect(() => {
    const formatTime = defaultTime.split('-')
    setYear(formatTime[0])
    setMonth(formatTime[1])
    setDay(formatTime[2])
  }, [defaultTime])

  const daysInMonth = (year, month) => {
    return new Date(year, month, 0).getDate()
  }

  const years = Array.from({ length: 5 }, (_, i) => (new Date().getFullYear() - i).toString())
  const months = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'))
  const days = Array.from({ length: daysInMonth(year, month) }, (_, i) =>
    (i + 1).toString().padStart(2, '0'),
  )

  useEffect(() => {
    if (year && month && day) onchange(`${year}-${month}-${day}`)
  }, [year, month, day, onchange])

  return (
    <>
      <Stack justifyContent={'space-between'} alignItems={'center'} direction={'row'} spacing={0}>
        <Box
          sx={{
            flex: 1,
          }}
        >
          <Picker
            selectedValue={year}
            disabled={false}
            onValueChange={(e) => {
              setYear(e)
            }}
            onScrollChange={(e) => {
              setYear(e)
              setMonth('01')
              setDay('01')
            }}
          >
            {years.map((item, i) => (
              <Picker.Item value={item} key={i}>
                <div
                  onClick={() => {
                    console.log(item)
                    setYear(item)
                  }}
                >
                  {item}
                </div>
              </Picker.Item>
            ))}
          </Picker>
        </Box>
        <Box
          sx={{
            flex: 1,
          }}
        >
          <Picker
            selectedValue={month}
            disabled={false}
            onValueChange={(e) => setMonth(e)}
            onScrollChange={(e) => {
              setMonth(e)
              setDay('01')
            }}
          >
            {months.map((item, i) => (
              <Picker.Item value={item} key={i} onClick={() => setMonth(item)}>
                {item}
              </Picker.Item>
            ))}
          </Picker>
        </Box>
        <Box
          sx={{
            flex: 1,
          }}
        >
          <Picker
            selectedValue={day}
            disabled={false}
            onValueChange={(e) => setDay(e)}
            onScrollChange={(e) => setDay(e)}
          >
            {days.map((item, i) => (
              <Picker.Item value={item} key={i} onClick={() => setDay(item)}>
                {item}
              </Picker.Item>
            ))}
          </Picker>
        </Box>
      </Stack>
    </>
  )
}

export default MobileScrollDatePicker
