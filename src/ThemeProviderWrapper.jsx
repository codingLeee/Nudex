import { useMemo } from 'react'
import { ThemeProvider, createTheme } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { enUS, zhCN, zhTW, esES, ptPT, trTR } from '@mui/material/locale'

import themeData from './theme'

const ThemeProviderWrapper = ({ children }) => {
  const { i18n } = useTranslation()

  const locale = useMemo(() => {
    if (i18n.language === 'zh-CN') {
      return zhCN
    } else if (i18n.language === 'zh-TW') {
      return zhTW
    } else if (i18n.language === 'es-ES') {
      return esES
    } else if (i18n.language === 'pt-BR') {
      return ptPT
    } else if (i18n.language === 'tr-TR') {
      return trTR
    }
    return enUS
  }, [i18n.language])

  const theme = useMemo(() => createTheme(themeData, locale), [locale])

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

export default ThemeProviderWrapper
