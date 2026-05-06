import { Box, Typography, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import RoadmapCard from '@/components/landingpage/RoadmapCard'

export default function RoadmapComp({ roadmaps, roadStep }) {
  const { t } = useTranslation()
  const getStyle = (num) => {
    let height = num == 2 ? 32 : num == 0 || num == 4 ? 112 : 90
    if (num + 1 == roadStep) {
      height = num % 2 == 0 ? height - 8 : height - 26
    }
    const top = num % 2 == 0 ? -height : num + 1 == roadStep ? 34 : 0
    return {
      top: top,
      height: height,
    }
  }

  return (
    <Box
      sx={{
        width: '100%',
        aspectRatio: '1.815',
        backgroundSize: 'cover !important',
        background: {
          xs: '',
          md: "linear-gradient(to bottom, rgba(15, 15, 15, 1), rgba(15, 15, 15, 0) 10%),linear-gradient(to top, rgba(15, 15, 15, 1), rgba(15, 15, 15, 0) 10%),url('/img/landingpage/roadBg.png') no-repeat",
        },
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full h-full relative"
      >
        <Typography
          fontSize={{ xs: 24, md: 32, lg: 44 }}
          textAlign="center"
          fontWeight={700}
          sx={{ mt: 6, mb: 10 }}
        >
          {t('home.exhibit.roadmap')}
        </Typography>
        <Stack
          direction="column"
          sx={{
            width: '100%',
            position: 'absolute',
            left: 0,
            top: '40%',
            transform: 'translateY(-50%)',
          }}
        >
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ marginX: 'auto', maxWidth: 1200 }}
            >
              {roadmaps.map((t, i) => (
                <Box
                  key={i}
                  sx={{
                    height: 120,
                    position: 'relative',
                    flex: '1 1',
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: 380,
                      position: 'absolute',
                      left: -72,
                      top: i == 2 ? -20 : i % 2 == 0 ? -100 : 220,
                    }}
                  >
                    <RoadmapCard
                      num={i}
                      items={t}
                      direction={i % 2 !== 0 ? 'bottom' : 'top'}
                      roadStep={roadStep}
                    />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>
          <Stack
            direction={'row'}
            alignItems="center"
            justifyContent={'center'}
            sx={{ height: 37 }}
          >
            <Stack direction="row" alignItems="center" sx={{ height: 40, width: 1200 }}>
              {roadmaps.map((t, i) => (
                <Stack
                  key={i}
                  direction="row"
                  alignItems="center"
                  sx={{ flex: 1, position: 'relative' }}
                >
                  {i + 1 == roadStep ? (
                    <img
                      src="/img/landingpage/current-step.png"
                      width={31}
                      height={31}
                      className="scale-[1.2]"
                    ></img>
                  ) : (
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        background: i + 1 < roadStep ? '#B613E7' : '#909090',
                        transform: 'rotate(45deg)',
                      }}
                    ></Box>
                  )}
                  {i !== roadmaps.length - 1 && (
                    <Box
                      sx={{
                        height: 2,
                        background: i + 1 < roadStep ? '#B613E7' : '#909090',
                        flex: 1,
                      }}
                    ></Box>
                  )}
                  <Box
                    sx={{
                      width: '1px',
                      position: 'absolute',
                      left: i + 1 == roadStep ? 15 : 7,
                      backgroundColor: i + 1 > roadStep ? 'text.secondary' : 'primary.main',
                      ...getStyle(i),
                    }}
                  ></Box>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Stack>
      </motion.div>
    </Box>
  )
}
