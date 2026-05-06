import './style.scss'
import { useCallback, useEffect, useMemo, useState } from 'react'

import Empty from '@/components/basc-components/Empty'
import { sortObjectArrayByKey } from '@/components/trade/utils/funcs'

export default function Table({
  tableList = [],
  dataList = [],
  hasAction = true,
  className = '',
  isPadding = true,
  activeBorderIndex = [],
}) {
  const [list, setList] = useState([])
  const [sortKey, setKey] = useState('')
  const [sortType, setType] = useState(0)

  // 计算排序类型
  const sortText = useCallback((type) => {
    let typeTxt = 'down'
    if (type === 2) {
      typeTxt = 'up'
    }
    return typeTxt
  }, [])
  /**
   * 排序函数
   * list: 对象列表
   * key: 要排序的key
   * type: 0: 返回原数组，1：降序，2：升序
   */
  const arraySortByKey = useCallback(
    (list = [], key, type = 0) => {
      if (type === 0) return list
      return sortObjectArrayByKey(list, key, sortText(type))
    },
    [sortText],
  )
  // 表都列表
  const headList = useMemo(() => {
    tableList.forEach((item) => {
      if (item.key === sortKey) {
        item.sortT = sortType
      } else {
        item.sortT = 0
      }
    })
    return tableList.filter((i) => i.show !== false)
  }, [sortKey, sortType, tableList])

  useEffect(() => {
    const sList = arraySortByKey(dataList, sortKey, sortType)
    setList([...sList])
  }, [arraySortByKey, dataList, sortKey, sortType])

  // 表格点击回调
  const handleClick = () => {
    // clickCallback(data)
    // console.log('🚀data', data)
  }
  // 排序规则计算
  const getType = (type) => {
    let currentType = type
    if (type < 2) {
      currentType++
    } else {
      currentType = 0
    }
    return currentType
  }
  // 点击排序
  const handleSort = (e, item) => {
    if (!item.sort) return
    const newType = getType(item.sortT)
    item.sortT = newType
    const sList = arraySortByKey(dataList, item.key, newType)
    setKey(item.key)
    setType(newType)
    setList([...sList])
  }

  return (
    <div
      className={`d-table-content${list.length ? ' has-list' : ''}`}
      style={{ padding: isPadding ? '0 20px' : '0' }}
    >
      <table
        className={`d-table positions-table${hasAction ? ' has-action-table' : ''}${
          className ? ` ${className}` : ''
        }`}
      >
        <thead>
          <tr>
            {headList.map((item) => {
              const thKey =
                typeof item.name === 'string' ? item.name : item.name.key || String(item.name)
              return (
                <th key={thKey}>
                  {item.sort && (
                    <div
                      className={`d-table-sort ${item.align === 'right' && 'right'}`}
                      onClick={(e) => handleSort(e, item)}
                    >
                      <span>{item.name}</span>

                      {item.sortT === 0 ? (
                        <img src="/img/market/ArrowTotal.svg" alt="" />
                      ) : (
                        <img
                          className={`d-sort-arrow ${item.sortT === 2 ? 'd-arrow-up' : ''}`}
                          src="/img/market/ArrowDown.svg"
                          alt=""
                        />
                      )}
                      {/* {!!item.sortT && item.sortT > 0 && ( */}
                      {/* <Icon
                        name="Arrowhead"
                        className={`d-sort-arrow ${item.sortT === 2 ? 'd-arrow-up' : ''}`}
                      /> */}
                      {/* )} */}
                    </div>
                  )}
                  {!item.sort && <span>{item.name}</span>}
                </th>
              )
            })}
          </tr>
        </thead>
        {list.length ? (
          <tbody>
            {list.map((data, idx) => (
              <tr
                key={`${idx}`}
                onClick={() => handleClick()}
                className={`${activeBorderIndex.includes(idx) ? 'active-border scroll-show' : ''}`}
              >
                {headList.map((item) => {
                  const thKey =
                    typeof item.name === 'string' ? item.name : item.name.key || String(item.name)
                  if (typeof item.render === 'function') {
                    return item.render(data, thKey)
                  } else if (!item.render || typeof item.render === 'string') {
                    return <td key={`${idx}-${thKey}`}>{item.render ? item.render : item.name}</td>
                  } else {
                    return item.render
                  }
                })}
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            <tr className="empty">
              <td colSpan="9">
                <Empty className="w-full" />
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </div>
  )
}
