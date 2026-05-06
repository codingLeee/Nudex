import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { Avatar, Button } from '@mui/material'

import '../index.scss'
import Dialog from '@/components/public/dialog'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import useUserStore from '@/models/useUserStore'

const DiscordDialog = (props) => {
  const { t } = useTranslation()
  const myInvitation = useUserStore((state) => state.myInvitation)
  const referralInfo = useUserStore((state) => state.referralInfo)
  const [dcName, setDcName] = useState('')
  const [dcAvatar, setDcAvatar] = useState('')
  const [dcId, setDcId] = useState('')
  useEffect(() => {
    if (referralInfo && myInvitation) {
      setDcName(myInvitation.dcName)
      setDcAvatar(myInvitation.dcAcatar)
      setDcId(myInvitation.dcId)
    }
  }, [referralInfo, myInvitation])

  const { visible, close } = props
  return (
    <Dialog show={visible} maskBlur={true} className="dialog-discord" onClose={close}>
      <head>
        <LogoDiscord />
        <span>{t('referral:welcome-to-join-nudex-discord')}</span>
      </head>
      <main>
        <div className="share-boxes">
          <div className="title">{t('referral:nudex-community')}</div>
          <div className="community-box">
            <div className="left">
              <Avatar src={'/img/referral/nudex-logo.png'} alt="avatar" />
              <span>NuDEX</span>
            </div>
            <Button
              variant="contained"
              size="medium"
              className="right-btn"
              onClick={() => {
                window.open('https://discord.com/invite/dAey4fDwCe', '_blank')
              }}
            >
              {t('referral:join-in')}
            </Button>
          </div>
        </div>
        <div className="share-boxes">
          <div className="title">{t('referral:referrer-account')}</div>
          <div className="community-box">
            <div className="left">
              <Avatar
                src={dcAvatar ? `https://cdn.discordapp.com/avatars/${dcId}/${dcAvatar}.png` : ''}
                alt="avatar"
              />
              <span>{dcName || '- -'}</span>
            </div>
            <Button
              variant="contained"
              size="medium"
              className="right-btn"
              onClick={() => {
                window.open(`https://discord.com/users/${dcId}`, '_blank')
              }}
            >
              {t('referral:chat')}
            </Button>
          </div>
        </div>
      </main>
    </Dialog>
  )
}

export default DiscordDialog
