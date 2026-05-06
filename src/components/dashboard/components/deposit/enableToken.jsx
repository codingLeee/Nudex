import { useMemo, useState } from 'react'
import { Box, Typography, Stack, Button, Tooltip } from '@mui/material'
import { useTranslation } from 'react-i18next'

import AuthOperateDialog from '@/components/dashboard/components/authOperateDialog'
import { AuthType } from '@/components/dashboard/components/authOperateDialog/enum'
import { parseToken } from '@/utils/pair'
import { useUserStore } from '@/models/useUserStore'
import useAuthAmount from '@/hooks/useAuthAmount'
import formatPriceUI from '@/utils/pairPriceDiget'
import { useAuthPendingStore } from '@/models/useAuthPendingStore'
import Icon from '@/components/public/icon'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function EnableToken(props) {
  const { tokenSymbol = baseTokenOriginal } = props
  const { t } = useTranslation()
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const dexAssets = useUserStore((state) => state.dexAssets)
  const [type, setType] = useState('')
  const { authorizeToken, refetch, authLoading } = useAuthAmount(tokenSymbol)
  const token = parseToken(tokenSymbol)
  const symbol = token.symbol
  // 是否充值
  const isDesposited = useMemo(() => {
    return dexAssets.some((item) => item.tokenOriginal === tokenSymbol)
  }, [dexAssets, tokenSymbol])
  // 是否第一次启用
  const isFirstAuth = useMemo(() => {
    return authorizeToken == '0'
  }, [authorizeToken])
  const authPending = useAuthPendingStore((state) => state.authPending)
  // 是否在pending中
  const authPendingInfo = useMemo(() => {
    return authPending.find((item) => item.tokenOriginal === tokenSymbol)
  }, [authPending, tokenSymbol])

  if (authLoading) {
    return (
      <Stack
        direction={'row'}
        justifyContent={'center'}
        alignItems={'center'}
        sx={{
          background: '#141414',
          borderRadius: '10px',
          height: '72px',
        }}
      >
        <img src="/img/dashboard/icon-Progress.png" alt="" className="loadingImg" />
      </Stack>
    )
  }

  return (
    <>
      {!isDesposited && (
        <Stack
          direction={'row'}
          justifyContent={'center'}
          alignItems={'center'}
          spacing={1}
          sx={{
            background: 'rgba(255,206,72,0.04)',
            padding: 2,
            borderRadius: '10px',
            marginBottom: '20px',
          }}
        >
          <Icon name="Warn" width={20} height={20} className="mt-[1px]" />
          <Typography
            fontSize={14}
            color="#FFCE4B"
            sx={{
              flex: 1,
            }}
          >
            {t('deposit.enableTokenTips')}
          </Typography>
        </Stack>
      )}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'start', md: 'center' }}
        spacing={2}
        sx={{
          background: '#141414',
          padding: 2,
          borderRadius: '10px',
          marginBottom: '20px',
          lineHeight: 1.25,
        }}
      >
        {' '}
        <Box
          sx={{
            width: { sx: '100%', md: '60%' },
          }}
        >
          {authPendingInfo ? (
            <Box>
              <Stack direction={'row'} alignItems={'center'} spacing={1}>
                <img src="/img/dashboard/icon-Progress.png" alt="" className="loadingImg" />
                <Typography className="text-[#FFCE4B]" color="#FFCE4B" fontSize={14}>
                  {authPendingInfo.type == AuthType.DISABLED
                    ? t('deposit.disableProgressTxt', { token: symbol })
                    : t('deposit.enableProgressTxt', { token: symbol })}
                </Typography>
              </Stack>
              <Typography
                fontSize={12}
                sx={{
                  paddingLeft: '22px',
                  lineBreak: 'anywhere',
                }}
              >
                {authPendingInfo.type == AuthType.DISABLED
                  ? t('deposit.disableAmount', { token: symbol })
                  : t('deposit.enableAmount', { token: symbol })}
                &nbsp;
                {authorizeToken
                  ? formatPriceUI(authorizeToken, token.original, 0)
                  : formatPriceUI(authPendingInfo.amount, token.original, 0)}
                &nbsp;{symbol}
              </Typography>
            </Box>
          ) : (
            <>
              {(!isDesposited || (isDesposited && isFirstAuth)) && (
                <Box>
                  <Typography
                    fontSize={16}
                    sx={{
                      marginBottom: 1,
                    }}
                  >
                    {t('deposit.enableTokenType', {
                      token: symbol,
                    })}
                  </Typography>
                  <Typography
                    fontSize={12}
                    color="rgba(255,255,255,0.4)"
                    sx={{
                      lineHeight: 1.25,
                    }}
                  >
                    {t('deposit.enableWarn')}
                  </Typography>
                </Box>
              )}
              {isDesposited && !isFirstAuth && (
                <Box>
                  <Stack direction={'row'} alignItems={'center'} spacing={1}>
                    <img src="/img/dashboard/icon-succes.svg" alt="" />
                    <Typography fontSize={14} color="#14C78B">
                      {t('deposit.enabledToken', { token: symbol })}
                    </Typography>
                  </Stack>
                  <Typography
                    fontSize={12}
                    sx={{
                      paddingLeft: '22px',
                      lineBreak: 'anywhere',
                    }}
                  >
                    {t('deposit.enableAmount')}&nbsp;
                    {formatPriceUI(authorizeToken, token.original, 0)}
                    &nbsp;{symbol}
                  </Typography>
                </Box>
              )}
            </>
          )}
        </Box>
        <Box>
          {!isDesposited && (
            <Button variant="contained" disabled={true} style={{ whiteSpace: 'nowrap' }}>
              {t('deposit.enableSingleToken')}&nbsp;
              <Tooltip placement="top" title={symbol.includes('...') && tokenSymbol}>
                <span>{symbol}</span>
              </Tooltip>
            </Button>
          )}
          {isDesposited && isFirstAuth && (
            <Button
              variant="contained"
              disabled={!isDesposited || authPendingInfo}
              style={{ whiteSpace: 'nowrap' }}
              onClick={() => {
                setType(AuthType.ENABLED)
                setShowAuthDialog(true)
              }}
            >
              {t('deposit.enableSingleToken')}&nbsp;
              <Tooltip placement="top" title={symbol.includes('...') && tokenSymbol}>
                <span>{symbol}</span>
              </Tooltip>
            </Button>
          )}
          {isDesposited && !isFirstAuth && (
            <Stack direction={'row'}>
              <Button
                variant="contained"
                disabled={authPendingInfo}
                style={{ whiteSpace: 'nowrap', marginRight: '10px' }}
                onClick={() => {
                  setType(AuthType.MODIFY)
                  setShowAuthDialog(true)
                }}
              >
                {t('deposit.modify')}
              </Button>
              <Button
                variant="outlined"
                disabled={authPendingInfo}
                style={{ whiteSpace: 'nowrap' }}
                onClick={() => {
                  setType(AuthType.DISABLED)
                  setShowAuthDialog(true)
                }}
              >
                {t('deposit.disable')}
              </Button>
            </Stack>
          )}
        </Box>
      </Stack>
      <AuthOperateDialog
        show={showAuthDialog}
        authType={type}
        onClose={() => setShowAuthDialog(false)}
        onOpen={() => setShowAuthDialog(true)}
        onSuccess={() => {
          refetch()
        }}
        tokenOriginal={tokenSymbol}
      />
    </>
  )
}
