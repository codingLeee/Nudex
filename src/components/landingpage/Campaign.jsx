import { Box, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

import BgPng from '@/assets/img/campaign/bg.png'
import BgPng1 from '@/assets/img/campaign/three-tra.png'
import BgH5Png from '@/assets/img/campaign/h-bg.png'
import OneTraPng from '@/assets/img/campaign/one-tra.png'

export default function Campaign() {
  const gradientText = {
    background:
      'linear-gradient(90deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.8) 11%, #FFFFFF 49.5%, rgba(255, 255, 255, 0.8) 88%, rgba(255, 255, 255, 0.6) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  }

  return (
    <Link
      to="/blog/welcome-to-nudex-mainnet-your-early-access-starts-in-one-day"
      style={{ display: 'block', width: '100%' }}
    >
      <Box
        sx={{
          mt: 5.25,
          width: '100%',
          pt: 3,
          pb: 1.5,
          px: { xs: 3, sm: 13.75 },
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: {
            xs: `url(${BgH5Png}), url(${OneTraPng})`,
            md: `url(${BgPng}), url(${BgPng1})`,
          },
          backgroundSize: {
            xs: 'cover, 20%',
            md: 'cover, 20%',
          },
          backgroundPosition: {
            xs: 'center, right 5% bottom 5%',
            md: 'center, right 10% center',
          },
          backgroundRepeat: 'no-repeat, no-repeat',
        }}
      >
        <Stack direction="column" spacing={1.5}>
          <Stack
            direction="column"
            spacing={1.25}
            width={{
              xs: '100%',
              md: 'max-content',
            }}
          >
            <Typography fontSize={{ xs: 16, sm: 20 }} fontWeight={700} sx={gradientText}>
              Join the NuDEX Mainnet Deposit Rush!
            </Typography>
            <Typography fontSize={{ xs: 12, sm: 13 }} sx={gradientText}>
              Deposit ≥ 100 USDT and Earn 3 USDT Bonus – Limited Time Offer!
            </Typography>
          </Stack>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'start', sm: 'center' }}
            spacing={0.5}
            sx={{
              width: { xs: 152, sm: 'max-content' },
              padding: { xs: '6px 0', sm: '6px 11px' },
              borderRadius: '30px',
              border: '1px solid transparent',
              background: 'transparent',
              position: 'relative',
              '&::before': {
                display: { xs: 'none', sm: 'block' },
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                borderRadius: '30px',
                padding: '1px',
                background:
                  'linear-gradient(93.75deg, rgba(255, 255, 255, 0.32) 2.45%, rgba(101, 101, 101, 0.32) 99.34%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              },
            }}
          >
            <Typography
              fontSize={11}
              fontWeight={700}
              lineHeight={1.2}
              color="#fff"
              component="span"
            >
              Time:
            </Typography>
            <Typography
              fontSize={11}
              fontWeight={500}
              lineHeight={1.2}
              color="#30E177"
              component="span"
            >
              Apr 3, 2025 12:00 – Apr 21, 2025 16:00 (UTC)
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </Link>
  )
}
