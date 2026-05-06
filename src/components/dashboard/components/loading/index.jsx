import Icon from '@/components/public/icon'
import './style.scss'

export default function Loading({ className, isLoading = false }) {
  return (
    <>
      {isLoading && (
        <div className={`d-loading ${className ? ` ${className}` : ''}`}>
          <Icon name="ToastLoading" className="d-loading-icon" />
        </div>
      )}
    </>
  )
}
