import { Box } from '@mui/material'

export default function NudexProgressBar({ progress }) {
  return (
    <Box
      sx={{
        width: '100%',
        height: '16px',
        backgroundColor: '#7C7B6B',
        borderRadius: '16px',
        position: 'relative',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '100%',
          width: `${progress}%`,
          borderRadius: '16px',
          background: 'linear-gradient(90deg, #b6b59b 0%, #faf799 100%)',
        }}
      />
    </Box>
  )
}
