import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Stack,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import CloseIcon from '@mui/icons-material/Close'
import CheckIcon from '@mui/icons-material/Check'

import NudexLogo from '@/components/public/NudexLogo'

export default function ConfirmationDialog({ open, onClose, onAccept, onDecline }) {
  const { t } = useTranslation()

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{t('confirm:title')}</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={(theme) => ({
          position: 'absolute',
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent sx={{ pt: 0 }}>
        <Stack alignItems="center" justifyContent="center">
          <NudexLogo height={36} />
        </Stack>
        <Typography variant="body1" sx={{ mt: 3 }}>
          {t('confirm:content')}
        </Typography>
        <Stack
          direction="column"
          gap={2.5}
          sx={{ p: '20px 24px', mt: 3, background: '#1F1F1F', borderRadius: '8px' }}
        >
          <Typography fontSize={16} color="#FFFFFF99">
            {t('confirm:tip-header')}
          </Typography>
          <Stack direction="column" gap={2}>
            {t('confirm:confirms', { returnObjects: true }).map((i, index) => (
              <Stack key={index} direction="row" gap={2}>
                <CheckIcon color="success" />
                <Typography fontWeight={500} fontSize={16}>
                  {i}
                </Typography>
              </Stack>
            ))}
          </Stack>
          <Typography fontSize={16} color="#FFFFFF99">
            {t('confirm:tip-footer')}
          </Typography>
        </Stack>
        <Stack direction="row" gap={2} sx={{ mt: 3 }}>
          <Button variant="outlined" color="secondary" size="large" fullWidth onClick={onDecline}>
            {t('confirm:decline')}
          </Button>
          <Button variant="contained" color="primary" size="large" fullWidth onClick={onAccept}>
            {t('confirm:accept')}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}
