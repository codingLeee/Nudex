import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Stack, Typography, Button } from '@mui/material'

import Dialog from '@/components/public/dialog'
import Fa from '@/assets/img/withdraw/2fa.png'

const Open2faDialog = (props) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { visible, close } = props

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      className="dialog-transfer open2fa-dialog"
      onClose={close}
    >
      <Stack
        direction="column"
        spacing={3}
        sx={{
          width: { xs: '100%', md: 426 },
        }}
      >
        <Stack direction="row" justifyContent="center">
          <img src={Fa} alt={''} width={80} />
        </Stack>
        <Typography color="text.primary" textAlign="center" fontSize={20} lineHeight={1}>
          {t('withdraw.havent2fa')}
        </Typography>
        <Typography color="text.secondary" textAlign="center" fontSize={14}>
          {t('withdraw.havent2faInfo')}
        </Typography>

        <Button
          fullWidth
          variant="contained"
          onClick={() => {
            close()
            setTimeout(() => {
              navigate('/dashboard/security')
            }, 100)
          }}
          size="large"
        >
          {t('withdraw.setUp')}
        </Button>
      </Stack>
    </Dialog>
  )
}

export default Open2faDialog
