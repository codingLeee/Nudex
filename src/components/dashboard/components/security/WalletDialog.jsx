import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import { encrypt } from '@/utils/encrypt'
import { commonUtil } from '@/utils/commonUtil'
import NudexLoading from '@/components/basc-components/NudexLoading'
import useToast from '@/hooks/useToast'

const WalletDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { securityInfo, visible, close, openForget } = props

  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [newPasswordEnable, setNewPasswordEnable] = useState(true)
  const [confirmPasswordEnable, setConfirmPasswordEnable] = useState(true)

  const [haveOldPassWord, setHaveCurrentPassWord] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setHaveCurrentPassWord(securityInfo?.has_wallet_pwd)
  }, [securityInfo])

  const clearForm = () => {
    setOldPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const confirmChangePassword = async () => {
    if (!newPasswordEnable) {
      toast.error(t('security.secureTip'))
      return null
    }
    if (!confirmPasswordEnable) {
      toast.error(t('security.consistentPassword'))
      return null
    }
    try {
      setLoading(true)
      const text = JSON.stringify({
        old_pwd: oldPassword,
        new_pwd: newPassword,
      })
      const res = await axiosApi.nuvoApi.post(
        '/api/v1/oauth2/settings/set_wallet_pwd',
        encrypt(text),
        {
          headers: {
            'Content-Type': 'text/plain',
          },
        },
      )
      if (res.code === 200) {
        toast.success(t('toast.success'), { title: t('toast.tips') })
        close()
        clearForm()
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }
    setLoading(false)
  }

  const open = () => {
    if (securityInfo?.gg_open || securityInfo?.sms_open) {
      openForget()
    } else {
      toast.error(t('security.open2fa'))
    }
  }

  useEffect(() => {
    clearForm()
  }, [visible])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={`${haveOldPassWord ? t('security.changePassword') : t('security.addPassword')}`}
      className="dialog-transfer"
      onClose={close}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 ">
          {haveOldPassWord && (
            <div className="information-box">
              <div className="title">{t('security.currentPassword')}</div>
              <div className="content">
                <input
                  className="address-input"
                  type="password"
                  maxLength={52}
                  value={oldPassword}
                  placeholder={t('security.currentPassword')}
                  onChange={(e) => setOldPassword(e.target.value)}
                />
              </div>
              {/*<div className="text-[#F44C62] text-[14px] pt-2">*/}
              {/*  {t('8-32 characters, at least 1 uppercase, 1 number')}*/}
              {/*</div>*/}
            </div>
          )}

          <div className="information-box">
            <div className="title">{t('security.newPassword')}</div>
            <div className="content">
              <input
                className="address-input"
                type="password"
                maxLength={52}
                value={newPassword}
                placeholder={t('security.newPassword')}
                onChange={(e) => setNewPassword(e.target.value)}
                onBlur={(e) => {
                  setNewPasswordEnable(commonUtil.checkPasswordEnable(e.target.value))
                }}
              />
            </div>
            {!newPasswordEnable && (
              <div className="text-[#F44C62] text-[14px] pt-2">{t('security.limitPassword')}</div>
            )}
          </div>
          <div className="information-box">
            <div className="title">{t('security.confirmPassword')}</div>
            <div className="content">
              <input
                className="address-input"
                type="password"
                value={confirmPassword}
                placeholder={t('security.confirmPassword')}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={(e) => {
                  setConfirmPasswordEnable(e.target.value === newPassword)
                }}
              />
            </div>
            {!confirmPasswordEnable && (
              <div className="text-[#F44C62] text-[14px] pt-2">
                {t('security.consistentPassword')}
              </div>
            )}
          </div>
        </div>
        {haveOldPassWord && (
          <div className="forget-button cursor-pointer" onClick={open}>
            {t('security.forgetPassword')}
          </div>
        )}
        <Button variant="contained" size="large" onClick={confirmChangePassword}>
          {t('trade.confirm')}
        </Button>
      </div>
      <NudexLoading loading={loading} />
    </Dialog>
  )
}
export default WalletDialog
