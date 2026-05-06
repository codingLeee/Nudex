import { Button, Stack, Typography, Box } from '@mui/material'
import { useTranslation } from 'react-i18next'

import Dialog from '@/components/public/dialog'
import useToast from '@/hooks/useToast'

export default function TerminateBotDialog({ botId, open, onClose }) {
  const toast = useToast()
  const { t } = useTranslation()

  const handleTerminate = () => {
    onClose()
    toast.success(undefined, { title: t('grid:toast.terminateSuccessTitle') })
    console.log('botId', botId)
  }

  return (
    <Dialog mask maskBlur title={t('grid:dialog.reminder')} show={open} onClose={onClose}>
      <Box sx={{ width: 360 }}>
        <Typography variant="body1" sx={{ mt: 2 }}>
          {t('grid:dialog.terminateTips')}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button
            variant="outlined"
            color="secondary"
            size="large"
            fullWidth
            onClick={handleTerminate}
          >
            {t('grid:action.terminate')}
          </Button>
          <Button variant="contained" color="primary" size="large" fullWidth onClick={onClose}>
            {t('grid:action.continue')}
          </Button>
        </Stack>
      </Box>
    </Dialog>
  )
}
