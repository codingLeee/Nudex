import { Typography, Stack, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { Tilt } from 'react-tilt'

const BlogCard = ({ blog }) => {
  const defaultOptions = {
    reverse: false,
    max: 35,
    perspective: 1000,
    scale: 1.1,
    speed: 1000,
    transition: true,
    axis: null,
    reset: true,
    easing: 'cubic-bezier(.03,.98,.52,.99)',
  }
  return (
    <Tilt options={defaultOptions}>
      <Stack
        direction={'column'}
        sx={{
          overflow: 'hidden',
          borderRadius: '10px',
          padding: 4,
          background: '#080808',
          height: 488,
        }}
      >
        <Stack
          direction={'column'}
          spacing={1.5}
          sx={{
            flex: 1,
            marginBottom: 1.5,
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
              fontSize={14}
              color="#fff"
              sx={{
                marginRight: 1,
              }}
            >
              {blog.category}
            </Typography>
            <Typography fontSize={14} color={'#858585'}>
              {blog.date}
            </Typography>
          </Stack>

          <Typography
            fontWeight={600}
            fontSize={24}
            sx={{
              height: 72,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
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
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {blog.description}
            </Typography>
          )}
        </Stack>

        {blog.coverImg && <img src={blog.coverImg} alt="" width={'100%'} className="rounded-lg" />}

        <Link to={`/blog/${blog.slug}`} style={{ alignSelf: 'flex-end' }}>
          <Button
            variant="contained"
            color="light"
            sx={{ fontWeight: 700, borderRadius: '36px', marginTop: 5 }}
          >
            Read More
          </Button>
        </Link>
      </Stack>
    </Tilt>
  )
}

export default BlogCard
