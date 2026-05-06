import { Box, Link, Typography } from '@mui/material'
import { Stack } from '@mui/system'
import { useTranslation } from 'react-i18next'

import 'animate.css'
import useAnimationObserver from '@/hooks/useAnimationObserver'
import bg from '@/assets/img/goat/banner@2x.png'
import mask from '@/assets/img/goat/mask@2x.png'
import button from '@/assets/img/goat/button@2x.png'
import buttonHover from '@/assets/img/goat/button-hover@2x.png'
import GTE from '@/assets/img/goat/GTE@2x.png'
import ER from '@/assets/img/goat/ER@2x.png'
import UB from '@/assets/img/goat/UB@2x.png'
import TradeToEarnImg from '@/assets/img/goat/trade-to-earn@2x.png'
import GrabYourShareImg from '@/assets/img/goat/grab-your-share@2x.png'
import Img01 from '@/assets/img/goat/01@2x.png'
import Img02 from '@/assets/img/goat/02@2x.png'
import Img03 from '@/assets/img/goat/03@2x.png'
import Img04 from '@/assets/img/goat/04@2x.png'

const RuleHeader = ({ children, width }) => {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        width,
        height: 53,
        borderRadius: '14px',
        color: '#fff',
        fontSize: 18,
        fontWeight: 500,
        px: 2,
        background: 'linear-gradient(137.46deg, #18EFFF -16.44%, #4F8AFF 13.83%, #8E18FF 73.47%)',
        boxShadow: '0px 10px 0px 0px #fff',
      }}
    >
      {children}
    </Stack>
  )
}

const RuleItem = ({ children, width, align, level, last }) => {
  return (
    <Stack
      alignItems={align}
      justifyContent="center"
      sx={{
        width,
        height: 53,
        px: 2,
        background: '#fff',
        borderBottomLeftRadius: last ? '14px' : '',
        borderBottomRightRadius: last ? '14px' : '',
      }}
    >
      <Typography fontSize={15} fontWeight={500}>
        {level && (
          <Typography component="span" fontWeight={700}>
            Level {level}&nbsp;
          </Typography>
        )}
        {level && '('}
        {children}
        {level && ')'}
      </Typography>
    </Stack>
  )
}

