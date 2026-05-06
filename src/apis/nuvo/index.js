import instance from './instance'

export async function fetchChainInfo(chainId) {
  return instance.get('/api/v1/chainurl', {
    params: {
      chainid: chainId,
    },
  })
}

export async function fetchSignMessage({ address, walletType }) {
  return instance.post('/api/v1/oauth2/wallet/nonce', {
    address,
    type: walletType,
    app_id: import.meta.env.VITE_DAPP_ID,
  })
}

export async function fetchLoginCode({ address, walletType, signature }) {
  return instance.post('/api/v1/oauth2/wallet/get_code', {
    address,
    signature,
    app_id: import.meta.env.VITE_DAPP_ID,
    return_url: location.href,
    wallet_type: walletType,
  })
}

export async function acceptLogin({ token }) {
  return instance.post(
    '/api/v1/app_accept',
    {
      app_id: import.meta.env.VITE_DAPP_ID,
      return_url: location.href,
      access_token: token,
    },
    {
      headers: {
        Authorization: token,
      },
    },
  )
}
