import '../index.scss'
import { useParams, useLocation } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
// import { useEffect, useMemo, useState, useRef } from 'react'
import CopyToClipboard from 'react-copy-to-clipboard'
import { IconButton } from '@mui/material'
import { useTranslation } from 'react-i18next'
// import dayjs from 'dayjs'
import cs from 'classnames'

// import DiscordDialog from '@/components/referral/dialog/DiscordDialog.jsx'
// import BindErrorDialog from '@/components/referral/dialog/BindErrorDialog.jsx'
// import BoundDialog from '@/components/referral/dialog/BoundDialog.jsx'
// import axiosApi from '@/utils/axios'
import NudexLogoText from '@/assets/img/referral/NudexLogoText.svg'
import Dialog from '@/components/public/dialog'
import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import CopyIcon from '@/assets/img/content_copy.svg'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const ShareDialog = (props) => {
  const { isMobile } = useEnvironmentDetection()
  const { inviteCode, media } = useParams()
  const location = useLocation()

  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const { visible, close } = props
  const toast = useToast()

  const [dialogType, setDialogType] = useState('referral')
  // const [discordDialogVisible, setDiscordDialogVisible] = useState(false)
  // const [bindErrorDialogVisible, setBindErrorDialogVisible] = useState(0)
  // const [boundDialogVisible, setBoundDialogVisible] = useState(false)

  const inviteUrl = useMemo(() => {
    return `${window.location.origin}/${dialogType}/${referralInfo?.inviteCode || ''}`
  }, [referralInfo, dialogType])

  const [inputValue, setInputValue] = useState('')
  const maxLength = 200
  const remainingChars = inputValue.length
  const handleChange = (e) => {
    setInputValue(e.target.value)
  }
  const shareLink = (type) => {
    const text = encodeURIComponent(inputValue)
    const url = encodeURIComponent(inviteUrl)

    let link = ''
    if (type === 'X') {
      window.NuGA('Referral_X_Click')
      link = `https://x.com/intent/post?text=${text}&url=${url}`
      window.open(link, '_blank')
    } else if (type === 'Telegram') {
      window.NuGA('Referral_Telegram_Click')
      link = `https://t.me/share/url?url=${url}&text=${text}`
      window.open(link, '_blank')
    } else if (type === 'Discord') {
      window.NuGA('Referral_Discord_Click')
      navigator.clipboard
        .writeText(`${decodeURIComponent(text)}\n${decodeURIComponent(url)}`)
        .then(() => {
          toast.success(t('toast.copySuccess'))
          setTimeout(() => {
            window.open('https://discord.com/invite/dAey4fDwCe', '_blank')
          }, 1000)
        })
        .catch(() => {})
    }
  }

  // const bindRelationship = async (code) => {
  //   const res = await axiosApi.referralApi({
  //     method: 'GET',
  //     url: '/api/invite/bindRelationship',
  //     params: {
  //       code,
  //     },
  //   })
  //   if (res.code === 200) {
  //     localStorage.ReferralCode = ''
  //     const res = await axiosApi.referralApi({
  //       method: 'GET',
  //       url: '/api/invite/getMyInvitation',
  //     })
  //     if (res.code === 200) {
  //       if (res.data.dcName) {
  //         setDiscordDialogVisible(true)
  //       }
  //     }
  //   } else if (res.code === 100102) {
  //     // setBindErrorDialogVisible(100102)
  //   } else if (res.code === 100103) {
  //     // setBindErrorDialogVisible(100103)
  //   } else if (res.code === 100104) {
  //     // setBoundDialogVisible(true)
  //   } else if (res.code === 10005) {
  //     // setBoundDialogVisible(true)
  //   } else if (inviteCode) {
  //     toast.error(t('referral:error.' + res.code))
  //   }
  // }

  useEffect(() => {
    if (location.pathname.startsWith('/trading-odyssey') || location.pathname.startsWith('/t/')) {
      setDialogType('trading-odyssey')
      setInputValue(t('odyssey:come-and-share'))
    } else if (location.pathname.startsWith('/galactic-competition')) {
      setDialogType('galactic-competition')
      setInputValue(t('galactic:come-and-share-nudex'))
    } else {
      setDialogType('referral')
      setInputValue(t('referral:share-a-super-awesome'))
    }
    if (media) {
      sessionStorage.fromMedia = media
    }
  }, [location, media, t])

  // const hasRequested = useRef(false)

  // useEffect(() => {
  //   const time = localStorage.ReferralCodeTime
  //   if (Number(time) > 0) {
  //     const isExpired = !dayjs(Number(time)).isAfter(dayjs().subtract(2, 'minute'))
  //     if (isExpired) {
  //       localStorage.removeItem('ReferralCode')
  //     }
  //   }
  //   const code = inviteCode || localStorage.ReferralCode
  //   if (referralInfo && code && !hasRequested.current) {
  //     bindRelationship(code)
  //     hasRequested.current = true
  //   }
  // }, [referralInfo])

  // useEffect(() => {
  //   if (inviteCode) {
  //     localStorage.ReferralCode = inviteCode
  //     localStorage.ReferralCodeTime = Date.now()
  //   }
  // }, [inviteCode])

  return (
    <>
      <Dialog
        show={visible}
        maskBlur={true}
        title={t('referral:share')}
        className={cs(isMobile ? 'mobile-dialog-share' : 'dialog-share')}
        onClose={close}
      >
        {isMobile ? (
          <>
            <div className="mobile-share-banner">
              <div
                className="share-content"
                style={{
                  backgroundImage: `url("/img/referral/share-${dialogType}.png")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                }}
              >
                <NudexLogoText />
                {dialogType === 'trading-odyssey' ? (
                  <>
                    <span className="odyssey-t1">{t('odyssey:win-bullish')}</span>
                    <span className="odyssey-t2">{t('odyssey:win-big-prizes')}</span>
                  </>
                ) : (
                  <>
                    {dialogType === 'galactic-competition' ? (
                      <>
                        <span className="galactic-title">
                          {t('galactic:nudex-mainnet-competition')}
                        </span>
                        <span className="galactic-sub">{t('galactic:subtitle')}</span>
                      </>
                    ) : (
                      <>
                        <span className="left-title">{t('referral:invite-friends')}</span>
                        <span className="sub">{t('referral:share-high-rewards')}</span>
                        <span className="subtitle">
                          {t('referral:invite-friends-to-complete')}{' '}
                        </span>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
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
            <div className="media-box">
              <LogoTelegram onClick={() => shareLink('Telegram')} />
              <LogoDiscord onClick={() => shareLink('Discord')} />
              <LogoX onClick={() => shareLink('X')} />
            </div>
          </>
        ) : (
          <>
            <div className="share-content">
              <div
                className="share-left"
                style={{ backgroundImage: `url("/img/referral/share-${dialogType}.png")` }}
              >
                <NudexLogoText />
                {dialogType === 'trading-odyssey' ? (
                  <>
                    <span className="odyssey-t1">{t('odyssey:win-bullish')}</span>
                    <span className="odyssey-t2">{t('odyssey:win-big-prizes')}</span>
                  </>
                ) : (
                  <>
                    {dialogType === 'galactic-competition' ? (
                      <>
                        <span className="galactic-title">
                          {t('galactic:nudex-mainnet-competition')}
                        </span>
                        <span className="galactic-sub">{t('galactic:subtitle')}</span>
                      </>
                    ) : (
                      <>
                        <span className="left-title">{t('referral:invite-friends')}</span>
                        <span className="sub">{t('referral:share-high-rewards')}</span>
                        <span className="subtitle">
                          {t('referral:invite-friends-to-complete')}{' '}
                        </span>
                      </>
                    )}
                  </>
                )}
              </div>
              <div className="share-right">
                <div className="title">{t('referral:invite-link')}</div>
                <CopyToClipboard
                  className="link-content"
                  onCopy={() => {
                    window.NuGA('CopyReferralLink_Click')
                    toast.success(t('toast.copySuccess'))
                  }}
                  text={inviteUrl}
                >
                  <div>
                    {inviteUrl}
                    <IconButton size={'small'}>
                      <CopyIcon />
                    </IconButton>
                  </div>
                </CopyToClipboard>
                <div className="title">{t('referral:your-thoughts')}</div>
                <div className="input-box">
                  <textarea
                    value={inputValue}
                    onChange={handleChange}
                    placeholder={
                      dialogType === 'trading-odyssey'
                        ? t('odyssey:come-and-share')
                        : t('referral:share-a-super-awesome')
                    }
                    maxLength={maxLength}
                  />
                  <div className="char-count">
                    <span>{remainingChars}</span> / {maxLength}
                  </div>
                </div>

                <div className="media-box">
                  <LogoTelegram onClick={() => shareLink('Telegram')} />
                  <LogoDiscord onClick={() => shareLink('Discord')} />
                  <LogoX onClick={() => shareLink('X')} />
                </div>
              </div>
            </div>
          </>
        )}
      </Dialog>
      {/* <DiscordDialog
        visible={discordDialogVisible}
        close={() => {
          setDiscordDialogVisible(false)
        }}
      />
      <BindErrorDialog
        visible={bindErrorDialogVisible}
        close={() => {
          setBindErrorDialogVisible(0)
        }}
      />
      <BoundDialog
        visible={boundDialogVisible}
        close={() => {
          setBoundDialogVisible(false)
        }}
      /> */}
    </>
  )
}

export default ShareDialog
