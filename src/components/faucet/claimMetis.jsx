import { Grid2 as Grid, Typography, Button, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'

import TokenTable from './TokenTable'

import useIsLogin from '@/hooks/nudex/useIslogin'
import { nuvoLogin } from '@/utils/nuvo'
import useMetisBalance from '@/hooks/useMetisBalance'

export default function ClaimMetis() {
  const { t } = useTranslation()
  const isLogin = useIsLogin()
  const { balance } = useMetisBalance()

  const handleClaim = async () => {
    if (!isLogin) {
      return nuvoLogin()
    }

    window.open('https://faucet-427702.uc.r.appspot.com', '_blank')
  }

  return (
    <TokenTable tip={t('faucet:step1.tip')}>
      <Grid container alignItems="center">
        <Grid size={2}>
          <Typography fontSize={16} fontWeight={500}>
            METIS
          </Typography>
        </Grid>
        <Grid size={3}>
          <Typography fontSize={16} fontWeight={500}>
            0.1
          </Typography>
        </Grid>
        <Grid size={3}>
          <Typography fontSize={16} fontWeight={500}>
            {Number(balance.toFixed(5))}
          </Typography>
        </Grid>
        <Grid size={4}>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={handleClaim} id="claim-metis">
              {t('faucet:claim')}
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </TokenTable>
  )
}
