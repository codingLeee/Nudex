import * as React from 'react'
import * as ReactDOM from 'react-dom/client'
import ReactGA from 'react-ga4'
import '@/assets/style/index.scss'
import '@/components/trade/services/ws.realtimePrivate'
import '@/components/trade/services/ws.realtimePublic'
// eslint-disable-next-line import/no-unresolved
import 'virtual:svg-icons-register'

import Pages from './routes'
import IpLimit from './components/IpLimit/index'
import NudexToast from './components/basc-components/NudexToast'
import { checkIPLocation } from './apis/common'
import ThemeProviderWrapper from './ThemeProviderWrapper'
import Web3Provider from './Web3Provider'

import '@/i18n'

// 初始化 Google Analytics
ReactGA.initialize(import.meta.env.VITE_GA)

ReactGA.set({
  userId: localStorage.getItem('user_id') || '',
})

const isIpLimitEnabled = import.meta.env.VITE_IP_LIMIT_ENABLED === 'true'

const start = async () => {
  const root = ReactDOM.createRoot(document.getElementById('root'))

  window.NuGA = (event_name, other = {}) => {
    if (event_name) {
      ReactGA.event(event_name, {
        ...other,
        userId: localStorage.getItem('user_id') || '',
        timestamp: Date.now(),
      })
    }
  }

  if (isIpLimitEnabled) {
    const isBlocked = await checkIPLocation()
    if (isBlocked) {
      root.render(<IpLimit />)
      return
    }
  }

  root.render(
    <React.StrictMode>
      <ThemeProviderWrapper>
        <Web3Provider>
          <NudexToast />
          <Pages />
        </Web3Provider>
      </ThemeProviderWrapper>
    </React.StrictMode>,
  )
}
start()
