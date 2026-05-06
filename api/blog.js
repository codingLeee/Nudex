const generateSlug = (post) => {
  if (post.slug) return post.slug
  return post.title
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5\s-]/g, '') // 允许中文字符
    .replace(/\s+/g, '-')
    .trim()
}

export default async function handler(req, res) {
  try {
    const baseUrl = `https://${req.headers.host}`
    const { slug } = req.query
    const response = await fetch(`${baseUrl}/blogs.json`)
    const blogPosts = await response.json()
    const blog = blogPosts.find((blog) => generateSlug(blog) === slug)

    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' })
    }

    const contentFile = `${baseUrl}${blog.contentFile}`

    const html = await fetch(contentFile).then((res) => res.text())
    res.setHeader('Content-Type', 'text/html')
    res.send(html)
  } catch (error) {
    console.error('Error in blog handler:', error)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}
