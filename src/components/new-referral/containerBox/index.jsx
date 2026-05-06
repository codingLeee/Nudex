import cs from 'classnames'

import styles from './index.module.scss'

const ContainerBox = (
  props = {
    type: null,
  },
) => {
  return (
    <div className={cs(styles.containerBox, props.type === 'small' ? styles.smallBox : '')}>
      <div className={cs(styles.content, props.type === 'small' ? styles.smallContent : '')}>
        {props.children}
      </div>
    </div>
  )
}
export default ContainerBox
