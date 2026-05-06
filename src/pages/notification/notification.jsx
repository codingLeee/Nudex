import { useState, useMemo, useEffect } from 'react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Pagination } from '@mui/material'

import ArrowRight from '@/assets/img/arrow-right.svg'
import useNotificationStore from '@/models/useNotificationStore'
import Empty from '@/components/basc-components/Empty'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './notification.scss'

const Notification = () => {
  const { t } = useTranslation()
  const [type, setType] = useState('announcement')
  const { isMobile } = useEnvironmentDetection()

  const [page, setPage] = useState(0)
  const [rowsPerPage] = useState(10)
  const handlePageChange = (event, newPage) => {
    setPage(newPage - 1)
  }

  const readNotification = useNotificationStore((state) => state.readNotification)
  const transactionList = useNotificationStore((state) => state.transactionList)
  const loginList = useNotificationStore((state) => state.loginList)
  const announcementList = useNotificationStore((state) => state.announcementList)

  useEffect(() => {
    setPage(0)
  }, [type])

  const notifications = useMemo(() => {
    if (type === 'announcement') {
      return announcementList
    }
    if (type === 'transcations') {
      return transactionList
    }
    return loginList
  }, [loginList, transactionList, announcementList, type])

  // 计算总页数
  const pageCount = Math.ceil(notifications.length / rowsPerPage)

  return (
    <div id="page-notification" className={`${isMobile ? 'mobile' : ''}`}>
      <div className="left-column">
        <div className="doc-list">
          {/* {NotificationType.map((e) => (
            <div
              key={e.type}
              className={`doc ${type === e.type ? 'active' : ''}`}
              onClick={() => setType(e.type)}
            >
              {e.text}
            </div>
          ))} */}
          <div className="doc active">{t('system-notification')}</div>
        </div>
      </div>
      <div className="right-column">
        <div className="title pt-4">
          {/* {NotificationType.find((e) => e.type === type).text} */}
          {t('system-notification')}
        </div>

        {notifications.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((e) => (
          <Link
            key={e.ID}
            className={`one ${e.IsRead ? 'read' : ''}`}
            to={'/notification/' + e.ID}
            onClick={() => {
              readNotification(e.ID)
              e.IsRead = true
            }}
          >
            <div className="left">
              <div className="t1">{e.Title}</div>
              <div className="t2">{e.Summary || e.Content}</div>
            </div>
            <div className="right">
              <span>{dayjs(e.CreatedAt).format('YYYY-MM-DD HH:mm:ss')}</span>
              <ArrowRight />
            </div>
          </Link>
        ))}

        {notifications.length === 0 && <Empty className="w-full" sx={{ marginTop: '120px' }} />}

        {pageCount > 1 && (
          <Pagination
            count={pageCount}
            page={page + 1}
            onChange={handlePageChange}
            shape="circular"
          />
        )}
      </div>
    </div>
  )
}

export default Notification
