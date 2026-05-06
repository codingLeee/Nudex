import { defineChain } from 'viem'

const metisTestnet = defineChain({
  id: 48816,
  name: 'Goat Testnet',
  network: 'Goat Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Goat',
    symbol: 'Goat',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.testnet.nudex.io'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Goat Scan',
      url: 'https://explorer.testnet3.goat.network',
    },
  },
})

export default metisTestnet
