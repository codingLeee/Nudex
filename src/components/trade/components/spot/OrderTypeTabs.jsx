import { TabContext, TabList } from '@mui/lab'
import { Tab, styled } from '@mui/material'
import { useTranslation } from 'react-i18next'

const StyledTabList = styled(TabList)({
  height: 32,
  minHeight: 32,
  backgroundColor: '#1f1f1f',
  '& .MuiTabs-indicator': { display: 'none' },
})

const StyledTab = styled(Tab)({
  textTransform: 'none',
  flex: 1,
  height: 32,
  minHeight: 32,
  '&:first-of-type.Mui-selected': {
    backgroundColor: '#14C78B',
    color: '#000',
  },
  '&:last-of-type.Mui-selected': {
    backgroundColor: '#F44C62',
    color: '#000',
  },
})

export default function OrderTypeTabs({ orderType, setOrderType }) {
  const { t } = useTranslation()

  return (
    <TabContext value={orderType}>
      <StyledTabList onChange={(_, value) => setOrderType(value)}>
        <StyledTab label={t('public.buy')} value="buy" />
        <StyledTab label={t('public.sell')} value="sell" />
      </StyledTabList>
    </TabContext>
  )
}
