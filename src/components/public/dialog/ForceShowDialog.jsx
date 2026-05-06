import { createPortal } from 'react-dom'
import { Box } from '@mui/material'

import Icon from '@/components/public/icon'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import './style.scss'

export default function ForceShowDialog({
  show,
  onClose,
  mask = false,
  maskBlur = false,
  title = '',
  className,
  children,
}) {
  const { isMobile } = useEnvironmentDetection()
  return createPortal(
    <>
      {show && (
        <div
          style={{ display: 'flex' }}
          className={`x-dialog-view${mask ? ' has-mask' : ''}${maskBlur ? ' mask-blur' : ''}${
            className ? ' ' + className : ''
          }`}
          onMouseDown={onClose}
        >
          <div className="x-dialog-ctr" onMouseDown={(ev) => ev.stopPropagation()}>
            <div className="x-dialog-title-ctr">
              <div className="x-dialog-title">{title}</div>
              <Icon
                width={20}
                height={20}
                name="Close_thin"
                className="x-dialog-close"
                onClick={onClose}
              />
            </div>
            <Box
              className="x-dialog-content"
              style={{
                width: isMobile ? 'auto!important' : '460px',
              }}
            >
              {children}
            </Box>
          </div>
        </div>
      )}
    </>,
    document.body,
  )
}
