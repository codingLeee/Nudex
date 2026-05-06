import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Typography, Stack } from '@mui/material'
import cs from 'classnames'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import Icon from '@/components/public/icon'

import './style.scss'

const margin = 8
export default function Dialog({
  show,
  onClose,
  mask = false,
  maskBlur = false,
  title = '',
  className,
  children,
  disableOuterClick = false,
  showClose = true,
}) {
  const { isMobile } = useEnvironmentDetection()
  const dialogRef = useRef(null)
  const dragEnableRef = useRef(false)
  const dragPositionRef = useRef({ x: 0, y: 0 })
  const dragPositionOriginRef = useRef({ x: 0, y: 0 })
  const [scrollHeight, setScrollHeight] = useState(0)
  const dragEdgeRef = useRef({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  })
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 })

  const handleDragMove = useCallback((ev) => {
    if (dragEnableRef.current) {
      const moveX = ev.pageX - dragPositionRef.current.x + dragPositionOriginRef.current.x
      const moveY = ev.pageY - dragPositionRef.current.y + dragPositionOriginRef.current.y
      const edge = dragEdgeRef.current
      const x = moveX < edge.left ? edge.left : moveX > edge.right ? edge.right : moveX
      const y = moveY < edge.top ? edge.top : moveY > edge.bottom ? edge.bottom : moveY
      setDragPosition({
        x: Math.floor(x),
        y: Math.floor(y),
      })
    }
  }, [])

  const handleDragDown = useCallback(
    (ev) => {
      const dialogDom = dialogRef.current
      if (dialogDom) {
        dragEnableRef.current = true
        dragPositionRef.current.x = ev.pageX
        dragPositionRef.current.y = ev.pageY

        const parentDom = dialogDom.offsetParent
        dragPositionOriginRef.current.x = dragPosition.x
        dragPositionOriginRef.current.y = dragPosition.y
        dragEdgeRef.current = {
          top: -dialogDom.offsetTop + margin,

          right: parentDom.offsetWidth - dialogDom.offsetLeft - dialogDom.offsetWidth - margin,

          bottom: parentDom.offsetHeight - dialogDom.offsetTop - dialogDom.offsetHeight - margin,

          left: -dialogDom.offsetLeft + margin,
        }
        document.body.addEventListener('mousemove', handleDragMove)
      }
    },
    [dragPosition.x, dragPosition.y, handleDragMove],
  )

  const handleDragStop = useCallback(() => {
    dragEnableRef.current = false
    document.body.removeEventListener('mousemove', handleDragMove)
  }, [handleDragMove])

  const handleHideDialog = useCallback(() => {
    if (!disableOuterClick) {
      onClose()
    }
  }, [disableOuterClick, onClose])

  useEffect(() => {
    let defaultLineStyle = ''
    if (show) {
      defaultLineStyle = window.document.body.style.cssText
      window.document.body.style.overflow = 'hidden'
      const dialogDom = dialogRef.current
      if (dialogDom) {
        if (dialogDom.offsetHeight > dialogDom.offsetParent.clientHeight) {
          setScrollHeight(Math.ceil(dialogDom.offsetParent.clientHeight - 100))
          setDragPosition({ x: 0, y: 0 })
        } else {
          setScrollHeight(0)
        }
      }
    }
    return () => {
      if (show) {
        window.document.body.style.cssText = defaultLineStyle
      }
    }
  }, [show])

  return createPortal(
    <Box>
      {show && (
        <Stack
          className={`x-dialog-view${mask ? ' has-mask' : ''}${maskBlur ? ' mask-blur' : ''}${
            className ? ' ' + className : ''
          }`}
          onMouseDown={handleHideDialog}
        >
          <Stack
            className="x-dialog-ctr"
            onMouseDown={(ev) => ev.stopPropagation()}
            style={{ transform: `translate3d(${dragPosition.x}px, ${dragPosition.y}px, 0)` }}
            ref={dialogRef}
            sx={{
              minWidth: isMobile ? '80%' : '360px',
              width: isMobile ? 'calc(100% - 32px)' : 'auto',
            }}
          >
            {showClose && (
              <Stack
                className="x-dialog-title-ctr"
                // onMouseDown={handleDragDown}
                // onMouseUp={handleDragStop}
                direction="row"
                sx={{
                  justifyContent: 'space-between',
                }}
              >
                <Typography className="x-dialog-title" fontSize={20}>
                  {title}
                </Typography>
                <Icon
                  width={14}
                  height={14}
                  name="Close_thin"
                  className={cs('x-dialog-close', isMobile && 'mobile-close')}
                  onClick={onClose}
                />
              </Stack>
            )}
            <Box
              className="x-dialog-content com-scroll-bar"
              sx={{
                maxHeight: scrollHeight ? `${scrollHeight}px` : 'auto',
                minWidth: isMobile ? 'auto!important' : '360px',
              }}
            >
              {children}
            </Box>
          </Stack>
        </Stack>
      )}
    </Box>,
    document.body,
  )
}
