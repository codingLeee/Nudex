import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import { nuvo } from '@/utils/nuvo'
import axiosApi from '@/utils/axios'
import Button from '@/components/trade/components/button'
import useCountdownSecond from '@/hooks/useCountdownSecond'
import NudexLoading from '@/components/basc-components/NudexLoading'
import VerificationInput from '@/components/basc-components/VerificationInput'
import { useUserStore } from '@/models/useUserStore'
import { withdraw } from '@/apis'
import useToast from '@/hooks/useToast'

const SmsDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { visible, close, confirmData, setSuccess } = props
  const securityInfo = useUserStore((state) => state.securityInfo)
  const [lastTime, setLastTime] = useCountdownSecond(0)
  const [codeError, setCodeError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [codes, setCodes] = useState('')
  const [sms_open] = useState(true)

  useEffect(() => {
    setCodeError(false)
  }, [visible])
  useEffect(() => {
    if (visible && sms_open && lastTime === 0) {
      sendSmsCode()
    }
  }, [visible])
  const verifyForm = async (closeLoading, currentCodes) => {
    setLoading(true)
    if (currentCodes.length < 6) {
      setCodeError(true)
      closeLoading()
      setLoading(false)
      return
    }
    setCodeError(false)
    const isSuccess = await withdraw({
      coinType: confirmData.coinType, // BTC ERC20
      //dodo ：ensure inscription 18 decimals
      amount: nuvo.parseUnits(confirmData.amount, confirmData.tokenDecimal), // 数量
      tokenSymbol: confirmData.selectedWithdrawSymbol,
      tokenType: confirmData.tokenType,
      '2FACode': currentCodes,
      chainId: confirmData.network, //非必填
      receiveAddress: confirmData.toAddress, //to address
    }).catch((e) => {
      toast.error(e.msg)
      closeLoading()
      setLoading(false)
    })

    if (isSuccess) {
      setSuccess()
    }
    setLoading(false)
    closeLoading()
  }

  const sendSmsCode = async () => {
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
  }

  return (
    <Dialog show={visible} maskBlur={true} className="dialog-transfer dialog-sms" onClose={close}>
      <div className="flex flex-col gap-6">
        <div className="flex justify-center w-full">
          <img className="w-[48px]" src="/img/dashboard/sms.svg" alt="" />
        </div>
        <div className="text-[24px]">{t('withdraw.smsVerify')}</div>
        <div className="flex flex-col gap-3 ">
          <div className="information-box">
            <div className="title">{t('withdraw.sentSms')}</div>
            <div className="">{securityInfo?.mobile}</div>
          </div>
          <div className="information-box">
            <div className="title">{t('withdraw.enterSms')}</div>
            <div className="flex flex-col">
              <VerificationInput
                value={codes}
                onChange={(e) => {
                  setCodes(e)
                  if (e.length === 6) {
                    verifyForm(() => setLoading(false), e)
                  }
                }}
              />
              {codeError && (
                <div className="text-[#F44C62] text-[14px] mb-4">{t('withdraw.invalidCode')}</div>
              )}
            </div>
          </div>
        </div>
        <Button
          type="operate"
          onClick={(closeLoading) => {
            setLoading(true)
            verifyForm(closeLoading, codes)
          }}
          txt={t('withdraw.verify')}
          className="x-button com-btn-operate-color confirm-btn"
          needLoading={true}
          externalLoading={loading}
        />
        {sms_open && (
          <>
            {lastTime ? (
              <div className="flex items-center justify-center h-[48px] text-[rgba(255,255,255,0.4)] font-bold bg-[rgba(255,255,255,0.2)] leading-[1.2] rounded-lg">
                {t('withdraw.sendAgain')} ({lastTime}s)
              </div>
            ) : (
              <div className="button color " onClick={sendSmsCode}>
                <span>{t('withdraw.sendAgain')}</span>
              </div>
            )}
          </>
        )}
      </div>
      <NudexLoading loading={loading} />
    </Dialog>
  )
}

export default SmsDialog
