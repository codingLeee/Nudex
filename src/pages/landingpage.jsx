import { Box, Container, Typography, Stack, Grid2 as Grid, IconButton, Button } from '@mui/material'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import './landingpage.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import VideoJS from '@/components/basc-components/VideoPlayer/index'
import videoSrc from '@/assets/video/presentation.mp4'
import Icon from '@/components/public/icon'
import OdysseyDialog from '@/components/landingpage/Odyssey'
import Partnership from '@/components/landingpage/Partnership'
import RoadmapComp from '@/components/landingpage/RoadmapComp'
// import CampaignCom from '@/components/landingpage/Campaign'
import RoadmapMobileComp from '@/components/landingpage/RoadmapMobileComp'

const MediaItem = ({ imgName, width, linkSrc }) => {
  return (
    <Link className="flex-1 w-full" to={linkSrc} target="_blank" underline="none">
      <Box
        width={{ xs: '100%', md: width }}
        height={{ xs: 93, md: 110 }}
        sx={{
          background: `url('/img/landingpage/media/${imgName}.png') no-repeat center center`,
          backgroundSize: '100% 100%',
          cursor: 'pointer',
          transition: 'background-image 0.3s ease',
          '&:hover': {
            backgroundImage: `url('/img/landingpage/media/${imgName}-hover.png')`,
          },
        }}
      ></Box>
    </Link>
  )
}

