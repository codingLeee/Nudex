import { useState, useEffect, useMemo } from 'react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import axiosApi from '@/utils/axios'
import './Record.scss'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import Empty from '@/components/basc-components/Empty'
import Pagination from '@/components/dashboard/components/pagination'
import MediaPopoverOther from '@/components/referral/dialog/MediaPopoverOther.jsx'
import useUserStore from '@/models/useUserStore'
import { nuvo } from '@/utils/nuvo'
import { formatUserName } from '@/utils/commonUtil.js'

const Record = () => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()

  const [pageNum, setPageNum] = useState(1)
  const [pageSize] = useState(10)
  const referralInfo = useUserStore((state) => state.referralInfo)
  const [recordList, setRecordList] = useState([])
  const [scoreList, setScoreList] = useState([])

  const pageData = useMemo(() => {
    const startIndex = (pageNum - 1) * pageSize
    const endIndex = startIndex + pageSize
    return scoreList.slice(startIndex, endIndex)
  }, [pageNum, pageSize, scoreList])

  const getInviteRecord = async () => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/invite/getInviteRecord',
    })
    if (res.code === 200) {
      const list = res.data.map((e) => {
        return {
          ...e,
          address: nuvo.formatAddress(e.ethAddress),
          time: dayjs(e.createTime).format('YYYY-MM-DD HH:mm:ss'),
          completed: e.tradeCompleted,
        }
      })
      setRecordList(list)
    }
  }
  const getMyScore = async () => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/score/getMyScore',
      params: { pageSize: 100, pageIndex: 1 },
    })
    if (res.code === 200) {
      const scoreRecords = res.data?.scoreRecords || []
      const list = scoreRecords.map((e) => {
        return {
          trade: e.txIncrement?.toLocaleString(),
          date: dayjs(e.date).format('YYYY-MM-DD HH:mm:ss'),
          score: e.score?.toLocaleString(),
          userId: e.userId,
        }
      })
      setScoreList(list)
    }
  }

  const [recordType, setRecordType] = useState('Invitee')

  useEffect(() => {
    if (referralInfo) {
      getInviteRecord()
      getMyScore()
    }
  }, [referralInfo])

  return referralInfo ? (
    <div className={cs('referral-record', isMobile && 'mobile')}>
      <header>
        <div className="title">{t('referral:record')}</div>
      </header>

      <div className="btn-box">
        <div
          className={cs(recordType === 'Invitee' && 'active', isMobile ? 'mobile-btn' : 'btn')}
          // className={`btn ${recordType === 'Invitee' && 'active'} ${isMobile && 'mobile-btn'}`}
          onClick={() => setRecordType('Invitee')}
        >
          {t('referral:invitee-record')}
        </div>
        <div
          className={cs(recordType === 'NuStar' && 'active', isMobile ? 'mobile-btn' : 'btn')}
          onClick={() => setRecordType('NuStar')}
        >
          {t('referral:nustar-record')}
        </div>
      </div>
      {isMobile ? (
        <>
          {recordType === 'Invitee' && (
            <div className="record-list">
              {recordList.length > 0 ? (
                recordList.map((item) => (
                  <div className="record-item" key={item.address}>
                    <div className="record-row">
                      <span className="label">{t('referral:friends-address')}</span>
                      <span className="value address-box">
                        {item?.displayName ? formatUserName(item?.displayName, 20) : item.address}
                        <MediaPopoverOther bindType="Telegram" userInfo={item}>
                          <LogoTelegram />
                        </MediaPopoverOther>
                        <MediaPopoverOther bindType="Discord" userInfo={item}>
                          <LogoDiscord />
                        </MediaPopoverOther>
                        <MediaPopoverOther bindType="X" userInfo={item}>
                          <LogoX />
                        </MediaPopoverOther>
                      </span>
                    </div>
                    <div className="record-row">
                      <span className="label">{t('referral:referral-time')}</span>
                      <span className="value">{item.time}</span>
                    </div>
                    <div className="record-row">
                      <span className="label">{t('referral:trade-completed')}</span>
                      <span className="value">
                        {item.completed ? t('referral:yes') : t('referral:no')}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-record">
                  <Empty className="w-full" />
                </div>
              )}
            </div>
          )}
          {recordType === 'NuStar' && (
            <div className="score-list">
              {scoreList.length > 0 ? (
                pageData.map((item) => (
                  <div className="score-item" key={item.userId}>
                    <div className="score-row">
                      <span className="label">{t('referral:date')}</span>
                      <span className="value">{item.date}</span>
                    </div>
                    <div className="score-row">
                      <span className="label">{t('odyssey:ranking-volume')}</span>
                      <span className="value">{item.trade} USDT</span>
                    </div>
                    <div className="score-row">
                      <span className="label">{t('referral:nustars-released')}</span>
                      <span className="value">{item.score} NuStars</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-list">
                  <Empty className="w-full" />
                </div>
              )}
              {scoreList.length > 10 && (
                <div className="pagination-container">
                  <Pagination
                    current={pageNum - 1}
                    totalSize={scoreList.length}
                    pageSize={pageSize}
                    onPageChange={(d) => {
                      setPageNum(d + 1)
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {recordType === 'Invitee' && (
            <table>
              <thead>
                <tr>
                  <th>{t('referral:friends-address')}</th>
                  <th>{t('referral:referral-time')}</th>
                  <th>{t('referral:trade-completed')}</th>
                </tr>
              </thead>
              {recordList.length > 0 ? (
                <tbody>
                  {recordList.map((item) => (
                    <tr key={item.address}>
                      <td className="address-box">
                        {item?.displayName ? formatUserName(item?.displayName, 20) : item.address}
                        <MediaPopoverOther bindType="Telegram" userInfo={item}>
                          <LogoTelegram />
                        </MediaPopoverOther>
                        <MediaPopoverOther bindType="Discord" userInfo={item}>
                          <LogoDiscord />
                        </MediaPopoverOther>
                        <MediaPopoverOther bindType="X" userInfo={item}>
                          <LogoX />
                        </MediaPopoverOther>
                      </td>
                      <td>{item.time}</td>
                      <td>{item.completed ? t('referral:yes') : t('referral:no')}</td>
                    </tr>
                  ))}
                </tbody>
              ) : (
                <tbody>
                  <tr>
                    <td colSpan="3">
                      <Empty className="w-full" />
                    </td>
                  </tr>
                </tbody>
              )}
            </table>
          )}
          {recordType === 'NuStar' && (
            <>
              <table>
                <thead>
                  <th>{t('referral:date')}</th>
                  <th>{t('odyssey:ranking-volume')}</th>
                  <th>{t('referral:nustars-released')}</th>
                </thead>
                {scoreList.length > 0 ? (
                  <tbody>
                    {pageData.map((item) => (
                      <tr key={item.userId}>
                        <td>{item.date}</td>
                        <td>{item.trade} USDT</td>
                        <td>{item.score} NuStars</td>
                      </tr>
                    ))}
                  </tbody>
                ) : (
                  <tbody>
                    <tr>
                      <td colSpan="3">
                        <Empty className="w-full" />
                      </td>
                    </tr>
                  </tbody>
                )}
              </table>
              {scoreList.length > 10 ? (
                <div className="pagination-container">
                  <Pagination
                    current={pageNum - 1}
                    totalSize={scoreList.length}
                    pageSize={pageSize}
                    onPageChange={(d) => {
                      setPageNum(d + 1) // 更新页码
                    }}
                  />
                </div>
              ) : null}
            </>
          )}
        </>
      )}
    </div>
  ) : (
    <></>
  )
}

export default Record
