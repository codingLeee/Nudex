import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { ListItem, Button, List, ListItemText, Paper, Backdrop, Box } from '@mui/material'
import { styled } from '@mui/material/styles'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'

const StyledListItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== 'selected',
})(({ theme, selected }) => ({
  textDecoration: 'none',
  color: selected ? '#fff' : '#909090',
  fontSize: 16,
  width: '100%',
  height: '52px',
  '& .MuiListItemText-primary': {
    fontSize: 16,
  },
  '&:hover': {
    color: '#fff',
  },
}))

const StyledLink = styled(Link)({
  textDecoration: 'none',
  color: 'inherit',
  width: '100%',
  '&:hover': {
    textDecoration: 'none',
  },
})

export default function DashboardMenu() {
  const { t } = useTranslation()
  const location = useLocation()
  const menuItems = useMemo(
    () => [
      {
        path: 'overview',
        label: t('menu.dashboard'),
      },
      {
        path: 'orders',
        label: t('menu.orders'),
      },
      {
        path: 'tradingfee',
        label: t('menu.vipBenefit'),
      },
      {
        path: 'security',
        label: t('menu.security'),
      },
      {
        path: 'coupons',
        label: t('menu.coupons'),
      },
      {
        path: 'deposit',
        label: t('public.deposit'),
      },
      {
        path: 'withdraw',
        label: t('public.withdraw'),
      },
    ],
    [t],
  )
  const currentName = useMemo(() => {
    const pathSegments = location.pathname.split('/')
    return menuItems.find((item) => item.path == pathSegments[2]).label || t('menu.dashboard')
  }, [location.pathname, menuItems, t])

  const currentPath = useMemo(() => {
    const pathSegments = location.pathname.split('/')
    return pathSegments[2] || 'overview'
  }, [location.pathname])

  const [open, setOpen] = useState(false)

  const toggleDrawer = () => {
    setOpen(!open)
  }

  return (
    <>
      <Box sx={{ position: 'relative', width: '100%' }}>
        <Button
          onClick={toggleDrawer}
          variant="text"
          sx={{
            width: '100%',
            justifyContent: 'space-between',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            color: '#fff',
            height: 52,
            fontSize: 16,
            borderBottom: '1px solid #262626',
            borderRadius: 0,
          }}
          endIcon={!open ? <ExpandMoreIcon /> : <ExpandLessIcon />}
        >
          {currentName}
        </Button>
        {open && (
          <Paper
            sx={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              zIndex: 99,
              background: 'rgb(15, 15, 15)',
            }}
          >
            <List
              component="nav"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                paddingTop: 0,
                marginTop: 0,
              }}
              onClick={toggleDrawer}
            >
              {menuItems.map((item) => (
                <div key={item.path}>
                  <StyledLink to={`/dashboard/${item.path}`}>
                    <StyledListItem selected={currentPath === item.path} component="div">
                      <ListItemText primary={item.label} />
                    </StyledListItem>
                  </StyledLink>
                </div>
              ))}
            </List>
          </Paper>
        )}
        <Backdrop
          open={open}
          sx={{
            zIndex: 9,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
          onClick={toggleDrawer}
        />
      </Box>
    </>
  )
}
