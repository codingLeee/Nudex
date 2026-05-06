export default function Loading({ className }) {
  return <div className={`com-loading-with-animation${className ? ` ${className}` : ''}`}></div>
}
