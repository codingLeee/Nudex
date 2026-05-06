import { useTranslation } from 'react-i18next'
import { useState } from 'react'

import NudexNoviceGuide from '@/components/basc-components/NudexNoviceGuide'
import { nuvoLogin } from '@/utils/nuvo'

export default function ConnectGuide() {
  const { t } = useTranslation()
  const [run, setRun] = useState(false)

  const loginSteps = [
    {
      target: '#connect-wallet',
      title: t('guide.connect.title'),
      content: t('guide.connect.content'),
      disableBeacon: true,
    },
  ]

  return (
    <NudexNoviceGuide
      steps={loginSteps}
      run={run}
      setRun={setRun}
      needLogin={false}
      storageKey="login-guide"
      locale={{
        last: t('public.connectWallet'),
      }}
      onFinish={nuvoLogin}
    />
  )
}
