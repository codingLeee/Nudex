import { useState, useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  IconButton,
} from '@mui/material'
import { motion } from 'framer-motion'

import useUserStore from '@/models/useUserStore'
import axiosApi from '@/utils/axios'
import { formatAddress } from '@/utils/commonUtil'
import './leaderboard.scss'
import ContainerBox from '@/components/new-referral/containerBox/index.jsx'

const Leaderboard = () => {
  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)

  const [page, setPage] = useState(1)
  const [leaderboardData, setLeaderboardData] = useState([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const ROWS_PER_PAGE = 10

  const getGlobalRank = async () => {
    setLoading(true)
    try {
      const res = await axiosApi.referralApi({
        method: 'GET',
        url: '/api/rank/getGlobalRank',
      })
      if (res.code === 200) {
        // res.data = [
        //   { ethAddress: '0x6abe63a163b6434d7a3a4166862b8f78cc31a6', inviterNum: 200 },
        //   { ethAddress: '0x8754b7dc4457189595e99c7313e894e99ef949d', inviterNum: 50 },
        //   { ethAddress: '0x5a905ba524b8bab4E224a2cd1b50b32647394d4', inviterNum: 30 },
        //   { ethAddress: '0x923e10ca1ef38b3595851ceee17910815990ovx', inviterNum: 20 },
        //   { ethAddress: '0xf92aa8a8037f8b7c84a38148defa4a2041987f7', inviterNum: 200 },
        //   { ethAddress: '0x44d9892c5395b7df74a44c8a941a843990a8ws4', inviterNum: 50 },
        //   { ethAddress: '0x401905ea9890405d1c9fe7f33cb821d9a49aa20', inviterNum: 30 },
        //   { ethAddress: '0x4c135a918f876cd9a49f3cf438a0ee56076a2e6', inviterNum: 20 },
        //   { ethAddress: '0xed85cf5257cbka7a4da9af94a5f9ef976a21df', inviterNum: 15 },
        //   { ethAddress: '0x62ab8ec70c8a14b547ab6fa96e757of9a2509o', inviterNum: 10 },
        //   { ethAddress: '0x923e10ca1ef38b3595851ceee179108ss15990ovx', inviterNum: 20 },
        //   { ethAddress: '0xf92aa8a8037f8b7c84a38148defa4a204aa1987f7', inviterNum: 200 },
        //   { ethAddress: '0x44d9892c5395b7df74a44c8a941a843990aff8ws4', inviterNum: 50 },
        //   { ethAddress: '0x401905ea9890405d1c9fe7f33cb821d9a49aaaa20', inviterNum: 30 },
        //   { ethAddress: '0x4c135a918f876cd9a49f3cf438a0ee56076a2e6df', inviterNum: 20 },
        //   { ethAddress: '0xed85cf5257cbka7a4da9af94a5f9ef976a21a3df', inviterNum: 15 },
        //   { ethAddress: '0x62ab8ec70c8a14b547ab6fa96e757of9a2509os3', inviterNum: 10 },
        //   { ethAddress: '0x62ab8ec70c8a14b547ab6fa96e757of9a2509o', inviterNum: 10 },
        //   { ethAddress: '0x923e10ca1ef38b3595851ceee179108ss15990ovx', inviterNum: 20 },
        //   { ethAddress: '0xf92aa8a8037f8b7c84a38148defa4a204aa1987f7', inviterNum: 200 },
        //   { ethAddress: '0x44d9892c5395b7df74a44c8a941a843990aff8ws4', inviterNum: 50 },
        //   { ethAddress: '0x401905ea9890405d1c9fe7f33cb821d9a49aaaa20', inviterNum: 30 },
        //   { ethAddress: '0x4c135a918f876cd9a49f3cf438a0ee56076a2e6df', inviterNum: 20 },
        //   { ethAddress: '0xed85cf5257cbka7a4da9af94a5f9ef976a21a3df', inviterNum: 15 },
        //   { ethAddress: '0x62ab8ec70c8a14b547ab6fa96e757of9a2509os3', inviterNum: 10 },
        // ]

        const formattedData = res.data
          .map((item) => ({
            address: item.ethAddress,
            invites: item.inviterNum,
            valid: item.vaildNum,
          }))
          .sort((a, b) => b.invites - a.invites)

        const rankedData = formattedData.map((item, index) => ({
          ...item,
          ranking: index + 1,
        }))

        setLeaderboardData(rankedData)
        setTotalPages(Math.ceil(rankedData.length / ROWS_PER_PAGE))
      }
    } catch (error) {
      console.error('Error fetching leaderboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getGlobalRank()
  }, [])

  const handlePageChange = (event, value) => {
    setPage(value)
  }

  const getCurrentPageData = () => {
    const startIndex = (page - 1) * ROWS_PER_PAGE
    const endIndex = startIndex + ROWS_PER_PAGE
    return leaderboardData.slice(startIndex, endIndex)
  }

  const renderRankingIcon = (ranking) => {
    if (ranking === 1) {
      return (
        <div className="ranking-top">
          <img src="/img/new-referral/top1.svg" alt="Top 1" />
          <span className="ranking-number">{ranking}</span>
        </div>
      )
    } else if (ranking === 2) {
      return (
        <div className="ranking-top">
          <img src="/img/new-referral/top2.svg" alt="Top 2" />
          <span className="ranking-number">{ranking}</span>
        </div>
      )
    } else if (ranking === 3) {
      return (
        <div className="ranking-top">
          <img src="/img/new-referral/top3.svg" alt="Top 3" />
          <span className="ranking-number">{ranking}</span>
        </div>
      )
    } else {
      return <span className="ranking-number">{ranking}</span>
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className=" w-full"
    >
      <div className="leaderboard">
        <h1>{t('new-referral:rankings')}</h1>
        <h2>{t('new-referral:at-the-end-of-the')}</h2>

        <ContainerBox>
          <TableContainer component={Paper} className="leaderboard-table">
            <Table aria-label="leaderboard table">
              <TableHead>
                <TableRow>
                  <TableCell align="center" className="header-cell left">
                    {t('new-referral:ranking')}
                  </TableCell>
                  <TableCell align="center" className="header-cell center">
                    {t('new-referral:address')}
                  </TableCell>
                  <TableCell align="center" className="header-cell right">
                    {t('new-referral:number-of-invites')}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      {t('new-referral:loading')}
                    </TableCell>
                  </TableRow>
                ) : getCurrentPageData().length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      {t('new-referral:no-data-available')}
                    </TableCell>
                  </TableRow>
                ) : (
                  getCurrentPageData().map((row) => (
                    <TableRow
                      key={row.ranking}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                      className={row.ranking <= 3 ? 'top-ranking' : ''}
                    >
                      <TableCell align="center" className="ranking-cell">
                        {row.ranking <= 3 && (
                          <img src={`/img/new-referral/top${row.ranking}.svg`} alt="Top" />
                        )}
                        <span className="ranking-number">{row.ranking}</span>
                      </TableCell>
                      <TableCell align="center" className="address-cell">
                        {formatAddress(row.address)}
                      </TableCell>
                      <TableCell align="center">{row.invites}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </ContainerBox>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            p: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              disabled={page === 1}
              onClick={() => handlePageChange(null, page - 1)}
              className="nav-button"
            >
              <img className="left" src="/img/new-referral/arrow.svg" alt="Back" />
              <img className="left-active" src="/img/new-referral/arrow-active.svg" alt="Back" />
              <span>{t('new-referral:previous')}</span>
            </IconButton>

            <IconButton
              disabled={page === totalPages}
              onClick={() => handlePageChange(null, page + 1)}
              className="nav-button"
              sx={{ ml: 1 }}
            >
              <span>{t('new-referral:next')}</span>
              <img className="right-active" src="/img/new-referral/arrow-active.svg" alt="Back" />
              <img className="right" src="/img/new-referral/arrow.svg" alt="Back" />
            </IconButton>
          </Box>

          <Typography className="page-indicator">
            <Trans i18nKey="new-referral:page-of" values={{ page, totalPages }}>
              <span className="current">{page}</span>
              <span className="num">{totalPages}</span>
            </Trans>
            {/* {t('new-referral:page-of', { page, total: totalPages })} */}
          </Typography>
        </Box>
      </div>
    </motion.div>
  )
}

export default Leaderboard
