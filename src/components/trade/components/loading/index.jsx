import Icon from '@/components/public/icon'
import './style.scss'

export default function Loading({ icon = 'ToastLoading', className }) {
  return <Icon name={icon} className={`x-loading${className ? ` ${className}` : ''}`} />
}
