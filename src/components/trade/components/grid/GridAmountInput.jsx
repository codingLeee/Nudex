import {
  Stack,
  OutlinedInput,
  Tooltip,
  Typography,
  FormHelperText,
  InputAdornment,
} from '@mui/material'
import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import GridSelect from './GridSelect'

export default function GridAmountInput({
  error,
  helpertext,
  value,
  type,
  onValueChange,
  onTypeChange,
  onBlur,
  sx,
}) {
  const { t } = useTranslation()

  const [inputValue, setInputValue] = useState(value)
  const [typeValue, setTypeValue] = useState('arithmetic')
  const options = useMemo(() => {
    return [
      {
        label: t('grid:arithmetic'),
        value: 'arithmetic',
        tip: t('grid:tips.arithmetic'),
      },
      {
        label: t('grid:geometric'),
        value: 'geometric',
        tip: t('grid:tips.geometric'),
      },
    ]
  }, [t])

  const handleChange = (event) => {
    const value = event.target.value
    // Use regex to allow only numbers without dot
    const filteredValue = value.replace(/[^0-9]/g, '')

    // Prevent leading zeros unless the number is '0' or '0.x'
    let validValue = filteredValue
    if (
      filteredValue.length > 1 &&
      filteredValue.startsWith('0') &&
      !filteredValue.startsWith('0.')
    ) {
      validValue = filteredValue.replace(/^0+/, '')
    }

    onValueChange?.(validValue)
    setInputValue(validValue)
  }

  const handleTypeChange = (event) => {
    setTypeValue(event.target.value)
    onTypeChange?.(event.target.value)
  }

  const handleBlur = () => {
    let validValue = inputValue
    if (+inputValue < 2) {
      validValue = 2
    } else if (+inputValue > 1000) {
      validValue = 1000
    }
    setInputValue(validValue)
    onValueChange?.(validValue)
    onBlur?.(validValue)
  }

  useEffect(() => {
    setInputValue(value)
  }, [value])

  useEffect(() => {
    setTypeValue(type || 'arithmetic')
  }, [type])

  return (
    <Stack direction="column" spacing={0.5} sx={sx}>
      <OutlinedInput
        startAdornment={
          <InputAdornment position="start">
            <GridSelect options={options} value={typeValue} onChange={handleTypeChange} />
          </InputAdornment>
        }
        endAdornment={
          <InputAdornment position="end">
            <Tooltip
              arrow
              placement="top"
              title={t('grid:tips.grids')}
              slotProps={{
                tooltip: {
                  sx: { minWidth: '390px' },
                },
              }}
            >
              <Typography
                fontWeight={500}
                sx={{
                  textDecoration: 'underline dotted',
                  cursor: 'pointer',
                }}
              >
                {t('grid:grids')}
              </Typography>
            </Tooltip>
          </InputAdornment>
        }
        placeholder="2 ~ 1000"
        error={error}
        inputProps={{ style: { textAlign: 'right', fontWeight: 500, fontSize: 14 } }}
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        sx={{
          background: '#0d0d0d',
        }}
      />
      {error && <FormHelperText error>{helpertext}</FormHelperText>}
    </Stack>
  )
}
