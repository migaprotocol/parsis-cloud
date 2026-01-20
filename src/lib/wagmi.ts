import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, arbitrum, base, polygon } from 'wagmi/chains'

// Lux Network chain configuration
const lux = {
  id: 7777,
  name: 'Lux Network',
  nativeCurrency: { name: 'LUX', symbol: 'LUX', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://api.lux.network'] },
  },
  blockExplorers: {
    default: { name: 'Lux Explorer', url: 'https://explore.lux.network' },
  },
} as const

export const wagmiConfig = getDefaultConfig({
  appName: 'PARSIS Cloud',
  projectId: process.env.VITE_WALLET_CONNECT_PROJECT_ID || 'parsis-cloud',
  chains: [mainnet, arbitrum, base, polygon, lux],
  ssr: false,
})
