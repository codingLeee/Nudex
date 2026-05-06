import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LoadingButton } from '@mui/lab'

import Dialog from '@/components/public/dialog'
import VerificationInput from '@/components/basc-components/VerificationInput'
import { nuvo } from '@/utils/nuvo'
import { withdraw } from '@/apis'
import useToast from '@/hooks/useToast'

const GoogleDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { visible, close, confirmData, setSuccess } = props
  const [codeError, setCodeError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [codes, setCodes] = useState('')

  useEffect(() => {
    setCodeError(false)
  }, [visible])

  const verifyForm = async (currentCodes) => {
    setLoading(true)
    if (currentCodes.length < 6) {
      // console.log('sms', currentCodes)
      setLoading(false)
      setCodeError(true)
      return
    }
    setLoading(true)
    setCodeError(false)
    const { id } = await withdraw({
      //todo withdraw
      coinType: confirmData.coinType,
      amount: nuvo.parseUnits(confirmData.amount, confirmData.tokenDecimal), // 数量
      tokenSymbol: `NUDEX_${confirmData.selectedWithdrawSymbol}_${confirmData.tokenDecimal}`,
      tokenType: confirmData.tokenType,
      '2FACode': currentCodes,
      chainId: confirmData.network, //非必填
      receiveAddress: confirmData.toAddress, //to address
    }).catch((e) => {
      // TODO: 全局统一处理错误信息
      toast.error(e.code == '4208' ? t('error:4208') : e.msg)
      setLoading(false)
    })
    if (id) {
      close()
      setSuccess()
    }
    setLoading(false)
  }

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-transfer" onClose={close}>
      <div className="flex flex-col gap-6">
        <div className="flex justify-center w-full">
          <img className="w-[80px]" src="/img/dashboard/google.svg" alt="" />
        </div>
        <div className="text-[24px]">{t('withdraw.googleAuthenticator')}</div>
        <div className="flex flex-col gap-3 ">
          <div className="information-box">
            <div className="content">
              <VerificationInput
                value={codes}
                onChange={(e) => {
                  setCodes(e)
                  if (e.length === 6) {
                    verifyForm(e)
                  }
                }}
              />
            </div>
          </div>
          {codeError && (
            <div className="text-[#F44C62] text-[14px] mb-4">{t('withdraw.invalidCode')}</div>
          )}
        </div>
        <LoadingButton
          loading={loading}
          disabled={!codes}
          variant="contained"
          fullWidth
          size="large"
          onClick={() => verifyForm(codes)}
        >
          {t('withdraw.verify')}
        </LoadingButton>
      </div>
    </Dialog>
  )
}

export default GoogleDialog
