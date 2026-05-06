import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import NudexLoading from '@/components/basc-components/NudexLoading'
import useToast from '@/hooks/useToast'

const EmailDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { visible, close, securityInfo } = props
  const [email, setEmail] = useState()
  const [emailCode, setEmailCode] = useState()
  const [loading, setLoading] = useState(false)

  const changeEmail = async () => {
    try {
      setLoading(true)

      let url = '/api/v1/oauth2/settings/update_email'
      const res = await axiosApi.nuvoApi.post(url, {
        email: email,
        email_code: emailCode,
      })
      if (res.code === 200) {
        toast.success(t('toast.success'), { title: t('toast.tips') })
        close()
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }
    setLoading(false)
  }

  const sendEmail = async () => {
    try {
      let url = '/api/v1/oauth2/settings/send_change_email_code'
      const res = await axiosApi.nuvoApi.post(url, {
        email,
      })
      if (res.code === 200) {
        toast.success(t('withdraw.sendSMSCode'))
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }
  }

  useEffect(() => {
    setEmail(securityInfo?.email)
    setEmailCode()
  }, [securityInfo?.email, visible])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={securityInfo?.email ? t('security.editEmail') : t('security.addEmail')}
      className="dialog-transfer"
      onClose={close}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 ">
          <div className="information-box">
            <div className="title">{t('security.email')}</div>
            <div className="content">
              <input
                className="address-input"
                type="text"
                maxLength={52}
                value={email}
                placeholder={t('security.emailAddress')}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="information-box">
            <div className="title">{t('security.emailCode')}</div>
            <div className="content relative">
              <input
                className="address-input"
                type="number"
                value={emailCode}
                placeholder=""
                onChange={(e) => setEmailCode(e.target.value)}
                onWheel={(e) => e.target.blur()}
              />
              <div className="send-btn" onClick={sendEmail}>
                {t('security.send')}
              </div>
            </div>
          </div>
        </div>
        <Button
          disabled={!email || !emailCode}
          size="large"
          variant="contained"
          onClick={changeEmail}
        >
          {t('trade.confirm')}
        </Button>
      </div>
      <NudexLoading loading={loading} />
    </Dialog>
  )
}
export default EmailDialog
