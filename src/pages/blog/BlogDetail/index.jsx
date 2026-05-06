import { useTranslation } from 'react-i18next'
import { useParams, Link } from 'react-router-dom'
import './index.scss'
import { useEffect, useState } from 'react'
import { Box, Container, Typography, Stack } from '@mui/material'

import blogPosts from '../../../../public/blogs.json'

import BlogCard from './../BlogCard'
import BlogDetailSticky from './BlogDetailSticky'
import MayAlsoLikeCard from './MayAlsoLikeCard'

import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import LogoX from '@/assets/img/referral/LogoX.svg'
import useToast from '@/hooks/useToast'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import { generateSlug } from '@/utils/commonUtil'
import useBlogData from '@/hooks/useBlogData'

const IconButtonCircle = ({ icon: Icon, onClick }) => {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      sx={{
        background: '#262626',
        borderRadius: '50%',
        height: 40,
        width: 40,
        cursor: 'pointer',
        '&:hover': {
          opacity: '0.8',
        },
      }}
      onClick={onClick}
    >
      <Icon width={30} height={30} />
    </Stack>
  )
}

const BlogDetail = () => {
  const { isMobile } = useEnvironmentDetection()
  const { slug } = useParams()
  const toast = useToast()
  const [contentHtml, setContentHtml] = useState('')
  const { alsoLikePosts, recentPosts } = useBlogData()
  const { t } = useTranslation()

  const post = blogPosts.find((p) => generateSlug(p) === slug)

  useEffect(() => {
    if (post) {
      // 从HTML文件加载内容
      fetch(post.contentFile)
        .then((response) => response.text())
        .then((html) => {
          setContentHtml(html)
        })
        .catch((error) => {
          console.error('加载博客内容失败:', error)
          setContentHtml('<p>Failed to load content</p>')
        })
    }
  }, [post])

  if (!post) {
    return <div>Post not found</div>
  }

  // 分享到 Telegram
  const shareToTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`
    window.open(url, '_blank')
  }

  // 分享到 Discord
  const shareToDiscord = () => {
    navigator.clipboard
      .writeText(`${decodeURIComponent(post.title)}\n${decodeURIComponent(window.location.href)}`)
      .then(() => {
        toast.success(t('toast.copySuccess'))
        setTimeout(() => {
          window.open('https://discord.com/invite/dAey4fDwCe', '_blank')
        }, 1000)
      })
      .catch(() => {})
  }

  // 分享到 X (Twitter)
  const shareToX = () => {
    const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`
    window.open(url, '_blank')
  }

  return (
    <Box>
      <Container>
        <Stack
          direction={'row'}
          spacing={'10px'}
          sx={{
            margin: '20px 0',
            color: '#909090',
          }}
        >
          <Link to="/blog">
            <Typography color="#909090" fontSize={14}>
              Blog
            </Typography>
          </Link>
          <Typography color="#909090">{'>'}</Typography>
          <Link to={`/blog?category=${post.category}`}>
            <Typography color="#909090" fontSize={14}>
              {post.category}
            </Typography>
          </Link>{' '}
          <Typography color="#909090">{'>'}</Typography>
          <Typography color="#fff">Article</Typography>{' '}
        </Stack>
      </Container>
      <Container>
        <BlogDetailSticky blog={post} />
      </Container>
      <Container
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          sx={{
            visible: { xs: 'flex', md: 'none' },
            marginY: 3,
          }}
        >
          <Typography fontSize={14} color="#8A898A">
            {post.date}
          </Typography>
          <Stack
            direction={'row'}
            alignItems={'center'}
            spacing={2}
            sx={{
              ml: 'auto',
            }}
          >
            <Typography fontSize={14} color="#8A898A">
              Share
            </Typography>
            <IconButtonCircle icon={LogoTelegram} onClick={shareToTelegram} />
            <IconButtonCircle icon={LogoDiscord} onClick={shareToDiscord} />
            <IconButtonCircle icon={LogoX} onClick={shareToX} />
          </Stack>
        </Stack>
      </Container>
      <Container
        sx={{
          marginTop: 4,
        }}
      >
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          spacing={4}
          sx={{
            width: '100%',
          }}
        >
          <Box
            sx={{
              flex: 1,
              shrink: 0,
            }}
            className="content"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          ></Box>
          <Box
            sx={{
              width: 360,
              display: { xs: 'none', md: 'block' },
            }}
          >
            <Stack
              direction={'column'}
              justifyContent={'center'}
              spacing={1.5}
              style={{
                background: 'linear-gradient(119.8deg, #B613E7 5.73%, #7600ED 81.79%)',
                height: 110,
                borderRadius: 12,
                paddingLeft: 20,
              }}
            >
              <Typography fontSize={16} fontWeight={600}>
                Share with your community!
              </Typography>
              <Stack direction={'row'} alignItems={'center'} spacing={2}>
                <IconButtonCircle icon={LogoTelegram} onClick={shareToTelegram} />
                <IconButtonCircle icon={LogoDiscord} onClick={shareToDiscord} />
                <IconButtonCircle icon={LogoX} onClick={shareToX} />
              </Stack>
            </Stack>
            <Typography
              fontSize={24}
              fontWeight={700}
              sx={{
                mb: 3,
                mt: 4,
              }}
            >
              You May Also Like
            </Typography>
            {alsoLikePosts.map((t, i) => (
              <Box
                key={i}
                sx={{
                  marginBottom: 3,
                }}
              >
                <MayAlsoLikeCard blog={t} />
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
      <Container
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
      >
        <Typography
          fontSize={24}
          fontWeight={700}
          sx={{
            mb: 3,
            mt: 4,
          }}
        >
          You May Also Like
        </Typography>
        {alsoLikePosts.map((t, i) => (
          <Box
            key={i}
            sx={{
              marginBottom: 3,
            }}
          >
            <MayAlsoLikeCard blog={t} />
          </Box>
        ))}
      </Container>
      <Container
        sx={{
          marginBottom: 10,
          marginTop: 4,
        }}
      >
        <Typography
          fontSize={{ xs: 24, md: 48 }}
          fontWeight={700}
          sx={{
            marginBottom: 2.5,
          }}
        >
          Recent Post
        </Typography>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent={'space-between'}>
          {recentPosts.map((t, i) => (
            <Box
              sx={{
                flex: 1,
              }}
              key={i}
            >
              <BlogCard blog={t} />
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

export default BlogDetail
