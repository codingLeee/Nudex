import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'

import Icon from '@/components/public/icon'
import NudexNoviceGuide from '@/components/basc-components/NudexNoviceGuide'

export default function FaucetGuide() {
  const { t } = useTranslation()
  const [run, setRun] = useState(false)

  const steps = [
    {
      target: '#claim-metis',
      title: t('faucet:step1.title'),
      content: t('faucet:step1.guide'),
      disableBeacon: true,
    },
    {
      target: '#claim-usdt',
      title: t('faucet:step2.title'),
      content: t('faucet:step2.guide'),
    },
    {
      target: '#claim-TEST10',
      title: t('faucet:step3.title'),
      content: t('faucet:step3.guide'),
    },
    {
      target: '#deposit',
      title: t('faucet:step4.title'),
      content: t('faucet:step4.guide'),
    },
  ]

  return (
    <>
      <Button
        variant="text"
        size="small"
        sx={{ color: '#fff' }}
        startIcon={<Icon name="Book" width={19} height={18} color="#fff" />}
        onClick={() => setRun(true)}
      >
        {t('faucet:guide')}
      </Button>
      <NudexNoviceGuide steps={steps} run={run} setRun={setRun} storageKey="faucet-guide" />
    </>
  )
}
