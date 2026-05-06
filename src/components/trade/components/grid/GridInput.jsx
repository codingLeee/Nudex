import {
  Stack,
  OutlinedInput,
  Tooltip,
  Typography,
  FormHelperText,
  InputAdornment,
} from '@mui/material'
import { useState, useEffect, useCallback, forwardRef } from 'react'

const GridInput = forwardRef(function GridInput(
  {
    startLabel,
    endLabel,
    placeholder,
    error,
    helpertext,
    startTooltip,
    endTooltip,
    tooltipMinWidth,
    value,
    max,
    onChange,
    onBlur,
    maximumFractionDigits = 6,
    textAlign = 'right',
    label,
    sx,
    inputSx,
    disabled,
  },
  ref,
) {
  const [inputValue, setInputValue] = useState(value)

  const handleChange = useCallback(
    (value) => {
      // Use regex to allow only numbers and a single dot
      const filteredValue = String(value).replace(/[^0-9.]/g, '')
      // Ensure only one dot is allowed
      if ((filteredValue.match(/\./g) || []).length > 1) {
        return
      }
      // Prevent leading zeros unless the number is '0' or '0.x'
      let validValue = filteredValue
      if (
        filteredValue.length > 1 &&
        filteredValue.startsWith('0') &&
        !filteredValue.startsWith('0.')
      ) {
        validValue = filteredValue.replace(/^0+/, '')
      }
      // Limit the number of decimal places
      const parts = validValue.split('.')
      if (parts.length > 1 && parts[1].length > maximumFractionDigits) {
        validValue = `${parts[0]}.${parts[1].slice(0, maximumFractionDigits)}`
      }

      if (max && +validValue > +max) {
        validValue = +max
      }

      onChange?.(validValue)
      setInputValue(validValue)
    },
    [max, maximumFractionDigits, onChange],
  )

  useEffect(() => {
    setInputValue(value)
  }, [value])

  return (
    <Stack direction="column" spacing={0.5} sx={sx}>
      {label && (
        <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
          {label}
        </Typography>
      )}
      <OutlinedInput
        startAdornment={
          startLabel && (
            <InputAdornment position="start">
              <Tooltip
                arrow
                placement="top"
                title={startTooltip}
                slotProps={{
                  tooltip: {
                    sx: { minWidth: tooltipMinWidth },
                  },
                }}
              >
                <Typography
                  color="text.secondary"
                  fontWeight={500}
                  sx={{
                    textDecoration: startTooltip ? 'underline dotted' : 'none',
                    cursor: startTooltip ? 'pointer' : 'default',
                  }}
                >
                  {startLabel}
                </Typography>
              </Tooltip>
            </InputAdornment>
          )
        }
        endAdornment={
          endLabel && (
            <InputAdornment position="end">
              <Tooltip
                arrow
                placement="top"
                title={endTooltip}
                slotProps={{
                  tooltip: {
                    sx: { minWidth: tooltipMinWidth },
                  },
                }}
              >
                <Typography
                  fontWeight={500}
                  sx={{
                    textDecoration: endTooltip ? 'underline dotted' : 'none',
                    cursor: endTooltip ? 'pointer' : 'default',
                  }}
                >
                  {endLabel}
                </Typography>
              </Tooltip>
            </InputAdornment>
          )
        }
        placeholder={placeholder}
        error={error}
        inputProps={{
          maxLength: 16,
          style: { textAlign: textAlign, fontWeight: 500, fontSize: 14 },
        }}
        value={inputValue}
        onChange={(event) => handleChange(event.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        inputRef={ref}
        sx={{
          background: '#0d0d0d',
          ...inputSx,
        }}
      />
      {error && <FormHelperText error>{helpertext}</FormHelperText>}
    </Stack>
  )
})

export default GridInput
