import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Box,
  Typography,
  OutlinedInput,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import CloseIcon from '@mui/icons-material/Close'
import { useAccount, useDisconnect } from 'wagmi'

import useUserStore from '../../models/useUserStore'

import { WalletOptions } from './WalletOptions'
import Promotion from './Promotion'

import useEventChannel from '@/hooks/useEventChannel.js'

export default function ConnectModal({ open, onClose }) {
  const { t } = useTranslation()
  const { on } = useEventChannel()
  const { isConnected, address } = useAccount()
  const { disconnect } = useDisconnect()
  const [disabled, setDisabled] = useState(false)
  const [inviteCode, setInviteCode] = useState('')
  const setInputReferralCode = useUserStore((state) => state.setInputReferralCode)

  const handleChange = (event) => {
    const newValue = event.target.value.replace(/[^A-Za-z0-9]/g, '')
    setInviteCode(newValue)
    const length = newValue.length
    if (length >= 4 && length <= 10) {
      setInputReferralCode(newValue)
    } else {
      setInputReferralCode('')
    }
  }

  const handleClose = () => {
    onClose()
  }

  useEffect(() => {
    on('connect:modal:hide', () => {
      onClose()
    })
  }, [on, address, disconnect, onClose])

  useEffect(() => {
    if (isConnected) {
      onClose()
    }
  }, [isConnected, onClose])

  // init
  useEffect(() => {
    const code = localStorage.getItem('ReferralCode')
    if (code) {
      setDisabled(true)
      setInviteCode(code)
    } else {
      setDisabled(false)
      setInviteCode('')
    }
  }, [open])

  return (
    <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { mx: 2, maxWidth: 900 } }}>
      <DialogTitle>{t('public.connectWallet')}</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={() => ({
          position: 'absolute',
          right: 8,
          top: 8,
        })}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent sx={{ pt: 0, width: { xs: 'calc(100vw - 32px)', sm: 900 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} gap={3}>
          <Box>
            <Box sx={{ width: { xs: '100%', sm: 320 }, maxHeight: 360, overflowY: 'scroll' }}>
              <Stack direction="column" gap={2}>
                <WalletOptions />
              </Stack>
            </Box>
            <Box sx={{ mt: 2 }}>
              <Typography mb={1}>{t('referral:referral-code-optional')}</Typography>
              <OutlinedInput
                value={inviteCode}
                onChange={handleChange}
                disabled={disabled}
                fullWidth
                size="small"
                variant="outlined"
                placeholder={t('referral:referral-code-placeholder')}
                // endAdornment={
                //   <InputAdornment position="end">
                //     {inviteCode.length >= 4 && inviteCode.length <= 10 && (
                //       <CheckCircleIcon color="success" fontSize="small" />
                //     )}
                //   </InputAdornment>
                // }
                inputProps={{
                  pattern: '[A-Za-z0-9]*',
                  maxLength: 10,
                  autoComplete: 'off',
                }}
                onKeyDown={(e) => {
                  if (!/[A-Za-z0-9]/.test(e.key)) {
                    e.preventDefault()
                  }
                }}
              />
            </Box>
          </Box>
          <Box sx={{ flex: 1, p: { xs: 0, sm: 3 }, background: '#0f0f0f', borderRadius: 2 }}>
            <Promotion />
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}
