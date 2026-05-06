import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import bignumber from 'bignumber.js'
import { useTranslation } from 'react-i18next'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
  Button,
  Typography,
  Box,
  Drawer,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material'

import scss from './index.module.scss'

import CloseMenu from '@/assets/img/CloseMenu.svg'
import NudexCopy from '@/components/basc-components/NudexCopy'
import { useUserStore } from '@/models/useUserStore'
import { formatAddress } from '@/utils/commonUtil'
import VipBg from '@/assets/img/header/vip-bg.png'
import Vip1 from '@/assets/img/header/vip-lv-1.png'
import LogoutIcon from '@/assets/img/header/log-out.svg'
import TokenizeIcon from '@/assets/img/header/ic_tokenize.svg'
import DownloadIcon from '@/assets/img/header/download.svg'
import UploadIcon from '@/assets/img/header/upload.svg'
import OrderIcon from '@/assets/img/header/list_alt.svg'
import { useLogout } from '@/hooks/useLogout'
import formatPrecisionUI from '@/utils/formatPrecisionUI'

const AccountMenu = () => {
  const userInfo = useUserStore((state) => state.userInfo)
  const { loginEthAddress, email } = userInfo || {}
  const navigate = useNavigate()
  const userAssets = useUserStore((state) => state.userAssets)
  const feeList = useUserStore((state) => state.feeList)
  const { t } = useTranslation()
  const { logout } = useLogout()
  const navListMenus = useMemo(() => {
    return [
      {
        name: t('public.depositCryptoTokens'),
        link: '/dashboard/deposit',
        icon: <DownloadIcon />,
      },
      {
        name: t('public.depositInscription'),
        link: '/dashboard/deposit/?tokenType=INSCRIPTION',
        icon: <TokenizeIcon />,
      },

      {
        name: t('public.withdraw'),
        link: '/dashboard/withdraw',
        icon: <UploadIcon />,
      },
      {
        name: t('public.order'),
        link: '/dashboard/orders',
        icon: <OrderIcon />,
      },
    ]
  }, [t])

  const handleLogout = async () => {
    await logout()
    onshowMenu()
  }

  const levelInfo = useMemo(() => {
    const cur = feeList[userAssets?.vipLevel - 1]
    return cur || { makerRatio: 0, takerRatio: 0, maxVolume: 0, minVolume: 0 }
  }, [feeList, userAssets?.vipLevel])

  const width = useMemo(() => {
    const n = new bignumber(userAssets?.tradingVolume)
      .div(levelInfo.maxVolume)
      .times(100)
      .toFixed(3)
    return n
  }, [levelInfo.maxVolume, userAssets?.tradingVolume])
  const [showOrCloseMenu, setShowOrCloseMenu] = useState(false)
  const onshowMenu = () => {
    setShowOrCloseMenu(!showOrCloseMenu)
  }
  const openAccount = () => {
    setShowOrCloseMenu(true)
  }
  return (
    <div className="mx-0">
      <Button
        variant="outlined"
        endIcon={<ExpandMoreIcon />}
        color="secondary"
        onClick={openAccount}
        className="enable-deposite-btn"
      >
        {loginEthAddress ? formatAddress(loginEthAddress) : ''}
      </Button>
      <Drawer
        open={showOrCloseMenu}
        onClose={onshowMenu}
        anchor={'right'}
        PaperProps={{
          sx: { background: '#141414' },
        }}
      >
        <Box className={scss.menuBox}>
          <div className={scss.closeBox}>
            <CloseMenu className={scss.close} onClick={() => setShowOrCloseMenu(false)}></CloseMenu>
          </div>
          <MenuItem sx={{ height: 47 }}>
            <div className={scss.accountRow}>
              {formatAddress(loginEthAddress)} <NudexCopy text={loginEthAddress} />
            </div>
            <div className="text-[rgba(255,255,255,0.6)]">{email}</div>
          </MenuItem>

          <MenuItem
            onClick={() => {
              navigate('/dashboard/tradingfee')
              onshowMenu()
            }}
          >
            <div className={scss.vip_bg}>
              <img className="z-[1] absolute right-0 top-0 w-[261px] h-full" src={VipBg} alt="" />
              <div className={scss.bg}></div>
              <div className="relative z-[4] overflow-hidden">
                <div className="mt-4 mb-4">
                  <div className="flex justify-start items-center gap-4 w-[160px]">
                    <img className="w-[48px] h-auto" src={Vip1} alt="" />
                    <div>
                      <Typography fontSize={16} fontWeight={600} color="primary" sx={{ mb: 1 }}>
                        {feeList[Number(userAssets?.vipLevel) - 1]?.levelName || '- -'}
                      </Typography>
                      <div className="text-[12px] font-bold break-words w-[160px] text-wrap">
                        {t('accountMenu.bannerText')}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 justify-between items-center text-[14px]">
                  <div>Lv.{userAssets?.vipLevel}</div>
                  <div className="w-full h-2 bg-[#7C7B6B] rounded-3xl relative">
                    <div
                      className="absolute top-0 left-0 rounded-3xl h-4 ov-linear-bar"
                      style={{ width: `${width}%` }}
                    ></div>
                  </div>
                  <div className="text-[rgba(255,255,255,0.4)]">Lv.{userAssets?.vipLevel + 1}</div>
                </div>
              </div>
            </div>
          </MenuItem>
          <Accordion
            disableGutters
            square
            sx={{
              backgroundImage: 'none',
              boxShadow: 'none',
              backgroundColor: 'transparent',
              mt: 2,
            }}
            className="accordion"
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content">
              <Typography component="span" fontSize={16}>
                {t('public.assets')}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <MenuItem
                onClick={() => {
                  navigate('/dashboard/overview')
                  onshowMenu()
                }}
                sx={{
                  flexDirection: 'column',
                  paddingLeft: 2,
                }}
              >
                <Typography
                  fontSize={12}
                  fontWeight={500}
                  color="rgba(144, 144, 144, 1)"
                  className={scss.totalAsset}
                >
                  {t('public.totalAssets')}
                </Typography>
                <Typography
                  fontSize={28}
                  fontWeight={600}
                  color="primary"
                  sx={{ textAlign: 'left', width: '100%' }}
                >
                  ${formatPrecisionUI(userAssets.totalAsset, 0)}
                </Typography>
              </MenuItem>
              {navListMenus.map((item, i) => (
                <MenuItem
                  key={i}
                  className="!py-4"
                  sx={{
                    paddingLeft: 2,
                  }}
                  onClick={() => {
                    navigate(item.link)
                    onshowMenu()
                  }}
                >
                  <Box
                    sx={{
                      marginRight: 0.5,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <div>{item.name}</div>
                </MenuItem>
              ))}
              <MenuItem
                className="!py-4"
                onClick={() => {
                  navigate('/trade/')
                  onshowMenu()
                }}
              >
                <Button variant="contained" fullWidth>
                  {t('public.tradeToken')}
                </Button>
              </MenuItem>
            </AccordionDetails>
          </Accordion>
          <MenuItem
            className="!py-4"
            onClick={() => {
              navigate('/dashboard/overview')
              onshowMenu()
            }}
          >
            <div>{t('accountMenu.myDashboard')}</div>
          </MenuItem>

          <MenuItem
            className="!py-4"
            onClick={() => {
              navigate('/dashboard/security')
              onshowMenu()
            }}
          >
            <div>{t('public.security')}</div>
          </MenuItem>
          <Button
            className={scss.logout}
            onClick={handleLogout}
            variant="outlined"
            size="large"
            color="secondary"
            startIcon={<LogoutIcon />}
            sx={{ mt: 2 }}
          >
            {t('accountMenu.logOut')}
          </Button>
        </Box>
      </Drawer>
    </div>
  )
}
export default AccountMenu
