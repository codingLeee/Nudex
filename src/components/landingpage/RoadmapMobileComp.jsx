import { Box, Typography, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import RoadmapCard from '@/components/landingpage/RoadmapCard'

const RoadmapMobileComp = ({ roadmaps, roadStep }) => {
  const { t } = useTranslation()
  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Typography
          fontSize={{ xs: 24, md: 32, lg: 44 }}
          textAlign="center"
          fontWeight={700}
          sx={{ mb: { xs: 6, md: 10 } }}
        >
          {t('home.exhibit.roadmap')}
        </Typography>
        <Stack
          direction="column"
          alignItems="center"
          justifyContent="space-between"
          sx={{
            width: '100%',
            backgroundSize: 'cover !important',
            paddingX: 2,
            paddingBottom: '55px',
            background:
              "linear-gradient(to bottom, rgba(15, 15, 15, 1), rgba(15, 15, 15, 0) 10%),linear-gradient(to top, rgba(15, 15, 15, 1), rgba(15, 15, 15, 0) 10%),url('/img/landingpage/roadBg.png') center center no-repeat",
          }}
        >
          {roadmaps.map((t, i) => (
            <Box
              key={i}
              sx={{
                flex: '1 1',
                width: '100%',
              }}
            >
              <Box
                sx={{
                  width: '1px',
                  height: 55,
                  backgroundColor: i + 1 > roadStep ? 'text.secondary' : 'primary.main',
                  marginLeft: i % 2 == 0 ? '10%' : '90%',
                  position: 'relative',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {i + 1 == roadStep ? (
                    <img src="/img/landingpage/current-step.png" width={20} height={20}></img>
                  ) : (
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        background: i + 1 < roadStep ? '#B613E7' : '#909090',
                        transform: 'rotate(45deg)',
                      }}
                    ></Box>
                  )}
                </Box>
              </Box>
              <Box
                sx={{
                  height: '97px',
                  width: '100%',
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
      </motion.div>
    </Box>
  )
}

export default RoadmapMobileComp
