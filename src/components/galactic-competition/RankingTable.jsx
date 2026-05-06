import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import './RankingTable.scss'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import Empty from '@/components/basc-components/Empty'
import Pagination from '@/components/dashboard/components/pagination'
import useUserStore from '@/models/useUserStore'
import useGalacticStore from '@/models/useGalacticStore.js'
import Rankings from '@/components/trading-competition/Rankings.jsx'
import { nuvo } from '@/utils/nuvo.js'
import { formatUserName } from '@/utils/commonUtil.js'

const RankingTable = () => {
  const { t } = useTranslation()

  const userInfo = useUserStore((state) => state.userInfo)
  const getAmountList = useGalacticStore((state) => state.getAmountList)
  const myTradingVolume = useGalacticStore((state) => state.myTradingVolume)
  const amountRank = useGalacticStore((state) => state.amountRank)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize] = useState(10)
  const [totalCounts, setTotalCounts] = useState(0)
  const [topThree, setTopThree] = useState(0)
  const [currentUserRank, setCurrentUserRank] = useState(null)

  const [allRanks, setAllRanks] = useState([])
  const [rankList, setRankList] = useState([])
  const { isMobile } = useEnvironmentDetection()

  const getContestRankTop = async () => {
    const res = await getAmountList()
    if (!res?.totalCounts) {
      return null
    }
    setTopThree(res.list?.slice(0, 3) || [])
    setAllRanks(res.list?.slice(3, res.list.length) || [])
    setTotalCounts(res.list?.length ? res.list?.length - 3 : 0)
  }

  const paginate = () => {
    const startIndex = (pageNum - 1) * pageSize
    const endIndex = startIndex + pageSize
    setRankList(allRanks.slice(startIndex, endIndex))
  }
  useEffect(() => {
    getContestRankTop()
  }, [])

  useEffect(() => {
    if (userInfo && myTradingVolume && amountRank) {
      setCurrentUserRank({
        userId: userInfo.userId,
        ethAddress: userInfo.loginEthAddress,
        displayName: userInfo.displayName,
        effectiveScore: myTradingVolume,
        index: amountRank - 1, // index start 0
      })
    }
  }, [myTradingVolume, amountRank, userInfo])

  useEffect(() => {
    paginate()
  }, [pageNum, pageSize, allRanks])

  const mySelf = (item) => {
    const text = item?.ethAddress === userInfo?.loginEthAddress ? t('odyssey:ranking-myself') : ''
    return text
  }
  return (
    <div>
      <Rankings list={topThree} />
      <div className={cs('ranking-table', { 'ranking-table-mobile': isMobile })}>
        <main>
          <table>
            <thead>
              <tr>
                <th>{t('referral:ranking')}</th>
                <th>{t('odyssey:ranking-username')}</th>
                <th>{t('odyssey:ranking-volume')}</th>
              </tr>
            </thead>
            {rankList.length > 0 ? (
              <tbody>
                {currentUserRank && currentUserRank.index + 1 > 3 && pageNum === 1 ? (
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
                    <td>$ {nuvo.formatScore(currentUserRank.effectiveScore)}</td>
                  </tr>
                ) : null}
                {rankList.map((item, index) => (
                  <tr key={index}>
                    <td className="rank">{(pageNum - 1) * 10 + index + 4}</td>
                    <td className="address-box">
                      <span>
                        {item.displayName
                          ? formatUserName(item.displayName, 20)
                          : nuvo.formatAddress(item?.ethAddress || '')}
                      </span>
                      <span>{mySelf(item)}</span>
                    </td>
                    <td>$ {nuvo.formatScore(item.effectiveScore)}</td>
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
    </div>
  )
}

export default RankingTable
