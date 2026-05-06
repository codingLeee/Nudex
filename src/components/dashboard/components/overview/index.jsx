import './style.scss'

export default function Overview({ className, children }) {
  return <div className={`d-overview ${className ? className : ''}`}>{children}</div>
}
