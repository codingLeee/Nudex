import { useState, useRef, useMemo } from 'react'
import { Popper, Typography, Box, Avatar, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import UnbindDialog from '../dialog/UnbindDialog.jsx'
import BindDialog from '../dialog/BindDialog.jsx'

import LogoX from '@/assets/img/referral/LogoX.svg'
import LogoTelegram from '@/assets/img/referral/LogoTelegram.svg'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import LogoDiscord from '@/assets/img/referral/LogoDiscord.svg'
import '../index.scss'
import useUserStore from '@/models/useUserStore'

const MediaPopover = ({ bindType }) => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()

  const referralInfo = useUserStore((state) => state.referralInfo)
  const [bindDialogVisible, setBindDialogVisible] = useState(false)
  const [unbindDialogVisible, setUnbindDialogVisible] = useState(false)
  const popperRef = useRef(null)
  const avatarMap = {
    Discord: referralInfo?.dcAcatar
      ? `https://cdn.discordapp.com/avatars/${referralInfo.dcId}/${referralInfo.dcAcatar}.png`
      : '',
    X: referralInfo?.xAvatar,
    Telegram: referralInfo?.tgAvatar,
  }
  const nameMap = {
    Discord: referralInfo?.dcName,
    X: referralInfo?.xName,
    Telegram: referralInfo?.tgName,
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

  const [show, setShow] = useState(false)
  const anchorRef = useRef(null)

  const bound = useMemo(() => {
    if (bindType === 'Discord' && referralInfo?.dcId) {
      return true
    } else if (bindType === 'Telegram' && referralInfo?.tgId) {
      return true
    } else if (bindType === 'X' && referralInfo?.xId) {
      return true
    } else {
      return false
    }
  }, [bindType, referralInfo])

  const bindAccount = () => {
    if (!bound) {
      setBindDialogVisible(true)
    }
  }

  return (
    <div
      style={{ display: 'flex' }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      ref={anchorRef}
    >
      {bindType === 'Telegram' && (
        <LogoTelegram className={bound ? 'bind' : 'unbind'} onClick={bindAccount} />
      )}
      {bindType === 'Discord' && (
        <LogoDiscord className={bound ? 'bind' : 'unbind'} onClick={bindAccount} />
      )}
      {bindType === 'X' && <LogoX className={bound ? 'bind' : 'unbind'} onClick={bindAccount} />}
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
                {t('referral:my-account')}
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mt={1} mb={2}>
                <Box display="flex" alignItems="center">
                  <Avatar src={avatarMap[bindType]} alt="avatar" />
                  <Typography variant="body2" sx={{ ml: 1, fontWeight: 'bold' }}>
                    {nameMap[bindType]}
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  size="medium"
                  onClick={() => {
                    setUnbindDialogVisible(true)
                  }}
                >
                  {t('referral:unbind')}
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Popper>
      <UnbindDialog
        visible={unbindDialogVisible}
        close={() => {
          setUnbindDialogVisible(false)
        }}
        bindType={bindType}
      />
      <BindDialog
        visible={bindDialogVisible}
        close={() => {
          setBindDialogVisible(false)
        }}
        bindType={bindType}
      />
    </div>
  )
}

export default MediaPopover
