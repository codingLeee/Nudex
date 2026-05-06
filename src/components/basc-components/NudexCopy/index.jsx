import CopyToClipboard from 'react-copy-to-clipboard'
import { useTranslation } from 'react-i18next'
import { IconButton, Button } from '@mui/material'

import FilledCopyIcon from '@/assets/img/copy.svg'
import CopyIcon from '@/assets/img/content_copy.svg'
import useToast from '@/hooks/useToast'

export default function NudexCopy({ text, size = 'medium', button = false, sx }) {
  const { t } = useTranslation()
  const toast = useToast()
  return (
    <CopyToClipboard onCopy={() => toast.success(t('toast.copySuccess'))} text={text}>
      {button ? (
        <Button
          sx={{ width: '88px' }}
          variant="contained"
          startIcon={<FilledCopyIcon />}
          size={size}
        >
          {t('public.copy')}
        </Button>
      ) : (
        <IconButton size={size} sx={sx}>
          <CopyIcon />
        </IconButton>
      )}
    </CopyToClipboard>
  )
}
