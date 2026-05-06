import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import useToast from '@/hooks/useToast'

const AntiCodeDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { securityInfo, visible, close } = props
  const [antiCode, setAntiCode] = useState('')
  const [antiEnable, setAntiEnable] = useState(true)
  const [loading, setLoading] = useState(false)
  const sendAntiCode = async () => {
    if (!antiEnable) {
      toast.error(t('security.anticodeRules'), { duration: 10000 })
      return null
    }
    try {
      setLoading(true)
      const res = await axiosApi.nuvoApi.post('/api/v1/oauth2/settings/set_anti_code', {
        code: antiCode,
      })
      if (res.code === 200) {
        toast.success(t('toast.success'))
        close()
      } else {
        toast.error(res.msg, { duration: 10000 })
      }
    } catch (e) {
      console.log('--error--', e)
    }
    setLoading(false)
  }

  useEffect(() => {
    setAntiCode(securityInfo?.anti_code || '')
  }, [securityInfo])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={securityInfo?.anti_code ? t('security.editAntiCode') : t('security.addAntiCode')}
      className="dialog-transfer"
      onClose={close}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 ">
          <div className="information-box">
            <div className="title">{t('security.antiCode')}</div>
            <div className="content">
              <input
                className="address-input"
                type="text"
                maxLength={52}
                value={antiCode}
                placeholder={t('security.codePlaceholder')}
                onChange={(e) => {
                  setAntiCode(e.target.value)
                  setAntiEnable(e.target.value.length >= 4 && e.target.value.length <= 20)
                }}
              />
            </div>
            <Typography color={antiEnable ? 'textSecondary' : 'error'} sx={{ mt: 1 }}>
              {t('security.anticodeRules')}
            </Typography>
          </div>
        </div>
        <LoadingButton
          loading={loading}
          disabled={!antiEnable || !antiCode}
          variant="contained"
          size="large"
          onClick={sendAntiCode}
        >
          {t('trade.confirm')}
        </LoadingButton>
      </div>
    </Dialog>
  )
}

export default AntiCodeDialog
