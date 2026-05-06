import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { List, ListItem, ListItemText, Divider } from '@mui/material'
import { styled } from '@mui/material/styles'

const StyledListItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== 'selected',
})(({ theme, selected }) => ({
  textDecoration: 'none',
  color: selected ? theme.palette.primary.main : '#aeaeb0',
  background: selected ? '#1f1f1f' : '',
  fontSize: 14,
  width: '200px',
  height: '56px',
  borderRadius: '12px',
  '& .MuiListItemText-primary': {
    fontSize: 14,
  },
  '&:hover': {
    color: '#fff',
    backgroundColor: '#1f1f1f',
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

  const currentPath = useMemo(() => {
    const pathSegments = location.pathname.split('/')
    return pathSegments[2] || 'overview'
  }, [location.pathname])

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
        divider: true,
      },
      {
        path: 'withdraw',
        label: t('public.withdraw'),
      },
    ],
    [t],
  )

  return (
    <List component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: '8px', mt: 1 }}>
      {menuItems.map((item) => (
        <div key={item.path}>
          {item.divider && <Divider sx={{ my: 2 }} />}
          <StyledLink to={`/dashboard/${item.path}`}>
            <StyledListItem selected={currentPath === item.path} component="div">
              <ListItemText primary={item.label} />
            </StyledListItem>
          </StyledLink>
        </div>
      ))}
    </List>
  )
}
