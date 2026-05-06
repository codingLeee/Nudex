import { http, createConfig } from 'wagmi'
import { mainnet, goat, metis, sepolia, bsc, bscTestnet } from 'wagmi/chains'
import { metaMask, coinbaseWallet, walletConnect } from 'wagmi/connectors'

import metisTestnet from './metisTestnetChain'
import goatTestnet from './goatTestnetChain'

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

export const config = createConfig({
  chains: [mainnet, sepolia, metis, metisTestnet, goat, goatTestnet, bsc, bscTestnet],
  connectors: [metaMask(), coinbaseWallet(), walletConnect({ projectId })],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
    [metis.id]: http(),
    [metisTestnet.id]: http(),
    [goat.id]: http(),
    [goatTestnet.id]: http(),
    [bsc.id]: http(),
    [bscTestnet.id]: http(),
  },
})
