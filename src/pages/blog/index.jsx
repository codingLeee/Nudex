import React, { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Box, Container, Typography, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'

import blogs from '../../../public/blogs.json'

import BlogSticky from './BlogSticky'
import BlogCard from './BlogCard'
import BlogRecentCard from './BlogRecentCard'

import { generateSlug } from '@/utils/commonUtil'
import useBlogData from '@/hooks/useBlogData'
import BgWel from '@/assets/img/blog/welcome.png'

const BlogPage = () => {
  const { topPost, recentPosts } = useBlogData()
  const { t, i18n } = useTranslation()
  // 定义标签列表
  const tabList = [
    { tab: 'All' },
    { tab: 'Tutorials' },
    // { tab: 'Latest News' },
    // { tab: 'Partnership Announcement' },
    // { tab: 'Maintenance Updates' },
    // { tab: 'Delistings' },
  ]

  const blogPosts = useMemo(() => {
    const lg = i18n.language
    const filterBlogs = blogs.filter((item) => {
      if (lg == 'en-US' || lg == 'zh-CN') {
        return item.language == lg || !item.language
      } else {
        return item.language == 'en-US' || !item.language
      }
    })
    return filterBlogs.map((post) => ({
      ...post,
      slug: generateSlug(post),
    }))
  }, [i18n.language])

  const [activeTab, setActiveTab] = useState('All')
  const [searchParams] = useSearchParams()
  // 使用 Set 来确保文章的唯一性
  const filteredPosts = Array.from(
    new Set(
      blogPosts
        .filter((post) => (activeTab === 'All' ? true : post.category === activeTab))
        .map((post) => post.slug),
    ),
  ).map((slug) => blogPosts.find((post) => post.slug === slug))

  // 检测 URL 中的 category 参数并设置 activeTab
  useEffect(() => {
    const category = searchParams.get('category')
    if (category && tabList.some((item) => item.tab === category)) {
      setActiveTab(category)
    } else {
      setActiveTab('All')
    }
  }, [searchParams])

  return (
    <>
      <Box sx={{ mt: 5, display: { xs: 'block', md: 'none' } }}>
        <Stack direction={'column'} gap={3} justifyContent={'center'} alignItems={'center'}>
          <img src={BgWel} height={34} />
          <Typography
            textAlign={'center'}
            fontSize={16}
            sx={{
              width: '60%',
            }}
          >
            {t('blogWelcome')}
          </Typography>
        </Stack>
      </Box>
      <Container maxWidth="lg" sx={{ mt: 5 }}>
        {topPost && <BlogSticky blog={topPost} />}
      </Container>
      <Container maxWidth="lg" sx={{ mt: { xs: 0, md: '160px' }, mb: 10 }}>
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
      <Container
        sx={{
          marginBottom: { xs: 3, md: 8 },
        }}
      >
        <Typography
          fontWeight={700}
          fontSize={{ xs: 24, md: 48 }}
          sx={{
            marginBottom: 3,
          }}
        >
          Recent Post
        </Typography>
        <Stack direction={'row'} spacing={2}>
          {tabList.map((t, i) => {
            return (
              <Stack
                key={i}
                direction={'row'}
                alignItems={'center'}
                justifyContent={'center'}
                onClick={() => setActiveTab(t.tab)}
                sx={{
                  height: 75,
                  width: 200,
                  cursor: 'pointer',
                  borderRadius: '6px',
                  border: '1px solid #262626',
                  fontSize: 18,
                  color: activeTab == t.tab ? 'text.primary' : 'text.secondary',
                  background: activeTab == t.tab ? '#191919' : 'none',
                  '&:hover': {
                    color: 'text.primary',
                  },
                }}
              >
                {t.tab}
              </Stack>
            )
          })}
        </Stack>
      </Container>
      <Box
        sx={{
          width: '100%',
          height: '1px',
          background: '#262626',
          marginBottom: 8,
        }}
      ></Box>
      <Container
        sx={{
          marginBottom: 8,
        }}
      >
        <Stack direction={'column'} spacing={{ xs: 4, md: 8 }}>
          {filteredPosts.map((t, i) => {
            return (
              <React.Fragment key={i}>
                <BlogRecentCard blog={t} />
              </React.Fragment>
            )
          })}
        </Stack>
      </Container>
    </>
  )
}

export default BlogPage
