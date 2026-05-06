import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
  Typography,
  Button,
  Grid2 as Grid,
  TextField,
  InputAdornment,
  Container,
  Stack,
} from '@mui/material'

import learn from '@/assets/js/learn.js'
import SearchIcon from '@/assets/img/learn/search.svg'
import TutorialIcon from '@/assets/img/learn/tutorial.svg'
import BlogIcon from '@/assets/img/learn/blog.svg'
import NewsIcon from '@/assets/img/learn/news.svg'
import Empty from '@/components/basc-components/Empty'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const ButtonIcon = ({ icon, title, link }) => {
  return (
    <Button
      size="large"
      variant="outlined"
      color="secondary"
      fullWidth
      sx={{ height: { xs: 83, sm: 136 }, '&:hover': { borderColor: '#fff' } }}
      href={link}
      target="_blank"
    >
      <Stack direction="column" alignItems="center" sx={{ gap: { xs: 1, sm: 2 } }}>
        {icon}
        <Typography fontSize={{ xs: 16, sm: 24 }} fontWeight={500}>
          {title}
        </Typography>
      </Stack>
    </Button>
  )
}

const LearnPage = () => {
  const [search, setSearch] = useState('')
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const currentLang = i18n.language
  const { isMobile } = useEnvironmentDetection()

  const cats = useMemo(() => {
    return learn
      .filter((e) =>
        e.list.some((doc) =>
          (doc[currentLang] ?? doc['en-US']).toLowerCase().includes(search.toLowerCase()),
        ),
      )
      .map((e) => ({
        ...e,
        list: e.list.filter((doc) =>
          (doc[currentLang] ?? doc['en-US']).toLowerCase().includes(search.toLowerCase()),
        ),
      }))
  }, [currentLang, search])

  const detail = (key) => {
    const searchParams = new URLSearchParams()
    searchParams.set('key', key)
    navigate('/learn/detail?' + searchParams.toString())
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 0, sm: 8 } }}>
      <Typography
        fontSize={{ xs: 36, sm: 56 }}
        fontWeight={500}
        align="center"
        sx={{ my: { xs: 2, sm: 4 } }}
      >
        {t('learn.learn')}
      </Typography>
      <Stack
        direction="row"
        justifyContent="center"
        alignItems="center"
        sx={{ mb: { xs: 4, sm: 8 } }}
      >
        <TextField
          size="large"
          placeholder={t(`learn.query`)}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start" sx={{ ml: 1, mr: 2 }}>
                  <SearchIcon />
                </InputAdornment>
              ),
              sx: {
                border: '1px solid transparent',
                '&.Mui-focused ': {
                  border: '1px solid #fff',
                  borderRadius: 16,
                },
              },
            },
          }}
          sx={{
            width: 600,
            background: '#1f1f1f',
            borderRadius: 16,
            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
          }}
        />
      </Stack>

      <Stack direction="row" alignItems="center" spacing={3} sx={{ mb: { xs: 4, sm: 8 } }}>
        <ButtonIcon
          icon={<TutorialIcon height={isMobile ? 24 : 38} />}
          title={t('learn.tutorial')}
          link="https://www.youtube.com/@NuDEX_Official"
        />
        <ButtonIcon
          icon={<BlogIcon height={isMobile ? 24 : 38} />}
          title={t('learn.blog')}
          link="/blog"
          target="_self"
        />
        <ButtonIcon
          icon={<NewsIcon height={isMobile ? 24 : 38} />}
          title={t('learn.news')}
          link="https://www.nuvosphere.io/news"
        />
      </Stack>

      {cats.map((e, i) => {
        return (
          <div key={i}>
            <Typography
              fontSize={{ xs: 24, sm: 36 }}
              fontWeight={500}
              sx={{ mt: { xs: 4, sm: 8 }, mb: { xs: 2, sm: 4 } }}
            >
              {e[currentLang] ?? e['en-US']}
            </Typography>
            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {e.list.map((doc) => (
                <Grid size={{ xs: 12, sm: 4 }} key={doc.key}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => detail(doc.key)}
                    fullWidth
                    size="large"
                    sx={{
                      fontWeight: 500,
                      minHeight: { xs: 48, sm: 60 },
                      lineHeight: 'unset',
                      height: 'auto',
                      py: { xs: 1.5, sm: 2 },
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      '&:hover': { borderColor: '#fff' },
                    }}
                  >
                    {doc[currentLang] ?? doc['en-US']}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </div>
        )
      })}
      {cats.length === 0 && <Empty />}
    </Container>
  )
}

export default LearnPage
