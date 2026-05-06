import { Button, Stack, Box } from '@mui/material'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import GridInput from './GridInput'

import Dialog from '@/components/public/dialog'
import useToast from '@/hooks/useToast'

export default function TerminationConditionDialog({ botId, open, onClose }) {
  const toast = useToast()
  const { t } = useTranslation()
  const [triggerPrice, setTriggerPrice] = useState('')

  const handleConfirm = () => {
    onClose()
    toast.success(undefined, { title: t('grid:toast.setTerminationConditionSuccessTitle') })
    console.log('botId', botId)
  }

  return (
    <Dialog mask maskBlur title="Termination Condition" show={open} onClose={onClose}>
      <Box sx={{ width: 480 }}>
        <Stack direction="column" spacing={2} sx={{ mt: 2 }}>
          <GridInput
            label={t('grid:triggerPrice')}
            placeholder={t('grid:required')}
            endLabel="USDT"
            textAlign="left"
            inputSx={{ backgroundColor: 'transparent' }}
            value={triggerPrice}
            onChange={setTriggerPrice}
          />
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button variant="outlined" color="secondary" size="large" fullWidth onClick={onClose}>
            {t('grid:action.cancel')}
          </Button>
          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            disabled={!triggerPrice}
            onClick={handleConfirm}
          >
            {t('grid:action.confirm')}
          </Button>
        </Stack>
      </Box>
    </Dialog>
  )
}
