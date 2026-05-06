import { useState, useEffect } from 'react'
import { Select, MenuItem, Stack, Tooltip } from '@mui/material'
import HelpIcon from '@mui/icons-material/Help'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

export default function GridSelect({ options, value, onChange, fontSize = 14, sx }) {
  const [typeValue, setTypeValue] = useState('')

  const handleTypeChange = (event) => {
    setTypeValue(event.target.value)
    onChange?.(event.target.value)
  }

  useEffect(() => {
    setTypeValue(value)
  }, [value])

  return (
    <Select
      options={options}
      value={typeValue}
      onChange={handleTypeChange}
      size="small"
      IconComponent={ExpandMoreIcon}
      notched={false}
      renderValue={(value) => {
        const option = options.find((o) => o.value === value)
        return option ? option.label : ''
      }}
      sx={{
        fontSize,
        fontWeight: 500,
        color: 'secondary.main',
        '& .MuiSelect-select': {
          paddingLeft: 0,
        },
        '& .MuiOutlinedInput-notchedOutline': {
          border: 'none',
        },
        '& .MuiSelect-icon': {
          color: 'currentColor',
        },
        ...sx,
      }}
    >
      {options.map((option) => (
        <MenuItem
          key={option.value}
          value={option.value}
          sx={{
            fontSize: 14,
            fontWeight: 500,
            '&.Mui-selected': {
              color: 'primary.main',
              background: 'none',
            },
          }}
        >
          <Stack direction="row" alignItems="center" gap={0.5}>
            {option.label}
            {option.tip && (
              <Tooltip title={option.tip} placement="top" arrow>
                <HelpIcon color="secondary" sx={{ fontSize: '14px' }} />
              </Tooltip>
            )}
          </Stack>
        </MenuItem>
      ))}
    </Select>
  )
}
