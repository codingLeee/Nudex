import './style.scss'
import { useCallback, useState } from 'react'

export default function Popover({
  title,
  content,
  triggerType = 'hover',
  className,
  inline,
  align = 'bottom',
  whiteSpace = 'nowrap',
}) {
  const [show, setShow] = useState(false)
  const handleShow = useCallback(() => {
    if (triggerType === 'hover') {
      setShow(true)
    }
  }, [triggerType])
  const handleClick = useCallback(() => {
    setShow(true)
  }, [])
  const handleHide = useCallback(() => {
    setShow(false)
  }, [])
  return (
    <div
      className={`x-popover${inline ? ' is-inline' : ''}${className ? ` ${className}` : ''}`}
      onMouseOver={handleShow}
      onMouseLeave={handleHide}
      onClick={handleClick}
    >
      {title}
      {show && (
        <div className={`x-popover-content-ctr align-${align}`}>
          <div className="x-popover-content" style={{ whiteSpace }}>
            {content}
          </div>
        </div>
      )}
    </div>
  )
}
