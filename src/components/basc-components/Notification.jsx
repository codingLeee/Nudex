import { useState, useMemo } from 'react'
import dayjs from 'dayjs'
import { Link, useNavigate } from 'react-router-dom'
import { IconButton, Badge, Popover, Typography, Box } from '@mui/material'
import { useTranslation } from 'react-i18next'

import Notifications from '../../assets/img/notifications.svg'

import useNotificationStore from '@/models/useNotificationStore'
import Empty from '@/components/basc-components/Empty'

export default function SwitchLanguage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const readNotification = useNotificationStore((state) => state.readNotification)
  const announcementList = useNotificationStore((state) => state.announcementList)
  const transactionList = useNotificationStore((state) => state.transactionList)
  const loginList = useNotificationStore((state) => state.loginList)

  const hasUnread =
    loginList.some((e) => e.IsRead === false) ||
    transactionList.some((e) => e.IsRead === false) ||
    announcementList.some((e) => e.IsRead === false)

  const [type, setType] = useState('announcement')

  const notifications = useMemo(() => {
    let list = []
    if (type === 'announcement') {
      list = announcementList
    } else if (type === 'transcations') {
      list = transactionList
    } else if (type === 'login') {
      list = loginList
    }
    // return list.sort((a, b) => {
    //   return dayjs(b.CreatedAt).unix() - dayjs(a.CreatedAt).unix()
    // })
    return list
  }, [loginList, transactionList, announcementList, type])

  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null)
  const openNotification = Boolean(notificationAnchorEl)

  return (
    <>
      <IconButton
        onClick={(e) => {
          setNotificationAnchorEl(e.currentTarget)
        }}
      >
        <Badge
          color="error"
          variant="dot"
          invisible={!hasUnread}
          sx={{
            '& .MuiBadge-dot': {
              backgroundColor: '#F44C62',
              width: 6,
              height: 6,
              minWidth: 6,
            },
          }}
        >
          <Notifications />
        </Badge>
      </IconButton>

      <Popover
        open={openNotification}
        anchorEl={notificationAnchorEl}
        onClose={() => setNotificationAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          '& .MuiPopover-paper': {
            width: 400,
            maxHeight: 480,
          },
        }}
      >
        <Box sx={{ width: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 2,
              borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
            }}
          >
            <Typography variant="h6">{t('system-notification')}</Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
              onClick={() => navigate('/notification')}
            >
              <span>{t('view-all')}</span>
              <svg
                width="16"
                height="17"
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11 8.5L6.13514 13.5L5 12.3333L8.72973 8.5L5 4.66667L6.13513 3.5L11 8.5Z"
                  fill="#909090"
                />
              </svg>
            </Typography>
          </Box>

          {/* <Tabs
            value={type}
            onChange={(e, newValue) => setType(newValue)}
            sx={{
              borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
              '& .MuiTab-root': { textTransform: 'none', color: '#FFF' },
              '& .MuiTabs-indicator': { backgroundColor: '#FFF' },
            }}
          >
            {NotificationType.map((e) => (
              <Tab key={e.type} value={e.type} label={e.text} />
            ))}
          </Tabs> */}

          <Box sx={{ maxHeight: 360, overflow: 'auto', wordBreak: 'break-word' }}>
            {notifications.map((e) => (
              <Link
                key={e.ID}
                to={'/notification/' + e.ID}
                onClick={() => {
                  readNotification(e.ID)
                  e.IsRead = true
                }}
              >
                <Box
                  sx={{
                    p: 2,
                    borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
                    '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' },
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{ mb: 1, color: e.IsRead ? '#909090' : '', fontWeight: 'bold' }}
                  >
                    {e.Title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {e.Summary || e.Content}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {dayjs(e.CreatedAt).format('YYYY-MM-DD HH:mm:ss')}
                  </Typography>
                </Box>
              </Link>
            ))}

            {notifications.length === 0 && <Empty className="w-full" sx={{ margin: '60px 0' }} />}
          </Box>
        </Box>
      </Popover>
    </>
  )
}
