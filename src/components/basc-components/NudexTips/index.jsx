import { Box, Tooltip } from '@mui/material'
import { useState, useCallback } from 'react'
import HelpIcon from '@mui/icons-material/Help'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const NudexTips = (props) => {
  const { content, placement, minWidth, size = 16, iconColor, children } = props
  const { isMobile } = useEnvironmentDetection()
  const [open, setOpen] = useState(false)

  const handleClick = useCallback((e) => {
    e.stopPropagation()
    setOpen(true)
  }, [])

  const handleClose = useCallback(() => {
    // 添加延时确保 tooltip 内容能被看到
    setTimeout(() => {
      setOpen(false)
    }, 100)
  }, [])

  if (isMobile) {
    return (
      <Box
        component="span"
        sx={{ display: 'inline-flex', cursor: 'pointer', ml: 0.5 }}
        onTouchStart={handleClick}
      >
        <Tooltip
          open={open}
          onClose={handleClose}
          title={content}
          placement={placement || 'top'}
          enterTouchDelay={0}
          leaveTouchDelay={1500} // 增加触摸离开延迟
          slotProps={{
            tooltip: {
              sx: { minWidth: minWidth || 'auto' },
            },
          }}
        >
          {children || <HelpIcon sx={{ fontSize: size, fill: iconColor }} />}
        </Tooltip>
      </Box>
    )
  }

  return (
    <Tooltip
      title={content}
      placement={placement || 'top'}
      slotProps={{
        tooltip: {
          sx: { minWidth: minWidth || 'auto' },
        },
      }}
    >
      {children || (
        <HelpIcon sx={{ fontSize: size, cursor: 'pointer', ml: 0.5, color: iconColor }} />
      )}
    </Tooltip>
  )
}

export default NudexTips
