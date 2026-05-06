import { useEffect, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { LoadingButton } from '@mui/lab'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import VerificationInput from '@/components/basc-components/VerificationInput'
import useCountdownSecond from '@/hooks/useCountdownSecond'
import useToast from '@/hooks/useToast'

const CancelTwoFaDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { visible, close, securityInfo } = props
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')
  const [lastTime, setLastTime] = useCountdownSecond(0)
  const [loading, setLoading] = useState(false)
  // const unbind = (code) => {
  //   securityInfo?.gg_open && unbindGoogle(code)
  //   securityInfo?.sms_open && unbindSms(code)
  // }

  useEffect(() => {
    setCodeError(false)
    setCode('')
  }, [visible])

  const unbindSms = useCallback(
    async (code) => {
      try {
        let url = '/api/v1/oauth2/settings/two_verification'
        const res = await axiosApi.nuvoApi.post(url, {
          sms_code: code,
          sms_open: 0,
        })
        if (res.code === 200) {
          toast.success(t('toast.success'), { title: t('toast.tips') })
          close()
          setCode('')
          setLastTime(0)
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
    },
    [close, setLastTime, t, toast],
  )

  const unbindGoogle = useCallback(
    async (code) => {
      try {
        let url = '/api/v1/oauth2/settings/unbind_google_code'
        const res = await axiosApi.nuvoApi.post(url, {
          code,
        })
        if (res.code === 200) {
          toast.success(t('toast.success'), { title: t('toast.tips') })
          close()
        } else {
          if (res.code === 10013) {
            setCodeError(true)
          } else {
            toast.error(res.msg)
          }
        }
      } catch (e) {
        console.log('--error--', e)
      }
    },
    [close, t, toast],
  )

  const sendSmsCode = useCallback(async () => {
    try {
      let url = '/api/v1/oauth2/settings/send_sms_code'
      // const open_status = status ? 0 : 1
      const res = await axiosApi.nuvoApi.get(url, {
        params: {
          mobile: securityInfo?.mobile,
        },
      })
      if (res.code === 200) {
        setLastTime(res?.data?.last_time)
        toast.success(t('withdraw.sendSMSCode'))
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }
  }, [securityInfo?.mobile, setLastTime, t, toast])

  const confirm = useCallback(
    async (codes) => {
      setLoading(true)
      if (codes.length !== 6) {
        setCodeError(true)
        setLoading(false)
        return
      }
      if (securityInfo?.sms_open) {
        await unbindSms(codes)
      } else if (securityInfo?.gg_open) {
        await unbindGoogle(codes)
      }
      setLoading(false)
    },
    [securityInfo?.sms_open, securityInfo?.gg_open, unbindSms, unbindGoogle],
  )

  useEffect(() => {
    if (visible && securityInfo?.sms_open && lastTime === 0) {
      sendSmsCode()
    }
  }, [lastTime, securityInfo?.sms_open, sendSmsCode, visible])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={securityInfo?.sms_open ? t('security.cancelSms') : t('security.unbindAuth')}
      className="dialog-transfer dialog-cancel-sms"
      onClose={close}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 ">
          <div className="information-box text-[14px]">
            <div className="text-[rgba(255,255,255,0.6)] mt-4 mb-8">{t('security.unbindTip')}</div>
            {securityInfo?.sms_open && (
              <div>
                <div className="text-[rgba(255,255,255,0.6)]">{t('security.sentVerifyCode')}</div>
                <span className="">{securityInfo?.mobile}</span>
              </div>
            )}
            {securityInfo?.sms_open ? (
              <div className="mt-8 text-[rgba(255,255,255,0.6)] mb-3">{t('withdraw.enterSms')}</div>
            ) : (
              <div className="mt-8 text-[16px] font-bold mb-3">{t('security.enterAuthCode')}</div>
            )}

            <div className="content">
              <VerificationInput
                value={code}
                onChange={(e) => {
                  setCodeError(false)
                  setCode(e)
                  if (e.length === 6) {
                    confirm(e)
                  }
                }}
              />
            </div>
            {codeError && (
              <div className="text-[#F44C62] text-[14px] mt-2">{t('withdraw.invalidCode')}</div>
            )}
            <LoadingButton
              fullWidth
              size="large"
              variant="contained"
              onClick={() => {
                setLoading(true)
                confirm(code)
              }}
              loading={loading}
              sx={{
                mt: 3,
              }}
            >
              {t('withdraw.verify')}
            </LoadingButton>
            {securityInfo?.sms_open && (
              <>
                {lastTime ? (
                  <div className="mt-2 flex items-center justify-center h-[48px] text-[rgba(255,255,255,0.4)] font-bold bg-[rgba(255,255,255,0.2)] leading-[1.2] rounded-lg">
                    {t('withdraw.sendAgain')} ({lastTime}s)
                  </div>
                ) : (
                  <div className="button color mt-2" onClick={sendSmsCode}>
                    <span>{t('withdraw.sendAgain')}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Dialog>
  )
}

export default CancelTwoFaDialog
