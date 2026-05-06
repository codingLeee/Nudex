import { Button, Stack, Typography, Box } from '@mui/material'

import Dialog from '@/components/public/dialog'

export default function SuspendBotDialog({ botId, open, onClose }) {
  const handleConfirm = () => {
    onClose()
    console.log('botId', botId)
  }

  return (
    <Dialog mask maskBlur title="Reminder" show={open} onClose={onClose}>
      <Box sx={{ width: 360 }}>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Once suspended, open orders will be immediately canceled, no new orders will be placed,
          and the existing positions will be kept. Due to market fluctuations, keeping the existing
          positions may lead to increased risk of loss. To avoid this, you can close the position by
          terminating the bot.
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button variant="outlined" color="secondary" size="large" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            onClick={handleConfirm}
          >
            Confirm
          </Button>
        </Stack>
      </Box>
    </Dialog>
  )
}
