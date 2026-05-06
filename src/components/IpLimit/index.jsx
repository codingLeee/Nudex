import { useState } from 'react'
import './index.scss'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Alert,
} from '@mui/material'

import NudexLogo from '../public/NudexLogo'

const IpLimit = () => {
  const handleConfirm = () => {
    if (btoa(encodeURIComponent(password)) === 'R2dYMk1KOHhVcnJpQXJ1d0JObVZvRWE=') {
      handleClose()
      const isAllowed = true
      sessionStorage.setItem('ip-allowed', +isAllowed)
      location.reload()
    } else {
      setShowError(true)
    }
  }

  const [open, setOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [showError, setShowError] = useState(false)
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleConfirm()
    }
  }
  const handleClose = () => {
    setOpen(false)
    setShowError(false)
  }

  return (
    <div id="Ip-Limit">
      <img
        className="max-w-[700px] absolute bottom-0 left-0 z-0"
        src="/img/landingpage/nudex-black.png"
        alt="logo"
      />
      <img
        className="max-w-[500px] absolute top-0 right-0 z-0"
        src="/img/landingpage/nudex-black2.png"
        alt="logo"
      />
      <div className="w-full h-full relative flex flex-col justify-center items-center">
        <img className="lock mb-[40px]" src="/img/landingpage/lock.png" alt="logo" />
        <NudexLogo className="z-10" />
        <div className="text-[#fff] text-[32px] font-bold mt-[60px] mb-[28px] z-30">
          Services Unavailable
        </div>
        <div className="text-[#fff] w-[526px] text-center text-[16px] text-[rgba(255,255,255,0.6)] z-30">
          Based on your IP address, we currently do not provide services in your country or region
          due to local laws, regulations, or policies. We apologize for any inconvenience this may
          cause.
        </div>
      </div>
      <div className="footer">
        <span onClick={() => setOpen(true)}>Internal portal</span>
      </div>
      <Dialog open={open} onClose={handleClose} className="dialog-transfer">
        <DialogTitle>Please enter the internal password</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="password"
            label="Password"
            type="password"
            fullWidth
            variant="standard"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            onKeyDown={handleKeyPress}
          />
          {showError && <Alert severity="error">password is incorrect</Alert>}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleConfirm}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default IpLimit
