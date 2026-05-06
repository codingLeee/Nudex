import { useEffect, useState, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { marked } from 'marked'
import { useTranslation } from 'react-i18next'
import { Breadcrumbs, Typography } from '@mui/material'

import learn from '@/assets/js/learn.js'
import './detail.scss'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

// 创建一个新的渲染器
const renderer = new marked.Renderer()

// 重写链接渲染方法
renderer.link = function ({ href, text }) {
  return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
}

const LearnDetail = () => {
  const searchParams = new URLSearchParams(window.location.search)
  const [key, setKey] = useState(searchParams.get('key') || '')
  const [category, setCategory] = useState()
  const { isMobile } = useEnvironmentDetection()

  const { i18n, t } = useTranslation()
  const currentLang = i18n.language
  const updateTitle = (key) => {
    setKey(key)
    const url = new URL(window.location.href)
    url.searchParams.set('key', key)
    window.history.replaceState({}, '', url.toString())
  }
  const [html, setHtml] = useState('')

  const fetchDoc = useCallback(async ({ folder, key, lang }) => {
    const res = await fetch(`/docs/${folder}/${key}.${lang}.md`).then((response) => response.text())
    if (res && res.startsWith('<!doctype html>')) {
      if (lang === 'en-US') {
        throw 'get error'
      }
      return await fetchDoc({ folder, key, lang: 'en-US' })
    }

    return res
  }, [])

  const init = useCallback(
    async (folder, key) => {
      try {
        const res = await fetchDoc({ folder, key, lang: currentLang })

        setHtml(marked(res, { renderer }))
      } catch (error) {
        console.log('init error')
        setHtml(marked('# Not Found'))
      }
    },
    [currentLang, fetchDoc],
  )

  const [title, setTitle] = useState('')
  const [docList, setDocList] = useState([])
  const [docInfo, setDocInfo] = useState({ list: [], 'en-US': '', 'zh-CN': '', 'zh-TW': '' })

  const breadcrumb = useMemo(() => {
    return [
      <Link key={1} to="/learn">
        {t('learn.learn')}
      </Link>,
      <Typography key={2}>{category}</Typography>,
    ]
  }, [category, t])

  useEffect(() => {
    const item = learn.find((e) => e.list.find((e) => e.key === key))
    if (item) {
      setCategory(item[currentLang] || item['en-US'])
      init(item.key, key)
      setDocInfo(item)
      if (item.list) {
        setDocList(item.list)
        const a = item.list.find((e) => e.key === key)
        const title = a[currentLang] || a['en-US']
        setTitle(title)
      }
    }
  }, [currentLang, init, key])

  return (
    <div id="learn-detail">
      <div className="left-column">
        <div className="title">{docInfo[currentLang] || docInfo['en-US']}</div>
        <div className="doc-list">
          {docList.map((e) => (
            <div
              key={e.key}
              className={`doc ${key === e.key ? 'active' : ''}`}
              onClick={() => updateTitle(e.key)}
            >
              {e[currentLang] || e['en-US']}
            </div>
          ))}
        </div>
      </div>
      <div className="right-column">
        {isMobile && (
          <Breadcrumbs separator="›" aria-label="breadcrumb">
            {breadcrumb}
          </Breadcrumbs>
        )}
        <div className="title pt-4"> {title}</div>
        <div className="markdown" dangerouslySetInnerHTML={{ __html: html }}></div>
      </div>
    </div>
  )
}

export default LearnDetail
