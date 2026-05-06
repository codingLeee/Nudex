import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import { Button, Stack, Typography } from '@mui/material'

// import NavH5 from './NavH5'

import { nuvoLogin } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin'
import CloseMenu from '@/assets/img/CloseMenu.svg'
import Icon from '@/components/public/icon'
// import './menu.scss'

function MenuList(props) {
  const navigate = useNavigate()
  const isLogin = useIsLogin()
  const { t, i18n } = useTranslation()
  const { setShowOrCloseMenu } = props
  const deposit = () => {
    if (!isLogin) return nuvoLogin()
    navigate('/dashboard/deposit')
    setShowOrCloseMenu(false)
  }
  const getImageSrc = () => {
    const lang = i18n.language
    if (lang === 'zh-CN') {
      return '/img/odyssey-cn.png'
    } else if (lang === 'zh-TW') {
      return '/img/odyssey-tw.png'
    } else {
      return '/img/odyssey-en.png'
    }
  }
  return (
    <Box className="menuBox">
      <div className="closeBox">
        <CloseMenu className="close" onClick={() => setShowOrCloseMenu(false)}></CloseMenu>
      </div>
      <div className="listView">
        {isLogin ? (
          <Button onClick={deposit} variant="contained" id="trade-deposit" className="deposit">
            {t('public.deposit')}
          </Button>
        ) : (
          <Button variant="contained" onClick={nuvoLogin} id="connect-wallet" className="deposit">
            {t('public.connectWallet')}
          </Button>
        )}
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
        <div
          className="nav-odyssey-box-h5"
          onClick={() => {
            navigate('/trading-odyssey')
            setShowOrCloseMenu(false)
          }}
        >
          <img className="bg1" src="/img/nav-bg-top.svg" alt="bg" />
          <img className="bg2" src="/img/nav-bg-bottom.svg" alt="bg" />
          <div className="nav-trading-odyssey">
            <img src={getImageSrc()} alt="bg" height={76} />
          </div>
        </div>
        {/* <NavH5 setShowOrCloseMenu={setShowOrCloseMenu}></NavH5> */}
      </div>
    </Box>
  )
}
export default MenuList
