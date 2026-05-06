import { useTranslation } from 'react-i18next'
import { Box, Typography, styled } from '@mui/material'
import { Link } from 'react-router-dom'
import { useCallback } from 'react'

import learn from '@/assets/js/learn.js'

const StyledLink = styled(Link)({
  textDecoration: 'none',
  color: 'inherit',
  marginBottom: '20px',
})

export default function Faq() {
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
        className="text-content text-[14px]"
        sx={{
          fontSize: { xs: 12, md: 14 },
        }}
      >
        <StyledLink to={`/learn/detail?key=WithdrawCrypto`} target="_blank">
          {faq('WithdrawCrypto')[currentLang]}
        </StyledLink>
        <StyledLink to={`/learn/detail?key=WithdrawInscription`} target="_blank">
          {faq('WithdrawInscription')[currentLang]}
        </StyledLink>
        <StyledLink to={`/learn/detail?key=WithdrawalNotReceive`} target="_blank">
          {faq('WithdrawalNotReceive')[currentLang]}
        </StyledLink>
      </Box>
    </Box>
  )
}
