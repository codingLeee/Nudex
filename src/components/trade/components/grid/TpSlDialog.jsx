import { Button, Stack, Box } from '@mui/material'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import GridInput from './GridInput'

import Dialog from '@/components/public/dialog'
import useToast from '@/hooks/useToast'

export default function TpSlDialog({ botId, open, onClose }) {
  const toast = useToast()
  const { t } = useTranslation()

  const [stopLossPrice, setStopLossPrice] = useState('')
  const [takeProfitPrice, setTakeProfitPrice] = useState('')

  const handleConfirm = () => {
    onClose()

    toast.success(undefined, { title: t('grid:toast.setTpSlSuccessTitle') })
    console.log('botId', botId)
  }

  return (
    <Dialog mask maskBlur title="TP/SL" show={open} onClose={onClose}>
      <Box sx={{ width: 480 }}>
        <Stack direction="column" spacing={2} sx={{ mt: 2 }}>
          <GridInput
            label={t('grid:stopLossPrice')}
            placeholder={t('grid:optional')}
            endLabel="USDT"
            textAlign="left"
            inputSx={{ backgroundColor: 'transparent' }}
            value={stopLossPrice}
            onChange={setStopLossPrice}
          />
          <GridInput
            label={t('grid:takeProfitPrice')}
            placeholder={t('grid:optional')}
            endLabel="USDT"
            textAlign="left"
            inputSx={{ backgroundColor: 'transparent' }}
            value={takeProfitPrice}
            onChange={setTakeProfitPrice}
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
            onClick={handleConfirm}
          >
            {t('grid:action.confirm')}
          </Button>
        </Stack>
      </Box>
    </Dialog>
  )
}
