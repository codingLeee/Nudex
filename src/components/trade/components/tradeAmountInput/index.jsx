import './style.scss'
import Menu from '@mui/material/Menu'
import { useMemo, useState } from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import CheckIcon from '@mui/icons-material/Check'

export default function TradeAmountInput(props) {
  const {
    value,
    onChangeValue,
    options = [],
    placeholder = '',
    selectedValue,
    onChangeSelect,
    onBlur,
  } = props
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  const getSelectedLabel = useMemo(() => {
    return options.find((t) => t.id == selectedValue)?.value || ''
  }, [selectedValue, options])

  return (
    <div className="input-amount-box">
      <input
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChangeValue(event)}
        onBlur={onBlur}
      />
      <div className="w-auto">
        <div className="cursor-pointer rounded-[8px] w-[120px] pr-[16px]" onClick={handleClick}>
          <div className="flex justify-end items-center h-[16.8px]">
            <div className="text-[14px]">{getSelectedLabel}</div>
            <KeyboardArrowDownIcon className={open ? 'rotate-180' : ' text-[14px]'} />
          </div>
        </div>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          MenuListProps={{
            'aria-labelledby': 'basic-button',
          }}
          className="mt-3"
        >
          <div className="px-3 w-[140px]">
            {options.map((t, i) => {
              return (
                <div
                  key={t.id}
                  className={`group flex justify-between hover:text-[#FFCE4B] my-2 
                    items-center cursor-pointer 
                    ${i !== options.length - 1 ? 'mb-6' : ''}
                    ${selectedValue == t.id ? 'text-[#FFCE4B]' : ''}`}
                  onClick={() => {
                    onChangeSelect(t.id)
                  }}
                >
                  <div>{t.value}</div>
                  <div
                    className={`${selectedValue == t.id ? 'visible' : 'invisible'} group-hover:visible`}
                  >
                    <CheckIcon sx={{ fontSize: 18 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </Menu>
      </div>
    </div>
  )
}
