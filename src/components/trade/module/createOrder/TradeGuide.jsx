import { useState, useMemo, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import useEventChannel from '@/hooks/useEventChannel'
import NudexNoviceGuide from '@/components/basc-components/NudexNoviceGuide'

const FAUCET_ENABLED = import.meta.env.VITE_FAUCET_ENABLED === 'true'

export default function TradeGuide({ isDesposited, isDisableAuth }) {
  const [run, setRun] = useState(false)
  const { t } = useTranslation()
  const { on } = useEventChannel()

  const steps = useMemo(
    () => [
      {
        target: '#trade-getTestTokens',
        title: t('trade.guidStep1'),
        content: t('trade.guidStepTips1'),
        disableBeacon: true,
      },
      {
        target: '#trade-deposit',
        title: t('trade.guidStep2'),
        content: t('trade.guidStepTips2'),
        disableBeacon: true,
      },
      {
        target: '#trade-enable',
        title: t('trade.guidStep3'),
        content: t('trade.guidStepTips3'),
      },
      {
        target: '#trade-deactivate',
        title: t('trade.guidStep4'),
        content: t('trade.guidStepTips4'),
      },
      {
        target: '#trade-selectPair',
        title: t('trade.guidStep5'),
        content: t('trade.guidStepTips5'),
      },
      {
        target: '#trade-start',
        title: t('trade.guidStep6'),
        content: t('trade.guidStepTips6'),
      },
    ],
    [t],
  )

  const guideSteps = useMemo(() => {
    const newSteps = [...steps]
    if (isDesposited && !isDisableAuth) {
      newSteps.splice(2, 1)
    } else {
      newSteps.splice(3, 3)
    }

    if (!FAUCET_ENABLED) {
      newSteps.splice(0, 1)
    }

    return newSteps
  }, [isDesposited, isDisableAuth, steps])

  useEffect(() => {
    on('trade-guide', () => {
      setRun(true)
    })
  }, [])

  return <NudexNoviceGuide steps={guideSteps} run={run} setRun={setRun} storageKey="trade-guide" />
}
