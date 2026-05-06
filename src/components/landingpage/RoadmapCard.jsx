import { Box, Typography, Stack } from '@mui/material'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const RoadmapCard = ({ items, num, roadStep }) => {
  const status = num + 1 == roadStep ? 'current' : num + 1 > roadStep ? 'unfinished' : 'completed'
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        background: 'rgba(255, 255, 255, 0.2)',
        borderRadius: '10px',
        padding: '20px',
        position: 'relative',
        backdropFilter: 'blur(4px)',
        border: status == 'current' ? `1px solid #B613E7` : '',
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          marginBottom: { xs: 1, sm: 2, md: 3 },
          overflow: 'hidden',
          height: '100%',
        }}
      >
        <Stack
          justifyContent={'space-between'}
          spacing={1}
          sx={{
            borderRight: '1px solid rgba(255,255,255,0.3)',
            paddingRight: 2,
            paddingY: 1,
          }}
        >
          <Typography fontSize={{ xs: 20, md: 28, lg: 32 }} fontWeight={700} lineHeight={1}>
            {items.name}
          </Typography>
          <Typography
            fontSize={{ xs: 16, md: 18, lg: 20 }}
            lineHeight={1}
            color="rgba(255,255,255,0.6)"
          >
            {items.time}
          </Typography>
        </Stack>
        <Box>
          <Typography fontSize={{ xs: 12, md: 14, lg: 16 }} fontWeight={400}>
            {items.content}
          </Typography>
        </Box>
      </Stack>
    </Box>
  )
}

export default RoadmapCard
