import React, { useEffect, useState } from 'react'
import { Box, Stack, Button } from '@mui/material'
import './style.scss'
import { useTranslation } from 'react-i18next'

import InscriptionDeposit from './InscriptionDeposit'
import TokenDeposit from './TokenDeposit'
import FAQ from './FAQ'
import Tips from './Tips'

import NavBar from '@/components/dashboard/components/navbar'
import { formatToken } from '@/models/useUserStore'
import Icon from '@/components/public/icon'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const SHOW_DEPOSIT_INSCRIPTION = import.meta.env.VITE_SHOW_DEPOSIT_INSCRIPTION === 'true'

export default function DepositForm() {
  const [tabIdx, setTabIdx] = useState(0)
  const [initialToken, setInitialToken] = useState(null)
  const [initialInscription, setInitialInscription] = useState(null)
  const { t } = useTranslation()
  const navList = [
    t('public.cryptoToken'),
    SHOW_DEPOSIT_INSCRIPTION ? t('public.inscriptionToken') : null,
  ]
  const [cryptoRun, setCryptoRun] = useState(false)
  const [tokenRun, setTokenRun] = useState(false)
  const { isMobile } = useEnvironmentDetection()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tokenSymbol = params.get('tokenSymbol')
    if (window.location.href.includes('type=tokenize')) {
      setTabIdx(1)
    }
    if (window.location.href.includes('tokenType=TOKEN')) {
      setTabIdx(0)
      if (tokenSymbol) {
        setInitialToken({
          tabIdx: 0,
          token: formatToken(tokenSymbol),
          network: import.meta.env.VITE_CHAIN_ID,
        })
      }
    }
    if (window.location.href.includes('tokenType=INSCRIPTION')) {
      setTabIdx(1)
      if (tokenSymbol) {
        setInitialInscription({
          tabIdx: 1,
          token: formatToken(tokenSymbol),
        })
      }
    }
  }, [window.location])

  return (
    <Stack direction={'row'}>
      <Box
        sx={{
          width: { xs: '100%', md: '600px' },
          height: '100%',
          padding: { xs: '0', md: '10px 40px' },
          borderRight: { xs: 'none', md: '1px solid #ffffff33' },
          flexShrink: 0,
        }}
      >
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <NavBar list={navList} currentIdx={tabIdx} onChange={setTabIdx} />
          <Button
            variant="text"
            size="small"
            width="20px"
            sx={{
              color: '#fff',
              justifyContent: { xs: 'end', md: 'center' },
              padding: 0,
              marginRight: { xs: 0, md: '8px' },
            }}
            startIcon={<Icon name="Book" width={19} height={18} color="#fff" />}
            onClick={() => {
              if (tabIdx === 0) {
                setCryptoRun(true)
              } else {
                setTokenRun(true)
              }
            }}
          >
            {!isMobile && (
              <React.Fragment>
                {tabIdx === 0 ? t('deposit.cryptoGuide') : t('deposit.inscriptionGuide')}
              </React.Fragment>
            )}
          </Button>
        </Stack>
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>{<Tips tabIdx={tabIdx}></Tips>}</Box>
        {tabIdx === 0 ? (
          <TokenDeposit
            initialToken={initialToken}
            changeRun={(e) => {
              setCryptoRun(e)
            }}
            run={cryptoRun}
          />
        ) : (
          <InscriptionDeposit
            initialInscription={initialInscription}
            changeRun={(e) => {
              setTokenRun(e)
            }}
            run={tokenRun}
          />
        )}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>{<FAQ />}</Box>
      </Box>
      <Box
        sx={{
          paddingTop: 3,
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Tips tabIdx={tabIdx}></Tips>
        <FAQ />
      </Box>
    </Stack>
  )
}
