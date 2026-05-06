import { Typography, Stack, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useSwitchChain } from 'wagmi'

import { NudexStep, Step, StepTitle, StepContent } from '../basc-components/NudexStep'

import ClaimUsdt from './claimUsdt'
import ClaimMetis from './claimMetis'
import ClaimTokens from './claimTokens'

import useMetisBalance from '@/hooks/useMetisBalance'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { nuvoLogin } from '@/utils/nuvo'

export default function ClaimSteps() {
  const { t } = useTranslation()
  const isLogin = useIsLogin()
  const { balance } = useMetisBalance()
  const navigate = useNavigate()
  const { switchChain } = useSwitchChain()

  useEffect(() => {
    switchChain({ chainId: 59902 })
  }, [switchChain])

  return (
    <Stack direction="row" alignItems="center" sx={{ mt: 7 }}>
      <NudexStep activeStep={4}>
        <Step>
          <StepTitle>
            <Typography fontSize={20} fontWeight={500} lineHeight={1}>
              {t('faucet:step1.title')}
            </Typography>
          </StepTitle>
          <StepContent>
            <Typography fontSize={14} color="textSecondary" sx={{ mt: 2 }}>
              {t('faucet:step1.description')}
            </Typography>
            <ClaimMetis />
          </StepContent>
        </Step>
        <Step>
          <StepTitle>
            <Typography fontSize={20} fontWeight={500} lineHeight={1}>
              {t('faucet:step2.title')}
            </Typography>
          </StepTitle>
          <StepContent>
            <Typography fontSize={14} color="textSecondary" sx={{ mt: 2 }}>
              {t('faucet:step2.description')}
            </Typography>
            <ClaimUsdt metisBalance={balance} />
          </StepContent>
        </Step>
        <Step id="claim-test-tokens">
          <StepTitle>
            <Typography fontSize={20} fontWeight={500} lineHeight={1}>
              {t('faucet:step3.title')}
            </Typography>
          </StepTitle>
          <StepContent>
            <Typography fontSize={14} color="textSecondary" sx={{ mt: 2 }}>
              {t('faucet:step3.description')}
            </Typography>
            <ClaimTokens metisBalance={balance} />
          </StepContent>
        </Step>
        <Step>
          <StepTitle>
            <Typography fontSize={20} fontWeight={500} lineHeight={1}>
              {t('faucet:step4.title')}
            </Typography>
          </StepTitle>
          <StepContent>
            <Stack direction="column" gap={3} sx={{ mt: 2 }}>
              <Typography
                fontSize={14}
                lineHeight={'24px'}
                color="grey"
                fontWeight={500}
                whiteSpace="pre-line"
              >
                {t('faucet:step4.description')}
              </Typography>
              <Button
                id="deposit"
                variant="contained"
                sx={{ width: '265px' }}
                onClick={() => {
                  if (!isLogin) return nuvoLogin()
                  navigate('/dashboard/deposit')
                }}
              >
                {t('faucet:step4.title')}
              </Button>
            </Stack>
          </StepContent>
        </Step>
      </NudexStep>
    </Stack>
  )
}
