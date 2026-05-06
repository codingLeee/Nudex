import { Box, Typography, styled } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useCallback } from 'react'
import { Link } from 'react-router-dom'

import learn from '@/assets/js/learn.js'

const StyledLink = styled(Link)({
  textDecoration: 'none',
  color: 'inherit',
  marginBottom: '20px',
})

export default function FAQ() {
  const { i18n } = useTranslation()
  const currentLang = i18n.language

  const faq = useCallback((key) => {
    return learn.find((e) => e.list.find((e) => e.key === key))?.list.find((e) => e.key === key)
  }, [])

  return (
    <Box
      sx={{
        width: { xs: '100%', md: 'calc(100% - 80px)' },
        marginX: { xs: 0, md: 5 },
      }}
    >
      <Typography fontSize={20} fontWeight={700} sx={{ mb: 3 }}>
        FAQ
      </Typography>
      <Box
        sx={{
          fontSize: { xs: 12, md: 14 },
        }}
      >
        <StyledLink to={`/learn/detail?key=DepositCrypto`} target="_blank">
          {faq('DepositCrypto')[currentLang]}
        </StyledLink>
        <StyledLink to={`/learn/detail?key=DepositInscription`} target="_blank">
          {faq('DepositInscription')[currentLang]}
        </StyledLink>
        <StyledLink to={`/learn/detail?key=DepositNotArrive`} target="_blank">
          {faq('DepositNotArrive')[currentLang]}
        </StyledLink>
      </Box>
    </Box>
  )
}
