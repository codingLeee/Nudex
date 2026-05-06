import './style.scss'

export default function Switch({ checked, defaultChecked, className, onChange }) {
  const onClick = () => {
    onChange(!checked)
  }
  return (
    <div
      className={`x-switch ${className || ''}  ${
        checked || defaultChecked ? 'x-switch-checked' : ''
      }`}
      onClick={() => onClick()}
    >
      <div className="x-switch-handle" />
      <span className="x-switch-inner" />
    </div>
  )
}
