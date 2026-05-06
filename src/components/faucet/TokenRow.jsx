import { useEffect, useState } from 'react'
import { Grid2 as Grid, Typography, Stack } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { useTranslation } from 'react-i18next'

import useAddToWallet from './useAddToWallet'
import useTokenBalance from './useTokenBalance'
import useClaimToken from './useClaimToken'

import useIsLogin from '@/hooks/nudex/useIslogin'
import { nuvoLogin } from '@/utils/nuvo'

export default function TokenRow({ symbol, tokenAddress, amount, metisBalance, claimButtonId }) {
  const isLogin = useIsLogin()
  const { t } = useTranslation()

  const { balance, refetch: updateBalance } = useTokenBalance(tokenAddress)
  const { claimToken, isLoading: claimLoading, canClaim: canClaimNow } = useClaimToken(tokenAddress)
  const { addTokenToWallet, loading: addTokenLoading } = useAddToWallet()
  const [canClaim, setCanClaim] = useState(false)

  const handleClaim = async () => {
    if (!isLogin) {
      return nuvoLogin()
    }

    const tx = await claimToken({ tokenAddress })

    if (tx) {
      setCanClaim(false)
      updateBalance()
    }
  }

  useEffect(() => {
    setCanClaim(canClaimNow)
  }, [canClaimNow])

  return (
    <Grid container alignItems="center">
      <Grid size={2}>
        <Typography fontSize={16} fontWeight={500}>
          {symbol}
        </Typography>
      </Grid>
      <Grid size={3}>
        <Typography fontSize={16} fontWeight={500}>
          {canClaim ? amount : 0}
        </Typography>
      </Grid>
      <Grid size={3}>
        <Typography fontSize={16} fontWeight={500}>
          {balance}
        </Typography>
      </Grid>
      <Grid size={4}>
        <Stack direction="row" spacing={2}>
          <LoadingButton
            variant="contained"
            disabled={!metisBalance || !canClaim}
            onClick={handleClaim}
            loading={claimLoading}
            id={claimButtonId}
          >
            {t('faucet:claim')}
          </LoadingButton>
          <LoadingButton
            variant="outlined"
            onClick={() => addTokenToWallet({ tokenAddress, symbol })}
            loading={addTokenLoading}
          >
            {t('faucet:addToWallet')}
          </LoadingButton>
        </Stack>
      </Grid>
    </Grid>
  )
}
