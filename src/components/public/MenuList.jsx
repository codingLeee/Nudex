import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import { Button, Stack, Typography } from '@mui/material'

import NavH5 from './NavH5'

import { nuvoLogin } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin'
import CloseMenu from '@/assets/img/CloseMenu.svg'
import Icon from '@/components/public/icon'
import './menu.scss'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const FAUCET_ENABLED = import.meta.env.VITE_FAUCET_ENABLED === 'true'

function MenuList(props) {
  const navigate = useNavigate()
  const isLogin = useIsLogin()
  const { t } = useTranslation()
  const { setShowOrCloseMenu } = props
  const { deviceSizeTypes, isMobile } = useEnvironmentDetection()

  const deposit = () => {
    if (!isLogin) return nuvoLogin()
    navigate('/dashboard/deposit')
    setShowOrCloseMenu(false)
  }

  return (
    <Box
      className="menuBox"
      sx={{
        width: deviceSizeTypes.mobile ? '100vw' : '375px',
      }}
    >
      <div className="closeBox">
        <CloseMenu className="close" onClick={() => setShowOrCloseMenu(false)}></CloseMenu>
      </div>
      <div className="listView">
        {(deviceSizeTypes.paid || deviceSizeTypes.mobile || isMobile) && (
          <>
            {isLogin ? (
              <Button onClick={deposit} variant="contained" id="trade-deposit" className="deposit">
                {t('public.deposit')}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={nuvoLogin}
                id="connect-wallet"
                className="deposit"
              >
                {t('public.connectWallet')}
              </Button>
            )}
          </>
        )}
        {((!deviceSizeTypes.large && FAUCET_ENABLED) || isMobile) && (
          <Stack
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0 16px',
              margin: '16px 0',
            }}
            direction="row"
            spacing={2}
          >
            <Typography fontSize={16} fontWeight={500} lineHeight={1}>
              {t('public.claimToken')}
            </Typography>
            <Button
              id="trade-getTestTokens"
              variant="contained"
              startIcon={<Icon name="Faucet" width={20} />}
              onClick={() => {
                navigate('/faucet')
                setShowOrCloseMenu(false)
              }}
              sx={{ width: 112 }}
            >
              {t('public.faucet')}
            </Button>
          </Stack>
        )}
        <NavH5 setShowOrCloseMenu={setShowOrCloseMenu}></NavH5>
      </div>
    </Box>
  )
}
export default MenuList
