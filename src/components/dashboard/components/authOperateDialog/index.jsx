import { Tooltip, Button, Typography, Box, Stack } from '@mui/material'
import React, { useState, useMemo, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { AuthType, AuthStatus } from './enum'

import Dialog from '@/components/public/dialog'
import TokenLogo from '@/components/public/tokenLogo'
import { nuvo } from '@/utils/nuvo'
import { parseToken } from '@/utils/pair'
import useAuthAmount from '@/hooks/useAuthAmount'
import useSignToken from '@/hooks/useSignToken'
import { fetchAuthorizedStatus } from '@/apis'
import { useAuthPendingStore } from '@/models/useAuthPendingStore'
import Icon from '@/components/public/icon'
import './style.scss'
import GridInput from '@/components/trade/components/grid/GridInput'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

let interval

export default function AuthOperateDialog({
  show,
  onClose,
  onOpen,
  tokenOriginal = baseTokenOriginal,
  authType = AuthType.ENABLED,
  onSuccess,
}) {
  const { t } = useTranslation()
  const { signToken, unsignToken } = useSignToken()
  const { authorizeToken, refetch } = useAuthAmount(tokenOriginal)
  const [input, setInput] = useState('')
  const token = parseToken(tokenOriginal)
  const tokenSymbol = token.symbol
  const [showStatuDialog, setShowStatuDialog] = useState(false)
  const authPending = useAuthPendingStore((state) => state.authPending)
  const setAuthPending = useAuthPendingStore((state) => state.setAuthPending)
  const [statusType, setStatusType] = useState(AuthStatus.FAIL)
  const isFirstAuth = useMemo(() => {
    return authorizeToken == 0
  }, [authorizeToken])
  const formatAuthAmount = useMemo(() => {
    return nuvo.formatUnits(authorizeToken, 0)
  }, [authorizeToken])

  const isVerifiFailed = useMemo(() => {
    return input === '0' || !input
  }, [input])

  const confirmAuthorize = async () => {
    onClose()
    const ticker = tokenOriginal
    const txHash =
      authType == AuthType.DISABLED ? await unsignToken(ticker) : await signToken(ticker, input)
    if (txHash) {
      setShowStatuDialog(true)
      setStatusType(AuthStatus.PENDING)
      getAuthorizeStatus(txHash)
      setAuthPending([
        ...authPending,
        {
          status: AuthStatus.PENDING,
          tokenOriginal,
          type: authType,
          hash: txHash,
          amount: input,
        },
      ])
    }
  }

  const getAuthorizeStatus = async (hash) => {
    const iter = async () => {
      try {
        fetchAuthorizedStatus({
          hash,
        }).then((res) => {
          if (res) {
            // 成功
            if (res.status == 'success') {
              setShowStatuDialog(true)
              setStatusType(AuthStatus.SUCCESS)
              clearInterval(interval)
              refetch()
              onSuccess()
            }
            // 失败
            if (res.status !== 'success' && res.status !== 'pending') {
              setShowStatuDialog(true)
              setStatusType(AuthStatus.FAIL)
              clearInterval(interval)
            }
            // 不是pending状态，去除store状态信息
            if (res.status !== 'pending') {
              const filterInfo = authPending.filter((item) => item.hash !== hash)
              setAuthPending(filterInfo)
            }
          }
        })
      } catch (error) {
        console.log(error)
      }
    }
    iter()
    interval = setInterval(iter, 5000)
  }

  useEffect(() => {
    setInput('')
  }, [show])

  return (
    <React.Fragment>
      <Dialog
        show={show && authType !== AuthType.DISABLED}
        maskBlur={true}
        title={`${t('deposit.enableSingleToken')} ${tokenSymbol}`}
        className="dialog-authorize"
        onClose={() => onClose()}
      >
        <Stack
          direction={'column'}
          alignItems={'center'}
          sx={{
            width: { xs: '100%', sm: '440px' },
            padding: { xs: '0 14px', sm: '0 20px' },
          }}
        >
          <Box
            className="logo"
            sx={{
              marginTop: '24px',
              width: '40px',
              height: '40px',
            }}
          >
            <TokenLogo pairId={tokenOriginal} type="large" />
          </Box>
          <Tooltip placement="top" title={tokenSymbol.includes('...') && tokenSymbol}>
            <Typography
              color="text.primary"
              fontSize={20}
              fontWeight={700}
              sx={{
                marginTop: '8px',
              }}
            >
              {tokenSymbol}
            </Typography>
          </Tooltip>
          <GridInput
            label={t('trade.quantities')}
            placeholder={t('trade.customized')}
            maximumFractionDigits={6}
            value={input}
            onChange={setInput}
            textAlign="left"
            endLabel={tokenSymbol}
            endTooltip={tokenSymbol.includes('...') && tokenSymbol}
            error={isVerifiFailed}
            helpertext={t('trade.authInputError')}
            sx={{ width: '100%', mt: { xs: 1.5, sm: 2.5 } }}
          />
          {!isFirstAuth && (
            <Stack
              direction={'row'}
              justifyContent={'space-between'}
              sx={{
                backgroundColor: '#303030',
                borderRadius: '8px',
                padding: '20px',
                gap: '14px',
                width: '100%',
                marginTop: '12px',
              }}
            >
              <Typography
                color="rgba(255, 255, 255, 0.6)"
                sx={{
                  width: '120px',
                }}
              >
                {t('deposit.enableAmount')}
              </Typography>
              <Box
                fontSize="14px"
                sx={{
                  maxWidth: 'calc(100% - 120px)',
                  overflowWrap: 'break-word',
                  whiteSpace: 'normal',
                }}
              >
                {input ? (
                  <React.Fragment>
                    {input || '0'}
                    <Typography
                      component="span"
                      color="primary"
                      sx={{
                        margin: '0 10px',
                        marginRight: '8px',
                      }}
                    >
                      →
                    </Typography>
                    {nuvo.add(input, formatAuthAmount)}
                  </React.Fragment>
                ) : (
                  <React.Fragment>{formatAuthAmount}</React.Fragment>
                )}
                &nbsp;
                <Tooltip placement="top" title={tokenSymbol.includes('...') && tokenSymbol}>
                  <Typography fontSize={14} component="span">
                    {tokenSymbol}
                  </Typography>
                </Tooltip>
              </Box>
            </Stack>
          )}
          <Stack
            direction={'row'}
            spacing={1}
            sx={{
              marginTop: { xs: '20px', sm: '36px' },
            }}
          >
            <Icon name="Warn" width={16} height={16} className="mt-[2px]" />
            <Typography
              color="warning"
              fontSize={12}
              sx={{
                flex: 1,
              }}
            >
              {t('trade.authAmountTips')}
            </Typography>
          </Stack>
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'space-between'}
            spacing={3}
            sx={{
              width: '100%',
              marginTop: 3,
            }}
          >
            <Button
              onClick={() => onClose()}
              variant="outlined"
              color="secondary"
              size="large"
              className="flex-1"
            >
              {t('trade.cancelBtn')}
            </Button>
            <Button
              onClick={() => confirmAuthorize()}
              variant="contained"
              disabled={isVerifiFailed}
              size="large"
              className="flex-1"
            >
              {t('trade.confirm')}
            </Button>
          </Stack>
        </Stack>
      </Dialog>
      <Dialog
        show={showStatuDialog}
        maskBlur={true}
        className="dialog-authState"
        onClose={() => setShowStatuDialog(false)}
      >
        <Box
          sx={{
            width: { xs: '100%', sm: '386px' },
          }}
        >
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'center'}
            sx={{
              marginBottom: '10px',
            }}
          >
            <img
              src={`/img/market/${statusType == AuthStatus.PENDING ? 'pending' : statusType == AuthStatus.SUCCESS ? 'success' : 'fail'}.png`}
              alt="loading"
              className={`${statusType == AuthStatus.PENDING ? 'loadingImg' : ''} w-10 h-10 rounded-full object-cover`}
            />
          </Stack>
          <Typography
            fontSize={20}
            textAlign={'center'}
            sx={{
              marginBottom: '10px',
            }}
          >
            {authType == AuthType.ENABLED || authType == AuthType.MODIFY ? (
              <>
                {statusType == AuthStatus.PENDING && <>{t('trade.enableProgress')}</>}
                {statusType == AuthStatus.SUCCESS && <>{t('trade.enableSuccess')}</>}
                {statusType == AuthStatus.FAIL && <>{t('trade.enableFail')}</>}
              </>
            ) : (
              <>
                {statusType == AuthStatus.PENDING && <>{t('trade.disableProgress')}</>}
                {statusType == AuthStatus.SUCCESS && <>{t('trade.disableSuccess')}</>}
                {statusType == AuthStatus.FAIL && <>{t('trade.disableFail')}</>}
              </>
            )}
          </Typography>
          <Typography
            fontSize={{ xs: 12, sm: 14 }}
            color={'rgba(256, 256, 256, 0.4)'}
            sx={{
              marginBottom: '30px',
            }}
          >
            {authType == AuthType.ENABLED || authType == AuthType.MODIFY ? (
              <>
                {statusType == AuthStatus.PENDING && <>{t('trade.enablProgressTips')}</>}
                {statusType == AuthStatus.SUCCESS && <>{t('trade.enablSuccessTips')}</>}
                {statusType == AuthStatus.FAIL && <>{t('trade.enablFailTips')}</>}
              </>
            ) : (
              <>
                {statusType == AuthStatus.PENDING && <>{t('trade.disableProgressTips')}</>}
                {statusType == AuthStatus.SUCCESS && <>{t('trade.disableSuccessTips')}</>}
                {statusType == AuthStatus.FAIL && <>{t('trade.disableFailTips')}</>}
              </>
            )}
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          className="w-full"
          onClick={() => {
            setShowStatuDialog(false)
            if (statusType == AuthStatus.FAIL) {
              onOpen()
            }
          }}
        >
          {statusType == AuthStatus.FAIL ? t('trade.tryAgain') : t('trade.confirm')}
        </Button>
      </Dialog>
      <Dialog
        show={show && authType == AuthType.DISABLED}
        maskBlur={true}
        title={`${t('deposit.disabling')} ${tokenSymbol}`}
        className="dialog-authorize-confirm"
        onClose={() => onClose()}
      >
        <Box
          sx={{
            width: { xs: '100%', sm: '386px' },
          }}
        >
          <Typography
            fontSize={14}
            sx={{
              margin: '20px 0 30px 0',
            }}
          >
            {t('deposit.disablingTips', { token: tokenSymbol })}
          </Typography>
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'space-between'}
            spacing={3}
            sx={{
              marginTop: '20px',
              width: '100%',
            }}
          >
            <Button
              onClick={() => onClose()}
              variant="outlined"
              color="secondary"
              size="large"
              className="flex-1"
            >
              {t('trade.cancelBtn')}
            </Button>
            <Button
              onClick={() => confirmAuthorize()}
              variant="contained"
              size="large"
              className="flex-1"
            >
              {t('trade.confirm')}
            </Button>
          </Stack>
        </Box>
      </Dialog>
    </React.Fragment>
  )
}
