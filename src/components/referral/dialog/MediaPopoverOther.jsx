import { useState, useRef, useMemo } from 'react'
import { Popper, Typography, Box, Avatar, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import '../index.scss'

const MediaPopoverOther = ({ bindType, userInfo, children }) => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()

  const popperRef = useRef(null)
  const avatarMap = {
    Discord: userInfo?.dcAcatar
      ? `https://cdn.discordapp.com/avatars/${userInfo.dcId}/${userInfo.dcAcatar}.png`
      : '',
    X: userInfo?.xAvatar,
    Telegram: userInfo?.tgAvatar,
  }
  const nameMap = {
    Discord: userInfo?.dcName,
    X: userInfo?.xName,
    Telegram: userInfo?.tgName,
  }
  const join = () => {
    switch (bindType) {
      case 'Telegram':
        window.open('https://t.me/nudex_official', '_blank')
        break
      case 'Discord':
        window.open('https://discord.com/invite/dAey4fDwCe', '_blank')
        break
      case 'X':
        window.open('https://x.com/intent/user?screen_name=nudex_official', '_blank')
        break
    }
  }

  const chat = () => {
    switch (bindType) {
      case 'Telegram':
        window.open(`https://t.me/${userInfo.tgName}`, '_blank')
        break
      case 'Discord':
        window.open(`https://discord.com/users/${userInfo.dcId}`, '_blank')
        break
      case 'X':
        window.open(`https://x.com/intent/user?screen_name=${userInfo.xName}`, '_blank')
        break
    }
  }

  const [show, setShow] = useState(false)
  const anchorRef = useRef(null)

  const bound = useMemo(() => {
    if (bindType === 'Discord' && userInfo?.dcId) {
      return true
    } else if (bindType === 'Telegram' && userInfo?.tgId) {
      return true
    } else if (bindType === 'X' && userInfo?.xId) {
      return true
    } else {
      return false
    }
  }, [bindType, userInfo])

  return (
    <div
      style={{ display: bound ? 'flex' : 'none' }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      ref={anchorRef}
    >
      {children}
      <Popper open={bound && show} anchorEl={anchorRef.current}>
        <Box className={`media-popover-box ${isMobile ? 'mobile' : ''}`} ref={popperRef}>
          <Box className="media-popover">
            <Box className="content">
              <Typography variant="subtitle1" sx={{ color: 'gray', fontWeight: 'bold' }}>
                {t('referral:nudex-community')}
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mt={1} mb={2}>
                <Box display="flex" alignItems="center">
                  <Avatar src={'/img/referral/nudex-logo.png'} alt="NuDEX" />
                  <Typography variant="body2" sx={{ ml: 1, fontWeight: 'bold' }}>
                    NuDEX
                  </Typography>
                </Box>
                <Button variant="contained" size="medium" onClick={join}>
                  {t('referral:join-in')}
                </Button>
              </Box>

              <Typography variant="subtitle1" sx={{ color: 'gray', fontWeight: 'bold' }}>
                {t('referral:account')}
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mt={1} mb={2}>
                <Box display="flex" alignItems="center">
                  <Avatar src={avatarMap[bindType]} alt="avatar" />
                  <Typography variant="body2" sx={{ ml: 1, fontWeight: 'bold' }}>
                    {nameMap[bindType]}
                  </Typography>
                </Box>
                <Button variant="outlined" size="medium" onClick={chat}>
                  {t('referral:chat')}
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Popper>
    </div>
  )
}

export default MediaPopoverOther
