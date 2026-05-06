import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { CircularProgress, Typography, Box, Stack } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'
import { useTranslation } from 'react-i18next'
import { useAccount } from 'wagmi'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import VerificationInput from '@/components/basc-components/VerificationInput'
import useToast from '@/hooks/useToast'
import { formatAddress } from '@/utils/commonUtil'

const AntiCodeDialog = (props) => {
  const { address } = useAccount()
  const { t } = useTranslation()
  const toast = useToast()
  const { visible, close } = props

  const [secretQrCode, setSecretQrCode] = useState('')
  const [secretCode, setSecretCode] = useState('')
  const [codes, setCodes] = useState('')
  const [loading, setLoading] = useState(false)

  const initSecret = async () => {
    try {
      const res = await axiosApi.nuvoApi.get('/api/v1/oauth2/settings/google_code')

      if (res.code === 200) {
        const { issuer, secret } = res.data
        setSecretCode(secret)
        const QRCodeURL = `otpauth://totp/${issuer} - ${formatAddress(address)}?secret=${secret}`
        // https://www.npmjs.com/package/qrcode#example-1
        setSecretQrCode(QRCodeURL)
      }
    } catch (e) {
      console.log('--error--', e)
    }
  }
  const authCodeVerify = async (currentCodes) => {
    setLoading(true)
    try {
      let url = '/api/v1/oauth2/settings/two_verification'

      const res = await axiosApi.nuvoApi.post(url, {
        gg_open: 1,
        gg_secret: secretCode,
        gg_code: currentCodes,
      })
      if (res.code === 200) {
        setCodes('')
        setSecretCode('')
        close()
        toast.success(t('toast.success'), { title: t('toast.tips') })
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
      setLoading(false)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (visible) {
      initSecret()
    }
  }, [visible])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={t('security.linkAuthApp')}
      className="dialog-transfer auth-dialog"
      onClose={() => {
        close()
        setSecretQrCode('')
      }}
    >
      <div className="flex flex-col gap-4 py-5">
        <div className="information-box">
          <div className="text-[28px] text-[rgba(255,255,255,0.4)] font-bold mb-3">1</div>
          <div className="font-medium mb-2 text-[16px]">{t('security.downloadApp')}</div>
          <div className="text-[rgba(255,255,255,0.6)]  text-[12px]">
            {t('security.installTip')}
          </div>
        </div>
        <div className="information-box">
          <div className="text-[28px] text-[rgba(255,255,255,0.4)] font-bold mb-3">2</div>
          <div className="font-medium mb-2 text-[16px]">{t('security.scanQR')}</div>
          <div className="text-[rgba(255,255,255,0.6)]  text-[12px]">{t('security.useTip')}</div>
        </div>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Box>
            {secretQrCode ? (
              <QRCodeSVG marginSize={4} size={88} id="qrCode" value={secretQrCode} />
            ) : (
              <CircularProgress />
            )}
          </Box>
          <Box
            sx={{
              flex: 1,
              background: '#0d0d0d',
              padding: '8px 20px',
              borderRadius: '30px',
              wordBreak: 'break-all',
              textAlign: 'center',
            }}
          >
            <Typography color="primary" fontSize={16} fontWeight={700}>
              {secretCode || ''}
            </Typography>
          </Box>
        </Stack>
        <div className="information-box">
          <div className="text-[28px] text-[rgba(255,255,255,0.4)] font-bold mb-3">3</div>
          <div className="font-medium mb-2 text-[16px]">{t('security.enterAuthCode')}</div>
          <div className="text-[rgba(255,255,255,0.6)]  text-[12px]">
            {t('security.enterAuthCodeTip')}
          </div>
          <Box sx={{ mt: 1, mb: 4 }}>
            <VerificationInput
              value={codes}
              onChange={(e) => {
                setCodes(e)
                if (e.length === 6) {
                  authCodeVerify(e)
                }
              }}
            />
          </Box>
        </div>
        <LoadingButton
          variant="contained"
          size="large"
          onClick={() => authCodeVerify(codes)}
          loading={loading}
        >
          {t('withdraw.verify')}
        </LoadingButton>
      </div>
    </Dialog>
  )
}

export default AntiCodeDialog
