import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  Typography,
  Box,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import CloseIcon from '@mui/icons-material/Close'

import useToast from '@/hooks/useToast'

const ShortLinkCreate = ({ open, onClose }) => {
  const { t } = useTranslation()
  const toast = useToast()
  const [formData, setFormData] = useState({
    name: 'X',
    referralCode: '',
    destinationLink: '',
    shortLink: '',
    remark: '',
  })

  const [touched, setTouched] = useState({
    name: false,
    destinationLink: false,
    shortLink: false,
  })

  // 验证规则
  const validateName = (name) => {
    const regex = /^[A-Za-z0-9]+$/
    return regex.test(name)
  }

  const validateLink = (link) => {
    return link.startsWith('https://') || link.startsWith('http://')
  }

  const getErrors = () => {
    const errors = {}
    if (touched.name && formData.name && !validateName(formData.name)) {
      errors.name = 'This is not a valid name'
    }
    if (
      touched.destinationLink &&
      formData.destinationLink &&
      !validateLink(formData.destinationLink)
    ) {
      errors.destinationLink = 'This is not a valid link'
    }
    return errors
  }

  const errors = getErrors()
  const isValid = formData.name

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }))
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }))
  }

  const handleUpdate = () => {
    toast.success('Your short link was updated successfully', {
      title: 'Update success',
    })
    onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      className="affiliate-portal-dialog"
    >
      <DialogTitle>
        <Typography className="title">Short Link Edit</Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box className="form-container">
          <div className="form-label">Name</div>
          <TextField
            fullWidth
            value={formData.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            error={!!errors.name}
            helperText={errors.name}
            placeholder="Please enter your name"
          />
          <div className="form-label">Referral Code</div>
          <Box>9899D</Box>

          <div className="form-label">Destination Link</div>
          <Box>https://testnet.nudex.io/trading-odyssey</Box>

          <div className="form-label">Short Link</div>
          <Box>{location.origin + '/s/'}786GG</Box>

          <div className="form-label">Remark (Optional)</div>
          <TextField
            fullWidth
            value={formData.remark}
            onChange={handleChange('remark')}
            placeholder="Please enter your remark"
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose} size="large">
          Cancel
        </Button>
        <Button variant="contained" disabled={!isValid} onClick={handleUpdate} size="large">
          Update
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ShortLinkCreate
