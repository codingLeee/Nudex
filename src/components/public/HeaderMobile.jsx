import { Stack, Drawer } from '@mui/material'
import { Link } from 'react-router-dom'
import MenuIcon from '@mui/icons-material/Menu'
import { useState } from 'react'

import NudexLogo from './NudexLogo'
import AccountMenuH5 from './AccountMenuH5'
import MenuList from './MenuList'
import ConnectButton from './ConnectButton'

import AssetsMenuPopover from '@/components/basc-components/AssetsMenuPopover'
import useIsLogin from '@/hooks/nudex/useIslogin'

export default function HeaderMobile() {
  const isLogin = useIsLogin()
  const [open, setOpen] = useState(false)

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: 64,
        zIndex: 100,
        px: 2,
        borderBottom: '1px solid #262626',
        background: '#0f0f0f',
      }}
    >
      <Link to="/">
        <NudexLogo />
      </Link>
      <Stack direction="row" alignItems="center" gap={2}>
        {isLogin ? (
          <>
            <AccountMenuH5 />
            <AssetsMenuPopover />
          </>
        ) : (
          <ConnectButton />
        )}
        <MenuIcon onClick={() => setOpen(true)} />

        <Drawer open={open} onClose={() => setOpen(false)} anchor={'right'}>
          <MenuList setShowOrCloseMenu={() => setOpen(false)} />
        </Drawer>
      </Stack>
    </Stack>
  )
}
