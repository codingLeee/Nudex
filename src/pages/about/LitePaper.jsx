import {
  Box,
  Container,
  Typography,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  styled,
  Grid2 as Grid,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useMemo } from 'react'

import Pyramid from '@/assets/img/pyramid@2x.png'

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: '#1f1f1f',
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}))

const StyledTableCell = styled(TableCell)(() => ({
  border: 'none',
  fontSize: { xs: 12, sm: 14 },
}))

export default function LitePaper() {
  const { t } = useTranslation()

  const sections = [
    {
      title: t('litepaper:abstract'),
      content: t('litepaper:abstractContent'),
    },
    {
      title: t('litepaper:ecosystemOverview'),
      content: t('litepaper:ecosystemOverviewContent'),
    },
    {
      title: t('litepaper:challenges'),
      content: t('litepaper:challengesContent'),
    },
    {
      title: t('litepaper:projectVision'),
      content: t('litepaper:projectVisionContent'),
    },
  ]

  const featList = useMemo(() => {
    return Array.from({ length: 12 }, (_, index) => ({
      title: t(`litepaper:featList.${index + 1}-title`),
      content: t(`litepaper:featList.${index + 1}-content`),
    }))
  }, [t])

  const sections2 = [
    {
      title: t('litepaper:technicalArchitecture'),
      content: t('litepaper:technicalArchitectureContent'),
    },
    {
      title: t('litepaper:userAcquisition'),
      content: t('litepaper:userAcquisitionContent'),
    },
    {
      title: t('litepaper:securityMeasures'),
      content: t('litepaper:securityMeasuresContent'),
    },
    {
      title: t('litepaper:tokenomics'),
      content: t('litepaper:tokenomicsContent'),
    },
  ]

  return (
    <Container maxWidth="lg" sx={{ mb: 10 }}>
      <Typography
        fontSize={{ xs: 32, sm: 56 }}
        fontWeight={500}
        align="center"
        sx={{ mt: { xs: 2, sm: 8 } }}
      >
        {t('litepaper:title')}
      </Typography>
      <Typography
        fontSize={16}
        fontWeight={500}
        align="center"
        sx={{ mt: 1, mb: { xs: 4, sm: 8 } }}
      >
        {t('litepaper:version')}
      </Typography>
      {sections.map((section, index) => (
        <Box key={index} sx={{ mt: 4 }}>
          <Typography fontSize={{ xs: 16, sm: 24 }} fontWeight={500}>
            {section.title}
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16 }} fontWeight={500} color="text.secondary" mt={2}>
            {section.content}
          </Typography>
        </Box>
      ))}

      <Typography fontSize={{ xs: 16, sm: 24 }} fontWeight={500} mt={4}>
        {t('litepaper:features')}
      </Typography>

      {featList.map((feat, index) => (
        <Box key={index} sx={{ mt: 4 }}>
          <Typography fontSize={16} fontWeight={500}>
            {feat.title}
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16 }} fontWeight={500} color="text.secondary" mt={2}>
            {feat.content}
          </Typography>
        </Box>
      ))}

      {sections2.map((section, index) => (
        <Box key={index} sx={{ mt: 4 }}>
          <Typography fontSize={{ xs: 16, sm: 24 }} fontWeight={500}>
            {section.title}
          </Typography>
          <Typography
            fontSize={{ xs: 12, sm: 16 }}
            fontWeight={500}
            color="text.secondary"
            mt={2}
            sx={{ whiteSpace: 'pre-line' }}
          >
            {section.content}
          </Typography>
        </Box>
      ))}

      <Stack direction="column" alignItems="center" sx={{ mt: 4 }} gap={6}>
        <Typography fontSize={{ xs: 16, sm: 36 }} fontWeight={500} mt={4} align="center">
          {t('litepaper:investmentRoundsOverview')}
        </Typography>
        <Box>
          {t('litepaper:rounds', { returnObjects: true }).map((round, index) => (
            <Stack
              key={index}
              direction="row"
              spacing={2}
              sx={{
                pb: 4,
                position: 'relative',
                zIndex: 2,
                '&:not(:last-child)::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 12,
                  width: '1px',
                  height: '100%',
                  backgroundColor: '#404040',
                  zIndex: -1,
                },
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="center"
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                }}
              >
                <Typography fontSize={16} fontWeight={500} color="text.contrast">
                  {index + 1}
                </Typography>
              </Stack>
              <Box key={index}>
                <Typography fontSize={{ xs: 16, sm: 20 }} fontWeight={500} lineHeight={1}>
                  {round.title}
                </Typography>
                <Typography
                  fontSize={{ xs: 12, sm: 16 }}
                  fontWeight={500}
                  color="text.secondary"
                  mt={1}
                >
                  {round.content}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Box>
      </Stack>

      <Stack direction="column" sx={{ mt: 4 }} gap={6}>
        <Typography fontSize={{ xs: 16, sm: 36 }} fontWeight={500} mt={4} align="center">
          {t('litepaper:tokenDistribution')}
        </Typography>
        <Box sx={{ position: 'relative', ml: { xs: 0, sm: 20 } }}>
          <Box sx={{ width: { xs: 200, sm: 520 } }}>
            <img src={Pyramid} alt="pyramid" width="100%" />
          </Box>
          <Box
            sx={{
              position: 'absolute',
              top: { xs: -1, sm: -4 },
              left: { xs: 120, sm: 330 },
            }}
          >
            {t('litepaper:breakdown', { returnObjects: true }).map((item, index) => (
              <Box
                key={index}
                sx={{
                  height: { xs: 41, sm: 108 },
                  borderBottom: '1px solid #404040',
                  ml: { xs: `${index * 20}px`, sm: `${index * 50}px` },
                  pl: { xs: 3, sm: 5 },
                  '&:last-child': {
                    borderBottom: 'none',
                  },
                }}
              >
                <Typography fontSize={{ xs: 12, sm: 20 }} fontWeight={500} pt={{ xs: 0, sm: 3.5 }}>
                  {item.title}
                </Typography>
                <Typography fontSize={{ xs: 12, sm: 20 }} fontWeight={500} pt={{ xs: 0, sm: 1 }}>
                  {item.content}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Stack>

      <Stack direction="column" sx={{ mt: 4 }} gap={6}>
        <Typography fontSize={{ xs: 16, sm: 36 }} fontWeight={500} mt={4} align="center">
          {t('litepaper:unlockSchedule')}
        </Typography>
        <Box>
          <TableContainer>
            <Table sx={{ border: '1px solid #404040' }}>
              <TableHead>
                <TableRow>
                  <StyledTableCell>{t('litepaper:table:category')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:tge')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:cliff')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:unlockDuration')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:unlockCycle')}</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <StyledTableRow>
                  <StyledTableCell>{t('litepaper:table:seed')}</StyledTableCell>
                  <StyledTableCell>5%</StyledTableCell>
                  <StyledTableCell>12 {t('litepaper:table:months')}</StyledTableCell>
                  <StyledTableCell>24 {t('litepaper:table:months')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:monthly')}</StyledTableCell>
                </StyledTableRow>
                <StyledTableRow>
                  <StyledTableCell>{t('litepaper:table:preA')}</StyledTableCell>
                  <StyledTableCell>5%</StyledTableCell>
                  <StyledTableCell>6 {t('litepaper:table:months')}</StyledTableCell>
                  <StyledTableCell>12 {t('litepaper:table:months')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:monthly')}</StyledTableCell>
                </StyledTableRow>
                <StyledTableRow>
                  <StyledTableCell>{t('litepaper:table:privateA')}</StyledTableCell>
                  <StyledTableCell>10%</StyledTableCell>
                  <StyledTableCell>6 {t('litepaper:table:months')}</StyledTableCell>
                  <StyledTableCell>24 {t('litepaper:table:months')}</StyledTableCell>
                  <StyledTableCell>{t('litepaper:table:monthly')}</StyledTableCell>
                </StyledTableRow>
                <StyledTableRow>
                  <StyledTableCell>{t('litepaper:table:ieo')}</StyledTableCell>
                  <StyledTableCell>100%</StyledTableCell>
                  <StyledTableCell></StyledTableCell>
                  <StyledTableCell></StyledTableCell>
                  <StyledTableCell></StyledTableCell>
                </StyledTableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Typography fontSize={{ xs: 12, sm: 16 }} fontWeight={500} color="text.secondary" mt={3}>
            {t('litepaper:table:note')}
          </Typography>
        </Box>
      </Stack>

      <Stack direction="column" sx={{ mt: 4 }} gap={6}>
        <Typography fontSize={{ xs: 16, sm: 36 }} fontWeight={500} mt={4} align="center">
          {t('litepaper:tokenUtility')}
        </Typography>
        <Box>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: '', sm: 'center' }}
            gap={3}
          >
            {t('litepaper:tokenUtilityList', { returnObjects: true }).map((item, index) => (
              <Box key={index} sx={{ background: '#262626', p: { xs: 1.5, sm: 3 }, flex: 1 }}>
                <Typography fontSize={{ xs: 16, sm: 20 }} fontWeight={500}>
                  {item.title}
                </Typography>
                <Typography
                  fontSize={{ xs: 12, sm: 16 }}
                  fontWeight={500}
                  lineHeight={1.2}
                  color="text.secondary"
                  mt={1}
                >
                  {item.content}
                </Typography>
              </Box>
            ))}
          </Stack>
          <Typography fontSize={{ xs: 12, sm: 16 }} fontWeight={500} color="text.secondary" mt={3}>
            {t('litepaper:tokenUtilityContent')}
          </Typography>
        </Box>
      </Stack>

      <Stack direction="column" sx={{ mt: 4 }} gap={6}>
        <Typography fontSize={{ xs: 16, sm: 36 }} fontWeight={500} mt={4} align="center">
          {t('litepaper:liquidity')}
        </Typography>
        <Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" gap={3}>
            {t('litepaper:liquidityList', { returnObjects: true }).map((item, index) => (
              <Stack
                direction="column"
                alignItems="stretch"
                key={index}
                sx={{ border: '1px solid #404040', p: 3, flex: 1, alignSelf: 'stretch' }}
              >
                <Typography fontSize={{ xs: 24, sm: 40 }} fontWeight={500} align="center">
                  {item.data}
                </Typography>
                <Typography fontSize={{ xs: 16, sm: 20 }} fontWeight={500} align="center">
                  {item.title}
                </Typography>
                <Typography
                  fontSize={{ xs: 12, sm: 16 }}
                  fontWeight={500}
                  lineHeight={1.2}
                  color="text.secondary"
                  mt={1}
                  align="center"
                >
                  {item.content}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Typography fontSize={{ xs: 12, sm: 16 }} fontWeight={500} color="text.secondary" mt={3}>
            {t('litepaper:tokenUtilityContent')}
          </Typography>
        </Box>
      </Stack>

      <Stack direction="column" sx={{ mt: 4 }} gap={6}>
        <Typography fontSize={{ xs: 16, sm: 36 }} fontWeight={500} mt={4} align="center">
          {t('litepaper:strategicAllocations')}
        </Typography>
        <Grid container spacing={3}>
          {t('litepaper:strategicList', { returnObjects: true }).map((item, index) => (
            <Grid
              size={{ xs: 12, sm: 6 }}
              key={index}
              sx={{ background: '#262626', p: { xs: 1.5, sm: 3 } }}
            >
              <Stack direction="column" gap={0}>
                <Typography fontSize={{ xs: 16, sm: 20 }} fontWeight={500}>
                  {item.title}
                </Typography>
                <Typography fontSize={{ xs: 12, sm: 16 }} fontWeight={500} color="text.secondary">
                  {item.content}
                </Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Stack>

      {t('litepaper:section3', { returnObjects: true }).map((section, index) => (
        <Box key={index} sx={{ mt: 4 }}>
          <Typography fontSize={{ xs: 16, sm: 24 }} fontWeight={500}>
            {section.title}
          </Typography>
          <Typography
            fontSize={{ xs: 12, sm: 16 }}
            fontWeight={500}
            color="text.secondary"
            mt={2}
            sx={{ whiteSpace: 'pre-line' }}
          >
            {section.content}
          </Typography>
        </Box>
      ))}
    </Container>
  )
}
