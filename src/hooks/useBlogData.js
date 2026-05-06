import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import blogs from './../../public/blogs.json'

import blogConfig from '@/pages/blog/blogConfig'
import { generateSlug } from '@/utils/commonUtil'

const useBlogData = () => {
  const { i18n } = useTranslation()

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
      dateObj: new Date(post.date),
    }))
  }, [i18n.language])

  const [blogData, setBlogData] = useState({
    topPost: null,
    alsoLikePosts: [],
    recentPosts: [],
  })

  useEffect(() => {
    if (blogPosts.length === 0) return

    const topPost = blogPosts.find((post) => blogConfig.top.includes(post.title)) || null

    const alsoLikePosts = blogPosts
      .filter((post) => blogConfig.alsoLike.includes(post.title))
      .slice(0, 3)

    const recentPosts = [...blogPosts].sort((a, b) => b.dateObj - a.dateObj).slice(0, 3)

    setBlogData({
      topPost,
      alsoLikePosts,
      recentPosts,
    })
  }, [blogPosts])

  return blogData
}

export default useBlogData
