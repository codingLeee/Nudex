import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import Button from '@/components/trade/components/button'
import axiosApi from '@/utils/axios'
import VerificationInput from '@/components/basc-components/VerificationInput'
import useCountdownSecond from '@/hooks/useCountdownSecond'
import useToast from '@/hooks/useToast'

const Sms2FADialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { securityInfo, visible, close } = props
  const [code, setCode] = useState('')
  const [lastTime, setLastTime] = useCountdownSecond(0)
  const [loading, setLoading] = useState(false)

  const confirm = async (closeLoading, currentCodes) => {
    setLoading(true)
    if (currentCodes.length !== 6) {
      toast.error(t('security.forget.enterTip'))
      closeLoading()
      setLoading(false)
      return null
    }
    try {
      setLoading(true)
      let url = '/api/v1/oauth2/settings/two_verification'
      const res = await axiosApi.nuvoApi.post(url, {
        sms_code: currentCodes,
        sms_open: 1,
      })
      if (res.code === 200) {
        toast.success(t('toast.success'), { title: t('toast.tips') })
        close()
        setCode('')
        setLastTime(0)
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
      closeLoading()
      setLoading(false)
    }
    closeLoading()
    setLoading(false)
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
        toast.success(t('security.verifyCodeSent'))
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
      title={t('security.open2fa')}
      className="dialog-transfer dialog-cancel-sms"
      onClose={close}
    >
      <div>
        <div className="mb-4 text-[rgba(255,255,255,0.6)]">{t('security.unbindTip')}</div>
        <div className="text-[16px] mb-4">{t('security.sentVerifyCode')}</div>
        <div className="mb-4 text-[rgba(255,255,255,0.6)]">{securityInfo?.mobile}</div>
        <div className="text-[16px] mb-4">{t('security.codeEnterTip')}</div>

        <div className="mb-6">
          <VerificationInput
            value={code}
            onChange={(e) => {
              setCode(e)
              if (e.length === 6) {
                confirm(() => setLoading(false), e)
              }
            }}
          />
        </div>
        <Button
          type="operate"
          onClick={(closeLoading) => {
            setLoading(true)
            confirm(closeLoading, code)
          }}
          txt={t('withdraw.verify')}
          className="x-button com-btn-operate-color confirm-btn"
          needLoading={true}
          externalLoading={loading}
        />
        {lastTime ? (
          <div className="flex items-center justify-center h-[48px] mt-2 text-[rgba(255,255,255,0.4)] font-bold bg-[rgba(255,255,255,0.2)] leading-[1.2] rounded-lg">
            {t('withdraw.sendAgain')} ({lastTime}s)
          </div>
        ) : (
          <div className="button color mt-2" onClick={sendSmsCode}>
            <span> {t('withdraw.sendAgain')}</span>
          </div>
        )}
      </div>
    </Dialog>
  )
}

export default Sms2FADialog
