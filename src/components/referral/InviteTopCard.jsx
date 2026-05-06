import CopyToClipboard from 'react-copy-to-clipboard'
import { Button, IconButton } from '@mui/material'
import './InviteTopCard.scss'
import { useEffect, useState, useMemo, Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import ShareDialog from './dialog/ShareDialog.jsx'
import MediaBox from './dialog/MediaBox.jsx'
import MediaPopoverOther from './dialog/MediaPopoverOther.jsx'

import kolList from '@/assets/data/kol.json'
import ambassadorList from '@/assets/data/ambassador.json'
import axiosApi from '@/utils/axios'
import { nuvo, nuvoLogin } from '@/utils/nuvo'
import NudexTips from '@/components/basc-components/NudexTips'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import CopyIcon from '@/assets/img/content_copy.svg'
import RaceLeader from '@/assets/img/referral/RaceLeader.svg'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'
import { formatUserName } from '@/utils/commonUtil.js'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const InviteTopCard = () => {
  const { isMobile } = useEnvironmentDetection()
  const { t, i18n } = useTranslation()
  const toast = useToast()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const myAchievementInfo = useUserStore((state) => state.myAchievementInfo)
  const [unlock, setUnlock] = useState(1)
  const [unlockList, setUnlockList] = useState([])
  const [activeLv, setActiveLv] = useState(1)
  const [myLv, setMyLv] = useState(1)
  const [transactionAmount, setTransactionAmount] = useState(0)
  //1: tg ; 2:discord; 3,x
  const [unlockerList, setUnlockerList] = useState([])
  const [shareDialogVisible, setShareDialogVisible] = useState(false)

  const maxLv = 9

  const unlocker = useMemo(() => {
    for (const item of unlockerList) {
      if (item.level === activeLv) {
        return item
      }
    }
    return null
  }, [unlockerList, activeLv])

  const range = useMemo(() => {
    let v = 0
    if (activeLv < myLv) {
      v = 100
    } else if (activeLv > myLv) {
      v = 0
    } else {
      for (const e of unlockList) {
        if (e.level === myLv) {
          v = (transactionAmount / e.amount) * 100
        }
      }
    }
    return v
  }, [activeLv, unlockList, myLv, transactionAmount])

  const rocketRange = useMemo(() => {
    let v = range
    if (myLv === maxLv) {
      if (isMobile) {
        if (range < 33) {
          v = 33
        }
      } else {
        if (range < 21) {
          v = 21
        }
      }
    } else {
      if (isMobile) {
        if (range < 25) {
          v = 25
        }
      } else {
        if (range < 18) {
          v = 18
        }
      }
    }
    return 100 - v
  }, [range, myLv, isMobile])

  const [amount, setAmount] = useState(0)
  useEffect(() => {
    for (const e of unlockList) {
      if (e.level === activeLv) {
        setAmount(e.amount)
        return
      }
    }
    setAmount(0)
  }, [activeLv, unlockList])

  const short = useMemo(() => {
    for (const e of unlockList) {
      if (e.level === activeLv) {
        if (activeLv < myLv) {
          return 0
        } else if (activeLv > myLv) {
          return e.amount
        } else {
          return e.amount - transactionAmount
        }
      }
    }
    return 0
  }, [activeLv, unlockList, myLv, transactionAmount])

  const inviteUrl = useMemo(() => {
    return `${location.origin}/referral/${referralInfo?.inviteCode || ''}`
  }, [referralInfo])

  const getFirstCompleteUsers = async () => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/achievement/getFirstCompleteUsers',
    })
    if (res.code === 200) {
      const list = res.data
      if (list) {
        setUnlockerList(list)
        const max = list.sort((a, b) => b.level - a.level)[0]
        if (max) {
          setUnlock(max.level)
        }
        if (!referralInfo && max) {
          setActiveLv(max.level)
        }
      }
    }
  }

  const [userCount, setUserCount] = useState(0)
  const [transactionDiff, setTransactionDiff] = useState(0)
  const getMyLevelUsers = async () => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/achievement/getMyLevelUsers',
    })
    if (res.code === 200) {
      setTransactionDiff(res.data.transcationDiff)
      setUserCount(res.data.userCount)
    }
  }

  useEffect(() => {
    if (referralInfo) {
      getMyLevelUsers()
    }
  }, [referralInfo])

  useEffect(() => {
    getFirstCompleteUsers()
  }, [])

  useEffect(() => {
    if (myAchievementInfo) {
      const data = myAchievementInfo
      setActiveLv(data.curLevel)
      setMyLv(data.curLevel)
      setTransactionAmount(data.transcationAmount)
      const list = data.achievementCfg
      if (list) {
        setUnlockList(list)
      }
    }
  }, [myAchievementInfo])

  const cards = {
    1: {
      background: '#18325b',
      react1: 'rgba(38, 61, 97, 0.5)',
      react2: '#263D61',
      color: '#D1E2FF',
      fill: '#263D61',
      range: '#09162E',
    },
    2: {
      background: '#1C5853',
      react1: 'rgba(32, 110, 103, 0.5)',
      react2: '#206E67',
      color: '#BDFFFA',
      fill: '#267D75',
      range: '#093935',
    },
    3: {
      background: 'rgb(0, 58, 109)',
      react1: 'rgba(0, 73, 137, 0.5)',
      react2: '#004989',
      color: '#B2DBFF',
      fill: '#0D5DA4',
      range: '#00223F',
    },
    4: {
      background: 'rgb(27, 74, 36)',
      react1: 'rgba(34, 95, 46, 0.5)',
      react2: '#225F2E',
      color: '#B7FFC6',
      fill: '#266E35',
      range: '#0A2F03',
    },
    5: {
      background: 'rgb(97, 119, 0)',
      react1: 'rgba(120, 146, 5, 0.5)',
      react2: '#789205',
      color: '#F8FFD7',
      fill: '#849D13',
      range: '#29031D',
    },
    6: {
      background: 'rgb(93, 71, 7)',
      react1: 'rgba(115, 88, 10, 0.5)',
      react2: '#73580A',
      color: '#FFF7DF',
      fill: '#796221',
      range: '#F8FFD7',
    },
    7: {
      background: 'rgb(61, 14, 89)',
      react1: 'rgba(84, 21, 121, 0.5)',
      react2: '#541579',
      color: '#F2DBFF',
      fill: '#681D94',
      range: '#F2DBFF',
    },
    8: {
      background: 'rgb(83, 18, 63)',
      react1: 'rgba(106, 25, 81, 0.5)',
      react2: '#6A1951',
      color: '#FFC7EE',
      fill: '#711C57',
      range: '#29031D',
    },
    9: {
      background: 'rgb(75, 14, 15)',
      react1: 'rgba(92, 15, 16, 0.5)',
      react2: '#5C0F10',
      color: '#FFCDCE',
      fill: '#6E1315',
      range: '#220203',
    },
  }
  const getCard = () => {
    return cards[activeLv]
  }

  const inviteFriends = () => {
    window.NuGA('Invite_Click')
    setShareDialogVisible(true)
  }

  const getWhiteList = (address) => {
    if (ambassadorList.includes(address)) {
      return 'Ambassador'
    }
    if (kolList.includes(address)) {
      return 'KOL'
    }
    return ''
  }

  return (
    <div
      className={cs('invite-top-card ', {
        'large-invite-top-card': !['zh-TW', 'zh-CN', 'en-US'].includes(i18n.language),
        mobile: isMobile,
      })}
    >
      <div className="circle-1"></div>
      <div className="circle-2"></div>
      <main>
        <div className="left">
          <div className="levels">
            <div className="line"> </div>
            {Array.from({ length: 9 }, (_, i) => i + 1).map((lv) => (
              <div
                key={lv}
                className={[
                  'level',
                  lv === activeLv ? 'active' : '',
                  lv <= unlock ? 'unlock' : '',
                ].join(' ')}
                onClick={() => lv <= unlock && setActiveLv(lv)}
              >
                {lv > unlock && <img src="/img/referral/lock.svg" alt="lock" />}
                <span>L{lv}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ background: getCard().background }}>
            <div className="react-1" style={{ background: getCard().react1 }}></div>
            <div className="react-2" style={{ background: getCard().react2 }}></div>
            {referralInfo && activeLv === myLv && (
              <div
                className="my-level"
                style={{ background: getCard().fill, color: getCard().color }}
              >
                {t('referral:my-level')}
              </div>
            )}
            <div className="content">
              <header style={{ color: getCard().color }}>
                <div className="left">
                  <span className="lv">L{activeLv}</span>
                  {unlocker?.ethAddress && (
                    <div className="unlocker-info">
                      <span className="unlocker">
                        {t('referral:unlocker')}
                        {formatUserName(unlocker.displayName, 20) ||
                          nuvo.formatAddress(unlocker.ethAddress)}
                      </span>
                      <div className="unlocker-media">
                        <MediaPopoverOther bindType="Telegram" userInfo={unlocker}>
                          <LogoTelegram className="media-logo" style={{ fill: getCard().fill }} />
                        </MediaPopoverOther>
                        <MediaPopoverOther bindType="Discord" userInfo={unlocker}>
                          <LogoDiscord
                            className="media-logo"
                            style={{
                              fill: getCard().fill,
                            }}
                          />
                        </MediaPopoverOther>
                        <MediaPopoverOther bindType="X" userInfo={unlocker}>
                          <LogoX className="media-logo" style={{ fill: getCard().fill }} />
                        </MediaPopoverOther>
                      </div>
                    </div>
                  )}
                </div>
                <div className="right">
                  <img src={`/img/referral/Lv${activeLv}.png`} alt="lock" />
                </div>
              </header>
              <main style={{ color: getCard().color }}>
                {referralInfo ? (
                  activeLv > myLv ? (
                    <div className="not-log-in">{t('referral:havent-reached')}</div>
                  ) : (
                    <div className="unlock-box">
                      <div className="rocket-box">
                        <div className="range-box" style={{ background: getCard().range }}>
                          <div
                            className="range"
                            style={{ width: `${range}%`, background: getCard().color }}
                          ></div>
                          {activeLv === myLv && (
                            <img
                              className="rocket"
                              src={`/img/referral/Lv${activeLv}-rocket.png`}
                              alt="rocket"
                              style={{ right: `calc(${rocketRange}% + 24px)` }}
                            />
                          )}
                          {activeLv === myLv && (
                            <NudexTips
                              minWidth={300}
                              content={
                                <Fragment>
                                  {userCount > 0 ? (
                                    <div>
                                      {t('referral:the-number-of')}
                                      <span style={{ color: '#FFCE4B', margin: '0px 4px' }}>
                                        {userCount.toLocaleString()}
                                      </span>
                                      {t('referral:the-number-of-end')}
                                      <br />
                                      {t('referral:the-total-volume')}
                                      <span style={{ color: '#FFCE4B', margin: '0px 4px' }}>
                                        {transactionDiff.toLocaleString()} USDT
                                      </span>
                                      {t('referral:the-total-volume-end')}
                                    </div>
                                  ) : (
                                    <div>{t('referral:congratulations-highest')} </div>
                                  )}
                                </Fragment>
                              }
                            >
                              <div
                                className="race-leader"
                                style={{
                                  right: `${rocketRange}%`,
                                }}
                              >
                                <RaceLeader style={{ fill: getCard().fill }} />
                              </div>
                            </NudexTips>
                          )}
                        </div>
                        <div className="level">
                          {activeLv >= maxLv ? t('referral:stay-tuned') : `L${activeLv + 1}`}
                        </div>
                      </div>
                      <div className="tip">
                        {activeLv === myLv && (
                          <>
                            {myLv !== maxLv && (
                              <>
                                {t('referral:reach-a-total-trading')}{' '}
                                <span>{short.toLocaleString()} USDT</span>{' '}
                                {t('referral:from-your-friends-to-level-up')}
                              </>
                            )}
                          </>
                        )}
                        {activeLv < myLv && (
                          <>
                            {t('referral:congratulations-you')}{' '}
                            <span>{amount.toLocaleString()} USDT</span>
                          </>
                        )}
                      </div>
                    </div>
                  )
                ) : (
                  <div className="not-log-in">
                    {t('referral:please')} <span onClick={nuvoLogin}>{t('referral:log-in')}</span>{' '}
                    {t('referral:to-view-your-level')}
                  </div>
                )}
              </main>

              <footer>
                <div className="line-box" style={{ color: getCard().color }}>
                  <div className="line left"></div>

                  <span>
                    {referralInfo
                      ? activeLv > myLv
                        ? t('referral:upcoming-rewards')
                        : t('referral:earned-rewards')
                      : t('referral:rewards')}
                  </span>
                  <div className="line right"></div>
                </div>
                <div className="awards">
                  <div className="award" style={{ color: getCard().color }}>
                    <div className="star-box" style={{ background: getCard().fill }}>
                      <img src="/img/referral/NuStars.png" alt="NuStars" />
                    </div>
                    <div className="star">{(unlocker?.rate || 0) / 100} NuStar</div>
                    <span>
                      {t('referral:nustars-for-every')}
                      <NudexTips
                        content={t('referral:awards-tip')}
                        style={{ color: getCard().color }}
                      />
                    </span>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </div>
        <div className="right">
          <span className="title">{t('referral:refer-friends')}</span>
          <span className="title sub">{t('referral:earn-high-rewards')}</span>
          {referralInfo ? (
            <>
              <div className="referral-code">
                <div className="left">{t('referral:referral-code')}</div>
                <CopyToClipboard
                  className="right"
                  onCopy={() => {
                    window.NuGA('CopyReferralCode_Click')
                    toast.success(t('toast.copySuccess'))
                  }}
                  text={referralInfo?.inviteCode}
                >
                  <div>
                    <span>{referralInfo?.inviteCode}</span>
                    <IconButton size={'small'}>
                      <CopyIcon />
                    </IconButton>
                  </div>
                </CopyToClipboard>
              </div>
              <div className="referral-code">
                <div className="left">{t('referral:referral-link')}</div>
                <CopyToClipboard
                  className="right"
                  onCopy={() => {
                    window.NuGA('CopyReferralLink_Click')
                    toast.success(t('toast.copySuccess'))
                  }}
                  text={inviteUrl}
                >
                  <div>
                    <span>{inviteUrl}</span>
                    <IconButton size={'small'}>
                      <CopyIcon />
                    </IconButton>
                  </div>
                </CopyToClipboard>
              </div>
              <Button variant="contained" size="huge" onClick={inviteFriends}>
                {t('referral:invite-friends')}
              </Button>
              <div className="binding">
                <span>{t('referral:binding-community')}</span>
                <NudexTips className="tips" content={t('referral:information-pub')} />
                {getWhiteList(referralInfo.ethAddress) && (
                  <div className="identity">{t('referral:identity')}</div>
                )}
              </div>
              <div className="media-box">
                <MediaBox />
                {getWhiteList(referralInfo.ethAddress) === 'Ambassador' && (
                  <div className="white-list" style={{ background: '#FF00FF' }}>
                    {t('referral:ambassador')}
                  </div>
                )}
                {getWhiteList(referralInfo.ethAddress) === 'KOL' && (
                  <div className="white-list" style={{ background: '#FFA100' }}>
                    {t('referral:kol')}
                  </div>
                )}
              </div>
            </>
          ) : (
            <Button variant="contained" size="huge" onClick={nuvoLogin}>
              {t('referral:log-in-to-invite')}
            </Button>
          )}
        </div>
      </main>
      <ShareDialog
        visible={shareDialogVisible}
        close={() => {
          setShareDialogVisible(false)
        }}
      />
    </div>
  )
}

export default InviteTopCard
