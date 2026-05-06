export default function Icon({ name, className = '', ...props }) {
  return (
    <svg className={`svg-icon ${className}`} {...props}>
      <use href={`#icon-${name}`} />
    </svg>
  )
}
