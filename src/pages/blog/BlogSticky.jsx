import { Box, Typography, Stack, Button } from '@mui/material'
import { Link } from 'react-router-dom'

const BlogSticky = ({ blog }) => {
  return (
    <Box
      sx={{
        position: 'relative',
      }}
    >
      <Box
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
      >
        <Typography
          fontWeight={700}
          fontSize={32}
          sx={{
            mb: 2,
          }}
        >
          {blog.title}
        </Typography>
        {blog.description && (
          <Typography
            fontSize={16}
            color={'#D9D9D999'}
            sx={{
              marginTop: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              mb: 4,
            }}
          >
            {blog.description}
          </Typography>
        )}
      </Box>

      {blog.coverImg && <img src={blog.coverImg} alt="" width={'100%'} className="rounded-lg" />}

      <Stack
        direction={'row'}
        alignItems={'center'}
        sx={{
          display: { xs: 'flex', md: 'none' },
        }}
      >
        <Typography
          fontSize={12}
          color="#fff"
          sx={{
            marginRight: 1,
          }}
        >
          {blog.category}
        </Typography>
        <Typography fontSize={12} color={'#858585'}>
          {blog.date}
        </Typography>
        <Box
          sx={{
            ml: 'auto',
            marginY: 4,
          }}
        >
          <Link to={`/blog/${blog.slug}`}>
            <Button variant="contained" color="light" size="large" sx={{ fontWeight: 700 }}>
              Read More
            </Button>
          </Link>
        </Box>
      </Stack>

      <Box
        sx={{
          position: 'absolute',
          bottom: '-90px',
          right: 0,
          maxWidth: '70%',
          borderRadius: '20px',
          background: '#141115',
          padding: 4,
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          sx={{
            marginTop: 'auto',
          }}
        >
          <Typography
            fontSize={12}
            color="#fff"
            sx={{
              marginRight: 1,
            }}
          >
            {blog.category}
          </Typography>
          <Typography fontSize={12} color={'#858585'}>
            {blog.date}
          </Typography>
        </Stack>
        <Typography
          fontWeight={700}
          fontSize={32}
          sx={{
            my: 3,
          }}
        >
          {blog.title}
        </Typography>
        {blog.description && (
          <Typography
            fontSize={16}
            color={'#D9D9D999'}
            sx={{
              marginTop: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 4,
              WebkitBoxOrient: 'vertical',
              mb: 5,
            }}
          >
            {blog.description}
          </Typography>
        )}
        <Link to={`/blog/${blog.slug}`}>
          <Button variant="contained" color="light" size="large" sx={{ fontWeight: 700 }}>
            Read More
          </Button>
        </Link>
      </Box>
    </Box>
  )
}

export default BlogSticky
