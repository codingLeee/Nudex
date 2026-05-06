import { useCallback } from 'react'

import './style.scss'
import Button from '@/components/trade/components/button'
import { useLanguage } from '@/language'

export default function Search(options) {
  const { needSearchBtn = false, className, children, onSubmit } = options
  const multiLanguage = useLanguage()
  // const handleClick = (closeLoading: () => void) => {
  //   onSubmit && onSubmit(closeLoading);
  // };
  const handleClick = useCallback(
    (closeLoading) => {
      onSubmit && onSubmit(closeLoading)
    },
    [onSubmit],
  )
  return (
    <div className={`d-search ${className ? className : ''}`}>
      {children && children}
      {needSearchBtn ? (
        <Button
          type="operate"
          onClick={handleClick}
          txt={multiLanguage('search')}
          className="d-dialog-btn"
          needLoading={false}
        />
      ) : (
        <></>
      )}
    </div>
  )
}
