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

import axiosApi from '@/utils/axios'
import useToast from '@/hooks/useToast'
import CheckIcon from '@/assets/img/check.svg'

const ReferralDialog = ({ open, onClose }) => {
  const { t } = useTranslation()
  const toast = useToast()
  const [referralCode, setReferralCode] = useState('')
  const [remark, setRemark] = useState('')
  const [loading, setLoading] = useState(false)

  // 验证规则
  const referralLink = `https://testnet.nudex.io/ref=${referralCode}`

  const handleCreate = async () => {
    if (isCodeValid) {
      setLoading(true)
      const res = await axiosApi.agentApi({
        method: 'POST',
        url: '/api/promotional/createCode',
        data: {
          code: referralCode,
          reMark: remark,
        },
      })
      if (res.code === 200) {
        toast.success('Your referral code was created successfully', {
          title: 'Create Success',
        })
      }
      onClose(true)
      setLoading(false)
    }
  }

  // Validation rules
  const lengthValid = referralCode.length >= 4 && referralCode.length <= 10
  const charsValid = /^[a-zA-Z0-9]+$/.test(referralCode)
  const isCodeValid = lengthValid && charsValid && referralCode !== ''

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
        <Typography className="title">Referral Code Create</Typography>
        <IconButton onClick={onClose} className="closeButton">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Box className="form-container">
          <div className="form-label" style={{ marginTop: '8px' }}>
            Referral Code
          </div>
          <TextField
            fullWidth
            value={referralCode}
            onChange={(e) => setReferralCode(e.target.value)}
            helperText={getHelperContent()}
            placeholder="Please enter your referral code"
            variant="outlined"
          />
          <div className="form-label">Remark (Optional)</div>
          <TextField
            fullWidth
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Please enter your remark"
          />
          <div className="form-label">Referral Link</div>
          <div style={{ fontSize: '14px' }}>{referralLink}</div>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose} sx={{ color: '#fff' }} size="large">
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleCreate}
          disabled={!isCodeValid || loading}
          size="large"
        >
          Create
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ReferralDialog
