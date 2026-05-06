import { Box, Typography, Stack } from '@mui/material'

const BlogDetailSticky = ({ blog }) => {
  return (
    <Box
      sx={{
        position: 'relative',
      }}
    >
      <Typography
        fontSize={32}
        fontWeight={700}
        sx={{
          marginBottom: 1.5,
          marginTop: 1,
          display: { xs: 'block', md: 'none' },
        }}
      >
        {blog.title}
      </Typography>
      {blog.coverImg && <img src={blog.coverImg} alt="" width={'100%'} className="rounded-lg" />}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '100%',
          borderRadius: '20px',
          padding: 3,
          backdropFilter: 'blur(12px)',
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'center'}
          spacing={1}
          sx={{
            height: '26px',
            width: 'fit-content',
            bordRadius: '13px',
            background: '#fff',
            paddingX: 1,
            borderRadius: '13px',
          }}
        >
          <Box
            sx={{
              height: 16,
              width: 16,
              borderRadius: '50%',
              background: '#B923E7',
            }}
          ></Box>
          <Typography fontSize={14} color="#B923E7">
            {blog.category}
          </Typography>
        </Stack>
        <Typography
          fontSize={32}
          fontWeight={700}
          sx={{
            marginBottom: 1.5,
            marginTop: 1,
          }}
        >
          {blog.title}
        </Typography>
        <Typography fontSize={16} color="#8A898A">
          {blog.date}
        </Typography>
      </Box>
    </Box>
  )
}

export default BlogDetailSticky
