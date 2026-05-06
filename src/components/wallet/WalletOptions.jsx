import { Button, Chip, Stack } from '@mui/material'
import { useState, useEffect } from 'react'
import { useConnect } from 'wagmi'
import { useTranslation } from 'react-i18next'

import Icon from '@/components/public/icon'

export function WalletOptions() {
  const { connectors, connect } = useConnect()
  const recent = localStorage.getItem('wagmi.recentConnectorId')?.replaceAll('"', '')

  return connectors
    .sort((a, b) => {
      // recent first
      if (recent === a.id) {
        return -1
      }
      if (recent === b.id) {
        return 1
      }
      // walletconnect last
      if (a.id === 'walletConnect') {
        return 1
      }
      if (b.id === 'walletConnect') {
        return -1
      }
    })
    .map((connector) => (
      <WalletOption
        key={connector.uid}
        connector={connector}
        onClick={() => {
          connect({ connector }, { onError: (err) => console.log(err) })
          if (connector.id === 'walletConnect') {
            // emit('connect:modal:hide')
          }
        }}
      />
    ))
}

function WalletOption({ connector, onClick }) {
  const [ready, setReady] = useState(false)
  const [isRecent, setIsRecent] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    ;(async () => {
      const provider = await connector.getProvider()
      setReady(!!provider)
    })()

    setIsRecent(localStorage.getItem('wagmi.recentConnectorId') === `"${connector.id}"`)
  }, [connector])

  return (
    <Button
      variant="contained"
      color="secondary"
      size="huge"
      disabled={!ready}
      onClick={onClick}
      sx={(theme) => ({
        height: 60,
        '&:hover': {
          background: theme.palette.primary.main,
        },
      })}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ width: '100%' }}
      >
        <Stack direction="row" alignItems="center" gap={1}>
          {connector.name}{' '}
          {isRecent && (
            <Chip size="small" color="secondary" label={t('public.recent')} variant="outlined" />
          )}
        </Stack>
        {connector.id === 'walletConnect' ? (
          <Icon name="walletconnect" width={32} height={32} />
        ) : connector.id === 'metaMaskSDK' ? (
          <Icon name="metamask" width={32} height={32} />
        ) : connector.id === 'coinbaseWalletSDK' ? (
          <Icon name="coinbase" width={32} height={32} />
        ) : (
          <img src={connector.icon} height={32} />
        )}
      </Stack>
    </Button>
  )
}
