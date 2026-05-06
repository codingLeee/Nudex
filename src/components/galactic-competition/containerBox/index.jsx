import cs from 'classnames'

import styles from './index.module.scss'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const ContainerBox = (
  props = {
    type: null,
  },
) => {
  const { isMobile } = useEnvironmentDetection()

  return (
    <div
      className={cs(
        isMobile ? styles.mobileContainer : styles.containerBox,
        props.type === 'small' ? styles.smallBox : '',
      )}
    >
      <div className={cs(styles.content, props.type === 'small' ? styles.smallContent : '')}>
        {props.children}
      </div>
    </div>
  )
}
export default ContainerBox
