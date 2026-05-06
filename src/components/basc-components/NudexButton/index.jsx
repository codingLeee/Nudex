import { ButtonBase } from '@mui/material'
import cs from 'classnames'

import scss from './index.module.scss'

export default function NudexButton(props) {
  const { children, type = 'primary', className, ...others } = props

  return (
    <ButtonBase
      className={cs(scss.button, type === 'default' ? scss.buttonDefault : '', className)}
      {...others}
    >
      {children}
    </ButtonBase>
  )
}
