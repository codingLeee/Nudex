import { useState, useEffect, useMemo } from 'react'
import { Grid2 as Grid, Typography, Paper, Divider, Stack, Box } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { useTranslation } from 'react-i18next'
import WarningIcon from '@mui/icons-material/ErrorOutline'
import { formatUnits } from 'ethers'

import Dialog from '../public/dialog'

import { nuvoLogin } from '@/utils/nuvo'
import { claimTestTokens, fetchClaimStatus } from '@/apis'
import useIsLogin from '@/hooks/nudex/useIslogin'
import useUserStore from '@/models/useUserStore'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const HeaderText = ({ children }) => {
  return (
    <Typography color="grey" fontSize={16} lineHeight={'20px'} fontWeight={500}>
      {children}
    </Typography>
  )
}

const HeaderRow = () => {
  const { t } = useTranslation()

  return (
    <Grid container sx={{ p: 2.5 }}>
      <Grid size={2}>
        <HeaderText>{t('faucet:token')}</HeaderText>
      </Grid>
      <Grid size={3}>
        <HeaderText>{t('faucet:canClaim')}</HeaderText>
      </Grid>
      <Grid size={3}>
        <HeaderText>{t('faucet:claimed')}</HeaderText>
      </Grid>
      <Grid size={4}>
        <HeaderText>{t('faucet:state')}</HeaderText>
      </Grid>
    </Grid>
  )
}

const StateRow = ({ symbol, amount, status, loading }) => {
  const { t } = useTranslation()
  const formatAmount = useMemo(() => {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 4,
    }).format(amount)
  }, [amount])

  return (
    <Grid container alignItems="center">
      <Grid size={2}>
        <Typography fontSize={16} fontWeight={500}>
          {symbol}
        </Typography>
      </Grid>
      <Grid size={3}>
        <Typography fontSize={16} fontWeight={500}>
          {status === 2 ? 0 : formatAmount}
        </Typography>
      </Grid>
      <Grid size={3}>
        <Typography fontSize={16} fontWeight={500}>
          {status === 2 ? formatAmount : 0}
        </Typography>
      </Grid>
      <Grid size={4}>
        <Typography
          fontSize={16}
          fontWeight={500}
          color={status === 2 ? 'success.main' : status === -1 ? 'error.main' : ''}
        >
          {status === 2
            ? t('faucet:status.success')
            : loading
              ? t('faucet:status.confirming')
              : status === 1
                ? t('faucet:status.confirming')
                : status === -1
                  ? t('faucet:status.failed')
                  : t('faucet:status.notClaimed')}
        </Typography>
      </Grid>
    </Grid>
  )
}

const StateRowMobile = ({ symbol, amount, status, loading }) => {
  const { t } = useTranslation()
  const formatAmount = useMemo(() => {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 4,
    }).format(amount)
  }, [amount])

  return (
    <Paper sx={{ borderRadius: 2.5, p: 2 }}>
      <Stack direction="column" gap={2}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography fontSize={16} fontWeight={500}>
            {symbol}
          </Typography>
          <Typography
            variant="body1"
            color={status === 2 ? 'success.main' : status === -1 ? 'error.main' : ''}
          >
            {status === 2
              ? t('faucet:status.success')
              : loading
                ? t('faucet:status.confirming')
                : status === 1
                  ? t('faucet:status.confirming')
                  : status === -1
                    ? t('faucet:status.failed')
                    : t('faucet:status.notClaimed')}
          </Typography>
        </Stack>
        <Stack direction="column" gap={0.5}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="body1">{status === 2 ? 0 : formatAmount}</Typography>
            <Typography variant="body1">{status === 2 ? formatAmount : 0}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="body1" fontSize={12} color="secondary">
              {t('faucet:canClaim')}
            </Typography>
            <Typography variant="body1" fontSize={12} color="secondary">
              {t('faucet:claimed')}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Paper>
  )
}

