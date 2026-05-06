import { Slider } from '@mui/material'
import { styled } from '@mui/material/styles'

export const NuvoSlider = styled(Slider)({
  color: '#000',
  height: 8,
  '& .MuiSlider-track': {
    border: 'none',
    background: '#fff',
  },
  '& .MuiSlider-mark': {
    display: 'none',
  },
  '& .MuiSlider-rail': {
    background: '#1F1F1F',
  },
  '& .MuiSlider-thumb': {
    height: 16,
    width: 16,
    backgroundColor: 'currentColor',
    border: '4px solid #fff',
    '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
      boxShadow: 'inherit',
    },
    '&::before': {
      display: 'none',
    },
  },
  '& .MuiSlider-valueLabel': {
    lineHeight: 1.2,
    fontSize: 12,
    background: 'unset',
    padding: 0,
    width: 32,
    height: 32,
    borderRadius: '50% 50% 50% 0',
    backgroundColor: '#1F1F1F',
    transformOrigin: 'bottom left',
    transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
    '&::before': { display: 'none' },
    '&.MuiSlider-valueLabelOpen': {
      transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
    },
    '& > *': {
      transform: 'rotate(45deg)',
    },
  },
})
