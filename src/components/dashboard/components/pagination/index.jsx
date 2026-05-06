import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Icon from '@/components/public/icon'
import './style.scss'
/**
 * 分页组件
 * */
export default function Pagination(props) {
  const { className, totalSize, pageSize, onPageChange, current = 0 } = props
  const { t } = useTranslation()
  const [currentPage, setCurrentPage] = useState(0)
  useEffect(() => {
    setCurrentPage(current)
  }, [current])
  // 下一页
  const handleAdd = () => {
    const totalPage = Math.ceil(totalSize / pageSize)
    if (currentPage + 1 < totalPage) {
      let curPage = current ? current : currentPage
      curPage += 1
      setCurrentPage(curPage)
      onPageChange(curPage)
    }
  }
  // 上一页
  const handleSubtraction = () => {
    if (currentPage > 0) {
      let curPage = current ? current : currentPage
      curPage -= 1
      setCurrentPage(curPage)
      onPageChange(curPage)
    }
  }
  return (
    <div className="d-pagination-ctr">
      <div className="pagination-cap" />
      <div className={`d-pagination ${className ? className : ''}`}>
        <Icon onClick={handleSubtraction} name="ALeft" width="16" className="color-left" />
        <span className="ml">{t('public.page')}</span>
        <span className="mrl">{currentPage + 1}</span>
        <span>of</span>
        <span className="mrl">{totalSize && pageSize ? Math.ceil(totalSize / pageSize) : ''}</span>
        <Icon onClick={handleAdd} name="ARight" width="16" className="color-left" />
      </div>
      <div className="pagination-cap right-cap" />
    </div>
  )
}
