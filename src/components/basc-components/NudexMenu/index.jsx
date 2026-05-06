import { Button, Menu } from '@mui/material'
import { useState } from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

const NudexMenu = (props) => {
  const { label, listDisplay } = props
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <Button
        className="enable-deposite-btn"
        variant="outlined"
        onClick={handleClick}
        endIcon={open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        sx={{
          color: '#fff',
          borderColor: 'rgba(255,255,255,0.4)',
        }}
      >
        {label}
      </Button>
      <Menu
        onClick={handleClose}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
        className="min-w-[268px] mt-5"
      >
        {listDisplay}
      </Menu>
    </>
  )
}

export default NudexMenu
