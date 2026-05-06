import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import './ReferralRanking.scss'
import MediaPopoverOther from './dialog/MediaPopoverOther.jsx'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import axiosApi from '@/utils/axios'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import Empty from '@/components/basc-components/Empty'
import Pagination from '@/components/dashboard/components/pagination'
import useUserStore from '@/models/useUserStore'
import { nuvo } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin.js'
import { formatUserName } from '@/utils/commonUtil.js'

const ReferralRanking = () => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()
  const userInfo = useUserStore((state) => state.userInfo)
  const isLogin = useIsLogin()
  const [pageNum, setPageNum] = useState(1)
  const [pageSize] = useState(10)
  const [totalCounts, setTotalCounts] = useState(0)

  const [allRanks, setAllRanks] = useState([])
  const [rankList, setRankList] = useState([])
  const [currentUserRank, setCurrentUserRank] = useState(null)

  const getRankList = async () => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/rank/getRankList',
    })
    if (res.code === 200) {
      const list = res.data.map((e) => {
        return {
          ...e,
          address: nuvo.formatAddress(e.ethAddress),
          amount: String(e.amount).toLocaleString(),
        }
      })
      setAllRanks(list)
      setTotalCounts(list.length)

      res.data.find((x, index) => {
        if (x.ethAddress === userInfo?.loginEthAddress) {
          setCurrentUserRank({
            ...x,
            index,
          })
        }
      })
    }
  }
  const mySelf = (item) => {
    const text = item?.ethAddress === userInfo?.loginEthAddress ? t('odyssey:ranking-myself') : ''
    return text
  }
  const paginate = () => {
    const startIndex = (pageNum - 1) * pageSize
    const endIndex = startIndex + pageSize
    setRankList(allRanks.slice(startIndex, endIndex))
  }

  useEffect(() => {
    if (isLogin) {
      const timer = setTimeout(() => {
        getRankList()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isLogin, userInfo?.loginEthAddress])

  useEffect(() => {
    getRankList()
  }, [])

  useEffect(() => {
    paginate()
  }, [pageNum, pageSize, allRanks])

  return (
    <div className={cs('referral-ranking-table', isMobile && 'mobile-ranking-table')}>
      <div className="title">{t('referral:total-referral-rankings')}</div>
      <main>
        <table>
          <thead>
            <tr>
              <th>{t('referral:ranking')}</th>
              <th>{t('referral:referral-address')}</th>
              <th>{t('referral:total-referral-trading-volume')}</th>
            </tr>
          </thead>
          {rankList.length > 0 ? (
            <tbody>
              {currentUserRank && pageNum === 1 ? (
                <tr className="current-user-rank">
                  <td className="rank">{currentUserRank.index + 1}</td>
                  <td className="address-box">
                    <span>
                      {currentUserRank.displayName
                        ? formatUserName(currentUserRank.displayName, 20)
                        : nuvo.formatAddress(currentUserRank?.ethAddress || '')}
                      {t('odyssey:ranking-myself')}
                    </span>
                  </td>
                  <td>{currentUserRank.amount} USDT</td>
                </tr>
              ) : null}
              {rankList.map((item, index) => (
                <tr key={index}>
                  <td className="rank">
                    {index < 3 && pageNum === 1 ? (
                      <img src={`/img/referral/top${index}.svg`} alt={`Top ${index + 1}`} />
                    ) : (
                      <>{index + 1 + (pageNum - 1) * 10}</>
                    )}
                  </td>
                  <td className="address-box">
                    <span>
                      {item.displayName ? formatUserName(item.displayName, 20) : item.address}
                      {mySelf(item)}
                    </span>

                    <MediaPopoverOther bindType="Telegram" userInfo={item}>
                      <LogoTelegram className="media" />
                    </MediaPopoverOther>
                    <MediaPopoverOther bindType="Discord" userInfo={item}>
                      <LogoDiscord className="media" />
                    </MediaPopoverOther>
                    <MediaPopoverOther bindType="X" userInfo={item}>
                      <LogoX className="media" />
                    </MediaPopoverOther>
                  </td>
                  <td>{item.amount} USDT</td>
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
        {totalCounts > 10 ? (
          <div className="pagination-container">
            <Pagination
              current={pageNum - 1}
              totalSize={totalCounts}
              pageSize={pageSize}
              onPageChange={(d) => {
                setPageNum(d + 1) // 更新页码
              }}
            />
          </div>
        ) : null}
      </main>
    </div>
  )
}

export default ReferralRanking
