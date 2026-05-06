import { Alert, AlertTitle, Snackbar, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import SuccessIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import ErrorIcon from '@mui/icons-material/CancelOutlined'
import WarningIcon from '@mui/icons-material/ErrorOutlineOutlined'
import Slide from '@mui/material/Slide'
import { useTranslation } from 'react-i18next'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useEventChannel from '@/hooks/useEventChannel'

export default function Messages() {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState('success')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [duration, setDuration] = useState(3000)
  const [icon, setIcon] = useState(<SuccessIcon />)
  const { on } = useEventChannel()
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()

  useEffect(() => {
    on('alert', (data) => {
      const { type, message, duration, title } = data
      setOpen(true)
      setType(type)
      setTitle(title)
      setMessage(message)
      setIcon(
        type === 'success' ? <SuccessIcon /> : type === 'error' ? <ErrorIcon /> : <WarningIcon />,
      )

      if (duration) {
        setDuration(duration)
      }
    })
  })

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'top', horizontal: isMobile ? 'center' : 'right' }}
      open={open}
      autoHideDuration={duration}
      TransitionComponent={Slide}
      TransitionProps={{ direction: 'left' }}
      onClose={() => setOpen(false)}
    >
      <Alert icon={icon} variant="outlined" severity={type} onClose={() => setOpen(false)}>
        <AlertTitle>{title || t(`toast.${type}`)}</AlertTitle>
        <Typography color="text.secondary">{message}</Typography>
      </Alert>
    </Snackbar>
  )
}
