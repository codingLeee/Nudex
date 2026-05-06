import { useState } from 'react'
import { Menu, MenuItem, IconButton } from '@mui/material'
import { useTranslation } from 'react-i18next'
import LanguageIcon from '@mui/icons-material/Language'
import { makeStyles } from '@mui/styles'

import styles from '../public/header.style'
import { LANG_LIST } from '../../i18n'

const useStyles = makeStyles(styles)
export default function SwitchLanguage() {
  const { i18n } = useTranslation()
  const classes = useStyles()

  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const changeLang = (lang) => () => {
    setAnchorEl(null)
    i18n.changeLanguage(lang)
  }
  return (
    <>
      <IconButton
        onClick={(e) => {
          setAnchorEl(e.currentTarget)
        }}
      >
        <LanguageIcon />
      </IconButton>
      <Menu
        autoFocus={false}
        open={open}
        anchorEl={anchorEl}
        onClose={() => {
          setAnchorEl(null)
        }}
        className={classes.menu_userinfo}
      >
        {LANG_LIST.map((item) => {
          return (
            <MenuItem
              key={item.lang}
              onClick={changeLang(item.lang)}
              selected={item.lang === i18n.language}
            >
              {item.name}
            </MenuItem>
          )
        })}
      </Menu>
    </>
  )
}
