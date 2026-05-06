import { useEffect, useState } from 'react'
import Joyride, { STATUS, ACTIONS, EVENTS } from 'react-joyride'
import useLocalStorage from 'react-use-localstorage'
import { useTranslation } from 'react-i18next'

import useIsLogin from '@/hooks/nudex/useIslogin'

import './reset.scss'

/**
 * https://docs.react-joyride.com
 */

const defaultOptions = {
  arrowColor: '#B613E7',
  backgroundColor: '#B613E7',
  primaryColor: '#222',
  textColor: '#222',
  width: '390px',
  zIndex: 1000,
}

export default function NudexNoviceGuide({
  steps,
  run,
  setRun,
  storageKey,
  needLogin = true,
  options,
  onFinish,
  locale = {},
}) {
  const { t } = useTranslation()
  const isLogin = useIsLogin()
  const [stepIndex, setStepIndex] = useState(0)
  const [guideShowed, setGuideShowed] = useLocalStorage(storageKey, false)
  const handleJoyrideCallback = ({ action, status, index, type }) => {
    if (action === ACTIONS.CLOSE) {
      setStepIndex(0)
      setRun(false)
      setGuideShowed(true)
    }

    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {
      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1))
    } else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setStepIndex(0)
      setRun(false)
      setGuideShowed(true)
      onFinish?.()
    }
  }

  useEffect(() => {
    if (!guideShowed && (needLogin ? isLogin : true)) {
      setRun(true)
    }
  }, [guideShowed, needLogin, isLogin, setRun])

  return (
    <Joyride
      callback={handleJoyrideCallback}
      run={run}
      steps={steps}
      stepIndex={stepIndex}
      continuous
      showSkipButton
      showProgress
      showStepsProgress
      spotlightClicks
      disableOverlayClose
      styles={{
        options: { ...defaultOptions, ...options },
        tooltip: {
          borderRadius: '8px',
        },
        tooltipTitle: {
          fontSize: '16px',
          fontWeight: 700,
          textTransform: 'capitalize',
          textAlign: 'left',
        },
        tooltipContent: {
          fontSize: '14px',
          fontWeight: 600,
          lineHeight: '20px',
          textAlign: 'left',
          padding: '8px 0',
        },
        tooltipFooter: {
          gap: '16px',
        },
        buttonBack: {
          borderRadius: '8px',
          height: '36px',
          fontSize: '14px',
          border: '1px solid #222',
          padding: '10px 20px',
          fontWeight: 700,
        },
        buttonNext: {
          borderRadius: '8px',
          height: '36px',
          fontSize: '14px',
          padding: '10px 20px',
          fontWeight: 700,
        },
        buttonSkip: {
          fontWeight: 700,
        },
        buttonClose: {
          fontWeight: 700,
        },
      }}
      locale={{
        back: t('guide.back'),
        next: t('guide.next'),
        nextLabelWithProgress: `${t('guide.next')} (${stepIndex + 1}/${steps.length})`,
        last: t('guide.last'),
        skip: t('guide.skip'),
        ...locale,
      }}
    />
  )
}
