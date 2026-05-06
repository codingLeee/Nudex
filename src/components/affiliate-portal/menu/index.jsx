import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import {
  List,
  ListItem,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material'
import { ExpandMore } from '@mui/icons-material'
import { styled } from '@mui/material/styles'

const StyledListItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== 'selected',
})(({ theme, selected }) => ({
  textDecoration: 'none',
  color: selected ? theme.palette.primary.main : '#fff',
  background: selected ? '#1f1f1f' : '',
  fontSize: 14,
  width: '200px',
  height: '48px',
  borderRadius: '8px',
  '& .MuiListItemText-primary': {
    fontSize: 14,
  },
  '&:hover': {
    color: '#B613E7',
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
  const [openSubMenus, setOpenSubMenus] = useState({})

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
  const handleSubMenuToggle = (path) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [path]: !prev[path],
    }))
  }

  return (
    <List component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: '8px', mt: 1 }}>
      {menuItems.map((item) =>
        item.subItems ? (
          <Accordion
            key={item.path}
            expanded={openSubMenus[item.path] || false}
            onChange={() => handleSubMenuToggle(item.path)}
            sx={{ bgcolor: 'transparent', boxShadow: 'none', color: '#fff' }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore sx={{ color: '#fff' }} />}
              sx={{ borderRadius: '8px', px: 2 }}
            >
              <ListItemText primary={item.label} />
            </AccordionSummary>
            <AccordionDetails sx={{ pl: 2 }}>
              {item.subItems.map((subItem) => (
                <StyledLink
                  key={subItem.path}
                  to={`/affiliate-portal/${item.path}/${subItem.path}`}
                >
                  <StyledListItem
                    selected={location.pathname.endsWith(`${item.path}/${subItem.path}`)}
                  >
                    <ListItemText primary={subItem.label} />
                  </StyledListItem>
                </StyledLink>
              ))}
            </AccordionDetails>
          </Accordion>
        ) : (
          <div key={item.path}>
            <StyledLink to={`/affiliate-portal/${item.path}`}>
              <StyledListItem selected={location.pathname.endsWith(item.path)} component="div">
                <ListItemText primary={item.label} />
              </StyledListItem>
            </StyledLink>
          </div>
        ),
      )}
    </List>
  )
}