export default function GoatOnePiece() {
  useAnimationObserver({
    wrapper: '.section-2',
    targets: [
      { target: '.section-2-1', animation: 'animate__fadeIn animate__delay-500ms' },
      {
        target: '.section-2-2',
        animation: 'animate__fadeIn animate__delay-1s',
      },
      {
        target: '.section-2-3',
        animation: 'animate__fadeIn animate__delay-1500ms',
      },
      {
        target: '.section-2-4',
        animation: 'animate__fadeIn animate__delay-1500ms',
      },
      {
        target: '.section-2-5',
        animation: 'animate__fadeIn animate__delay-2s',
      },
      {
        target: '.section-2-6',
        animation: 'animate__fadeIn animate__delay-2500ms',
      },
      {
        target: '.section-2-7',
        animation: 'animate__fadeIn animate__delay-3s',
      },
      {
        target: '.section-2-8',
        animation: 'animate__fadeIn animate__delay-3500ms',
      },
    ],
  })

  useAnimationObserver({
    wrapper: '.section-3',
    targets: [
      { target: '.section-3-1', animation: 'animate__fadeIn animate__delay-500ms' },
      { target: '.section-3-2', animation: 'animate__fadeIn animate__delay-1s' },
      { target: '.section-3-3', animation: 'animate__fadeIn animate__delay-1500ms' },
    ],
  })
  const { t } = useTranslation()

  const section1Images = [
    { img: GTE, width: 228 },
    { img: ER, width: 214 },
    { img: UB, width: 190 },
  ]
  const section1List = t('goat:section1.list', { returnObjects: true }).map((item, index) => ({
    ...item,
    img: section1Images[index].img,
    width: section1Images[index].width,
  }))
  const levelNames = t('goat:section3.table.levels', { returnObjects: true })
  const levels = [
    {
      name: 'Stardust',
      amplificaton: '-',
      nustar: 1,
    },
    {
      name: 'Meteor',
      amplificaton: '20%',
      nustar: 1.2,
    },
    {
      name: 'Nubula',
      amplificaton: '30%',
      nustar: 1.3,
    },
    {
      name: 'Supernova',
      amplificaton: '40%',
      nustar: 1.4,
    },
    {
      name: 'Galaxy Explorer',
      amplificaton: '50%',
      nustar: 1.5,
    },
    {
      name: 'Cosmic Voyager',
      amplificaton: '60%',
      nustar: 1.6,
    },
    {
      name: 'Solar Pioneer',
      amplificaton: '70%',
      nustar: 1.7,
    },
    {
      name: 'Stellar Pathfinder',
      amplificaton: '80%',
      nustar: 1.8,
    },
    {
      name: 'Astral Navigator',
      amplificaton: '90%',
      nustar: 1.9,
    },
    {
      name: 'Universal Legends',
      amplificaton: '100%',
      nustar: 2,
    },
  ].map((level, index) => ({
    ...level,
    name: levelNames[index],
  }))

  const images = [Img01, Img02, Img03, Img04]
  const rules = t('goat:section3.list', { returnObjects: true }).map((rule, index) => ({
    ...rule,
    img: images[index],
  }))

  return (
    <Box
      sx={{
        background: 'linear-gradient(0deg, #efebf0 0%, #fff 100%)',
        width: '100%',
        minWidth: 1440,
        height: '100%',
        color: '#000',
      }}
    >
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          background: `url(${bg}) no-repeat center center`,
          backgroundSize: 'auto 100%',
          width: '100%',
          height: 779,
        }}
      >
        <Stack
          alignItems="center"
          justifyContent="center"
          sx={{
            color: '#fff',
            background: `url(${mask}) no-repeat center center`,
            backgroundSize: '100% 100%',
            width: 1345,
            height: 612,
          }}
        >
          <Typography
            fontSize={60}
            lineHeight={1.133}
            fontFamily="Aldrich !important"
            fontWeight={400}
            textAlign="center"
            textTransform="capitalize"
            mb={3}
            sx={{
              whiteSpace: 'pre-line',
              letterSpacing: 0,
              WebkitTextStroke: '1px #fff',
              textShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)',
            }}
          >
            {t('goat:slogan')}
          </Typography>
          <Typography fontSize={20} fontWeight={400} textAlign="center" textTransform="capitalize">
            {t('goat:slogan2')}
          </Typography>
        </Stack>
      </Stack>

      <Stack direction="row" justifyContent="center" alignItems="center" sx={{ py: 10 }}>
        <Box sx={{ width: 1200, background: '#fff', borderRadius: 8, p: 6 }} className="section-2">
          <Stack direction="row" justifyContent="space-between">
            <Box width={523}>
              <Typography
                fontSize={40}
                lineHeight={1.2}
                fontWeight={700}
                textTransform="uppercase"
                className="section-2-1"
              >
                {t('goat:section1.title')}
              </Typography>
              <Typography fontSize={16} fontWeight={400} mt={2} className="section-2-2">
                {t('goat:section1.text1')}
              </Typography>
            </Box>
            <Box width={486}>
              <Typography fontSize={16} fontWeight={400} className="section-2-3">
                {t('goat:section1.text2')}
              </Typography>
              <Typography fontSize={16} fontWeight={400} mt={1} className="section-2-4">
                {t('goat:section1.text3')}
              </Typography>
              <Link
                href="https://one-piece.devnet.goat.network/home"
                target="_blank"
                sx={{ textDecoration: 'none' }}
              >
                <Box
                  sx={{
                    width: 196,
                    height: 56,
                    background: `url(${button}) no-repeat center center`,
                    backgroundSize: '100% 100%',
                    fontSize: 18,
                    fontWeight: 700,
                    fontFamily: 'Inter',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    mt: 3,
                    transition: 'background-image 0.3s ease',
                    '&:hover': {
                      backgroundImage: `url(${buttonHover})`,
                    },
                  }}
                  className="section-2-5"
                >
                  {t('goat:section1.button')}
                </Box>
              </Link>
            </Box>
          </Stack>
          <Stack direction="row" justifyContent="space-between" mt={8}>
            {section1List.map((item, index) => (
              <Stack
                key={index}
                direction="column"
                alignItems="center"
                sx={{ width: 344, borderRadius: 5, p: 4, background: '#f8f8fa' }}
                className={`section-2-${index + 6}`}
              >
                <Typography fontSize={20} fontWeight={700}>
                  {item.title}
                </Typography>
                <Typography fontSize={14} fontWeight={400} textAlign="center" mt={1.5}>
                  {item.text}
                </Typography>
                <Box mt={index === 0 ? 4 : 'auto'}>
                  <img src={item.img} alt={item.title} width={item.width} />
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Stack>

      <Box className="section-3" sx={{ display: 'none' }}>
        <Typography
          fontSize={40}
          lineHeight={1.2}
          fontWeight={700}
          textTransform="uppercase"
          textAlign="center"
          py={5}
          className="section-3-1"
        >
          {t('goat:section2.title')}
        </Typography>

        <Stack direction="column" alignItems="center" sx={{ background: '#fff', py: 4 }} gap={6}>
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            gap={10}
            sx={{ width: 1200, px: 8 }}
          >
            <Stack direction="column" gap={2} px={5} className="section-3-2">
              <Typography fontSize={30} fontWeight={700}>
                {t('goat:section2.list.0.title')}
              </Typography>
              <Typography fontSize={16} fontWeight={400}>
                {t('goat:section2.list.0.text')}
              </Typography>
            </Stack>
            <Box>
              <img src={TradeToEarnImg} alt="Trade to Earn" width={550} />
            </Box>
          </Stack>
          <Stack
            direction="row-reverse"
            justifyContent="center"
            alignItems="center"
            gap={10}
            sx={{ width: 1200, px: 8 }}
          >
            <Stack direction="column" alignItems="center" gap={2} px={5} className="section-3-3">
              <Typography fontSize={30} fontWeight={700}>
                {t('goat:section2.list.1.title')}
              </Typography>
              <Typography fontSize={16} fontWeight={400}>
                {t('goat:section2.list.1.text')}
              </Typography>
            </Stack>
            <Box>
              <img src={GrabYourShareImg} alt="Grab Your Share" width={550} />
            </Box>
          </Stack>
        </Stack>
      </Box>

      <Stack
        direction="row"
        justifyContent="center"
        alignItems="center"
        sx={{ py: 15, display: 'none' }}
      >
        <Stack direction="row" gap={10} sx={{ width: 1200 }}>
          <Box sx={{ width: 540, borderRadius: 5, border: '1px solid #dcdde1', p: 2 }}>
            <Stack direction="row" gap={0.5}>
              <RuleHeader width={236}>{t('goat:section3.table.header.0')}</RuleHeader>
              <RuleHeader width={150}>{t('goat:section3.table.header.1')}</RuleHeader>
              <RuleHeader width={114}>{t('goat:section3.table.header.2')}</RuleHeader>
            </Stack>
            <Stack gap={0.5}>
              {levels.map((level, index) => (
                <Stack key={level.name} direction="row" gap={0.5}>
                  <RuleItem
                    width={236}
                    align="flex-start"
                    level={index + 1}
                    last={index === levels.length - 1}
                  >
                    {level.name}
                  </RuleItem>
                  <RuleItem width={150} align="center" last={index === levels.length - 1}>
                    {level.amplificaton}
                  </RuleItem>
                  <RuleItem width={114} align="center" last={index === levels.length - 1}>
                    {level.nustar}
                  </RuleItem>
                </Stack>
              ))}
            </Stack>
          </Box>
          <Box flex={1}>
            <Typography
              fontSize={40}
              fontWeight={700}
              lineHeight={1.2}
              textTransform="uppercase"
              pb={2}
            >
              {t('goat:section3.title')}
            </Typography>
            {rules.map((rule) => (
              <Stack
                key={rule.title}
                direction="row"
                alignItems="center"
                gap={7}
                sx={{ borderBottom: '1px solid #DBDADF', pt: 4, pb: 2.5 }}
              >
                <img src={rule.img} width={60} />
                <Stack direction="column" gap={1} flex={1}>
                  <Typography fontSize={24} fontWeight={700}>
                    {rule.title}
                  </Typography>
                  <Typography fontSize={16} fontWeight={400}>
                    {rule.description}
                  </Typography>
                </Stack>
              </Stack>
            ))}
          </Box>
        </Stack>
      </Stack>
    </Box>
  )
}
