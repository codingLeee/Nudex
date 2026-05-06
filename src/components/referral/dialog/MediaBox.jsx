import { Stack } from '@mui/material'

import MediaPopover from './MediaPopover.jsx'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import '../index.scss'

const MediaBox = () => {
  const { isMobile } = useEnvironmentDetection()
  return (
    <Stack
      direction="row"
      gap={{ xs: 1, sm: 2 }}
      className={`${isMobile ? 'logosh5 logos' : 'logos'}`}
    >
      <MediaPopover bindType="Telegram" />
      <MediaPopover bindType="Discord" />
      <MediaPopover bindType="X" />
    </Stack>
  )
}

export default MediaBox
