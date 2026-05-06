import { Box, Typography, Stack } from '@mui/material'
import { Link } from 'react-router-dom'

const BlogRecentCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog?.slug}`}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems={'center'}
        spacing={3}
        sx={{
          cursor: 'pointer',
          borderBottom: { xs: '1px solid #313131', md: 'none' },
          pb: { xs: 4, md: 0 },
        }}
        className="group"
      >
        {blog.coverImg && (
          <Box
            sx={{
              width: { xs: '100%', md: '33%' },
            }}
          >
            <img src={blog.coverImg} alt="" width="100%" className="rounded-lg" />
          </Box>
        )}

        <Box
          sx={{
            flex: 1,
          }}
        >
          <Stack direction={'column'} justifyContent={'center'} spacing={2}>
            <Stack
              direction={'row'}
              alignItems={'center'}
              sx={{
                marginTop: 'auto',
              }}
            >
              <Typography
                fontSize={16}
                color="#fff"
                sx={{
                  marginRight: 1,
                }}
              >
                {blog.category}
              </Typography>
              <Typography fontSize={16} color={'#858585'}>
                {blog.date}
              </Typography>
            </Stack>
            <Typography fontSize={32} className="group-hover:text-[#9E0CE9]">
              {blog?.title}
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
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}
              >
                {blog.description}
              </Typography>
            )}
          </Stack>
        </Box>
      </Stack>
    </Link>
  )
}

export default BlogRecentCard
