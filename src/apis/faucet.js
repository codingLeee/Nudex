import instance from './instance'

export async function claimTestTokens() {
  return instance.get('/api/v1/user/deposit-direct?tokenSymbol')
}

export async function fetchClaimStatus(tokenSymbol = '') {
  return instance.get(`/api/v1/user/deposit-status?tokenSymbol=${tokenSymbol}`)
}