export default function OneClickClaim() {
  const { t } = useTranslation()
  const isLogin = useIsLogin()
  const [loading, setLoading] = useState(false)
  const [claimed, setClaimed] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [failed, setFailed] = useState(false)
  const [showFailedDialog, setShowFailedDialog] = useState(false)
  const [tokenList, setTokenList] = useState([])
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const initUserAssets = useUserStore((state) => state.initUserAssets)
  const { isMobile } = useEnvironmentDetection()

  const handleClick = async () => {
    if (!isLogin) {
      return nuvoLogin()
    }

    setLoading(true)
    await claimTestTokens()
    await init()
    setLoading(false)
  }

  const init = async () => {
    const res = await fetchClaimStatus()
    if (res) {
      // update Assets
      initDexAssets()
      initUserAssets()

      setTokenList(
        res.map((item) => ({
          symbol: item.tokenSymbol,
          amount: formatUnits(item.claimAmount, item.decimals),
          status: item.status,
        })),
      )

      if (res.some((item) => item.status === -1)) {
        setFailed(true)
        setConfirming(false)
        setShowFailedDialog(true)
      } else if (res.some((item) => item.status === 1)) {
        setConfirming(true)
      } else if (res.every((item) => item.status === 2)) {
        setConfirming(false)
        setFailed(false)
        setClaimed(true)
      }
    } else {
      setClaimed(false)
    }
  }

  useEffect(() => {
    let timer

    if (confirming) {
      timer = setInterval(() => {
        init()
      }, 10000)
    }

    return () => {
      if (timer) {
        clearInterval(timer)
      }
    }
  }, [confirming])

  useEffect(() => {
    if (isLogin) {
      init()
    }
  }, [isLogin])

  return (
    <Box sx={{ mt: 3 }}>
      <Stack direction="column" alignItems="center" gap={2}>
        <LoadingButton
          variant="contained"
          size="huge"
          loading={loading || confirming}
          disabled={claimed || confirming}
          onClick={handleClick}
          sx={{ mt: 2, width: { xs: '100%', sm: 400 } }}
        >
          {claimed
            ? t('faucet:claimed')
            : loading || confirming
              ? t('faucet:claimInProgress')
              : t('faucet:oneClickClaim')}
        </LoadingButton>
        {(loading || confirming) && (
          <Typography fontSize={14} fontWeight={500} color="warning.main">
            {t('faucet:tips.loading')}
          </Typography>
        )}

        {claimed && !loading && !confirming && (
          <Typography fontSize={14} fontWeight={500} color="warning.main" align="center">
            {t('faucet:tips.success')}
          </Typography>
        )}

        {failed && !loading && !confirming && (
          <Typography fontSize={14} fontWeight={500} color="error.main">
            {t('faucet:tips.failed')}
          </Typography>
        )}
      </Stack>

      {isMobile ? (
        <Stack direction="column" gap={2} sx={{ mt: 5 }}>
          {tokenList.map((token) => (
            <StateRowMobile key={token.symbol} {...token} loading={loading} />
          ))}
        </Stack>
      ) : (
        <Paper sx={{ borderRadius: 2.5, mt: 5 }}>
          <HeaderRow />
          <Divider />
          <Stack direction="column" gap={3} sx={{ p: 3 }}>
            {tokenList.map((token) => (
              <StateRow key={token.symbol} {...token} loading={loading} />
            ))}
          </Stack>
        </Paper>
      )}

      <Dialog mask show={showFailedDialog} onClose={() => setShowFailedDialog(false)}>
        <Stack direction="column" alignItems="center" gap={0.5}>
          <WarningIcon fontSize="large" color="warning" />
          <Typography fontSize={20} fontWeight={700}>
            {t('faucet:continueClaim')}
          </Typography>
          <Typography
            fontSize={12}
            fontWeight={500}
            color="grey"
            align="center"
            sx={{ width: 320 }}
          >
            {t('faucet:tips.failed')}
          </Typography>

          <LoadingButton
            variant="contained"
            size="large"
            loading={loading}
            onClick={() => {
              setShowFailedDialog(false)
              handleClick()
            }}
            sx={{ mt: 2, width: 320 }}
          >
            {t('faucet:oneClickClaim')}
          </LoadingButton>
        </Stack>
      </Dialog>
    </Box>
  )
}
