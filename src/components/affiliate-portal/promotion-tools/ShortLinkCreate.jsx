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
  Select,
  MenuItem,
  InputAdornment,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CloseIcon from '@mui/icons-material/Close'

import useAgentStore from '@/models/useAgentStore.js'
import axiosApi from '@/utils/axios'
import useToast from '@/hooks/useToast'
import CheckIcon from '@/assets/img/check.svg'

const ShortLinkCreate = ({ open, onClose }) => {
  const [loading, setLoading] = useState(false)
  const codeRows = useAgentStore((state) => state.codeRows)
  const { t } = useTranslation()
  const toast = useToast()
  const [formData, setFormData] = useState({
    name: '',
    referralCodeId: 0,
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

  // Validation rules
  const lengthValid = formData.shortLink.length >= 4 && formData.shortLink.length <= 10
  const charsValid = /^[a-zA-Z0-9]+$/.test(formData.shortLink)

  const isValid =
    lengthValid &&
    charsValid &&
    !Object.keys(errors).length &&
    formData.name &&
    formData.referralCodeId &&
    formData.destinationLink

  const handleCreate = async () => {
    if (isValid) {
      setLoading(true)
      const res = await axiosApi.agentApi({
        method: 'POST',
        url: '/api/promotional/createShortLink',
        data: {
          name: formData.name,
          codeIndex: formData.referralCodeId,
          shortLink: formData.shortLink,
          destinationLink: formData.destinationLink,
          reMark: formData.remark,
        },
      })
      if (res.code === 200) {
        toast.success('Your short link was created successfully', {
          title: 'Create success',
        })
      }
      onClose(true)
      setLoading(false)
    }
  }

  const getHelperContent = () => (
    <Box className="helper-box">
      <Box className={`check-item ${lengthValid ? 'valid' : ''}`}>
        <CheckIcon />
        <span>4-10 Characters</span>
      </Box>
      <Box className={`check-item ${charsValid ? 'valid' : ''}`}>
        <CheckIcon />
        <span>Letters Or Numbers (Symbols Are Not Supported)</span>
      </Box>
    </Box>
  )

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      className="affiliate-portal-dialog"
    >
      <DialogTitle>
        <Typography className="title">Short Link Create</Typography>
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
          <Select
            fullWidth
            value={formData.referralCodeId}
            onChange={handleChange('referralCodeId')}
            placeholder="Please select your referral code"
            IconComponent={ExpandMoreIcon}
          >
            {codeRows.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.referralCode}
              </MenuItem>
            ))}
          </Select>

          <div className="form-label">Destination Link</div>
          <TextField
            fullWidth
            value={formData.destinationLink}
            onChange={handleChange('destinationLink')}
            onBlur={handleBlur('destinationLink')}
            error={!!errors.destinationLink}
            helperText={errors.destinationLink}
            placeholder="Please enter your destination link"
          />

          <div className="form-label">Short Link</div>
          <TextField
            fullWidth
            value={formData.shortLink}
            onChange={handleChange('shortLink')}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography className="link-prefix">{location.origin + '/s/'}</Typography>
                </InputAdornment>
              ),
            }}
            helperText={getHelperContent()}
          />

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
        <Button variant="contained" disabled={!isValid} onClick={handleCreate} size="large">
          Create
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ShortLinkCreate
