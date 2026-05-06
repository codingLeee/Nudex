import { Stack, Typography } from '@mui/material'

export default function BuySellRatio({ buyRatio = 60, sellRatio = 40, sx }) {
  return (
    <Stack direction="row" alignItems="center" spacing={0} sx={{ height: 32, ...sx }}>
      <Stack
        justifyContent="center"
        sx={{
          position: 'relative',
          width: `${buyRatio}%`,
          height: '100%',
          borderRadius: '2px',
          background: 'rgba(20, 199, 139, 0.1)',
          overflow: 'hidden',
          '&::after': {
            content: '""',
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: '#1f1f1f',
            transform: 'rotate(-75deg)',
            transformOrigin: 'top right',
          },
        }}
      >
        <Typography fontSize={16} fontWeight={500} color="success" sx={{ pl: 1.5 }}>
          Buy {buyRatio}%
        </Typography>
      </Stack>
      <Stack
        justifyContent="center"
        sx={{
          position: 'relative',
          width: `${sellRatio}%`,
          height: '100%',
          borderRadius: '2px',
          background: 'rgba(244, 76, 98, 0.1)',
          overflow: 'hidden',
          '&::after': {
            content: '""',
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: '#1f1f1f',
            transform: 'rotate(-75deg)',
            transformOrigin: 'bottom left',
          },
        }}
      >
        <Typography fontSize={16} fontWeight={500} color="error" textAlign="right" sx={{ pr: 1.5 }}>
          Sell {sellRatio}%
        </Typography>
      </Stack>
    </Stack>
  )
}