const LandingPage = () => {
  const { t } = useTranslation()
  const roadStep = 2
  const [mute, setMute] = useState(true)
  const [showOdyssey, setShowOdyssey] = useState(false)
  const { isMobile } = useEnvironmentDetection()

  const homeItems = useMemo(() => {
    return [
      {
        des1: '0',
        des2: t('home.exhibit.gasFee'),
      },
      {
        des1: '10,000+',
        des2: t('home.exhibit.transactions'),
      },
      {
        des1: '< 0.5%',
        des2: t('home.exhibit.slippage'),
      },
    ]
  }, [t])

  const tradingItems = useMemo(() => {
    return [
      {
        name: t('home.exhibit.lightningMatch'),
        hoverDes: t('home.exhibit.blazing'),
      },
      {
        name: t('home.exhibit.slippageMechan'),
        hoverDes: t('home.exhibit.mathematical'),
      },
      {
        name: t('home.exhibit.assetSecurity'),
        hoverDes: t('home.exhibit.dual'),
      },
      {
        name: t('home.exhibit.privacy'),
        hoverDes: t('home.exhibit.integrates'),
      },
      {
        name: t('home.exhibit.guardian'),
        hoverDes: t('home.exhibit.tss'),
      },
      {
        name: t('home.exhibit.omni'),
        hoverDes: t('home.exhibit.nip'),
      },
    ]
  }, [t])

  const roadmaps = useMemo(() => {
    return [
      {
        name: 'Q3',
        time: '2024',
        content: t('home.exhibit.platform'),
      },
      {
        name: 'Q4',
        time: '2024',
        content: t('home.exhibit.official'),
      },
      {
        name: 'Q1',
        time: '2025',
        content: t('home.exhibit.decentralized'),
      },
      {
        name: 'Q2',
        time: '2025',
        content: t('home.exhibit.audits'),
      },
      {
        name: 'Q3',
        time: '2025',
        content: t('home.exhibit.audits'),
      },
    ]
  }, [t])

  const tradelinerTextStyle = {
    background: 'linear-gradient(156.98deg, #FF74F6 19.73%, #FF0EDF 49.63%, #A51DFF 80.14%)',
    color: 'transparent',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  }

  const videoJsOptions = {
    loop: true,
    autoplay: true,
    controls: true,
    responsive: true,
    preload: 'auto',
    aspectRatio: '200:112',
    fluid: true,
    sources: [
      {
        src: videoSrc,
        type: 'video/mp4',
      },
    ],
    controlBar: {
      currentTimeDisplay: false,
      timeDivider: false,
      durationDisplay: false,
      remainingTimeDisplay: false,
      playToggle: false,
      volumePanel: {
        inline: false,
      },
    },
  }

  return (
    <Stack
      direction="column"
      alignItems="center"
      spacing={{ xs: 10, md: 14, lg: 20 }}
      sx={{ w: '100%' }}
      className="landingpage bg-[#0F0F0F]"
    >
      <Container maxWidth="lg" disableGutters sx={{ marginBottom: 10 }}>
        <Stack
          direction="column"
          alignItems="center"
          spacing={{ xs: 1.5, md: 3 }}
          sx={{
            paddingTop: { xs: 4, md: 5, lg: 6 },
          }}
        >
          <Typography
            lineHeight={1}
            fontWeight={700}
            fontSize={{ xs: 30, sm: 46, lg: 62 }}
            textAlign={'center'}
            fontFamily="HarmonyOS Sans !important"
          >
            {t('home.exhibit.unleashyour')}
          </Typography>
          <OdysseyDialog show={showOdyssey} onClose={() => setShowOdyssey(false)} />
          <Stack direction={'row'} justifyContent={'center'} alignItems={'center'} spacing={2}>
            <Typography
              fontSize={{ xs: 18, md: 20 }}
              sx={{
                ...tradelinerTextStyle,
              }}
            >
              {t('home.exhibit.yourTrades')}
            </Typography>
            <Box
              sx={{
                width: 4,
                height: 4,
                background: tradelinerTextStyle.background,
              }}
            ></Box>
            <Typography
              fontSize={{ xs: 14, md: 16, lg: 20 }}
              sx={{
                ...tradelinerTextStyle,
              }}
            >
              {t('home.exhibit.yourRules')}
            </Typography>
            <Box
              sx={{
                width: 4,
                height: 4,
                background: tradelinerTextStyle.background,
              }}
            ></Box>
            <Typography
              fontSize={{ xs: 14, md: 16, lg: 20 }}
              sx={{
                ...tradelinerTextStyle,
              }}
            >
              {t('home.exhibit.yourNuDEX')}
            </Typography>
          </Stack>
          {/* <CampaignCom /> */}
          <Box
            width={'100%'}
            sx={{
              position: 'relative',
              display: { xs: 'none', md: 'block' },
            }}
          >
            <IconButton
              sx={{
                position: 'absolute',
                right: 20,
                top: 4,
                zIndex: 9,
              }}
              onClick={() => {
                setMute(!mute)
                window.NuGA('landing_video_mute_click', {
                  mute: !mute,
                })
              }}
            >
              {mute ? (
                <Icon name="mute" height={24} width={24} />
              ) : (
                <Icon name="no-mute" height={24} width={24} />
              )}
            </IconButton>
            <VideoJS options={videoJsOptions} mute={mute} />
          </Box>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            alignItems={'center'}
            justifyContent={'center'}
            fontWeight={500}
            spacing={{ xs: 1.5, md: 3 }}
            sx={{
              textAlign: 'center',
              width: { xs: '100%', md: 860 },
              paddingY: 2,
              height: { xs: 300, md: 'auto' },
            }}
          >
            {homeItems.map((t, i) => (
              <Stack
                key={i}
                direction="row"
                alignItems={'center'}
                justifyContent={'center'}
                sx={{
                  flex: 1,
                  background: {
                    xs: `url('/img/landingpage/h5lines.png') no-repeat center center`,
                    md: `url('/img/landingpage/lines.png') no-repeat center center`,
                  },
                  backgroundSize: '100% 100% !important',
                  height: { xs: 80, md: 131 },
                  width: { xs: 240, md: 'auto' },
                }}
              >
                <Box>
                  <Typography
                    fontSize={{ xs: 20, sm: 24, md: 26, lg: 32 }}
                    fontFamily="MadeOuterSans !important"
                  >
                    {t.des1}
                  </Typography>
                  <Typography fontSize={{ xs: 12, md: 14 }} color="rgba(255,255,255,0.8)">
                    {t.des2}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
          <Link to="/trade">
            <Button
              variant="contained"
              color="primary"
              size={isMobile ? 'large' : 'huge'}
              sx={{
                borderRadius: '4px',
                width: { xs: '80vw', md: 280 },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  bottom: -20,
                  width: 0,
                  height: 0,
                  border: '20px solid transparent',
                  borderTopWidth: 15,
                  borderLeftColor: '#0f0f0f',
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  right: 0,
                  top: -20,
                  width: 0,
                  height: 0,
                  border: '20px solid transparent',
                  borderBottomWidth: 15,
                  borderRightColor: '#0f0f0f',
                },
              }}
            >
              {t('home.exhibit.Tradenow')}
            </Button>
          </Link>
        </Stack>
      </Container>
      <Box
        sx={{
          width: '100%',
          height: 'fit-content',
          backgroundSize: 'cover !important',
          background: {
            xs: '',
            md: "url('/img/landingpage/tradingBg.png') no-repeat",
          },
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 200 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Container maxWidth="lg" sx={{ marginBottom: 20 }}>
            <Typography
              fontSize={{ xs: 24, md: 32, lg: 44 }}
              fontWeight={700}
              sx={{
                marginBottom: 4,
                textAlign: 'center',
              }}
            >
              {t('home.exhibit.whyTradingNuDEX')}
            </Typography>
            <Grid container spacing={3}>
              {tradingItems.map((t, i) => (
                <Grid
                  key={i}
                  size={{ xs: 12, sm: 6, md: 4 }}
                  p={4}
                  sx={{
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundImage: `url('/img/landingpage/tradingBg/${i + 1}.png')`,
                    aspectRatio: { xs: '1.015', md: '0.947' },
                    transition: 'background-image 0.5s ease',
                    '&:hover': {
                      backgroundImage: `url('/img/landingpage/tradingBg/hover${i + 1}.png')`,
                    },
                  }}
                >
                  <Stack direction="column" height={'100%'}>
                    <Box sx={{ marginTop: { xs: '58%', md: '65%' } }}>
                      <Typography
                        fontSize={18}
                        textAlign={{ xs: 'center', md: 'left' }}
                        fontWeight={700}
                        marginBottom={1.5}
                      >
                        {t.name}
                      </Typography>
                      <Typography
                        fontSize={14}
                        textAlign={{ xs: 'center', md: 'left' }}
                        color="rgba(255,255,255,0.7)"
                      >
                        {t.hoverDes}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Container>
        </motion.div>
      </Box>
      {isMobile ? (
        <RoadmapMobileComp roadmaps={roadmaps} roadStep={roadStep} />
      ) : (
        <RoadmapComp roadmaps={roadmaps} roadStep={roadStep} />
      )}

      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 200 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Typography
            fontSize={{ xs: 24, md: 32, lg: 44 }}
            fontWeight={700}
            textAlign={'center'}
            sx={{
              marginTop: 10,
              marginBottom: 4,
            }}
          >
            {t('home.exhibit.mediaMentions')}
          </Typography>
          <Typography
            textAlign={'center'}
            fontSize={18}
            lineHeight={'30px'}
            color="rgba(255,255,255,0.7)"
          >
            {t('home.exhibit.mediaContent')}
          </Typography>
          <Stack
            justifyContent={'space-between'}
            alignItems={'center'}
            spacing={{ xs: '18px', md: '12px' }}
            width={{ xs: '100%', md: 900 }}
            direction={{ xs: 'column', md: 'row' }}
            sx={{
              marginX: 'auto',
              marginTop: 10,
              marginBottom: 3,
            }}
          >
            <MediaItem
              width={242}
              imgName="advfn"
              linkSrc="https://uk.advfn.com/stock-market/COIN/BTCUSD/share-news/NuDEX-Announces-Closed-Beta-Mainnet-Launch-Merging-CEX-Efficiency-with-Self-Cus/95588730"
            />
            <MediaItem
              width={332}
              imgName="crypto"
              linkSrc="https://cryptoslate.com/press-releases/nudex-announces-closed-beta-mainnet-launch-merging-cex-efficiency-with-self-custody-security/"
            />
            <MediaItem
              width={293}
              imgName="coin"
              linkSrc="https://coinpaper.com/7888/nu-dex-announces-closed-beta-mainnet-launch-merging-cex-efficiency-with-self-custody-security"
            />
          </Stack>
          <Stack
            justifyContent={'space-between'}
            alignItems={'center'}
            width={{ xs: '100%', md: 900 }}
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: '18px' }}
            sx={{
              marginX: 'auto',
              flexDirection: 'column',
            }}
          >
            <MediaItem
              width={438}
              imgName="chain"
              linkSrc="https://chainwire.org/2025/03/07/nudex-announces-closed-beta-mainnet-launch-merging-cex-efficiency-with-self-custody-security/"
            />
            <MediaItem
              width={402}
              imgName="business"
              linkSrc="https://markets.businessinsider.com/news/currencies/nudex-announces-closed-beta-mainnet-launch-merging-cex-efficiency-with-self-custody-security-1034454054"
            />
          </Stack>
        </motion.div>
      </Container>
      <Box
        sx={{
          width: '100%',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 200 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className=" w-full"
        >
          <Partnership />
        </motion.div>
      </Box>
      <motion.div
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Container maxWidth="lg" sx={{ marginBottom: 10 }}>
          <Typography
            fontSize={{ xs: 24, md: 32, lg: 44 }}
            fontWeight={700}
            textAlign={'center'}
            sx={{
              marginTop: { xs: 5, md: 15 },
              marginBottom: 4,
            }}
          >
            {t('home.exhibit.nuDEXMoments')}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between">
            <Box
              sx={{
                flex: 1,
              }}
            >
              <img src="/img/landingpage/moment/moment1.png" width={'100%'} />
            </Box>
            <Box
              sx={{
                flex: 1.45,
              }}
            >
              <Stack
                direction={{
                  xs: 'column-reverse',
                  md: 'column',
                }}
                justifyContent="space-between"
                spacing={2}
              >
                <Stack
                  direction={{ xs: 'column-reverse', md: 'row' }}
                  justifyContent="center"
                  spacing={2}
                >
                  <Box sx={{ flex: 1, borderRadius: '16px', overflow: 'hidden' }}>
                    <img src="/img/landingpage/moment/moment2.png" width={'100%'} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <img src="/img/landingpage/moment/moment3.png" width={'100%'} />
                  </Box>
                </Stack>
                <img src="/img/landingpage/moment/moment4.png" width={'100%'} />
              </Stack>
            </Box>
          </Stack>
        </Container>
      </motion.div>
    </Stack>
  )
}

export default LandingPage
