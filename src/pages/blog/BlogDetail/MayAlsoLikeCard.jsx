import { Box, Typography, Stack } from '@mui/material'
import { Link } from 'react-router-dom'

const MayAlsoLikeCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog.slug}`}>
      <Stack
        direction={'row'}
        alignItems={'center'}
        sx={{
          position: 'relative',
          borderRadius: '16px',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        {blog.coverImg && (
          <Box
            sx={{
              opacity: 0.52,
              transition: 'opacity 0.3s ease-in-out',
              '&:hover': {
                opacity: 1,
              },
            }}
          >
            <img src={blog.coverImg} alt="" width={'100%'} className="rounded-lg" />
          </Box>
        )}

        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '100%',
            padding: 1,
            backdropFilter: 'blur(12px)',
          }}
        >
          <Typography
            fontSize={16}
            fontWeight={700}
            sx={{
              marginBottom: 1,
            }}
          >
            {blog.title}
          </Typography>
          <Typography fontSize={14} color="text.secondary">
            {blog.date}
          </Typography>
        </Box>
      </Stack>
    </Link>
  )
}

export default MayAlsoLikeCard
