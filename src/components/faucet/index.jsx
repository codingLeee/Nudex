import { Typography, Container, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'

import OneClickClaim from './OneClickClaim'
// import ClaimSteps from './ClaimSteps'

const Faucet = () => {
  const { t } = useTranslation()

  return (
    <Container maxWidth="md" sx={{ padding: { xs: '24px 16px', sm: '60px 0' } }}>
      <Stack direction="column" alignItems="center" gap={2} sx={{ textAlign: 'center' }}>
        <Typography fontSize={{ xs: 24, sm: 36 }} fontWeight={700}>
          {t('faucet:title')}
        </Typography>

        <Typography fontSize={14} fontWeight={500}>
          {t('faucet:description')}
        </Typography>

        {/* <FaucetGuide /> */}

        {/* <Typography fontSize={14} fontWeight={500} color="warning.main">
          {t('faucet:activityClaimTip')}2024/12/16 08:00-2025/01/03 08:00
        </Typography> */}
      </Stack>

      <OneClickClaim />
      {/* <ClaimSteps /> */}
    </Container>
  )
}

export default Faucet
