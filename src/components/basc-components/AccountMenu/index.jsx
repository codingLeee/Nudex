import { MenuItem, Typography } from '@mui/material'
import { useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import bignumber from 'bignumber.js'
import { useTranslation } from 'react-i18next'
import { useAccount } from 'wagmi'

import scss from './index.module.scss'

import NudexMenu from '@/components/basc-components/NudexMenu'
import NudexCopy from '@/components/basc-components/NudexCopy'
import { useUserStore } from '@/models/useUserStore'
import { formatAddress } from '@/utils/commonUtil'
import VipBg from '@/assets/img/header/vip-bg.png'
import Vip1 from '@/assets/img/header/vip-lv-1.png'
import PersonIcon from '@/assets/img/header/person.svg'
import SecurityIcon from '@/assets/img/header/security.svg'
import LogoutIcon from '@/assets/img/header/log-out.svg'
import { useLogout } from '@/hooks/useLogout'

const AccountMenu = () => {
  const userInfo = useUserStore((state) => state.userInfo)
  const { loginEthAddress, email } = userInfo || {}
  const navigate = useNavigate()
  const userAssets = useUserStore((state) => state.userAssets)
  const feeList = useUserStore((state) => state.feeList)
  const { t } = useTranslation()
  const { logout } = useLogout()
  const { address } = useAccount()

  const handleLogout = async () => {
    await logout()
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

  useEffect(() => {
    if (!address) {
      logout()
    }
  }, [address, logout])

  return (
    <div className="mx-0">
      <NudexMenu
        label={loginEthAddress ? formatAddress(loginEthAddress) : ''}
        listDisplay={
          <div>
            <MenuItem>
              <div>
                <div className="text-[20px] font-bold flex items-center gap-2">
                  {formatAddress(loginEthAddress)} <NudexCopy text={loginEthAddress} />
                </div>
                <div className="text-[rgba(255,255,255,0.6)]">{email}</div>
              </div>
            </MenuItem>
            <MenuItem
              onClick={() => {
                navigate('/dashboard/tradingfee')
              }}
            >
              <div className={scss.vip_bg}>
                <img className="z-[1] absolute right-0 top-0 w-[261px] h-full" src={VipBg} alt="" />
                <div className={scss.bg}></div>
                <div className="relative z-[4] overflow-hidden">
                  <div className="mb-4">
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
                    <div className="text-[rgba(255,255,255,0.4)]">
                      Lv.{userAssets?.vipLevel + 1}
                    </div>
                  </div>
                </div>
              </div>
            </MenuItem>
            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/overview')
              }}
            >
              <PersonIcon className="mr-1" />
              <div>{t('accountMenu.myDashboard')}</div>
            </MenuItem>

            <MenuItem
              className="!py-4 !px-6"
              onClick={() => {
                navigate('/dashboard/security')
              }}
            >
              <SecurityIcon className="mr-1" />
              <div>{t('public.security')}</div>
            </MenuItem>
            <MenuItem className="!py-4 !px-6" onClick={handleLogout}>
              <LogoutIcon className="mr-1" />
              <div>{t('accountMenu.logOut')}</div>
            </MenuItem>
          </div>
        }
      />
    </div>
  )
}
export default AccountMenu
