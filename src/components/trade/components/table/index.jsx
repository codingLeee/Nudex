import './style.scss'

export default function Table({ tableList, dataList, hasAction, className }) {
  return (
    <table
      className={`x-table-com positions-table${hasAction ? ' has-action-table' : ''}${
        className ? ` ${className}` : ''
      }`}
    >
      <thead>
        <tr>
          {tableList.map((item) => (
            <th
              key={typeof item.name === 'string' ? item.name : item.name.key || String(item.name)}
            >
              {item.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {dataList.map((data, idx) => (
          <tr key={`${idx}`} className="x-table-tr">
            {tableList.map((item) => {
              if (typeof item.render === 'function') {
                return item.render(
                  data,
                  typeof item.name === 'string' ? item.name : item.name.key || String(item.name),
                  idx,
                )
              } else if (!item.render || typeof item.render === 'string') {
                return <td key={`${idx}-${item.name}`}>{item.render ? item.render : item.name}</td>
              } else {
                return item.render
              }
            })}
          </tr>
        ))}
        <tr className="table-padding-bottom" />
      </tbody>
    </table>
  )
}
