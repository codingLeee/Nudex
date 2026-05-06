import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import VerificationInput from '@/components/basc-components/VerificationInput'
import { encrypt } from '@/utils/encrypt'
import useCountdownSecond from '@/hooks/useCountdownSecond'
import { commonUtil } from '@/utils/commonUtil'
import useToast from '@/hooks/useToast'

const ForgetPasswordDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { securityInfo, visible, close } = props
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [lastTime, setLastTime] = useCountdownSecond(0)
  const [newPasswordEnable, setNewPasswordEnable] = useState(true)
  const [confirmPasswordEnable, setConfirmPasswordEnable] = useState(true)
  const [codeError, setCodeError] = useState(false)

  useEffect(() => {
    setCodeError(false)
    setNewPasswordEnable(true)
    setConfirmPasswordEnable(true)
    clearForm()
  }, [visible])

  const clearForm = () => {
    setCode('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const confirmChangePassword = async () => {
    if (code.length !== 6) {
      toast.error(t('security.forget.enterTip'))
      return null
    }
    if (!newPasswordEnable || !newPassword) {
      toast.error(t('security.secureTip'))
      return null
    }
    if (!confirmPasswordEnable || !confirmPassword) {
      toast.error(t('security.consistentPassword'))
      return null
    }
    try {
      const text = JSON.stringify({
        code,
        password: confirmPassword,
      })
      const res = await axiosApi.nuvoApi.post(
        '/api/v1/oauth2/settings/reset_wallet_pwd',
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
      } else {
        if (res.code === 10066) {
          setCodeError(true)
        } else {
          toast.error(res.msg)
        }
      }
    } catch (e) {
      console.log('--error--', e)
    }
    clearForm()
  }

  const sendSmsCode = async () => {
    try {
      let url = '/api/v1/oauth2/settings/send_sms_code'
      const res = await axiosApi.nuvoApi.get(url, {
        params: {
          mobile: securityInfo?.mobile,
        },
      })
      if (res.code === 200) {
        setLastTime(res?.data?.last_time)
        toast.success(t('security.verifyCodeSent'), { title: t('toast.tips') })
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }
  }

  useEffect(() => {
    if (visible && lastTime === 0) {
      sendSmsCode()
    }
  }, [visible])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={t('security.forgetPassword')}
      className="dialog-transfer"
      onClose={close}
    >
      <div>
        {/*<div>Already sent the verification code to</div>*/}
        {/*<div>{securityInfo?.mobile}</div>*/}
        {/*<div>Enter verification code</div>*/}
        {/*<div>Your six digit code can be found in your authentication app</div>*/}
        {securityInfo?.gg_open && (
          <>
            <div className="text-[16px] mb-4">{t('security.enterAuthCode')}</div>
            <div className="mb-4 text-[rgba(255,255,255,0.6)]">{t('security.forget.codeTip')}</div>

            <div className="mb-8">
              <VerificationInput
                value={code}
                onChange={(d) => {
                  setCode(d)
                  setCodeError(false)
                }}
              />
            </div>
            {codeError && (
              <div className="text-[#F44C62] text-[14px]">{t('security.phoneError')}</div>
            )}
          </>
        )}
        {securityInfo?.sms_open && (
          <>
            <div className="mt-[32px] text-[14px] mb-4 text-[rgba(255,255,255,0.6)]">
              {t('withdraw.sentSms')}{' '}
            </div>
            <div className="mb-5 text-[16px]">{securityInfo.mobile}</div>
            <div className="flex justify-between items-center text-[14px] mb-4 text-[rgba(255,255,255,0.6)]">
              <div>{t('withdraw.enterSms')}</div>
              <div className="send-btn-forget-password" onClick={sendSmsCode}>
                {lastTime > 0 ? lastTime + 's' : t('security.send')}
              </div>
            </div>
            <div className="mb-6">
              <VerificationInput
                value={code}
                onChange={(d) => {
                  setCode(d)
                  setCodeError(false)
                }}
              />
            </div>
            {codeError && (
              <div className="text-[#F44C62] text-[14px]">{t('security.phoneError')}</div>
            )}
          </>
        )}

        <div className="mt-8">
          <div className="information-box">
            <div className="title">{t('security.newPassword')}</div>
            <div className="content">
              <input
                className="address-input"
                type="password"
                maxLength={52}
                onBlur={(e) => {
                  setNewPasswordEnable(commonUtil.checkPasswordEnable(e.target.value))
                }}
                value={newPassword}
                placeholder={t('security.limitPassword')}
                onChange={(e) => setNewPassword(e.target.value)}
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
                onBlur={(e) => {
                  setConfirmPasswordEnable(e.target.value === newPassword)
                }}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            {!confirmPasswordEnable && (
              <div className="text-[#F44C62] text-[14px] pt-2">
                {t('security.consistentPassword')}
              </div>
            )}
          </div>
        </div>
        <div className="operation-btn mt-6" onClick={confirmChangePassword}>
          {t('trade.confirm')}
        </div>
      </div>
    </Dialog>
  )
}

export default ForgetPasswordDialog
