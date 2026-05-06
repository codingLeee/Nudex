import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Typography, Stack, Button } from '@mui/material'

import SmsDialog from './smsDialog.jsx'
import GoogleDialog from './googleDialog.jsx'
import Open2faDialog from './open2faDialog.jsx'
import SuccessDialog from './successDialog.jsx'

import Dialog from '@/components/public/dialog'
import { useUserStore } from '@/models/useUserStore'
import NudexLoading from '@/components/basc-components/NudexLoading'
import useSignToken from '@/hooks/useSignToken'
import { nuvo } from '@/utils/nuvo'
import { fetchAuthorizedStatus } from '@/apis/indexer/authorize'

const CustomItem = ({ leftName, rightValue, rightColor }) => {
  return (
    <>
      <Stack
        direction={'row'}
        justifyContent={'space-between'}
        alignItems={'center'}
        spacing={2}
        sx={{ width: '100%' }}
      >
        <Typography
          color="rgba(255, 255, 255, 0.6)"
          fontSize={14}
          sx={{
            whiteSpace: 'nowrap',
          }}
        >
          {leftName}
        </Typography>
        <Stack
          alignItems={'center'}
          direction={'row'}
          spacing={1}
          sx={{
            maxWidth: 400,
            whiteSpace: 'wrap',
            wordBreak: 'break-all',
          }}
        >
          {rightValue.map((t, i) => (
            <Typography key={i} fontSize={14} fontWeight={400} color={rightColor}>
              {t}
            </Typography>
          ))}
        </Stack>
      </Stack>
    </>
  )
}

const ConfirmDialog = (props) => {
  const { t } = useTranslation()
  const { visible, close, confirmData, netWorkFee, recievedTokenAmount } = props
  const securityInfo = useUserStore((state) => state.securityInfo)
  const dexAssets = useUserStore((state) => state.dexAssets)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const { signToken } = useSignToken()
  const [open2FaDialog, setOpen2faDialog] = useState(false)
  const [smsDialogVisible, setSmsDialogVisible] = useState(false)
  const [googleDialogVisible, setGoogleDialogVisible] = useState(false)
  const [successDialogVisible, setSuccessDialogVisible] = useState(false)
  const [loading, setLoading] = useState(false)

  const checkStatus = async (hash) => {
    const res = await fetchAuthorizedStatus({
      hash,
    })
    if (res.status === 'success') {
      return true
    } else if (res.status === 'pending') {
      // 使用 Promise 来正确处理异步递归
      return new Promise((resolve) => {
        setTimeout(async () => {
          const result = await checkStatus(hash)
          resolve(result)
        }, 5000)
      })
    } else {
      return false
    }
  }

  const verifyOpen = async () => {
    if (!securityInfo.gg_open && !securityInfo.sms_open) {
      setOpen2faDialog(true)
      return
    }

    const ticker = confirmData.networks.find(
      (item) => item.chainId === confirmData.network,
    )?.tokenSymbol
    const asset = dexAssets.find((item) => item.tokenOriginal === ticker)
    if (+asset.withdrawAuthorizedAmount < +confirmData.amount) {
      setLoading(true)
      const hash = await signToken(
        ticker,
        nuvo.sub(confirmData.amount, asset.withdrawAuthorizedAmount),
        'withdraw',
      )
      if (!hash) {
        setLoading(false)
        return
      } else {
        const isSuccess = await checkStatus(hash)
        setLoading(false)
        if (!isSuccess) return
      }
    }

    close()
    if (securityInfo.gg_open) {
      setGoogleDialogVisible(true)
    } else if (securityInfo.sms_open) {
      setSmsDialogVisible(true)
    }
  }

  const setSuccess = () => {
    setSuccessDialogVisible(true)
  }
  const successRefresh = () => {
    setGoogleDialogVisible(false)
    setSmsDialogVisible(false)
    setOpen2faDialog(false)
    setSuccessDialogVisible(false)
    initDexAssets()
  }

  const formatName = (tokenName) => {
    return tokenName?.length > 8 ? tokenName?.slice(0, 8) + '...' : tokenName
  }

  return (
    <>
      <Dialog show={visible} maskBlur={true} title={t('withdraw.confirmWithdraw')} onClose={close}>
        <Stack direction={'column'} alignItems={'center'} spacing={3}>
          {confirmData && confirmData.tokenType === 'TOKEN' ? (
            <Typography>{t('withdraw.cryptoDialogTip')}</Typography>
          ) : (
            <Typography>{t('withdraw.inscriptionDialogTip')}</Typography>
          )}
          {confirmData && (
            <Stack
              direction={'column'}
              alignItems={'start'}
              spacing={1}
              sx={{
                padding: 2,
                marginBottom: 2.5,
                borderRadius: 1,
                background: '#404040',
                width: '100%',
              }}
            >
              <CustomItem
                leftName={t('withdraw.receiveAddress')}
                rightValue={[confirmData.toAddress || '']}
              />
              <CustomItem
                leftName={t('public.network')}
                rightValue={[confirmData.chainName || '']}
              />
              <CustomItem
                leftName={t('withdraw.withdrawAmount')}
                rightColor="#ffce4b"
                rightValue={[confirmData.amount, formatName(confirmData.selectedWithdrawToken)]}
              />
              <CustomItem
                leftName={t('withdraw.networkFee')}
                rightColor="#ffce4b"
                rightValue={[netWorkFee, formatName(confirmData.selectedWithdrawToken)]}
              />
              <CustomItem
                leftName={t('withdraw.amountRecieved')}
                rightColor="#ffce4b"
                rightValue={[recievedTokenAmount, formatName(confirmData.selectedWithdrawToken)]}
              />
            </Stack>
          )}
          <Typography color="rgba(255,255,255,0.6)" text={12}>
            {t('withdraw.ensureDialogTip')}
          </Typography>
          <Button variant="contained" fullWidth size="large" onClick={verifyOpen}>
            {t('trade.confirm')}
          </Button>
        </Stack>
        <NudexLoading loading={loading} />
      </Dialog>

      <Open2faDialog
        visible={open2FaDialog}
        close={() => {
          setOpen2faDialog(false)
        }}
      />
      <SmsDialog
        confirmData={confirmData}
        setSuccess={setSuccess}
        visible={smsDialogVisible}
        close={() => {
          setSmsDialogVisible(false)
        }}
      />
      <GoogleDialog
        confirmData={confirmData}
        setSuccess={setSuccess}
        visible={googleDialogVisible}
        close={() => {
          setGoogleDialogVisible(false)
        }}
      />
      <SuccessDialog
        confirmData={confirmData}
        visible={successDialogVisible}
        close={() => {
          successRefresh()
        }}
      />
    </>
  )
}

export default ConfirmDialog
