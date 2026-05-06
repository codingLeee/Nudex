import { Typography, Stack } from '@mui/material'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import Dataflow from '@/assets/img/ai/dataflow.png'
import Translate from '@/assets/img/ai/translate.png'
import Plus from '@/assets/img/ai/plus.png'
import Code from '@/assets/img/ai/code.png'
import ModelBgMobile from '@/assets/img/ai/model-bg-mobile.png'
import ModelBg from '@/assets/img/ai/model-bg.png'

export default function ChatWelcome() {
  const { t } = useTranslation()

  const welItems = useMemo(() => {
    return [
      {
        icon: Dataflow,
        title: t('ai:taskTitle'),
        cotent: t('ai:taskContent'),
      },
      {
        icon: Translate,
        title: t('ai:multiTitle'),
        cotent: t('ai:multiContent'),
      },
      {
        icon: Plus,
        title: t('ai:imageGenerationTitle'),
        cotent: t('ai:imageGenerationContent'),
      },
      {
        icon: Code,
        title: t('ai:codeTitle'),
        cotent: t('ai:codeContent'),
      },
    ]
  }, [t])
  return (
    <Stack direction="column" spacing={{ xs: 2, sm: 3, md: 4 }} alignItems={'center'}>
      <Typography
        fontFamily="Aldrich !important"
        fontSize={{ xs: 28, sm: 34, md: 40 }}
        lineHeight={1}
      >
        {t('ai:welcomeTitle')}
      </Typography>
      <Typography
        fontFamily="HarmonyOS Sans !important"
        textAlign={'center'}
        fontSize={{ xs: 14, md: 16 }}
      >
        {' '}
        {t('ai:welcomeContent')}
      </Typography>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={1.5}
        justifyContent={'center'}
        sx={{
          width: '100%',
        }}
      >
        {welItems.map((t, i) => (
          <Stack
            key={i}
            direction="column"
            justifyContent={'center'}
            spacing={{ xs: 1, md: 1.5 }}
            sx={{
              background: {
                xs: `url(${ModelBgMobile}) no-repeat center center`,
                md: `url(${ModelBg}) no-repeat center center`,
              },
              backgroundSize: '100% 100% !important',
              padding: { xs: '18px 0px 18px 0px', md: '24px 0px 24px 16px' },
              flex: 1,
            }}
          >
            <Stack
              direction={'row'}
              justifyContent={{ xs: 'center', md: 'flex-start' }}
              sx={{
                width: '100%',
              }}
            >
              <img src={t.icon} width={20} />
            </Stack>

            <Typography fontSize={15} textAlign={{ xs: 'center', md: 'left' }}>
              {t.title}
            </Typography>
            <Typography
              fontSize={12}
              textAlign={{ xs: 'center', md: 'left' }}
              color={'rgba(255,255,255,0.6)'}
            >
              {t.cotent}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  )
}
