import { useState } from 'react'
import { Button, Card, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

import GiftIcon from '@/assets/img/promotion/gift-green.svg'
import GiftIconColored from '@/assets/img/promotion/gift-colored.svg'
import CupIcon from '@/assets/img/promotion/cup.svg'

export default function Promotion() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState(0)
  const tabs = [
    {
      tab: t('promotion:closeBetaButton'),
      value: 0,
      icon: <GiftIconColored width={36} height={36} />,
      duration: '2025-04-03 20:00 ~ 2025-04-21 20:00 (UTC+8)',
      event: t('promotion:closedBeta'),
      list: t('promotion:closedBetaList', { returnObjects: true }),
    },
    {
      tab: t('promotion:tradingCompetitionButton'),
      value: 1,
      icon: <CupIcon width={36} height={36} />,
      duration: '2025-04-07 00:00 ~ 2025-04-21 00:00 (UTC+8)',
      event: t('promotion:tradingCompetition'),
      list: t('promotion:tradingCompetitionList', { returnObjects: true }),
    },
  ]

  return (
    <Stack direction="column" gap={2} sx={{ height: '100%' }}>
      <Stack direction="row" spacing={{ xs: 1, sm: 2 }}>
        {tabs.map((tab) => (
          <Button
            key={tab.value}
            variant="contained"
            color={activeTab === tab.value ? 'light' : 'secondary'}
            fullWidth
            sx={{
              borderRadius: 6,
              color: activeTab === tab.value ? '#000' : '#909090',
              height: 'auto',
              lineHeight: 1.2,
              fontSize: { xs: 12, sm: 14 },
              px: 1,
              py: 1,
            }}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.tab}
          </Button>
        ))}
      </Stack>
      <Card
        sx={{
          backgroundColor: { xs: '#1f1f1f', sm: '#141414' },
          p: 3,
          height: '100%',
          borderRadius: 2,
        }}
      >
        <Stack direction="column" alignItems="center" gap={2.5}>
          <Stack
            alignItems="center"
            justifyContent="center"
            sx={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: '#222' }}
          >
            {tabs[activeTab].icon}
          </Stack>
          <Stack direction="column" alignItems="center" gap={1.5}>
            <Typography fontSize={18}>{tabs[activeTab].event}</Typography>
            <Typography variant="body2">{tabs[activeTab].duration}</Typography>
          </Stack>
        </Stack>

        {tabs[activeTab].list.map((item, index) => (
          <Stack direction="column" gap={1.5} sx={{ mt: 2 }} key={index}>
            <Typography variant="body2">{item.title}</Typography>
            {item.descriptions.map((description, index) => (
              <Stack direction="row" alignItems="center" gap={0.5} key={index}>
                <GiftIcon width={14} height={14} />
                <Typography variant="body2" sx={{ flex: 1 }}>
                  {description}
                </Typography>
              </Stack>
            ))}
          </Stack>
        ))}
      </Card>
    </Stack>
  )
}
