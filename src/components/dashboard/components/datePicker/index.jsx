import { useState, useRef, useEffect, useMemo } from 'react'
import './style.scss'
import DatePicker, { DateObject } from 'react-multi-date-picker'
import InputIcon from 'react-multi-date-picker/components/input_icon'
import { useTranslation } from 'react-i18next'

import { getTimeQuantum } from '../../utils'

/**
 * 日历控件组件
 * github地址：https://github.com/shahabyazdi/react-multi-date-picker
 * */
export default function DateRangePicker(options) {
  const { className, onDateChange, startTime = '', endTime = '', ...others } = options
  const datePickerRef = useRef()
  // 默认显示当天跟第二天日期
  // const today = new Date()
  // const tomorrow = new Date()
  // tomorrow.setDate(tomorrow.getDate() + 1)
  const [values, setValues] = useState([startTime, endTime])
  const [today] = useState(new DateObject())
  const { t } = useTranslation()
  useEffect(() => {
    setValues([startTime, endTime])
  }, [startTime, endTime])
  function bindBodyClick(e) {
    if (datePickerRef && datePickerRef.current && !datePickerRef.current.contains(e.target)) {
      datePickerRef.current.closeCalendar()
    }
  }
  // 点击其他地方隐藏日历框
  useEffect(() => {
    document.body.addEventListener('click', bindBodyClick, false)
    return () => {
      document.body.addEventListener('click', bindBodyClick, false)
    }
  }, [])
  // 日期
  const handleChangeDate = (dates) => {
    setValues(dates)
    // 数组大于一说明两个都已经选择，需要关闭弹窗并且执行回调
    if (dates.length > 1) {
      datePickerRef.current.closeCalendar()
      const date1 = new Date(dates[0])
      const date2 = new Date(dates[1])
      const { start, end } = getTimeQuantum(date2, date1)
      dates = [start, end]
      onDateChange && onDateChange(dates)
    }
  }
  const language_type = useMemo(() => {
    return {
      name: 'language_type',
      months: [
        [t('public.january')],
        [t('public.february')],
        [t('public.march')],
        [t('public.april')],
        [t('public.may')],
        [t('public.june')],
        [t('public.july')],
        [t('public.august')],
        [t('public.september')],
        [t('public.october')],
        [t('public.november')],
        [t('public.december')],
      ],
      weekDays: [
        ['', t('public.sat')],
        ['', t('public.sun')],
        ['', t('public.mon')],
        ['', t('public.tue')],
        ['', t('public.wed')],
        ['', t('public.thu')],
        ['', t('public.fri')],
      ],
      digits: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
      meridiems: [
        ['AM', 'am'],
        ['PM', 'pm'],
      ],
    }
  }, [t])
  return (
    <div className={`d-datePicker ${className ? className : ''}`}>
      <DatePicker
        ref={datePickerRef}
        value={values}
        onChange={handleChangeDate}
        range
        locale={language_type}
        numberOfMonths={2}
        format="YYYY-MM-DD"
        arrow={<div style={{ backgroundColor: '#21222B', height: '8px' }}></div>}
        render={<InputIcon />}
        mapDays={({ date = new DateObject() }) => {
          let props = { style: {} }
          let cDate = date.format('YYYY/MM/DD')
          let start = new DateObject({ date: startTime }).format('YYYY/MM/DD')
          let end = new DateObject({ date: endTime }).format('YYYY/MM/DD')
          // 大于今天的日期并且不是选中日期的开始日期跟结束日期颜色变浅
          if (date > today && cDate !== start && cDate !== end)
            props.style.color = 'rgba(255,255,255,0.3)'
          return props
        }}
        {...others}
      />
      {/* <Icon name="Calendar" width="16" className='color-calendar' /> */}
    </div>
  )
}
