import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { Stack, Box, Typography, Link, styled } from '@mui/material'

import './footer.style.scss'
import NudexLogo from './NudexLogo'

import FooterRightLogo from '@/assets/img/landingpage/footer-right.png'
import Icon from '@/components/public/icon'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const CustomLink = styled(Link)(() => ({
  color: '#fff',
  background: '#262626',
  width: '28px',
  height: '28px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '50%',
}))

const NudexFooter = () => {
  const { t } = useTranslation()
  // 添加H5样式
  const { isMobile, size } = useEnvironmentDetection()
  // TODO pc 根据界面大小展示不同的内容  size.width
  return (
    <Stack
      justifyContent={'center'}
      alignItems={'center'}
      zIndex={2}
      sx={{
        gap: { xs: 2, md: 10 },
        padding: { xs: '30px 16px', md: '53px 40px' },
        borderTop: { xs: 'none', sm: '1px solid #1f1f1f' },
      }}
      direction={'row'}
    >
      <Stack
        direction={isMobile ? 'column' : 'row'}
        justifyContent={'space-between'}
        sx={{
          width: '100%',
        }}
      >
        <Stack
          justifyContent={'flex-start'}
          alignItems={'flex-start'}
          sx={{
            gap: 2,
            width: { xs: '100%', md: '50%' },
            marginTop: 2,
          }}
        >
          <NudexLogo />
          {isMobile && (
            <Typography color="secondary" fontSize={16}>
              {' '}
              {t('footer.nudexRights')}
            </Typography>
          )}

          <Stack
            alignItems={'center'}
            gap={6}
            sx={{
              width: isMobile ? '100%' : 'auto',
              margin: '20px 0',
            }}
            direction={'row'}
          >
            {!isMobile && (
              <Typography color="secondary" fontSize={16}>
                2025 NuDEX. {t('footer.nudexRights')}
              </Typography>
            )}

            <Link
              href="/terms-of-service"
              rel="noopener noreferrer"
              target="_blank"
              underline="none"
              color="#fff"
            >
              {t('footer.termsConditions')}
            </Link>
            <Link
              href="/privacy-policy"
              rel="noopener noreferrer"
              target="_blank"
              underline="none"
              color="#fff"
            >
              {t('footer.privacy')}
            </Link>
          </Stack>
        </Stack>
        <Stack
          direction={'column'}
          justifyContent={isMobile ? 'center' : 'flex-start'}
          alignItems={isMobile ? 'center' : 'flex-start'}
          gap={{ xs: 2, md: 2 }}
        >
          <Stack
            direction={'row'}
            justifyContent={{ xs: 'space-between', md: 'flex-start' }}
            alignItems={'center'}
            sx={{
              gap: { xs: 0, md: 2 },
              width: { xs: '100%', md: 'auto' },
            }}
          >
            <img src={FooterRightLogo} alt="" width={44} />
            <CustomLink
              href="https://t.me/nudex_official"
              target="_blank"
              rel="noreferrer"
              underline="none"
              color="#fff"
            >
              <Icon name="tg" height={16} width={16} />
            </CustomLink>
            <CustomLink
              href="https://discord.com/invite/dAey4fDwCe"
              target="_blank"
              rel="noreferrer"
              underline="none"
              color="#fff"
            >
              <Icon name="discord" height={16} width={16} />
            </CustomLink>
            <CustomLink
              href="https://x.com/nudex_official "
              target="_blank"
              rel="noreferrer"
              underline="none"
              color="#fff"
            >
              <Icon name="x" height={14} width={14} />
            </CustomLink>
            <CustomLink
              href="https://www.linkedin.com/company/nuvo-technology/ "
              target="_blank"
              rel="noreferrer"
              underline="none"
              color="#fff"
            >
              <Icon name="ins" height={14} width={14} />
            </CustomLink>
            <CustomLink
              href="https://medium.com/@nudex"
              target="_blank"
              rel="noreferrer"
              underline="none"
              color="#fff"
            >
              <Icon name="medium" height={16} width={16} />
            </CustomLink>
            <CustomLink
              href="https://www.youtube.com/@nudex_official"
              target="_blank"
              rel="noreferrer"
              color="#fff"
              underline="none"
            >
              <Icon name="youtube" height={16} width={16} />
            </CustomLink>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  )
}

const NudexFooterLite = () => {
  const { t } = useTranslation()
  return (
    <Box className="nudex-footer-lite">
      <Typography>{t('footer.nudexRights')}</Typography>
    </Box>
  )
}
function IndexRC() {
  const location = useLocation()
  const showLite = useMemo(() => {
    return ['/trade'].some((path) => location.pathname.startsWith(path))
  }, [location.pathname])

  if (showLite) {
    return <NudexFooterLite />
  }
  return <NudexFooter />
}
export default React.memo(IndexRC)
