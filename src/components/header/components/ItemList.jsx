import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Typography, Stack, Box } from '@mui/material'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'

import './item.scss'
import Icon from '@/components/public/icon'

export default function ItemList(props) {
  const { setActiveMenu, child, activeMenu, select, setSelect, index } = props
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const showTarget = (key) => {
    setOpen(true)
    setSelect && setSelect(key)
  }
  const closeTarget = () => {
    setOpen(false)
    setSelect && setSelect(0)
  }
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      className={`namuListItem ${activeMenu === child.key ? 'nav-active-li' : ''}`}
      sx={{
        flex: 1,
        width: '100%',
        position: 'relative',
        padding: '16px 16px',
        cursor: 'pointer',
      }}
      onClick={(e) => {
        e.stopPropagation()
        if (child.isBlank) {
          window.open(child.path, '_blank')
        } else {
          navigate(child.path)
        }
        setActiveMenu('')
      }}
      onMouseEnter={() => {
        if (child.children) {
          showTarget(child.key)
        } else {
          closeTarget()
        }
      }}
      onMouseLeave={closeTarget}
    >
      <Stack direction="row" alignItems="center" justifyContent="flex-start" gap={1}>
        <Icon name={child.icon} height={16} width={16} />
        <Typography variant="body1" fontSize={14} whiteSpace={'nowrap'}>
          {child.display}
        </Typography>
      </Stack>
      {child.children && (
        <KeyboardArrowRightIcon fontSize="14px" color="#fff"></KeyboardArrowRightIcon>
      )}
      {child.children && open && select == child.key && (
        <Box
          sx={{
            position: 'absolute',
            left: '100%',
            backgroundColor: '#141414',
            padding: '8px 0',
            top: index == 0 ? 0 : -(index * 53 + 8),
            borderRadius: '5px',
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
          }}
          onClick={closeTarget}
        >
          {child.children.map((item) => {
            if (!item.show) return
            return (
              <Box className="namuListItem" key={item.key}>
                <ItemList
                  child={item}
                  ischildren={true}
                  setActiveMenu={() => {
                    setActiveMenu(item.key)
                  }}
                ></ItemList>
              </Box>
            )
          })}
        </Box>
      )}
    </Stack>
  )
}
