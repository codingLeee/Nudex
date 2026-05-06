import './shareDialog.scss'
import { useEffect, useMemo, useState } from 'react'
import CopyToClipboard from 'react-copy-to-clipboard'
import { IconButton } from '@mui/material'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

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
  const { t, i18n } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const { visible, close } = props
  const referralInfo = useUserStore((state) => state.referralInfo)
  const toast = useToast()

  const inviteUrl = useMemo(() => {
    return `${window.location.origin}/loyalty/${referralInfo?.inviteCode || ''}`
  }, [referralInfo])

  const [inputValue, setInputValue] = useState(t('loyalty:placeholder'))
  const maxLength = 200
  const remainingChars = inputValue.length
  const handleChange = (e) => {
    setInputValue(e.target.value)
  }
  useEffect(() => {
    setInputValue(t('loyalty:placeholder'))
  }, [i18n.language, t])
  const shareLink = (type) => {
    const text = encodeURIComponent(inputValue)
    const url = encodeURIComponent(inviteUrl)

    let link = ''
    if (type === 'X') {
      link = `https://x.com/intent/post?text=${text}&url=${url}`
      window.open(link, '_blank')
    } else if (type === 'Telegram') {
      link = `https://t.me/share/url?url=${url}&text=${text}`
      window.open(link, '_blank')
    } else if (type === 'Discord') {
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
              <div className="share-content">
                <NudexLogoText />
                <div className="container-mobile">
                  <div className="banner-title-mobile">
                    <span className="title">{t('loyalty:join-Nudex')}</span>
                    <span className="subtitle">{t('loyalty:earn-points')}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="referral-code">
              <div className="left">{t('referral:referral-link')}</div>
              <CopyToClipboard
                className="right"
                onCopy={() => {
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
          <div className="share-content">
            <div className="share-left">
              <NudexLogoText />
              <div className="join-title">
                <span className="title">{t('loyalty:join-Nudex')}</span>
                <span className="subtitle">{t('loyalty:earn-points')}</span>
              </div>
              <img src="/img/loyalty/bg-share-dialog.png" alt="bg" />
            </div>
            <div className="share-right">
              <div className="title">{t('referral:invite-link')}</div>
              <CopyToClipboard
                className="link-content"
                onCopy={() => {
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
                  placeholder={t('loyalty:placeholder')}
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
        )}
        {/* <div className="share-content">
          <div className="share-left">
            <NudexLogoText />
            <div className="join-title">
              <span className="title">{t('loyalty:join-Nudex')}</span>
              <span className="subtitle">{t('loyalty:earn-points')}</span>
            </div>
            <img src="/img/loyalty/bg-share-dialog.png" alt="bg" />
          </div>
          <div className="share-right">
            <div className="title">{t('referral:invite-link')}</div>
            <CopyToClipboard
              className="link-content"
              onCopy={() => {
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
                placeholder={t('loyalty:placeholder')}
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
        </div> */}
      </Dialog>
    </>
  )
}

export default ShareDialog
