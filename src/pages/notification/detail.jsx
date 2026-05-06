import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useState, useEffect } from 'react'
import { marked } from 'marked'
import dayjs from 'dayjs'
import { Breadcrumbs, Typography } from '@mui/material'

import './detail.scss'

import useToast from '@/hooks/useToast'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import axiosApi from '@/utils/axios'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import LogoX from '@/assets/img/referral/LogoX.svg'

export default function NotificationDetail() {
  const params = useParams()
  const toast = useToast()
  const { t } = useTranslation()

  const { isMobile } = useEnvironmentDetection()

  // 创建一个新的渲染器
  const renderer = new marked.Renderer()

  // 重写链接渲染方法
  renderer.link = function ({ href, text }) {
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
  }
  const [html, setHtml] = useState('')
  const [info, setInfo] = useState({
    ID: 0,
    UserID: '',
    MsgType: '',
    Summary: '',
    Title: '',
    IsRead: true,
    Content: '',
    CreatedAt: '',
  })

  // 分享到 Telegram
  const shareToTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(info.Title)}`
    window.open(url, '_blank')
  }

  // 分享到 Discord (模拟跳转，因为 Discord 不支持直接分享 URL)
  const shareToDiscord = () => {
    // alert('Please share this link on Discord: ' + window.location.href)
    navigator.clipboard
      .writeText(`${decodeURIComponent(info.Title)}\n${decodeURIComponent(window.location.href)}`)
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
    const url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(info.Title)}`
    window.open(url, '_blank')
  }

  const getNotificationInfo = async (msgId) => {
    const res = await axiosApi.referralApi({
      url: '/api/notifycation/getNotifycationInfo',
      params: { msgId },
    })
    if (res.code === 200) {
      setInfo(res.data)
      setHtml(marked(res.data.Content, { renderer }))
    }
  }
  useEffect(() => {
    if (params.id) {
      getNotificationInfo(params.id)
    }
  }, [params.id])

  return (
    <div id="page-notification-detail" className={`${isMobile ? 'mobile' : ''}`}>
      <Breadcrumbs separator="›" aria-label="breadcrumb">
        <Link key={1} to="/notification">
          {/* {NotificationType.find((e) => e.type === info.MsgType)?.text} */}
          {t('system-notification')}
        </Link>
        <Typography key={2} sx={{ color: '#FFF' }}>
          {t('article')}
        </Typography>
      </Breadcrumbs>

      <div className="title">{info.Title}</div>
      <div className="info">
        <div className="left">{dayjs(info.CreatedAt).format('YYYY-MM-DD HH:mm:ss')}</div>
        <div className="right">
          <span>{t('referral:share')}</span>
          <LogoTelegram onClick={shareToTelegram} />
          <LogoDiscord onClick={shareToDiscord} />
          <LogoX onClick={shareToX} />
        </div>
      </div>
      <div className="markdown" dangerouslySetInnerHTML={{ __html: html }}></div>
    </div>
  )
}
