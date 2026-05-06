import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Typography,
  Box,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import CloseIcon from '@mui/icons-material/Close'

import useToast from '@/hooks/useToast'

const ShortLinkCreate = ({ open, onClose }) => {
  const { t } = useTranslation()
  const toast = useToast()

  const handleCreate = () => {
    toast.success('Your short link has been deleted successfully', {
      title: 'Delete success',
    })
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} className="affiliate-portal-dialog">
      <DialogTitle>
        <Typography className="title">Confirm Delete</Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            width: '360px',
          }}
        >
          After deletion, the short link is unavailable
        </Box>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onClose} size="large">
          Cancel
        </Button>
        <Button variant="contained" onClick={handleCreate} size="large">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ShortLinkCreate
