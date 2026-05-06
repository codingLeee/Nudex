import { defineChain } from 'viem'

const metisTestnet = defineChain({
  id: 59902,
  name: 'Metis Sepolia Testnet',
  network: 'Metis Sepolia Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Metis',
    symbol: 'Metis',
  },
  rpcUrls: {
    default: {
      http: ['https://sepolia.metisdevops.link'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Metis Scan',
      url: ' https://sepolia-explorer.metisdevops.link',
    },
  },
})

export default metisTestnet
