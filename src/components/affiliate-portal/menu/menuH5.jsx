import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import {
  ListItem,
  Button,
  Drawer,
  List,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material'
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
      { path: 'dashboard', label: t('menu.dashboard') },
      { path: 'commissions', label: 'Commissions' },
      {
        path: 'promotion-tools',
        label: 'Promotion Tools',
        subItems: [
          { path: 'referral-code', label: 'Referral Code' },
          { path: 'short-link', label: 'Short Link' },
        ],
      },
      {
        path: 'my-performance',
        label: 'My Performance',
        subItems: [
          { path: 'clients', label: 'Clients' },
          { path: 'referral-code', label: 'Referral Code' },
          { path: 'short-link', label: 'Short Link' },
        ],
      },
    ],
    [t],
  )

  // 初始化展开状态
  const initialOpenState = useMemo(() => {
    const pathSegments = location.pathname.split('/')
    const currentMainPath = pathSegments[2]
    return menuItems.reduce((acc, item) => {
      if (item.subItems && item.path === currentMainPath) {
        acc[item.path] = true
      }
      return acc
    }, {})
  }, [location.pathname, menuItems])

  const [openSubMenus, setOpenSubMenus] = useState(initialOpenState)
  const [open, setOpen] = useState(false)

  const currentName = useMemo(() => {
    const pathSegments = location.pathname.split('/')
    return menuItems.find((item) => item.path === pathSegments[2])?.label || t('menu.dashboard')
  }, [location.pathname, menuItems, t])

  const toggleDrawer = () => {
    setOpen(!open)
  }

  const handleSubMenuToggle = (path) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [path]: !prev[path],
    }))
  }

  return (
    <>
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
      <Drawer
        open={open}
        onClose={toggleDrawer}
        anchor="top"
        PaperProps={{
          sx: { top: 116, background: '#0f0f0f' },
          onClick: (e) => e.stopPropagation(),
        }}
        BackdropProps={{
          onClick: toggleDrawer,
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
        >
          {menuItems.map((item) =>
            item.subItems ? (
              <Accordion
                key={item.path}
                expanded={openSubMenus[item.path] || false}
                onChange={() => handleSubMenuToggle(item.path)}
                sx={{ bgcolor: 'transparent', boxShadow: 'none', color: '#fff' }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: '#fff' }} />}
                  sx={{ borderRadius: '8px', px: 2 }}
                >
                  <ListItemText primary={item.label} />
                </AccordionSummary>
                <AccordionDetails sx={{ pl: 2 }}>
                  {item.subItems.map((subItem) => (
                    <StyledLink
                      key={subItem.path}
                      to={`/affiliate-portal/${item.path}/${subItem.path}`}
                      onClick={toggleDrawer}
                    >
                      <StyledListItem
                        selected={
                          location.pathname === `/affiliate-portal/${item.path}/${subItem.path}`
                        }
                      >
                        <ListItemText primary={subItem.label} />
                      </StyledListItem>
                    </StyledLink>
                  ))}
                </AccordionDetails>
              </Accordion>
            ) : (
              <div key={item.path}>
                <StyledLink to={`/affiliate-portal/${item.path}`} onClick={toggleDrawer}>
                  <StyledListItem
                    selected={location.pathname === `/affiliate-portal/${item.path}`}
                    component="div"
                  >
                    <ListItemText primary={item.label} />
                  </StyledListItem>
                </StyledLink>
              </div>
            ),
          )}
        </List>
      </Drawer>
    </>
  )
}
